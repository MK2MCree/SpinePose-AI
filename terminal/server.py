#!/usr/bin/env python3
"""Loopback RDK terminal: ROS JPEG preview, explicit recordings, fixed PC proxy."""
from __future__ import annotations

import argparse
import base64
from collections import OrderedDict
from contextlib import suppress
import hashlib
import http.client
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
import os
from pathlib import Path
import re
import secrets
import select
import signal
import subprocess
import sys
import tempfile
import threading
import time
from urllib.parse import parse_qs, urlsplit

VERSION = 1
MAX_BYTES = 60 * 1024 * 1024
STALE_SECONDS = 3.0
RECORDING_FPS = 12
RECORDING_ACTIVE = {'preparing', 'recording', 'processing'}
SESSION_COOKIE = 'rdk_terminal_session'
AUTH_COOKIES = {'mindspine_auth', 'mindspine_session'}
ID = r'[A-Za-z0-9_-]{1,96}'
FILE = r'[A-Za-z0-9][A-Za-z0-9_.-]{0,159}'
STATIC = {'/terminal/camera': 'index.html', '/terminal/capture.js': 'app.js',
          '/terminal/capture.css': 'styles.css', '/terminal/native-bridge.js': 'native-bridge.js',
          '/terminal/terminal.css': 'terminal.css', '/terminal/touch-keyboard.js': 'touch-keyboard.js',
          '/terminal/touch-keyboard.css': 'touch-keyboard.css',
          '/terminal/refined.css': 'refined.css', '/terminal/refined.js': 'refined.js',
          '/terminal/remote-captures.js': 'remote-captures.js', '/terminal/remote-captures.css': 'remote-captures.css',
          '/terminal/workspace-ui.js': 'workspace-ui.js',
          '/terminal/boot.js': 'boot.js', '/terminal/utilities.css': 'utilities.css',
          '/terminal/vendor/simple-keyboard-3.8.205/index.js': 'vendor/simple-keyboard-3.8.205/index.js',
          '/terminal/vendor/simple-keyboard-3.8.205/index.css': 'vendor/simple-keyboard-3.8.205/index.css',
          '/terminal/vendor/simple-keyboard-layouts-3.4.282/chinese.js': 'vendor/simple-keyboard-layouts-3.4.282/chinese.js'}
for keyboard_file in ('keyboard.js', 'keyboard.css', 'rime-api.js', 'rime-api.wasm',
                      'source/default.yaml', 'source/luna_pinyin.schema.yaml', 'source/luna_pinyin.dict.yaml',
                      'source/symbols.yaml', 'source/essay.txt'):
    keyboard_asset = 'vendor/zh-keyboard-2.2.1/' + keyboard_file
    STATIC['/terminal/' + keyboard_asset] = keyboard_asset
STATIC['/terminal/wowtype-keyboard.js'] = 'wowtype-keyboard.js'
KEYBOARD_HELPER = '/root/mindspine-terminal-keyboard-control.sh'
PUBLIC_SUFFIXES = {'.html', '.js', '.css', '.png', '.jpg', '.jpeg', '.webp', '.svg',
                   '.ico', '.woff', '.woff2', '.ttf', '.mp4', '.json'}


class TerminalError(Exception):
    def __init__(self, status, code):
        self.status, self.code = status, code
        super().__init__(code)


def safe_target(target):
    try:
        parsed = urlsplit(target)
    except ValueError:
        return False
    if (len(target) > 16384 or parsed.scheme or parsed.netloc or parsed.fragment or
            not parsed.path.startswith('/') or '%' in parsed.path or '\\' in parsed.path or
            any(ord(c) < 32 or ord(c) == 127 for c in target) or
            any(part in {'.', '..', ''} or part.startswith('.') for part in parsed.path.split('/')[1:])
            and parsed.path != '/'):
        return False
    return True


def load_manifest(public):
    path = Path(public) / 'manifest.json'
    if not path.is_file() or path.is_symlink():
        return frozenset()
    try:
        entries = json.loads(path.read_text(encoding='utf-8'))
        if not isinstance(entries, list) or len(entries) > 10000:
            raise ValueError('invalid manifest')
        for entry in entries:
            if (not isinstance(entry, str) or not safe_target(entry) or '?' in entry or
                    Path(entry).suffix.lower() not in PUBLIC_SUFFIXES or
                    entry.startswith(('/api/', '/terminal/', '/camera/', '/temp/', '/generated/'))):
                raise ValueError('invalid manifest path')
        return frozenset(entries)
    except (OSError, ValueError, TypeError):
        raise ValueError('Invalid public resource manifest') from None


