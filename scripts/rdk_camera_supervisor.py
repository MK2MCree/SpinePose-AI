#!/usr/bin/env python3
"""Supervise one RDK USB capture process; source ROS Humble before running.

This process does not manage YOLO, nginx, or websocket processes. It refuses to
start while another process has the selected camera open. No images are saved.
Run in the foreground first; a service manager may supervise this script later.
"""

from __future__ import annotations

import argparse
import errno
import json
import logging
import os
from pathlib import Path
import signal
import stat
import subprocess
import sys
import tempfile
import time
from dataclasses import dataclass
from typing import Optional

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rdk_camera_settings import control_lock, focus_capabilities, load_settings, read_controls, settings_path


DEFAULT_DEVICE = "/dev/v4l/by-id/usb-SunplusIT_Inc_USB_Camera-video-index0"
LOG = logging.getLogger("rdk_camera_supervisor")


@dataclass
class Heartbeat:
    """Use receipt monotonic time, with equal ROS stamps rejected as duplicates."""

    started_at: float = 0.0
    last_frame_at: Optional[float] = None
    last_stamp: Optional[tuple[int, int]] = None
    frames: int = 0
    total_frames: int = 0

    def begin(self, now: float) -> None:
        self.started_at = now
        self.last_frame_at = None
        self.last_stamp = None
        self.frames = 0

    def receive(self, now: float, stamp: tuple[int, int]) -> bool:
        if stamp == self.last_stamp:
            return False
        self.last_stamp = stamp
        self.last_frame_at = now
        self.frames += 1
        self.total_frames += 1
        return True

    def stalled(self, now: float, timeout: float) -> bool:
        baseline = self.last_frame_at if self.last_frame_at is not None else self.started_at
        return now - baseline >= timeout

    def age(self, now: float) -> Optional[float]:
        return None if self.last_frame_at is None else round(max(0.0, now - self.last_frame_at), 3)


def acquire_lock(path: Path) -> int:
    """Keep the descriptor open; never unlink a live lock pathname."""
    import fcntl

    fd = os.open(path, os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW, 0o600)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        os.ftruncate(fd, 0)
        os.write(fd, f"{os.getpid()}\n".encode("ascii"))
        return fd
    except BaseException:
        os.close(fd)
        raise


def find_device_users(device: Path) -> list[int]:
    """Find open character-device descriptors, not command-line name matches.

    Root is recommended for bring-up so all processes can be inspected. If
    another process cannot be inspected, fail rather than assume exclusive use.
    """
    target = device.stat()
    if not stat.S_ISCHR(target.st_mode):
        raise RuntimeError(f"Camera path is not a character device: {device}")
    users: set[int] = set()
    for proc in Path("/proc").iterdir():
        if not proc.name.isdecimal() or int(proc.name) == os.getpid():
            continue
        try:
            descriptors = list((proc / "fd").iterdir())
        except (FileNotFoundError, ProcessLookupError):
            continue
        except PermissionError as exc:
            raise RuntimeError(f"Cannot inspect PID {proc.name}; run with access to /proc/*/fd") from exc
        for descriptor in descriptors:
            try:
                info = descriptor.stat()
            except OSError as exc:
                if exc.errno in (errno.ENOENT, errno.ESRCH, errno.EBADF):
                    continue
                raise
            if stat.S_ISCHR(info.st_mode) and info.st_rdev == target.st_rdev:
                users.add(int(proc.name))
                break
    return sorted(users)


def stop_owned_group(child: subprocess.Popen, grace: float = 4.0) -> None:
    """Only called for our Popen(start_new_session=True) child.

    Stop the group even if its launch parent has exited: camera descendants can
    outlive ros2 launch. There are no PID/command-wide pkill operations.
    """
    pgid = child.pid
    try:
        os.killpg(pgid, signal.SIGTERM)
    except ProcessLookupError:
        child.wait()
        return
    deadline = time.monotonic() + grace
    while time.monotonic() < deadline:
        child.poll()  # Reap the launch parent, so a zombie does not hold the group.
        try:
            os.killpg(pgid, 0)
        except ProcessLookupError:
            child.wait()
            return
        time.sleep(0.1)
    try:
        os.killpg(pgid, signal.SIGKILL)
    except ProcessLookupError:
        pass
    child.wait(timeout=2)


