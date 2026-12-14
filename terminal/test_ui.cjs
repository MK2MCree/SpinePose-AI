"use strict";
// Capture component regression tests. In-memory DOM/HTTP/media stubs only;
// no camera, network, account secrets or media files are created.
// Run: node terminal/test_ui.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
const markup = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const domIds = new Set([...markup.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
for (const m of source.matchAll(/\$\('([^']+)'\)/g)) assert.ok(domIds.has(m[1]), `Missing DOM node: ${m[1]}`);
assert.ok(!source.includes('/api/rgb'), 'capture must not run its own image analysis');
assert.ok(!source.includes('/api/gait/jobs'), 'capture must hand video to the existing gait workspace');
assert.ok(!source.includes('localStorage'), 'capture must not persist credentials or media');
assert.match(markup, /\/brand\/lockup-light\.png/);
assert.match(markup, /\/terminal\/capture\.js/);

function harness({embedded = true, mode = 'rgb', authenticated = true} = {}) {
  let time = 1000, seq = 0, token = 'session-1', invalidTokens = 0, offline = false;
  let recording = {id: null, state: 'idle', durationSeconds: 0};
  const timers = new Map(), nodes = new Map(), calls = [], messages = [], redirects = [], urls = new Set();
  class Element {
    constructor(id = '') { this.id = id; this.hidden = false; this.disabled = false; this.dataset = {}; this.events = {}; this.children = []; this.textContent = ''; this.attrs = {}; this.classList = {toggle() {}}; }
    addEventListener(k, f) { this.events[k] = f; }
    removeAttribute(k) { delete this.attrs[k]; if (k === 'src') this._src = ''; }
    setAttribute(k, v) { this.attrs[k] = v; }
    replaceChildren(...items) { this.children = items; }
    pause() {} load() {}
    set src(v) { this._src = v; if (this.id === 'liveFrame') setImmediate(() => this.onload?.()); }
    get src() { return this._src; }
  }
  for (const id of domIds) nodes.set(id, new Element(id));
  const screens = ['loading', 'capture', 'review', 'processing', 'error'].map(name => { const e = new Element(); e.dataset.screen = name; return e; });
  const response = (data, status = 200) => ({ok: status >= 200 && status < 300, status, json: async () => data});
  const binary = type => ({ok: true, status: 200, blob: async () => new Blob(['stub'], {type})});
  const snapshot = () => ({camera: {online: !offline, frames: 123, ageSeconds: offline ? 20 : .1}, recording: {...recording}, backend: {online: !offline, ready: !offline}});
  const windowEvents = {};
  const win = {addEventListener(type, listener) { windowEvents[type] = listener; }, scrollTo() {}};
  win.parent = embedded ? {postMessage: (message, origin) => messages.push({message, origin})} : win;
  const context = {
    Blob, URLSearchParams, AbortController, TypeError, performance: {now: () => time},
    URL: class extends URL { static createObjectURL() { const u = `blob:mock-${++seq}`; urls.add(u); return u; } static revokeObjectURL(u) { urls.delete(u); } },
    location: {origin: 'http://terminal.test', search: `?mode=${mode}${embedded ? '&embed=1' : ''}`, assign: target => redirects.push(target)},
    window: win,
    document: {body: {classList: {toggle() {}}}, head: {append() {}}, hidden: false, getElementById: id => { assert.ok(nodes.has(id), id); return nodes.get(id); }, createElement: () => new Element(), addEventListener() {}, querySelectorAll: selector => selector === '[data-screen]' ? screens : []},
    setTimeout: (f, ms) => { const id = ++seq; timers.set(id, {f, at: time + ms}); return id; }, clearTimeout: id => timers.delete(id), setInterval() {},
    fetch: async (route, options = {}) => {
      calls.push({route, options});
      if (route === '/terminal/session') { token = `session-${calls.filter(c => c.route === route).length + 1}`; return response({token}); }
      if (route === '/api/auth/me') return authenticated ? response({user: {id: 'mock-user', username: 'mock-user'}}) : response({error: 'login_required'}, 401);
      if (route === '/terminal/status') return response(snapshot());
      if (route === '/camera/frame.jpg') return offline ? response({error: 'camera_offline'}, 503) : binary('image/jpeg');
      if (options.method === 'POST' && invalidTokens > 0) { invalidTokens--; return response({error: 'invalid_token'}, 403); }
      if (offline) throw new TypeError('offline');
      if (route === '/camera/snapshot') return binary('image/jpeg');
      if (route === '/camera/record/start') { recording = {id: 'mock-record', state: 'preparing', durationSeconds: 0}; return response(recording, 202); }
      if (route === '/camera/record/stop') { recording = {...recording, state: 'ready', durationSeconds: 5}; return response(recording); }
      if (route === '/camera/record/mock-record.mp4') return binary('video/mp4');
      if (route === '/camera/record/discard') { assert.equal(JSON.parse(options.body).id, 'mock-record'); recording = {id: null, state: 'idle'}; return response(recording); }
      throw Error(`Unexpected route ${route}`);
    }
  };
  const testSource = source.replace(/  bootstrap\(\);\s*\}\)\(\);\s*$/, '  window.test = {state, bootstrap, capture, review, prepareCapture, useMedia, home, request, renderHealth, stopPreview, stopRecording, humanize};\n})();');
  assert.notEqual(testSource, source, 'test instrumentation must match startup');
  vm.runInNewContext(testSource, context, {filename: 'capture.js'});
  const api = win.test;
  const settle = () => new Promise(setImmediate);
  async function tick(ms) {
    time += ms;
    if (mode !== 'preview' && !offline && api.state.view === 'capture') { api.state.status = snapshot(); api.state.statusAt = time; api.state.frameAt = time; }
    for (const [id, timer] of [...timers]) if (timer.at <= time) { timers.delete(id); timer.f(); }
    await settle(); await settle();
  }
  return {api, nodes, calls, messages, redirects, urls, settle, tick, snapshot, document: context.document, view: () => api.state.view,
    parentMessage(data, origin = 'http://terminal.test', fromParent = true) { windowEvents.message?.({data, origin, source: fromParent ? win.parent : {}}); },
    setOffline(v) { offline = v; }, rejectToken(n = 1) { invalidTokens = n; }, setRecording(v) { recording = v; },
    async ready() { await api.bootstrap(); await settle(); await settle(); await tick(120); },
    shutdown() { api.state.view = 'closed'; api.stopPreview(); }
  };
}

(async () => {
  const photo = harness();
  await photo.ready();
  assert.equal(photo.view(), 'capture');
  assert.equal(photo.api.state.mode, 'rgb');
  assert.match(photo.nodes.get('guideList').children[0].textContent, /侧身/);
  photo.rejectToken();
  const shot = photo.api.capture();
  await photo.tick(1000); await photo.tick(1000); await photo.tick(1000); await shot;
  assert.equal(photo.view(), 'review');
  assert.equal(photo.nodes.get('useMedia').textContent, '使用照片');
  assert.equal(photo.calls.filter(c => c.route === '/camera/snapshot').length, 2, 'only invalid_token may replay the mutation');
  assert.equal(photo.calls.filter(c => c.route === '/terminal/session').length, 2);
  const retained = photo.api.state.media;
  photo.setOffline(true);
  await assert.rejects(photo.api.request('/camera/snapshot', {method: 'POST'}), /连接已中断/);
  assert.equal(photo.api.state.media, retained, 'failed requests retain the captured blob');
  assert.equal(photo.calls.filter(c => c.route === '/camera/snapshot').length, 3, 'network error must not replay');
  photo.api.useMedia();
  assert.equal(photo.messages[0].origin, 'http://terminal.test');
  assert.equal(photo.messages[0].message.type, 'spineinsight-terminal-capture');
  assert.equal(photo.messages[0].message.mode, 'rgb');
  assert.equal(photo.messages[0].message.blob, retained.blob);
  assert.equal(photo.api.state.media, retained, 'handoff retains media until the parent closes');
  photo.parentMessage({type: 'spineinsight-terminal-capture-error', message: 'spoof'}, 'http://other.test');
  assert.equal(photo.api.state.sent, true, 'ignore cross-origin messages');
  photo.parentMessage({type: 'spineinsight-terminal-capture-error', message: 'spoof'}, 'http://terminal.test', false);
  assert.equal(photo.api.state.sent, true, 'ignore other same-origin frames');
  photo.parentMessage({type: 'spineinsight-terminal-capture-error', message: '上传失败，请重试。'});
  assert.equal(photo.api.state.sent, false);
  assert.equal(photo.nodes.get('useMedia').disabled, false);
  assert.equal(photo.nodes.get('reviewMessage').textContent, '上传失败，请重试。');
  assert.equal(photo.api.state.media, retained);
  photo.shutdown();

  const gait = harness({mode: 'gait'});
  await gait.ready();
  const movie = gait.api.capture();
  await gait.tick(1000); await gait.tick(1000); await gait.tick(1000);
  assert.match(gait.nodes.get('capturePrompt').textContent, /准备录像/);
  assert.equal(gait.nodes.get('recordIndicator').hidden, true);
  assert.equal(gait.nodes.get('stopRecording').hidden, false, 'preparing can be stopped');
  gait.setRecording({id: 'mock-record', state: 'recording', durationSeconds: 5});
  await gait.tick(650);
  assert.equal(gait.nodes.get('recordIndicator').hidden, false);
  await gait.api.stopRecording();
  await gait.tick(650); await movie; await gait.settle();
  assert.equal(gait.view(), 'review');
  assert.equal(gait.nodes.get('useMedia').textContent, '使用视频');
  assert.equal(gait.calls.filter(c => c.route === '/camera/record/stop').length, 1);
  assert.equal(gait.calls.filter(c => c.route === '/camera/record/discard').length, 1);
  gait.api.useMedia();
  assert.equal(gait.messages[0].message.mode, 'gait');
  assert.equal(gait.messages[0].message.blob.type, 'video/mp4');
  gait.shutdown();

  const lost = harness();
  await lost.ready();
  lost.setOffline(true); lost.api.state.status = lost.snapshot(); lost.api.renderHealth();
  assert.equal(lost.nodes.get('cameraMask').hidden, false, 'stale preview must be covered');
  assert.equal(lost.nodes.get('captureAction').disabled, true);
  lost.api.home();
  assert.equal(lost.messages.at(-1).message.type, 'spineinsight-terminal-capture-cancel');
  lost.shutdown();

  const guest = harness({embedded: false, authenticated: false});
  await guest.ready();
  assert.match(guest.redirects[0], /^\/login\.html\?next=/);
  assert.match(decodeURIComponent(guest.redirects[0]), /\/terminal\/camera\?mode=rgb/);
  guest.shutdown();
  const monitor = harness({embedded: false, authenticated: false, mode: 'preview'});
  monitor.setOffline(true);
  await monitor.ready();
  assert.equal(monitor.view(), 'capture');
  assert.equal(monitor.nodes.get('cameraMask').hidden, false);
  assert.equal(monitor.document.title, '终端摄像头实时预览');
  monitor.setOffline(false);
  await monitor.tick(850);
  assert.equal(monitor.nodes.get('cameraMask').hidden, true);
  assert.equal(monitor.document.title, '终端摄像头实时预览 · 已显示画面');
  assert.equal(monitor.nodes.get('captureAction').hidden, true);
  await monitor.api.capture();
  monitor.setOffline(true);
  await monitor.tick(150);
  assert.equal(monitor.nodes.get('cameraMask').hidden, false);
  // Both the HTML and the running monitor must be independent of the PC gateway.
  for (const resource of markup.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
    assert.ok(resource[1].startsWith('/terminal/') || resource[1].startsWith('data:'), resource[1]);
  }
  assert.deepEqual([...new Set(monitor.calls.map(c => c.route))], ['/camera/frame.jpg']);
  assert.deepEqual(monitor.redirects, []);
  monitor.nodes.get('captureBack').events.click();
  assert.deepEqual(monitor.redirects, ['/health-home.html']);
  monitor.shutdown();
  const standalone = harness({embedded: false});
  await standalone.ready(); standalone.api.home();
  assert.equal(standalone.redirects[0], '/health-home.html');
  standalone.shutdown();

  const bounded = harness(); await bounded.ready(); bounded.rejectToken(2);
  await assert.rejects(bounded.api.request('/camera/snapshot', {method: 'POST'}), /会话已过期/);
  assert.equal(bounded.calls.filter(c => c.route === '/camera/snapshot').length, 2, 'token recovery stops after one retry');
  assert.match(bounded.api.humanize('recording_frame_count_invalid'), /重新录制/);
  bounded.shutdown();
  for (const harness of [photo, gait, lost, bounded]) for (const call of harness.calls.filter(c => c.options.method === 'POST')) assert.ok(call.options.headers['X-Terminal-Token']);
  console.log('PASS: brand/DOM contract; direct camera startup; photo countdown; one-shot token refresh; no timeout/network replay; media retention; same-origin photo/video handoff; preparing/recording/stop/discard; stale overlay; cancel; official-login redirect; standalone return; Chinese errors.');
})().catch(error => { console.error(error); process.exitCode = 1; });