def proxy_allowed(method, target):
    if not safe_target(target):
        return False
    parsed = urlsplit(target)
    p = parsed.path
    exact = {
        '/health/ready': {'GET'}, '/health/live': {'GET'}, '/api/auth/me': {'GET'},
        '/api/session': {'GET'},
        '/api/auth/register': {'POST'}, '/api/auth/login': {'POST'}, '/api/auth/logout': {'POST'},
        '/api/upload': {'POST'}, '/api/rgb': {'POST'}, '/api/cases': {'GET', 'POST'},
        '/api/cases/default/workspace': {'GET'}, '/api/gait/health': {'GET'},
        '/api/gait/jobs': {'GET', 'POST'},
        '/api/personal-case': {'GET'}, '/api/personal-case/profile': {'PUT'},
        '/api/personal-case/entries': {'POST'}, '/api/questionnaire/schema': {'GET'},
        '/api/agent/plugins': {'GET'}, '/api/spine-agent/knowledge-status': {'GET'},
        '/api/spine-agent/third-party': {'GET'}, '/api/knowledge/search': {'GET'},
        '/api/xray': {'POST'}, '/api/windowing': {'POST'}, '/api/crop': {'POST'},
        '/api/report_ai/status': {'GET'}, '/api/export_pdf': {'GET'},
        '/api/pseudoct/status': {'GET'}, '/api/pseudoct/reload': {'POST'},
        '/api/pseudoct/single': {'POST'}, '/api/pseudoct/batch': {'POST'},
        '/api/pseudoct/loop_to_xray': {'POST'}, '/api/xray/batch/start': {'POST'},
        '/api/xray/batch_left_start': {'POST'}, '/api/rgb/batch/start': {'POST'},
        '/api/rgb/batch_pipeline_start': {'POST'},
    }
    verb = 'GET' if method == 'HEAD' else method
    allowed = verb in exact.get(p, set())
    patterns = [
        (r'/api/auth/avatar/' + ID, {'GET'}),
        (r'/api/personal-case/entries/' + ID, {'DELETE'}),
        (r'/api/batch_jobs/' + ID, {'GET'}),
        (r'/api/gait/jobs/' + ID, {'GET', 'DELETE'}),
        (r'/api/gait/jobs/' + ID + r'/report', {'GET'}),
        (r'/api/gait/jobs/' + ID + r'/(rerun|review)', {'POST'}),
        (r'/api/gait/jobs/' + ID + r'/files/' + FILE, {'GET'}),
        (r'/api/cases/' + ID + r'/(workspace|timeline|insights|report\.pdf)', {'GET'}),
        (r'/api/cases/' + ID + r'/consent', {'PUT'}),
        (r'/api/cases/' + ID + r'/(questionnaire|agent/messages|reports)', {'POST'}),
        (r'/api/cases/' + ID + r'/members', {'GET', 'POST'}),
        (r'/api/cases/' + ID + r'/members/' + ID, {'PUT', 'DELETE'}),
        (r'/api/cases/' + ID + r'/reports/' + ID + r'/report\.(pdf|docx)', {'GET'}),
        (r'/api/cases/' + ID + r'/agent/attachments', {'POST'}),
        (r'/api/cases/' + ID + r'/agent/attachments/' + ID, {'GET'}),
        (r'/api/cases/' + ID + r'/agent/tool-runs', {'GET', 'POST'}),
        (r'/api/cases/' + ID + r'/agent/tool-runs/' + ID, {'GET', 'DELETE'}),
        (r'/api/cases/' + ID + r'/agent/tool-runs/' + ID + r'/files/' + ID + '/' + FILE, {'GET'}),
        (r'/api/agent-actions/' + ID + r'/(confirm|refresh-confirmation)', {'POST'}),
        (r'/api/jobs/' + ID, {'GET'}),
        (r'/api/review-tasks/' + ID + r'/resolve', {'POST'}),
        (r'/(temp|generated)/(?:' + ID + r'/)*' + FILE, {'GET'}),
    ]
    allowed |= any(verb in verbs and re.fullmatch(pattern, p) for pattern, verbs in patterns)
    if not allowed or '..' in p:
        return False
    try:
        query = parse_qs(parsed.query, keep_blank_values=True, max_num_fields=12)
    except ValueError:
        return False
    permitted = set()
    if p == '/api/gait/jobs': permitted = {'case_id', 'limit'}
    elif '/files/' in p: permitted = {'download'}
    elif p in {'/api/pseudoct/status', '/api/pseudoct/reload'}: permitted = {'mode'}
    elif p == '/api/export_pdf': permitted = {'audience', 'use_ai', 'id'}
    elif p.endswith('/insights'): permitted = {'start_date', 'end_date'}
    elif p == '/api/knowledge/search': permitted = {'q', 'audience', 'limit'}
    elif re.fullmatch(r'/api/jobs/' + ID, p): permitted = {'case_id'}
    return set(query) <= permitted and all(len(values) == 1 for values in query.values())


def inject_terminal_html(data, page_path='', page_query=''):
    # Normalizing newlines matches HTML script text processing and CSP hashing.
    html = data.decode('utf-8').replace('\r\n', '\n').replace('\r', '\n')
    refined_page = bool(page_path and page_path not in {'/login.html', '/register.html'})
    query = parse_qs(page_query)
    compact_home = (page_path == '/health-home.html' and query.get('terminal_view') != ['full']
                    and query.get('mode') != ['demo'] and query.get('demo') != ['1'])
    # The compact terminal home owns its data request. Do not mount a hidden
    # desktop dashboard (and its chart engine/polling) behind it.
    if compact_home and 'id="health-dashboard-root"' in html:
        html = (Path(__file__).parent / 'public' / 'home.html').read_text(encoding='utf-8')
    compiled_utilities = refined_page and bool(re.search(r'<script\b[^>]*src=["\'][^"\']*tailwind-theme\.js(?:\?[^"\']*)?["\']', html, re.I))
    if compiled_utilities:
        html = re.sub(r'<script\b[^>]*src=["\'][^"\']*(?:vendor/tailwindcss-3\.4\.17/tailwind\.min\.js|tailwind-theme\.js)(?:\?[^"\']*)?["\'][^>]*>\s*</script>', '', html, flags=re.I)
    injected = ('<script src="/terminal/native-bridge.js"></script>'
                '<script defer src="/terminal/vendor/simple-keyboard-3.8.205/index.js"></script>'
                '<script type="module" defer src="/terminal/touch-keyboard.js"></script>'
                '<link rel="stylesheet" href="/terminal/terminal.css">'
                '<link rel="stylesheet" href="/terminal/vendor/simple-keyboard-3.8.205/index.css">'
                '<link rel="stylesheet" href="/terminal/vendor/zh-keyboard-2.2.1/keyboard.css">'
                '<link rel="stylesheet" href="/terminal/touch-keyboard.css">')
    head = re.search(r'<head(?:\s[^>]*)?>', html, re.I)
    html = html[:head.end()] + injected + html[head.end():] if head else injected + html
    # Authentication keeps its existing markup, style cascade and keyboard.
    if refined_page:
        html = re.sub(r'<html\b', '<html data-terminal="true" data-terminal-phase="loading"', html, count=1, flags=re.I)
        critical = ('<style id="terminal-first-paint">'
                    'html[data-terminal-phase]:not([data-terminal-phase="ready"]) body>*:not(#terminal-boot-status){visibility:hidden!important}'
                    '#terminal-boot-status{position:fixed;inset:0;z-index:2147483001;display:grid;place-content:center;gap:24px;text-align:center;background:var(--si-bg,#f7f6fc);color:var(--si-text,#1b1830);font:22px/1.5 sans-serif}'
                    '#terminal-boot-status a{padding:16px 28px;color:inherit;border:1px solid #d9d3ec;border-radius:12px;text-decoration:none}'
                    'html[data-terminal-phase="ready"] #terminal-boot-status{display:none}'
                    'html:not([data-terminal-phase="error"]) #terminal-boot-status a{display:none}'
                    '</style><script>' + (Path(__file__).parent / 'public' / 'boot.js').read_text(encoding='utf-8') + '</script>')
        html = re.sub(r'<head(?:\s[^>]*)?>', lambda m: m.group(0) + critical, html, count=1, flags=re.I)
        status = ('<div id="terminal-boot-status" role="status"><span id="terminal-boot-title">正在打开</span>'
                  '<a href="">重新加载</a></div>')
        html = re.sub(r'<body\b[^>]*>', lambda m: m.group(0) + status, html, count=1, flags=re.I)
        refined = (('<link rel="stylesheet" href="/terminal/utilities.css?v=20261113-4">' if compiled_utilities else '') +
                   '<link rel="stylesheet" href="/terminal/refined.css?v=20261113-4">'
                   '<script defer src="/terminal/refined.js?v=20261113-4"></script>'
                   '<script defer src="/terminal/workspace-ui.js?v=20261113-4"></script>'
                   '<link rel="stylesheet" href="/terminal/remote-captures.css">'
                   '<script defer src="/terminal/remote-captures.js"></script>')
        html = re.sub(r'</head\s*>', lambda _: refined + '</head>', html, count=1, flags=re.I)
    hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(match.group(1).encode()).digest()).decode() + "'"
              for match in re.finditer(r'<script\b[^>]*>([\s\S]*?)</script\s*>', html, re.I) if match.group(1).strip()]
    policy = ("default-src 'self'; img-src 'self' blob: data:; media-src 'self' blob:; connect-src 'self'; "
              "font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'wasm-unsafe-eval' " + ' '.join(hashes) +
              "; frame-src 'self'; frame-ancestors 'self'; object-src 'none'; base-uri 'none'; form-action 'self'")
    return html.encode('utf-8'), policy


