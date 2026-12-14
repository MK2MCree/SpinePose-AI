/* Device integration for the existing SpineInsight pages. */
(() => {
  'use strict';
  document.documentElement.dataset.terminal = 'true';
  const deviceDisplay = /Linux/.test(navigator.userAgent) && /Firefox/.test(navigator.userAgent);
  const nativeFetch = window.fetch.bind(window);
  let token = '', pendingSession = null;
  function needsToken(value) {
    const url = new URL(value, location.href);
    return url.origin === location.origin && /^(\/api\/|\/camera\/|\/terminal\/keyboard\/)/.test(url.pathname);
  }
  async function session(refresh = false) {
    if (token && !refresh) return token;
    if (!pendingSession) {
      pendingSession = nativeFetch('/terminal/session', {credentials: 'same-origin', cache: 'no-store'})
        .then(async response => {
          const data = await response.json();
          if (!response.ok || !data.token) throw new Error('终端连接暂不可用，请稍后重试。');
          token = data.token;
          return token;
        }).finally(() => { pendingSession = null; });
    }
    return pendingSession;
  }
  window.fetch = async function(input, options) {
    const original = new Request(input, options);
    if (!needsToken(original.url)) return nativeFetch(original);
    const send = async refresh => {
      const headers = new Headers(original.headers);
      headers.set('X-Terminal-Token', await session(refresh));
      return nativeFetch(new Request(original.clone(), {headers}));
    };
    let response = await send(false);
    if (response.status === 403) {
      const error = await response.clone().json().catch(() => null);
      // Only an explicit rejection before execution is safe to retry.
      if (error?.error === 'invalid_token') response = await send(true);
    }
    return response;
  };

  // Keep native upload progress, response types, and cancellation for gait video.
  const xhrOpen = XMLHttpRequest.prototype.open;
  const xhrSend = XMLHttpRequest.prototype.send;
  const xhrAbort = XMLHttpRequest.prototype.abort;
  const requests = new WeakMap();
  XMLHttpRequest.prototype.open = function(method, url, async = true, ...rest) {
    requests.set(this, {url, async, cancelled: false});
    return xhrOpen.call(this, method, url, async, ...rest);
  };
  XMLHttpRequest.prototype.abort = function() {
    const request = requests.get(this);
    const waiting = request?.pending && !request.started && !request.cancelled;
    if (request) request.cancelled = true;
    const result = xhrAbort.call(this);
    if (waiting) {
      this.dispatchEvent(new ProgressEvent('abort'));
      this.dispatchEvent(new ProgressEvent('loadend'));
    }
    return result;
  };
  XMLHttpRequest.prototype.send = function(body) {
    const request = requests.get(this);
    if (!request || !needsToken(request.url)) return xhrSend.call(this, body);
    if (!request.async) throw new Error('终端上传需要异步请求。');
    if (request.pending) throw new DOMException('Request already sent', 'InvalidStateError');
    request.pending = true;
    session(true).then(value => {
      if (request.cancelled || requests.get(this) !== request) return;
      this.setRequestHeader('X-Terminal-Token', value);
      request.started = true;
      xhrSend.call(this, body);
    }).catch(() => {
      if (!request.cancelled) {
        this.dispatchEvent(new ProgressEvent('error'));
        this.dispatchEvent(new ProgressEvent('loadend'));
      }
    });
  };

  let notice, keyboardButton, lastField, keyboardVisible = false;
  let desiredKeyboard = false, keyboardWorker = null;
  function showMessage(message) {
    if (!notice) {
      notice = document.createElement('div');
      notice.className = 'terminal-native-message';
      notice.setAttribute('role', 'status');
      document.body.append(notice);
    }
    notice.textContent = message;
    notice.hidden = !message;
  }
  async function applyKeyboard(visible) {
    try {
      const controller = window.SpineInsightKeyboard;
      if (!controller) throw new Error('屏幕键盘正在载入，请稍后重试。');
      if (visible) await controller.show(lastField);
      else await controller.hide();
      setKeyboardVisible(controller.visible);
      showMessage('');
      if (visible && lastField?.isConnected) setTimeout(() => lastField.scrollIntoView({block: 'center', behavior: 'smooth'}), 300);
    } catch (error) { showMessage(error.message); }
  }
  function setKeyboardVisible(visible) {
    keyboardVisible = Boolean(visible);
    document.body.classList.toggle('terminal-keyboard-visible', keyboardVisible);
    keyboardButton?.setAttribute('aria-pressed', String(keyboardVisible));
    if (keyboardButton) keyboardButton.textContent = keyboardVisible ? '收起键盘' : '键盘';
  }
  window.addEventListener('spineinsight:keyboard-visibility', event => setKeyboardVisible(event.detail?.visible));
  function keyboard(visible) {
    desiredKeyboard = visible;
    if (!keyboardWorker) {
      keyboardWorker = (async () => {
        let applying;
        do {
          applying = desiredKeyboard;
          await applyKeyboard(applying);
        } while (applying !== desiredKeyboard);
      })().finally(() => { keyboardWorker = null; });
    }
    return keyboardWorker;
  }
  function isEditable(element) {
    return element instanceof HTMLElement && !element.readOnly && !element.disabled &&
      (element.isContentEditable || element.matches('textarea,input:not([type]),input[type="text"],input[type="password"],input[type="email"],input[type="search"],input[type="number"],input[type="tel"],input[type="url"]'));
  }

  let capture = null;
  function openCapture(mode, receive) {
    if (capture) return;
    if (deviceDisplay) void keyboard(false);
    const dialog = document.createElement('dialog');
    dialog.className = 'terminal-capture-dialog';
    dialog.setAttribute('aria-label', mode === 'gait' ? '录制行走视频' : '拍摄体表照片');
    const frame = document.createElement('iframe');
    frame.className = 'terminal-capture-frame';
    frame.title = dialog.getAttribute('aria-label');
    frame.src = '/terminal/camera?mode=' + mode + '&embed=1';
    dialog.append(frame);
    document.body.append(dialog);
    capture = {mode, receive, dialog, frame};
    // The capture view owns recording cleanup; Escape must not orphan its encoder.
    dialog.addEventListener('cancel', event => { event.preventDefault(); });
    dialog.showModal();
  }
  function closeCapture() {
    if (!capture) return;
    capture.dialog.close();
    capture.dialog.remove();
    capture = null;
  }
  window.addEventListener('message', async event => {
    if (!capture || event.origin !== location.origin || event.source !== capture.frame.contentWindow) return;
    const data = event.data;
    if (data?.type === 'spineinsight-terminal-capture-cancel') { closeCapture(); return; }
    if (data?.type !== 'spineinsight-terminal-capture' || data.mode !== capture.mode || !(data.blob instanceof Blob) || capture.receiving) return;
    const active = capture;
    const reject = message => active.frame.contentWindow.postMessage({type: 'spineinsight-terminal-capture-error', message}, location.origin);
    const video = capture.mode === 'gait';
    if (data.blob.type !== (video ? 'video/mp4' : 'image/jpeg') || !data.blob.size || data.blob.size > 60 * 1024 * 1024) {
      reject('采集文件无效，请重新拍摄。');
      return;
    }
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const file = new File([data.blob], `SpineInsight-${stamp}.${video ? 'mp4' : 'jpg'}`, {type: data.blob.type});
    active.receiving = true;
    try { await active.receive(file); if (capture === active) closeCapture(); }
    catch { reject('导入未完成，照片或视频仍保留，请重试。'); }
    finally { active.receiving = false; }
  });
  const receivers = new Map();
  window.SpineInsightTerminalImport = {
    session,
    accepts: mode => receivers.has(mode),
    receive: (mode, file) => receivers.get(mode)(file)
  };
  function addCamera(anchor, mode, receive) {
    if (!anchor) return;
    receivers.set(mode, receive);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'terminal-camera-button';
    button.textContent = mode === 'gait' ? '录制行走视频' : '拍摄体表照片';
    button.addEventListener('click', () => openCapture(mode, receive));
    anchor.insertAdjacentElement('afterend', button);
    const library = document.createElement('button');
    library.type = 'button';
    library.className = 'remote-picker-button';
    library.textContent = mode === 'gait' ? '从终端素材选视频' : '从终端素材选照片';
    library.addEventListener('click', () => window.dispatchEvent(new CustomEvent('terminal-remote-library', {
      detail: mode === 'gait' ? 'video' : 'photo'
    })));
    button.insertAdjacentElement('afterend', library);
  }
  function boot() {
    document.body.classList.add('terminal-mode');
    const accountSlot = document.querySelector('.si-topbar-end, .ms-topbar-end');
    if (accountSlot) {
      const logout = document.createElement('button');
      logout.type = 'button'; logout.className = 'si-btn si-btn-ghost'; logout.textContent = '退出';
      logout.addEventListener('click', async () => {
        logout.disabled = true;
        try {
          const response = await window.fetch('/api/auth/logout', {method: 'POST'});
          if (!response.ok) throw new Error('退出未完成，请稍后重试。');
          location.assign('/login.html');
        } catch (error) { showMessage(error.message); logout.disabled = false; }
      });
      accountSlot.append(logout);
    }
    keyboardButton = document.createElement('button');
    keyboardButton.type = 'button';
    keyboardButton.className = 'terminal-keyboard-toggle';
    keyboardButton.textContent = '键盘';
    keyboardButton.setAttribute('aria-label', '显示或收起屏幕键盘');
    keyboardButton.setAttribute('aria-pressed', 'false');
    const toggleKeyboard = () => {
      if (!keyboardVisible && lastField?.isConnected) lastField.focus({preventScroll: true});
      void keyboard(!keyboardVisible);
    };
    let keyboardPointer = null;
    keyboardButton.addEventListener('pointerdown', event => {
      event.preventDefault();
      if (event.button === 0) keyboardPointer = {id: event.pointerId, x: event.clientX, y: event.clientY};
    });
    keyboardButton.addEventListener('pointercancel', () => { keyboardPointer = null; });
    keyboardButton.addEventListener('pointerup', event => {
      const start = keyboardPointer; keyboardPointer = null;
      if (start?.id === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 12) {
        event.preventDefault(); toggleKeyboard();
      }
    });
    keyboardButton.addEventListener('click', event => {
      event.preventDefault();
      if (event.detail === 0) toggleKeyboard();
    });
    document.body.append(keyboardButton);
    document.addEventListener('focusin', event => {
      if (!isEditable(event.target) || event.target.closest('.remote-library')) return;
      lastField = event.target;
      if (deviceDisplay) void keyboard(true);
    });
    document.addEventListener('submit', () => { if (deviceDisplay) void keyboard(false); }, true);
    addCamera(document.getElementById('rgb-dropzone'), 'rgb', file => {
      if (typeof personalApp === 'undefined') throw new Error('Workspace not ready');
      personalApp.setTab('rgb');
      personalApp.setRgbFile(file);
      if (personalApp.rgbFile !== file) throw new Error('Photo was not accepted');
    });
    addCamera(document.getElementById('gait-dropzone'), 'gait', file => {
      const input = document.getElementById('gait-file');
      const transfer = new DataTransfer(); transfer.items.add(file);
      input.files = transfer.files;
      input.dispatchEvent(new Event('change', {bubbles: true}));
      if (document.getElementById('gait-start').disabled ||
          !document.getElementById('gait-file-name').textContent.includes(file.name)) throw new Error('Video was not accepted');
    });
    addCamera(document.getElementById('btn-import-rgb-single')?.parentElement, 'rgb', async file => {
      if (typeof app === 'undefined') throw new Error('Workspace not ready');
      app.setMode('rgb');
      const previous = app.currentImageId;
      await app.triggerUpload(file);
      if (!app.currentImageId || app.currentImageId === previous || app.currentImageFilename !== file.name) throw new Error('Upload did not complete');
    });
    if (deviceDisplay && isEditable(document.activeElement)) {
      lastField = document.activeElement;
      void keyboard(true);
    }
  }
  session().catch(() => {});
  if (!['/login.html', '/register.html'].includes(location.pathname)) {
    window.fetch('/api/auth/me', {credentials: 'same-origin', cache: 'no-store'}).then(response => {
      if (response.status === 401) location.replace('/login.html');
    }).catch(() => {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once: true});
  else boot();
})();
