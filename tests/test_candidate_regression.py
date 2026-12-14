"""Contract tests for the isolated review candidate. Everything uses synthetic stores."""
from concurrent.futures import ThreadPoolExecutor
from threading import Barrier
from pathlib import Path
import hashlib
import json
import sqlite3

import pytest

from mindspine.insights import CaseInsights, ValidatorIndex
from mindspine.measurement_policy import legacy_trends, measurements
from mindspine.personal_cases import PersonalCaseStore
from mindspine.spine_agent import SpineAgentPermissionError, SpineAgentStore, SpineAgentValidationError

OWNER, DOCTOR, RESEARCHER = ("a" * 32, "b" * 32, "c" * 32)
META = {"protocol_version": "v1", "model_version": "m1", "capture_condition": "standing"}


@pytest.fixture
def stores(tmp_path: Path):
    cases = SpineAgentStore(tmp_path / "cases.sqlite")
    records = PersonalCaseStore(tmp_path / "ledger.sqlite")
    case_id = cases.ensure_default_case(OWNER)["id"]
    return cases, records, case_id


def exam(case_id, asset="abc", value=18, **fields):
    return {"case_id": case_id, "kind": "dr", "recorded_at": "2026-03-02", "status": "completed",
            "payload": {**META, "angles": {"LL": value}, "image_id": asset, **fields}}


def test_parallel_default_is_single_and_new_explicit_cases_are_allowed(tmp_path):
    db = SpineAgentStore(tmp_path / "concurrent.sqlite")
    barrier = Barrier(12)

    def get_one(_):
        barrier.wait(timeout=10)
        return db.ensure_default_case(OWNER)["id"]

    with ThreadPoolExecutor(max_workers=12) as pool:
        results = set(pool.map(get_one, range(12)))
    assert len(results) == 1
    with db._connect() as sql:
        for name in ("spine_cases", "case_consents", "case_memberships"):
            assert sql.execute("SELECT COUNT(*) FROM " + name).fetchone()[0] == 1
    second = db.create_case(OWNER, "another")["id"]
    assert second not in results
    assert db.ensure_default_case(OWNER)["id"] == second


