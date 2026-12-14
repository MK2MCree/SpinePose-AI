import importlib.util
import json
import os
from pathlib import Path
import socket
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from unittest.mock import Mock

spec = importlib.util.spec_from_file_location('bluetooth_profile', Path(__file__).with_name('bluetooth_profile.py'))
profile = importlib.util.module_from_spec(spec)
spec.loader.exec_module(profile)

PEER = 'AA:BB:CC:DD:EE:FF'


class BluetoothTests(unittest.TestCase):
    def test_mirror_only_accepts_fixed_shapes_and_bounded_inputs(self):
        tap = {'command': 'mirror_input', 'kind': 'tap', 'x': 0, 'y': 10000, 'width': 1280, 'height': 800}
        for request in [tap, {**tap, 'kind': 'drag', 'toX': 9999, 'toY': 10},
                        {**tap, 'kind': 'scroll', 'steps': -4},
                        {'command': 'mirror_input', 'kind': 'text', 'text': '输入中文🙂'}]:
            self.assertEqual(profile.parse_command(json.dumps(request).encode()), request)
        for request in [{**tap, 'x': True}, {**tap, 'y': 10001}, {**tap, 'toX': 2},
                        {**tap, 'kind': 'scroll', 'steps': 0}, {**tap, 'width': -1},
                        {'command': 'mirror_input', 'kind': 'key', 'key': 'Control_L+Alt_L+t'},
                        {'command': 'mirror_input', 'kind': 'text', 'text': '中'*400},
                        {'command': 'mirror_input', 'kind': 'text', 'text': '\ud800'}]:
            with self.assertRaises(ValueError):
                profile.parse_command(json.dumps(request).encode())

    def test_mirror_consent_frames_input_revoke_and_reconnect(self):
        if __package__:
            from .mirror_session import MirrorSession
        else:
            from mirror_session import MirrorSession
        accepted, started = threading.Event(), threading.Event()
        desktops = []
        jpeg = b'\xff\xd8a\n{"ok":false}\n\xff\xd9'

        class Stopped(Exception):
            code = 'mirror_closed'

        class Desktop:
            def __init__(self):
                self.closed, self.actions = False, []
                desktops.append(self)

            def start(self, peer, stop):
                self.peer = peer
                started.set()
                while not accepted.is_set():
                    if stop.wait(.01):
                        raise Stopped()

            def frame(self):
                if self.closed:
                    raise Stopped()
                return 1280, 800, jpeg

            def input(self, event):
                if self.closed:
                    raise Stopped()
                self.actions.append(event)

            def close(self):
                self.closed = True

        connections = profile.Connections(lambda p, cmd: {'ok': True, 'command': cmd},
                                          mirror_factory=lambda peer, stop: MirrorSession(peer, stop, Desktop))
        def exchange(stream, command, **fields):
            stream.write(json.dumps({'command': command, **fields}).encode() + b'\n')
            return json.loads(stream.readline())

        phone, endpoint = socket.socketpair()
        with phone, endpoint, phone.makefile('rwb', buffering=0) as io:
            phone.settimeout(3)
            self.assertTrue(connections.connect('device1', endpoint, PEER))
            self.assertEqual(exchange(io, 'mirror_frame')['error'], 'mirror_not_ready')
            self.assertEqual(exchange(io, 'mirror_open')['state'], 'pending')
            self.assertTrue(started.wait(2))
            self.assertEqual(exchange(io, 'mirror_frame')['state'], 'pending')
            self.assertEqual(exchange(io, 'mirror_input', kind='text', text='中文')['error'], 'mirror_not_ready')
            accepted.set()
            for _ in range(100):
                header = exchange(io, 'mirror_frame')
                if header['state'] == 'active':
                    break
                time.sleep(.01)
            self.assertEqual(header, {'ok': True, 'state': 'active', 'width': 1280, 'height': 800, 'size': len(jpeg)})
            self.assertEqual(io.read(len(jpeg)), jpeg)
            self.assertEqual(exchange(io, 'status')['command'], 'status')
            self.assertEqual(exchange(io, 'mirror_input', kind='tap', width=800, height=1280,
                                      x=0, y=0)['error'], 'mirror_geometry_changed')
            self.assertTrue(exchange(io, 'mirror_input', kind='text', text='中文')['ok'])
            self.assertEqual([a['text'] for a in desktops[0].actions], ['中文'])
            desktops[0].closed = True  # User ended sharing on the board.
            self.assertEqual(exchange(io, 'mirror_input', kind='key', key='Return')['error'], 'mirror_ended')
            self.assertEqual(exchange(io, 'mirror_frame')['error'], 'mirror_ended')
            self.assertEqual(exchange(io, 'mirror_close')['state'], 'closed')
            connections.disconnect()
            connections.join()

        accepted.clear()
        started.clear()
        phone, endpoint = socket.socketpair()
        with phone, endpoint, phone.makefile('rwb', buffering=0) as io:
            phone.settimeout(3)
            self.assertTrue(connections.connect('device2', endpoint, '12:34:56:78:90:AB'))
            self.assertEqual(exchange(io, 'mirror_frame')['error'], 'mirror_not_ready')
            self.assertEqual(exchange(io, 'mirror_open')['state'], 'pending')
            self.assertTrue(started.wait(2))
            connections.disconnect('device2')
            connections.join()
            self.assertTrue(desktops[-1].closed)
            self.assertFalse(connections.worker.is_alive())

    def test_trust_requires_both_flags_and_device_address(self):
        properties = {'Paired': True, 'Trusted': True, 'Address': PEER.lower()}
        self.assertEqual(profile.trusted_peer(properties), PEER)
        for update in ({'Paired': False}, {'Trusted': False}, {'Address': '../../bad'}, {'Blocked': True}):
            self.assertIsNone(profile.trusted_peer({**properties, **update}))

    def test_commands_are_exactly_one_allowlisted_field(self):
        for command in profile.COMMANDS:
            data = json.dumps({'command': command}).encode()
            self.assertEqual(profile.parse_command(data), command)
        for line in (b'{}', b'[]', b'{"command":"x"}', b'{"command":[]}', b'{"command":"status","extra":0}',
                     b'{"command":"record_start","command":"record_stop"}', b'\xff'):
            with self.assertRaises(ValueError):
                profile.parse_command(line)

    def test_authenticated_peer_downloads_originals_and_pages_only_its_directory(self):
        if __package__:
            from .remote_camera import RemoteCamera
            from .server import TerminalError
        else:
            from remote_camera import RemoteCamera
            from server import TerminalError
        with tempfile.TemporaryDirectory() as tmp:
            media = RemoteCamera(Mock(), TerminalError, Path(tmp))
            directory = media.peer_directory(PEER)
            other_peer = '11:22:33:44:55:66'
            names = [f'20261124-220035-{index:012x}.jpg' for index in range(35)]
            for name in names:
                (directory / name).write_bytes(b'old photo')
            other_name = '20261124-220035-aabbccddeeff.jpg'
            (media.peer_directory(other_peer) / other_name).write_bytes(b'different phone')
            (directory / '.partial.mp4').write_bytes(b'incomplete')
            movie = '20261124-220035-012345abcdef.mp4'
            data = (bytes(range(256)) * (profile.TRANSFER_BLOCK // 256)) * 5 + b'\n{"ok":false}\n'
            (directory / movie).write_bytes(data)
            connections = profile.Connections(lambda peer, command: {'ok': True, 'command': command}, media)
            def request(sock, **fields):
                sock.sendall(json.dumps(fields).encode('ascii') + b'\n')
            phone, endpoint = socket.socketpair()
            with phone, endpoint, phone.makefile('rb') as stream:
                self.assertTrue(connections.connect('device', endpoint, PEER))
                phone.settimeout(3)
                request(phone, command='list')
                page = json.loads(stream.readline())
                self.assertEqual(len(page['files']), 32)
                request(phone, command='list', before=page['next'])
                last = json.loads(stream.readline())
                self.assertIsNone(last['next'])
                self.assertEqual({entry['name'] for entry in page['files'] + last['files']}, {*names, movie})
                for invalid, error in [(other_name, 'media_not_found'), ('../bad.jpg', 'invalid_command')]:
                    request(phone, command='download', name=invalid)
                    self.assertEqual(json.loads(stream.readline())['error'], error)
                request(phone, command='download', name=movie)
                request(phone, command='status')
                self.assertEqual(json.loads(stream.readline()), {'ok': True, 'name': movie, 'size': len(data)})
                self.assertEqual(stream.read(len(data)), data)
                self.assertEqual(json.loads(stream.readline()), {'ok': True, 'command': 'status'})
                connections.disconnect()
                connections.join()
            # Trust revocation or a client cancelling a blocked transfer closes
            # the socket. Previously saved originals remain available next time.
            phone, endpoint = socket.socketpair()
            with phone, endpoint, phone.makefile('rb') as stream:
                phone.settimeout(3)
                endpoint.setsockopt(socket.SOL_SOCKET, socket.SO_SNDBUF, 4096)
                self.assertTrue(connections.connect('device', endpoint, PEER))
                request(phone, command='download', name=movie)
                self.assertEqual(json.loads(stream.readline())['size'], len(data))
                connections.disconnect('device')
                connections.join()
                self.assertFalse(connections.worker.is_alive())
            self.assertEqual((directory / movie).read_bytes(), data)

    def test_frames_and_disconnection(self):
        commands = []

        def handle(peer, command):
            commands.append((peer, command))
            return {'ok': True}

        connections = profile.Connections(handle)
        phone, endpoint = socket.socketpair()
        with phone, endpoint, phone.makefile('rb') as stream:
            phone.settimeout(3)
            self.assertTrue(connections.connect('phone-path', endpoint, PEER))
            with socket.socket() as second:
                self.assertFalse(connections.connect('second', second, PEER))
            phone.sendall(b'{"command":"sn')
            phone.sendall(b'apshot"}\nnot-json\n{"command":"status"}\n')
            self.assertEqual([json.loads(stream.readline())['ok'] for _ in range(3)], [True, False, True])
            phone.sendall(b'{' * (profile.MAX_LINE + 1))
            self.assertEqual(json.loads(stream.readline())['error'], 'invalid_command')
            self.assertEqual(stream.readline(), b'')
            connections.join()
        self.assertEqual(commands, [(PEER, 'snapshot'), (PEER, 'status')])
        phone, endpoint = socket.socketpair()
        with phone, endpoint:
            phone.settimeout(3)
            self.assertTrue(connections.connect('phone-path', endpoint, PEER))
            connections.disconnect('different-device')
            phone.sendall(b'{"command":"status"}\n')
            self.assertTrue(json.loads(phone.recv(256))['ok'])
            connections.disconnect('phone-path')
            connections.join()
            self.assertEqual(phone.recv(1), b'')


@unittest.skipUnless(sys.platform.startswith('linux') and importlib.util.find_spec('dbus')
                     and importlib.util.find_spec('gi'), 'requires Linux dbus-python and GLib')
class DBusTests(unittest.TestCase):
    def test_registration_trust_and_daemon_restart_on_private_bus(self):
        import dbus.service
        from dbus.mainloop.glib import DBusGMainLoop
        from gi.repository import GLib

        def wait_for(predicate):
            deadline = time.monotonic() + 12
            context = GLib.MainContext.default()
            while not predicate():
                if time.monotonic() > deadline:
                    self.fail('Timed out waiting for private D-Bus exchange')
                context.iteration(False)
                time.sleep(.005)

        registrations = []
        device_path = '/org/bluez/hci0/dev_AA_BB_CC_DD_EE_FF'

        class Manager(dbus.service.Object):
            @dbus.service.method('org.bluez.ProfileManager1', in_signature='osa{sv}', out_signature='',
                                 sender_keyword='sender')
            def RegisterProfile(self, path, uuid, options, sender=None):
                registrations.append((sender, path, uuid, options))

        class Device(dbus.service.Object):
            trusted = False

            @dbus.service.method(profile.PROPERTIES, in_signature='s', out_signature='a{sv}')
            def GetAll(self, interface):
                return {'Paired': True, 'Trusted': self.trusted, 'Address': PEER}

            @dbus.service.signal(profile.PROPERTIES, signature='sa{sv}as')
            def PropertiesChanged(self, interface, changed, invalidated):
                pass

        with subprocess.Popen(['dbus-daemon', '--session', '--nofork', '--print-address=1'],
                              stdout=subprocess.PIPE, text=True) as daemon:
            self.addCleanup(daemon.stdout.close)
            address = daemon.stdout.readline().strip()
            bus = dbus.bus.BusConnection(address, mainloop=DBusGMainLoop())
            manager = Manager(bus, '/org/bluez')
            device = Device(bus, device_path)
            proc = subprocess.Popen([sys.executable, __file__, '--test-profile-service'],
                                    stdin=subprocess.PIPE, env={**os.environ, 'DBUS_SYSTEM_BUS_ADDRESS': address})
            try:
                bus.request_name('org.bluez')
                wait_for(lambda: registrations)
                owner, path, uuid, options = registrations[-1]
                self.assertEqual(uuid, profile.SERVICE_UUID)
                self.assertTrue(options['RequireAuthentication'] and options['RequireAuthorization'])
                self.assertEqual((options['Role'], options['Channel']), ('server', 0))
                proxy = bus.get_object(owner, path, introspect=False)

                def offer(endpoint):
                    results = []
                    proxy.NewConnection(dbus.ObjectPath(device_path), dbus.types.UnixFd(endpoint.fileno()),
                                        dbus.Dictionary({}, signature='sv'), dbus_interface=profile.PROFILE,
                                        reply_handler=lambda: results.append('ok'),
                                        error_handler=lambda e: results.append(e.get_dbus_name()))
                    wait_for(lambda: results)
                    return results[0]

                phone, endpoint = socket.socketpair()
                with phone, endpoint:
                    self.assertEqual(offer(endpoint), 'org.bluez.Error.Rejected')
                    device.trusted = True
                    self.assertEqual(offer(endpoint), 'ok')
                    endpoint.close()
                    phone.settimeout(3)
                    phone.sendall(b'{"command":"status"}\n')
                    self.assertEqual(json.loads(phone.recv(256)), {'peer': PEER, 'command': 'status'})
                    device.PropertiesChanged(profile.DEVICE, {'Trusted': False}, [])
                    self.assertEqual(phone.recv(1), b'')
                bus.release_name('org.bluez')
                bus.request_name('org.bluez')
                wait_for(lambda: len(registrations) == 2)
            finally:
                proc.stdin.close()
                try:
                    proc.wait(timeout=8)
                finally:
                    if proc.poll() is None:
                        proc.kill()
                        proc.wait()
                    manager.remove_from_connection()
                    device.remove_from_connection()
                    bus.close()
                    daemon.terminate()


if __name__ == '__main__':
    if sys.argv[1:] == ['--test-profile-service']:
        close = profile.start(lambda peer, command: {'peer': peer, 'command': command})
        try:
            sys.stdin.read()
        finally:
            close()
    else:
        unittest.main()
