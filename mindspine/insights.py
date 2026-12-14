"""Read-only case insights, conservative measurement grouping, and member routes.

Records remain in their existing stores. Counts cover the selected date range;
bounded chart/activity samples disclose their coverage and never invent values.
"""
from __future__ import annotations

from collections import Counter
from datetime import date, datetime, timezone
import hashlib
import json
import math
import re

from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse, Response
from pydantic import BaseModel, Field

from .spine_agent import SpineAgentPermissionError, SpineAgentValidationError


KINDS = {"dr": "DR / X 光", "rgb": "体表影像", "video": "步态视频", "clinical": "临床记录", "checkin": "状态打卡"}
ACTIVE = {"uploading", "queued", "running", "confirmed", "cancelling"}
ROLES = ["patient", "clinician", "researcher"]
RECORD_LIMIT = 2000


def project_case(case):
    """Public case-selector projection; internal authorization retains owner IDs."""
    if case.get("role") != "researcher":
        return case
    return {"id": case["id"], "title": "授权研究病例", "role": "researcher",
            "scopes": ["read_deidentified"], "expires_at": case.get("expires_at"), "care_scope": "research"}


def _date_range(start_date, end_date):
    for value in (start_date, end_date):
        if value is not None:
            try:
                if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
                    raise ValueError
                date.fromisoformat(value)
            except (TypeError, ValueError):
                raise SpineAgentValidationError("日期格式应为 YYYY-MM-DD") from None
    if start_date and end_date and start_date > end_date:
        raise SpineAgentValidationError("开始日期不能晚于结束日期")
    return {"start_date": start_date, "end_date": end_date}


def _metadata(value):
    # Only machine provenance, never user free text, a path, or an arbitrary blob.
    return value if isinstance(value, str) and re.fullmatch(r"[A-Za-z0-9_.+ -]{1,80}", value) else None


def _number(value, low=-360, high=360):
    if isinstance(value, bool):
        return None
    try:
        number = float(value)
        return number if math.isfinite(number) and low <= number <= high else None
    except (TypeError, ValueError, OverflowError):
        return None


def _measurements(entry):
    payload = entry.get("payload") or {}
    if entry["status"] not in {"completed", "manual"} or payload.get("research_demo") or payload.get("generated_image"):
        return
    if isinstance(payload.get("quality"), dict) and payload["quality"].get("passed") is False:
        return
    kind = entry["kind"]
    raw = payload.get("angles") if isinstance(payload.get("angles"), dict) else {}
    units = payload.get("metric_units") if isinstance(payload.get("metric_units"), dict) else {}
    definitions = []
    if kind == "dr":
        definitions = [(key, key, raw.get(key), "°", -360, 360) for key in ("LL", "SSA", "SS", "HARRISON_A", "LCA")]
        if isinstance(payload.get("calibration"), dict) and payload["calibration"].get("calibrated") is True:
            definitions.append(("LCI", "LCI", raw.get("LCI"), "mm", -1000, 1000))
    elif kind == "clinical":
        definitions = [("cobb_angle", "Cobb 角", payload.get("cobb_angle"), "°", 0, 180),
                       ("atr_angle", "躯干旋转角", payload.get("atr_angle"), "°", -180, 180)]
    elif kind == "checkin":
        definitions = [("pain_score", "疼痛评分", payload.get("pain_score"), "分", 0, 10),
                       ("activity_limit", "活动受限", payload.get("activity_limit"), "分", 0, 10)]
    elif kind == "video" and isinstance(payload.get("quality"), dict) and payload["quality"].get("passed") is True:
        definitions = [("positive_probability", "模型阳性概率（非诊断）", payload.get("positive_probability"), "概率", 0, 1)]
    for metric, label, raw_value, default_unit, low, high in definitions:
        value = _number(raw_value, low, high)
        unit = units.get(metric, payload.get("unit", default_unit))
        allowed = {"°", "deg", "rad"} if default_unit == "°" else {default_unit}
        if value is not None and isinstance(unit, str) and unit in allowed:
            yield metric, label, value, unit


