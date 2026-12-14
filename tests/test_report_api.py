import uuid
from pathlib import Path
from types import SimpleNamespace

from fastapi import FastAPI, Request
from fastapi.testclient import TestClient

from mindspine.report_api import create_router
from mindspine.spine_agent import SpineAgentStore


def setup_api(tmp_path, monkeypatch):
    from mindspine import agent_reports
    store = SpineAgentStore(tmp_path / 'cases.db')
    case = store.create_case('owner', '测试病例')
    app = FastAPI()
    counts = []
    monkeypatch.setattr(agent_reports, 'build_agent_report', lambda w, p, o, f: counts.append(f) or (b'%PDF-test' if f == 'pdf' else b'PK-docx'))
    def user(request: Request):
        return SimpleNamespace(user_id=request.headers.get('x-test-user', 'owner'))
    app.include_router(create_router(root=tmp_path / 'reports', store=store, current_user=user,
        workspace_provider=lambda user, case_id: store.workspace(user.user_id, case_id),
        profile_provider=lambda case: {'display_name': '测试用户'}))
    return TestClient(app), store, case['id'], counts


def test_confirm_snapshot_download_idempotency_and_scope(tmp_path, monkeypatch):
    client, store, case_id, counts = setup_api(tmp_path, monkeypatch)
    url = f'/api/cases/{case_id}/reports'
    payload = {'options': {'format': 'both'}, 'confirmation': False, 'request_id': str(uuid.uuid4())}
    assert client.post(url, json=payload).status_code == 400
    payload['confirmation'] = True
    result = client.post(url, json=payload)
    assert result.status_code == 200, result.text
    report = result.json()['report']
    assert len(report['files']) == 2
    for file in report['files']:
        download = client.get(file['url'])
        assert download.status_code == 200
        assert download.headers['cache-control'] == 'private, no-store'
        assert 'attachment' in download.headers['content-disposition']
        assert client.get(file['url'], headers={'x-test-user': 'stranger'}).status_code == 403
    assert client.post(url, json=payload).json()['report'] == report
    assert counts == ['pdf', 'docx']
    assert len(store.workspace('owner', case_id)['messages']) == 1
    payload['options']['title'] = '不允许覆盖'
    assert client.post(url, json=payload).status_code == 400


def test_read_only_collaborator_cannot_export_or_download(tmp_path, monkeypatch):
    client, store, case_id, _ = setup_api(tmp_path, monkeypatch)
    reader_id = uuid.uuid4().hex
    store.invite_member('owner', case_id, reader_id, 'researcher', None)
    url = f'/api/cases/{case_id}/reports'
    data = {'options': {'format': 'pdf'}, 'confirmation': True, 'request_id': str(uuid.uuid4())}
    result = client.post(url, json=data).json()['report']
    assert client.post(url, json=data, headers={'x-test-user': reader_id}).status_code == 403
    assert client.get(result['files'][0]['url'], headers={'x-test-user': reader_id}).status_code == 403


def test_bad_id_and_failed_second_format_not_published(tmp_path, monkeypatch):
    from mindspine import agent_reports
    client, store, case_id, _ = setup_api(tmp_path, monkeypatch)
    url = f'/api/cases/{case_id}/reports'
    data = {'options': {'format': 'both'}, 'confirmation': True, 'request_id': '../escape'}
    assert client.post(url, json=data).status_code == 400
    data['request_id'] = str(uuid.uuid4())
    def build(w, p, o, fmt):
        if fmt == 'docx':
            raise ImportError('missing dependency')
        return b'%PDF-test'
    monkeypatch.setattr(agent_reports, 'build_agent_report', build)
    assert client.post(url, json=data).status_code == 503
    assert not list((tmp_path / 'reports').rglob('manifest.json'))
    assert not store.workspace('owner', case_id)['messages']


def test_interrupted_publication_is_invisible_and_recoverable(tmp_path,monkeypatch):
    client,store,cid,counts=setup_api(tmp_path,monkeypatch)
    target=f"/api/cases/{cid}/reports"
    rid=str(uuid.uuid4())
    body={"options":{"format":"both"},"confirmation":True,"request_id":rid}
    original=Path.replace
    def fail_when_publishing(path,destination):
        if path.name=="manifest.json":
            raise OSError("simulated full disk")
        return original(path,destination)
    with monkeypatch.context() as patch:
        patch.setattr(Path,"replace",fail_when_publishing)
        assert client.post(target,json=body).status_code==503
    assert client.get(f"{target}/{rid}/report.pdf").status_code==404
    assert not store.workspace("owner",cid)["messages"]
    assert client.post(target,json=body).status_code==200
    assert len(store.workspace("owner",cid)["messages"])==1
    assert not list((tmp_path/"reports").rglob(".draft-*"))


