"""Lifetime of an attended desktop share on one authenticated RFCOMM socket."""
import threading


MAX_FRAME = 2 * 1024 * 1024
ERRORS = {'mirror_denied', 'mirror_unavailable', 'mirror_geometry_changed', 'mirror_input_failed'}


def error_code(exc):
    code = getattr(exc, 'code', None)
    if code == 'mirror_closed':
        return 'mirror_ended'
    if code == 'invalid_input':
        return 'invalid_command'
    return code if code in ERRORS else 'mirror_unavailable'


def new_desktop():
    if __package__:
        from .desktop_mirror import DesktopMirror
    else:
        from desktop_mirror import DesktopMirror
    return DesktopMirror()


class MirrorSession:
    def __init__(self, peer, disconnected, backend_factory=new_desktop):
        self.peer = peer
        self.disconnected = disconnected
        self.factory = backend_factory
        self.lock = threading.Lock()
        self.backend = self.cancel = self.worker = None
        self.failure = 'mirror_not_ready'
        self.geometry = None

    def _ask(self, cancel):
        desktop = None
        try:
            desktop = self.factory()
            desktop.start(self.peer, cancel)
            with self.lock:
                if self.cancel is cancel and not cancel.is_set() and not self.disconnected.is_set():
                    self.backend = desktop
                    desktop = None  # The connection now owns the shared desktop.
        except Exception as exc:
            with self.lock:
                if self.cancel is cancel:
                    self.failure = error_code(exc)
        finally:
            if desktop is not None:
                desktop.close()

    def close(self):
        with self.lock:
            if self.cancel:
                self.cancel.set()
            desktop, worker = self.backend, self.worker
            self.backend = self.cancel = self.worker = None
            self.geometry = None
            self.failure = 'mirror_ended'
        if desktop is not None:
            desktop.close()
        if worker:
            worker.join(timeout=2)

    def handle(self, fields):
        command = fields['command']
        if command == 'mirror_close':
            self.close()
            return {'ok': True, 'state': 'closed'}, None
        with self.lock:
            if self.disconnected.is_set():
                return {'ok': False, 'error': 'mirror_ended'}, None
            if command == 'mirror_open' and self.failure:
                self.failure = None
                self.geometry = None
                self.cancel = threading.Event()
                self.worker = threading.Thread(target=self._ask, args=(self.cancel,),
                                               name='terminal-mirror-consent', daemon=True)
                self.worker.start()
            if self.failure:
                return {'ok': False, 'error': self.failure}, None
            desktop = self.backend
        if command == 'mirror_open' or (command == 'mirror_frame' and desktop is None):
            return {'ok': True, 'state': 'active' if desktop else 'pending'}, None
        if desktop is None:
            return {'ok': False, 'error': 'mirror_not_ready'}, None
        try:
            if command == 'mirror_frame':
                width, height, jpeg = desktop.frame()
                if not (1 <= width <= 32768 and 1 <= height <= 32768 and 0 < len(jpeg) <= MAX_FRAME):
                    raise ValueError('invalid_frame')
                self.geometry = (width, height)
                return {'ok': True, 'state': 'active', 'width': width, 'height': height, 'size': len(jpeg)}, jpeg
            if self.geometry is None:
                return {'ok': False, 'error': 'mirror_not_ready'}, None
            if 'width' in fields and (fields['width'], fields['height']) != self.geometry:
                return {'ok': False, 'error': 'mirror_geometry_changed'}, None
            desktop.input(fields)
            return {'ok': True, 'state': 'active'}, None
        except Exception as exc:
            code = error_code(exc)
            if code in ('mirror_ended', 'mirror_unavailable', 'mirror_denied'):
                self.close()
                self.failure = code
            return {'ok': False, 'error': code}, None