class CaseInsights:
    def __init__(self, store, personal_store, *, gait_jobs=None, tool_runs=None):
        self.store, self.personal_store = store, personal_store
        self.gait_jobs = gait_jobs or (lambda owner, case_id: [])
        self.tool_runs = tool_runs or (lambda owner, case_id: [])

    def _records(self, owner, case_id, selected):
        include_unassigned = self.store.is_legacy_case(owner, case_id)
        condition = "user_id=? AND (case_id=? OR case_id IS NULL)" if include_unassigned else "user_id=? AND case_id=?"
        args = [owner, case_id]
        for key, operator in (("start_date", ">="), ("end_date", "<=")):
            if selected[key]:
                condition += f" AND recorded_at {operator} ?"
                args.append(selected[key])
        with self.personal_store._connect() as db:
            counts = dict(db.execute(f"SELECT kind,COUNT(*) FROM personal_case_entries WHERE {condition} GROUP BY kind", args).fetchall())
            rows = db.execute(f"SELECT * FROM personal_case_entries WHERE {condition} ORDER BY recorded_at DESC,created_at DESC,id LIMIT ?", [*args, RECORD_LIMIT]).fetchall()
        return [self.personal_store._entry(row) for row in rows], counts

    def get(self, user_id, case_id, *, start_date=None, end_date=None):
        case = self.store.get_case(user_id, case_id)  # Authorize before touching another store.
        selected = _date_range(start_date, end_date)
        owner = case["owner_user_id"]
        redacted = case["role"] == "researcher"
        entries, counts = self._records(owner, case_id, selected)
        grouped = {}
        # The database orders newest first. Preserve creation order for same-day
        # measurements so a chart's last point is not chosen by a random UUID.
        for entry in reversed(entries):
            payload = entry.get("payload") or {}
            source = "manual" if entry["status"] == "manual" or entry["kind"] in {"clinical", "checkin"} else "model"
            protocol = _metadata(payload.get("protocol_version"))
            model = _metadata(payload.get("model_version"))
            capture = _metadata(payload.get("capture_condition"))
            tool = payload.get("tool") if payload.get("tool") in ("keypoints", "roi", "gait", "pseudo_dr") else None
            for metric, label, value, unit in _measurements(entry):
                signature = (entry["kind"], metric, source, unit, protocol, model, capture, tool)
                identifier = hashlib.sha256(json.dumps(signature).encode()).hexdigest()[:20]
                series = grouped.setdefault(identifier, {
                    "id": identifier, "label": KINDS[entry["kind"]] + " · " + label,
                    "metric": metric, "kind": entry["kind"], "source": source, "unit": unit,
                    "tool": tool,
                    "protocol_version": protocol, "model_version": model, "capture_condition": capture,
                    "comparable": bool(protocol and capture and (model or source == "manual")), "points": [],
                })
                point = {"date": entry["recorded_at"], "value": value}
                if not redacted:
                    point["entry_id"] = entry["id"]
                series["points"].append(point)
        series = sorted(grouped.values(), key=lambda item: item["id"])
        for item in series:
            item["points"].sort(key=lambda point: point["date"])

        tasks = []
        for source, provider in (("gait", self.gait_jobs), ("agent", self.tool_runs)):
            for task in provider(owner, case_id):
                if task.get("case_id") != case_id:
                    continue
                timestamp = task.get("created_at")
                try:
                    task_date = datetime.fromtimestamp(float(timestamp), timezone.utc).date().isoformat()
                except (TypeError, ValueError, OverflowError, OSError):
                    continue
                if (start_date and task_date < start_date) or (end_date and task_date > end_date):
                    continue
                tasks.append({"id": source + ":" + str(task["id"]), "kind": source,
                              "state": str(task.get("status") or task.get("state") or "unknown"),
                              "date": task_date})
        with self.store._connect() as db:
            self.store._require_access(db, user_id, case_id)
            open_reviews = db.execute("SELECT COUNT(*) FROM review_tasks WHERE case_id=? AND state='open'", (case_id,)).fetchone()[0]
        activity = [{"id": entry["id"] if not redacted else f"record-{index}", "kind": entry["kind"],
                     "title": KINDS.get(entry["kind"], "病例记录") if redacted else entry["title"],
                     "date": entry["recorded_at"], "status": entry["status"]} for index, entry in enumerate(entries[:20])]
        activity += [{"id": task["id"] if not redacted else f"task-{index}", "kind": task["kind"],
                      "title": "步态任务" if task["kind"] == "gait" else "分析流程", "date": task["date"],
                      "status": task["state"]} for index, task in enumerate(tasks)]
        activity.sort(key=lambda item: (item["date"], item["id"]), reverse=True)
        states = Counter(task["state"] for task in tasks)
        total = sum(counts.values())
        # Revalidate after reading providers: an authorization may be revoked mid-request.
        current = self.store.get_case(user_id, case_id)
        if current["role"] != case["role"]:
            raise SpineAgentPermissionError("协作权限已改变，请重新加载")
        return {
            "case_id": case_id, "case": {"id": case_id, "title": "授权研究病例" if redacted else case["title"], "role": case["role"]},
            "permissions": {"can_manage_members": case["role"] == "owner", "read_only": redacted},
            "range": selected,
            "summary": {"total_records": total, "measurement_count": sum(len(item["points"]) for item in series),
                        "active_jobs": sum(states[state] for state in ACTIVE), "open_reviews": open_reviews},
            "by_kind": [{"kind": kind, "label": label, "count": counts.get(kind, 0)} for kind, label in KINDS.items()],
            "task_states": [{"state": state, "count": count} for state, count in sorted(states.items())],
            "series": series, "recent_activity": activity[:20],
            "coverage": {"record_limit": RECORD_LIMIT, "loaded_records": len(entries), "total_records": total,
                         "truncated": total > len(entries), "task_scope": "recent_gait_jobs_and_agent_runs",
                         "task_limits": {"gait": 100, "agent": 30},
                         "task_records": len(tasks), "open_reviews_scope": "current_case"},
            "refresh_after_seconds": 15,
        }


