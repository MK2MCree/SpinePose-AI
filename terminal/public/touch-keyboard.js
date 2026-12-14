import chinese from './vendor/simple-keyboard-layouts-3.4.282/chinese.js';

// All composition stays in this document. No network, storage or synthetic OS keys.
const dictionary = chinese.layoutCandidates;
const modes = {en: '英文', zh: '中文', number: '数字', symbol: '符号'};
const state = {field: null, start: 0, end: 0, mode: 'en', shift: false, composition: '', visible: false};
let panel, keys, candidates, composition, keyboard;
let modernPanel, mountPoint, unmountModern, modernField;
let modernRequest = 0, useClassic = false;
let pointerClick = null;
const editable = field => field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement;
const usable = field => editable(field) && field.isConnected && !field.disabled && !field.readOnly &&
  (field instanceof HTMLTextAreaElement || /^(text|password|search|email|url|tel|number)$/.test(field.type));

function suppressPointerClick(event) {
  if (!pointerClick || Date.now() - pointerClick.at > 900 ||
      (!event.pointerType && !(event.detail > 0))) return false;
  const near = (x, y) => Math.hypot(event.clientX - x, event.clientY - y) <= 40;
  if (!near(pointerClick.x, pointerClick.y) && !near(pointerClick.startX, pointerClick.startY)) return false;
  event.preventDefault(); event.stopImmediatePropagation();
  return true;
}

function bindTouchAction(button, action, scroller = null) {
  let gesture = null;
  button.addEventListener('pointerdown', event => {
    if (button.disabled || event.isPrimary === false || (event.pointerType === 'mouse' && event.button !== 0)) return;
    gesture = {id: event.pointerId, x: event.clientX, y: event.clientY,
      scroll: scroller?.scrollLeft || 0, moved: false};
    try { button.setPointerCapture(event.pointerId); } catch { /* optional capture */ }
  });
  button.addEventListener('pointermove', event => {
    if (gesture?.id === event.pointerId && Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 10) gesture.moved = true;
  });
  const finish = (event, cancelled) => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const saved = gesture; gesture = null;
    pointerClick = {at: Date.now(), x: event.clientX, y: event.clientY, startX: saved.x, startY: saved.y};
    const rect = button.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    const moved = saved.moved || Math.hypot(event.clientX - saved.x, event.clientY - saved.y) > 10 ||
      Math.abs((scroller?.scrollLeft || 0) - saved.scroll) > 2;
    if (!cancelled) event.preventDefault();
    if (!cancelled && !moved && inside && !button.disabled) action();
  };
  button.addEventListener('pointerup', event => finish(event, false));
  button.addEventListener('pointercancel', event => finish(event, true));
  button.addEventListener('click', event => {
    if (!suppressPointerClick(event) && !button.disabled) action();
  });
}

// Touch may omit compatibility click entirely. If it does emit one, suppress
// it even when selecting a candidate has already replaced the original button.
document.addEventListener('pointerdown', () => { pointerClick = null; }, true);
document.addEventListener('click', suppressPointerClick, true);

function remember(field) {
  if (!usable(field)) return false;
  if (state.field !== field) {
    state.composition = '';
    if (field.type === 'password') state.mode = 'en';
    else if (field.type === 'number' || /^(numeric|decimal|tel)$/.test(field.inputMode)) state.mode = 'number';
  }
  state.field = field;
  state.start = field.selectionStart ?? field.value.length;
  state.end = field.selectionEnd ?? state.start;
  return true;
}

function commit(text, deleting = false) {
  const field = state.field;
  if (!usable(field)) return;
  let start = Math.max(0, Math.min(state.start, field.value.length));
  const end = Math.max(start, Math.min(state.end, field.value.length));
  if (deleting && start === end && start) {
    const previous = Array.from(field.value.slice(0, start)).pop();
    start -= previous.length;
  }
  if (field.maxLength >= 0) text = text.slice(0, Math.max(0, field.maxLength - (field.value.length - end + start)));
  const value = field.value.slice(0, start) + text + field.value.slice(end);
  const prototype = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(prototype, 'value').set.call(field, value);
  state.start = state.end = Math.min(start + text.length, field.value.length);
  try { field.setSelectionRange(state.start, state.end); } catch { /* numeric/email fields */ }
  field.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: deleting ? 'deleteContentBackward' : 'insertText', data: deleting ? null : text}));
}

