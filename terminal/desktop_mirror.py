"""Consent-scoped control of the logged-in RDK X11 desktop.

The Bluetooth service owns a private socket to a desktop-user GTK process.
Closing that socket also cancels the prompt and releases the sharing window.
Only the BlueZ service constructs DesktopMirror; there is no TCP listener.
"""
import contextlib
import json
import os
import re
import select
import socket
import subprocess
import sys
import threading
import time
from pathlib import Path


MAX_JPEG = 1024 * 1024
KEYS = {'Return', 'BackSpace', 'Tab', 'Escape', 'Left', 'Right', 'Up', 'Down', 'Delete'}


class MirrorError(Exception):
    def __init__(self, code):
        super().__init__(code)
        self.code = code


def coordinate(value, extent):
    if type(value) is not int or not 0 <= value <= 10000:
        raise MirrorError('invalid_input')
    return (value * (extent - 1) + 5000) // 10000


def input_args(fields, width, height):
    """Build a fixed xdotool operation. Text travels on stdin, never in argv."""
    kind = fields.get('kind')
    if kind == 'key' and isinstance(fields.get('key'), str) and fields['key'] in KEYS:
        return ['key', '--clearmodifiers', fields['key']], None
    if kind == 'text':
        value = fields.get('text')
        if (not isinstance(value, str) or not 0 < len(value) <= 1024
                or any(ord(c) < 32 and c not in '\n\t' for c in value)):
            raise MirrorError('invalid_input')
        # Changing X keymaps for each Unicode character (xdotool type) races
        # GTK/Firefox's keyboard-map cache and can silently drop CJK characters.
        # Commit precomposed IME text using the desktop's Unicode input sequence.
        commands = []
        for c in value:
            if c in '\n\t':
                keys = ['Return' if c == '\n' else 'Tab']
            else:
                keys = ['ctrl+shift+u', *format(ord(c), 'x'), 'Return']
            commands.append('key --clearmodifiers --delay 0 ' + ' '.join(keys))
        return ['-'], ('\n'.join(commands) + '\n').encode('ascii')
    if kind not in ('tap', 'hold', 'scroll', 'drag'):
        raise MirrorError('invalid_input')
    if (type(fields.get('width')) is not int or type(fields.get('height')) is not int
            or fields['width'] != width or fields['height'] != height):
        raise MirrorError('mirror_geometry_changed')
    x, y = coordinate(fields.get('x'), width), coordinate(fields.get('y'), height)
    args = ['mousemove', str(x), str(y)]
    if kind == 'tap':
        args += ['click', '1']
    elif kind == 'hold':
        args += ['mousedown', '1', 'sleep', '0.65', 'mouseup', '1']
    elif kind == 'scroll':
        steps = fields.get('steps')
        if type(steps) is not int or not 1 <= abs(steps) <= 32:
            raise MirrorError('invalid_input')
        args += ['click', '--repeat', str(abs(steps)), '--delay', '35', '5' if steps > 0 else '4']
    else:
        tx, ty = coordinate(fields.get('toX'), width), coordinate(fields.get('toY'), height)
        args += ['mousedown', '1']
        for i in range(1, 9):
            args += ['sleep', '0.018', 'mousemove', str(x + (tx - x) * i // 8), str(y + (ty - y) * i // 8)]
        args += ['mouseup', '1']
    return args, None


def write_header(stream, **fields):
    stream.write(json.dumps(fields, separators=(',', ':')).encode('ascii') + b'\n')
    stream.flush()


class DesktopMirror:
    def __init__(self):
        self.lock = threading.Lock()
        self.io = threading.Lock()
        self.sock = self.process = self.cancelled = None
        self.closed = False
        self.buffer = bytearray()

    def _read(self, count, deadline):
        while True:
            if self.closed or self.cancelled.is_set():
                raise MirrorError('mirror_closed')
            size = self.buffer.find(b'\n') + 1 if count is None else count
            if size and len(self.buffer) >= size:
                data = bytes(self.buffer[:size])
                del self.buffer[:size]
                return data
            if count is None and len(self.buffer) > 4096:
                raise MirrorError('mirror_unavailable')
            if time.monotonic() >= deadline:
                raise MirrorError('mirror_unavailable')
            try:
                if not select.select([self.sock], [], [], 0.2)[0]:
                    continue
                block = self.sock.recv(65536)
            except (OSError, ValueError):
                raise MirrorError('mirror_closed') from None
            if not block:
                raise MirrorError('mirror_closed')
            self.buffer.extend(block)

    def _header(self, timeout):
        response = json.loads(self._read(None, time.monotonic() + timeout))
        if response.get('error'):
            raise MirrorError(response['error'])
        return response

    def start(self, peer, cancelled):
        import pwd
        if not re.fullmatch(r'(?:[0-9A-F]{2}:){5}[0-9A-F]{2}', peer):
            raise MirrorError('mirror_denied')
        try:
            account = pwd.getpwnam('sunrise')
            env = dict(PATH='/usr/bin:/bin', HOME=account.pw_dir, LANG='C.UTF-8', LC_ALL='C.UTF-8',
                       DISPLAY=':0', XAUTHORITY=account.pw_dir + '/.Xauthority',
                       XDG_RUNTIME_DIR='/run/user/' + str(account.pw_uid), GDK_BACKEND='x11', GDK_SCALE='1')
            env['DBUS_SESSION_BUS_ADDRESS'] = 'unix:path=' + env['XDG_RUNTIME_DIR'] + '/bus'
            with self.lock:
                if self.closed or self.sock or cancelled.is_set():
                    raise MirrorError('mirror_closed')
                self.cancelled = cancelled
                self.sock, child = socket.socketpair()
                with child:
                    # The service is root. Only the unprivileged graphical login can access X11 here.
                    self.process = subprocess.Popen(
                        ['/usr/sbin/runuser', '-u', 'sunrise', '--', '/usr/bin/python3', '-I',
                         str(Path(__file__).resolve()), '--worker', peer], env=env, stdin=child,
                        stdout=child, stderr=subprocess.DEVNULL, close_fds=True)
            with self.io:
                self._header(32)
        except (KeyError, OSError, ValueError):
            self.close()
            raise MirrorError('mirror_unavailable') from None
        except MirrorError:
            self.close()
            raise

    def _request(self, op, fields=None):
        with self.io:
            try:
                if self.closed or self.sock is None or self.cancelled.is_set():
                    raise MirrorError('mirror_closed')
                self.sock.sendall(json.dumps({'op': op, 'fields': fields}, ensure_ascii=False).encode() + b'\n')
                result = self._header(6)
                if op == 'frame':
                    if not 0 < result.get('size', 0) <= MAX_JPEG:
                        raise MirrorError('mirror_unavailable')
                    return result['width'], result['height'], self._read(result['size'], time.monotonic() + 4)
            except (OSError, ValueError, KeyError):
                self.close()
                raise MirrorError('mirror_closed') from None
            except MirrorError as exc:
                if exc.code not in {'invalid_input', 'mirror_geometry_changed'}:
                    self.close()
                raise

    def frame(self):
        return self._request('frame')

    def input(self, fields):
        self._request('input', fields)

    def close(self):
        with self.lock:
            self.closed = True
            if self.sock:
                with contextlib.suppress(OSError):
                    self.sock.shutdown(socket.SHUT_RDWR)
                self.sock.close()
            proc, self.process = self.process, None
        if proc is not None:
            try:
                proc.wait(timeout=1)
            except subprocess.TimeoutExpired:
                with contextlib.suppress(ProcessLookupError):
                    proc.terminate()
                try:
                    proc.wait(timeout=3)
                except subprocess.TimeoutExpired:
                    proc.kill()
                    proc.wait()


def active_seat_checker():
    from gi.repository import Gio, GLib
    # Pin the original graphical login so the grant cannot follow a user switch.
    bus = Gio.bus_get_sync(Gio.BusType.SYSTEM, None)
    def call(obj, interface, method, params):
        return bus.call_sync('org.freedesktop.login1', obj, interface, method, params, None,
                             Gio.DBusCallFlags.NONE, 1500, None).unpack()[0]

    user_obj = call('/org/freedesktop/login1', 'org.freedesktop.login1.Manager', 'GetUser',
                    GLib.Variant('(u)', (os.getuid(),)))
    _, session_obj = call(user_obj, 'org.freedesktop.DBus.Properties', 'Get',
                          GLib.Variant('(ss)', ('org.freedesktop.login1.User', 'Display')))

    def unlocked():
        props = call(session_obj, 'org.freedesktop.DBus.Properties', 'GetAll',
                     GLib.Variant('(s)', ('org.freedesktop.login1.Session',)))
        return (props.get('Active') and not props.get('LockedHint', True) and
                props.get('Type') == 'x11' and props.get('User', (None,))[0] == os.getuid()
                and props.get('Display') in (os.environ['DISPLAY'], os.environ['DISPLAY'] + '.0'))
    return unlocked


def worker(peer):
    import gi
    gi.require_version('Gtk', '3.0')
    gi.require_version('Gdk', '3.0')
    from gi.repository import Gdk, GdkPixbuf, GLib, Gtk

    if os.geteuid() == 0 or not Gtk.init_check()[0] or not Path('/usr/bin/xdotool').is_file():
        raise MirrorError('mirror_unavailable')
    unlocked = active_seat_checker()

    if not unlocked():
        raise MirrorError('mirror_unavailable')
    screen = Gdk.Screen.get_default()
    root = screen.get_root_window()
    out = sys.stdout.buffer
    sharing = False
    prompt = Gtk.MessageDialog(message_type=Gtk.MessageType.QUESTION, buttons=Gtk.ButtonsType.NONE,
                               text='允许手机查看并操作终端屏幕？')
    prompt.set_title('终端同屏授权')
    prompt.format_secondary_text('蓝牙设备 ' + peer + ' 请求共享整个屏幕并控制触摸和输入。')
    prompt.add_button('拒绝', Gtk.ResponseType.REJECT)
    prompt.add_button('允许本次同屏', Gtk.ResponseType.ACCEPT)
    prompt.set_default_response(Gtk.ResponseType.REJECT)
    prompt.set_modal(True)
    prompt.set_keep_above(True)
    prompt.set_position(Gtk.WindowPosition.CENTER)
    indicator = Gtk.Window()
    indicator.set_title('手机同屏')
    indicator.set_decorated(False)
    indicator.set_keep_above(True)
    indicator.set_accept_focus(False)
    indicator.set_skip_taskbar_hint(True)
    stop = Gtk.Button(label='手机同屏中 · 结束共享')
    stop.set_size_request(150, 42)
    indicator.add(stop)
    stop.connect('clicked', lambda *_: Gtk.main_quit())
    indicator.connect('delete-event', lambda *_: Gtk.main_quit())
    def respond(_, answer):
        nonlocal sharing
        if answer != Gtk.ResponseType.ACCEPT or not unlocked():
            write_header(out, error='mirror_denied')
            Gtk.main_quit()
            return
        prompt.hide()
        sharing = True
        indicator.move(0, max(0, screen.get_height() - 50))
        indicator.show_all()
        write_header(out, ok=True)

    prompt.connect('response', respond)
    prompt.show_all()
    prompt.present()
    def expire():
        if not sharing:
            prompt.response(Gtk.ResponseType.REJECT)
        return False
    GLib.timeout_add_seconds(25, expire)
    def check_seat():
        try:
            if unlocked():
                return True
        except Exception:
            pass
        Gtk.main_quit()
        return False
    GLib.timeout_add_seconds(1, check_seat)

    def request(_, condition):
        if condition & (GLib.IO_HUP | GLib.IO_ERR) or not sharing:
            Gtk.main_quit()
            return False
        try:
            if not unlocked():
                raise MirrorError('mirror_closed')
            line = sys.stdin.buffer.readline(16385)
            if not line.endswith(b'\n') or len(line) > 16384:
                raise MirrorError('mirror_closed')
            msg = json.loads(line)
            w, h = root.get_width(), root.get_height()
            if not (1 <= w <= 8192 and 1 <= h <= 8192 and w * h <= 16777216):
                raise MirrorError('mirror_unavailable')
            if msg['op'] == 'frame':
                pixels = Gdk.pixbuf_get_from_window(root, 0, 0, w, h)
                if not pixels:
                    raise MirrorError('mirror_unavailable')
                scale = min(1.0, 960 / max(w, h))
                if scale < 1:
                    pixels = pixels.scale_simple(max(1, round(w * scale)), max(1, round(h * scale)),
                                                 GdkPixbuf.InterpType.BILINEAR)
                ok, data = pixels.save_to_bufferv('jpeg', ['quality'], ['64'])
                if not ok or len(data) > MAX_JPEG:
                    raise MirrorError('mirror_unavailable')
                write_header(out, width=w, height=h, size=len(data))
                out.write(data)
                out.flush()
            elif msg['op'] == 'input':
                args, text = input_args(msg['fields'], w, h)
                try:
                    subprocess.run(['/usr/bin/xdotool', *args], input=text, stdout=subprocess.DEVNULL,
                                   stderr=subprocess.DEVNULL, timeout=4, check=True)
                finally:
                    if msg['fields']['kind'] in ('drag', 'hold'):
                        subprocess.run(['/usr/bin/xdotool', 'mouseup', '1'], stdout=subprocess.DEVNULL,
                                       stderr=subprocess.DEVNULL, timeout=1)
                write_header(out, ok=True)
            else:
                raise MirrorError('invalid_input')
        except MirrorError as exc:
            write_header(out, error=exc.code)
            if exc.code in {'invalid_input', 'mirror_geometry_changed'}:
                return True
            Gtk.main_quit()
            return False
        except Exception:
            with contextlib.suppress(OSError):
                write_header(out, error='mirror_unavailable')
            Gtk.main_quit()
            return False
        return True
    GLib.io_add_watch(0, GLib.IO_IN | GLib.IO_HUP | GLib.IO_ERR, request)
    Gtk.main()


if __name__ == '__main__' and len(sys.argv) == 3 and sys.argv[1] == '--worker':
    try:
        worker(sys.argv[2])
    except Exception:
        with contextlib.suppress(OSError):
            write_header(sys.stdout.buffer, error='mirror_unavailable')
