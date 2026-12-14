#!/usr/bin/env python3
"""Explicit terminal acceptance test: fresh account, synthetic RGB and short camera video.

Run only against the isolated bring-up backend. Creates a random test account and
synthetic test case there. Camera snapshots stay in memory; the explicitly
recorded video is downloaded to a temporary directory and removed on exit.
No gait inference, external AI, credentials, account IDs or image bytes are logged.
"""
from __future__ import annotations

import argparse
import http.cookiejar
import importlib.util
import json
import math
from pathlib import Path
import re
import secrets
import shutil
import subprocess
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

MAX_VIDEO = 60 * 1024 * 1024
RECORDING_ERRORS = {'camera_stream_lost', 'recording_cancelled', 'encoder_unavailable',
                    'recording_too_large', 'insufficient_camera_frames', 'encoding_failed',
                    'recording_timing_invalid', 'recording_frame_count_invalid'}


class CheckFailed(Exception):
    pass


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def require(condition):
    if not condition:
        raise CheckFailed('acceptance_check_failed')


def event(stage, status='passed', **metrics):
    print(json.dumps({'stage': stage, 'status': status, **metrics}, ensure_ascii=True), flush=True)


def load_helper(path):
    spec = importlib.util.spec_from_file_location('rdk_rgb_smoke_helper', path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class Client:
    def __init__(self, base):
        self.base = base
        self.token = ''
        self.opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect(),
            urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))

    def request(self, path, data=None, content_type='application/json', token=True, headers=None, timeout=120):
        merged = dict(headers or {})
        if data is not None:
            merged.update({'Origin': self.base, 'Content-Type': content_type})
            if token:
                merged['X-Terminal-Token'] = self.token
        req = urllib.request.Request(self.base + path, data=data, headers=merged,
                                     method='GET' if data is None else 'POST')
        try:
            return self.opener.open(req, timeout=timeout)
        except urllib.error.HTTPError as response:
            return response

    def call(self, path, data=None, content_type='application/json', token=True, expected=200, raw=False, headers=None):
        with self.request(path, data, content_type, token, headers) as response:
            require(response.status == expected)
            value = response.read(16 * 1024 * 1024 + 1)
            require(len(value) <= 16 * 1024 * 1024)
            return (value, response.headers) if raw else json.loads(value)


