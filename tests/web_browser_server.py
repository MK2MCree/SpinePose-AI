"""Disposable HTTP/SQLite browser fixture; never imports model-loading main.py.

The insights/member router, authentication storage and workspace assembly are the
production implementations. Only model-worker listings are empty fixture data.
All accounts and records are synthetic and all databases live in a new temp dir.
"""
from __future__ import annotations

import ast
import json
from pathlib import Path
import socket
import sys
import tempfile
import threading
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
import uvicorn

from mindspine.auth import AccountValidationError, UserProfile, UserStore
from mindspine.auth_sessions import AuthSessions
from mindspine.insights import CaseInsights, create_router, project_case
from mindspine.personal_cases import PersonalCaseStore
from mindspine.spine_agent import SpineAgentPermissionError, SpineAgentStore, SpineAgentValidationError

PASSWORD = "Synthetic-browser-fixture-2026"
COOKIE = "web_browser_fixture_session"


def build_fixture(directory: Path):
    users = UserStore(directory / "users.sqlite")
    sessions = AuthSessions(directory / "sessions.sqlite")
    store = SpineAgentStore(directory / "cases.sqlite")
    personal = PersonalCaseStore(directory / "records.sqlite")
    profiles = {name: users.register(name, PASSWORD) for name in ("fixture_owner", "fixture_reader")}
    owner = profiles["fixture_owner"]
    case = store.create_case(owner.user_id, "合成随访病例")
    empty_case = store.create_case(owner.user_id, "合成空病例")
    provenance = {"protocol_version": "fixture-v1", "model_version": "fixture-model-v1", "capture_condition": "standing"}
    records = [
        ("dr", "2026-10-01", {**provenance, "angles": {"LL": 32}}),
        ("dr", "2026-10-15", {**provenance, "angles": {"LL": 35}}),
        ("clinical", "2026-10-20", {**provenance, "cobb_angle": 14}),
        ("checkin", "2026-10-25", {**provenance, "pain_score": 3}),
        ("rgb", "2026-11-01", {}),
    ]
    for index, (kind, recorded_at, payload) in enumerate(records):
        personal.create_entry(owner.user_id, {"case_id": case["id"], "kind": kind, "status": "completed",
                                              "recorded_at": recorded_at, "title": f"合成私密记录 {index + 1}",
                                              "source_filename": f"synthetic-{index}.png", "payload": payload})
    service = CaseInsights(store, personal)

    # Exercise the actual production assembly/resolver without importing models.
    module = ast.parse((ROOT / "main.py").read_text(encoding="utf-8-sig"))
    functions = [node for node in module.body if isinstance(node, ast.FunctionDef)
                 and node.name in {"spine_case_workspace_payload", "resolve_case_member"}]
    assert len(functions) == 2
    namespace = {"UserProfile": UserProfile, "AccountValidationError": AccountValidationError,
                 "SpineAgentPermissionError": SpineAgentPermissionError, "user_store": users,
                 "spine_agent_store": store, "personal_case_store": personal, "case_insights": service,
                 "gait_service": SimpleNamespace(list=lambda *args: []),
                 "agent_tool_service": SimpleNamespace(list=lambda *args: []),
                 "knowledge_index": SimpleNamespace(stats=lambda: {})}
    exec(compile(ast.Module(body=functions, type_ignores=[]), "main.py", "exec"), namespace)

    app = FastAPI()

    def current_user(request: Request):
        return users.get_user(sessions.decode(request.cookies.get(COOKIE)))

    def require_user(request: Request):
        user = current_user(request)
        if user is None:
            raise SpineAgentPermissionError("请先登录")
        return user

    @app.exception_handler(SpineAgentPermissionError)
    async def permission_error(request, error):
        return JSONResponse({"code": 403, "message": str(error)}, status_code=403,
                            headers={"Cache-Control": "private, no-store"})

    @app.exception_handler(SpineAgentValidationError)
    async def validation_error(request, error):
        return JSONResponse({"code": 400, "message": str(error)}, status_code=400)

    @app.get("/__fixture_health")
    def health():
        return {"ready": True}

    @app.post("/api/auth/login")
    async def login(request: Request):
        data = await request.json()
        user = users.authenticate(str(data.get("username", "")), str(data.get("password", "")))
        if user is None:
            return JSONResponse({"code": 401, "message": "登录失败"}, status_code=401)
        response = JSONResponse({"code": 200, "user": user.as_dict()})
        response.set_cookie(COOKIE, sessions.encode(user.user_id), httponly=True, samesite="strict")
        return response

    @app.get("/api/auth/me")
    def auth_me(request: Request):
        return {"code": 200, "user": require_user(request).as_dict()}

    @app.get("/api/cases")
    def list_cases(request: Request):
        return {"code": 200, "cases": [project_case(item) for item in store.list_cases(require_user(request).user_id)]}

    @app.get("/api/cases/default/workspace")
    def default_workspace(request: Request):
        user = require_user(request)
        own_case = store.ensure_default_case(user.user_id)
        return {"code": 200, "workspace": namespace["spine_case_workspace_payload"](user, own_case["id"])}

    @app.get("/api/cases/{case_id}/workspace")
    def workspace(request: Request, case_id: str):
        return {"code": 200, "workspace": namespace["spine_case_workspace_payload"](require_user(request), case_id)}

    app.include_router(create_router(service, current_user,
                                     resolve_member=namespace["resolve_case_member"], member_profile=users.get_user))
    app.mount("/", StaticFiles(directory=str(ROOT / "web"), html=True), name="web")
    metadata = {"case_id": case["id"], "empty_case_id": empty_case["id"],
                "users": {name: profile.user_id for name, profile in profiles.items()}}
    return app, metadata


def main():
    parent = ROOT / ".analysis_tmp"
    parent.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="web-browser-fixture-", dir=parent) as directory:
        app, metadata = build_fixture(Path(directory))
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
            server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=port, log_level="error", access_log=False))
            def stop_on_input():
                sys.stdin.readline()
                server.should_exit = True
            threading.Thread(target=stop_on_input, daemon=True).start()
            print(json.dumps({"url": f"http://127.0.0.1:{port}", **metadata}), flush=True)
            server.run(sockets=[sock])


if __name__ == "__main__":
    main()
