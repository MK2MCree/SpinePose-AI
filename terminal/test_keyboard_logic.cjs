'use strict';
// Input/composition unit tests only: no browser, device, network or private data.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const publicRoot = path.join(__dirname, 'public');
const dictionaryContext = {};
vm.runInNewContext(fs.readFileSync(path.join(publicRoot, 'vendor/simple-keyboard-layouts-3.4.282/chinese.js'), 'utf8')
  .replace('export default', 'globalThis.chinese ='), dictionaryContext);
const listeners = {};
const document = {activeElement: null, addEventListener(name, callback) { listeners[name] = callback; }};
class Input extends EventTarget {
  constructor(value = '') {
    super(); this._value = value; this.selectionStart = this.selectionEnd = value.length;
    this.type = 'text'; this.isConnected = true; this.disabled = this.readOnly = false; this.maxLength = -1;
  }
  get value() { return this._value; }
  set value(value) { this._value = String(value); this.selectionStart = this.selectionEnd = this._value.length; }
  setSelectionRange(start, end) { this.selectionStart = start; this.selectionEnd = end; }
  dispatchEvent(event) { const result = super.dispatchEvent(event); listeners[event.type]?.({target: this}); return result; }
}
class Textarea extends Input {
  get value() { return super.value; }
  set value(value) { super.value = value; }
}
class InputEvent extends Event {
  constructor(name, options) { super(name, options); this.inputType = options.inputType; this.data = options.data; }
}
const context = {chinese: dictionaryContext.chinese, HTMLInputElement: Input, HTMLTextAreaElement: Textarea,
  InputEvent, Event, document, queueMicrotask,
  window: {addEventListener() {}, dispatchEvent() {}}};
const source = fs.readFileSync(path.join(publicRoot, 'touch-keyboard.js'), 'utf8')
  .replace(/^import chinese[^\n]*\n/, '') + '\nglobalThis.logic={state,remember,commit,currentCandidates,press,choose,bindTouchAction,suppressPointerClick,ensure};';
vm.runInNewContext(source, context);
const {state, remember, commit, currentCandidates, press, choose} = context.logic;
class Control {
  constructor() { this.events = {}; this.disabled = false; }
  addEventListener(name, handler) { this.events[name] = handler; }
  setPointerCapture() {}
  getBoundingClientRect() { return {left: 0, top: 0, right: 200, bottom: 60}; }
  fire(name, extra = {}) {
    const event = {pointerId: 1, pointerType: 'touch', isPrimary: true, button: 0,
      clientX: 20, clientY: 20, detail: 1, prevented: false, stopped: false,
      preventDefault() { this.prevented = true; }, stopImmediatePropagation() { this.stopped = true; }, ...extra};
    if (name === 'pointerdown') listeners.pointerdown(event);
    this.events[name]?.(event); return event;
  }
}
let activations = 0;
const control = new Control(); context.logic.bindTouchAction(control, () => activations++);
control.fire('pointerdown'); control.fire('pointerup');
assert.equal(activations, 1, 'touch activates on pointerup even when there is no click');
const duplicate = control.fire('click');
assert.equal(activations, 1); assert.equal(duplicate.stopped, true);
const replacement = new Control(); context.logic.bindTouchAction(replacement, () => activations++);
replacement.fire('click'); assert.equal(activations, 1, 'compatibility click must not select a replacement candidate');
control.fire('click', {pointerType: '', detail: 0}); assert.equal(activations, 2, 'keyboard activation stays available');
control.fire('pointerdown', {pointerType: 'mouse'}); control.fire('pointerup', {pointerType: 'mouse'});
control.fire('click', {pointerType: 'mouse'}); assert.equal(activations, 3, 'mouse action executes only once');
control.fire('pointerdown'); control.fire('pointermove', {clientX: 80}); control.fire('pointerup', {clientX: 80});
control.fire('click', {clientX: 80}); assert.equal(activations, 3, 'horizontal swipe cannot select');
const scroller = {scrollLeft: 0}; const scrolling = new Control();
context.logic.bindTouchAction(scrolling, () => activations++, scroller);
scrolling.fire('pointerdown'); scroller.scrollLeft = 30; scrolling.fire('pointerup'); scrolling.fire('click');
assert.equal(activations, 3, 'native candidate scrolling cannot select');
control.fire('pointerdown'); control.fire('pointercancel'); control.fire('pointerup'); control.fire('click');
assert.equal(activations, 3, 'cancelled touch cannot select');
control.disabled = true; control.fire('pointerdown'); control.fire('pointerup'); control.fire('click', {pointerType: '', detail: 0});
assert.equal(activations, 3);
const field = new Input('abc'); document.activeElement = field; field.setSelectionRange(1, 2);
let inputEvents = 0; field.addEventListener('input', () => inputEvents++);
remember(field); commit('X'); assert.equal(field.value, 'aXc'); assert.equal(state.start, 2);
assert.equal(inputEvents, 1);