def upstream_address(url):
    parsed = urlsplit(url)
    if parsed.scheme != 'http' or parsed.hostname not in {'127.0.0.1', 'localhost'} or \
            parsed.username or parsed.password or parsed.path not in {'', '/'} or parsed.query or parsed.fragment:
        raise ValueError('Upstream must be a fixed loopback HTTP origin')
    return parsed.hostname, parsed.port or 80


def auth_cookie_header(raw):
    cookie = SimpleCookie()
    try:
        cookie.load(raw or '')
    except Exception:
        return ''
    return '; '.join(f'{name}={cookie[name].value}' for name in AUTH_COOKIES if name in cookie)


def validate_recording_timing(frames, elapsed, encoded_duration=None):
    # image2pipe assigns 1/RECORDING_FPS s to each supplied frame. Reject slow capture rather
    # than silently shortening time or duplicating a stale picture to fill gaps.
    if elapsed < 1 or frames < max(RECORDING_FPS - .5, elapsed * (RECORDING_FPS - .5)):
        raise TerminalError(503, 'insufficient_camera_frames')
    if encoded_duration is not None and (not 0.8 <= encoded_duration <= 31 or
            abs(encoded_duration - elapsed) > max(.25, elapsed * .05) or
            abs(encoded_duration - frames / RECORDING_FPS) > .15):
        raise TerminalError(503, 'recording_timing_invalid')


class FrameHub:
    def __init__(self):
        self.condition = threading.Condition()
        self.jpeg = None
        self.received = None
        self.stamp = None
        self.frames = 0
        self.resume_when = None
        self.next_resume_check = 0

    def reset(self, resume_when=None):
        with self.condition:
            self.resume_when = resume_when
            self.next_resume_check = 0
            self.jpeg = self.received = self.stamp = None
            self.condition.notify_all()

    def publish(self, jpeg, stamp):
        if not jpeg.startswith(b'\xff\xd8') or not jpeg.endswith(b'\xff\xd9') or len(jpeg) > 8 * 1024 * 1024:
            return
        with self.condition:
            if self.resume_when is not None:
                # Discard queued ROS messages after a stop, but resume when a
                # local operator starts the capture service independently.
                now = time.monotonic()
                if now < self.next_resume_check:
                    return
                self.next_resume_check = now + 1
                if not self.resume_when():
                    return
                self.resume_when = None
            if stamp == self.stamp:
                return
            self.jpeg, self.stamp, self.received = jpeg, stamp, time.monotonic()
            self.frames += 1
            self.condition.notify_all()

    def get(self):
        with self.condition:
            age = None if self.received is None else max(0, time.monotonic() - self.received)
            return self.frames, self.jpeg, age

    def fresh(self):
        seq, jpeg, age = self.get()
        if jpeg is None or age is None or age > STALE_SECONDS:
            raise TerminalError(503, 'camera_offline')
        return seq, jpeg


class Sessions:
    def __init__(self):
        self.items = OrderedDict()
        self.lock = threading.Lock()

    def lookup(self, cookie, create=False):
        values = SimpleCookie()
        try:
            values.load(cookie or '')
        except Exception:
            pass
        sid = values[SESSION_COOKIE].value if SESSION_COOKIE in values else ''
        with self.lock:
            now = time.monotonic()
            for key, (_, touched) in list(self.items.items()):
                if now - touched > 8 * 3600:
                    self.items.pop(key)
            if sid in self.items:
                token = self.items[sid][0]
                self.items[sid] = (token, now)
                return sid, token
            if not create:
                return None, None
            sid, token = secrets.token_hex(24), secrets.token_hex(32)
            self.items[sid] = (token, now)
            while len(self.items) > 256:
                self.items.popitem(last=False)
            return sid, token


class Upstream:
    def __init__(self, url):
        self.host, self.port = upstream_address(url)
        self.health_lock = threading.Lock()
        self.health_at = 0
        self.health_cache = {'online': False, 'ready': False, 'error': 'not_checked'}

    def request(self, method, target, body=None, headers=None, timeout=20):
        connection = http.client.HTTPConnection(self.host, self.port, timeout=timeout)
        try:
            connection.request(method, target, body=body, headers=headers or {})
            return connection, connection.getresponse()
        except (OSError, http.client.HTTPException):
            connection.close()
            raise TerminalError(503, 'backend_offline') from None
        except TerminalError:
            connection.close()
            raise

    def user(self, cookie):
        connection, response = self.request('GET', '/api/auth/me', headers={'Cookie': auth_cookie_header(cookie)}, timeout=4)
        try:
            data = response.read(65536)
            if response.status != 200:
                raise TerminalError(401 if response.status in (401, 403) else 503, 'login_required' if response.status in (401, 403) else 'backend_unavailable')
            try:
                user = json.loads(data)['user']['id']
            except (ValueError, KeyError, TypeError):
                raise TerminalError(503, 'invalid_backend_response') from None
            if not isinstance(user, str) or not re.fullmatch(ID, user):
                raise TerminalError(503, 'invalid_backend_response')
            return user
        finally:
            connection.close()

    def health(self):
        # A slow PC never serializes camera streaming; cache a short health sample.
        if time.monotonic() - self.health_at < 2:
            return self.health_cache.copy()
        if not self.health_lock.acquire(blocking=False):
            return self.health_cache.copy()
        try:
            connection = None
            try:
                connection, response = self.request('GET', '/health/ready', timeout=2)
                response.read(65536)
                self.health_cache = {'online': True, 'ready': response.status == 200,
                                     'error': None if response.status == 200 else 'backend_not_ready'}
            except (TerminalError, OSError, http.client.HTTPException):
                self.health_cache = {'online': False, 'ready': False, 'error': 'backend_offline'}
            finally:
                if connection:
                    connection.close()
            self.health_at = time.monotonic()
            return self.health_cache.copy()
        finally:
            self.health_lock.release()