function currentCandidates() {
  if (state.mode !== 'zh' || state.field?.type === 'password' || !state.composition) return {values: [], consumed: 0};
  const first = state.composition.split("'")[0];
  for (let length = first.length; length > 0; length--) {
    const found = dictionary[first.slice(0, length)];
    if (found) return {values: found.split(' '), consumed: length};
  }
  return {values: [], consumed: 0};
}

function choose(value, consumed) {
  commit(value);
  state.composition = state.composition.slice(consumed).replace(/^'+/, '');
  renderCandidates();
}

function renderCandidates() {
  if (!panel) return;
  const privateField = state.field?.type === 'password';
  composition.textContent = privateField ? '' : state.composition;
  candidates.replaceChildren();
  const result = currentCandidates();
  for (const value of result.values) {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = value;
    bindTouchAction(button, () => choose(value, result.consumed), candidates);
    candidates.append(button);
  }
  panel.querySelector('[data-keyboard-mode="zh"]').disabled = privateField;
  panel.querySelectorAll('[data-keyboard-mode]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.keyboardMode === state.mode));
  });
}

function nextField() {
  const fields = [...document.querySelectorAll('input,textarea')].filter(field => usable(field) && field.getClientRects().length);
  if (!fields.length) return;
  const next = fields[(fields.indexOf(state.field) + 1) % fields.length];
  state.composition = ''; next.focus({preventScroll: true}); remember(next); render();
  next.scrollIntoView({block: 'center', behavior: 'smooth'});
}

