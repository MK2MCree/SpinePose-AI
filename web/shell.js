/* Shared navigation. Page destinations never grant a role or alter case permissions. */
(() => {
'use strict';
const paths={
 light:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',dark:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',system:'M4 4h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Zm8 14v3m-4 0h8',
 back:'M20 12H4m7-7-7 7 7 7',arrow:'M4 12h16m-7-7 7 7-7 7', chevron:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',plus:'M12 5v14M5 12h14',minus:'M5 12h14',
 check:'m4 12 5 5L20 6',close:'m6 6 12 12M6 18 18 6',menu:'M3 6h18M3 12h18M3 18h18',tick:'M22 12a10 10 0 1 1-10-10c2 0 3.8.5 5.3 1.4M7 12l4 4L21 5',
 scan:'M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3M7 12h10M9 8l3-2 3 2m0 8-3 2-3-2',radio:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0m7 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 image:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 14 5-5 4 4 4-5 5 6M7 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0',
 clip:'M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 2h6v4H9zM8 11h8M8 15h5',
 doc:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h5',file:'M3 6V4h7l2 3h9v13H3zM3 10h18',
 gait:'M14 4a2 2 0 1 0 0 .1M5 12l2-4 5-2 3 5 5 1M12 6l-2 8 5 2 2 6m-7-8-2 4-4 3',
 eye:'M2 12Q12-4 22 12 12 28 2 12Zm7 0a3 3 0 1 1 6 0 3 3 0 0 1-6 0',
 chat:'M21 11c0 5-4 9-9 9a10 10 0 0 1-4-.8L3 21l1.6-5.1A9 9 0 1 1 21 11ZM8 10h8m-8 4h4',
 reset:'M3 10a9 9 0 1 1 1 7m-1-14v7h7',expand:'M8 3H3v5M16 3h5v5M8 21H3v-5m13 5h5v-5',
 info:'M2 12a10 10 0 1 1 20 0 10 10 0 0 1-20 0M12 11v5m0-9v.5',
 edit:'M5 14 16 3l5 5-11 11-6 1zM13 6l5 5',warn:'M12 3 2 21h20L12 3ZM12 9v5m0 3v.3',
 clock:'M2 12a10 10 0 1 1 20 0 10 10 0 0 1-20 0M12 6v6l4 2',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
 sliders:'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4h4v4H8zm6 6h4v4h-4zM6 16h4v4H6z',
 person:'M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0M4 21v-1a8 7 0 0 1 16 0v1',
 split:'M12 2v20M8 5H3v14h5m8 0h5V5h-5',stack:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 chart:'M3 4v16h18M6 14l4-5 4 3 6-7',home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z', grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 pulse:'M2 12h5l3-8 4 16 3-8h5',send:'M12 20V4M5 11l7-7 7 7',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 camera:'M3 7h4l2-3h6l2 3h4v13H3zM8 13a4 4 0 1 0 8 0 4 4 0 0 0-8 0',
 search:'M3 10a7 7 0 1 0 14 0 7 7 0 0 0-14 0m12 5 6 6',
 cycle:'M4 8h15l-4-4M20 16H5l4 4',video:'M2 5h14v14H2zM16 10l6-3v10l-6-3z',
 spark:'m10 3 2.5 6.5L19 12l-6.5 2.5L10 21l-2.5-6.5L1 12l6.5-2.5ZM19 2v6M16 5h6',
 play:'m7 4 13 8-13 8z',pause:'M8 5v14M16 5v14',link:'M9 14l6-6m-5 0 3-3a4.2 4.2 0 1 1 6 6l-3 3m-2 2-3 3a4.2 4.2 0 1 1-6-6l3-3',
 calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m-7 3h2',
 dots:'M5 12h.1M12 12h.1M19 12h.1',monitor:'M2 4h20v13H2zM8 21h8m-4 0v-4',
};
Object.assign(paths,{
 guides:'M8 2.8v18.4M16 2.8v18.4M2.8 8h18.4M2.8 16h18.4',
 chevron:'m9.1 5.5 6.5 6.5-6.5 6.5', left:'m15 5-7 7 7 7', back:'M20 12H4m7-7-7 7 7 7',right:'m9 5 7 7-7 7', loop:'M3.5 8h13.4a4 4 0 0 1 0 8H7m.6-12-4 4 4 4',down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6', close:'M5.5 5.5l13 13m0-13-13 13',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',dots:'M5 12h.15m6.7 0H12m6.7 0h.15',light:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6 19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0', dark:'M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z',
 heart:'M12 20.6 10.5 19C4.6 13.9 2.6 11.3 2.6 8.2a5 5 0 0 1 9.4-2.3 5 5 0 0 1 9.4 2.3c0 3.1-2 5.7-7.9 10.8Z',
 side:'M5.2 4.3h13.6a3 3 0 0 1 3 3v9.4a3 3 0 0 1-3 3H5.2a3 3 0 0 1-3-3V7.3a3 3 0 0 1 3-3Zm3 .4v14.6',
 inspector:'M5.2 4.3h13.6a3 3 0 0 1 3 3v9.4a3 3 0 0 1-3 3H5.2a3 3 0 0 1-3-3V7.3a3 3 0 0 1 3-3Zm10.6.4v14.6',
 health:'M12 20.4C10 18.7 2.4 13.2 2.4 8.2c0-5.5 6.6-7.2 9.6-2.4 3-4.8 9.6-3.1 9.6 2.4 0 5-7.6 10.5-9.6 12.2ZM5.8 11.7h3l1.9-3.5 2.5 6.8 1.8-3.3h3',
 doc:'M8 2.8h6.5L20 8.3V19a2.3 2.3 0 0 1-2.4 2.2H6.4A2.3 2.3 0 0 1 4 19V5a2.3 2.3 0 0 1 2.4-2.2H8Zm6.1 0V7a1.6 1.6 0 0 0 1.6 1.6H20M8 12h8m-8 4h6',
 library:'M2.4 7.5h19.2v10.3a2.6 2.6 0 0 1-2.6 2.6H5a2.6 2.6 0 0 1-2.6-2.6ZM5.5 3.8h13M9 12h6',
 chat:'M2.3 10.95c0-4.55 4.4-8.3 9.7-8.3s9.7 3.75 9.7 8.3-4.4 8.3-9.7 8.3c-.87 0-1.74-.1-2.57-.28-1.42 1.22-3.62 2.12-5.39 2.27 1.19-1.47 1.66-3.12 1.56-4.03-2.19-1.58-3.3-3.75-3.3-6.26Z',
 camera:'M3 9a2.4 2.4 0 0 1 2.4-2.4h2l1.5-2.3h6.2l1.5 2.3h2A2.4 2.4 0 0 1 21 9v8.1a2.4 2.4 0 0 1-2.4 2.4H5.4A2.4 2.4 0 0 1 3 17.1ZM15.6 12.8a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0',
 gait:'M14.8 3.6a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0ZM5.7 12.7l1-3.1 4.2-2.2 2.4.5 2.1 3.6 3.5 1M12.4 7.9l-1.7 6.3 3.8 2.6 1.7 4.8M11 13.7l-2.1 4-4.2 3',
 edit:'M20.1 9.9V18c0 2.5-1 3.5-3.5 3.5H6.3c-2.4 0-3.5-1-3.5-3.5V7.7c0-2.5 1.1-3.5 3.5-3.5h7M8.8 15.6l1-3.7L19 2.7a1.8 1.8 0 1 1 2.6 2.6l-9.2 9.2Z',
 person:'M8.4 7.2a3.6 4 0 1 0 7.2 0 3.6 4 0 1 0-7.2 0ZM4 19.7v-1.4c0-2 3.5-4.3 8-4.3s8 2.3 8 4.3v1.4q0 .9-1 .9H5q-1 0-1-.9Z',
 stack:'m2.1 8 9.9-5.2L21.9 8 12 13.2Zm0 4.2 9.9 5.1 9.9-5.1m-19.8 4.3 9.9 5.1 9.9-5.1',
 grid:'M3 5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm11 0a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2ZM3 16a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm11 0a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2Z',
 scan:'M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8m8 0h2.5A2.5 2.5 0 0 1 21 5.5V8M3 16v2.5A2.5 2.5 0 0 0 5.5 21H8m8 0h2.5a2.5 2.5 0 0 0 2.5-2.5V16M7 12h10M8.5 8.5h7m-7 7h7',
 compare:'M11.9 2.1v19.8M8.5 5H4.7A2.1 2.1 0 0 0 2.6 7.1v9.8A2.1 2.1 0 0 0 4.7 19h3.8m7 0h3.8a2.1 2.1 0 0 0 2.1-2.1V7.1A2.1 2.1 0 0 0 19.3 5h-3.8',
 pair:'M4.5 4.5h3.7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4.5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Zm11.3 0h3.7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3.7a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z',
 sliders:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm6 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-5 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 ruler:'m3 14.5 11.5-11.6a1.45 1.45 0 0 1 2 0l4.6 4.6a1.45 1.45 0 0 1 0 2L9.5 21.1a1.45 1.45 0 0 1-2 0l-4.6-4.6a1.45 1.45 0 0 1 0-2ZM6 12l2 2m1-5 1 1m2-4 2 2',
 progress:'M12 3a9 9 0 1 1-9 9m9-5a5 5 0 1 1-5 5M4.4 7l-.2.3M7.5 4.4l-.3.2',
 export:'M12 15V2m0 0L7.8 6.2M12 2l4.2 4.2M7 9.2H5.6a2 2 0 0 0-2 2v8.1a2 2 0 0 0 2 2h12.8a2 2 0 0 0 2-2v-8.1a2 2 0 0 0-2-2H17',
 eye:'M2 12c4.6-9.6 15.4-9.6 20 0-4.6 9.6-15.4 9.6-20 0Zm6.5 0a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0',
 search:'M3 10.35a7.35 7.35 0 1 0 14.7 0 7.35 7.35 0 0 0-14.7 0m12.7 5.1 5.5 5.6',
 searchplus:'M3 10.35a7.35 7.35 0 1 0 14.7 0 7.35 7.35 0 0 0-14.7 0m12.7 5.1 5.5 5.6M7 10.35h6.7M10.35 7v6.7',
 more:'M2.3 12a9.7 9.7 0 1 0 19.4 0 9.7 9.7 0 1 0-19.4 0ZM7.7 12H8m3.85 0h.3M16 12h.3',
 list:'M9 5.5h12M9 12h12M9 18.5h12M3.3 5.5H4M3.3 12H4M3.3 18.5H4',tri:'M8 4l11 8-11 8Z',
 face:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M6.5 19.8c0-4.3 11-4.3 11 0M15.3 9.1a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0',
 hide:'M7 4v4H3m18 0h-4V4M3 16h4v4m10 0v-4h4',closePanel:'M9 5.5 15.5 12 9 18.5',
 notebook:'M4 4.5A1.5 1.5 0 0 1 5.5 3h13A1.5 1.5 0 0 1 20 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5ZM8 3v18m3-13h5m-5 4h5',
});

const icon=(n,z=20)=>`<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${n==='dots'?3.5:n==='chevron'?2.3:n==='check'?2.15:1.75}" aria-hidden="true"><path d="${paths[n]||paths.info}"/></svg>`;

const sections = {
 health:['健康摘要','heart','health-home.html','随访 计划 打卡 趋势 指标'],
 case:['健康档案','library','personal-case.html','记录 问卷 病例 查询'],
 agent:['档案助手','chat','health-agent.html','问答 健康助手 咨询'],
 personal:['个人检测','image','personal-workspace.html','影像评估 照片 上传'],
 work:['医生阅片','scan','workspace.html','工作台 测算 DICOM 报告'],
 gait:['步态评估','gait','gait-workspace.html','动作 视频 剪影'],
 terminal:['采集终端','camera','gait-workspace.html#capture','录制 相机 设备'],
 home:['产品首页','home','index.html','下载 介绍'],
 login:['切换账号','person','login.html','登录']
};
const page = document.body.dataset.page;
const root = document.getElementById('chrome');
const params = new URLSearchParams(location.search);
const demo = params.get('demo') === '1' || params.get('mode') === 'demo';
const groups = [['随访',['health','case','agent']],['检查',['personal','work','gait','terminal']]];
const tiny = (key,label,name) => `<button type="button" class="btn tiny" data-shell-${key} title="${label}" aria-label="${label}">${icon(name)}</button>`;
function link(key, tabLabel) {
 const [label, glyph, href] = sections[key];
 return `<a class="${tabLabel?'':'navlink '}link-${key}" data-shell-entry="${key}" href="${href}" ${['health','agent','case','personal'].includes(key)?'data-demo-link':''} ${page===key?'aria-current="page"':''}>${icon(glyph,tabLabel?23:21)}<span>${tabLabel||label}</span></a>`;
}
function menuGroups(){
 return groups.map(([name, keys])=>`<div class="navset"><h2>${name}</h2>${keys.map(k=>link(k)).join('')}</div>`).join('');
}
function render(){
 root.innerHTML = `<a class="skipper" href="#content">跳至正文</a>
 <aside class="sidebar" aria-label="工作区">
  <div class="side-title"><a href="index.html" class="brand" aria-label="脊见智诊首页"><img class="brand-mark" src="brand/mark-96.png" alt=""><span>SpineInsight</span></a>${tiny('collapse','收起侧边栏','side')}</div>
  <button type="button" class="search-launch" data-shell-search>${icon('search',18)} 搜索页面<kbd>${navigator.platform.includes('Mac')?'⌘':'Ctrl '}K</kbd></button>
  <nav class="side-menu si-topnav" aria-label="应用页面">${menuGroups()}</nav>
  <div class="side-end">
   <div class="row">${tiny('settings','显示与外观','sliders')}<div data-theme-switch></div></div>
   <button type="button" class="account" data-shell-menu aria-label="页面与设置"><span class="avatar">${icon('person')}</span>
    <span><strong>${demo?'演示档案':'我的工作区'}</strong><small>${demo?'本机预览':'账号与设置'}</small></span>${icon('dots',21)}</button>
  </div>
 </aside>
 <div class="folded-tools">${tiny('collapse','展开侧边栏','side')}${tiny('search','搜索页面','search')}${tiny('menu','页面与设置','person')}</div>
 <nav class="tabbar glass si-topnav" aria-label="主导航">
  ${link('health','摘要')}${link('case','档案')}${link('personal','检测')}${link('agent','助手')}
  <button type="button" data-shell-menu ${page==='gait'?'aria-current="page"':''}>${icon('dots',23)}<span>更多</span></button>
 </nav>`;
 window.SpineTheme?.renderSwitches(root);
 window.MindSpineCaseContext?.decorate(root);
}
function preference(key,on) {
 document.documentElement.classList.toggle(key,on);
 try { localStorage.setItem('spineinsight.ui.'+key,String(on)); } catch { /* preferences are optional */ }
}
const prefs = {larger:'放大文字',contrast:'增强对比度',opaque:'减少透明度'};
for (const key of Object.keys(prefs)) {
 try { document.documentElement.classList.toggle(key,localStorage.getItem('spineinsight.ui.'+key)==='true'); } catch { /* private window */ }
}
if (root) render();
const sheet = document.createElement('dialog');
sheet.className='si-shell-sheet';
sheet.setAttribute('aria-labelledby','shellTitle');
document.body.append(sheet);
const allowed = key => !root || !root.querySelector('.side-menu .link-'+key+'[aria-disabled="true"]');
function list(keys) {
 return keys.filter(allowed).map(k=>link(k)).join('');
}
function show(view) {
 const find=view==='search', settings=view==='settings';
 const content=find
   ? `<label class="searchbox">${icon('search',19)}<input id="shellQuery" type="search" autocomplete="off" maxlength="60" placeholder="查找页面或功能" aria-label="查找页面或功能" autofocus></label><div class="menu-list" id="shellResults"></div>`
   : settings
   ? `<div class="seg" role="group" aria-label="外观">${[['light','浅色'],['dark','深色'],['system','自动']].map(([key,label])=>`<button class="btn" data-shell-theme="${key}" aria-pressed="${window.SpineTheme?.get()===key}">${icon(key,17)}${label}</button>`).join('')}</div>
       <div class="switchlist">${Object.entries(prefs).map(([key,label])=>`<label>${label}<input type="checkbox" data-pref="${key}" ${document.documentElement.classList.contains(key)?'checked':''}></label>`).join('')}</div>`
   : `<div class="menu-list">${groups.map(([title,ids])=>`<h3>${title}</h3>${list(ids)}`).join('')}
      <h3>更多</h3>${link('home')}<a class="navlink" href="index.html#downloads">${icon('down')}<span>客户端下载</span></a>
      <button type="button" class="navlink" data-shell-settings>${icon('light')}<span>显示与外观</span>${icon('chevron',16)}</button>
      ${link('login')}${root&&!demo?`<button type="button" class="navlink" data-shell-logout>${icon('back')}<span>退出账号</span></button>`:''}</div>`;
 sheet.innerHTML=`<header class="sheet-head"><h2 id="shellTitle">${find?'搜索页面':settings?'显示与外观':'工作区'}</h2>${tiny('close','关闭','close')}</header><div class="modal-body">${content}<p class="footnote" role="status"></p></div>`;
 if(find){
  const input=sheet.querySelector('#shellQuery'), results=sheet.querySelector('#shellResults');
  const update=()=>{
   const q=input.value.toLowerCase().trim();
   const hits=Object.keys(sections).filter(k=>sections[k].join(' ').toLowerCase().includes(q));
   results.innerHTML=list(hits)||'<p class="muted">未找到相符页面</p>';
   window.MindSpineCaseContext?.decorate(results);
  };
  input.oninput=update;update();
  input.onkeydown=e=>{
   if(e.isComposing)return;
   if(e.key==='Enter'){e.preventDefault();results.querySelector('a[href]')?.click()}
   if(e.key==='Escape'){e.preventDefault();sheet.close()}
  };
 }
 window.MindSpineCaseContext?.decorate(sheet);
 if(!sheet.open)sheet.showModal();
 else sheet.querySelector('[data-shell-close]').focus();
}
sheet.addEventListener('change',e=>{
 const key=e.target.dataset.pref;
 if(Object.hasOwn(prefs,key))preference(key,e.target.checked);
});
sheet.addEventListener('click',e=>{
 if(e.target===sheet){
  const r=sheet.getBoundingClientRect();
  if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)sheet.close();
 }
});
document.addEventListener('click',async e=>{
 const btn=e.target.closest?.('button,a');
 if(!btn)return;
 const d=btn.dataset;
 if(d.shellEntry&&(!allowed(d.shellEntry)||btn.getAttribute('aria-disabled')==='true')){e.preventDefault();return}
 if(btn.matches('[data-shell-close]'))sheet.close();
 if(btn.matches('[data-shell-menu]'))show('menu');
 if(btn.matches('[data-shell-search]'))show('search');
 if(btn.matches('[data-shell-settings]'))show('settings');
 if(btn.matches('[data-shell-collapse]')){
  document.body.classList.toggle('rail-hidden');
  const dest=root.querySelector((document.body.classList.contains('rail-hidden')?'.folded-tools':'.sidebar')+' [data-shell-collapse]');
  dest?.focus({preventScroll:true});
 }
 if(d.shellTheme){
  window.SpineTheme?.set(d.shellTheme);
  sheet.querySelectorAll('[data-shell-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 }
 if(btn.matches('[data-shell-logout]')){
  btn.disabled=true;
  try{
   const r=await fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'});
   if(!r.ok)throw Error();
   location.replace('index.html');
  }catch{btn.disabled=false;sheet.querySelector('[role=status]').textContent='暂时无法退出，请稍后重试。'}
 }
});
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!e.altKey&&!e.isComposing&&!document.querySelector('dialog[open]')){
  e.preventDefault();show('search');
 }
});
window.SpineShell={icon,menu:()=>show('menu'),search:()=>show('search')};
})();