class Recorder:
    def __init__(self, frames, directory=None):
        self.frames = frames
        self.temp = tempfile.TemporaryDirectory(prefix='rdk-terminal-', dir=directory)
        self.directory = Path(self.temp.name)
        self.lock = threading.RLock()
        self.item = None
        self.thread = None

    def cleanup(self):
        with self.lock:
            if self.item and self.item['state'] not in RECORDING_ACTIVE and \
                    time.monotonic() - self.item['updated'] > 1800:
                self.item['path'].unlink(missing_ok=True)
                self.item = None

    def status(self, sid):
        self.cleanup()
        with self.lock:
            item = self.item
            if not item or item['owner'][0] != sid:
                return {'state': 'idle', 'id': None, 'durationSeconds': 0, 'error': None,
                        'frameCount': 0, 'effectiveFps': 0}
            elapsed = min(item['target'], time.monotonic() - item['start']) if item['state'] == 'recording' else item['duration']
            capture_duration = elapsed if item['state'] == 'recording' else item.get('captureDuration', 0)
            return {'state': item['state'], 'id': item['id'], 'durationSeconds': round(elapsed, 2), 'error': item['error'],
                    'frameCount': item.get('frameCount', 0),
                    'effectiveFps': round(item.get('frameCount', 0) / capture_duration, 2) if capture_duration >= .5 else 0}

    def start(self, owner, duration, *, output_directory=None, on_finish=None, on_state=None):
        if type(duration) not in (int, float) or not 5 <= duration <= 30:
            raise TerminalError(400, 'duration_must_be_5_to_30')
        with self.lock:
            self.frames.fresh()
            if self.item and self.item['state'] in RECORDING_ACTIVE:
                raise TerminalError(409, 'recording_busy')
            if self.item and self.item['state'] == 'ready' and self.item['owner'] != owner:
                raise TerminalError(409, 'recording_busy')
            if self.item:
                self.item['path'].unlink(missing_ok=True)
            rid = secrets.token_hex(16)
            path = output_directory / ('.' + rid + '.mp4') if output_directory else self.directory / (rid + '.mp4')
            self.item = {'id': rid, 'owner': owner, 'path': path, 'on_finish': on_finish,
                         'state': 'preparing', 'on_state': on_state, 'target': float(duration), 'duration': 0,
                         'frameCount': 0, 'captureDuration': 0,
                         'start': time.monotonic(), 'updated': time.monotonic(), 'error': None,
                         'stop': threading.Event(), 'cancel': threading.Event()}
            self.thread = threading.Thread(target=self._record, args=(self.item,), daemon=True)
            self.thread.start()
            return {'id': rid, 'state': 'preparing'}

    def stop(self, owner):
        with self.lock:
            if not self.item or self.item['owner'] != owner:
                raise TerminalError(404, 'recording_not_found')
            if self.item['state'] in {'preparing', 'recording'}:
                self.item['stop'].set()
            return {'id': self.item['id'], 'state': self.item['state']}

    def cancel(self, sid):
        with self.lock:
            if self.item and self.item['owner'][0] == sid:
                self.item['cancel'].set()
                self.item['stop'].set()
                if self.item['state'] not in RECORDING_ACTIVE:
                    self.item['path'].unlink(missing_ok=True)
                    self.item = None

    def discard(self, owner, rid=None):
        with self.lock:
            if not self.item or self.item['owner'] != owner or (rid is not None and self.item['id'] != rid):
                raise TerminalError(404, 'recording_not_found')
            if self.item['state'] not in {'ready', 'error'}:
                raise TerminalError(409, 'recording_busy')
            self.item['path'].unlink(missing_ok=True)
            self.item = None
            return {'state': 'idle', 'id': None}

    def file(self, owner, rid):
        self.cleanup()
        with self.lock:
            if not self.item or self.item['owner'] != owner or self.item['id'] != rid:
                raise TerminalError(404, 'recording_not_found')
            if self.item['state'] != 'ready':
                raise TerminalError(409, 'recording_not_ready')
            # Open while holding the lock; deletion by another start cannot replace
            # this descriptor with a different user's recording.
            return self.item['path'].open('rb')

    def _record(self, item):
        process = None
        sent = 0
        started = time.monotonic()
        try:
            command = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-nostdin', '-y',
                       '-probesize', '32', '-analyzeduration', '0', '-threads', '0', '-filter_threads', '1',
                       '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', str(RECORDING_FPS), '-i', 'pipe:0',
                       '-an', '-vf', 'scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2',
                       '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '25', '-pix_fmt', 'yuv420p',
                       '-threads', '4', '-tune', 'zerolatency',
                       '-movflags', '+faststart', '-fs', str(MAX_BYTES), str(item['path'])]
            process = subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL,
                                       stderr=subprocess.DEVNULL, start_new_session=True)
            os.set_blocking(process.stdin.fileno(), False)
            last_seq = 0
            next_frame = started
            while time.monotonic() - started < item['target'] and not item['stop'].is_set():
                if item['cancel'].is_set():
                    raise TerminalError(409, 'recording_cancelled')
                now = time.monotonic()
                if now < next_frame:
                    item['stop'].wait(min(next_frame - now, 0.1))
                    continue
                seq, jpeg, age = self.frames.get()
                if age is None or age > STALE_SECONDS:
                    raise TerminalError(503, 'camera_stream_lost')
                if seq == last_seq:
                    with self.frames.condition:
                        self.frames.condition.wait(timeout=0.05)
                    continue
                pending = memoryview(jpeg)
                deadline = time.monotonic() + 2
                while pending:
                    if process.poll() is not None or time.monotonic() > deadline or item['cancel'].is_set():
                        raise TerminalError(503, 'encoder_unavailable')
                    if select.select([], [process.stdin.fileno()], [], 0.1)[1]:
                        try:
                            pending = pending[os.write(process.stdin.fileno(), pending):]
                        except BlockingIOError:
                            continue
                sent += 1
                last_seq = seq
                if sent == 1:
                    # Do not count codec initialization as lost recording time.
                    started = time.monotonic()
                    with self.lock:
                        item.update(state='recording', start=started)
                        if item.get('on_state'):
                            item['on_state']('recording')
                with self.lock:
                    item['frameCount'] = sent
                # Anchored cadence recovers small scheduling jitter without
                # copying frames or permanently shifting every later deadline.
                next_frame = started + sent / RECORDING_FPS
                if item['path'].exists() and item['path'].stat().st_size >= MAX_BYTES:
                    raise TerminalError(413, 'recording_too_large')
            if item['cancel'].is_set():
                raise TerminalError(409, 'recording_cancelled')
            elapsed = time.monotonic() - started
            validate_recording_timing(sent, elapsed)
            with self.lock:
                item.update(state='processing', duration=elapsed, captureDuration=elapsed, updated=time.monotonic())
                if item.get('on_state'):
                    item['on_state']('record_processing')
            process.stdin.close()
            if process.wait(timeout=15) != 0 or not item['path'].is_file():
                raise TerminalError(503, 'encoding_failed')
            if item['path'].stat().st_size > MAX_BYTES:
                raise TerminalError(413, 'recording_too_large')
            probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,nb_frames',
                                    '-of', 'json', str(item['path'])], capture_output=True, text=True, timeout=5, check=True)
            metadata = json.loads(probe.stdout)
            duration = float(metadata['format']['duration'])
            video = [stream for stream in metadata.get('streams', []) if stream.get('codec_type') == 'video']
            if len(video) != 1 or int(video[0].get('nb_frames', 0)) != sent:
                raise TerminalError(503, 'recording_frame_count_invalid')
            validate_recording_timing(sent, elapsed, duration)
            if item['cancel'].is_set():
                raise TerminalError(409, 'recording_cancelled')
            self._finish(item, state='ready', duration=duration)
        except Exception as exc:
            with suppress(OSError):
                item['path'].unlink(missing_ok=True)
            captured = 0 if item['state'] == 'preparing' else max(0, time.monotonic() - started)
            self._finish(item, state='error', error=exc.code if isinstance(exc, TerminalError) else 'encoding_failed',
                         duration=item.get('captureDuration') or captured,
                         captureDuration=item.get('captureDuration') or captured)
        finally:
            if process is not None:
                if process.poll() is None:
                    process.terminate()
                    try:
                        process.wait(timeout=2)
                    except subprocess.TimeoutExpired:
                        process.kill(); process.wait(timeout=2)
                if process.stdin and not process.stdin.closed:
                    process.stdin.close()

    def _finish(self, item, **result):
        with self.lock:
            item.update(updated=time.monotonic(), **result)
            if item.get('on_finish'):
                item['on_finish'](item)
                self.item = None

    def close(self):
        with self.lock:
            if self.item:
                self.item['cancel'].set(); self.item['stop'].set()
        if self.thread:
            self.thread.join(timeout=25)
        self.temp.cleanup()


class TerminalServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True

    def __init__(self, address, public, upstream, frames=None, tempdir=None):
        super().__init__(address, Handler)
        self.public = Path(public)
        self.manifest = load_manifest(self.public)
        self.proxy_slots = threading.BoundedSemaphore(6)
        self.upstream = upstream
        self.frames = frames or FrameHub()
        self.sessions = Sessions()
        self.recorder = Recorder(self.frames, tempdir)
        self.remote_camera = None
        self.hosts = {f'127.0.0.1:{self.server_port}', f'localhost:{self.server_port}'}
        self.cleanup_stop = threading.Event()
        self.cleanup_thread = threading.Thread(target=self._cleanup, daemon=True)
        self.cleanup_thread.start()

    def enable_bluetooth(self):
        if __package__:
            from . import bluetooth_profile, remote_camera
        else:
            import bluetooth_profile, remote_camera
        self.remote_camera = remote_camera.RemoteCamera(self.recorder, TerminalError)
        self.close_bluetooth = bluetooth_profile.start(self.remote_camera.handle, self.remote_camera)

    def _cleanup(self):
        while not self.cleanup_stop.wait(30):
            self.recorder.cleanup()

    def server_close(self):
        if getattr(self, 'close_bluetooth', None):
            self.close_bluetooth()
            self.close_bluetooth = None
        if hasattr(self, 'recorder'):
            self.cleanup_stop.set()
            self.recorder.close()
        super().server_close()


