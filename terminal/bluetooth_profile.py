"""BlueZ RFCOMM service for the Android terminal remote (Linux runtime only)."""
import contextlib
import json
import logging
import os
import re
import socket
import threading
import time


SERVICE_UUID = '8e299f42-f347-4e85-938c-6fc782b03c28'
PROFILE_PATH = '/com/spineinsight/TerminalCamera'
PROFILE = 'org.bluez.Profile1'
DEVICE = 'org.bluez.Device1'
PROPERTIES = 'org.freedesktop.DBus.Properties'
COMMANDS = {'status', 'camera_on', 'camera_off', 'snapshot', 'record_start', 'record_stop'}
MAX_LINE = 8192
READ_TIMEOUT = 60
MAX_MEDIA = 60 * 1024 * 1024
TRANSFER_BLOCK = 64 * 1024
LOG = logging.getLogger(__name__)
MIRROR_KEYS = {'Return', 'BackSpace', 'Tab', 'Escape', 'Left', 'Right', 'Up', 'Down', 'Delete'}


def valid_input(fields):
    kind = fields.get('kind')
    required = {'command', 'kind'}
    if kind == 'key':
        return fields.keys() == required | {'key'} and isinstance(fields['key'], str) and fields['key'] in MIRROR_KEYS
    if kind == 'text':
        value = fields.get('text')
        return (fields.keys() == required | {'text'} and isinstance(value, str)
                and 0 < len(value.encode('utf-8')) <= 1024
                and all(ord(c) >= 32 or c in '\t\n' for c in value))
    if kind not in ('tap', 'hold', 'drag', 'scroll'):
        return False
    axes = {'x', 'y', 'toX', 'toY'} if kind == 'drag' else {'x', 'y'}
    shape = required | axes | {'width', 'height'}
    if kind == 'scroll':
        shape.add('steps')
    if fields.keys() != shape or any(type(fields[key]) is not int for key in shape - required):
        return False
    return (all(0 <= fields[key] <= 10000 for key in axes)
            and all(1 <= fields[key] <= 32768 for key in ('width', 'height'))
            and (kind != 'scroll' or 1 <= abs(fields['steps']) <= 32))


def trusted_peer(properties):
    address = str(properties.get('Address', '')).upper()
    if (properties.get('Paired') and properties.get('Trusted') and not properties.get('Blocked')
            and re.fullmatch(r'(?:[0-9A-F]{2}:){5}[0-9A-F]{2}', address)):
        return address
    return None


def parse_command(line):
    # Treat duplicate keys as malformed rather than silently choosing the last.
    pairs = json.loads(line.decode('utf-8'), object_pairs_hook=tuple)
    if not isinstance(pairs, tuple):
        raise ValueError('invalid_command')
    fields = dict(pairs)
    command = fields.get('command')
    if len(fields) == len(pairs) and isinstance(command, str):
        if command == 'mirror_input' and valid_input(fields):
            return fields
        if set(fields) == {'command'}:
            if command in ('mirror_open', 'mirror_frame', 'mirror_close'):
                return fields
            if command in COMMANDS:
                return command
            if command == 'list':
                return 'list', ''
        parameter = {'list': 'before', 'download': 'name'}.get(command)
        if parameter and set(fields) == {'command', parameter}:
            name = fields[parameter]
            if isinstance(name, str) and re.fullmatch(r'[0-9]{8}-[0-9]{6}-[0-9a-f]{12}\.(jpg|mp4)', name):
                return command, name
    raise ValueError('invalid_command')


def send_reply(connection, reply):
    connection.settimeout(5)
    connection.sendall(json.dumps(reply, ensure_ascii=False, separators=(',', ':')).encode('utf-8') + b'\n')


