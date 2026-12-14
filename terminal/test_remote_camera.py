import tempfile
import threading
import unittest
import json
import hashlib
import http.client
from contextlib import ExitStack
from pathlib import Path
from unittest.mock import Mock, patch

if __package__:
    from . import remote_camera, server
else:
    import remote_camera, server


PHONE = 'AB:10:20:30:40:5F'
OTHER = '12:34:56:78:9A:BC'
JPEG = bytes.fromhex('ffd8 112233 ffd9')


class RemoteCameraTests(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.frames = server.FrameHub()
        self.recorder = server.Recorder(self.frames, scratch.name)
        self.addCleanup(self.recorder.close)
        self.switch = Mock()
        self.service_active = Mock(return_value=False)
        self.captures = Path(scratch.name) / 'captures'
        self.controller = remote_camera.RemoteCamera(self.recorder, server.TerminalError,
                                                     self.captures, self.switch, self.service_active)

    def command(self, command, peer=PHONE):
        return self.controller.handle(peer, command)

    def test_off_invalidates_buffer_and_on_waits_for_new_frame(self):
        self.frames.publish(JPEG, 1)
        self.assertEqual(self.command('camera_off')['camera'], 'off')
        self.frames.publish(JPEG, 2)
        self.assertEqual(self.command('snapshot')['error'], 'camera_offline')
        self.assertEqual(self.command('camera_on')['camera'], 'starting')
        self.assertEqual(self.command('camera_on')['camera'], 'starting')
        self.assertEqual(self.switch.call_count, 2)
        self.frames.publish(JPEG, 3)
        self.assertEqual(self.command('status')['camera'], 'on')

    def test_service_failure_keeps_old_state(self):
        self.frames.publish(JPEG, 1)
        self.switch.side_effect = OSError()
        self.assertEqual(self.command('camera_off'), {'ok': False, 'error': 'camera_control_failed'})
        self.assertEqual(self.command('status')['camera'], 'on')

    def test_external_service_restart_restores_web_preview_and_phone_status(self):
        self.frames.publish(JPEG, 1)
        self.command('camera_off')
        with patch.object(server.time, 'monotonic', return_value=10):
            self.frames.publish(JPEG, 2)
            with self.assertRaises(server.TerminalError):
                self.frames.fresh()
        self.service_active.return_value = True
        with patch.object(server.time, 'monotonic', return_value=12):
            self.frames.publish(JPEG, 3)
            self.assertEqual(self.frames.fresh(), (2, JPEG))
            self.assertEqual(self.command('status')['camera'], 'on')
        self.switch.assert_called_once_with(False)

    def test_snapshot_persists_per_phone(self):
        self.frames.publish(JPEG, 1)
        name = self.command('snapshot', PHONE.lower())['file']
        self.assertEqual((self.captures / PHONE.replace(':', '') / name).read_bytes(), JPEG)
        self.assertEqual(self.command('status')['file'], name)
        self.assertIsNone(self.command('status', OTHER)['file'])
        self.assertEqual(self.command('snapshot', '../invalid')['error'], 'invalid_peer')

    def test_video_completion_without_connected_client_releases_recorder(self):
        self.frames.publish(JPEG, 1)
        finish = threading.Event()

        def encode(item):
            finish.wait(5)
            item['path'].write_bytes(b'validated recording')
            self.recorder._finish(item, state='ready')

        with patch.object(self.recorder, '_record', encode):
            self.assertEqual(self.command('record_start')['recording'], 'preparing')
            self.assertEqual(self.recorder.item['target'], 30)
            self.assertEqual(self.command('status', OTHER)['recording'], 'busy')
            self.assertEqual(self.command('record_stop', OTHER)['error'], 'recording_not_found')
            self.assertEqual(self.command('camera_off')['error'], 'recording_busy')
            self.assertTrue(self.command('record_stop')['ok'])
            self.assertTrue(self.recorder.item['stop'].is_set())
            finish.set()
            self.recorder.thread.join(3)
        self.assertIsNone(self.recorder.item)
        video, = self.captures.rglob('*.mp4')
        self.assertEqual(video.read_bytes(), b'validated recording')
        self.assertEqual(self.command('status')['file'], video.name)
        self.assertEqual(self.command('status')['recording'], 'ready')
        self.assertIsNone(self.command('status', OTHER)['file'])

    def test_failed_recording_records_error_and_releases_recorder(self):
        self.frames.publish(JPEG, 1)
        with patch.object(self.recorder, '_record', lambda item: self.recorder._finish(
                item, state='error', error='insufficient_camera_frames')):
            self.command('record_start')
            self.recorder.thread.join(3)
        self.assertEqual(self.command('status')['error'], 'insufficient_camera_frames')
        self.assertIsNone(self.recorder.item)
        self.assertIsNone(self.command('status')['file'])

    def test_public_events_follow_real_commands_without_media_or_phone_ids(self):
        self.frames.publish(JPEG, 1)
        self.command('snapshot')
        with patch.object(self.recorder, '_record', lambda item: self.recorder._finish(
                item, state='error', error='encoding_failed')):
            self.command('record_start')
            self.recorder.thread.join(3)
        snapshot = self.controller.monitor(0)
        self.assertEqual([event['type'] for event in snapshot['events']],
                         ['photo_capturing', 'photo_saved', 'record_preparing', 'record_failed'])
        self.assertEqual(snapshot['recording'], 'error')
        self.assertTrue(all(set(event) == {'id', 'type', 'at'} for event in snapshot['events']))
        self.assertEqual([event['id'] for event in self.controller.monitor(2)['events']], [3, 4])

    def test_saved_event_selects_its_file_after_later_capture_and_hides_other_peers(self):
        self.frames.publish(JPEG, 1)
        first = self.command('snapshot')['file']
        notice = self.controller.monitor(0)
        event_id = notice['events'][-1]['id']
        later = self.command('snapshot')['file']
        self.assertNotEqual(later, first)
        expected = next(item for item in self.controller.media_list(PHONE)['items'] if item['name'] == first)
        self.assertEqual(self.controller.saved_item(PHONE, notice['boot'], event_id), expected)
        wrong_boot = '1' * 16 if notice['boot'] != '1' * 16 else '2' * 16
        for peer, boot, index in [(OTHER, notice['boot'], event_id), (PHONE, wrong_boot, event_id),
                                  (PHONE, notice['boot'], notice['events'][0]['id'])]:
            with self.subTest(peer=peer, boot=boot, index=index), self.assertRaises(server.TerminalError) as denied:
                self.controller.saved_item(peer, boot, index)
            self.assertEqual((denied.exception.status, denied.exception.code), (404, 'saved_event_unavailable'))

    def test_old_saved_notification_expires_while_its_file_remains_in_gallery(self):
        self.frames.publish(JPEG, 1)
        filename = self.command('snapshot')['file']
        notice = self.controller.monitor(0)
        event_id = notice['events'][-1]['id']
        # Each successful capture contributes capturing + saved. Evict the original notice.
        for _ in range(32):
            self.command('snapshot')
        self.assertNotIn(event_id, {event['id'] for event in self.controller.monitor(0)['events']})
        with self.assertRaises(server.TerminalError) as expired:
            self.controller.saved_item(PHONE, notice['boot'], event_id)
        self.assertEqual((expired.exception.status, expired.exception.code), (404, 'saved_event_unavailable'))
        self.assertIn(filename, {item['name'] for item in self.controller.media_list(PHONE)['items']})

    def test_saved_http_route_requires_session_binding_and_returns_plain_item(self):
        self.frames.publish(JPEG, 1)
        receipt = self.command('snapshot')
        notice = self.controller.monitor(0)
        target = f"/terminal/remote/saved/{notice['boot']}/{notice['events'][-1]['id']}"
        expected, = self.controller.media_list(PHONE)['items']
        with server.TerminalServer(('127.0.0.1', 0), self.captures.parent, Mock(),
                                   tempdir=self.captures.parent) as httpd:
            httpd.remote_camera = self.controller
            sid, token = httpd.sessions.lookup(None, True)
            headers = {'Cookie': f'{server.SESSION_COOKIE}={sid}', 'X-Terminal-Token': token}
            thread = threading.Thread(target=httpd.serve_forever, kwargs={'poll_interval': 0.05}, daemon=True)
            thread.start()
            def get():
                connection = http.client.HTTPConnection('127.0.0.1', httpd.server_port, timeout=3)
                try:
                    connection.request('GET', target, headers=headers)
                    response = connection.getresponse()
                    return response.status, json.loads(response.read())
                finally:
                    connection.close()
            try:
                status, response = get()
                self.assertEqual((status, response['error']), (403, 'phone_not_bound'))
                account = hashlib.sha256(b'').digest()
                self.controller.bind(sid, account, self.command('status', OTHER)['linkCode'])
                status, response = get()
                self.assertEqual((status, response['error']), (404, 'saved_event_unavailable'))
                self.controller.bind(sid, account, receipt['linkCode'])
                self.assertEqual(get(), (200, expected))
            finally:
                httpd.shutdown()
                thread.join()

    def test_encoder_lifecycle_emits_recording_processing_and_saved_in_order(self):
        # Run the real recorder loop with a deterministic clock and synthetic encoder I/O.
        self.frames.publish(JPEG, 1)
        with patch.object(server.threading, 'Thread'):
            self.command('record_start')
        item = self.recorder.item
        item['target'] = 2
        item['path'].write_bytes(b'synthetic MP4')
        now, writes = [100.], []
        item['stop'].wait = lambda delay: now.__setitem__(0, now[0] + delay)
        process = Mock()
        process.poll.return_value = None
        process.wait.return_value = 0
        process.stdin.closed = False

        def probe(*_args, **_kwargs):
            metadata = {'format': {'duration': len(writes) / server.RECORDING_FPS},
                        'streams': [{'codec_type': 'video', 'nb_frames': len(writes)}]}
            return Mock(stdout=json.dumps(metadata))

        def write(_fd, data):
            writes.append(len(data))
            return len(data)

        with ExitStack() as stubs:
            stubs.enter_context(patch.object(server.time, 'monotonic', side_effect=lambda: now[0]))
            stubs.enter_context(patch.object(self.frames, 'get', side_effect=lambda: (1 + len(writes), JPEG, 0)))
            stubs.enter_context(patch.object(server.subprocess, 'Popen', return_value=process))
            stubs.enter_context(patch.object(server.os, 'set_blocking', create=True))
            stubs.enter_context(patch.object(server.select, 'select', return_value=([], [1], [])))
            stubs.enter_context(patch.object(server.os, 'write', side_effect=write))
            stubs.enter_context(patch.object(server.subprocess, 'run', side_effect=probe))
            self.recorder._record(item)
        events = self.controller.monitor(0)['events']
        self.assertEqual([event['type'] for event in events],
                         ['record_preparing', 'recording', 'record_processing', 'record_saved'])
        video, = self.controller.media_list(PHONE)['items']
        self.assertEqual(video['kind'], 'video')
        self.assertEqual(self.controller.saved_item(PHONE, self.controller.monitor(0)['boot'], events[-1]['id']), video)
        self.assertIsNone(self.recorder.item)

    def test_old_media_after_restart_filters_hidden_and_other_phones(self):
        self.frames.publish(JPEG, 1)
        name = self.command('snapshot')['file']
        other_name = self.command('snapshot', OTHER)['file']
        directory = self.captures / PHONE.replace(':', '')
        (directory / '.unfinished.mp4').write_bytes(b'partial')
        (directory / '20261124-220035-bbccee000011.mp4').write_bytes(b'video')
        restarted = remote_camera.RemoteCamera(self.recorder, server.TerminalError, self.captures)
        items = restarted.media_list(PHONE)['items']
        self.assertEqual({entry['kind'] for entry in items}, {'photo', 'video'})
        self.assertEqual(len(items), 2)
        with restarted.open_media(PHONE, name) as source:
            self.assertEqual(source.read(), JPEG)
        for invalid in [other_name, '../' + name, '.unfinished.mp4']:
            with self.assertRaises(server.TerminalError):
                restarted.open_media(PHONE, invalid)

    def test_code_consumption_expiration_and_guess_limit(self):
        with patch.object(remote_camera.time, 'monotonic', return_value=12):
            code = self.command('status')['linkCode']
            self.assertEqual(self.command('status')['linkCode'], code)
            self.controller.bind('sid', b'user', code)
            self.assertEqual(self.controller.bound_peer('sid', b'user'), PHONE)
            with self.assertRaisesRegex(server.TerminalError, 'invalid_link_code'):
                self.controller.bind('sid2', b'user', code)
            expired = self.command('status')['linkCode']
        with patch.object(remote_camera.time, 'monotonic', return_value=400):
            for _ in range(8):
                with self.assertRaisesRegex(server.TerminalError, 'invalid_link_code'):
                    self.controller.bind('sid2', b'user', expired)
            with self.assertRaisesRegex(server.TerminalError, 'bind_rate_limited'):
                self.controller.bind('sid3', b'user', expired)

    def test_web_recording_blocks_bluetooth_actions(self):
        self.frames.publish(JPEG, 1)
        with patch.object(server.threading, 'Thread'):
            self.recorder.start(('web-session', 'user'), 5)
        for command in ('record_start', 'snapshot', 'camera_off'):
            self.assertEqual(self.command(command)['error'], 'recording_busy')
        self.assertEqual(self.command('record_stop')['error'], 'recording_not_found')
        self.switch.assert_not_called()
        self.assertFalse(self.recorder.item['stop'].is_set())

    def test_storage_error_does_not_report_capture(self):
        self.captures.write_bytes(b'not a directory')
        self.frames.publish(JPEG, 1)
        self.assertEqual(self.command('snapshot')['error'], 'storage_failed')
        self.assertEqual(self.command('record_start')['error'], 'storage_failed')
        self.assertIsNone(self.command('status')['file'])
        self.assertIsNone(self.recorder.item)


if __name__ == '__main__':
    unittest.main()
