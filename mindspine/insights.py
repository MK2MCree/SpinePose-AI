"""Read-only case insights, conservative measurement grouping, and member routes.

Records remain in their existing stores. Counts cover the selected date range;
bounded chart/activity samples disclose their coverage and never invent values.
"""
from __future__ import annotations

from collections import Counter, OrderedDict
from dataclasses import dataclass, field
import threading
from datetime import date, datetime, timezone
import hashlib
import json
import re

from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse, Response
from pydantic import BaseModel, Field

from .spine_agent import SpineAgentPermissionError, SpineAgentValidationError
from .measurement_policy import measurements, provenance, comparable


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


@dataclass
class InsightsRead:
    payload: dict | None = None
    gait_jobs: list = field(default_factory=list)
    tool_runs: list = field(default_factory=list)
    body: bytes | None = None
    etag: str = ""


def _encoded(data):
    return json.dumps(data, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode("utf-8")


class ValidatorIndex:
    """Process-local and bounded. Both keys and values are hashes, never raw records."""
    def __init__(self, maximum=128):
        self._tags = OrderedDict()
        self._lock = threading.Lock()
        self.maximum = maximum

    def matching(self, fingerprint, choices):
        with self._lock:
            tag = self._tags.get(fingerprint)
            if tag and tag in choices:
                self._tags.move_to_end(fingerprint)
                return tag
        return None

    def store(self, fingerprint, tag):
        with self._lock:
            self._tags[fingerprint] = tag
            self._tags.move_to_end(fingerprint)
            while len(self._tags) > self.maximum:
                self._tags.popitem(last=False)


class CaseInsights:
    def __init__(self, store, personal_store, *, gait_jobs=None, tool_runs=None):
        self.store, self.personal_store = store, personal_store
        self._validators = ValidatorIndex()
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
            db.execute("BEGIN")  # count and page must use the same SQLite snapshot
            counts = dict(db.execute(f"SELECT kind,COUNT(*) FROM personal_case_entries WHERE {condition} GROUP BY kind", args).fetchall())
            rows = db.execute(f"SELECT id,kind,status,recorded_at,title,payload_json FROM personal_case_entries WHERE {condition} ORDER BY recorded_at DESC,created_at DESC,id LIMIT ?", [*args, RECORD_LIMIT]).fetchall()
        return rows, counts

    @staticmethod
    def _entries(rows):
        for row in rows:
            try:
                data = json.loads(row["payload_json"] or "{}")
            except (TypeError, json.JSONDecodeError):
                data = {}
            yield {"id": row["id"], "kind": row["kind"], "status": row["status"],
                   "recorded_at": row["recorded_at"], "title": row["title"],
                   "payload": data if isinstance(data, dict) else {}}

    def _recheck(self, user_id, case_id, role):
        if self.store.get_case(user_id, case_id)["role"] != role:
            raise SpineAgentPermissionError("协作权限已改变，请重新加载")

    def get(self, user_id, case_id, *, start_date=None, end_date=None):
        return self.read(user_id, case_id, start_date=start_date, end_date=end_date).payload

    def read(self, user_id, case_id, *, start_date=None, end_date=None, http_tags=None):
        """Fetch each provider once. Only the authorized workspace reuses its job lists."""
        case = self.store.get_case(user_id, case_id)  # Authorize before touching another store.
        selected = _date_range(start_date, end_date)
        owner = case["owner_user_id"]
        redacted = case["role"] == "researcher"
        rows, counts = self._records(owner, case_id, selected)
        tasks = []
        gait_jobs = [j for j in self.gait_jobs(owner, case_id) if j.get("case_id") == case_id]
        tool_runs = [j for j in self.tool_runs(owner, case_id) if j.get("case_id") == case_id]
        for source, items in (("gait", gait_jobs), ("agent", tool_runs)):
            for task in items:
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
        if http_tags is not None:
            # The projection is deterministic given these inputs. Hash the exact ordered rows,
            # including payload values, so same-second edits, deletions and role changes invalidate.
            # Hash rows separately to bound temporary allocations on large record payloads.
            h = hashlib.sha256(_encoded([user_id, case_id, owner, case["role"], case["title"],
                                         selected, counts, tasks, open_reviews, RECORD_LIMIT]))
            for row in rows:
                h.update(_encoded(tuple(row)))
            signature_hash = h.digest()
            tag = self._validators.matching(signature_hash, http_tags)
            if tag:
                self._recheck(user_id, case_id, case["role"])
                return InsightsRead(etag=tag)
        entries = list(self._entries(rows))
        grouped = {}
        # The database orders newest first. Preserve creation order for same-day
        # measurements so a chart's last point is not chosen by a random UUID.
        for entry in reversed(entries):
            source, protocol, model, capture, tool = provenance(entry)
            for metric, label, value, unit in measurements(entry):
                signature = (entry["kind"], metric, source, unit, protocol, model, capture, tool)
                if signature not in grouped:
                    identifier = hashlib.sha256(json.dumps(signature).encode()).hexdigest()[:20]
                    grouped[signature] = {
                        "id": identifier, "label": KINDS[entry["kind"]] + " · " + label,
                        "metric": metric, "kind": entry["kind"], "source": source, "unit": unit,
                        "tool": tool,
                        "protocol_version": protocol, "model_version": model, "capture_condition": capture,
                        "comparable": comparable(source, protocol, model, capture), "points": [],
                    }
                series = grouped[signature]
                point = {"date": entry["recorded_at"], "value": value}
                if not redacted:
                    point["entry_id"] = entry["id"]
                series["points"].append(point)
        series = sorted(grouped.values(), key=lambda item: item["id"])
        for item in series:
            item["points"].sort(key=lambda point: point["date"])

        activity = [{"id": entry["id"] if not redacted else f"record-{index}", "kind": entry["kind"],
                     "title": KINDS.get(entry["kind"], "病例记录") if redacted else entry["title"],
                     "date": entry["recorded_at"], "status": entry["status"]} for index, entry in enumerate(entries[:20])]
        activity += [{"id": task["id"] if not redacted else f"task-{index}", "kind": task["kind"],
                      "title": "步态任务" if task["kind"] == "gait" else "分析流程", "date": task["date"],
                      "status": task["state"]} for index, task in enumerate(tasks)]
        activity.sort(key=lambda item: (item["date"], item["id"]), reverse=True)
        states = Counter(task["state"] for task in tasks)
        total = sum(counts.values())
        payload = {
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
        result = InsightsRead(payload)
        if http_tags is not None:
            result.body = _encoded({"code": 200, "insights": payload})
            result.etag = '"' + hashlib.sha256(result.body).hexdigest() + '"'
        elif not redacted:
            result.gait_jobs, result.tool_runs = gait_jobs, tool_runs
        self._recheck(user_id, case_id, case["role"])
        if http_tags is not None:
            self._validators.store(signature_hash, result.etag)
            if result.etag in http_tags:
                return InsightsRead(etag=result.etag)
        return result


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
            validators = {v.strip().removeprefix("W/") for v in request.headers.get("if-none-match", "").split(",")}
            result = service.read(authenticated(request), case_id, start_date=start_date, end_date=end_date,
                                  http_tags=validators)
            headers = {"ETag": result.etag, "Cache-Control": "private, no-cache", "Vary": "Cookie", "X-Poll-After": "15"}
            if result.body is None:
                return Response(status_code=304, headers=headers)
            return Response(result.body, media_type="application/json", headers=headers)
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