def send_media(connection, peer, request, media, cancelled):
    if media is None:
        send_reply(connection, {'ok': False, 'error': 'unsupported_command'})
        return
    command, name = request
    try:
        if command == 'list':
            page = media.media_list(peer, name, limit=32)
            files = [{'name': item['name'], 'size': item['size']} for item in page['items']]
        else:
            stream = media.open_media(peer, name)
    except media.capture_error as exc:
        send_reply(connection, {'ok': False, 'error': exc.code})
        return
    except OSError:
        send_reply(connection, {'ok': False, 'error': 'storage_failed'})
        return
    if command == 'list':
        send_reply(connection, {'ok': True, 'files': files, 'next': page['nextBefore']})
        return
    with stream:
        size = os.fstat(stream.fileno()).st_size
        if not 0 < size <= MAX_MEDIA:
            send_reply(connection, {'ok': False, 'error': 'invalid_media'})
            return
        send_reply(connection, {'ok': True, 'size': size, 'name': name})
        connection.settimeout(15)
        remaining = size
        while remaining and not cancelled.is_set():
            block = stream.read(min(remaining, TRANSFER_BLOCK))
            if not block:
                # A header has already been sent. Close on an incomplete file
                # rather than accidentally counting a JSON error as file bytes.
                raise OSError('incomplete media')
            connection.sendall(block)
            remaining -= len(block)


def serve_connection(connection, peer, handle, cancelled, media=None, mirror=None):
    buffer = bytearray()
    while not cancelled.is_set():
        deadline = time.monotonic() + READ_TIMEOUT
        while b'\n' not in buffer:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                return
            connection.settimeout(remaining)
            chunk = connection.recv(MAX_LINE + 1 - len(buffer))
            if not chunk:
                return
            buffer.extend(chunk)
            if len(buffer) > MAX_LINE and b'\n' not in buffer:
                send_reply(connection, {'ok': False, 'error': 'invalid_command'})
                return
        line, _, buffer = buffer.partition(b'\n')
        if cancelled.is_set():
            return
        try:
            command = parse_command(line)
        except (ValueError, RecursionError):
            reply = {'ok': False, 'error': 'invalid_command'}
        else:
            if isinstance(command, dict):
                if mirror is None:
                    send_reply(connection, {'ok': False, 'error': 'mirror_unavailable'})
                    continue
                header, payload = mirror.handle(command)
                if cancelled.is_set():
                    return
                send_reply(connection, header)
                if payload is not None:
                    connection.settimeout(15)
                    connection.sendall(payload)
                continue
            if isinstance(command, tuple):
                send_media(connection, peer, command, media, cancelled)
                continue
            try:
                reply = handle(peer, command)
            except Exception:
                LOG.error('Bluetooth camera command failed')
                reply = {'ok': False, 'error': 'terminal_error'}
        send_reply(connection, reply)


class Connections:
    """Keep one phone in control. Closing its socket also wakes a waiting read."""
    def __init__(self, handle, media=None, mirror_factory=None):
        self.handle = handle
        self.media = media
        self.mirror_factory = mirror_factory
        self.lock = threading.Lock()
        self.path = self.socket = self.worker = None
        self.cancelled = threading.Event()

    def connect(self, path, connection, peer):
        with self.lock:
            if self.worker is not None and self.worker.is_alive():
                return False
            self.path, self.socket = path, connection
            self.cancelled = threading.Event()
            self.worker = threading.Thread(target=self._serve, args=(connection, peer, self.cancelled),
                                           name='bluetooth-camera-peer', daemon=True)
            self.worker.start()
            return True

    def _serve(self, connection, peer, cancelled):
        mirror = None
        try:
            if self.mirror_factory:
                mirror = self.mirror_factory(peer, cancelled)
            serve_connection(connection, peer, self.handle, cancelled, self.media, mirror)
        except OSError:
            pass  # RFCOMM link closed or timed out.
        finally:
            cancelled.set()
            try:
                if mirror:
                    mirror.close()
            finally:
                with self.lock:
                    connection.close()
                    self.socket = self.path = None

    def disconnect(self, path=None):
        with self.lock:
            if self.socket is not None and (path is None or path == self.path):
                self.cancelled.set()
                with contextlib.suppress(OSError):
                    self.socket.shutdown(socket.SHUT_RDWR)
                self.socket.close()

    def join(self):
        if self.worker:
            self.worker.join(timeout=20)