def write_status(path: Path, payload: dict) -> None:
    """Publish one complete status without leaving a truncated JSON file."""
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", prefix=path.name + ".",
                                         suffix=".tmp", dir=path.parent, delete=False) as stream:
            temporary = Path(stream.name)
            json.dump(payload, stream, ensure_ascii=False)
            stream.write("\n")
        os.replace(temporary, path)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def launch_command(args: argparse.Namespace) -> list[str]:
    return [
        "ros2", "launch", "hobot_usb_cam", "hobot_usb_cam.launch.py",
        f"usb_video_device:={args.device}", f"usb_image_width:={args.width}",
        f"usb_image_height:={args.height}", f"usb_framerate:={args.fps}",
        f"usb_frame_id:={args.frame_id}",
    ]


def v4l(device: Path, option: str) -> str:
    result = subprocess.run(["v4l2-ctl", "-d", str(device), option], capture_output=True,
                            text=True, timeout=4, check=False)
    if result.returncode:
        raise RuntimeError("camera_control_failed")
    return result.stdout


def restore_camera_controls(device: Path, preference_path: Path) -> bool:
    """After opening capture, restore only a validated saved focus selection.

    A missing/corrupt preference leaves both autofocus and focus untouched.
    The shared lock prevents startup restoration from racing a manual change.
    """
    with control_lock():
        v4l(device, "--set-ctrl=brightness=0")
        saved = load_settings(preference_path)
        if saved is not None:
            auto_name, bounds = focus_capabilities(v4l(device, "--list-ctrls-menus"))
            focus = saved["focus"]
            if not bounds["min"] <= focus <= bounds["max"] or (focus - bounds["min"]) % bounds["step"]:
                LOG.warning("Saved focus does not match device range; leaving focus unchanged")
                saved = None
            else:
                v4l(device, "--set-ctrl=" + auto_name + "=" + str(int(saved["autofocus"])))
                if not saved["autofocus"]:
                    v4l(device, "--set-ctrl=focus_absolute=" + str(focus))
                values = read_controls(v4l(device, "--get-ctrl=" + auto_name + ",focus_absolute"),
                                       (auto_name, "focus_absolute"))
                if values[auto_name] != int(saved["autofocus"]):
                    raise RuntimeError("autofocus_readback_mismatch")
                if not saved["autofocus"] and values["focus_absolute"] != focus:
                    raise RuntimeError("focus_readback_mismatch")
        if saved is None:
            LOG.info("No valid camera preference; preserving current autofocus and focus")
        brightness = read_controls(v4l(device, "--get-ctrl=brightness"), ("brightness",))
        return brightness["brightness"] == 0