def test_announcement_after_disk_commit_can_be_replayed(tmp_path,monkeypatch):
    import sqlite3
    client,store,cid,counts=setup_api(tmp_path,monkeypatch)
    target=f"/api/cases/{cid}/reports"
    data={"options":{"format":"both"},"confirmation":True,"request_id":str(uuid.uuid4())}
    def fail(*_args):
        raise sqlite3.OperationalError("simulated db busy")
    with monkeypatch.context() as patch:
        patch.setattr(store,"announce_report_once",fail)
        assert client.post(target,json=data).status_code==503
    assert not store.workspace("owner",cid)["messages"]
    for _ in range(2):
        assert client.post(target,json=data).status_code==200
    assert counts==["pdf","docx"]
    assert len(store.workspace("owner",cid)["messages"])==1


def test_only_listed_and_intact_files_can_be_downloaded(tmp_path,monkeypatch):
    client,store,cid,counts=setup_api(tmp_path,monkeypatch)
    target=f"/api/cases/{cid}/reports"
    rid=str(uuid.uuid4())
    data={"options":{"format":"pdf"},"confirmation":True,"request_id":rid}
    response=client.post(target,json=data)
    assert response.status_code==200
    folder=tmp_path/"reports"/cid/rid
    (folder/"report.docx").write_bytes(b"previous attempt")
    assert client.get(f"{target}/{rid}/report.docx").status_code==404
    (folder/"report.pdf").write_bytes(b"incomplete")
    assert client.get(f"{target}/{rid}/report.pdf").status_code==503
    assert client.post(target,json=data).status_code==503
    assert counts==["pdf"]


def test_legacy_manifest_remains_downloadable_without_duplicate_notification(tmp_path,monkeypatch):
    import json
    client,store,cid,counts=setup_api(tmp_path,monkeypatch)
    target=f"/api/cases/{cid}/reports"
    rid=str(uuid.uuid4())
    data={"options":{"format":"pdf"},"confirmation":True,"request_id":rid}
    old=client.post(target,json=data).json()["report"]
    manifest=tmp_path/"reports"/cid/rid/"manifest.json"
    manifest.write_text(json.dumps(old),encoding="utf8")
    assert client.get(f"{target}/{rid}/report.pdf").status_code==200
    assert client.post(target,json=data).json()["report"]==old
    assert len(store.workspace("owner",cid)["messages"])==1


def test_duplicate_concurrent_report_requests_publish_once(tmp_path,monkeypatch):
    from concurrent.futures import ThreadPoolExecutor
    from threading import Barrier
    client,store,cid,counts=setup_api(tmp_path,monkeypatch)
    target=f"/api/cases/{cid}/reports"
    data={"options":{"format":"docx"},"confirmation":True,"request_id":str(uuid.uuid4())}
    barrier=Barrier(5)
    def execute(_):
        barrier.wait(timeout=5)
        return client.post(target,json=data)
    with ThreadPoolExecutor(max_workers=5) as pool:
        replies=list(pool.map(execute,range(5)))
    assert all(response.status_code==200 for response in replies)
    assert len({response.content for response in replies})==1
    assert counts==["docx"]
    assert len(store.workspace("owner",cid)["messages"])==1


def test_different_docx_ids_do_not_block_each_other(tmp_path,monkeypatch):
    from concurrent.futures import ThreadPoolExecutor
    from threading import Barrier
    from mindspine import agent_reports
    client,store,cid,_=setup_api(tmp_path,monkeypatch)
    target=f"/api/cases/{cid}/reports"
    barrier=Barrier(2)
    def build(*_args):
        barrier.wait(timeout=5)
        return b"PK-docx"
    monkeypatch.setattr(agent_reports,"build_agent_report",build)
    def create(index):
        body={"options":{"format":"docx"},"confirmation":True,"request_id":str(uuid.UUID(int=index))}
        return client.post(target,json=body).status_code
    with ThreadPoolExecutor(max_workers=2) as pool:
        assert list(pool.map(create,[1,2]))==[200,200]
    assert len(store.workspace("owner",cid)["messages"])==2


def test_temporary_report_does_not_need_a_longer_path_than_final(tmp_path, monkeypatch):
    client, store, cid, _ = setup_api(tmp_path, monkeypatch)
    rid = str(uuid.uuid4())
    target = tmp_path / "reports" / cid / rid
    orig = Path.write_text
    observed = []

    def record_manifest(path, *args, **kwargs):
        if path.name == "manifest.json":
            observed.append(path)
        return orig(path, *args, **kwargs)

    monkeypatch.setattr(Path, "write_text", record_manifest)
    response = client.post(
        f"/api/cases/{cid}/reports",
        json={"request_id": rid, "confirmation": True, "options": {"format": "both"}},
    )
    assert response.status_code == 200
    assert len(observed) == 1
    staged = observed[0]
    assert staged.parent.parent == target.parent
    assert staged.parent.name.startswith(".draft-")
    assert len(str(staged)) <= len(str(target / "manifest.json"))
    assert not staged.parent.exists()
    assert all(client.get(card["url"]).status_code == 200 for card in response.json()["report"]["files"])