def test_upgrade_keeps_legacy_rows_and_old_index(tmp_path):
    path = tmp_path / "existing.sqlite"
    with sqlite3.connect(path) as sql:
        sql.executescript("""
          CREATE TABLE personal_case_entries(
            id TEXT PRIMARY KEY, user_id TEXT, kind TEXT, status TEXT, recorded_at TEXT, title TEXT,
            summary TEXT, source_filename TEXT, payload_json TEXT, created_at INTEGER, case_id TEXT);
          CREATE INDEX idx_old_user_case ON personal_case_entries(user_id,case_id);
        """)
        sql.execute("INSERT INTO personal_case_entries VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                    ("old",OWNER,"dr","completed","2025-09-19","old","","",'{"image_id":"abc"}',1,"case-1"))
    for _ in range(2):
        records = PersonalCaseStore(path)
        assert records.get_entry(OWNER, "old")["payload"] == {"image_id": "abc"}
    with records._connect() as sql:
        names = {row[1] for row in sql.execute("PRAGMA index_list(personal_case_entries)")}
        assert {"idx_old_user_case", "idx_personal_case_order"} <= names
        assert sql.execute("SELECT recorded_by FROM personal_case_entries").fetchone()[0] is None
    assert records.create_entry(OWNER, exam("case-1"))["id"] == "old"
    assert records.create_entry(OWNER, exam("case-1"), recorded_by=DOCTOR)["id"] != "old"


def test_shared_ledger_deduplicates_per_author_and_separates_owner(stores):
    cases, records, cid = stores
    cases.invite_member(OWNER,cid,DOCTOR,"clinician",None)
    own = records.create_entry(OWNER, exam(cid))["id"]
    with cases.ledger_write(DOCTOR, cid) as owner:
        assert owner == OWNER
        other = records.create_entry(owner, exam(cid,value=29), recorded_by=DOCTOR)["id"]
    with cases.ledger_write(DOCTOR, cid) as owner:
        retry = records.create_entry(owner, exam(cid,value=31), recorded_by=DOCTOR)["id"]
    assert other == retry != own
    assert not records.list_entries(DOCTOR)
    assert {row["payload"]["angles"]["LL"] for row in records.list_entries(OWNER)} == {18,31}
    with records._connect() as sql:
        assert sql.execute("SELECT recorded_by FROM personal_case_entries WHERE id=?", (other,)).fetchone()[0] == DOCTOR
    assert CaseInsights(cases,records).get(DOCTOR,cid)["summary"]["total_records"] == 2
    cases.update_member(OWNER,cid,DOCTOR,"researcher")
    with pytest.raises(SpineAgentPermissionError), cases.ledger_write(DOCTOR,cid):
        pytest.fail("read-only role was allowed to write")
    cases.revoke_member(OWNER,cid,DOCTOR)
    with pytest.raises(SpineAgentPermissionError), cases.ledger_write(DOCTOR,cid):
        pytest.fail("revoked role was allowed to write")


def test_profiles_read_without_loading_record_history(stores,monkeypatch):
    _,records,_ = stores
    records.update_profile(OWNER,{"display_name":"sample"})
    def fail(*_args, **_kwargs):
        pytest.fail("profile read loaded the history")
    monkeypatch.setattr(records,"list_entries",fail)
    assert records.profile_snapshot(OWNER)["display_name"] == "sample"


@pytest.mark.parametrize("change", [
    {"detected": False}, {"quality":{"passed":False}}, {"research_demo":True},
    {"generated_image":True}, {"angles":{"LL":True}}, {"angles":{"LL":"NaN"}},
    {"angles":{"LL":float("inf")}}, {"angles":{"LL":-999}}, {"angles":[]},
    {"angles":{"LCI":14.7}}, {"metric_units":{"LL":[]}}, {"unit":"mm"},
])
def test_exclusions_are_shared_by_both_read_models(change):
    entry = dict(exam("id", **change), id="pt")
    assert not list(measurements(entry))
    assert not legacy_trends([entry])


def test_type_quality_and_calibration_are_distinct():
    assert not list(measurements({**exam("x"),"kind":"rgb"}))
    assert not list(measurements({**exam("x"),"status":"no_measurement"}))
    assert not list(measurements({**exam("x"),"payload":[1,2]}))
    assert list(measurements(exam("x",angles={"LCI":5.2},calibration={"calibrated":True}))) == [
        ("LCI","LCI",5.2,"mm")]
    video = {"kind":"video","status":"completed","payload":{"positive_probability":0.42}}
    assert not list(measurements(video))
    video["payload"]["quality"] = {"passed":True}
    assert list(measurements(video))[0][2] == 0.42


def test_legacy_does_not_connect_different_models_or_accounts(stores):
    cases, records, cid = stores
    first = records.create_entry(OWNER,exam(cid))
    next_one = records.create_entry(OWNER,exam(cid,"next",19))
    assert all(p["comparable"] for p in legacy_trends([first,next_one])["dr_ll"])
    for k,v in [("protocol_version","v2"),("capture_condition","sitting"),("model_version","m2"),
                ("unit","deg"),("model_version",None)]:
        alternate = {**next_one,"payload":{**next_one["payload"],k:v}}
        assert not any(p["comparable"] for p in legacy_trends([first,alternate])["dr_ll"])
    assert not any(p["comparable"] for p in legacy_trends([first,{**next_one,"case_id":"different"}])["dr_ll"])
    records.create_entry(OWNER,exam(cid,"changed",22,model_version="m2"))
    records.create_entry(OWNER,exam(cid,"radians",0.2,unit="rad"))
    data = CaseInsights(cases,records).get(OWNER,cid)
    assert sorted(len(row["points"]) for row in data["series"]) == [1,1,2]
    assert all(p["value"] != 0.2 for p in records.get_case(OWNER)["trends"]["dr_ll"])


def test_etag_validates_full_payload_including_same_second_edits_and_deletes(stores,monkeypatch):
    cases,records,cid=stores
    service=CaseInsights(cases, records)
    key=records.create_entry(OWNER, exam(cid))["id"]
    first=service.read(OWNER,cid,http_tags=set())
    assert first.etag=='"'+hashlib.sha256(first.body).hexdigest()+'"'
    assert json.loads(first.body)["insights"] == first.payload
    with monkeypatch.context() as patch:
        def no_decode(*_args):
            pytest.fail("unchanged request decoded the history")
        patch.setattr(service,"_entries",no_decode)
        hit=service.read(OWNER,cid,http_tags={first.etag})
        assert hit.body is None and hit.payload is None and hit.etag == first.etag
    created = records.get_entry(OWNER, key)["created_at"]
    assert records.create_entry(OWNER,exam(cid,value=32))["id"] == key
    assert records.get_entry(OWNER,key)["created_at"] == created
    changed=service.read(OWNER,cid,http_tags={first.etag})
    assert changed.etag != first.etag
    assert changed.payload["series"][0]["points"][0]["value"] == 32
    assert records.delete_entry(OWNER,key)
    gone=service.read(OWNER,cid,http_tags={changed.etag})
    assert gone.payload["summary"]["total_records"] == 0


def test_304_considers_latest_permissions_and_limits_exposed_fields(stores):
    cases,records,cid=stores
    cases.invite_member(OWNER,cid,DOCTOR,"clinician",None)
    key=records.create_entry(OWNER,exam(cid))["id"]
    service=CaseInsights(cases,records)
    full=service.read(DOCTOR,cid,http_tags=set())
    assert key in full.body.decode()
    cases.update_member(OWNER,cid,DOCTOR,"researcher")
    summary=service.read(DOCTOR,cid,http_tags={full.etag})
    assert summary.payload["permissions"]["read_only"]
    assert key not in summary.body.decode() and OWNER not in summary.body.decode()
    cases.revoke_member(OWNER,cid,DOCTOR)
    with pytest.raises(SpineAgentPermissionError):
        service.read(DOCTOR,cid,http_tags={summary.etag})


def test_revocation_mid_read_aborts_reply(stores):
    cases,records,cid=stores
    cases.invite_member(OWNER,cid,DOCTOR,"clinician",None)
    def revoke(actor,case_id):
        assert actor==OWNER
        cases.revoke_member(OWNER,case_id,DOCTOR)
        return []
    with pytest.raises(SpineAgentPermissionError):
        CaseInsights(cases,records,gait_jobs=revoke).read(DOCTOR,cid,http_tags=set())


def test_review_tasks_jobs_and_range_invalidate_validator(stores):
    cases,records,cid=stores
    jobs=[]
    calls=[]
    def reader(owner,case_id):
        calls.append((owner,case_id))
        return list(jobs)
    service=CaseInsights(cases,records,gait_jobs=reader,tool_runs=reader)
    start=service.read(OWNER,cid,http_tags=set())
    jobs.append({"id":"tmp","case_id":cid,"created_at":1740092800,"status":"running"})
    active=service.read(OWNER,cid,http_tags={start.etag})
    assert active.payload["summary"]["active_jobs"] == 2
    task=cases.create_review_task(OWNER,cid,"review","sample")
    new=service.read(OWNER,cid,http_tags={active.etag})
    assert new.payload["summary"]["open_reviews"] == 1
    assert cases.resolve_review_task(OWNER,cid,task["id"])
    end=service.read(OWNER,cid,http_tags={new.etag})
    assert end.etag==active.etag
    scoped=service.read(OWNER,cid,start_date="2026-01-01",http_tags={end.etag})
    assert scoped.payload["summary"]["active_jobs"] == 0
    assert len(calls)==10
    only=service.read(OWNER,cid)
    assert len(calls)==12 and len(only.gait_jobs)==len(only.tool_runs)==1
    cases.invite_member(OWNER,cid,RESEARCHER,"researcher",None)
    redacted=service.read(RESEARCHER,cid)
    assert redacted.gait_jobs == redacted.tool_runs == []


def test_validator_memory_is_bounded_and_evicts_least_recent():
    index=ValidatorIndex(2)
    index.store(b"a","one")
    index.store(b"b","two")
    assert index.matching(b"a",{"one"}) == "one"
    index.store(b"c","three")
    assert index.matching(b"b",{"two"}) is None
    assert index.matching(b"a",{"one"})=="one"
    assert index.matching(b"c",{"three"})=="three"


def test_expired_confirmation_persists_cancellation_without_creating_work(stores, monkeypatch):
    cases, _, cid = stores
    draft = cases.propose_action(OWNER, cid, "request_clinical_review", "fixture")
    monkeypatch.setattr(cases, "_now", lambda: draft["confirmation_expires_at"] + 1)
    with pytest.raises(SpineAgentValidationError, match="过期"):
        cases.confirm_action(OWNER, cid, draft["id"], draft["confirmation_token"])
    assert cases.list_actions(OWNER, cid)[0]["state"] == "cancelled"
    with pytest.raises(SpineAgentValidationError, match="取消"):
        cases.confirm_action(OWNER, cid, draft["id"], draft["confirmation_token"])
    with pytest.raises(SpineAgentPermissionError):
        cases.refresh_confirmation(OWNER, cid, draft["id"])
    with cases._connect() as db:
        assert db.execute("SELECT COUNT(*) FROM review_tasks").fetchone()[0] == 0


def test_refreshed_action_remains_idempotent_with_concurrent_submissions(stores):
    cases, _, cid = stores
    action = cases.propose_action(OWNER, cid, "request_clinical_review", "fixture")
    current = cases.refresh_confirmation(OWNER, cid, action["id"])
    with pytest.raises(SpineAgentPermissionError):
        cases.confirm_action(OWNER, cid, action["id"], action["confirmation_token"])
    barrier = Barrier(6)

    def confirm_once(_):
        barrier.wait(timeout=10)
        return cases.confirm_action(OWNER, cid, action["id"], current["confirmation_token"])

    with ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(confirm_once, range(6)))
    assert {r["state"] for r in results} == {"completed"}
    assert len({r["result"]["review_task"]["id"] for r in results}) == 1
    with cases._connect() as db:
        assert db.execute("SELECT COUNT(*) FROM review_tasks").fetchone()[0] == 1


