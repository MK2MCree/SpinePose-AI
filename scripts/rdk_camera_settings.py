"""Shared, atomic camera preferences for standalone RDK capture/control helpers.

Deploy this file beside both board scripts (normally /root/rdk_camera_settings.py).
Seeding preferences only writes this file; it never accesses a camera.
"""
from __future__ import annotations

import argparse
from contextlib import contextmanager
import json
import os
from pathlib import Path
import re
import tempfile

DEFAULT_SETTINGS = "/root/.config/mindspine-terminal/camera.json"
DEFAULT_CONTROL_LOCK = "/tmp/rdk-focus-control.lock"


def settings_path() -> Path:
    return Path(os.environ.get("MINDSPINE_CAMERA_SETTINGS", DEFAULT_SETTINGS))


def validate_settings(value: object) -> dict | None:
    if not isinstance(value, dict) or set(value) != {"version", "autofocus", "focus"}:
        return None
    if type(value["version"]) is not int or value["version"] != 1:
        return None
    if type(value["autofocus"]) is not bool or type(value["focus"]) is not int:
        return None
    if not 0 <= value["focus"] <= 65535:
        return None
    return dict(value)


def load_settings(path: Path) -> dict | None:
    """Missing, unrecognized or corrupt data never supplies a focus default."""
    try:
        if path.is_symlink():
            return None
        with path.open("rb") as stream:
            payload = stream.read(4097)
        if len(payload) > 4096:
            return None
        return validate_settings(json.loads(payload))
    except (OSError, ValueError, TypeError):
        return None


def save_settings(path: Path, *, autofocus: bool, focus: int) -> None:
    value = validate_settings({"version": 1, "autofocus": autofocus, "focus": focus})
    if value is None:
        raise ValueError("invalid_camera_settings")
    if path.is_symlink():
        raise ValueError("camera_settings_symlink")
    path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", prefix=path.name + ".",
                                         suffix=".tmp", dir=path.parent, delete=False) as stream:
            temporary = Path(stream.name)
            json.dump(value, stream, allow_nan=False)
            stream.write("\n")
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, path)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


@contextmanager
def control_lock():
    """Serialize device changes and preferences with the PC focus panel."""
    import fcntl

    path = os.environ.get("MINDSPINE_CAMERA_CONTROL_LOCK", DEFAULT_CONTROL_LOCK)
    descriptor = os.open(path, os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600)
    try:
        fcntl.flock(descriptor, fcntl.LOCK_EX | fcntl.LOCK_NB)
        yield
    finally:
        os.close(descriptor)


def focus_capabilities(listing: str) -> tuple[str, dict]:
    line = re.search(r"^\s*focus_absolute\s+[^\n]+", listing, re.M)
    if not line:
        raise RuntimeError("focus_control_unavailable")
    bounds = {}
    for field in ("min", "max", "step"):
        match = re.search(r"\b" + field + r"=(-?\d+)", line.group(0))
        if not match:
            raise RuntimeError("focus_range_unavailable")
        bounds[field] = int(match.group(1))
    if bounds["step"] <= 0 or bounds["min"] > bounds["max"]:
        raise RuntimeError("invalid_focus_range")
    for name in ("focus_automatic_continuous", "focus_auto"):
        if re.search(r"^\s*" + name + r"\s+", listing, re.M):
            return name, bounds
    raise RuntimeError("autofocus_control_unavailable")


def read_controls(output: str, names: tuple[str, ...]) -> dict:
    values = {}
    for name in names:
        match = re.search(r"^\s*" + re.escape(name) + r":\s*(-?\d+)\b", output, re.M)
        if not match:
            raise RuntimeError("camera_readback_failed")
        values[name] = int(match.group(1))
    return values


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--settings", type=Path, default=settings_path())
    parser.add_argument("--seed-manual", type=int, required=True,
                        help="Persist a known verified manual setting, without changing the camera")
    args = parser.parse_args()
    with control_lock():
        save_settings(args.settings, autofocus=False, focus=args.seed_manual)
    print(json.dumps({"saved": True, "autofocus": False, "focus": args.seed_manual}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
