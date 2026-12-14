"""Actual SQLite/HTTP tests with synthetic records; no models or private files."""
import ast
from datetime import datetime, timezone
import json
from pathlib import Path
import shutil
from types import SimpleNamespace
import uuid

from fastapi import FastAPI
from fastapi.testclient import TestClient
import pytest

from mindspine.insights import CaseInsights, create_router, project_case
from mindspine.personal_cases import PersonalCaseStore
from mindspine.spine_agent import SpineAgentStore, SpineAgentPermissionError, SpineAgentValidationError


OWNER, OTHER, READER = "a" * 32, "b" * 32, "c" * 32


@pytest.fixture
def harness():
    parent = Path(__file__).resolve().parents[1] / ".analysis_tmp"
    root = parent / ("case-insights-test-" + uuid.uuid4().hex)
    root.mkdir(parents=True)
    store, personal = SpineAgentStore(root / "cases.sqlite"), PersonalCaseStore(root / "records.sqlite")
    case = store.create_case(OWNER, "Synthetic private title")
    jobs = []
    service = CaseInsights(store, personal, gait_jobs=lambda owner, case_id: list(jobs))
    app = FastAPI()
    app.include_router(create_router(service, lambda request: request.headers.get("x-user", OWNER),
                                     resolve_member=lambda ident, name: None, member_profile=lambda ident: None))
    yield SimpleNamespace(store=store, personal=personal, case=case, service=service, jobs=jobs, client=TestClient(app))
    assert root.resolve().parent == parent.resolve() and root.name.startswith("case-insights-test-")
    shutil.rmtree(root)


def record(h, *, kind="dr", payload=None, date="2026-10-01", case_id=None, owner=OWNER, status="completed", title="Synthetic private record"):
    return h.personal.create_entry(owner, {"case_id": case_id or h.case["id"], "kind": kind, "status": status,
                                         "recorded_at": date, "title": title, "payload": payload or {"angles": {"LL": 30}}})


def test_empty_case_is_empty_not_demo(harness):
    result = harness.service.get(OWNER, harness.case["id"])
    assert result["series"] == result["recent_activity"] == result["task_states"] == []
    assert result["summary"] == {"total_records": 0, "measurement_count": 0, "active_jobs": 0, "open_reviews": 0}
    assert all(item["count"] == 0 for item in result["by_kind"])


def test_date_filter_and_counts_are_case_and_owner_scoped(harness):
    h = harness
    record(h, date="2026-09-01")
    chosen = record(h, date="2026-10-01")
    record(h, case_id=h.store.create_case(OWNER, "Other case")["id"])
    record(h, owner=OTHER)
    result = h.service.get(OWNER, h.case["id"], start_date="2026-10-01", end_date="2026-10-01")
    assert result["summary"]["total_records"] == 1
    assert result["series"][0]["points"] == [{"date": "2026-10-01", "value": 30, "entry_id": chosen["id"]}]
    with pytest.raises(SpineAgentPermissionError):
        h.service.get(OTHER, h.case["id"])


def test_unassigned_legacy_records_belong_only_to_first_owned_case(harness):
    h = harness
    h.personal.create_entry(OWNER, {"kind": "clinical", "payload": {"cobb_angle": 20}})
    second = h.store.create_case(OWNER, "Second case")
    assert h.service.get(OWNER, h.case["id"])["summary"]["total_records"] == 1
    assert h.service.get(OWNER, second["id"])["summary"]["total_records"] == 0


@pytest.mark.parametrize("start,end", [("2026-10-02", "2026-10-01"), ("2026-02-30", None), ("20261001", None)])
def test_invalid_range_fails_without_guessing(harness, start, end):
    with pytest.raises(SpineAgentValidationError):
        harness.service.get(OWNER, harness.case["id"], start_date=start, end_date=end)


def test_series_separate_protocol_model_unit_capture_and_unknown_metadata(harness):
    h = harness
    base = {"angles": {"LL": 30}, "protocol_version": "side-v1", "model_version": "m1", "capture_condition": "side"}
    for extra in ({}, {"protocol_version": "side-v2"}, {"model_version": "m2"},
                  {"metric_units": {"LL": "rad"}}, {"capture_condition": "standing"}):
        record(h, payload={**base, **extra})
    record(h)
    result = h.service.get(OWNER, h.case["id"])
    assert len(result["series"]) == 6
    assert sum(item["comparable"] for item in result["series"]) == 5
    assert all(len(item["points"]) == 1 for item in result["series"])


def test_same_day_measurements_keep_record_creation_order(harness):
    h = harness
    older = record(h, payload={"angles": {"LL": 10}})
    newer = record(h, payload={"angles": {"LL": 20}})
    with h.personal._connect() as db:
        db.execute("UPDATE personal_case_entries SET created_at=? WHERE id=?", (100, older["id"]))
        db.execute("UPDATE personal_case_entries SET created_at=? WHERE id=?", (200, newer["id"]))
    points = h.service.get(OWNER, h.case["id"])["series"][0]["points"]
    assert [point["value"] for point in points] == [10, 20]


def test_no_bad_quality_demo_boolean_or_uncalibrated_millimetres(harness):
    h = harness
    record(h, payload={"angles": {"LL": True, "LCI": 99}})
    record(h, payload={"angles": {"LL": 31}, "quality": {"passed": False}})
    record(h, payload={"angles": {"LL": 32}, "generated_image": True})
    record(h, payload={"angles": {"LL": 33}, "research_demo": True})
    record(h, payload={"angles": {"LL": 34}}, status="no_measurement")
    record(h, payload={"angles": {"LCI": 5}, "calibration": {"calibrated": True}})
    record(h, payload={"angles": {"LL": 36}, "unit": {"invalid": True}})
    result = h.service.get(OWNER, h.case["id"])
    assert result["summary"]["total_records"] == 7
    assert result["summary"]["measurement_count"] == 1
    assert result["series"][0]["metric"] == "LCI" and result["series"][0]["unit"] == "mm"


