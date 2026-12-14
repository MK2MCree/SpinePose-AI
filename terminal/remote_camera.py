"""Paired-phone camera commands. Media stays in a private directory on the board."""
from contextlib import suppress
from collections import deque
from pathlib import Path
import os
import re
import secrets
import stat
import subprocess
import tempfile
import time


CAPTURES = Path('/var/lib/mindspine-terminal/captures')
ACTIVE = {'preparing', 'recording', 'processing'}
MEDIA_NAME = re.compile(r'\d{8}-\d{6}-[0-9a-f]{12}\.(?:jpg|mp4)', re.ASCII)


def switch_camera(enabled):
    subprocess.run(['systemctl', 'start' if enabled else 'stop', 'mindspine-camera.service'],
                   check=True, timeout=18, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def camera_service_active():
    try:
        result = subprocess.run(['systemctl', 'is-active', '--quiet', 'mindspine-camera.service'],
                                timeout=1, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return result.returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        return False


def capture_name(extension):
    return time.strftime('%Y%m%d-%H%M%S-') + secrets.token_hex(6) + extension


class RemoteCamera:
    def __init__(self, recorder, capture_error, directory=CAPTURES, switch=switch_camera,
                 service_active=camera_service_active):
        self.recorder = recorder
        self.capture_error = capture_error
        self.frames = recorder.frames
        self.directory = Path(directory)
        self.switch = switch
        self.service_active = service_active
        self.start_deadline = 0
        self.results = {}
        self.events = deque(maxlen=64)
        self.saved_events = {}
        self.boot = secrets.token_hex(8)
        self.seq = 0
        self.last_recording = 'idle'
        self.link_codes = {}
        self.bindings = {}
        self.failed_binds = deque()

    def link_code(self, peer):
        now = time.monotonic()
        self.link_codes = {device: pair for device, pair in self.link_codes.items() if now < pair[1]}
        if peer not in self.link_codes:
            used = {pair[0] for pair in self.link_codes.values()}
            code = f'{secrets.randbelow(1000000):06d}'
            while code in used:
                code = f'{secrets.randbelow(1000000):06d}'
            self.link_codes[peer] = (code, now + 300)
        return self.link_codes[peer][0]

    def bind(self, sid, account_key, code):
        now = time.monotonic()
        with self.recorder.lock:
            while self.failed_binds and now - self.failed_binds[0] >= 60:
                self.failed_binds.popleft()
            if len(self.failed_binds) >= 8:
                raise self.capture_error(429, 'bind_rate_limited')
            for peer, (issued, expiry) in list(self.link_codes.items()):
                if expiry > now and secrets.compare_digest(issued, code):
                    del self.link_codes[peer]
                    self.bindings = {key: value for key, value in self.bindings.items() if now < value[2]}
                    self.bindings[sid] = (account_key, peer, now + 8 * 3600)
                    return
            self.failed_binds.append(now)
            raise self.capture_error(403, 'invalid_link_code')

    def bound_peer(self, sid, account_key):
        with self.recorder.lock:
            binding = self.bindings.get(sid)
            if not binding or binding[0] != account_key or time.monotonic() >= binding[2]:
                self.bindings.pop(sid, None)
                raise self.capture_error(403, 'phone_not_bound')
            return binding[1]

    def forget(self, sid):
        with self.recorder.lock:
            self.bindings.pop(sid, None)

    def event(self, kind, peer=None, name=None):
        # Called under the shared recorder lock. Public events contain no phone,
        # patient, filename or media URL.
        self.seq += 1
        self.events.append({'id': self.seq, 'type': kind, 'at': time.time()})
        self.saved_events.pop(self.seq - self.events.maxlen, None)
        if name is not None:
            self.saved_events[self.seq] = (peer, name)

    def saved_item(self, peer, boot, event_id):
        with self.recorder.lock:
            saved = self.saved_events.get(event_id)
            if self.boot != boot or not saved or saved[0] != peer:
                raise self.capture_error(404, 'saved_event_unavailable')
            name = saved[1]
        with self.open_media(peer, name) as stream:
            return self.media_item(name, os.fstat(stream.fileno()))

    @staticmethod
    def media_item(name, info):
        return {'name': name, 'kind': 'photo' if name.endswith('.jpg') else 'video',
                'createdAt': info.st_mtime, 'size': info.st_size, 'url': '/terminal/remote/media/' + name}

    def monitor(self, after):
        with self.recorder.lock:
            item = self.recorder.item
            recording, elapsed = self.last_recording, 0
            if item and item.get('on_finish'):
                recording = item['state']
                elapsed = min(item['target'], time.monotonic() - item['start']) if recording == 'recording' else item['duration']
            return {'boot': self.boot, 'seq': self.seq, 'camera': self.camera_state(),
                    'recording': recording, 'elapsedSeconds': round(elapsed, 2),
                    'events': [event for event in self.events if event['id'] > after]}

    def camera_state(self):
        try:
            self.frames.fresh()
            self.start_deadline = 0
            return 'on'
        except self.capture_error:
            if self.frames.resume_when is not None:
                return 'off'
            return 'starting' if time.monotonic() < self.start_deadline else 'offline'

    def peer_directory(self, peer):
        directory = self.media_directory(peer)
        self.directory.mkdir(mode=0o700, parents=True, exist_ok=True)
        directory.mkdir(mode=0o700, exist_ok=True)
        return directory

    def media_directory(self, peer):
        path = self.directory / peer.replace(':', '')
        if self.directory.is_symlink() or path.is_symlink():
            raise self.capture_error(404, 'media_not_found')
        return path

    def media_list(self, peer, before='', *, limit=50):
        if before and not MEDIA_NAME.fullmatch(before):
            raise self.capture_error(400, 'invalid_cursor')
        directory = self.media_directory(peer)
        if not directory.exists():
            return {'items': [], 'nextBefore': None}
        entries = []
        for path in directory.iterdir():
            if MEDIA_NAME.fullmatch(path.name) and (not before or path.name < before):
                file = path.lstat()
                if stat.S_ISREG(file.st_mode) and file.st_size > 0:
                    entries.append(self.media_item(path.name, file))
        entries.sort(key=lambda entry: entry['name'], reverse=True)
        return {'items': entries[:limit], 'nextBefore': entries[limit - 1]['name'] if len(entries) > limit else None}

    def open_media(self, peer, name):
        if not MEDIA_NAME.fullmatch(name):
            raise self.capture_error(404, 'media_not_found')
        path = self.media_directory(peer) / name
        if path.is_symlink() or not path.is_file():
            raise self.capture_error(404, 'media_not_found')
        try:
            fd = os.open(path, os.O_RDONLY | getattr(os, 'O_NOFOLLOW', 0) | getattr(os, 'O_BINARY', 0))
        except OSError:
            raise self.capture_error(404, 'media_not_found') from None
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            os.close(fd)
            raise self.capture_error(404, 'media_not_found')
        return os.fdopen(fd, 'rb')

    def status(self, owner, result):
        item = self.recorder.item
        recording = result['recording']
        if item and item['state'] in ACTIVE | {'ready'}:
            recording = item['state'] if item['owner'] == owner else 'busy'
        return {'ok': True, 'camera': self.camera_state(), **result, 'recording': recording}

    def handle(self, peer, command):
        if not isinstance(peer, str) or not re.fullmatch(r'(?:[0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}', peer):
            return {'ok': False, 'error': 'invalid_peer'}
        if not isinstance(command, str):
            return {'ok': False, 'error': 'unsupported_command'}
        peer = peer.upper()
        # This namespace cannot match a web session ID. Bluetooth never selects a patient account.
        owner = ('bluetooth:' + peer, peer)
        with self.recorder.lock:
            result = self.results.setdefault(peer, {'recording': 'idle', 'file': None, 'error': None})
            item = self.recorder.item
            active = item and item['state'] in ACTIVE
            try:
                if command == 'camera_on' and self.camera_state() not in {'on', 'starting'}:
                    if active:
                        return {'ok': False, 'error': 'recording_busy'}
                    self.switch(True)
                    self.frames.reset()
                    self.start_deadline = time.monotonic() + 12
                elif command == 'camera_off':
                    if active:
                        return {'ok': False, 'error': 'recording_busy'}
                    self.switch(False)
                    self.frames.reset(resume_when=self.service_active)
                    self.start_deadline = 0
                elif command == 'snapshot':
                    if active and item['owner'] != owner:
                        self.event('photo_failed')
                        return {'ok': False, 'error': 'recording_busy'}
                    self.event('photo_capturing')
                    _, jpeg = self.frames.fresh()
                    self.save_photo(peer, jpeg, result)
                    self.event('photo_saved', peer, result['file'])
                elif command == 'record_start':
                    self.frames.fresh()
                    self.start_recording(peer, owner, result)
                elif command == 'record_stop':
                    self.recorder.stop(owner)
                    self.event('record_stop_requested')
                elif command not in {'camera_on', 'camera_off', 'status'}:
                    return {'ok': False, 'error': 'unsupported_command'}
            except self.capture_error as exc:
                self.command_failed(command)
                return {'ok': False, 'error': exc.code}
            except (OSError, subprocess.SubprocessError):
                self.command_failed(command)
                error = 'camera_control_failed' if command in {'camera_on', 'camera_off'} else 'storage_failed'
                return {'ok': False, 'error': error}
            return {**self.status(owner, result), 'linkCode': self.link_code(peer)}

    def command_failed(self, command):
        if command == 'snapshot':
            self.event('photo_failed')
        elif command == 'record_start':
            self.event('record_failed')

    def save_photo(self, peer, jpeg, result):
        directory = self.peer_directory(peer)
        destination = directory / capture_name('.jpg')
        stream = tempfile.NamedTemporaryFile(dir=directory, prefix='.photo-', delete=False)
        scratch = Path(stream.name)
        try:
            with stream:
                stream.write(jpeg)
            scratch.replace(destination)
        finally:
            scratch.unlink(missing_ok=True)
        result['file'] = destination.name

    def start_recording(self, peer, owner, result):
        directory = self.peer_directory(peer)
        destination = directory / capture_name('.mp4')

        def finish(item):
            # Recorder holds its lock until the completed file and this peer's status agree.
            if item['state'] == 'error':
                result.update(recording='error', error=item['error'])
                self.last_recording = 'error'
                self.event('record_failed')
                return
            try:
                item['path'].chmod(0o600)
                item['path'].replace(destination)
            except OSError:
                result.update(recording='error', error='storage_failed')
                self.last_recording = 'error'
                self.event('record_failed')
                with suppress(OSError):
                    item['path'].unlink(missing_ok=True)
                return
            result.update(recording='ready', file=destination.name, error=None)
            self.last_recording = 'ready'
            self.event('record_saved', peer, destination.name)

        self.recorder.start(owner, 30, output_directory=directory, on_finish=finish, on_state=self.event)
        self.event('record_preparing')
        result.update(recording='preparing', error=None)
