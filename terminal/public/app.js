'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const clock = () => performance.now();
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const params = new URLSearchParams(location.search);
  const previewOnly = params.get('mode') === 'preview';
  const embedded = params.get('embed') === '1' && window.parent !== window;
  const requestedMode = params.get('mode') === 'gait' ? 'gait' : 'rgb';
  const state = {
    token: null, user: null, view: 'loading', mode: requestedMode,
    flow: 0, busy: false, status: null, statusAt: 0, statusBusy: false,
    media: null, retry: null, recordingId: null, sent: false, stopBusy: false,
    previewVersion: 0, previewController: null, previewUrl: null, frameAt: 0
  };
  document.body.classList.toggle('embedded', embedded);
  document.body.classList.toggle('preview-only', previewOnly);
  if (!previewOnly) {
    $('captureTheme').href = '/theme.css';
    $('captureIcon').href = '/brand/favicon-32.png';
    const script = document.createElement('script');
    script.src = '/theme.js';
    document.head.append(script);
    for (const logo of document.querySelectorAll('[data-capture-src]')) logo.src = logo.dataset.captureSrc;
  }
  document.body.classList.toggle('record-mode', requestedMode === 'gait');
  const duration = () => Number($('durationSetting').value) || 10;
  const delay = () => Number($('timerSetting').value) || 3;
  function displaySettings() {
    const gait = state.mode === 'gait';
    $('durationRow').hidden = !gait || previewOnly;
    $('timerRow').hidden = previewOnly;
    const label = state.frameAt ? $('liveFrame').naturalWidth + ' × ' + $('liveFrame').naturalHeight : '等待画面';
    const details = label + (gait ? '　 | 　' + duration() + ' 秒' : '');
    if ($('sensorSize').textContent !== details) {
      $('sensorSize').textContent = details;
      $('currentFormat').textContent = '预览画面　' + label;
    }
  }
  function applySettings() {
    const gait = state.mode === 'gait';
    if (!state.busy && !previewOnly) {
      $('captureAction').textContent = gait ? `开始 ${duration()} 秒录像` : '开始拍照';
      $('capturePrompt').textContent = `点击后进行 ${delay()} 秒倒计时`;
      const lines = gait
        ? ['画面中只保留被测者，头部到双脚完整可见。', '按平时的步速自然行走，避免遮挡与出画。', `倒计时后开始录像，最长 ${duration()} 秒。`]
        : ['侧身面对镜头，头部到双脚完整入镜。', '自然站立，双臂放松。', '倒计时期间保持姿势不动。'];
      showGuide(lines);
    }
    displaySettings();
  }
  function showGuide(lines) {
    $('guideList').replaceChildren(...lines.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
  }
  function setGrid(show) {
    $('gridSetting').checked = show;
    $('gridLines').hidden = !show;
    $('toggleGrid').setAttribute('aria-pressed', String(show));
  }
  $('toggleGrid').addEventListener('click', () => setGrid($('gridLines').hidden));
  $('gridSetting').addEventListener('change', () => setGrid($('gridSetting').checked));
  $('durationSetting').addEventListener('change', applySettings);
  $('timerSetting').addEventListener('change', applySettings);
  $('guideButton').addEventListener('click', () => $('guide').showModal());
  $('cameraOptions').addEventListener('click', () => $('settings').showModal());
  $('guideClose').addEventListener('click', () => $('guide').close());
  $('settingsClose').addEventListener('click', () => $('settings').close());

  let sessionRefresh = null;
  const errorMessages = {
    recording_busy: '另一个会话正在录像，或仍有片段处理中。请稍后再试。',
    recording_not_found: '本次录像已不存在，请重新拍摄。',
    recording_not_ready: '录像正在整理，请稍后重试读取。',
    recording_cancelled: '本次录像已取消，请重新拍摄。',
    recording_too_large: '本次录像超过设备可处理的大小，请重新录制。',
    insufficient_camera_frames: '本次录像有效画面不足，请保持摄像头稳定连接后重新录制。',
    recording_frame_count_invalid: '视频帧数校验未通过，请保持摄像头连接后重新录制。',
    recording_timing_invalid: '本次录像不够连续，请保持摄像头稳定连接后重新录制。',
    camera_offline: '摄像头已断开，请连接摄像头后重试。',
    camera_stream_lost: '录像时摄像头连接中断，请重新连接摄像头，再次录制。',
    encoder_unavailable: '设备的录像功能尚未准备好，请稍后重试。',
    encoding_failed: '设备未能完成录像整理，请稍后重新录制。',
    backend_offline: '分析服务未连接，请检查电脑与终端连接后重试。',
    backend_unavailable: '分析服务暂不可用，请检查电脑与终端连接后重试。',
    backend_not_ready: '分析服务正在准备，请稍后重试。',
    invalid_backend_response: '暂未收到有效的分析响应，请稍后重试。',
    login_required: '请重新登录后继续操作。',
    invalid_token: '终端会话已过期，请重新打开页面后继续。',
    invalid_origin: '请求来源验证未通过，请重新打开终端页面。',
    duration_must_be_5_to_30: '录像时长设置无效，请重新开始采集。',
    invalid_recording_options: '录像设置无效，请重新开始采集。',
    invalid_json: '本次操作未能提交，请重新尝试。',
    invalid_content_length: '本次内容未能完整提交，请重新尝试。',
    incomplete_request: '本次内容传输中断，已拍素材仍保留，请重新尝试。',
    chunked_request_unsupported: '本次内容未能提交，请重新打开终端页面后重试。',
    request_too_large: '本次素材超过设备可处理的大小，请重新采集。',
    terminal_error: '设备暂时无法完成操作，请稍后重试。',
    not_found: '本次内容已不存在，请返回后重新操作。'
  };
  function humanize(message) {
    if (typeof message !== 'string' || !message) return '操作未完成，请检查设备连接后重试。';
    return errorMessages[message] || (/^[a-z][a-z0-9_]+$/.test(message) ? '操作暂时无法完成，请检查设备连接后重试。' : message);
  }

  class RequestError extends Error {
    constructor(message, status = 0) { super(humanize(message)); this.status = status; }
  }

  async function refreshTerminalSession(rejectedToken) {
    // A concurrent request may already have replaced the rejected token.
    if (state.token && state.token !== rejectedToken) return;
    if (!sessionRefresh) {
      sessionRefresh = (async () => {
        const session = await request('/terminal/session');
        if (typeof session.token !== 'string' || !session.token) throw new RequestError('终端会话暂未恢复，请稍后重试。');
        state.token = session.token;
      })().finally(() => { sessionRefresh = null; });
    }
    await sessionRefresh;
  }

  async function request(path, options = {}, {binary = false, timeout = 20000, retryInvalidToken = true} = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    const method = (options.method || 'GET').toUpperCase();
    const headers = {...options.headers};
    if (!['GET', 'HEAD'].includes(method)) {
      if (!state.token) { clearTimeout(timer); throw new RequestError('终端尚未连接，请稍后重试。'); }
      headers['X-Terminal-Token'] = state.token;
    }
    try {
      const response = await fetch(path, {credentials: 'same-origin', cache: 'no-store', ...options, headers, signal: controller.signal});
      if (binary && response.ok) {
        const blob = await response.blob();
        if (!blob.size) throw new RequestError('没有收到完整的采集内容。');
        return blob;
      }
      const data = await response.json().catch(() => ({}));
      if (!response.ok || (data.code && ![200, 201, 202].includes(data.code))) {
        if (response.status === 403 && data.error === 'invalid_token' && !['GET', 'HEAD'].includes(method) && retryInvalidToken) {
          // This explicit rejection happens before the mutation executes. Never
          // replay a timeout, network failure, or any other rejection.
          clearTimeout(timer);
          await refreshTerminalSession(headers['X-Terminal-Token']);
          return await request(path, options, {binary, timeout, retryInvalidToken: false});
        }
        const detail = typeof data.detail === 'string' ? data.detail : '';
        const errorText = data.message || data.error || detail || `请求未完成（${response.status}）`;
        throw new RequestError(errorText, response.status);
      }
      return data;
    } catch (error) {
      if (error.name === 'AbortError') throw new RequestError('响应超时，请检查设备连接后重试。');
      if (error instanceof TypeError) throw new RequestError('连接已中断，请检查电脑与终端连接后重试。');
      throw error;
    } finally { clearTimeout(timer); }
  }
  const json = body => ({method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  const alive = flow => flow === state.flow;

  function show(view) {
    if (state.view === 'capture' && view !== 'capture') stopPreview();
    state.view = view;
    document.body.classList.toggle('taking-picture', view === 'capture');
    if (view !== 'capture') {
      if ($('guide').open) $('guide').close();
      if ($('settings').open) $('settings').close();
    }
    document.querySelectorAll('[data-screen]').forEach(element => { element.hidden = element.dataset.screen !== view; });
    $('accountArea').hidden = !state.user || embedded;
    $('accountName').textContent = state.user?.username || '';
    $('brandHome').disabled = state.busy;
    if (view !== 'review') $('reviewVideo').pause();
    if (view === 'capture') startPreview();
    renderHealth();
    window.scrollTo({top: 0, behavior: 'instant'});
  }

  function releaseMedia() {
    $('reviewVideo').pause(); $('reviewVideo').removeAttribute('src'); $('reviewVideo').load();
    $('reviewImage').removeAttribute('src');
    if (state.media?.url) URL.revokeObjectURL(state.media.url);
    state.media = null; state.recordingId = null;
  }

  function home() {
    if (state.busy) return;
    state.flow++;
    stopPreview();
    if (state.recordingId) request('/camera/record/discard', json({id: state.recordingId})).catch(() => {});
    releaseMedia();
    if (embedded) window.parent.postMessage({type: 'spineinsight-terminal-capture-cancel'}, location.origin);
    else location.assign('/health-home.html');
  }

  function useMedia() {
    if (!state.media || state.busy || state.sent) return;
    if (!embedded) { home(); return; }
    try {
      // Blob is structured-cloned; the parent owns the original application's
      // import, complete analysis pipeline and archival workflow.
      window.parent.postMessage({type: 'spineinsight-terminal-capture', mode: state.media.mode, blob: state.media.blob}, location.origin);
      state.sent = true;
      for (const id of ['useMedia', 'retake', 'reviewHome', 'brandHome']) $(id).disabled = true;
      $('reviewMessage').textContent = '正在交给工作台';
      // Keep the local media until the parent closes the dialog. A missed
      // receiver must not destroy the only browser copy.
    } catch {
      $('reviewMessage').textContent = '未能交给工作台，请重试。';
    }
  }

  function cameraFresh() {
    const camera = state.status?.camera;
    return Boolean(state.statusAt && clock() - state.statusAt < 4500 && camera?.online && Number.isFinite(camera.ageSeconds) && camera.ageSeconds < 3 && camera.frames > 0);
  }

  function renderHealth() {
    if (state.view === 'capture') {
      displaySettings();
      $('cameraOptions').disabled = state.busy;
      $('guideButton').disabled = state.busy;
    }
    if (previewOnly) {
      const live = Boolean(state.frameAt && clock() - state.frameAt < 2200);
      const title = live ? '终端摄像头实时预览 · 已显示画面' : '终端摄像头实时预览';
      if (document.title !== title) document.title = title;
      $('cameraMask').hidden = live;
      $('liveBadge').hidden = !live;
      $('cameraMaskTitle').textContent = '等待摄像头画面';
      $('cameraMaskDetail').textContent = '请在手机上开启摄像头。收到画面后会自动显示。';
      return;
    }
    const fresh = state.statusAt && clock() - state.statusAt < 4500;
    const backend = fresh && state.status?.backend?.online;
    const ready = backend && state.status?.backend?.ready;
    const camera = cameraFresh();
    $('serviceDot').dataset.state = ready ? 'good' : 'bad';
    $('serviceText').textContent = ready ? '服务已连接' : backend ? '服务准备中' : '服务未连接';
    if (state.view === 'capture') {
      const live = camera && state.frameAt && clock() - state.frameAt < 2200;
      $('cameraMask').hidden = Boolean(live);
      $('liveBadge').hidden = !live;
      $('cameraMaskTitle').textContent = camera ? '正在获取实时画面' : '摄像头画面已中断';
      $('cameraMaskDetail').textContent = camera ? '收到新画面后会自动恢复。' : '请检查摄像头连接。恢复后可继续采集。';
      $('captureAction').disabled = state.busy || !live;
      $('captureBack').disabled = state.busy;
      const recording = state.status?.recording;
      const canStop = state.busy && state.recordingId && recording?.id === state.recordingId && ['preparing', 'recording'].includes(recording.state);
      $('stopRecording').hidden = !canStop;
      $('stopRecording').disabled = state.stopBusy;
      $('captureAction').hidden = Boolean(canStop);
    }
  }

  async function checkStatus() {
    if (!state.token || state.statusBusy) return;
    state.statusBusy = true;
    try { state.status = await request('/terminal/status', {}, {timeout: 7000}); state.statusAt = clock(); }
    catch { state.statusAt = 0; }
    finally { state.statusBusy = false; renderHealth(); }
  }

  function stopPreview() {
    state.previewVersion++;
    state.previewController?.abort();
    state.previewController = null;
    $('liveFrame').removeAttribute('src');
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    state.previewUrl = null; state.frameAt = 0;
  }

  async function startPreview() {
    stopPreview();
    const version = state.previewVersion;
    while (state.view === 'capture' && version === state.previewVersion) {
      const began = clock();
      const controller = new AbortController();
      state.previewController = controller;
      const timer = setTimeout(() => controller.abort(), 3000);
      let nextUrl = null;
      try {
        const response = await fetch('/camera/frame.jpg', {cache: 'no-store', credentials: 'same-origin', signal: controller.signal});
        if (!response.ok) throw new Error('frame unavailable');
        const blob = await response.blob();
        if (!blob.size || (blob.type && !blob.type.startsWith('image/'))) throw new Error('invalid frame');
        if (version !== state.previewVersion || state.view !== 'capture') break;
        nextUrl = URL.createObjectURL(blob);
        const image = $('liveFrame');
        const loaded = new Promise((resolve, reject) => {
          const timeoutId = setTimeout(() => reject(new Error('image timeout')), 2500);
          image.onload = () => { clearTimeout(timeoutId); resolve(); };
          image.onerror = () => { clearTimeout(timeoutId); reject(new Error('image decode')); };
        });
        image.src = nextUrl;
        await loaded;
        if (version !== state.previewVersion || state.view !== 'capture') { URL.revokeObjectURL(nextUrl); nextUrl = null; break; }
        const previous = state.previewUrl;
        state.previewUrl = nextUrl; nextUrl = null;
        state.frameAt = clock();
        if (image.naturalHeight && state.ratio !== image.naturalWidth / image.naturalHeight) {
          state.ratio = image.naturalWidth / image.naturalHeight;
          $('frameBounds').style.setProperty('--frame-ratio', state.ratio);
        }
        if (previous) URL.revokeObjectURL(previous);
      } catch {
        if (nextUrl) URL.revokeObjectURL(nextUrl);
        if (version === state.previewVersion) state.frameAt = 0;
      } finally { clearTimeout(timer); }
      if (version !== state.previewVersion) break;
      renderHealth();
      const interval = previewOnly && !state.frameAt ? 800 : 110;
      await pause(Math.max(25, interval - (clock() - began)));
    }
  }

  function prepareCapture(mode) {
    if (!state.user || state.busy) return;
    state.mode = mode;
    state.flow++;
    state.recordingId = null;
    $('captureMessage').textContent = '';
    $('countdown').hidden = true;
    $('recordIndicator').hidden = true;
    const gait = mode === 'gait';
    $('captureStep').textContent = gait ? '步态视频采集' : '体态图像采集';
    $('captureTitle').textContent = gait ? '留出行走空间，准备录像' : '调整站位，准备拍摄';
    $('guideTitle').textContent = gait ? '按平时的步速行走' : '放松，自然站立';
    applySettings();
    $('recordTime').textContent = '00:00';
    $('framingGuide').hidden = gait;
    $('captureBack').textContent = state.media ? '返回已拍内容' : embedded ? '取消' : '返回首页';
    show('capture');
    checkStatus();
  }

  function keepMedia(blob, mode, recordingId = null) {
    if (state.media?.url) URL.revokeObjectURL(state.media.url);
    state.media = {blob, mode, url: URL.createObjectURL(blob), owner: state.user.id, recordingId};
  }

  function review() {
    if (!state.media) { home(); return; }
    state.busy = false;
    const gait = state.media.mode === 'gait';
    $('reviewImage').hidden = gait;
    $('reviewVideo').hidden = !gait;
    if (gait) { $('reviewImage').removeAttribute('src'); $('reviewVideo').src = state.media.url; $('reviewVideo').load(); }
    else { $('reviewVideo').pause(); $('reviewVideo').removeAttribute('src'); $('reviewImage').src = state.media.url; }
    $('reviewKind').textContent = gait ? '步态视频' : '体态图像';
    $('reviewTitle').textContent = gait ? '全程清晰、行走自然吗？' : '画面清晰、全身入镜吗？';
    $('retake').textContent = gait ? '重新录像' : '重新拍照';
    $('useMedia').textContent = embedded ? (gait ? '使用视频' : '使用照片') : '结束并返回';
    if (!embedded) $('reviewHome').hidden = true;
    $('reviewMessage').textContent = embedded ? '' : '独立取景不会保存。请从工作台进入采集，才能交给工作台分析。';
    show('review');
  }

  async function fetchRecording(id, flow) {
    $('recordIndicator').hidden = true;
    const started = clock();
    while (alive(flow)) {
      const result = await request('/terminal/status');
      state.status = result; state.statusAt = clock(); renderHealth();
      const recording = result.recording;
      if (!recording || recording.id !== id) throw new RequestError('未找到本次录像，请重新采集。');
      if (recording.state === 'error') { state.recordingId = null; throw new RequestError(recording.error || '录像中断，请确认摄像头连接后重新录制。'); }
      const seconds = Number.isFinite(recording.durationSeconds) ? Math.max(0, Math.min(duration(), recording.durationSeconds)) : 0;
      $('recordTime').textContent = `00:${String(Math.floor(seconds)).padStart(2, '0')}`;
      $('recordIndicator').hidden = recording.state !== 'recording';
      if (recording.state === 'preparing') $('capturePrompt').textContent = '正在准备录像，请保持站位';
      else if (recording.state === 'recording') $('capturePrompt').textContent = '正在录像，请自然行走';
      else if (recording.state === 'processing') $('capturePrompt').textContent = '正在整理本次录像';
      if (recording.state === 'ready') {
        $('capturePrompt').textContent = '正在读取本次录像';
        const blob = await request(`/camera/record/${encodeURIComponent(id)}.mp4`, {}, {binary: true, timeout: 60000});
        if (!alive(flow)) return;
        keepMedia(blob, 'gait', id);
        // Release the board copy only after the complete recording is retained here.
        // A cleanup failure must not discard the capture or interrupt review.
        request('/camera/record/discard', json({id})).catch(() => {});
        review();
        return;
      }
      if (clock() - started > 90000) throw new RequestError('录像整理尚未完成，可以重试读取本次录像。');
      await pause(650);
    }
  }

  async function capture() {
    if (previewOnly || state.busy || !cameraFresh() || !state.frameAt) return;
    state.busy = true;
    const flow = ++state.flow;
    renderHealth(); $('brandHome').disabled = true;
    try {
      for (let value = delay(); value > 0; value--) {
        if (!alive(flow)) return;
        if (!cameraFresh() || clock() - state.frameAt > 2200) throw new RequestError('摄像头已断流，请恢复连接后再拍摄。');
        $('countdown').hidden = false; $('countdown').textContent = String(value);
        await pause(1000);
      }
      $('countdown').hidden = true;
      if (!alive(flow)) return;
      if (!cameraFresh() || !state.frameAt || clock() - state.frameAt > 2200) throw new RequestError('摄像头已断流，请恢复连接后再拍摄。');
      if (state.mode === 'rgb') {
        const blob = await request('/camera/snapshot', {method: 'POST'}, {binary: true});
        if (!alive(flow)) return;
        keepMedia(blob, 'rgb'); review();
      } else {
        const recording = await request('/camera/record/start', json({durationSeconds: duration()}));
        if (!recording.id) throw new RequestError('录像未能开始，请重试。');
        state.recordingId = recording.id;
        await fetchRecording(recording.id, flow);
      }
    } catch (error) {
      if (alive(flow)) fail(error, state.recordingId ? resumeRecording : () => prepareCapture(state.mode), '采集未完成');
    } finally {
      if (alive(flow)) { state.busy = false; $('countdown').hidden = true; $('recordIndicator').hidden = true; renderHealth(); $('brandHome').disabled = !state.user; }
    }
  }

  async function resumeRecording() {
    const flow = ++state.flow; state.busy = true;
    show('processing'); $('processingTitle').textContent = '正在读取本次录像';
    try { await fetchRecording(state.recordingId, flow); }
    catch (error) { if (alive(flow)) fail(error, resumeRecording, '录像读取未完成'); }
    finally { if (alive(flow)) { state.busy = false; $('brandHome').disabled = false; } }
  }

  async function stopRecording() {
    if (!state.recordingId || state.stopBusy) return;
    state.stopBusy = true;
    renderHealth();
    try {
      await request('/camera/record/stop', json({}));
      $('capturePrompt').textContent = '正在整理本次录像';
      // The existing recording poll retains the same ID and completes review.
    } catch (error) { $('captureMessage').textContent = humanize(error.message); }
    finally { state.stopBusy = false; renderHealth(); }
  }

  function fail(error, retry, title = '采集未完成') {
    state.busy = false;
    state.retry = retry;
    $('errorTitle').textContent = title;
    $('errorDetail').textContent = humanize(error.message);
    $('errorRetained').textContent = state.media ? '已拍内容仍保留' : state.recordingId ? '可以重试读取本次录像' : '';
    $('errorBack').textContent = state.media ? '返回已拍内容' : '返回采集';
    show('error');
  }

  function redirectToLogin() {
    const destination = `/terminal/camera?mode=${requestedMode}${embedded ? '&embed=1' : ''}`;
    location.assign(`/login.html?next=${encodeURIComponent(destination)}`);
  }

  async function bootstrap() {
    if (previewOnly) {
      $('captureStep').textContent = '采集终端';
      $('guideTitle').textContent = '手机遥控拍摄';
      showGuide(['在已连接的手机上打开终端控制，开启摄像头。', '用网格辅助构图，在手机上拍照或录像。', '完成后可在终端素材库预览，并导入工作台。']);
      $('captureTitle').textContent = '摄像头实时预览';
      $('captureBack').textContent = '返回工作台';
      $('capturePrompt').textContent = '拍照和录像请使用手机端「终端控制」。';
      $('captureAction').hidden = true;
      $('framingGuide').hidden = true;
      show('capture');
      return;
    }
    show('loading');
    try {
      const session = await request('/terminal/session');
      if (typeof session.token !== 'string' || !session.token) throw new RequestError('终端尚未准备好。');
      state.token = session.token;
      const account = await request('/api/auth/me');
      if (!account.user?.id || !account.user?.username) { redirectToLogin(); return; }
      state.user = account.user;
      await checkStatus();
      if (state.media) review(); else prepareCapture(requestedMode);
    } catch (error) {
      if (error.status === 401 && !state.media && !state.recordingId) { redirectToLogin(); return; }
      fail(error, bootstrap, '暂时无法打开摄像头');
    }
  }

  $('brandHome').addEventListener('click', home);
  $('captureAction').addEventListener('click', capture);
  $('stopRecording').addEventListener('click', stopRecording);
  $('captureBack').addEventListener('click', () => { if (!state.busy) state.media ? review() : home(); });
  $('retake').addEventListener('click', () => { state.sent = false; $('useMedia').disabled = false; prepareCapture(state.media?.mode || state.mode); });
  $('reviewHome').addEventListener('click', home);
  $('useMedia').addEventListener('click', useMedia);
  $('errorRetry').addEventListener('click', () => { if (!state.busy && state.retry) state.retry(); });
  $('errorBack').addEventListener('click', () => state.media ? review() : state.user ? prepareCapture(state.mode) : home());
  window.addEventListener('message', event => {
    if (!embedded || event.origin !== location.origin || event.source !== window.parent || event.data?.type !== 'spineinsight-terminal-capture-error') return;
    state.sent = false;
    for (const id of ['useMedia', 'retake', 'reviewHome', 'brandHome']) $(id).disabled = false;
    $('reviewMessage').textContent = typeof event.data.message === 'string' ? event.data.message.slice(0, 300) : '未能交给工作台，请重试。';
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkStatus(); });
  window.addEventListener('beforeunload', () => { stopPreview(); if (state.media?.url) URL.revokeObjectURL(state.media.url); });
  if (!previewOnly) setInterval(checkStatus, 1500);
  setInterval(renderHealth, 450);
  bootstrap();
})();
