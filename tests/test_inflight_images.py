"""Reproductions for concurrent model state, independent of model binaries."""
from concurrent.futures import ThreadPoolExecutor
from threading import Event
from types import SimpleNamespace

from mindspine.sessions import CaseRegistry, ModelProxy

USER = "a" * 32


def test_evicted_inflight_reference_never_falls_back_to_template():
    template = SimpleNamespace(current_mode="template")
    registry = CaseRegistry(template, ttl_seconds=60, max_cases_per_session=1)
    model = ModelProxy(registry)
    with registry.activate_session(USER):
        first = registry.create_case("a")
        model.current_mode="xray"
        with registry.activate_session(USER):
            second = registry.create_case("b")
            model.current_mode="rgb"
        model.current_mode="finished"
        assert registry.current_model() is first
        assert first.current_mode=="finished"
        assert second.current_mode=="rgb"
        assert template.current_mode=="template"


def test_cleanup_skips_sessions_in_use_but_reclaims_idle_ones():
    registry = CaseRegistry(SimpleNamespace(), ttl_seconds=1, max_cases_per_session=2)
    with registry.activate_session(USER):
        registry.create_case("first")
        registry._sessions[USER].last_accessed_at=0
        assert registry.expired_session_ids()==[]
    registry._sessions[USER].last_accessed_at=0
    assert registry.expired_session_ids()==[USER]


def test_same_image_serialized_and_different_images_remain_independent():
    registry=CaseRegistry(SimpleNamespace(), ttl_seconds=60, max_cases_per_session=2)
    pending=Event()
    def run(which):
        with registry.activate_session(USER):
            if which=="x":pending.set()
            with registry.locked_case(which) as model:
                model.current_mode=which
                return which
    with registry.activate_session(USER), ThreadPoolExecutor(max_workers=2) as pool:
        registry.create_case("x")
        registry.create_case("y")
        with registry.locked_case("x"):
            blocked=pool.submit(run,"x")
            assert pending.wait(timeout=5)
            assert pool.submit(run,"y").result(timeout=5)=="y"
            assert not blocked.done()
        assert blocked.result(timeout=5)=="x"


def test_nested_scopes_restore_model_and_session_even_on_errors():
    registry=CaseRegistry(SimpleNamespace(), ttl_seconds=60, max_cases_per_session=3)
    with registry.activate_session(USER):
        a=registry.create_case("first")
        try:
            with registry.activate_case("other",remember=False,create=True):
                assert registry.current_model() is not a
                raise RuntimeError("test")
        except RuntimeError:
            pass
        assert registry.current_case()=="first" and registry.current_model() is a
        assert registry._sessions[USER].active_requests==1
    assert registry._sessions[USER].active_requests==0