def test_bounded_samples_disclose_full_counts_and_range_applies_before_limit(harness, monkeypatch):
    h = harness
    monkeypatch.setattr("mindspine.insights.RECORD_LIMIT", 1)
    record(h, date="2026-09-01")
    record(h, date="2026-10-01")
    result = h.service.get(OWNER, h.case["id"])
    assert result["coverage"]["truncated"] is True
    assert result["summary"]["total_records"] == 2 and result["coverage"]["loaded_records"] == 1
    old = h.service.get(OWNER, h.case["id"], end_date="2026-09-01")
    assert old["coverage"]["truncated"] is False and old["series"][0]["points"][0]["date"] == "2026-09-01"


def test_task_counts_filter_case_and_creation_dates(harness):
    h = harness
    stamp = datetime(2026, 10, 1, tzinfo=timezone.utc).timestamp()
    h.jobs.extend([{"id": "one", "case_id": h.case["id"], "status": "running", "created_at": stamp},
                   {"id": "two", "case_id": "wrong-case", "status": "running", "created_at": stamp}])
    result = h.service.get(OWNER, h.case["id"], start_date="2026-10-01", end_date="2026-10-01")
    assert result["task_states"] == [{"state": "running", "count": 1}]
    assert result["summary"]["active_jobs"] == 1
    assert h.service.get(OWNER, h.case["id"], end_date="2026-09-01")["task_states"] == []


def test_researcher_receives_only_projected_values_and_revocation_is_immediate(harness):
    h = harness
    entry = record(h, title="Sensitive patient filename", payload={"angles": {"LL": 30}, "notes": "Sensitive free text"})
    h.store.invite_member(OWNER, h.case["id"], READER, "researcher", None)
    result = h.service.get(READER, h.case["id"])
    text = json.dumps(result)
    assert "Sensitive" not in text and OWNER not in text and entry["id"] not in text
    assert result["permissions"] == {"can_manage_members": False, "read_only": True}
    assert "entry_id" not in result["series"][0]["points"][0]
    h.store.revoke_member(OWNER, h.case["id"], READER)
    with pytest.raises(SpineAgentPermissionError):
        h.service.get(READER, h.case["id"])


def test_revocation_during_provider_read_never_returns_data(harness):
    h = harness
    h.store.invite_member(OWNER, h.case["id"], READER, "researcher", None)
    def revoke_during_read(owner, case_id):
        h.store.revoke_member(OWNER, case_id, READER)
        return []
    h.service.gait_jobs = revoke_during_read
    with pytest.raises(SpineAgentPermissionError):
        h.service.get(READER, h.case["id"])


def test_http_etag_revalidation_checks_authorization_and_data(harness):
    h = harness
    url = f'/api/cases/{h.case["id"]}/insights'
    first = h.client.get(url)
    assert first.status_code == 200
    assert first.headers["cache-control"] == "private, no-cache"
    assert h.client.get(url, headers={"if-none-match": first.headers["etag"]}).status_code == 304
    assert h.client.get(url, headers={"if-none-match": first.headers["etag"], "x-user": OTHER}).status_code == 403
    record(h)
    updated = h.client.get(url, headers={"if-none-match": first.headers["etag"]})
    assert updated.status_code == 200 and updated.headers["etag"] != first.headers["etag"]
    assert h.client.get(url + "?start_date=invalid").status_code == 400


def test_research_workspace_does_not_call_full_workspace_provider(harness):
    h = harness
    h.store.invite_member(OWNER, h.case["id"], READER, "researcher", None)
    record(h)
    # Execute the actual assembly function without importing model-loading main.
    module = ast.parse((Path(__file__).resolve().parents[1] / "main.py").read_text(encoding="utf-8-sig"))
    function = next(node for node in module.body if isinstance(node, ast.FunctionDef) and node.name == "spine_case_workspace_payload")
    namespace = {"UserProfile": SimpleNamespace, "spine_agent_store": h.store, "case_insights": h.service}
    exec(compile(ast.Module(body=[function], type_ignores=[]), "main.py", "exec"), namespace)
    h.store.workspace = lambda *args: pytest.fail("Researcher must not read full workspace")
    result = namespace["spine_case_workspace_payload"](SimpleNamespace(user_id=READER), h.case["id"])
    assert result["messages"] == result["legacy_timeline"] == result["gait_jobs"] == []
    assert "owner_user_id" not in result["case"] and result["insights"]["summary"]["total_records"] == 1


def test_public_case_selector_projects_research_role_without_affecting_owner(harness):
    h = harness
    h.store.invite_member(OWNER, h.case["id"], READER, "researcher", None)
    module = ast.parse((Path(__file__).resolve().parents[1] / "main.py").read_text(encoding="utf-8-sig"))
    function = next(node for node in module.body if isinstance(node, ast.FunctionDef) and node.name == "list_spine_cases")
    function.decorator_list = []
    namespace = {"Request": object, "spine_agent_store": h.store, "project_case": project_case,
                 "current_spine_agent_user": lambda request: SimpleNamespace(user_id=request)}
    exec(compile(ast.Module(body=[function], type_ignores=[]), "main.py", "exec"), namespace)
    reader_case = namespace["list_spine_cases"](READER)["cases"][0]
    assert reader_case["title"] == "授权研究病例" and "owner_user_id" not in reader_case
    owner_case = namespace["list_spine_cases"](OWNER)["cases"][0]
    assert owner_case["title"] == h.case["title"] and owner_case["owner_user_id"] == OWNER
