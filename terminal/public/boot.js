/* Runs before page content: never paint a legacy layout during adaptation. */
(() => {
  'use strict';
  const root = document.documentElement;
  const completed = new Set();
  let failed = false, timer, navigationTimer;
  const complete = () => completed.has('page') && completed.has('workspace');
  function restore() {
    if (failed || !complete()) return;
    clearTimeout(navigationTimer);
    root.dataset.terminalPhase = 'ready';
    const title = document.getElementById('terminal-boot-title');
    if (title) title.textContent = '正在打开';
  }
  function fail() {
    if (root.dataset.terminalPhase === 'ready') return;
    failed = true;
    clearTimeout(timer);
    root.dataset.terminalPhase = 'error';
    const title = document.getElementById('terminal-boot-title');
    if (title) title.textContent = '页面未能打开，请重新加载';
  }
  window.SpineTerminalBoot = {
    ready(part) {
      if (failed) return;
      completed.add(part);
      if (!complete()) return;
      clearTimeout(timer);
      root.dataset.terminalPhase = 'ready';
      root.dataset.terminalReadyMs = String(Math.round(performance.now()));
    },
    fail
  };
  timer = setTimeout(fail, 12000);
  window.addEventListener('DOMContentLoaded', () => {
    // A failed stylesheet can arrive before the status element is parsed.
    if (failed) fail();
  }, {once: true});
  window.addEventListener('error', event => {
    const resource = event.target;
    if (resource?.tagName === 'SCRIPT' && /\/terminal\/(refined|workspace-ui)\.js/.test(resource.src || '') ||
        resource?.tagName === 'LINK' && /\/terminal\/(refined|utilities)\.css/.test(resource.href || '')) fail();
  }, true);
  // Give immediate feedback while the next document is fetched. Let the browser
  // own navigation/history; ignore downloads, anchors, new tabs and cancelled clicks.
  window.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target?.closest?.('a[href]');
    if (!link || link.hasAttribute('download') || link.target && link.target !== '_self') return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin || !destination.pathname.endsWith('.html') ||
        destination.pathname === location.pathname && destination.search === location.search) return;
    if (root.dataset.terminalPhase === 'leaving') { event.preventDefault(); return; }
    if (root.dataset.terminalPhase !== 'ready') return;
    root.dataset.terminalPhase = 'leaving';
    // A cancelled/failed browser navigation must not strand a usable page.
    navigationTimer = setTimeout(restore, 12000);
  });
  // Back-forward cache resumes the existing page. Do not rebuild it or leave
  // a transition layer over a restored live page.
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
})();