field.value = 'A😀'; remember(field); commit('', true); assert.equal(field.value, 'A');
field.value = 'abcd'; field.maxLength = 4; field.setSelectionRange(1, 3); remember(field);
commit('XYZ'); assert.equal(field.value, 'aXYd');

field.maxLength = -1; field.value = ''; remember(field); state.mode = 'zh'; state.composition = '';
for (const letter of 'nihao') press(letter);
assert.equal(field.value, ''); assert.equal(state.composition, 'nihao');
assert.ok(currentCandidates().values.includes('你')); assert.equal(currentCandidates().consumed, 2);
choose('你', 2); assert.equal(field.value, '你'); assert.equal(state.composition, 'hao');
assert.ok(currentCandidates().values.includes('好'));
choose('好', 3); assert.equal(field.value, '你好'); assert.equal(state.composition, '');

state.mode = 'symbol'; press('{'); press('}'); assert.equal(field.value, '你好{}');
const password = new Input(''); password.type = 'password'; document.activeElement = password;
state.composition = 'ni'; remember(password); assert.equal(state.mode, 'en'); assert.equal(state.composition, '');
press('q'); assert.equal(password.value, 'q'); assert.equal(currentCandidates().values.length, 0);
assert.equal(context.window.SpineInsightKeyboard.visible, false, 'tracking a field must never automatically open the keyboard');

const controlled = new Input('old'); let interceptedSetter = false;
Object.defineProperty(controlled, 'value', {get() { return this._value; }, set() { interceptedSetter = true; }});
document.activeElement = controlled; controlled.setSelectionRange(0, 3); remember(controlled); commit('new');
assert.equal(controlled.value, 'new'); assert.equal(interceptedSetter, false, 'use the native prototype setter for controlled inputs');
const area = new Textarea(''); document.activeElement = area; remember(area); press('{enter}');
assert.equal(area.value, '\n');
area.readOnly = true; commit('blocked'); assert.equal(area.value, '\n');

// The library attaches its release handler to document, even while hidden.
// Capture the actual initialization options: page-wide release must stay native.
class KeyboardNode extends Control {
  constructor() { super(); this.children = []; this.dataset = {}; }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = children; }
  setAttribute() {}
  querySelectorAll() {
    return this.children.flatMap(child => [child, ...child.querySelectorAll()])
      .filter(child => child.dataset.keyboardMode);
  }
  querySelector() { return this.querySelectorAll().find(child => child.dataset.keyboardMode === 'zh'); }
}
let keyboardOptions;
document.createElement = () => new KeyboardNode(); document.body = new KeyboardNode();
context.window.SimpleKeyboard = class {
  constructor(selector, options) { assert.equal(selector, '.terminal-touch-keys'); keyboardOptions = options; }
  clearInput() {}
  setOptions() {}
};
context.logic.ensure();
assert.equal(keyboardOptions.preventMouseUpDefault, false,
  'the document-wide release handler must not cancel page gestures outside the keyboard');
assert.equal(keyboardOptions.preventMouseDownDefault, true, 'key presses must retain input focus');
const initializedField = new Input(''); document.activeElement = initializedField;
remember(initializedField); state.mode = 'en'; keyboardOptions.onKeyPress('a');
assert.equal(initializedField.value, 'a', 'initialized keyboard still commits key presses');

for (const folder of ['simple-keyboard-3.8.205', 'simple-keyboard-layouts-3.4.282']) {
  const directory = path.join(publicRoot, 'vendor', folder);
  const provenance = JSON.parse(fs.readFileSync(path.join(directory, 'provenance.json'), 'utf8'));
  assert.equal(provenance.license, 'MIT');
  for (const file of provenance.files) {
    const bytes = fs.readFileSync(path.join(directory, file.file));
    assert.equal(bytes.length, file.bytes);
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), file.sha256);
    assert.ok(file.source.includes('/' + provenance.commit + '/'));
  }
}
console.log('Offline keyboard initialization, pointer/touch, swipe, duplicate-click, input, selection, Chinese composition, password and vendor integrity checks passed.');