class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    server_version = 'RDKTerminal/1'

    def log_message(self, *_args):
        pass  # No URLs, credentials, identities, or image content in access logs.

    def setup(self):
        super().setup()
        self.connection.settimeout(30)

    def reply(self, status, payload, mime='application/json; charset=utf-8', headers=(), policy=None,
              cache_control='no-store'):
        data = json.dumps(payload, ensure_ascii=False).encode() if isinstance(payload, dict) else payload
        self.send_response(status)
        self.send_header('Content-Type', mime)
        if status != 304:
            self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', cache_control)
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Referrer-Policy', 'no-referrer')
        self.send_header('Content-Security-Policy', policy or "default-src 'self'; img-src 'self' blob: data:; media-src 'self' blob:; connect-src 'self'; font-src 'self' data:; style-src 'self'; script-src 'self'; frame-ancestors 'self'; base-uri 'none'; object-src 'none'")
        for name, value in headers:
            self.send_header(name, value)
        self.end_headers()
        if self.command != 'HEAD' and status != 304:
            self.wfile.write(data)

    def asset_cache_policy(self, path, local=False):
        # Call only for an exact STATIC mapping or public manifest entry. HTML,
        # JSON, video and every API/private-file route retain their own policy.
        if Path(path).suffix.lower() not in {
                '.css', '.js', '.woff', '.woff2', '.ttf', '.png', '.jpg',
                '.jpeg', '.webp', '.svg', '.ico'}:
            return None
        query = parse_qs(urlsplit(self.path).query, keep_blank_values=True)
        if local and query == {'v': ['20261113-4']}:
            return 'private, max-age=86400'
        return 'private, no-cache'

    def session(self, create=False):
        return self.server.sessions.lookup(self.headers.get('Cookie'), create)

    def guard(self):
        host = self.headers.get('Host')
        origin = self.headers.get('Origin')
        if host not in self.server.hosts or (origin and origin != 'http://' + host):
            raise TerminalError(403, 'invalid_origin')
        if not safe_target(self.path):
            raise TerminalError(400, 'invalid_path')
        if self.headers.get('Sec-Fetch-Site') in {'cross-site', 'same-site'}:
            raise TerminalError(403, 'invalid_origin')
        if self.command not in {'GET', 'HEAD'}:
            sid, token = self.session()
            supplied = self.headers.get('X-Terminal-Token', '')
            if not sid or origin != 'http://' + host or not secrets.compare_digest(supplied, token):
                raise TerminalError(403, 'invalid_token')
        elif urlsplit(self.path).path == '/api/export_pdf' and parse_qs(urlsplit(self.path).query).get('use_ai') == ['1']:
            sid, token = self.session()
            if not sid or not secrets.compare_digest(self.headers.get('X-Terminal-Token', ''), token):
                raise TerminalError(403, 'invalid_token')

    def body(self, maximum=MAX_BYTES):
        if self.headers.get('Transfer-Encoding'):
            raise TerminalError(400, 'chunked_request_unsupported')
        try:
            size = int(self.headers.get('Content-Length', '0'))
        except ValueError:
            raise TerminalError(400, 'invalid_content_length') from None
        if size < 0 or size > maximum:
            raise TerminalError(413, 'request_too_large')
        value = self.rfile.read(size)
        if len(value) != size:
            raise TerminalError(400, 'incomplete_request')
        return value

    def owner(self):
        sid, _ = self.session()
        if not sid:
            raise TerminalError(401, 'login_required')
        return sid, self.server.upstream.user(self.headers.get('Cookie'))

    def handle_request(self):
        try:
            self.guard()
            self.route()
        except TerminalError as exc:
            self.close_connection = True
            self.reply(exc.status, {'code': exc.status, 'error': exc.code})
        except (BrokenPipeError, ConnectionResetError, TimeoutError):
            self.close_connection = True
        except Exception:
            self.close_connection = True
            self.reply(500, {'code': 500, 'error': 'terminal_error'})

    do_GET = handle_request
    do_POST = handle_request
    do_PUT = handle_request
    do_DELETE = handle_request
    do_HEAD = handle_request

    def route(self):
        parsed = urlsplit(self.path)
        if self.command in {'GET', 'HEAD'} and parsed.path in {'/', '/index.html', '/index1.html'}:
            self.reply(302, b'', headers=[('Location', '/health-home.html')])
        elif self.command == 'GET' and self.path == '/terminal/session':
            sid, token = self.session(create=True)
            self.reply(200, {'token': token, 'version': VERSION, 'appId': 'rdk-terminal'},
                       headers=[('Set-Cookie', f'{SESSION_COOKIE}={sid}; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800')])
        elif parsed.path.startswith('/terminal/remote/'):
            self.remote_route(parsed)
        elif self.command == 'GET' and self.path == '/terminal/status':
            sid, _ = self.session()
            frames, jpeg, age = self.server.frames.get()
            self.reply(200, {'camera': {'online': jpeg is not None and age <= STALE_SECONDS,
                                      'frames': frames, 'ageSeconds': None if age is None else round(age, 3)},
                             'recording': self.server.recorder.status(sid),
                             'backend': self.server.upstream.health(), 'version': VERSION})
        elif self.command == 'POST' and self.path == '/terminal/keyboard/candidates':
            try:
                data = json.loads(self.body(512))
            except (UnicodeError, ValueError):
                raise TerminalError(400, 'invalid_json') from None
            if not isinstance(data, dict):
                raise TerminalError(400, 'invalid_ime_input')
            spelling, context = data.get('spelling'), data.get('context', '')
            if (not isinstance(spelling, str) or not re.fullmatch("[a-z']{0,64}", spelling)
                    or not isinstance(context, str) or not re.fullmatch(r'[\u3400-\u9fff]{0,16}', context)):
                raise TerminalError(400, 'invalid_ime_input')
            if __package__:
                from .wowtype_ime import lookup
            else:
                from wowtype_ime import lookup
            try:
                self.reply(200, {'engine': 'WowType', 'candidates': lookup(spelling, context)})
            except (OSError, RuntimeError):
                raise TerminalError(503, 'wowtype_unavailable') from None
        elif parsed.path in {'/terminal/keyboard/status', '/terminal/keyboard/show', '/terminal/keyboard/hide'}:
            action = parsed.path.rsplit('/', 1)[1]
            if parsed.query or self.command != ('GET' if action == 'status' else 'POST'):
                raise TerminalError(404, 'not_found')
            if action != 'status':
                self.body(1024)
            if not Path(KEYBOARD_HELPER).is_file():
                raise TerminalError(503, 'keyboard_unavailable')
            try:
                result = subprocess.run([KEYBOARD_HELPER, action], capture_output=True, timeout=5, check=True)
                keyboard = json.loads(result.stdout)
                if not isinstance(keyboard, dict) or len(result.stdout) > 16384:
                    raise ValueError('invalid keyboard status')
            except (OSError, ValueError, subprocess.SubprocessError):
                raise TerminalError(503, 'keyboard_unavailable') from None
            self.reply(200, {'keyboard': keyboard})
        elif self.command == 'GET' and self.path.split('?', 1)[0] == '/camera/frame.jpg':
            _, jpeg = self.server.frames.fresh()
            self.reply(200, jpeg, 'image/jpeg')
        elif self.command == 'POST' and self.path == '/camera/snapshot':
            self.body(1024)
            self.owner()
            _, jpeg = self.server.frames.fresh()
            self.reply(200, jpeg, 'image/jpeg')
        elif self.command == 'POST' and self.path == '/camera/record/start':
            try:
                data = json.loads(self.body(1024))
            except ValueError:
                raise TerminalError(400, 'invalid_json') from None
            if not isinstance(data, dict) or set(data) != {'durationSeconds'}:
                raise TerminalError(400, 'invalid_recording_options')
            self.reply(202, self.server.recorder.start(self.owner(), data['durationSeconds']))
        elif self.command == 'POST' and self.path == '/camera/record/stop':
            self.body(1024)
            self.reply(200, self.server.recorder.stop(self.owner()))
        elif self.command == 'POST' and self.path == '/camera/record/discard':
            raw = self.body(1024)
            try:
                data = json.loads(raw) if raw else {}
            except ValueError:
                raise TerminalError(400, 'invalid_json') from None
            if not isinstance(data, dict) or set(data) - {'id'} or ('id' in data and
                    (not isinstance(data['id'], str) or not re.fullmatch(r'[a-f0-9]{32}', data['id']))):
                raise TerminalError(400, 'invalid_recording_options')
            self.reply(200, self.server.recorder.discard(self.owner(), data.get('id')))
        elif self.command in {'GET', 'HEAD'} and re.fullmatch(r'/camera/record/[a-f0-9]{32}\.mp4', self.path):
            rid = self.path.rsplit('/', 1)[1][:-4]
            with self.server.recorder.file(self.owner(), rid) as stream:
                self.serve_recording(stream)
        elif proxy_allowed(self.command, self.path):
            self.proxy()
        elif self.command in {'GET', 'HEAD'} and parsed.path in STATIC:
            query = parse_qs(parsed.query, keep_blank_values=True)
            if set(query) - ({'mode', 'embed'} if parsed.path == '/terminal/camera' else {'v'}):
                raise TerminalError(404, 'not_found')
            file = self.server.public / STATIC[parsed.path]
            if not file.is_file() or file.is_symlink():
                raise TerminalError(404, 'not_found')
            data = file.read_bytes()
            mime = mimetypes.guess_type(file.name)[0] or 'application/octet-stream'
            cache_policy = self.asset_cache_policy(parsed.path, local=True)
            if cache_policy:
                etag = '"' + hashlib.sha256(data).hexdigest() + '"'
                candidates = [value.strip() for value in self.headers.get('If-None-Match', '').split(',')]
                unchanged = any(value == '*' or value.removeprefix('W/') == etag for value in candidates)
                self.reply(304 if unchanged else 200, b'' if unchanged else data, mime,
                           headers=[('ETag', etag)], cache_control=cache_policy)
            else:
                self.reply(200, data, mime)
        elif self.command in {'GET', 'HEAD'} and parsed.path in self.server.manifest:
            self.proxy(public=True)
        else:
            raise TerminalError(404, 'not_found')

    def remote_route(self, parsed):
        camera = self.server.remote_camera
        if camera is None:
            raise TerminalError(503, 'bluetooth_unavailable')
        if parsed.path == '/terminal/remote/state' and self.command == 'GET':
            match = re.fullmatch(r'after=([0-9]{1,18})', parsed.query) if parsed.query else None
            if parsed.query and match is None:
                raise TerminalError(400, 'invalid_cursor')
            self.reply(200, camera.monitor(int(match[1]) if match else 0))
            return
        sid, _ = self.session()
        if not sid:
            raise TerminalError(403, 'phone_not_bound')
        # The link code grants board-local review independently of the PC. An
        # account switch must revoke even a previously anonymous kiosk binding.
        auth = auth_cookie_header(self.headers.get('Cookie'))
        account_key = hashlib.sha256(auth.encode()).digest()
        if self.command == 'POST' and parsed.path == '/terminal/remote/bind' and not parsed.query:
            try:
                data = json.loads(self.body(128))
            except ValueError:
                raise TerminalError(400, 'invalid_binding') from None
            if (not isinstance(data, dict) or set(data) != {'code'} or not isinstance(data['code'], str)
                    or not re.fullmatch(r'[0-9]{6}', data['code'])):
                raise TerminalError(400, 'invalid_binding')
            camera.bind(sid, account_key, data['code'])
            self.reply(200, {'bound': True})
        elif self.command == 'POST' and self.path == '/terminal/remote/unbind':
            self.body(128)
            camera.forget(sid)
            self.reply(200, {'bound': False})
        elif self.command == 'GET' and parsed.path.startswith('/terminal/remote/saved/') and not parsed.query:
            peer = camera.bound_peer(sid, account_key)
            match = re.fullmatch(r'/terminal/remote/saved/([a-f0-9]{16})/([0-9]{1,18})', parsed.path)
            if not match:
                raise TerminalError(404, 'saved_event_unavailable')
            self.reply(200, camera.saved_item(peer, match[1], int(match[2])))
        elif self.command == 'GET' and parsed.path == '/terminal/remote/media':
            peer = camera.bound_peer(sid, account_key)
            match = re.fullmatch(r'before=([a-z0-9.-]{1,80})', parsed.query) if parsed.query else None
            if parsed.query and match is None:
                raise TerminalError(400, 'invalid_cursor')
            self.reply(200, camera.media_list(peer, match[1] if match else ''))
        elif self.command in {'GET', 'HEAD'} and parsed.path.startswith('/terminal/remote/media/') and not parsed.query:
            peer = camera.bound_peer(sid, account_key)
            name = parsed.path[len('/terminal/remote/media/'):]
            with camera.open_media(peer, name) as stream:
                self.serve_recording(stream, 'image/jpeg' if name.endswith('.jpg') else 'video/mp4')
        else:
            raise TerminalError(404, 'not_found')

    def serve_recording(self, stream, mime='video/mp4'):
        size = os.fstat(stream.fileno()).st_size
        start, end, status = 0, size - 1, 200
        header = self.headers.get('Range')
        if header:
            match = re.fullmatch(r'bytes=(\d*)-(\d*)', header)
            if not match or not any(match.groups()):
                self.reply(416, b'', headers=[('Content-Range', f'bytes */{size}')]); return
            if not match[1]:
                start = max(0, size - int(match[2]))
            else:
                start = int(match[1]); end = min(end, int(match[2])) if match[2] else end
            if start > end or start >= size:
                self.reply(416, b'', headers=[('Content-Range', f'bytes */{size}')]); return
            status = 206
        self.send_response(status)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(end - start + 1))
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'private, no-store')
        if status == 206:
            self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.end_headers()
        if self.command != 'HEAD':
            stream.seek(start)
            remaining = end - start + 1
            while remaining:
                data = stream.read(min(65536, remaining))
                if not data:
                    break
                self.wfile.write(data); remaining -= len(data)

    def proxy_body(self, path):
        if self.headers.get('Transfer-Encoding') or len(self.headers.get_all('Content-Length', [])) > 1:
            raise TerminalError(400, 'invalid_content_length')
        try:
            size = int(self.headers.get('Content-Length', '0'))
        except ValueError:
            raise TerminalError(400, 'invalid_content_length') from None
        maximum = 1024 * 1024
        if path in {'/api/upload', '/api/pseudoct/single'}:
            maximum = 65 * 1024 * 1024
        elif (path == '/api/gait/jobs' or path.endswith('/agent/attachments') or
              path in {'/api/pseudoct/batch', '/api/xray/batch/start', '/api/xray/batch_left_start',
                       '/api/rgb/batch/start', '/api/rgb/batch_pipeline_start'}):
            maximum = 513 * 1024 * 1024
        if size < 0 or size > maximum:
            raise TerminalError(413, 'request_too_large')
        def chunks():
            remaining = size
            deadline = time.monotonic() + 600
            while remaining:
                if time.monotonic() > deadline:
                    raise TerminalError(408, 'upload_timeout')
                data = self.rfile.read(min(65536, remaining))
                if not data:
                    raise TerminalError(400, 'incomplete_request')
                remaining -= len(data)
                yield data
        return size, chunks()

    def proxy(self, public=False):
        if not self.server.proxy_slots.acquire(blocking=False):
            raise TerminalError(503, 'backend_busy')
        try:
            self._proxy(public)
        finally:
            self.server.proxy_slots.release()

    def _proxy(self, public):
        path = urlsplit(self.path).path
        html_page = public and path.endswith('.html')
        payload = None
        forwarded = {'Cookie': auth_cookie_header(self.headers.get('Cookie'))}
        if self.command in {'POST', 'PUT', 'DELETE'}:
            size, payload = self.proxy_body(path)
            forwarded['Content-Length'] = str(size)
        for name in ('Content-Type', 'Accept', 'Range', 'If-Range', 'If-None-Match', 'If-Modified-Since'):
            if html_page and name in {'Range', 'If-Range', 'If-None-Match', 'If-Modified-Since'}:
                continue
            if self.headers.get(name):
                forwarded[name] = self.headers[name]
        # No retries: a disconnect after a mutation may still mean the PC accepted it.
        slow = path.startswith('/api/pseudoct/') or path in {'/api/rgb', '/api/xray', '/api/export_pdf'} or path.endswith('/reports')
        timeout = 600 if path == '/api/pseudoct/batch' else (180 if slow else 60)
        method = 'GET' if html_page else self.command
        connection, response = self.server.upstream.request(method, self.path, payload, forwarded, timeout=timeout)
        try:
            if path in {'/api/auth/logout', '/api/auth/login', '/api/auth/register'} and response.status == 200:
                session_id = self.session()[0]
                self.server.recorder.cancel(session_id)
                if self.server.remote_camera:
                    self.server.remote_camera.forget(session_id)
            headers = []
            upstream_headers = response.getheaders()
            for name, value in upstream_headers:
                lower = name.lower()
                if lower == 'set-cookie':
                    if value.split('=', 1)[0].strip() in AUTH_COOKIES:
                        headers.append((name, value))
                elif lower == 'location':
                    redirect = urlsplit(value)
                    if redirect.scheme or redirect.netloc or not safe_target(value):
                        raise TerminalError(502, 'invalid_backend_redirect')
                    headers.append((name, value))
                elif lower in {'content-type', 'content-length', 'content-range', 'accept-ranges', 'content-disposition',
                               'etag', 'last-modified', 'vary', 'x-poll-after'}:
                    headers.append((name, value))
            if html_page and response.status == 200:
                data = response.read(8 * 1024 * 1024 + 1)
                if len(data) > 8 * 1024 * 1024:
                    raise TerminalError(502, 'backend_page_too_large')
                data, policy = inject_terminal_html(data, urlsplit(self.path).path, urlsplit(self.path).query)
                headers = [(name, value) for name, value in headers
                           if name.lower() not in {'content-type', 'content-length', 'etag', 'last-modified', 'accept-ranges'}]
                self.reply(200, data, 'text/html; charset=utf-8', headers, policy)
                return
            self.send_response(response.status)
            for name, value in headers:
                self.send_header(name, value)
            cache_control = 'private, no-store'
            if public and path in self.server.manifest and self.command in {'GET', 'HEAD'} and response.status in {200, 206, 304}:
                # Public assets can reuse the upstream ETag/Last-Modified and
                # conditional 304 handling. Never cache an auth-bearing/error
                # response or an unexpected HTML/JSON representation.
                personalized = any(name.lower() == 'set-cookie' or
                                   name.lower() == 'vary' and any(part.strip().lower() in {'cookie', 'authorization', '*'}
                                                                 for part in value.split(',')) or
                                   name.lower() == 'content-type' and value.split(';', 1)[0].strip().lower() in
                                   {'text/html', 'application/json'}
                                   for name, value in upstream_headers)
                if not personalized:
                    cache_control = self.asset_cache_policy(path) or cache_control
            self.send_header('Cache-Control', cache_control)
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.send_header('Referrer-Policy', 'no-referrer')
            self.send_header('Connection', 'close')
            self.end_headers()
            self.close_connection = True
            if self.command == 'HEAD' or response.status == 304:
                return
            while True:
                data = response.read(65536)
                if not data:
                    break
                self.wfile.write(data)
        except (OSError, http.client.HTTPException):
            self.close_connection = True
        finally:
            connection.close()


