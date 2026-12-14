"""Admission and comparison rules shared by both read models. No model inference."""
from __future__ import annotations

import math
import re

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


def measurements(entry):
    payload = entry.get("payload") or {}
    if not isinstance(payload, dict):
        return
    if payload.get("detected") is False:
        return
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


def provenance(entry):
    data = entry.get("payload")
    payload = data if isinstance(data, dict) else {}
    source = "manual" if entry["status"] == "manual" or entry["kind"] in {"clinical", "checkin"} else "model"
    tool = payload.get("tool") if payload.get("tool") in ("keypoints", "roi", "gait", "pseudo_dr") else None
    return (source, _metadata(payload.get("protocol_version")), _metadata(payload.get("model_version")),
            _metadata(payload.get("capture_condition")), tool)


def comparable(source, protocol, model, capture):
    return bool(protocol and capture and (model or source == "manual"))


def legacy_trends(entries):
    """Return valid points, connecting only one fully described acquisition group."""
    labels = {"LL": "dr_ll", "SSA": "dr_ss", "SS": "dr_ss", "HARRISON_A": "dr_lca", "LCA": "dr_lca",
              "LCI": "dr_lci", "cobb_angle": "clinical_cobb", "atr_angle": "clinical_atr",
              "pain_score": "checkin_pain", "positive_probability": "video_positive"}
    result, signatures = {}, {}
    for entry in reversed(entries):
        seen = set()
        source, protocol, model, capture, tool = provenance(entry)
        for metric, _, value, unit in measurements(entry):
            key = labels.get(metric)
            if not key or key in seen or unit == "rad":
                continue
            seen.add(key)
            signature = (entry.get("case_id"), metric, source, unit, protocol, model, capture, tool)
            bucket = signatures.setdefault(key, set())
            bucket.add(signature)
            result.setdefault(key, []).append({
                "date": entry["recorded_at"], "value": value, "entry_id": entry["id"],
                "comparable": bool(entry.get("case_id")) and comparable(source, protocol, model, capture),
            })
    for key, points in result.items():
        if len(signatures[key]) != 1:
            for point in points:
                point["comparable"] = False
    return result