class MemberChange(BaseModel):
    role: str = Field(max_length=32)
    expires_at: int | None = None


class MemberInvite(MemberChange):
    user_id: str | None = Field(default=None, max_length=64)
    username: str | None = Field(default=None, max_length=32)


def create_router(service, current_user, *, resolve_member, member_profile):
    """Dependencies are injectable so authorization and HTTP caching are testable without models."""
    router = APIRouter()
    store = service.store

    def user_id(request):
        user = current_user(request)
        if user is None:
            return None
        return user if isinstance(user, str) else user.user_id

    def error(exc):
        return JSONResponse(status_code=403 if isinstance(exc, SpineAgentPermissionError) else 400,
                            content={"code": 403 if isinstance(exc, SpineAgentPermissionError) else 400, "message": str(exc)},
                            headers={"Cache-Control": "private, no-store"})

    def authenticated(request):
        ident = user_id(request)
        if not ident:
            raise SpineAgentPermissionError("请先登录")
        return ident

    @router.get("/api/cases/{case_id}/insights")
    def insights(request: Request, case_id: str, start_date: str | None = None, end_date: str | None = None):
        try:
            payload = {"code": 200, "insights": service.get(authenticated(request), case_id, start_date=start_date, end_date=end_date)}
            digest = hashlib.sha256(json.dumps(payload, sort_keys=True, ensure_ascii=False, allow_nan=False).encode()).hexdigest()
            etag = '"' + digest + '"'
            headers = {"ETag": etag, "Cache-Control": "private, no-cache", "Vary": "Cookie", "X-Poll-After": "15"}
            if etag in [value.strip().removeprefix("W/") for value in request.headers.get("if-none-match", "").split(",")]:
                return Response(status_code=304, headers=headers)
            return JSONResponse(payload, headers=headers)
        except (SpineAgentValidationError, SpineAgentPermissionError) as exc:
            return error(exc)

    @router.get("/api/cases/{case_id}/members")
    def members(request: Request, case_id: str):
        try:
            ident = authenticated(request)
            items = store.list_members(ident, case_id)
            for item in items:
                profile = member_profile(item["user_id"])
                item["username"] = profile.username if profile else None
            store.require_owner(ident, case_id)
            return JSONResponse({"code": 200, "members": items, "viewer_role": "owner", "can_manage_members": True,
                                 "supported_roles": ROLES}, headers={"Cache-Control": "private, no-store"})
        except (SpineAgentValidationError, SpineAgentPermissionError) as exc:
            return error(exc)

    @router.post("/api/cases/{case_id}/members")
    def invite(request: Request, case_id: str, payload: MemberInvite):
        try:
            ident = authenticated(request)
            store.require_owner(ident, case_id)  # Do not expose account existence to non-owners.
            if bool(payload.user_id) == bool(payload.username):
                raise SpineAgentValidationError("请填写一个用户名或账号编号")
            profile = resolve_member(payload.user_id, payload.username)
            if profile is None:
                raise SpineAgentValidationError("受邀账号不存在")
            member = store.invite_member(ident, case_id, profile.user_id, payload.role, payload.expires_at, create_only=True)
            return JSONResponse({"code": 200, "membership": member}, headers={"Cache-Control": "private, no-store"})
        except (SpineAgentValidationError, SpineAgentPermissionError) as exc:
            return error(exc)

    @router.put("/api/cases/{case_id}/members/{member_user_id}")
    def update(request: Request, case_id: str, member_user_id: str, payload: MemberChange):
        try:
            # A role-only change must not silently extend an expiring grant.
            expires = payload.expires_at if "expires_at" in payload.model_fields_set else ...
            member = store.update_member(authenticated(request), case_id, member_user_id, payload.role, expires)
            return JSONResponse({"code": 200, "membership": member}, headers={"Cache-Control": "private, no-store"})
        except (SpineAgentValidationError, SpineAgentPermissionError) as exc:
            return error(exc)

    @router.delete("/api/cases/{case_id}/members/{member_user_id}")
    def revoke(request: Request, case_id: str, member_user_id: str):
        try:
            removed = store.revoke_member(authenticated(request), case_id, member_user_id)
            return JSONResponse({"code": 200, "removed": removed}, headers={"Cache-Control": "private, no-store"})
        except (SpineAgentValidationError, SpineAgentPermissionError) as exc:
            return error(exc)

    return router
