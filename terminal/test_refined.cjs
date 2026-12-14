'use strict';
// Browser-history and request-order regressions, with synthetic responses only.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, 'public/refined.js'), 'utf8');
const instrumented = source.replace(/  if\(document.readyState!==[^\n]*\n/, '  window.test = {watchHealth, home};\n');
assert.notEqual(source, instrumented);
const settle = () => new Promise(setImmediate);

function harness() {
  const listeners = target => {
    const events = new Map();
    target.addEventListener = (name, listener) => {
      if (!events.has(name)) events.set(name, []);
      events.get(name).push(listener);
    };
    target.emit = (name, event = {}) => events.get(name)?.forEach(listener => listener(event));
    return target;
  };
  const ids = new Map(), calls = [], intervals = new Map(), timeouts = new Map();
  let timerId = 0, homeRoot;
  class Element {
    constructor(tag = 'div') {
      this.tagName = tag.toUpperCase(); this.children = []; this.dataset = {};
      this.isConnected = true; this.textContent = ''; this.classList = {add() {}};
    }
    set innerHTML(value) {
      for (const [,id] of value.matchAll(/id="([^"]+)"/g)) ids.set(id, new Element('button'));
    }
    setAttribute() {}
    append(...nodes) { this.children.push(...nodes); }
    replaceChildren(...nodes) { this.children.forEach(node => { node.isConnected = false; }); this.children = nodes; }
    before(node) { homeRoot = node; }
  }
  const original = new Element('main');
  const document = listeners({hidden: false, body: new Element('body'),
    createElement: tag => new Element(tag),
    querySelector: selector => selector === '.hub' ? original : ids.get(selector.slice(1))});
  const window = listeners({MindSpineCaseContext: {setCaseId() { throw Error('Stale workspace attempted to select a case'); }}});
  const context = {
    document, window, URL, URLSearchParams, AbortController,
    location: {pathname: '/health-home.html', href: 'http://terminal.test/health-home.html?mode=real', search: '?mode=real'},
    fetch: (url, options = {}) => new Promise((resolve, reject) => {
      // Deliberately allow a response after abort to verify generation guards.
      calls.push({url, options, resolve: data => resolve({ok: true, json: async () => data}), reject});
    }),
    setInterval: (fn, ms) => { intervals.set(++timerId, {fn, ms}); return timerId; },
    clearInterval: id => intervals.delete(id),
    setTimeout: (fn, ms) => { timeouts.set(++timerId, {fn, ms}); return timerId; },
    clearTimeout: id => timeouts.delete(id),
  };
  vm.runInNewContext(instrumented, context, {filename: 'refined.js'});
  return {window, document, calls, intervals, timeouts, root: () => homeRoot,
    node: () => new Element(), api: window.test};
}

(async () => {
  const h = harness(), node = h.node();
  h.api.watchHealth(node);
  assert.equal(h.calls.length, 1);
  assert.equal(h.intervals.size, 1);
  const first = h.calls[0];
  [...h.intervals.values()][0].fn();
  assert.equal(h.calls.length, 1, 'a slow request must not create overlapping polls');
  h.window.emit('pagehide', {persisted: true});
  assert.equal(first.options.signal.aborted, true);
  assert.equal(h.intervals.size, 0);
  h.window.emit('pageshow', {persisted: true});
  assert.equal(h.calls.length, 2, 'history restore immediately rechecks device state');
  assert.equal(h.intervals.size, 1);
  h.window.emit('pageshow', {persisted: true});
  assert.equal(h.calls.length, 2, 'restore does not duplicate a pending poll or interval');
  h.calls[1].resolve({camera: {online: false}, backend: {ready: true}});
  await settle();
  assert.equal(node.textContent, '相机未连接');
  first.resolve({camera: {online: true, ageSeconds: .1}, backend: {ready: true}});
  await settle();
  assert.equal(node.textContent, '相机未连接', 'late pre-navigation response cannot restore stale connected state');
  h.document.hidden = true;
  h.document.emit('visibilitychange');
  assert.equal(h.intervals.size, 0);
  h.document.hidden = false;
  h.document.emit('visibilitychange');
  assert.equal(h.calls.length, 3);
  const current = h.calls.at(-1);
  const timeout = [...h.timeouts.values()].find(timer => timer.ms === 8000);
  timeout.fn();
  assert.equal(current.options.signal.aborted, true, 'hung read-only status requests have a deadline');
  current.reject(Error('Aborted'));
  await settle();
  assert.equal(node.textContent, '设备连接中断');
  [...h.intervals.values()][0].fn();
  assert.equal(h.calls.length, 4, 'a timeout releases the request slot for recovery');
  h.window.emit('pagehide');

  const denied = harness();
  const opening = denied.api.home();
  const workspace = denied.calls.find(call => call.url.endsWith('/workspace'));
  assert.ok(workspace);
  denied.window.emit('spineinsight:case-access-state', {detail: {state: 'denied'}});
  assert.equal(denied.root().children[0].textContent, '检查访问受限');
  workspace.resolve({workspace: {case: {id: 'stale-case', title: 'Stale title'}, gait_jobs: [], legacy_timeline: []}});
  await opening;
  assert.equal(denied.root().children[0].textContent, '检查访问受限', 'a late workspace response cannot overwrite access revocation');
  assert.equal(denied.intervals.size, 0);

  const workspaceSource = fs.readFileSync(path.join(__dirname, 'public/workspace-ui.js'), 'utf8');
  for (const pathname of ['/gait-workspace.html', '/personal-workspace.html']) {
    let failed = 0, ready = 0;
    vm.runInNewContext(workspaceSource, {
      document: {readyState: 'complete', body: {classList: {contains: () => true}},
        getElementById: () => null, querySelector: () => null},
      location: {pathname}, console: {error() {}},
      window: {SpineTerminalBoot: {ready: () => ready++, fail: () => failed++}},
    });
    assert.equal(failed, 1, `${pathname}: missing upstream layout must show the recoverable loading error`);
    assert.equal(ready, 0, `${pathname}: never reveal a legacy workspace when adaptation did not complete`);
  }
  console.log('PASS: single status poll, abort/resume across history and visibility, late-response suppression, timeout recovery, workspace access race, no legacy layout on DOM mismatch.');
})().catch(error => { console.error(error); process.exitCode = 1; });
