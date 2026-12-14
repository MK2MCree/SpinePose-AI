"""Owner-only member lifecycle, immutable owner, and revoked access over HTTP."""
from concurrent.futures import ThreadPoolExecutor
from types import SimpleNamespace
from unittest.mock import Mock

from fastapi import FastAPI
from fastapi.testclient import TestClient
import pytest

from mindspine.insights import create_router
from mindspine.spine_agent import SpineAgentPermissionError, SpineAgentValidationError
from test_case_insights import harness, OWNER, OTHER, READER


def member_client(h):
    profiles = {ident: SimpleNamespace(user_id=ident, username=name)
                for ident, name in ((OWNER, "owner"), (OTHER, "doctor"), (READER, "researcher"))}
    resolver = Mock(side_effect=lambda ident, name: profiles.get(ident) if ident else
                    next((profile for profile in profiles.values() if profile.username == name), None))
    app = FastAPI()
    app.include_router(create_router(h.service, lambda request: request.headers.get("x-user", OWNER),
                                     resolve_member=resolver, member_profile=profiles.get))
    return TestClient(app), resolver


def test_owner_can_invite_change_and_revoke_member(harness):
    h = harness
    member = h.store.invite_member(OWNER, h.case["id"], OTHER, "clinician", None)
    assert "review" in member["scopes"]
    h.store.require_write(OTHER, h.case["id"])
    h.store.update_member(OWNER, h.case["id"], OTHER, "researcher")
    with pytest.raises(SpineAgentPermissionError):
        h.store.require_write(OTHER, h.case["id"])
    assert h.store.get_case(OTHER, h.case["id"])["role"] == "researcher"
    assert h.store.revoke_member(OWNER, h.case["id"], OTHER)
    assert not h.store.revoke_member(OWNER, h.case["id"], OTHER)
    with pytest.raises(SpineAgentPermissionError):
        h.store.get_case(OTHER, h.case["id"])


@pytest.mark.parametrize("role", ["clinician", "patient", "researcher"])
def test_members_cannot_escalate_or_manage_other_members(harness, role):
    h = harness
    h.store.invite_member(OWNER, h.case["id"], OTHER, role, None)
    for action in (lambda: h.store.list_members(OTHER, h.case["id"]),
                   lambda: h.store.invite_member(OTHER, h.case["id"], READER, "clinician", None),
                   lambda: h.store.update_member(OTHER, h.case["id"], OTHER, "clinician"),
                   lambda: h.store.revoke_member(OTHER, h.case["id"], OWNER)):
        with pytest.raises(SpineAgentPermissionError):
            action()


def test_unique_owner_cannot_be_downgraded_removed_or_assigned_expiry(harness):
    h = harness
    attempts = [lambda: h.store.invite_member(OWNER, h.case["id"], OWNER, "patient", None),
                lambda: h.store.update_member(OWNER, h.case["id"], OWNER, "researcher", h.store._now() + 20),
                lambda: h.store.revoke_member(OWNER, h.case["id"], OWNER)]
    for action in attempts:
        with pytest.raises(SpineAgentValidationError):
            action()
    assert h.store.get_case(OWNER, h.case["id"])["role"] == "owner"
    assert h.store.list_members(OWNER, h.case["id"])[0]["immutable"] is True


def test_concurrent_self_downgrade_attempts_leave_owner_intact(harness):
    h = harness
    def attempt(_):
        with pytest.raises(SpineAgentValidationError):
            h.store.invite_member(OWNER, h.case["id"], OWNER, "patient", None)
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(attempt, range(8)))
    assert h.store.get_case(OWNER, h.case["id"])["role"] == "owner"


def test_expired_member_has_no_access_but_owner_can_renew(harness, monkeypatch):
    h = harness
    now = h.store._now()
    h.store.invite_member(OWNER, h.case["id"], OTHER, "patient", now + 5)
    monkeypatch.setattr(h.store, "_now", lambda: now + 6)
    assert next(member for member in h.store.list_members(OWNER, h.case["id"]) if member["user_id"] == OTHER)["active"] is False
    with pytest.raises(SpineAgentPermissionError):
        h.store.get_case(OTHER, h.case["id"])
    h.store.update_member(OWNER, h.case["id"], OTHER, "patient", now + 20)
    h.store.require_write(OTHER, h.case["id"])


def test_update_missing_member_does_not_silently_invite(harness):
    with pytest.raises(SpineAgentValidationError):
        harness.store.update_member(OWNER, harness.case["id"], OTHER, "patient")
    assert len(harness.store.list_members(OWNER, harness.case["id"])) == 1


def test_http_username_invite_and_role_lifecycle(harness):
    h = harness
    client, resolver = member_client(h)
    url = f'/api/cases/{h.case["id"]}/members'
    denied = client.post(url, headers={"x-user": OTHER}, json={"username": "doctor", "role": "clinician"})
    assert denied.status_code == 403 and resolver.call_count == 0
    assert client.post(url, json={"username": "doctor", "role": "clinician"}).status_code == 200
    result = client.get(url)
    assert result.status_code == 200 and result.headers["cache-control"] == "private, no-store"
    assert result.json()["supported_roles"] == ["patient", "clinician", "researcher"]
    assert any(item["username"] == "doctor" for item in result.json()["members"])
    assert client.get(url, headers={"x-user": OTHER}).status_code == 403
    assert client.put(url + "/" + OTHER, json={"role": "researcher"}).status_code == 200
    assert client.delete(url + "/" + OTHER).json()["removed"] is True
    assert client.get(f'/api/cases/{h.case["id"]}/insights', headers={"x-user": OTHER}).status_code == 403


def test_http_rejects_owner_replacement_and_ambiguous_invite(harness):
    h = harness
    client, _ = member_client(h)
    url = f'/api/cases/{h.case["id"]}/members'
    assert client.post(url, json={"user_id": OWNER, "role": "patient"}).status_code == 400
    assert client.put(url + "/" + OWNER, json={"role": "researcher"}).status_code == 400
    assert client.delete(url + "/" + OWNER).status_code == 400
    assert client.post(url, json={"username": "doctor", "user_id": OTHER, "role": "patient"}).status_code == 400
    assert client.post(url, json={"username": "doctor", "role": "owner"}).status_code == 400
    assert h.store.get_case(OWNER, h.case["id"])["role"] == "owner"


def test_role_only_http_update_preserves_expiry_until_owner_explicitly_clears_it(harness):
    h = harness
    client, _ = member_client(h)
    expiry = h.store._now() + 3600
    h.store.invite_member(OWNER, h.case["id"], OTHER, "patient", expiry)
    url = f'/api/cases/{h.case["id"]}/members/{OTHER}'
    changed = client.put(url, json={"role": "researcher"})
    assert changed.status_code == 200 and changed.json()["membership"]["expires_at"] == expiry
    cleared = client.put(url, json={"role": "patient", "expires_at": None})
    assert cleared.status_code == 200 and cleared.json()["membership"]["expires_at"] is None


def test_reinviting_existing_member_cannot_accidentally_remove_expiry(harness):
    h = harness
    client, _ = member_client(h)
    expiry = h.store._now() + 3600
    h.store.invite_member(OWNER, h.case["id"], OTHER, "researcher", expiry)
    response = client.post(f'/api/cases/{h.case["id"]}/members', json={"username": "doctor", "role": "clinician"})
    assert response.status_code == 400
    member = next(item for item in h.store.list_members(OWNER, h.case["id"]) if item["user_id"] == OTHER)
    assert member["role"] == "researcher" and member["expires_at"] == expiry
