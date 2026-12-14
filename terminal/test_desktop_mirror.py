import contextlib
import json
import os
import socket
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from pathlib import Path

if __package__:
    from . import desktop_mirror as mirror
else:
    import desktop_mirror as mirror


class InputGeometry(unittest.TestCase):
    def test_touch_corners_and_invalid_size(self):
        fields = dict(kind='tap', x=10000, y=0, width=1280, height=800)
        args, _ = mirror.input_args(fields, 1280, 800)
        self.assertEqual(args, ['mousemove', '1279', '0', 'click', '1'])
        with self.assertRaisesRegex(mirror.MirrorError, 'mirror_geometry_changed'):
            mirror.input_args(fields, 800, 1280)
        for value in (-1, True, 10001, '800'):
            with self.assertRaisesRegex(mirror.MirrorError, 'invalid_input'):
                mirror.input_args(dict(fields, x=value), 1280, 800)

    def test_keys_and_literal_text(self):
        args, stdin = mirror.input_args(dict(kind='text', text='测试 $(whoami) -'), 100, 90)
        self.assertIn(b'ctrl+shift+u 6 d 4 b Return', stdin)
        self.assertNotIn(b'whoami', stdin)
        self.assertEqual(args, ['-'])
        for fields in [dict(kind='key', key='Control_L+Alt_L+Delete'), dict(kind='text', text='x\0y')]:
            with self.assertRaisesRegex(mirror.MirrorError, 'invalid_input'):
                mirror.input_args(fields, 100, 90)


@unittest.skipUnless(os.environ.get('RDK_TEST_PRIVATE_XVFB') == '1', 'requires a private Xvfb display')
class PrivateDesktopIntegration(unittest.TestCase):
    """Run as an unprivileged user under xvfb-run. Only logind is a fixture."""
    def test_consent_capture_input_and_local_end(self):
        with tempfile.TemporaryDirectory() as tmp, contextlib.ExitStack() as stack:
            entry_result = Path(tmp) / 'entry.txt'
            fixture = subprocess.Popen([sys.executable, '-c', '''import gi, sys
gi.require_version('Gtk','3.0')
from gi.repository import Gtk
from pathlib import Path
w = Gtk.Window(title='Mirror test entry')
w.set_default_size(400, 180)
w.move(100, 100)
entry = Gtk.Entry()
entry.connect('changed', lambda e: Path(sys.argv[1]).write_text(e.get_text(), encoding='utf-8'))
entry.connect('activate', lambda e: Path(sys.argv[1] + '.activated').touch())
w.add(entry)
w.show_all()
entry.grab_focus()
Gtk.main()
''', str(entry_result)])
            def stop(proc):
                proc.terminate()
                proc.wait(3)
            stack.callback(stop, fixture)
            def xdo(*args):
                return subprocess.check_output(['/usr/bin/xdotool', *args], timeout=5).decode().strip()
            entry_window = xdo('search', '--sync', '--onlyvisible', '--name', '^Mirror test entry$').splitlines()[0]
            target, child = socket.socketpair()
            d = mirror.DesktopMirror()
            d.sock = target
            d.cancelled = threading.Event()
            with child:
                d.process = subprocess.Popen([sys.executable, '-c',
                    "import desktop_mirror as m; m.active_seat_checker=lambda: lambda: True; m.worker('AA:BB:CC:DD:EE:FF')"],
                    cwd=Path(__file__).resolve().parent, stdin=child, stdout=child)
            stack.callback(d.close)
            prompt = xdo('search', '--sync', '--onlyvisible', '--name', '^终端同屏授权$').splitlines()[0]
            with self.assertRaises(TimeoutError):
                target.settimeout(0.05)
                target.recv(1)
            target.settimeout(None)
            geo = dict(line.split('=', 1) for line in xdo('getwindowgeometry', '--shell', prompt).splitlines())
            xdo('mousemove', '--window', prompt, str(int(geo['WIDTH']) - 50), str(int(geo['HEIGHT']) - 20), 'click', '1')
            self.assertTrue(d._header(3)['ok'])
            width, height, initial = d.frame()
            self.assertEqual((width, height), (1280, 800))
            self.assertEqual(initial[:2], b'\xff\xd8')
            self.assertEqual(initial[-2:], b'\xff\xd9')
            def action(kind, **kw):
                d.input(dict(kind=kind, width=width, height=height, **kw))
            xdo('windowfocus', entry_window)
            action('tap', x=1500, y=2300)
            phrase = '可同步中文、标点。@Abc123！' * 24
            action('text', text=phrase)
            for _ in range(40):
                if entry_result.exists() and entry_result.read_text(encoding='utf-8') == phrase:
                    break
                time.sleep(0.05)
            self.assertEqual(entry_result.read_text(encoding='utf-8'), phrase)
            action('key', key='BackSpace')
            action('key', key='Return')
            self.assertTrue(Path(str(entry_result) + '.activated').is_file())
            self.assertEqual(entry_result.read_text(encoding='utf-8'), phrase[:-1])
            action('drag', x=1000, y=2300, toX=2500, toY=2300)
            action('scroll', x=1700, y=2300, steps=-2)
            self.assertNotEqual(d.frame()[2], initial)
            with self.assertRaisesRegex(mirror.MirrorError, 'mirror_geometry_changed'):
                d.input(dict(kind='tap', width=800, height=1280, x=0, y=0))
            # Local touch on the visible end-sharing button revokes immediately.
            indicator = xdo('search', '--sync', '--onlyvisible', '--name', '^手机同屏$').splitlines()[0]
            xdo('mousemove', '--window', indicator, '50', '18', 'click', '1')
            d.process.wait(3)
            with self.assertRaisesRegex(mirror.MirrorError, 'mirror_closed'):
                d.frame()


if __name__ == '__main__':
    unittest.main()