def inspect_video(path, seconds):
    executable = shutil.which('ffprobe')
    if not executable:
        return {'probe': 'unavailable_skipped'}
    result = subprocess.run([executable, '-v', 'error', '-show_entries',
        'format=duration,size:stream=codec_type,codec_name,width,height,avg_frame_rate,nb_frames',
        '-of', 'json', str(path)], capture_output=True, text=True, timeout=20, check=True)
    data = json.loads(result.stdout)
    streams = data.get('streams', [])
    video = [stream for stream in streams if stream.get('codec_type') == 'video']
    require(len(video) == 1 and not any(stream.get('codec_type') == 'audio' for stream in streams))
    stream = video[0]
    require(stream.get('codec_name') == 'h264' and stream.get('width') == 1280 and stream.get('height') == 720)
    numerator, denominator = map(float, stream['avg_frame_rate'].split('/'))
    fps = numerator / denominator
    duration = float(data['format']['duration'])
    require(math.isfinite(duration) and abs(duration - seconds) <= max(.5, seconds * .10))
    require(11.9 <= fps <= 12.1)
    frame_count = int(stream['nb_frames'])
    require(abs(frame_count - seconds * 12) <= 2)
    return {'probe': 'passed', 'durationSeconds': round(duration, 3), 'fps': round(fps, 3), 'frameCount': frame_count}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base-url', default='http://127.0.0.1:8767')
    parser.add_argument('--duration', type=int, choices=[5, 10], default=5)
    parser.add_argument('--synthetic-helper', type=Path)
    args = parser.parse_args(argv)
    base = args.base_url.rstrip('/')
    parsed = urllib.parse.urlsplit(base)
    if parsed.scheme != 'http' or parsed.hostname not in {'127.0.0.1', 'localhost'} or \
            parsed.username or parsed.password or parsed.path or parsed.query or parsed.fragment:
        parser.error('Use a loopback HTTP origin for the terminal')
    candidates = [args.synthetic_helper] if args.synthetic_helper else [
        Path(__file__).parent / 'rdk_rgb_smoke.py', Path(__file__).parent.parent / 'scripts' / 'rdk_rgb_smoke.py']
    helper_path = next((path for path in candidates if path and path.is_file()), None)
    if not helper_path:
        parser.error('Place rdk_rgb_smoke.py alongside this script or pass --synthetic-helper')
    helper = load_helper(helper_path)
    client = Client(base)
    registered = False
    recording_path = None
    stage = 'session'
    passed = False
    try:
        session = client.call('/terminal/session')
        require(session.get('version') == 1 and isinstance(session.get('token'), str))
        client.token = session['token']
        event(stage)

        stage = 'live_camera'
        before = client.call('/terminal/status')
        started = time.monotonic()
        time.sleep(1.2)
        after = client.call('/terminal/status')
        elapsed = time.monotonic() - started
        require(before['camera']['online'] and after['camera']['online'])
        delta = after['camera']['frames'] - before['camera']['frames']
        require(delta > 0 and after['camera']['ageSeconds'] <= 3 and after['backend']['ready'])
        event(stage, frames=delta, fps=round(delta / elapsed, 2))

        stage = 'csrf_missing_token'
        client.call('/camera/snapshot', b'', token=False, expected=403)
        event(stage)

        stage = 'register'
        password = secrets.token_urlsafe(24)
        form = urllib.parse.urlencode({'username': 'RdkTerminal' + uuid.uuid4().hex[:16],
            'password': password, 'password_confirm': password}).encode('ascii')
        registered_data = client.call('/api/auth/register', form, 'application/x-www-form-urlencoded')
        require(registered_data.get('code') == 200 and isinstance(registered_data.get('user'), dict))
        registered = True
        del password, form, registered_data
        event(stage)

        stage = 'snapshot'
        jpeg, headers = client.call('/camera/snapshot', b'', raw=True)
        require(jpeg.startswith(b'\xff\xd8') and jpeg.endswith(b'\xff\xd9'))
        require(headers.get_content_type() == 'image/jpeg')
        event(stage, bytes=len(jpeg))
        del jpeg

        stage = 'synthetic_rgb_upload'
        body, mime = helper.multipart_png(helper.synthetic_png())
        uploaded = client.call('/api/upload', body, mime)
        require(uploaded.get('code') == 200 and re.fullmatch(r'[a-f0-9]{32}', uploaded.get('id', '')))
        image_id = uploaded['id']
        event(stage, bytes=helper.jpeg_size(uploaded.get('preview_b64')))
        del body, uploaded

        stage = 'synthetic_rgb_inference'
        started = time.monotonic()
        inferred = client.call('/api/rgb', json.dumps({'id': image_id}).encode())
        require(inferred.get('code') == 200 and {'main_img_b64', 'sub_img_b64', 'rgb_metrics'} <= set(inferred))
        main_bytes = helper.jpeg_size(inferred['main_img_b64'])
        helper.jpeg_size(inferred['sub_img_b64'])
        event(stage, durationSeconds=round(time.monotonic() - started, 3), bytes=main_bytes)
        del inferred, image_id

        stage = 'recording'
        camera_before_recording = client.call('/terminal/status')['camera']['frames']
        recording_started = time.monotonic()
        recording = client.call('/camera/record/start', json.dumps({'durationSeconds': args.duration}).encode(), expected=202)
        rid = recording.get('id')
        require(re.fullmatch(r'[a-f0-9]{32}', rid or '') and recording.get('state') in {'preparing', 'recording'})
        recording_path = '/camera/record/' + rid + '.mp4'
        deadline = time.monotonic() + args.duration + 35
        while time.monotonic() < deadline:
            terminal_status = client.call('/terminal/status')
            recording = terminal_status['recording']
            if recording.get('state') == 'error':
                code = recording.get('error')
                duration = recording.get('durationSeconds')
                age = terminal_status.get('camera', {}).get('ageSeconds')
                frames = terminal_status.get('camera', {}).get('frames')
                metrics = {'errorCode': code if code in RECORDING_ERRORS else 'unknown_recording_error'}
                if isinstance(duration, (int, float)) and math.isfinite(duration):
                    metrics['durationSeconds'] = round(duration, 3)
                for field in ('frameCount', 'effectiveFps'):
                    value = recording.get(field)
                    if isinstance(value, (int, float)) and math.isfinite(value):
                        metrics[field] = value
                if isinstance(age, (int, float)) and math.isfinite(age):
                    metrics['cameraAgeSeconds'] = round(age, 3)
                if isinstance(frames, int) and frames >= camera_before_recording:
                    delta = frames - camera_before_recording
                    metrics.update(cameraFrames=delta,
                        cameraFps=round(delta / max(.001, time.monotonic() - recording_started), 2))
                event('recording_diagnostics', 'failed', **metrics)
                raise CheckFailed('recording_failed')
            require(recording.get('id') == rid)
            if recording.get('state') == 'ready':
                break
            require(recording.get('state') in {'preparing', 'recording', 'processing'})
            time.sleep(.4)
        require(recording.get('state') == 'ready')
        require(abs(recording['durationSeconds'] - args.duration) <= max(.5, args.duration * .10))
        event(stage, durationSeconds=recording['durationSeconds'], frameCount=recording.get('frameCount'),
              effectiveFps=recording.get('effectiveFps'))

        stage = 'video_range'
        segment, headers = client.call(recording_path, raw=True, expected=206, headers={'Range': 'bytes=0-31'})
        require(len(segment) == 32 and segment[4:8] == b'ftyp')
        require(re.fullmatch(r'bytes 0-31/\d+', headers.get('Content-Range', '')))
        event(stage, bytes=len(segment))

        stage = 'video_download_and_probe'
        with tempfile.TemporaryDirectory(prefix='rdk-terminal-acceptance-') as directory:
            local_file = Path(directory) / 'acceptance.mp4'
            total = 0
            with client.request(recording_path) as response, local_file.open('wb') as stream:
                require(response.status == 200 and response.headers.get_content_type() == 'video/mp4')
                while True:
                    chunk = response.read(65536)
                    if not chunk:
                        break
                    total += len(chunk)
                    require(total <= MAX_VIDEO)
                    stream.write(chunk)
            require(total > 32)
            metrics = inspect_video(local_file, args.duration)
            event(stage, bytes=total, **metrics)
        passed = True
    except Exception as exc:
        # Do not print request URLs/headers, response bodies, or exception strings.
        event(stage, 'failed', errorType=type(exc).__name__)
    finally:
        if registered:
            try:
                client.call('/api/auth/logout', b'', 'application/x-www-form-urlencoded')
                event('logout')
                if recording_path:
                    client.call(recording_path, expected=401)
                    event('download_denied_after_logout')
                state = client.call('/terminal/status')['recording']
                if passed:
                    require(state['state'] == 'idle' and state['id'] is None)
                    event('local_recording_cleared')
            except Exception as exc:
                passed = False
                event('logout_cleanup', 'failed', errorType=type(exc).__name__)
        event('acceptance', 'passed' if passed else 'failed')
    return 0 if passed else 1


if __name__ == '__main__':
    raise SystemExit(main())
