import http.client
import base64
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import tempfile
import re
import threading
import time
import unittest
from unittest.mock import Mock, patch

spec = importlib.util.spec_from_file_location('terminal_server', Path(__file__).with_name('server.py'))
terminal = importlib.util.module_from_spec(spec)
spec.loader.exec_module(terminal)


class FakeUpstream:
    def user(self, cookie):
        if 'mindspine_auth=alice' in (cookie or ''):
            return 'alice'
        if 'mindspine_auth=bob' in (cookie or ''):
            return 'bob'
        raise terminal.TerminalError(401, 'login_required')
    def health(self):
        return {'online': True, 'ready': True}
    def request(self, *args, **kwargs):
        raise terminal.TerminalError(503, 'backend_offline')


class ProxyFixture(FakeUpstream):
    def __init__(self, body=b'{}', status=200, headers=()):
        self.body, self.status = body, status
        self.headers = list(headers) + [('Content-Length', str(len(body)))]
        self.calls = []
        self.connection = Mock()

    def request(self, method, target, body=None, headers=None, timeout=20):
        chunks = list(body) if body is not None and not isinstance(body, bytes) else [body or b'']
        self.calls.append({'method': method, 'target': target, 'chunks': chunks, 'headers': headers})
        response = io.BytesIO(self.body)
        response.status = self.status
        response.getheaders = lambda: self.headers
        return self.connection, response


class TerminalTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.server = terminal.TerminalServer(('127.0.0.1', 0), self.temp.name, FakeUpstream(), tempdir=self.temp.name)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.port = self.server.server_port
        response, data = self.request('/terminal/session')
        self.cookie = response['Set-Cookie'].split(';')[0]
        self.token = json.loads(data)['token']

    def tearDown(self):
        self.server.shutdown(); self.server.server_close(); self.thread.join()
        self.temp.cleanup()

    def request(self, target, method='GET', body=None, headers=None):
        connection = http.client.HTTPConnection('127.0.0.1', self.port, timeout=3)
        merged = {'Cookie': getattr(self, 'cookie', '')}
        if method != 'GET':
            merged.update({'Origin': f'http://127.0.0.1:{self.port}',
                           'X-Terminal-Token': getattr(self, 'token', ''), 'Content-Type': 'application/json'})
        merged.update(headers or {})
        connection.request(method, target, body, merged)
        response = connection.getresponse()
        data = response.read()
        result = dict(response.getheaders()); result['status'] = response.status
        connection.close()
        return result, data

    def test_no_fake_preview_without_frames_and_stale_frame_rejected(self):
        response, _ = self.request('/camera/frame.jpg')
        self.assertEqual(response['status'], 503)
        with patch.object(terminal.time, 'monotonic', return_value=100):
            self.server.frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        with patch.object(terminal.time, 'monotonic', return_value=104):
            response, _ = self.request('/camera/frame.jpg')
            self.assertEqual(response['status'], 503)

    def test_snapshot_needs_token_origin_and_real_login(self):
        self.server.frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        response, _ = self.request('/camera/snapshot', 'POST', b'')
        self.assertEqual(response['status'], 401)
        auth = {'Cookie': self.cookie + '; mindspine_auth=alice'}
        for bad in [{'Origin': 'https://evil.example'}, {'X-Terminal-Token': ''}, {'Host': 'evil.example'}]:
            response, _ = self.request('/camera/snapshot', 'POST', b'', {**auth, **bad})
            self.assertEqual(response['status'], 403)
        response, data = self.request('/camera/snapshot', 'POST', b'', auth)
        self.assertEqual(response['status'], 200)
        self.assertEqual(data, b'\xff\xd8test\xff\xd9')
        self.assertEqual(response['Content-Type'], 'image/jpeg')
        self.assertEqual(response['Cache-Control'], 'no-store')

    def test_proxy_failure_explicit_and_mutations_guarded(self):
        response, data = self.request('/health/ready')
        self.assertEqual(response['status'], 503)
        self.assertEqual(json.loads(data)['error'], 'backend_offline')
        response, _ = self.request('/api/auth/login', 'POST', b'', {'Origin': ''})
        self.assertEqual(response['status'], 403)

    def test_terminal_landing_uses_existing_health_center(self):
        for target in ['/', '/index.html', '/index.html?theme=dark']:
            response, _ = self.request(target)
            self.assertEqual(response['status'], 302)
            self.assertEqual(response['Location'], '/health-home.html')

    def test_manifest_is_required_and_html_injection_precedes_existing_scripts(self):
        self.server.upstream = ProxyFixture(b'<html><head><script>window.original=1;\r\n</script></head></html>',
                                            headers=[('Content-Type', 'text/html')])
        response, _ = self.request('/health-home.html')
        self.assertEqual(response['status'], 404)
        self.server.manifest = frozenset(['/health-home.html'])
        response, data = self.request('/health-home.html?mode=real')
        self.assertEqual(response['status'], 200)
        self.assertLess(data.index(b'/terminal/native-bridge.js'), data.index(b'window.original'))
        self.assertIn(b'/terminal/terminal.css', data)
        digest = base64.b64encode(hashlib.sha256(b'window.original=1;\n').digest()).decode()
        self.assertIn("'sha256-" + digest + "'", response['Content-Security-Policy'])
        self.assertIn("frame-src 'self'", response['Content-Security-Policy'])
        response, data = self.request('/health-home.html', 'HEAD')
        self.assertEqual(response['status'], 200)
        self.assertEqual(data, b'')
        self.assertGreater(int(response['Content-Length']), 0)

    def test_redirect_cookie_and_static_range_headers_are_preserved_safely(self):
        self.server.manifest = frozenset(['/health-home.html', '/assets/movie.mp4'])
        self.server.upstream = ProxyFixture(b'', 303, [('Location', '/login.html'),
            ('Set-Cookie', 'mindspine_auth=test; Path=/; HttpOnly'), ('Set-Cookie', 'other=hidden')])
        response, _ = self.request('/health-home.html')
        self.assertEqual(response['Location'], '/login.html')
        self.assertEqual(response['Set-Cookie'], 'mindspine_auth=test; Path=/; HttpOnly')
        self.server.upstream = ProxyFixture(b'', 302, [('Location', 'https://evil.example/')])
        response, _ = self.request('/health-home.html')
        self.assertEqual(response['status'], 502)
        fixture = ProxyFixture(b'ab', 206, [('Content-Range', 'bytes 1-2/10'), ('ETag', 'test')])
        self.server.upstream = fixture
        response, data = self.request('/assets/movie.mp4', headers={'Range': 'bytes=1-2', 'If-Range': 'test'})
        self.assertEqual((response['status'], data), (206, b'ab'))
        self.assertEqual(response['Content-Range'], 'bytes 1-2/10')
        self.assertEqual(fixture.calls[0]['headers']['Range'], 'bytes=1-2')
        response, data = self.request('/assets/movie.mp4', 'HEAD')
        self.assertEqual(data, b'')

    def test_put_and_multipart_are_streamed_in_bounded_chunks(self):
        fixture = ProxyFixture()
        self.server.upstream = fixture
        response, _ = self.request('/api/personal-case/profile', 'PUT', b'{"name":"test"}')
        self.assertEqual(response['status'], 200)
        self.assertEqual(fixture.calls[0]['method'], 'PUT')
        payload = b'multipart-synthetic-' * 17000
        response, _ = self.request('/api/gait/jobs', 'POST', payload,
            {'Content-Type': 'multipart/form-data; boundary=test',
             'Cookie': self.cookie + '; mindspine_auth=alice; unrelated=private'})
        self.assertEqual(response['status'], 200)
        call = fixture.calls[-1]
        self.assertEqual(b''.join(call['chunks']), payload)
        self.assertTrue(all(len(chunk) <= 65536 for chunk in call['chunks']))
        self.assertEqual(call['headers']['Content-Type'], 'multipart/form-data; boundary=test')
        self.assertEqual(call['headers']['Cookie'], 'mindspine_auth=alice')
        response, _ = self.request('/api/personal-case/profile', 'PUT', b'{}', {'X-Terminal-Token': ''})
        self.assertEqual(response['status'], 403)

    def test_external_ai_get_requires_token_and_foreign_origins_remain_blocked(self):
        self.server.upstream = ProxyFixture()
        response, _ = self.request('/api/export_pdf?audience=personal&use_ai=1')
        self.assertEqual(response['status'], 403)
        response, _ = self.request('/api/export_pdf?audience=personal&use_ai=1', headers={'X-Terminal-Token': self.token})
        self.assertEqual(response['status'], 200)
        response, _ = self.request('/api/auth/me', headers={'Sec-Fetch-Site': 'same-site'})
        self.assertEqual(response['status'], 403)

    def test_local_public_asset_etag_revalidation_head_and_changed_content(self):
        file = Path(self.temp.name) / 'native-bridge.js'
        file.write_bytes(b'window.cacheTest = 1;')
        response, data = self.request('/terminal/native-bridge.js')
        self.assertEqual((response['status'], data), (200, file.read_bytes()))
        self.assertEqual(response['Cache-Control'], 'private, no-cache')
        etag = response['ETag']
        self.assertEqual(etag, '"' + hashlib.sha256(data).hexdigest() + '"')
        self.assertEqual(response['X-Content-Type-Options'], 'nosniff')
        self.assertIn("frame-ancestors 'self'", response['Content-Security-Policy'])
        for method, value in [('GET', etag), ('HEAD', 'W/' + etag), ('GET', '"different", W/' + etag), ('GET', '*')]:
            response, body = self.request('/terminal/native-bridge.js', method, headers={'If-None-Match': value})
            self.assertEqual((response['status'], body), (304, b''))
            self.assertEqual(response['ETag'], etag)
            self.assertEqual(response['Cache-Control'], 'private, no-cache')
        response, data = self.request('/terminal/native-bridge.js', 'HEAD')
        self.assertEqual((response['status'], data), (200, b''))
        self.assertEqual(int(response['Content-Length']), len(file.read_bytes()))
        file.write_bytes(b'window.cacheTest = 2;')
        response, data = self.request('/terminal/native-bridge.js', headers={'If-None-Match': etag})
        self.assertEqual(response['status'], 200)
        self.assertNotEqual(response['ETag'], etag)
        self.assertEqual(data, file.read_bytes())

    def test_only_current_local_release_gets_long_lived_private_cache(self):
        (Path(self.temp.name) / 'refined.css').write_bytes(b'body { color: black; }')
        for suffix, expected in [('', 'private, no-cache'), ('?v=old', 'private, no-cache'),
                                 ('?v=20261113-3', 'private, no-cache'),
                                 ('?v=20261113-4', 'private, max-age=86400'),
                                 ('?v=20261113-4&v=old', 'private, no-cache')]:
            response, _ = self.request('/terminal/refined.css' + suffix)
            self.assertEqual(response['status'], 200)
            self.assertEqual(response['Cache-Control'], expected)
            self.assertIn('ETag', response)
        response, _ = self.request('/terminal/refined.css?v=20261113-4', headers={'Origin': 'https://foreign.example'})
        self.assertEqual(response['status'], 403)
        self.assertEqual(response['Cache-Control'], 'no-store')
        response, _ = self.request('/terminal/refined.css?url=elsewhere')
        self.assertEqual(response['status'], 404)

    def test_manifest_public_assets_forward_conditional_cache_metadata(self):
        targets = ['/theme.css', '/dashboard/health-dashboard.js', '/brand/lockup-light.png', '/fonts/ui.woff2']
        self.server.manifest = frozenset(targets)
        for target in targets:
            fixture = ProxyFixture(b'public', headers=[('ETag', '"upstream-v1"'),
                                   ('Last-Modified', 'Thu, 12 Nov 2026 00:00:00 GMT')])
            self.server.upstream = fixture
            response, data = self.request(target + '?v=20261113-4')
            self.assertEqual((response['status'], data), (200, b'public'))
            self.assertEqual(response['Cache-Control'], 'private, no-cache')
            self.assertEqual(response['ETag'], '"upstream-v1"')
            self.assertIn('Last-Modified', response)
        fixture = ProxyFixture(b'', 304, [('ETag', '"upstream-v1"')])
        self.server.upstream = fixture
        response, data = self.request('/theme.css', headers={'If-None-Match': '"upstream-v1"'})
        self.assertEqual((response['status'], data), (304, b''))
        self.assertEqual(response['Cache-Control'], 'private, no-cache')
        self.assertEqual(fixture.calls[0]['headers']['If-None-Match'], '"upstream-v1"')
        response, data = self.request('/theme.css', 'HEAD', headers={'If-Modified-Since': 'Thu, 12 Nov 2026 00:00:00 GMT'})
        self.assertEqual((response['status'], data), (304, b''))
        self.assertEqual(fixture.calls[-1]['method'], 'HEAD')
        self.assertIn('If-Modified-Since', fixture.calls[-1]['headers'])

    def test_static_cache_does_not_apply_to_html_api_private_files_or_errors(self):
        (Path(self.temp.name) / 'index.html').write_bytes(b'<html><body>Capture</body></html>')
        response, _ = self.request('/terminal/camera', headers={'If-None-Match': '*'})
        self.assertEqual(response['status'], 200)
        self.assertEqual(response['Cache-Control'], 'no-store')
        self.assertNotIn('ETag', response)
        self.server.manifest = frozenset(['/login.html', '/assets/config.json', '/assets/demo.mp4', '/theme.css'])
        for target in ['/login.html?v=20261113-4', '/api/auth/me', '/generated/owner/job/image.png',
                       '/assets/config.json', '/assets/demo.mp4']:
            self.server.upstream = ProxyFixture(b'{}', headers=[('ETag', '"private"')])
            response, _ = self.request(target)
            self.assertEqual(response['status'], 200, target)
            self.assertIn('no-store', response['Cache-Control'], target)
        for status, headers in [(404, []), (500, []), (302, [('Location', '/login.html')]),
                                (200, [('Set-Cookie', 'mindspine_auth=test; HttpOnly')]),
                                (200, [('Vary', 'Cookie')]), (200, [('Vary', '*')]),
                                (200, [('Content-Type', 'text/html; charset=utf-8')]),
                                (200, [('Content-Type', 'application/json')])]:
            self.server.upstream = ProxyFixture(b'', status, headers)
            response, _ = self.request('/theme.css?v=20261113-4')
            self.assertIn('no-store', response['Cache-Control'])
        response, _ = self.request('/not-published.js?v=20261113-4')
        self.assertEqual(response['status'], 404)
        self.assertIn('no-store', response['Cache-Control'])

    def test_keyboard_fixed_helper_and_mutation_guard(self):
        status = {'installed': True, 'running': True, 'visible': False}
        with patch.object(terminal.Path, 'is_file', return_value=True), patch.object(terminal.subprocess, 'run',
                return_value=Mock(stdout=json.dumps(status).encode())) as run:
            response, data = self.request('/terminal/keyboard/status')
            self.assertEqual(json.loads(data)['keyboard'], status)
            response, _ = self.request('/terminal/keyboard/show', 'POST', b'{}')
            self.assertEqual(response['status'], 200)
            self.assertEqual(run.call_args.args[0], [terminal.KEYBOARD_HELPER, 'show'])
            response, _ = self.request('/terminal/keyboard/show', 'POST', b'{}', {'X-Terminal-Token': ''})
            self.assertEqual(response['status'], 403)

    def test_video_range_and_user_isolation(self):
        sid = self.cookie.split('=', 1)[1]
        rid = 'a' * 32
        file = self.server.recorder.directory / (rid + '.mp4')
        file.write_bytes(b'0123456789')
        self.server.recorder.item = {'id': rid, 'owner': (sid, 'alice'), 'path': file, 'state': 'ready',
            'duration': 10, 'error': None, 'updated': time.monotonic(), 'cancel': threading.Event(), 'stop': threading.Event()}
        target = '/camera/record/' + rid + '.mp4'
        response, data = self.request(target, headers={'Cookie': self.cookie + '; mindspine_auth=alice', 'Range': 'bytes=2-5'})
        self.assertEqual(response['status'], 206); self.assertEqual(data, b'2345')
        self.assertEqual(response['Content-Range'], 'bytes 2-5/10')
        response, _ = self.request(target, headers={'Cookie': self.cookie + '; mindspine_auth=bob'})
        self.assertEqual(response['status'], 404)
        response, _ = self.request(target, headers={'Cookie': self.cookie + '; mindspine_auth=alice', 'Range': 'bytes=20-'})
        self.assertEqual(response['status'], 416)

    def test_status_only_reports_own_recording_and_camera_is_live(self):
        self.server.frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        response, data = self.request('/terminal/status')
        state = json.loads(data)
        self.assertEqual(response['status'], 200)
        self.assertTrue(state['camera']['online'])
        self.assertEqual(state['camera']['frames'], 1)
        self.assertEqual(state['recording']['state'], 'idle')
        self.assertTrue(state['backend']['ready'])

    def test_duration_and_unknown_options_rejected(self):
        self.server.frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        auth = {'Cookie': self.cookie + '; mindspine_auth=alice'}
        for body in [{'durationSeconds': 31}, {'durationSeconds': True}, {'durationSeconds': 10, 'url': 'x'}, []]:
            response, _ = self.request('/camera/record/start', 'POST', json.dumps(body).encode(), auth)
            self.assertEqual(response['status'], 400)

    def test_offline_phone_binding_and_capture_retrieval_are_isolated(self):
        if __package__:
            from .remote_camera import RemoteCamera
        else:
            from remote_camera import RemoteCamera
        camera = RemoteCamera(self.server.recorder, terminal.TerminalError, Path(self.temp.name) / 'remote')
        self.server.remote_camera = camera
        phone = 'AA:11:22:33:44:55'
        other = '99:11:22:33:44:55'
        self.server.frames.publish(b'\xff\xd8test\xff\xd9', (1, 2))
        first = camera.handle(phone, 'snapshot')
        other_name = camera.handle(other, 'snapshot')['file']
        url = '/terminal/remote/media/' + first['file']
        self.assertEqual(self.request(url)[0]['status'], 403)
        self.assertEqual(self.request('/terminal/remote/media')[0]['status'], 403)
        state = json.loads(self.request('/terminal/remote/state', headers={'Cookie': ''})[1])
        self.assertEqual(state['events'][-1]['type'], 'photo_saved')
        self.assertNotIn(first['file'], str(state))
        self.assertNotIn('linkCode', str(state))
        body = json.dumps({'code': first['linkCode']}).encode()
        self.assertEqual(self.request('/terminal/remote/bind', 'POST', body,
                                      {'X-Terminal-Token': ''})[0]['status'], 403)
        self.assertEqual(self.request('/terminal/remote/bind', 'POST', body)[0]['status'], 200)
        listed = json.loads(self.request('/terminal/remote/media')[1])['items']
        self.assertEqual([entry['url'] for entry in listed], [url])
        self.assertEqual(self.request('/terminal/remote/media/' + other_name)[0]['status'], 404)
        response, data = self.request(url, headers={'Range': 'bytes=2-5'})
        self.assertEqual((response['status'], response['Content-Type'], data), (206, 'image/jpeg', b'test'))
        self.assertEqual(self.request(url, headers={'Cookie': self.cookie + '; mindspine_auth=bob'})[0]['status'], 403)
        self.assertEqual(self.request(url)[0]['status'], 403)

    def test_recording_aborts_and_leaves_no_file_when_stream_lost(self):
        recorder = self.server.recorder
        item = {'id': 'a' * 32, 'owner': ('sid', 'alice'), 'path': recorder.directory / 'lost.mp4',
                'state': 'recording', 'target': 10, 'duration': 0, 'error': None,
                'stop': threading.Event(), 'cancel': threading.Event()}
        child = Mock()
        child.poll.return_value = None
        child.stdin.closed = False
        with patch.object(terminal.subprocess, 'Popen', return_value=child), \
                patch.object(terminal.os, 'set_blocking', create=True):
            recorder._record(item)
        self.assertEqual(item['state'], 'error')
        self.assertEqual(item['error'], 'camera_stream_lost')
        self.assertFalse(item['path'].exists())
        child.terminate.assert_called_once()

    def test_ready_recording_cannot_be_replaced_by_another_owner(self):
        self.server.frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        recorder = self.server.recorder
        file = recorder.directory / 'saved.mp4'
        file.write_bytes(b'saved-recording')
        recorder.item = {'id': 'b' * 32, 'owner': ('first-session', 'alice'), 'path': file,
                         'state': 'ready', 'updated': time.monotonic()}
        with self.assertRaises(terminal.TerminalError) as error:
            recorder.start(('second-session', 'bob'), 5)
        self.assertEqual(error.exception.status, 409)
        self.assertEqual(file.read_bytes(), b'saved-recording')
        with self.assertRaises(terminal.TerminalError):
            recorder.discard(('second-session', 'bob'))
        with self.assertRaises(terminal.TerminalError):
            recorder.discard(('first-session', 'alice'), 'c' * 32)
        self.assertEqual(recorder.discard(('first-session', 'alice'))['state'], 'idle')
        self.assertFalse(file.exists())
        self.assertIsNone(recorder.item)

    def test_preparing_is_exclusive_and_not_elapsed_recording(self):
        self.server.frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        recorder = self.server.recorder
        owner = ('first-session', 'alice')
        with patch.object(terminal.threading, 'Thread'):
            result = recorder.start(owner, 5)
        self.assertEqual(result['state'], 'preparing')
        self.assertEqual(recorder.status(owner[0])['durationSeconds'], 0)
        with self.assertRaises(terminal.TerminalError) as error:
            recorder.start(('second-session', 'bob'), 5)
        self.assertEqual(error.exception.status, 409)
        with self.assertRaises(terminal.TerminalError):
            recorder.discard(owner)
        recorder.stop(owner)
        self.assertTrue(recorder.item['stop'].is_set())


