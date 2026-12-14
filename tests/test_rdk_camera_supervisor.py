from __future__ import annotations

import importlib.util
from contextlib import nullcontext
import json
from pathlib import Path
import signal
import sys
import tempfile
import types
import unittest
from unittest.mock import Mock, patch


SPEC = importlib.util.spec_from_file_location(
    "rdk_camera_supervisor", Path(__file__).resolve().parents[1] / "scripts" / "rdk_camera_supervisor.py"
)
supervisor = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = supervisor
SPEC.loader.exec_module(supervisor)
from rdk_camera_settings import load_settings, save_settings


class SupervisorTests(unittest.TestCase):
    def test_stale_message_does_not_extend_liveness(self):
        beat = supervisor.Heartbeat()
        beat.begin(100.0)
        self.assertTrue(beat.receive(101.0, (946684800, 1)))
        self.assertFalse(beat.receive(110.0, (946684800, 1)))
        self.assertTrue(beat.stalled(111.0, 10.0))
        # A wrong board wall clock does not affect a new frame's liveness.
        self.assertTrue(beat.receive(111.2, (1, 2)))
        self.assertFalse(beat.stalled(112.0, 10.0))
        self.assertEqual(beat.total_frames, 2)
        beat.begin(115.0)
        self.assertIsNone(beat.age(115.0))
        self.assertEqual(beat.frames, 0)
        self.assertEqual(beat.total_frames, 2)

    def test_dead_launch_parent_still_cleans_owned_group(self):
        child = Mock(pid=54321)
        child.poll.return_value = 1
        with patch.object(supervisor.os, "killpg", create=True,
                          side_effect=[None, ProcessLookupError]) as kill:
            supervisor.stop_owned_group(child)
        self.assertEqual(kill.call_args_list[0].args, (54321, signal.SIGTERM))
        self.assertEqual(kill.call_args_list[1].args, (54321, 0))
        child.wait.assert_called_once()

    def test_busy_camera_never_starts_or_stops_other_process(self):
        with tempfile.TemporaryDirectory(dir=Path.cwd() / ".runtime") as directory:
            args = supervisor.parse_args(["--device", directory, "--status", str(Path(directory) / "status.json")])
            ros = Mock()
            ros.ok.return_value = True
            modules = {
                "rclpy": ros,
                "rclpy.qos": types.SimpleNamespace(qos_profile_sensor_data=object()),
                "rclpy.signals": types.SimpleNamespace(SignalHandlerOptions=types.SimpleNamespace(NO=0)),
                "sensor_msgs": types.ModuleType("sensor_msgs"),
                "sensor_msgs.msg": types.SimpleNamespace(CompressedImage=object()),
            }
            with patch.dict(sys.modules, modules), \
                    patch.object(supervisor, "acquire_lock", return_value=123), \
                    patch.object(supervisor.os, "close"), \
                    patch.object(supervisor.signal, "signal"), \
                    patch.object(supervisor, "find_device_users", return_value=[99]), \
                    patch.object(supervisor.subprocess, "Popen") as launch, \
                    patch.object(supervisor, "stop_owned_group") as stop:
                self.assertEqual(supervisor.run(args), 3)
                launch.assert_not_called()
                stop.assert_not_called()
            self.assertEqual(json.loads(args.status.read_text())["state"], "camera_busy")

    def test_live_capture_sets_controls_once_and_exits_cleanly(self):
        with tempfile.TemporaryDirectory(dir=Path.cwd() / ".runtime") as directory:
            args = supervisor.parse_args(["--device", directory, "--status", str(Path(directory) / "status.json")])
            now = [100.0]
            callback = []
            handlers = {}
            child = Mock(pid=5678)
            child.poll.return_value = None
            ros = Mock()
            ros.ok.return_value = True
            ros.create_node.return_value.create_subscription.side_effect = lambda cls, topic, cb, qos: callback.append(cb)

            def spin(*_args, **_kwargs):
                now[0] += 0.25
                callback[0](types.SimpleNamespace(data=b"jpeg", header=types.SimpleNamespace(
                    frame_id=args.frame_id, stamp=types.SimpleNamespace(sec=0, nanosec=int(now[0] * 1000)))))
                if now[0] >= 103.0:
                    handlers[signal.SIGTERM](signal.SIGTERM, None)

            ros.spin_once.side_effect = spin
            modules = {
                "rclpy": ros,
                "rclpy.qos": types.SimpleNamespace(qos_profile_sensor_data=object()),
                "rclpy.signals": types.SimpleNamespace(SignalHandlerOptions=types.SimpleNamespace(NO=0)),
                "sensor_msgs": types.ModuleType("sensor_msgs"),
                "sensor_msgs.msg": types.SimpleNamespace(CompressedImage=object()),
            }
            with patch.dict(sys.modules, modules), \
                    patch.object(supervisor, "acquire_lock", return_value=123), \
                    patch.object(supervisor.os, "close"), \
                    patch.object(supervisor.signal, "signal", side_effect=lambda sig, cb: handlers.update({sig: cb})), \
                    patch.object(supervisor.time, "monotonic", side_effect=lambda: now[0]), \
                    patch.object(supervisor, "find_device_users", return_value=[]), \
                    patch.object(supervisor.subprocess, "Popen", return_value=child) as launch, \
                    patch.object(supervisor, "restore_camera_controls", return_value=True) as control, \
                    patch.object(supervisor, "stop_owned_group") as stop:
                self.assertEqual(supervisor.run(args), 0)
                launch.assert_called_once()
                self.assertTrue(launch.call_args.kwargs["start_new_session"])
                control.assert_called_once()
                stop.assert_called_once_with(child)
            result = json.loads(args.status.read_text())
            self.assertEqual(result["state"], "stopped")
            self.assertGreater(result["total_frames"], 1)
            self.assertTrue(result["controls_applied"])

    def test_saved_manual_focus_is_restored_after_capture_reopens(self):
        with tempfile.TemporaryDirectory(dir=Path.cwd() / ".runtime") as directory:
            preference = Path(directory) / "camera.json"
            save_settings(preference, autofocus=False, focus=64)
            calls = []

            def camera(_device, option):
                calls.append(option)
                if option == "--list-ctrls-menus":
                    return "focus_absolute 0x1 (int) : min=0 max=128 step=1\nfocus_auto 0x2 (bool) : default=1"
                if option == "--get-ctrl=focus_auto,focus_absolute":
                    return "focus_auto: 0\nfocus_absolute: 64"
                if option == "--get-ctrl=brightness":
                    return "brightness: 0"
                return ""

            with patch.object(supervisor, "control_lock", return_value=nullcontext()), \
                    patch.object(supervisor, "v4l", side_effect=camera):
                self.assertTrue(supervisor.restore_camera_controls(Path('/dev/video0'), preference))
            self.assertLess(calls.index('--set-ctrl=focus_auto=0'), calls.index('--set-ctrl=focus_absolute=64'))
            self.assertNotIn('--set-ctrl=focus_auto=1', calls)
            self.assertEqual(load_settings(preference), {'version': 1, 'autofocus': False, 'focus': 64})

    def test_missing_corrupt_or_unknown_preferences_never_change_focus(self):
        samples = (None, "broken", '{"version":2,"autofocus":true,"focus":64}',
                   '{"version":1,"autofocus":1,"focus":64}')
        with tempfile.TemporaryDirectory(dir=Path.cwd() / ".runtime") as directory:
            preference = Path(directory) / "camera.json"
            for sample in samples:
                with self.subTest(sample=sample):
                    if sample is not None:
                        preference.write_text(sample)
                    with patch.object(supervisor, "control_lock", return_value=nullcontext()), \
                            patch.object(supervisor, "v4l", return_value='brightness: 0') as camera:
                        self.assertTrue(supervisor.restore_camera_controls(Path('/dev/video0'), preference))
                    self.assertEqual([call.args[1] for call in camera.call_args_list],
                                     ['--set-ctrl=brightness=0', '--get-ctrl=brightness'])

    def test_saved_auto_mode_does_not_write_manual_focus(self):
        with tempfile.TemporaryDirectory(dir=Path.cwd() / ".runtime") as directory:
            preference = Path(directory) / "camera.json"
            save_settings(preference, autofocus=True, focus=64)
            responses = ['', 'focus_absolute 0x1 : min=0 max=128 step=1\nfocus_auto 0x2 : default=1',
                         '', 'focus_auto: 1\nfocus_absolute: 71', 'brightness: 0']
            with patch.object(supervisor, "control_lock", return_value=nullcontext()), \
                    patch.object(supervisor, "v4l", side_effect=responses) as camera:
                self.assertTrue(supervisor.restore_camera_controls(Path('/dev/video0'), preference))
            calls = [call.args[1] for call in camera.call_args_list]
            self.assertIn('--set-ctrl=focus_auto=1', calls)
            self.assertFalse(any(call.startswith('--set-ctrl=focus_absolute') for call in calls))

    def test_failed_atomic_write_preserves_previous_manual_choice(self):
        with tempfile.TemporaryDirectory(dir=Path.cwd() / ".runtime") as directory:
            preference = Path(directory) / "camera.json"
            save_settings(preference, autofocus=False, focus=64)
            with patch('rdk_camera_settings.os.replace', side_effect=OSError('test write failure')):
                with self.assertRaises(OSError):
                    save_settings(preference, autofocus=True, focus=78)
            self.assertEqual(load_settings(preference), {'version': 1, 'autofocus': False, 'focus': 64})
            self.assertEqual([path.name for path in preference.parent.iterdir()], ['camera.json'])


if __name__ == "__main__":
    unittest.main()