def test_asset_lookup_filters_collisions_and_preserves_malformed_legacy_json(tmp_path):
    path = tmp_path / "existing-assets.sqlite"
    with sqlite3.connect(path) as db:
        db.execute("""CREATE TABLE personal_case_entries(
          id TEXT PRIMARY KEY, user_id TEXT, kind TEXT, status TEXT, recorded_at TEXT, title TEXT,
          summary TEXT, source_filename TEXT, payload_json TEXT, created_at INTEGER, case_id TEXT)""")
        db.execute("INSERT INTO personal_case_entries VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                   ("legacy", OWNER, "dr", "completed", "2026-10-01", "old", "", "", "{", 1, "case-one"))
    ledger = PersonalCaseStore(path)
    def put(owner, cid, kind, author):
        item = {**exam(cid), "kind": kind}
        return ledger.create_entry(owner, item, recorded_by=author)["id"]
    ids = [
        put(OWNER, "case-one", "dr", OWNER),
        put(OWNER, "case-one", "rgb", OWNER),
        put(OWNER, "case-two", "dr", OWNER),
        put(OWNER, "case-one", "dr", DOCTOR),
        put(DOCTOR, "case-one", "dr", OWNER),
    ]
    assert len(set(ids)) == 5
    assert put(OWNER, "case-one", "dr", OWNER) == ids[0]
    with ledger._connect() as db:
        assert db.execute("SELECT payload_json FROM personal_case_entries WHERE id='legacy'").fetchone()[0] == "{"
        assert db.execute("PRAGMA integrity_check").fetchone()[0] == "ok"