def _register(bus, dbus, GLib, connections, stop):
    owner = bus.get_name_owner('org.bluez')
    loop = GLib.MainLoop()

    class Rejected(dbus.DBusException):
        _dbus_error_name = 'org.bluez.Error.Rejected'

    def verify_sender(sender):
        if sender != owner:
            raise Rejected('BlueZ service required')

    class Profile(dbus.service.Object):
        @dbus.service.method(PROFILE, in_signature='oha{sv}', out_signature='', sender_keyword='sender')
        def NewConnection(self, device, fd, properties, sender=None):
            verify_sender(sender)
            obj = bus.get_object(owner, device, introspect=False)
            peer = trusted_peer(obj.GetAll(DEVICE, dbus_interface=PROPERTIES, timeout=3))
            if not peer or stop.is_set():
                raise Rejected('A paired, trusted phone is required')
            connection = socket.socket(fileno=fd.take())
            if not connections.connect(device, connection, peer):
                connection.close()
                raise Rejected('Another phone is connected')

        @dbus.service.method(PROFILE, in_signature='o', out_signature='', sender_keyword='sender')
        def RequestDisconnection(self, device, sender=None):
            verify_sender(sender)
            connections.disconnect(device)

        @dbus.service.method(PROFILE, in_signature='', out_signature='', sender_keyword='sender')
        def Release(self, sender=None):
            verify_sender(sender)
            connections.disconnect()
            loop.quit()

    def properties_changed(interface, changed, invalidated, path=None):
        if interface == DEVICE and (not changed.get('Trusted', True) or not changed.get('Paired', True)
                                    or changed.get('Blocked') or {'Trusted', 'Paired'} & set(invalidated)):
            connections.disconnect(path)

    def removed(path, interfaces):
        if DEVICE in interfaces:
            connections.disconnect(path)

    def owner_changed(name, old, new):
        if old == owner:
            connections.disconnect()
            loop.quit()

    def check_stop():
        if stop.is_set():
            loop.quit()
        return True

    profile = Profile(bus, PROFILE_PATH)
    timer = None
    try:
        bus.add_signal_receiver(owner_changed, 'NameOwnerChanged', 'org.freedesktop.DBus',
                                'org.freedesktop.DBus', arg0='org.bluez')
        bus.add_signal_receiver(properties_changed, 'PropertiesChanged', PROPERTIES,
                                owner, path_keyword='path', arg0=DEVICE)
        bus.add_signal_receiver(removed, 'InterfacesRemoved', 'org.freedesktop.DBus.ObjectManager', owner)
        bus.call_on_disconnection(lambda _: loop.quit())
        manager = bus.get_object(owner, '/org/bluez', introspect=False)
        # BlueZ allocates a free RFCOMM channel and publishes it in the UUID's SDP record.
        options = dbus.Dictionary({'Name': 'SpineInsight Camera Remote', 'Role': 'server',
                                   'Channel': dbus.UInt16(0), 'RequireAuthentication': dbus.Boolean(True),
                                   'RequireAuthorization': dbus.Boolean(True)}, signature='sv')
        manager.RegisterProfile(dbus.ObjectPath(PROFILE_PATH), SERVICE_UUID, options,
                                dbus_interface='org.bluez.ProfileManager1', timeout=5)
        LOG.info('Bluetooth camera profile registered')
        timer = GLib.timeout_add(250, check_stop)
        loop.run()
    finally:
        if timer is not None:
            GLib.source_remove(timer)
        connections.disconnect()
        profile.remove_from_connection()


def start(handle, media=None):
    """Register in the background and retry when bluetoothd or the bus restarts."""
    stop = threading.Event()
    if __package__:
        from .mirror_session import MirrorSession
    else:
        from mirror_session import MirrorSession
    connections = Connections(handle, media, MirrorSession)

    def supervise():
        try:
            import dbus.service
            from dbus.mainloop.glib import DBusGMainLoop
            from gi.repository import GLib
        except ImportError:
            LOG.error('Bluetooth camera remote requires python3-dbus and python3-gi')
            return
        waiting = False
        while not stop.is_set():
            try:
                # A private bus disconnect unregisters the full profile and SDP record.
                with contextlib.closing(dbus.SystemBus(private=True, mainloop=DBusGMainLoop())) as bus:
                    bus.set_exit_on_disconnect(False)
                    _register(bus, dbus, GLib, connections, stop)
                waiting = False
            except dbus.DBusException:
                if not waiting:
                    LOG.warning('Bluetooth camera profile waiting for BlueZ on the system bus')
                waiting = True
            stop.wait(3)

    supervisor = threading.Thread(target=supervise, name='bluetooth-camera-profile', daemon=True)
    supervisor.start()

    def close():
        stop.set()
        connections.disconnect()
        supervisor.join(timeout=10)
        connections.join()

    return close