def ros_worker(frames, stop):
    import rclpy
    from rclpy.qos import qos_profile_sensor_data
    from rclpy.signals import SignalHandlerOptions
    from sensor_msgs.msg import CompressedImage
    rclpy.init(args=[], signal_handler_options=SignalHandlerOptions.NO)
    node = rclpy.create_node('rdk_terminal_camera_subscriber')
    def receive(message):
        if message.header.frame_id == 'rdk_camera_supervisor':
            frames.publish(bytes(message.data), (message.header.stamp.sec, message.header.stamp.nanosec))
    subscription = node.create_subscription(CompressedImage, '/image', receive, qos_profile_sensor_data)
    try:
        while not stop.is_set():
            rclpy.spin_once(node, timeout_sec=.2)
    finally:
        node.destroy_node(); rclpy.shutdown()


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host', default='127.0.0.1', choices=['127.0.0.1', 'localhost'])
    parser.add_argument('--port', type=int, default=8767)
    parser.add_argument('--upstream', default='http://127.0.0.1:18000')
    parser.add_argument('--public', type=Path, default=Path(__file__).parent / 'public')
    parser.add_argument('--no-ros', action='store_true', help='For PC tests: provide no camera frames')
    parser.add_argument('--bluetooth', action='store_true', default=os.environ.get('MINDSPINE_BLUETOOTH') == '1',
                        help='Enable paired-device Bluetooth camera control')
    args = parser.parse_args(argv)
    if not 1 <= args.port <= 65535:
        parser.error('Invalid port')
    try:
        upstream = Upstream(args.upstream)
    except ValueError as exc:
        parser.error(str(exc))
    server = TerminalServer((args.host, args.port), args.public, upstream)
    stop = threading.Event()
    ros_failed = threading.Event()
    thread = None
    def run_ros():
        try:
            ros_worker(server.frames, stop)
        except Exception:
            if not stop.is_set():
                ros_failed.set()
                print('ROS camera subscription failed; restarting terminal service is required.', file=sys.stderr, flush=True)
                stop.set()
                server.shutdown()
    if not args.no_ros:
        thread = threading.Thread(target=run_ros, daemon=True)
        thread.start()
    def shutdown(_signal, _frame):
        stop.set()
        threading.Thread(target=server.shutdown, daemon=True).start()
    signal.signal(signal.SIGTERM, shutdown)
    signal.signal(signal.SIGINT, shutdown)
    print(f'RDK terminal: http://{args.host}:{args.port}/', flush=True)
    try:
        if args.bluetooth:
            server.enable_bluetooth()
        server.serve_forever(poll_interval=.2)
    finally:
        stop.set(); server.server_close()
        if thread:
            thread.join(timeout=2)
    if ros_failed.is_set():
        raise SystemExit(1)


if __name__ == '__main__':
    main()