class PureTests(unittest.TestCase):
    def test_actual_web_manifest_accepts_all_published_assets_but_no_private_paths(self):
        web = Path(__file__).resolve().parents[1] / 'web'
        entries = ['/' + path.relative_to(web).as_posix() for path in web.rglob('*')
                   if path.is_file() and not path.is_symlink() and path.suffix.lower() in terminal.PUBLIC_SUFFIXES
                   and not any(part.startswith('.') or part in {'redesign-demo', 'tests', 'node_modules'}
                               for part in path.relative_to(web).parts)]
        with tempfile.TemporaryDirectory() as directory:
            manifest = Path(directory) / 'manifest.json'
            manifest.write_text(json.dumps(entries), encoding='utf-8')
            self.assertEqual(terminal.load_manifest(directory), frozenset(entries))
            for required in ['/login.html', '/health-home.html', '/workspace.html', '/theme.css',
                             '/brand/lockup-light.png', '/dashboard/health-dashboard.js']:
                self.assertIn(required, entries)
            for unsafe in ['/../secret.json', '/.env.json', '/api/private.json', '//elsewhere/x.js', '/%2e%2e/x.css']:
                manifest.write_text(json.dumps([unsafe]), encoding='utf-8')
                with self.assertRaises(ValueError):
                    terminal.load_manifest(directory)

    def test_refined_workspace_does_not_change_auth_pages(self):
        web = Path(__file__).resolve().parents[1] / 'web'
        for name in ['login.html', 'register.html']:
            source = (web / name).read_bytes()
            self.assertEqual(terminal.inject_terminal_html(source), terminal.inject_terminal_html(source, '/' + name))
            self.assertNotIn(b'/terminal/refined', terminal.inject_terminal_html(source, '/' + name)[0])
        html, policy = terminal.inject_terminal_html((web / 'gait-workspace.html').read_bytes(), '/gait-workspace.html')
        self.assertIn(b'/terminal/workspace-ui.js', html)
        self.assertIn(b'/terminal/refined.css', html)
        self.assertLess(html.index(b'/terminal/refined.css'), html.index(b'</head>'))
        self.assertIn("frame-ancestors 'self'", policy)

    def test_terminal_first_paint_and_compact_home_skip_desktop_runtime(self):
        web = Path(__file__).resolve().parents[1] / 'web'
        source = (web / 'health-home.html').read_bytes()
        compact, policy = terminal.inject_terminal_html(source, '/health-home.html')
        self.assertIn(b'data-terminal-phase="loading"', compact)
        self.assertIn(b'id="terminal-boot-status"', compact)
        self.assertNotIn(b'dashboard/health-dashboard.js', compact)
        self.assertNotIn(b'health-home.js', compact)
        self.assertNotIn(b'tailwind.min.js', compact)
        # The recovery watchdog travels with the document, even if assets fail.
        self.assertNotIn(b'src="/terminal/boot.js', compact)
        boot = (Path(__file__).parent / 'public' / 'boot.js').read_text(encoding='utf-8')
        self.assertIn(boot.encode(), compact)
        digest = base64.b64encode(hashlib.sha256(boot.encode()).digest()).decode()
        self.assertIn("'sha256-" + digest + "'", policy)
        full, _ = terminal.inject_terminal_html(source, '/health-home.html', 'terminal_view=full')
        self.assertIn(b'dashboard/health-dashboard.js', full)
        # The new dashboard and personal reader use their own CSS. Only pages
        # that still use runtime Tailwind need the compiled terminal utilities.
        self.assertNotIn(b'/terminal/utilities.css', full)
        self.assertIn(b'health-home.css', full)
        self.assertNotIn(b'tailwind.min.js', full)
        for page in ['personal-case.html', 'workspace.html']:
            html, _ = terminal.inject_terminal_html((web / page).read_bytes(), '/' + page)
            self.assertIn(b'/terminal/utilities.css', html)
            self.assertNotIn(b'tailwind.min.js', html)
            self.assertNotIn(b'tailwind-theme.js', html)
            self.assertLess(html.index(b'terminal-first-paint'), html.index(b'<body'))
            self.assertLess(html.index(b'/terminal/utilities.css'), html.index(b'/terminal/refined.css'))
        for page, css in [('gait-workspace.html', b'gait-workspace.css'),
                          ('personal-workspace.html', b'reader-personal.css')]:
            html, _ = terminal.inject_terminal_html((web / page).read_bytes(), '/' + page)
            self.assertIn(css, html)
            self.assertNotIn(b'/terminal/utilities.css', html)
            self.assertNotIn(b'tailwind.min.js', html)
            self.assertNotIn(b'tailwind-theme.js', html)
            self.assertLess(html.index(b'terminal-first-paint'), html.index(b'<body'))

    def test_actual_workspaces_keep_all_inline_script_hashes(self):
        web = Path(__file__).resolve().parents[1] / 'web'
        for name in ['workspace.html', 'personal-workspace.html', 'health-home.html', 'personal-case.html', 'health-agent.html']:
            html, policy = terminal.inject_terminal_html((web / name).read_bytes())
            text = html.decode()
            self.assertIn('/terminal/native-bridge.js', text[:text.index('</head>')])
            self.assertEqual(re.search(r'<script\b[^>]*>', text).group(), '<script src="/terminal/native-bridge.js">')
            for script in re.findall(r'<script\b[^>]*>([\s\S]*?)</script\s*>', text, re.I):
                if script.strip():
                    digest = base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
                    self.assertIn("'sha256-" + digest + "'", policy)
            self.assertNotIn("'unsafe-eval'", policy)
            self.assertIn("'wasm-unsafe-eval'", policy)

    def test_expanded_routes_are_method_and_query_scoped(self):
        allowed = [('PUT', '/api/personal-case/profile'), ('PUT', '/api/cases/c/consent'),
                   ('POST', '/api/cases/c/agent/attachments'), ('POST', '/api/gait/jobs/j/review'),
                   ('GET', '/api/cases/c/insights?start_date=2026-01-01&end_date=2026-11-12'),
                   ('GET', '/api/knowledge/search?q=test&audience=all&limit=6'),
                   ('GET', '/generated/owner/job/image.png')]
        for method, path in allowed:
            self.assertTrue(terminal.proxy_allowed(method, path), path)
        for method, path in [('POST', '/api/cases/c/insights'), ('PUT', '/api/auth/me'),
                             ('GET', '/api/export_pdf?use_ai=0&use_ai=1'), ('POST', '/api/arbitrary'),
                             ('GET', '/temp/owner/../other/file.jpg'), ('GET', '/api/cases/c/insights?url=x')]:
            self.assertFalse(terminal.proxy_allowed(method, path), path)

    def test_proxy_allowlist_and_upstream_are_not_open_proxy(self):
        for path in ['http://evil.example/api/upload', '//evil.example/api/upload', '/api/gait/jobs/x/files/../x',
                     '/api/gait/jobs/x/files/%2e%2e', '/api/upload?url=http://evil.example', '/etc/passwd']:
            self.assertFalse(terminal.proxy_allowed('GET', path))
        self.assertTrue(terminal.proxy_allowed('GET', '/api/gait/jobs/id_123/files/preview.mp4'))
        self.assertTrue(terminal.proxy_allowed('POST', '/api/gait/jobs/id_123/rerun'))
        with self.assertRaises(ValueError): terminal.upstream_address('http://192.168.1.2:8000')
        with self.assertRaises(ValueError): terminal.upstream_address('http://user:pass@localhost:8000')

    def test_unrelated_local_tool_cookies_not_forwarded(self):
        cookie = terminal.auth_cookie_header('mindspine_auth=one; other_secret=two; rdk_terminal_session=three; mindspine_session=four')
        self.assertIn('mindspine_auth=one', cookie)
        self.assertNotIn('two', cookie); self.assertNotIn('three', cookie)

    def test_repeated_ros_stamp_not_new_frame(self):
        frames = terminal.FrameHub()
        frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        frames.publish(b'\xff\xd8test\xff\xd9', (1, 1))
        self.assertEqual(frames.get()[0], 1)

    def test_slow_recording_cannot_succeed_with_compressed_time(self):
        terminal.validate_recording_timing(119, 10, 119 / 12)
        for frames, elapsed, duration in [(100, 10, 100 / 12), (120, 10, 8), (1, .1, .066)]:
            with self.assertRaises(terminal.TerminalError):
                terminal.validate_recording_timing(frames, elapsed, duration)


if __name__ == '__main__': unittest.main()
