/* Terminal presentation adapter for the existing, authenticated workspaces.
 * Move original nodes; never copy business controls, replace their listeners,
 * request data, or infer a successful assessment from presentation state.
 */
(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const mark = (node, ...classes) => {
    if (node) node.classList.add(...classes);
    return node;
  };
  const panelFor = id => byId(id)?.closest('.ms-panel');

  function action(label, handler, primary = false) {
    const button = make('button', `ms-button tui-action${primary ? ' tui-action-primary' : ''}`, label);
    button.type = 'button';
    button.addEventListener('click', handler);
    return button;
  }

  function disclosure(panel, label, name, badge) {
    const details = make('details', `tui-disclosure tui-gait-${name}`);
    details.id = `tui-gait-${name}`;
    const summary = make('summary', 'tui-disclosure-summary');
    summary.append(make('span', 'tui-disclosure-title', label));
    if (badge) summary.append(badge);
    details.append(summary, panel);
    mark(panel, 'tui-disclosure-panel');
    return details;
  }

  function reveal(details) {
    details.open = true;
    details.scrollIntoView({block: 'nearest', behavior: 'auto'});
  }

  function refineGait() {
    const layout = document.querySelector('.gait-layout');
    const media = panelFor('gait-player');
    const result = panelFor('gait-result-label');
    const quality = panelFor('gait-quality-summary');
    const artifacts = panelFor('gait-artifacts');
    const review = panelFor('gait-review-notes');
    const setup = panelFor('gait-dropzone');
    const history = panelFor('gait-history');
    const reports = panelFor('gait-report');
    if (!layout || !media || !result || !quality || !artifacts || !review || !setup || !history || !reports) return false;
    if (layout.dataset.tuiWorkspace === 'true') return true;

    // Keep any future upstream panels reachable instead of silently discarding
    // them when the known layout is reorganized.
    const known = new Set([media, result, quality, artifacts, review, setup, history, reports]);
    const extraPanels = [...layout.querySelectorAll('.ms-panel')].filter(panel => !known.has(panel));
    layout.dataset.tuiWorkspace = 'true';
    mark(document.body, 'tui-workspace', 'tui-gait');
    mark(layout, 'tui-gait-layout');
    mark(document.querySelector('.ms-shell'), 'tui-gait-shell');
    const intro = mark(document.querySelector('.ms-heading'), 'tui-workspace-intro');
    if (intro?.querySelector('h1')) intro.querySelector('h1').textContent = '步态评估';

    const toolbar = make('div', 'tui-gait-toolbar');
    const tabs = make('div', 'tui-gait-tools-tabs');
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', '评估操作');
    const tools = make('div', 'tui-gait-tools');
    tools.hidden = true;
    // Keep moved panels connected while later lookups still resolve by ID.
    layout.append(tools);
    const panels = {new: setup, history};
    const tabButtons = {};
    let selectedTool = null;
    function showTool(name, forceOpen = false) {
      const opening = forceOpen || tools.hidden || selectedTool !== name;
      tools.hidden = !opening;
      selectedTool = opening ? name : null;
      for (const key of Object.keys(panels)) {
        panels[key].hidden = !opening || key !== name;
        tabButtons[key].setAttribute('aria-expanded', String(opening && key === name));
        tabButtons[key].classList.toggle('is-active', opening && key === name);
      }
    }
    for (const [name, label] of [['new', '新建评估'], ['history', '最近记录']]) {
      const panel = panels[name];
      panel.id ||= `tui-gait-tool-${name}`;
      panel.hidden = true;
      mark(panel, 'tui-gait-tool-panel', `tui-gait-tool-${name}`);
      const button = action(label, () => showTool(name));
      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-expanded', 'false');
      tabButtons[name] = button;
      tabs.append(button);
      tools.append(panel);
    }
    const primaryActions = make('div', 'tui-gait-primary-actions');
    // native-bridge owns this button and its camera dialog. Reparent the same
    // button so the capture-to-file callback is left untouched.
    const camera = setup.querySelector('.terminal-camera-button');
    if (camera) primaryActions.append(mark(camera, 'tui-gait-camera-action'));
    primaryActions.append(mark(byId('gait-start'), 'tui-gait-start'));
    toolbar.append(tabs, primaryActions);

    const status = make('div', 'tui-gait-status');
    for (const id of ['gait-file-name', 'gait-progress-wrap', 'gait-message']) {
      const node = byId(id);
      if (node) status.append(node);
    }
    // Upload/progress errors stay outside the collapsible setup panel.
    // Its remaining nodes include the actual case selector and run settings.
    const stage = make('div', 'tui-gait-stage');
    layout.append(stage);
    mark(media, 'tui-gait-media');
    mark(result, 'tui-gait-result');
    stage.append(media, result);
    mark(byId('gait-player'), 'tui-gait-player');
    mark(media.querySelector('.gait-controls'), 'tui-gait-playback');
    mark(byId('gait-placeholder')?.querySelector('.ms-empty-symbol'), 'tui-decoration');

    const qualityDetails = disclosure(quality, '采集与处理质量', 'quality', byId('gait-quality-state'));
    const artifactDetails = disclosure(artifacts, '过程与成果', 'artifacts');
    const reviewDetails = disclosure(review, '复核与归档', 'review', byId('gait-review-state'));
    const reportDetails = disclosure(reports, '报告与交接', 'reports');
    const detailStack = make('div', 'tui-gait-detail-stack');
    detailStack.append(qualityDetails, artifactDetails, reviewDetails, reportDetails, ...extraPanels);
    const resultActions = make('div', 'tui-gait-result-actions');
    const qualityAction = action('质量详情', () => reveal(qualityDetails));
    qualityAction.setAttribute('aria-controls', qualityDetails.id);
    const reviewAction = action('复核与归档', () => reveal(reviewDetails), true);
    reviewAction.setAttribute('aria-controls', reviewDetails.id);
    // This is navigation only. The original save/archive controls retain their
    // real disabled state, multi-person guard, request and error handling.
    resultActions.append(qualityAction, reviewAction);
    result.append(resultActions);

    // Device details may be lengthy. Keep the actual runtime node available
    // without putting GPU implementation details in the principal result.
    const runtime = byId('gait-runtime');
    if (runtime) {
      const runtimeDetails = make('details', 'tui-gait-runtime-details');
      runtimeDetails.append(make('summary', '', '计算设备详情'));
      runtime.before(runtimeDetails);
      runtimeDetails.append(runtime);
    }
    // None of the error/status, target selection or CPU retry nodes are moved
    // into a closed disclosure; the current business code still controls them.
    layout.replaceChildren(toolbar, status, stage, tools, detailStack);

    byId('gait-file')?.addEventListener('change', () => {
      if (!byId('gait-start').disabled) showTool('new', true);
    });
    byId('gait-dropzone')?.addEventListener('drop', () => {
      if (!byId('gait-start').disabled) showTool('new', true);
    });
    byId('gait-select-target')?.addEventListener('click', () => {
      showTool('new', true);
      byId('gait-track-id')?.focus({preventScroll: true});
      tools.scrollIntoView({block: 'nearest', behavior: 'auto'});
    });
    document.querySelectorAll('[data-audience]').forEach(button => {
      button.addEventListener('click', () => {
        if (button.dataset.audience === 'doctor') qualityDetails.open = true;
      });
    });
    // Respond only to the real progress node becoming visible. This does not
    // create progress values, submit a request or infer completion.
    const progress = byId('gait-progress-wrap');
    if (progress && typeof MutationObserver !== 'undefined') {
      let previousHidden = progress.hidden;
      const syncProgress = () => {
        if (previousHidden && !progress.hidden && selectedTool) showTool(selectedTool);
        previousHidden = progress.hidden;
      };
      const observer = new MutationObserver(syncProgress);
      const observe = () => {
        syncProgress();
        observer.observe(progress, {attributes: true, attributeFilter: ['hidden']});
      };
      observe();
      window.addEventListener('pagehide', () => observer.disconnect());
      window.addEventListener('pageshow', event => { if (event.persisted) observe(); });
    }
    return true;
  }

  function refinePersonal() {
    const rgb = byId('panel-personal-rgb');
    const sidebar = rgb?.closest('aside');
    const layout = sidebar?.parentElement;
    const main = layout?.querySelector('main');
    const summary = byId('personal-result-source')?.closest('section');
    if (!layout || !sidebar || !main || !summary) return false;
    if (layout.dataset.tuiWorkspace === 'true') return true;
    layout.dataset.tuiWorkspace = 'true';
    mark(document.body, 'tui-workspace', 'tui-personal');
    mark(layout, 'tui-personal-layout');
    mark(sidebar, 'tui-personal-controls');
    mark(main, 'tui-personal-view');
    mark(main.firstElementChild, 'tui-personal-stage');
    mark(summary, 'tui-personal-summary');
    summary.setAttribute('aria-label', '检测摘要');
    // The result values and provenance are still updated by personalApp on
    // exactly the same nodes. Nothing is manufactured for an empty result.
    layout.append(summary);
    const status = byId('personal-status');
    if (status) {
      mark(status, 'tui-personal-status');
      status.setAttribute('role', 'status');
      layout.append(status);
    }
    mark(sidebar.querySelector('[role="tablist"]'), 'tui-personal-tabs');
    for (const [id,label] of [['tab-personal-rgb','体表'],['tab-personal-dr','DR 影像'],['tab-personal-video','步态']]) { if(byId(id))byId(id).textContent=label; }
    if(sidebar.querySelector('h1'))sidebar.querySelector('h1').textContent='影像评估';
    mark(sidebar.firstElementChild, 'tui-personal-intro');
    for (const id of ['panel-personal-rgb', 'panel-personal-dr', 'panel-personal-video']) mark(byId(id), 'tui-personal-input-panel');
    for (const id of ['rgb-dropzone', 'dr-dropzone', 'video-dropzone']) {
      const dropzone = mark(byId(id), 'tui-personal-dropzone');
      const decoration = dropzone?.firstElementChild;
      if (decoration?.tagName === 'DIV' && decoration.querySelector('i')) mark(decoration, 'tui-decoration');
    }
    for (const id of ['btn-personal-rgb-analyze', 'btn-personal-dr-analyze']) mark(byId(id), 'tui-personal-analyze');
    for (const id of ['personal-placeholder', 'personal-image-grid', 'personal-progress-overlay']) mark(byId(id), `tui-${id}`);
    mark(byId('personal-stage-title')?.parentElement, 'tui-personal-stage-heading');
    mark(byId('personal-main-image')?.parentElement, 'tui-personal-image-viewer');
    mark(byId('personal-sub-image')?.parentElement, 'tui-personal-image-viewer');
    const placeholderIcon = byId('personal-placeholder')?.querySelector('.fa-spine');
    mark(placeholderIcon?.parentElement, 'tui-decoration');
    sidebar.querySelectorAll('.terminal-camera-button').forEach(button => mark(button, 'tui-personal-camera-action'));
    // The existing video tab already routes to the independent gait worker.
    // Capture phase also supports older deployed personal-app.js versions;
    // retain the original button and listener while preventing the obsolete
    // disabled video panel from being selected on the terminal.
    const videoTab = byId('tab-personal-video');
    videoTab?.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      const destination = new URL('/gait-workspace.html', location.href);
      const caseId = new URL(location.href).searchParams.get('case_id');
      if (caseId) destination.searchParams.set('case_id', caseId);
      destination.searchParams.set('mode', 'real');
      location.assign(destination.pathname + destination.search);
    }, true);
    return true;
  }

  function boot() {
    // In particular, do not touch login/register or shared authentication UI.
    if (!document.body?.classList.contains('terminal-refined')) return;
    try {
      // The native responsive workspaces already support touch. Keep the
      // capture/file receivers in place, and preserve the older PC fallback.
      if (byId('chrome') && byId('content')) {
        if (location.pathname === '/gait-workspace.html' && !byId('gait-dropzone')) throw new Error('Gait import unavailable');
        if (location.pathname === '/personal-workspace.html' && !byId('rgb-dropzone')) throw new Error('Image import unavailable');
        window.SpineTerminalBoot?.ready('workspace');
        return;
      }
      if (location.pathname === '/gait-workspace.html' && !refineGait()) throw new Error('Gait workspace layout unavailable');
      if (location.pathname === '/personal-workspace.html' && !refinePersonal()) throw new Error('Image workspace layout unavailable');
      window.SpineTerminalBoot?.ready('workspace');
    } catch (error) { window.SpineTerminalBoot?.fail(); console.error('Terminal workspace initialization failed', error); }
  }
  if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', boot, {once: true});
  else boot();
})();