def run(args: argparse.Namespace) -> int:
    # Delay ROS imports so the lifecycle and heartbeat helpers can be unit-tested
    # on the PC without installing ROS there.
    import rclpy
    from rclpy.qos import qos_profile_sensor_data
    from rclpy.signals import SignalHandlerOptions
    from sensor_msgs.msg import CompressedImage

    lock_fd = acquire_lock(args.lock)
    child = None
    node = None
    should_stop = False
    heartbeat = Heartbeat()
    restarts = 0
    attempts = 0
    retry_delay = 1.0
    next_start = 0.0
    next_status = 0.0
    controls_attempted = False
    controls_applied = False
    state = "starting"

    def request_stop(_signum, _frame):
        nonlocal should_stop
        should_stop = True

    def on_frame(message):
        if child is None or child.poll() is not None:
            return
        if message.header.frame_id != args.frame_id or not message.data:
            return
        stamp = (message.header.stamp.sec, message.header.stamp.nanosec)
        heartbeat.receive(time.monotonic(), stamp)

    def status():
        return {
            "state": state,
            "capture_pid": child.pid if child is not None else None,
            "launch_attempts": attempts,
            "restarts": restarts,
            "frames_this_capture": heartbeat.frames,
            "total_frames": heartbeat.total_frames,
            "last_frame_age_s": heartbeat.age(time.monotonic()),
            "controls_applied": controls_applied,
        }

    def set_state(value):
        nonlocal state
        if state != value:
            LOG.info("state=%s", value)
            state = value

    try:
        rclpy.init(args=[], signal_handler_options=SignalHandlerOptions.NO)
        signal.signal(signal.SIGTERM, request_stop)
        signal.signal(signal.SIGINT, request_stop)
        node = rclpy.create_node("rdk_camera_supervisor")
        subscription = node.create_subscription(CompressedImage, args.topic, on_frame, qos_profile_sensor_data)
        while not should_stop:
            now = time.monotonic()
            device_present = args.device.exists()
            if child is not None:
                reason = None
                if not device_present:
                    reason = "device_missing"
                elif child.poll() is not None:
                    reason = "capture_exited"
                elif heartbeat.stalled(now, args.stall_seconds):
                    reason = "frame_timeout"
                if reason:
                    set_state(reason)
                    stop_owned_group(child)
                    child = None
                    controls_applied = False
                    restarts += 1
                    next_start = time.monotonic() + retry_delay
                    retry_delay = min(10.0, retry_delay * 2.0)
                elif heartbeat.frames:
                    set_state("streaming")
                    if not controls_attempted:
                        controls_attempted = True
                        # Some launch code overwrites brightness while opening the
                        # device, so restore values only after the first live frame.
                        try:
                            controls_applied = restore_camera_controls(args.device, args.settings)
                        except BlockingIOError:
                            # A panel operation owns the same lock. Read its new
                            # preference and retry after a later live frame.
                            controls_attempted = False
                        except (OSError, RuntimeError, subprocess.TimeoutExpired):
                            LOG.warning("Camera control request failed; keeping live capture")
                        if controls_attempted:
                            LOG.info("saved-focus/default-brightness applied=%s", controls_applied)
                    if now - heartbeat.started_at >= 30:
                        retry_delay = 1.0

            if child is None and now >= next_start:
                if not device_present:
                    set_state("waiting_for_camera")
                    next_start = now + 1.0
                else:
                    try:
                        occupants = find_device_users(args.device)
                    except FileNotFoundError:
                        # A physical unplug can race the existence check above.
                        set_state("waiting_for_camera")
                        next_start = now + 1.0
                        continue
                    if occupants:
                        set_state("camera_busy")
                        LOG.error("Camera already open by PIDs %s; leaving these processes untouched", occupants)
                        return 3
                    child = subprocess.Popen(launch_command(args), start_new_session=True,
                                             stdin=subprocess.DEVNULL)
                    attempts += 1
                    heartbeat.begin(time.monotonic())
                    controls_attempted = False
                    controls_applied = False
                    set_state("waiting_for_frames")
                    LOG.info("started capture process group=%d", child.pid)

            if now >= next_status:
                write_status(args.status, status())
                next_status = now + 1.0
            rclpy.spin_once(node, timeout_sec=0.2)
        set_state("stopping")
        return 0
    finally:
        if child is not None:
            stop_owned_group(child)
            child = None
        if state != "camera_busy":
            set_state("stopped")
        try:
            write_status(args.status, status())
        finally:
            if node is not None:
                node.destroy_node()
            if rclpy.ok():
                rclpy.shutdown()
            os.close(lock_fd)


def parse_args(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--device", type=Path, default=Path(DEFAULT_DEVICE))
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    parser.add_argument("--fps", type=int, default=30)
    parser.add_argument("--topic", default="/image")
    parser.add_argument("--frame-id", default="rdk_camera_supervisor")
    parser.add_argument("--stall-seconds", type=float, default=10.0)
    parser.add_argument("--lock", type=Path, default=Path("/tmp/rdk-camera-supervisor.lock"))
    parser.add_argument("--status", type=Path, default=Path("/tmp/rdk-camera-supervisor.json"))
    parser.add_argument("--settings", type=Path, default=settings_path())
    args = parser.parse_args(argv)
    if min(args.width, args.height, args.fps, args.stall_seconds) <= 0:
        parser.error("Dimensions, FPS and stall timeout must be positive")
    if args.lock == args.status:
        parser.error("Lock and status paths must differ")
    if args.settings in (args.lock, args.status):
        parser.error("Persistent settings must not share the lock or status path")
    return args


def main() -> int:
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
    if sys.platform != "linux":
        LOG.error("This capture supervisor runs on the Linux RDK board")
        return 2
    try:
        return run(parse_args())
    except BlockingIOError:
        LOG.error("Another supervisor holds the camera lock; nothing was stopped")
        return 3
    except Exception:
        LOG.exception("Supervisor failed")
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
