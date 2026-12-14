/* Phone-triggered capture notices and the handoff to the existing clinical importers. */
(() => {
  'use strict';
  const query = new URLSearchParams(location.search);
  const preview = location.pathname === '/terminal/camera';
  if ((preview && query.get('mode') !== 'preview') || window.top !== window.self ||
      query.get('demo') === '1' || query.get('mode') === 'demo') return;

  const base = '/terminal/remote/';
  const names = /^\d{8}-\d{6}-[a-f0-9]{12}\.(jpg|mp4)$/;
  const pendingKey = 'spineinsight.remoteImport';
  const loginKey = 'spineinsight.remoteLoginDestination';
  const notices = {
    photo_capturing: '手机已触发拍照，正在保存照片…', photo_saved: '手机拍摄的照片已保存',
    photo_failed: '遥控拍照失败，请在手机查看原因。', record_preparing: '手机已开始录像，正在准备编码…',
    recording: '手机遥控录像中', record_stop_requested: '收到停止录像指令，正在整理视频…',
    record_processing: '录像结束，正在保存视频…', record_saved: '手机录制的视频已保存',
    record_failed: '遥控录像失败，请在手机查看原因。'
  };
  const errors = {
    phone_not_bound: '请输入手机端显示的六位授权码。', invalid_link_code: '授权码无效或已过期，请查看手机上的当前授权码。',
    bind_rate_limited: '尝试次数过多，请稍后再试。', media_not_found: '未找到这份素材，请重新选择。',
    clinical_login: '导入检查前请先登录工作台。', clinical_offline: '工作台暂时无法连接。仍可在这里预览或下载原件。',
    context_changed: '当前账号或检查已变更，请重新选择素材。', import_failed: '导入未完成，请检查当前检查并重试。',
    invalid_media: '素材内容与文件信息不符，请重新选择。'
  };
  function make(tag, text, cls) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }
  function button(text, handler, cls) {
    const el = make('button', text, cls); el.type = 'button'; el.addEventListener('click', handler); return el;
  }
  const dialog = make('dialog', '', 'remote-library');
  dialog.setAttribute('aria-label', '终端素材库');
  const header = make('header'), body = make('div', '', 'remote-library-body'), message = make('p', '', 'remote-message');
  message.setAttribute('role', 'status');
  header.append(make('h2', '终端素材库'), button('关闭', () => dialog.close()));
  dialog.append(header, body, message);
  const bar = make('div', '', 'remote-capture-bar');
  const status = make('span', '', 'remote-capture-status');
  status.setAttribute('role', 'status');
  let displayedSaved = null;
  const savedAction = button('', () => { if (displayedSaved) void openSaved(displayedSaved); }, 'remote-picker-button');
  savedAction.hidden = true;
  bar.append(status, savedAction, button('终端素材库', () => openLibrary(), 'remote-picker-button'));

  let token = '', version = 0, aborter, objectUrl, filter, listActive = false;
  let pollId, polling = false, boot = '', seq = 0, lastMessage = '', expires = 0, eventTimer = null;
  const announcements = [];
  let refreshVisibleList = null;
  function resetView() {
    ++version;
    aborter?.abort(); aborter = new AbortController();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = null; listActive = false; refreshVisibleList = null;
    body.replaceChildren(); message.textContent = '';
    return version;
  }
  dialog.addEventListener('close', resetView);

  async function session(refresh = false) {
    if (window.SpineInsightTerminalImport) return window.SpineInsightTerminalImport.session(refresh);
    if (token && !refresh) return token;
    const response = await fetch('/terminal/session', {cache: 'no-store'});
    if (!response.ok) throw Error('terminal_unavailable');
    token = (await response.json()).token;
    if (!token) throw Error('terminal_unavailable');
    return token;
  }
  async function request(path, options = {}, retry = true) {
    const response = await fetch(base + path, {...options, cache: 'no-store', credentials: 'same-origin',
      headers: {'X-Terminal-Token': await session(), ...(options.body ? {'Content-Type': 'application/json'} : {})}});
    if (response.ok) return response;
    const code = (await response.json().catch(() => ({}))).error || 'terminal_unavailable';
    if (code === 'invalid_token' && retry) {
      await session(true);
      return request(path, options, false);
    }
    throw Error(code);
  }
  function readable(error) { return errors[error?.message] || '连接终端素材库失败，请重试。'; }
  function showBind(initial, connected = showList) {
    const id = resetView();
    const form = make('form'), label = make('label', '手机素材码'), input = make('input');
    input.type = 'text'; input.inputMode = 'numeric'; input.maxLength = 6;
    input.pattern = '[0-9]{6}'; input.required = true; input.autocomplete = 'off';
    label.append(input);
    const submit = make('button', '连接素材库', 'remote-primary'); submit.type = 'submit';
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!/^[0-9]{6}$/.test(input.value) || submit.disabled) return;
      submit.disabled = true;
      try {
        await request('bind', {method: 'POST', body: JSON.stringify({code: input.value}), signal: aborter.signal});
        if (version === id) connected();
      } catch (error) { if (version === id) message.textContent = readable(error); }
      finally { if (version === id) submit.disabled = false; }
    });
    form.append(label, submit);
    body.append(make('p', '输入手机「终端控制」显示的六位码，查看用这部手机遥控终端拍摄的照片和视频。'), form);
    const pad = make('details'), keys = make('div', '', 'remote-keypad');
    pad.open = navigator.maxTouchPoints > 0 || (/Linux/.test(navigator.userAgent) && /Firefox/.test(navigator.userAgent));
    pad.append(make('summary', '数字键盘'), keys);
    for (const digit of ['1','2','3','4','5','6','7','8','9','清空','0','退格']) {
      keys.append(button(digit, () => {
        if (digit === '清空') input.value = '';
        else if (digit === '退格') input.value = input.value.slice(0, -1);
        else if (input.value.length < 6) input.value += digit;
      }));
    }
    body.append(pad);
    message.textContent = initial || ''; input.focus();
  }
  function valid(item) {
    return item && typeof item.name === 'string' && names.test(item.name) &&
      item.kind === (item.name.endsWith('.jpg') ? 'photo' : 'video') &&
      item.url === base + 'media/' + item.name && Number.isSafeInteger(item.size) &&
      item.size > 0 && item.size <= 60 * 1024 * 1024;
  }
  function addToolbar(...nodes) {
    const row = make('div', '', 'remote-tools'); row.append(...nodes); body.append(row); return row;
  }
  function openLibrary(kind) {
    filter = ['photo','video'].includes(kind) ? kind : '';
    if (!dialog.open) dialog.showModal();
    showList();
  }
  async function openSaved(saved) {
    if (!dialog.open) dialog.showModal();
    filter = saved.type === 'photo_saved' ? 'photo' : 'video';
    const id = resetView();
    message.textContent = '正在读取刚保存的素材…';
    try {
      const response = await request('saved/' + saved.boot + '/' + saved.id, {signal: aborter.signal});
      const item = await response.json();
      if (id !== version) return;
      if (!valid(item) || item.kind !== filter) throw Error('invalid_media');
      await review(item, true);
    } catch (error) {
      if (id !== version) return;
      if (error.message === 'phone_not_bound') showBind(undefined, () => openSaved(saved));
      else showList('无法读取这次拍摄的原件，提示可能已过期或来自其他手机。请在终端素材库中选择原件。');
    }
  }
  function showList(initial = '') {
    const id = resetView();
    const seen = new Set();
    let cursor = null, loading = false, refreshPending = false;
    listActive = true;
    const list = make('div', '', 'remote-file-list');
    const more = button('更早的素材', () => load(false)); more.hidden = true;
    const refresh = button('刷新', () => showList());
    addToolbar(make('strong', filter === 'photo' ? '照片' : filter === 'video' ? '视频' : '照片与视频'),
               refresh, button('断开素材库', async () => {
                 try {
                   await request('unbind', {method: 'POST', body: '{}', signal: aborter.signal});
                   if (id === version) showBind('已断开素材库。');
                 } catch (error) { if (id === version) message.textContent = readable(error); }
               }));
    body.append(list, more);
    async function load(firstPage) {
      if (loading) { if (firstPage) refreshPending = true; return; }
      loading = true; more.disabled = true;
      try {
        const suffix = firstPage || !cursor ? '' : '?before=' + encodeURIComponent(cursor);
        const r = await request('media' + suffix, {signal: aborter.signal});
        const page = await r.json();
        if (id !== version) return;
        if (!Array.isArray(page.items)) throw Error('invalid_media');
        const fresh = document.createDocumentFragment();
        for (const item of page.items) {
          if (!valid(item) || seen.has(item.name)) continue;
          seen.add(item.name);
          if (filter && filter !== item.kind) continue;
          const row = make('div', '', 'remote-file-row');
          const text = make('div');
          text.append(make('strong', item.name), make('small',
            (item.kind === 'photo' ? '照片' : '视频') + ' · ' + (item.size / 1048576).toFixed(1) + ' MB'));
          row.append(text, button('预览', () => review(item)),
                     button(useLabel(item), () => review(item, true), 'remote-primary'));
          fresh.append(row);
        }
        if (firstPage) list.prepend(fresh); else list.append(fresh);
        if (!firstPage || cursor === null) cursor = names.test(page.nextBefore || '') ? page.nextBefore : '';
        more.hidden = !cursor;
        message.textContent = (typeof initial === 'string' && initial) || (list.childElementCount ? '' :
          (cursor ? '本页没有匹配素材，可继续查看更早的素材。' : '终端尚无这部手机遥控拍摄的匹配素材。'));
      } catch (error) {
        if (id !== version) return;
        if (error.message === 'phone_not_bound') showBind(); else message.textContent = readable(error);
      } finally {
        loading = false; more.disabled = false;
        if (refreshPending && id === version) { refreshPending = false; void load(true); }
      }
    }
    refreshVisibleList = () => load(true);
    void load(true);
  }
  const useLabel = item => item.kind === 'photo' ? '＋体表影像' : '＋步态视频';
  async function getFile(item, signal) {
    const r = await request('media/' + item.name, {signal});
    const blob = await r.blob(), type = item.kind === 'photo' ? 'image/jpeg' : 'video/mp4';
    if (blob.type.split(';')[0] !== type || blob.size !== item.size) throw Error('invalid_media');
    return new File([blob], item.name, {type});
  }
  async function userId(signal) {
    let response;
    try { response = await fetch('/api/auth/me', {signal, cache: 'no-store', credentials: 'same-origin'}); }
    catch { throw Error('clinical_offline'); }
    if (response.status === 401 || response.status === 403) throw Error('clinical_login');
    if (!response.ok) throw Error('clinical_offline');
    const id = (await response.json()).user?.id;
    if (typeof id !== 'string' || !id) throw Error('clinical_login');
    return id;
  }
  const targetFor = item => item.kind === 'photo' ? '/personal-workspace.html' : '/gait-workspace.html';
  const currentCase = () => new URL(location.href).searchParams.get('case_id') || '';
  function prepareNavigation(item, user) {
    const target = new URL(targetFor(item), location.origin);
    const caseId = currentCase();
    target.searchParams.set('mode', 'real');
    if (caseId) target.searchParams.set('case_id', caseId);
    const ticket = crypto.randomUUID();
    target.hash = 'remote-import=' + ticket;
    sessionStorage.setItem(pendingKey, JSON.stringify({ticket, user, caseId, item, time: Date.now()}));
    location.assign(target.href);
  }
  async function review(item, immediate = false, intent = null) {
    const id = resetView();
    const signal = aborter.signal;
    message.textContent = '正在读取素材…';
    addToolbar(button('返回素材库', showList), make('strong', item.name));
    let file;
    async function use(action) {
      if (action.disabled) return;
      action.disabled = true; message.textContent = '正在准备导入…';
      const caseId = currentCase();
      try {
        const user = await userId(signal);
        await request('media/' + item.name, {method: 'HEAD', signal});
        if (id !== version) return;
        if (caseId !== currentCase() || (intent && (intent.user !== user || (intent.caseId && intent.caseId !== caseId)))) {
          throw Error('context_changed');
        }
        const mode = item.kind === 'photo' ? 'rgb' : 'gait';
        if (window.SpineInsightTerminalImport?.accepts(mode)) {
          try { await window.SpineInsightTerminalImport.receive(mode, file); }
          catch { throw Error('import_failed'); }
          if (id !== version) return;
          dialog.close(); flash('已将' + (mode === 'rgb' ? '照片加入体表影像' : '视频加入步态评估') + '，请核对后开始分析。');
        } else if (location.pathname !== targetFor(item)) {
          prepareNavigation(item, user);
        } else { throw Error('import_failed'); }
      } catch (error) {
        if (id !== version) return;
        message.textContent = readable(error);
        if (error.message === 'clinical_login') {
          const login = make('a', '登录并打开' + (item.kind === 'photo' ? '体表影像' : '步态评估'));
          login.href = '/login.html';
          login.addEventListener('click', () => {
            // A new account selects its own case and file. Only remember which module to open.
            try { sessionStorage.setItem(loginKey, JSON.stringify({kind: item.kind, at: Date.now()})); } catch {}
          });
          message.append(' ', login, '，登录后请重新授权并选择素材。');
        }
        action.disabled = false;
      }
    }
    try {
      if (!valid(item)) throw Error('invalid_media');
      if (intent && (await userId(signal)) !== intent.user) throw Error('context_changed');
      file = await getFile(item, signal);
      if (id !== version) return;
      objectUrl = URL.createObjectURL(file);
      const media = make(item.kind === 'photo' ? 'img' : 'video');
      if (item.kind === 'photo') media.alt = '所选体表照片';
      else { media.controls = true; media.playsInline = true; media.preload = 'metadata'; }
      media.className = 'remote-media'; media.src = objectUrl; body.append(media);
      const download = make('a', '下载原件'); download.download = item.name; download.href = objectUrl;
      download.addEventListener('click', async event => {
        event.preventDefault();
        try {
          await request('media/' + item.name, {method: 'HEAD', signal});
          if (id !== version) return;
          const link = document.createElement('a'); link.href = objectUrl; link.download = item.name;
          document.body.append(link); link.click(); link.remove();
        } catch (error) { if (id === version) message.textContent = readable(error); }
      });
      const action = button(useLabel(item), () => use(action), 'remote-primary');
      addToolbar(download, action); message.textContent = '';
      if (immediate) await use(action);
    } catch (error) {
      if (id !== version) return;
      if (error.message === 'phone_not_bound') showBind(errors.phone_not_bound); else message.textContent = readable(error);
    }
  }
  function resumeIntent() {
    if (location.hash === '#terminal-library') {
      history.replaceState(history.state, '', location.pathname + location.search);
      openLibrary(location.pathname === '/gait-workspace.html' ? 'video' : 'photo');
      return;
    }
    const match = /^#remote-import=([\w-]+)$/.exec(location.hash);
    if (!match) return;
    history.replaceState(history.state, '', location.pathname + location.search);
    let intent;
    try {
      intent = JSON.parse(sessionStorage.getItem(pendingKey));
      sessionStorage.removeItem(pendingKey);
    } catch { return; }
    if (!intent || intent.ticket !== match[1] || !valid(intent.item) ||
        targetFor(intent.item) !== location.pathname || Date.now() - intent.time > 60000 ||
        (intent.caseId && intent.caseId !== currentCase())) return;
    dialog.showModal();
    void review(intent.item, true, intent);
  }
  async function resumeLogin() {
    if (location.pathname !== '/health-home.html') return;
    let next;
    try {
      next = JSON.parse(sessionStorage.getItem(loginKey));
      sessionStorage.removeItem(loginKey);
      if (!next || !['photo','video'].includes(next.kind) || Date.now() - next.at > 300000) return;
      await userId(AbortSignal.timeout(5000));
      location.replace(targetFor(next) + '?mode=real#terminal-library');
    } catch { /* The normal home/login page remains available. */ }
  }
  function flash(text) {
    lastMessage = text; expires = performance.now() + 9000; status.textContent = text;
  }
  function announceNext() {
    if (!announcements.length) { eventTimer = null; return; }
    const event = announcements.shift();
    flash(notices[event.type]);
    displayedSaved = ['photo_saved', 'record_saved'].includes(event.type) ? event : null;
    savedAction.hidden = !displayedSaved;
    if (displayedSaved) savedAction.textContent = event.type === 'photo_saved' ? '导入这张体表影像' : '导入这段步态视频';
    eventTimer = setTimeout(announceNext, 600);
  }
  // The Bluetooth monitor renders the board's elapsed time, never a local countdown.
  function showRemoteTime(state) {
    if (!preview) return;
    const recording = state?.recording === 'recording';
    const seconds = recording && Number.isFinite(state.elapsedSeconds) ? Math.max(0, Math.floor(state.elapsedSeconds)) : 0;
    const indicator = document.getElementById('recordIndicator');
    const timer = document.getElementById('recordTime');
    if (indicator) indicator.hidden = !recording;
    if (timer) timer.textContent = !state ? '—:—' : '00:' + String(seconds).padStart(2, '0');
  }
  async function poll() {
    clearTimeout(pollId);
    if (document.hidden || polling) return;
    polling = true;
    try {
      const r = await fetch(base + 'state?after=' + seq, {cache: 'no-store', signal: AbortSignal.timeout(4500)});
      if (!r.ok) throw Error();
      const state = await r.json();
      if (!Number.isSafeInteger(state.seq) || !Array.isArray(state.events)) throw Error();
      if (boot === state.boot) {
        const updates = state.events.filter(event => event.id > seq && Object.hasOwn(notices, event.type));
        announcements.push(...updates.map(event => ({id: event.id, type: event.type, boot: state.boot})));
        if (announcements.length > 6) announcements.splice(0, announcements.length - 6);
        if (eventTimer === null) announceNext();
        if (listActive && state.events.some(e => e.id > seq && ['photo_saved','record_saved'].includes(e.type))) {
          refreshVisibleList?.();
        }
      } else {
        clearTimeout(eventTimer); eventTimer = null; announcements.length = 0;
        displayedSaved = null; savedAction.hidden = true; lastMessage = ''; expires = 0;
      }
      boot = state.boot; seq = state.seq;
      showRemoteTime(state);
      let ongoing = '';
      if (state.recording === 'recording') ongoing = '手机遥控录像中 · ' + Math.floor(state.elapsedSeconds || 0) + ' 秒';
      if (state.recording === 'preparing') ongoing = notices.record_preparing;
      if (state.recording === 'processing') ongoing = notices.record_processing;
      const text = (eventTimer !== null && lastMessage) || ongoing || (performance.now() < expires ? lastMessage : '');
      if (status.textContent !== text) status.textContent = text;
    } catch { showRemoteTime(null); status.textContent = '遥控状态暂不可用'; }
    finally { polling = false; if (!document.hidden) pollId = setTimeout(poll, 1000); }
  }
  function mount() {
    document.body.append(dialog);
    const slot = preview ? document.querySelector('.action-bar') : document.querySelector('.si-topbar-end, .ms-topbar-end');
    if (slot) slot.prepend(bar); else { bar.classList.add('remote-floating'); document.body.append(bar); }
    window.addEventListener('terminal-remote-library', event => openLibrary(event.detail));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(pollId); clearTimeout(eventTimer); eventTimer = null; announcements.length = 0;
        boot = ''; seq = 0; lastMessage = ''; expires = 0; displayedSaved = null; savedAction.hidden = true;
        if (dialog.open) dialog.close();
      } else poll();
    });
    window.addEventListener('pagehide', () => { clearTimeout(pollId); if (dialog.open) dialog.close(); });
    window.addEventListener('pageshow', () => poll());
    void poll();
    void resumeIntent();
    void resumeLogin();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once: true});
  else mount();
})();
