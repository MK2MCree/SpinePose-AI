'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
function harness() {
  const root = {dataset:{terminalPhase:'loading'}};
  const title = {textContent:'正在打开'};
  const timers = new Map(); const events = {}; let nextTimer = 0;
  const window = {addEventListener:(name,fn)=>events[name]=fn};
  vm.runInNewContext(fs.readFileSync(__dirname+'/public/boot.js','utf8'), {
    document:{documentElement:root,getElementById:()=>title},window,
    performance:{now:()=>200},Set,URL,location:new URL('http://device/health-home.html?mode=real'),
    setTimeout:fn=>{timers.set(++nextTimer,fn);return nextTimer;},clearTimeout:id=>timers.delete(id)
  });
  return {root,title,window,timers,events};
}
const a=harness();a.window.SpineTerminalBoot.ready('page');
assert.equal(a.root.dataset.terminalPhase,'loading','partially adapted DOM must not be revealed');
a.window.SpineTerminalBoot.ready('workspace');
assert.equal(a.root.dataset.terminalPhase,'ready');assert.equal(a.timers.size,0);
a.events.pageshow({persisted:true});assert.equal(a.root.dataset.terminalPhase,'ready');
const b=harness();b.timers.get(1)();
assert.equal(b.root.dataset.terminalPhase,'error');assert.match(b.title.textContent,/重新加载/);
b.window.SpineTerminalBoot.ready('page');b.window.SpineTerminalBoot.ready('workspace');
assert.equal(b.root.dataset.terminalPhase,'error','late callbacks cannot expose a broken page');
const c=harness();c.events.error({target:{tagName:'SCRIPT',src:'http://device/terminal/refined.js?v=20261113-3'}});
assert.equal(c.root.dataset.terminalPhase,'error');
const d=harness();d.events.error({target:{tagName:'LINK',href:'http://device/terminal/refined.css?v=current'}});
d.window.SpineTerminalBoot.ready('page');d.window.SpineTerminalBoot.ready('workspace');
assert.equal(d.root.dataset.terminalPhase,'error','missing layout CSS cannot reveal an unstyled page');
function click(h, overrides={}, linkOverrides={}) {
  const link={href:'http://device/personal-workspace.html',target:'',hasAttribute:()=>false,...linkOverrides};
  const event={button:0,target:{closest:()=>link},preventDefault(){this.defaultPrevented=true;},...overrides};
  h.events.click(event);return event;
}
for(const event of [{ctrlKey:true},{metaKey:true},{shiftKey:true},{altKey:true},{button:1},{defaultPrevented:true}]) {
  click(a,event);assert.equal(a.root.dataset.terminalPhase,'ready');
}
for(const link of [{target:'_blank'},{hasAttribute:()=>true},{href:'http://other/page.html'},
  {href:'http://device/health-home.html?mode=real#section'},{href:'http://device/report.pdf'}]) {
  click(a,{},link);assert.equal(a.root.dataset.terminalPhase,'ready');
}
assert.ok(!click(a).defaultPrevented,'normal link stays browser-owned');
assert.equal(a.root.dataset.terminalPhase,'leaving');
assert.equal(click(a).defaultPrevented,true,'repeated taps cannot queue another navigation');
a.events.pageshow({persisted:true});assert.equal(a.root.dataset.terminalPhase,'ready');assert.equal(a.timers.size,0);
click(a);[...a.timers.values()][0]();assert.equal(a.root.dataset.terminalPhase,'ready','cancelled navigation recovers');
console.log('PASS: first-paint barrier, missing script/CSS recovery, navigation feedback/deduplication, cancelled navigation and back-forward restore.');
