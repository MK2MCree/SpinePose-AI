"""Experimental provenance gate for the direct image workspace, not a manual calibration workflow."""
from __future__ import annotations

import math
from pathlib import Path

from pydicom.errors import InvalidDicomError

from mindspine.agent_tools import AgentToolError
from mindspine.agent_tools_imaging import calibration_for_image


def unavailable(reason: str) -> dict:
    return {"calibrated": False, "source": "unavailable", "pixels_per_mm": None, "reason": reason}


def direct_scale(path: str | None, raw_shape, image_shape, requested_scale, *, derived: bool = False) -> dict:
    # A form default is never proof of scale. The direct route does not perform anisotropic resampling.
    if derived:
        return unavailable("生成图未提供可核对的物理尺度")
    if not path or Path(path).suffix.lower() != ".dcm" or not raw_shape:
        return unavailable("未读取到可验证的 DICOM 像素间距")
    if len(raw_shape) != 2 or tuple(raw_shape) != tuple(image_shape):
        return unavailable("当前像素尺寸与原始单帧不一致")
    try:
        calibration = calibration_for_image(Path(path), tuple(image_shape))
    except (AgentToolError, InvalidDicomError, OSError, TypeError, ValueError, EOFError, OverflowError):
        return unavailable("无法核对源文件的像素间距")
    if not calibration.get("calibrated"):
        return unavailable("未读取到有效的 DICOM 像素间距")
    if calibration.get("resample_size") is not None:
        return unavailable("该影像的行列像素间距不同，当前路径未校正")
    expected = calibration.get("pixels_per_mm")
    if not isinstance(expected, (int, float)) or not math.isfinite(expected) or not .1 <= expected <= 10:
        return unavailable("自动换算值超出工作台支持的范围")
    # The UI displays four decimal places. Always use the unrounded server value.
    if (not isinstance(requested_scale, (int, float)) or isinstance(requested_scale, bool)
            or not math.isclose(expected, requested_scale, rel_tol=0, abs_tol=0.00005001)):
        return unavailable("工作台当前比例与源文件像素间距不一致")
    return calibration


def finalize_scale(calibration: dict, result: dict) -> dict:
    if not result.get("detected"):
        return unavailable("本次未检出可测量的关键点")
    if result.get("pipeline_label") != "标准X光直测":
        return unavailable("本次使用了改变像素几何的适配器")
    return calibration