function press(button) {
  if (!usable(state.field)) return;
  if (button === '{shift}') { state.shift = !state.shift; render(); return; }
  if (button === '{bksp}') {
    if (state.composition) state.composition = state.composition.slice(0, -1);
    else commit('', true);
  } else if (button === '{space}' || button === '{enter}') {
    if (state.composition) {
      const found = currentCandidates();
      if (found.values.length) choose(found.values[0], found.consumed);
      else { commit(state.composition); state.composition = ''; }
    } else if (button === '{space}') commit(' ');
    else if (state.field instanceof HTMLTextAreaElement) commit('\n');
    else nextField();
  } else if (state.mode === 'zh' && /^[a-z']$/i.test(button)) {
    if (state.composition.length < 32) state.composition += button.toLowerCase();
  } else if (button === '{' || !button.startsWith('{')) {
    if (state.composition) { commit(state.composition); state.composition = ''; }
    commit(button);
  }
  renderCandidates();
  // The library renders keys; the actual value/selection belongs only to the field.
  queueMicrotask(() => keyboard?.clearInput());
}

function layout() {
  if (state.mode === 'number') return ['1 2 3 4 5', '6 7 8 9 0', '- . + / {bksp}', '{space} {enter}'];
  if (state.mode === 'symbol') return ['! @ # $ % ^ & * ( )', '_ - + = [ ] { } : ;', '\\ / ? ， 。 、 “ ” {bksp}', '{space} {enter}'];
  const letters = ['q w e r t y u i o p', 'a s d f g h j k l', 'z x c v b n m'];
  if (state.shift && state.mode !== 'zh') letters.forEach((row, index) => { letters[index] = row.toUpperCase(); });
  return [letters[0], letters[1], '{shift} ' + letters[2] + ' {bksp}', "' {space} . {enter}"];
}

function render() {
  if (!keyboard) return;
  keyboard.setOptions({layout: {default: layout()}});
  renderCandidates();
}

function ensure() {
  if (panel) return;
  const Keyboard = window.SimpleKeyboard?.default || window.SimpleKeyboard;
  if (!Keyboard) throw new Error('键盘未载入');
  panel = document.createElement('section'); panel.id = 'terminal-touch-keyboard'; panel.hidden = true;
  panel.setAttribute('aria-label', '触屏键盘');
  const toolbar = document.createElement('div'); toolbar.className = 'terminal-touch-toolbar';
  for (const [mode, label] of Object.entries(modes)) {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = label;
    button.dataset.keyboardMode = mode;
    bindTouchAction(button, () => {
      if (state.field?.type === 'password' && mode === 'zh') return;
      state.mode = mode; state.composition = ''; render();
    });
    toolbar.append(button);
  }
  for (const [label, action] of [['新版键盘', () => { useClassic = false; show(state.field); }],
    ['下一项', nextField], ['收起', hide]]) {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = label;
    if (label === '新版键盘') button.dataset.modernKeyboard = '';
    bindTouchAction(button, action); toolbar.append(button);
  }
  composition = document.createElement('span'); composition.className = 'terminal-touch-composition';
  candidates = document.createElement('div'); candidates.className = 'terminal-touch-candidates';
  candidates.setAttribute('aria-label', '拼音候选');
  const bar = document.createElement('div'); bar.className = 'terminal-touch-candidatebar'; bar.append(composition, candidates);
  keys = document.createElement('div'); keys.className = 'terminal-touch-keys';
  panel.append(toolbar, bar, keys); document.body.append(panel);
  panel.addEventListener('mousedown', event => event.preventDefault());
  keyboard = new Keyboard('.terminal-touch-keys', {layout: {default: layout()},
    display: {'{bksp}': '删除', '{space}': '空格', '{enter}': '确认', '{shift}': '大写'},
    onKeyPress: press, preventMouseDownDefault: true, preventMouseUpDefault: false,
    physicalKeyboardHighlight: false, useButtonTag: true, mergeDisplay: true, disableButtonHold: true,
    enableLayoutCandidates: false});
  renderCandidates();
}

function visibility(value) {
  state.visible = value;
  window.dispatchEvent(new CustomEvent('spineinsight:keyboard-visibility', {detail: {visible: value}}));
  return value;
}

function supportsModern(field) {
  if (/password/.test(field.autocomplete || '') || /password/i.test(field.name || '')) return false;
  return (field instanceof HTMLTextAreaElement || ['text', 'search'].includes(field.type))
    && !/^(numeric|decimal|tel|email|url)$/.test(field.inputMode);
}

function closeModern() {
  modernRequest++;
  unmountModern?.();
  unmountModern = null;
  modernField = null;
  if (modernPanel) modernPanel.hidden = true;
}

function ensureModern() {
  if (modernPanel) return;
  modernPanel = document.createElement('section');
  modernPanel.id = 'terminal-zh-keyboard';
  modernPanel.setAttribute('aria-label', 'WowType 中英触屏键盘');
  const toolbar = document.createElement('div');
  toolbar.className = 'terminal-touch-toolbar';
  const brand = document.createElement('span'); brand.className = 'wow-brand';
  brand.textContent = 'WowType'; toolbar.append(brand);
  for (const [label, action] of [
    ['原版键盘', () => { useClassic = true; show(state.field); }],
    ['下一项', nextField], ['收起', hide]
  ]) {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = label;
    bindTouchAction(button, action);
    toolbar.append(button);
  }
  mountPoint = document.createElement('div');
  modernPanel.append(toolbar, mountPoint);
  modernPanel.addEventListener('mousedown', event => event.preventDefault());
  document.body.append(modernPanel);
}

async function openModern(field) {
  if (modernField === field) return;
  closeModern();
  const request = modernRequest;
  ensureModern();
  modernField = field;
  modernPanel.hidden = false;
  mountPoint.textContent = '正在加载离线拼音…';
  try {
    const module = await import('./wowtype-keyboard.js');
    if (request === modernRequest) {
      unmountModern = module.mountKeyboard(mountPoint, field, {bind: bindTouchAction, commit, nextField});
      requestAnimationFrame(() => {
        if (request === modernRequest && document.activeElement === document.body && usable(field)) {
          field.focus({preventScroll: true});
        }
      });
    }
  } catch {
    if (request !== modernRequest) return;
    useClassic = true;
    show(field);
  }
}

function show(field) {
  if (!remember(field)) remember(document.activeElement);
  if (!usable(state.field)) return false;
  if (document.activeElement !== state.field) state.field.focus({preventScroll: true});
  if (!useClassic && supportsModern(state.field)) {
    if (panel) panel.hidden = true;
    void openModern(state.field);
  } else {
    closeModern();
    ensure(); render(); panel.hidden = false;
    panel.querySelector('[data-modern-keyboard]').hidden = !supportsModern(state.field);
  }
  return visibility(true);
}

function hide() {
  state.composition = '';
  closeModern();
  if (panel) { panel.hidden = true; keyboard?.clearInput(); renderCandidates(); }
  return visibility(false);
}

window.SpineInsightKeyboard = {show, hide, get visible() { return state.visible; }};
document.addEventListener('focusin', event => { if (remember(event.target) && state.visible) show(event.target); });
document.addEventListener('selectionchange', () => { if (document.activeElement === state.field) remember(state.field); });
document.addEventListener('input', event => { if (event.target === state.field) remember(state.field); });
window.addEventListener('pagehide', hide);
