"""Case-scoped, confirmed, immutable report snapshots and authenticated downloads."""
from __future__ import annotations

import hashlib
import json
import sqlite3
import tempfile
import threading
import uuid
from pathlib import Path
from typing import Any

from fastapi import APIRouter, Request
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field

from .spine_agent import SpineAgentPermissionError, SpineAgentValidationError


class ReportRequest(BaseModel):
    options: dict[str, Any] = Field(default_factory=dict)
    confirmation: bool = False
    request_id: str


def create_router(*, root, store, current_user, workspace_provider, profile_provider):
    router = APIRouter()
    root = Path(root).resolve()
    # Keep a bounded lock set. Unrelated Word reports can render independently.
    locks = [threading.Lock() for _ in range(64)]
    pdf_lock = threading.Lock()  # existing font registration shares process-wide state

    def access(user, case_id, write=False):
        case = store.get_case(user.user_id, case_id)
        if 'export' not in case.get('scopes', []):
            raise SpineAgentPermissionError('当前授权不允许导出此病例')
        if write:
            store.require_write(user.user_id, case_id)
        return case

    def folder(case_id, report_id):
        try:
            canonical = str(uuid.UUID(report_id))
        except (ValueError, AttributeError):
            raise SpineAgentValidationError('报告编号无效') from None
        if report_id != canonical:
            raise SpineAgentValidationError('报告编号无效')
        target = (root / case_id / canonical).resolve()
        if not target.is_relative_to(root):
            raise SpineAgentValidationError('报告路径无效')
        return target

    def error_response(error):
        status = 403 if isinstance(error, SpineAgentPermissionError) else 400
        return JSONResponse(status_code=status, content={'code': status, 'message': str(error)})

    def verify(target, saved):
        try:
            listed = {card["url"].rsplit("/", 1)[-1] for card in saved["files"]}
            if not listed or not listed <= {"report.pdf", "report.docx"}:
                raise OSError("invalid format")
            hashes = saved.get("_hashes")
            for filename in listed:
                path = target / filename
                if not path.is_file():
                    raise OSError("missing report")
                if hashes is not None and hashlib.sha256(path.read_bytes()).hexdigest() != hashes.get(filename):
                    raise OSError("changed report")
            return listed
        except (AttributeError, TypeError, KeyError) as error:
            raise OSError("incomplete report snapshot") from error

    def publish(target, saved, outputs):
        # A complete manifest is the sole publication point, even after interrupted writes.
        target.mkdir(parents=True, exist_ok=True)
        # Stage beside the final report in the case directory. Nesting another
        # level under a UUID can exceed the path limit even if the final name fits.
        with tempfile.TemporaryDirectory(dir=target.parent, prefix=".draft-") as pending:
            staging = Path(pending)
            names = {}
            for fmt, content in outputs.items():
                filename = f"report.{fmt}"
                (staging / filename).write_bytes(content)
                names[filename] = hashlib.sha256(content).hexdigest()
            (staging / "manifest.json").write_text(
                json.dumps({**saved, "_hashes": names}, ensure_ascii=False), encoding="utf-8")
            for filename in [*names, "manifest.json"]:
                (staging / filename).replace(target / filename)

    @router.post('/api/cases/{case_id}/reports')
    def create_report(request: Request, case_id: str, payload: ReportRequest):
        from .agent_reports import build_agent_report, validate_report_options
        user = current_user(request)
        try:
            access(user, case_id, write=True)
            if payload.confirmation is not True:
                raise SpineAgentValidationError('请确认报告内容范围后再生成文件')
            options = validate_report_options(payload.options)
            target = folder(case_id, payload.request_id)
            with locks[uuid.UUID(payload.request_id).int % len(locks)]:
                access(user, case_id, write=True)
                manifest = target / 'manifest.json'
                if manifest.exists():
                    saved = json.loads(manifest.read_text(encoding='utf-8'))
                    verify(target, saved)
                    if saved.get("options") != options:
                        raise SpineAgentValidationError('本次生成编号已使用，请重新打开报告设置')
                    if saved.pop("_hashes", None) is not None:
                        store.announce_report_once(user.user_id, case_id, payload.request_id, saved["files"])
                    return {"code": 200, "report": saved}
                workspace = workspace_provider(user, case_id)
                profile = profile_provider(workspace['case'])
                formats = ['pdf', 'docx'] if options['format'] == 'both' else [options['format']]
                # Produce every format before publishing anything, so errors cannot
                # leave a visible report claiming an absent second file.
                outputs = {}
                for fmt in formats:
                    if fmt == "pdf":
                        with pdf_lock:
                            outputs[fmt] = build_agent_report(workspace, profile, options, fmt)
                    else:
                        outputs[fmt] = build_agent_report(workspace, profile, options, fmt)
                cards = [{'type': 'document', 'title': f"{options['title']} · {fmt.upper()}",
                          'url': f'/api/cases/{case_id}/reports/{payload.request_id}/report.{fmt}'} for fmt in formats]
                saved = {'id': payload.request_id, 'options': options, 'files': cards}
                access(user, case_id, write=True)
                publish(target, saved, outputs)
                store.announce_report_once(user.user_id, case_id, payload.request_id, cards)
                return {'code': 200, 'report': saved}
        except (SpineAgentValidationError, SpineAgentPermissionError, ValueError) as error:
            return error_response(error)
        except (ImportError, OSError, sqlite3.Error):
            return JSONResponse(status_code=503, content={'code': 503, 'message': '报告组件或存储暂不可用，请检查 PDF/Word 依赖及本地磁盘后重试。'})

    @router.get('/api/cases/{case_id}/reports/{report_id}/{filename}')
    def download_report(request: Request, case_id: str, report_id: str, filename: str):
        user = current_user(request)
        try:
            access(user, case_id)
            target = folder(case_id, report_id)
            if filename not in {'report.pdf', 'report.docx'} or not (target / 'manifest.json').is_file() or not (target / filename).is_file():
                return JSONResponse(status_code=404, content={'code': 404, 'message': '报告不存在'})
            manifest = json.loads((target / "manifest.json").read_text(encoding="utf-8"))
            if filename not in verify(target, manifest):
                return JSONResponse(status_code=404, content={"code": 404, "message": "报告未列入本次快照"})
            media = 'application/pdf' if filename.endswith('.pdf') else 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            return FileResponse(target / filename, media_type=media, filename=f'SpineInsight-{report_id[:8]}-{filename}',
                                headers={'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff'})
        except (SpineAgentValidationError, SpineAgentPermissionError) as error:
            return error_response(error)

        except (OSError, ValueError):
            return JSONResponse(status_code=503, content={"code": 503, "message": "报告快照不完整，请重新生成。"})

    return router
