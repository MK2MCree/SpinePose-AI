"""The direct workflow must distinguish absent evidence from a measured distance."""
import math
from types import SimpleNamespace

import pytest

from mindspine import direct_scale as gate


def calibrated(scale):
    return {"calibrated": True, "source": "DICOM PixelSpacing", "pixels_per_mm": scale,
            "reason": "fixture", "resample_size": None}


def synthetic(monkeypatch, scale=2.0, **options):
    metadata = {**calibrated(scale), **options}
    monkeypatch.setattr(gate, "calibration_for_image", lambda *args: metadata)


def test_uses_source_value_after_form_rounding(monkeypatch):
    synthetic(monkeypatch, 1.0 / 0.7)
    value = gate.direct_scale("sample.dcm", (200, 90), (200, 90), 1.4286)
    assert value["pixels_per_mm"] == 1.0 / 0.7
    assert value["calibrated"]


@pytest.mark.parametrize("value", [1.5, 1.9999, None, False, "2", math.nan, math.inf])
def test_form_value_alone_cannot_establish_scale(monkeypatch, value):
    synthetic(monkeypatch)
    result = gate.direct_scale("sample.dcm", (100, 80), (100, 80), value)
    assert not result["calibrated"] and result["pixels_per_mm"] is None


@pytest.mark.parametrize("source,shape,derived", [
    ("sample.jpg", (200, 90), False), ("sample.dcm", (200, 90), True),
    ("sample.dcm", None, False), ("sample.dcm", (100, 90), False),
    ("sample.dcm", (200, 90, 3), False), (None, (200, 90), False),
])
def test_unsupported_sources_do_not_read_metadata(monkeypatch, source, shape, derived):
    monkeypatch.setattr(gate, "calibration_for_image", lambda *args: pytest.fail("unexpected file read"))
    result = gate.direct_scale(source, shape, (200, 90), 2., derived=derived)
    assert result["calibrated"] is False and result["pixels_per_mm"] is None


def test_unequal_spacing_cannot_be_consumed_directly(monkeypatch):
    synthetic(monkeypatch, resample_size=[180, 200])
    assert not gate.direct_scale("sample.dcm", (200, 90), (200, 90), 2.)["calibrated"]


def test_invalid_and_missing_file(tmp_path):
    path = tmp_path / "invalid.dcm"
    assert not gate.direct_scale(str(path), (20, 90), (20, 90), 2.)["calibrated"]
    path.write_bytes(b"invalid")
    assert not gate.direct_scale(str(path), (20, 90), (20, 90), 2.)["calibrated"]


def test_adapter_and_failed_detection_revoke_verified_spacing():
    initial = calibrated(2.)
    for detected, pipeline in ((True, "alternate"), (False, "标准X光直测")):
        out = gate.finalize_scale(initial, {"detected": detected, "pipeline_label": pipeline})
        assert not out["calibrated"] and out["pixels_per_mm"] is None
    assert gate.finalize_scale(initial, {"detected": True, "pipeline_label": "标准X光直测"}) is initial


def test_report_no_segments_never_means_negative():
    from model import SpineModel
    panel = SimpleNamespace(current_angles={"LL": 30}, current_slip_list=[], current_calibration=gate.unavailable("未核对"))
    result = SpineModel._build_report_context(panel)
    for key in ("headline", "doctor_impression", "patient_slip_summary", "summary_text"):
        assert "未见明显" not in result[key]
    assert "未测量" in result["headline"]
    assert "未核对" in result["doctor_impression"]
    assert not result["abnormal_slips"] and not result["stable_slips"]
    assert next(row["value"] for row in result["metric_items"] if row["name"] == "LCI") == "--"
