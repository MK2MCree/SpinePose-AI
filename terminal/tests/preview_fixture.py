"""Local read-only terminal UI fixture; no accounts, records, camera or analysis.

Run: python terminal/tests/preview_fixture.py
Open: http://127.0.0.1:8774/health-home.html?mode=real
Only this file is fixture code. HTML, CSS, scripts, injection and CSP come from
the production terminal server and published web directory.
"""
import importlib.util
import io
import json
import mimetypes
import os
from pathlib import Path
import sys
from urllib.parse import urlsplit

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / 'terminal' / 'public'
WEB = (ROOT / 'web').resolve()
spec = importlib.util.spec_from_file_location('preview_terminal_server', ROOT / 'terminal' / 'server.py')
terminal = importlib.util.module_from_spec(spec)
spec.loader.exec_module(terminal)

CASE_ID = 'preview-empty-case'
USER = {'id': 'preview-synthetic-user', 'username': '本地预览·合成用户',
        'avatar_url': None, 'fixture': True}
CASE = {'id': CASE_ID, 'title': '合成空检查（仅预览）', 'role': 'owner',
        'care_scope': 'spine_exam', 'fixture': True}
WORKSPACE = {'case': CASE, 'demo': False, 'fixture': True,
             'legacy_timeline': [], 'legacy_overview': {'total_entries': 0},
             'gait_jobs': [], 'assessments': [], 'review_tasks': [],
             'questionnaire': None, 'consent': {'external_ai_allowed': False},
             'messages': [], 'actions': [], 'agent_messages': [], 'agent_actions': []}
EMPTY_INSIGHTS = {'case_id': CASE_ID, 'case': CASE,
                  'permissions': {'can_manage_members': False, 'read_only': True},
                  'range': {'start_date': None, 'end_date': None},
                  'summary': {'total_records': 0, 'measurement_count': 0,
                              'active_jobs': 0, 'open_reviews': 0},
                  'by_kind': [], 'task_states': [], 'series': [],
                  'coverage': {'record_limit': 0, 'loaded_records': 0,
                               'total_records': 0, 'truncated': False},
                  'refresh_after_seconds': 300, 'fixture': True}


def public_files():
    """Enumerate only published assets; never private uploads or project files."""
    result = {}
    for file in WEB.rglob('*'):
        relative = file.relative_to(WEB)
        if (not file.is_file() or file.is_symlink() or
                file.suffix.lower() not in terminal.PUBLIC_SUFFIXES or
                any(part.startswith('.') or part in {'node_modules', 'tests', 'redesign-demo'}
                    for part in relative.parts)):
            continue
        if file.resolve().is_relative_to(WEB):
            result['/' + relative.as_posix()] = file
    return result


class MemoryResponse(io.BytesIO):
    def __init__(self, payload, status=200, mime='application/json; charset=utf-8'):
        body = json.dumps(payload, ensure_ascii=False).encode() if isinstance(payload, dict) else payload
        super().__init__(body)
        self.status = status
        self.headers = [('Content-Type', mime), ('Content-Length', str(len(body)))]

    def getheaders(self):
        return self.headers


class NoConnection:
    def close(self):
        pass


class FixtureUpstream:
    """No network transport exists: responses are constants or public assets."""
    def __init__(self):
        self.assets = public_files()

    def user(self, _cookie):
        return USER['id']

    def health(self):
        return {'online': True, 'ready': False, 'error': 'preview_no_analysis', 'fixture': True}

    def request(self, method, target, body=None, headers=None, timeout=20):
        if method not in {'GET', 'HEAD'}:
            raise terminal.TerminalError(405, 'preview_read_only')
        if not terminal.safe_target(target):
            raise terminal.TerminalError(400, 'invalid_path')
        path = urlsplit(target).path
        routes = {
            '/api/auth/me': {'user': USER},
            '/api/cases': {'cases': [CASE]},
            '/api/cases/default/workspace': {'workspace': WORKSPACE},
            f'/api/cases/{CASE_ID}/workspace': {'workspace': WORKSPACE},
            f'/api/cases/{CASE_ID}/insights': {'insights': EMPTY_INSIGHTS},
            '/api/gait/health': {'health': {'available': False, 'reason': '仅预览，不提供分析'}},
            '/api/gait/jobs': {'jobs': []},
            '/api/session': {'current_case_id': CASE_ID,
                             'limits': {'max_upload_mb': 0, 'max_batch_files': 0}},
        }
        if path in routes:
            return NoConnection(), MemoryResponse({'code': 200, 'fixture': True, **routes[path]})
        file = self.assets.get(path)
        if file and file.is_file() and not file.is_symlink() and file.resolve().is_relative_to(WEB):
            return NoConnection(), MemoryResponse(file.read_bytes(), mime=mimetypes.guess_type(file.name)[0]
                                                  or 'application/octet-stream')
        return NoConnection(), MemoryResponse({'code': 404, 'error': 'preview_route_unavailable',
                                               'message': '本地预览夹具未提供此接口。', 'fixture': True}, 404)


class FixtureHandler(terminal.Handler):
    def guard(self):
        # Reject before reading a body, checking a token, or invoking any action.
        if self.command not in {'GET', 'HEAD'}:
            raise terminal.TerminalError(405, 'preview_read_only')
        super().guard()

    def route(self):
        path = urlsplit(self.path).path
        if path.startswith('/camera/'):
            raise terminal.TerminalError(503, 'preview_camera_disabled')
        if path.startswith('/terminal/keyboard/'):
            raise terminal.TerminalError(503, 'preview_system_keyboard_disabled')
        super().route()

    def end_headers(self):
        self.send_header('X-Terminal-Preview', 'synthetic-read-only')
        super().end_headers()


def main():
    # Fixed loopback address: this synthetic authentication must never be exposed
    # on a LAN. No ROS worker or real Upstream is constructed.
    upstream = FixtureUpstream()
    server = terminal.TerminalServer(('127.0.0.1', 8774), PUBLIC, upstream)
    server.RequestHandlerClass = FixtureHandler
    server.manifest = frozenset(upstream.assets)
    print(f'Read-only synthetic terminal preview PID={os.getpid()} http://127.0.0.1:8774/health-home.html?mode=real', flush=True)
    try:
        server.serve_forever(poll_interval=.25)
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
