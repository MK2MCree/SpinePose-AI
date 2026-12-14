/* Terminal presentation adapter. Existing authenticated workflows own all analysis. */
(() => {
  'use strict';
  if (['/login.html','/register.html'].includes(location.pathname)) return;
  const $ = s => document.querySelector(s);
  const el = (tag, text, cls) => { const n=document.createElement(tag); if(text)n.textContent=text;if(cls)n.className=cls;return n; };
  const link = (label, href, cls='tui-button') => {const a=el('a',label,cls);a.href=href;return a;};
  const href = (page, params={}) => {const u=new URL(page,location.href);u.searchParams.set('mode','real');const id=new URLSearchParams(location.search).get('case_id');if(id)u.searchParams.set('case_id',id);Object.entries(params).forEach(([k,v])=>u.searchParams.set(k,v));return u.pathname+u.search+u.hash;};
  async function api(path,options={}) { const r=await fetch(path,{credentials:'same-origin',cache:'no-store',...options});const d=await r.json();if(!r.ok)throw Error(d.message||d.detail||'连接未完成，请重试');return d; }
  function dialog(title, modal=true) {const d=el('dialog',null,'tui-dialog');const h=el('header');h.append(el('h2',title));const close=el('button','关闭','tui-button');close.type='button';close.onclick=()=>d.close();h.append(close);d.append(h);d.addEventListener('close',()=>d.remove());document.body.append(d);if(modal)d.showModal();else d.show();return d;}
  function more() {const d=dialog('更多功能');const grid=el('div',null,'tui-menu');[['DR / DICOM 影像','workspace.html'],['健康问卷','personal-case.html?modal=questionnaire'],['健康档案与报告','personal-case.html'],['健康助手','health-agent.html'],['病例数据与随访','health-home.html?terminal_view=full'],['步态记录','gait-workspace.html?terminal_view=history']].forEach(([t,p])=>grid.append(link(t+' ›',href(p))));d.append(grid);}
  async function chooseCase() {const d=dialog('切换检查');const list=el('div',null,'tui-case-list');d.append(list);try{const data=await api('/api/cases');for(const record of data.cases||[]){list.append(link(record.title||'未命名检查',href('health-home.html',{case_id:record.id||record.case_id})));}if(!list.children.length)list.append(el('p','还没有检查，请先新建。'));}catch(e){list.textContent=e.message;}}
  function newCase() {const d=dialog('新建检查',false);const form=el('form');const label=el('label','检查名称');const input=el('input');input.required=true;input.maxLength=120;input.name='title';input.autocomplete='off';input.placeholder='例如：本次复查';label.append(input);const error=el('p',null,'tui-error');error.setAttribute('role','status');const save=el('button','创建检查','tui-button tui-primary');save.type='submit';form.append(label,error,save);d.append(form);form.onsubmit=async e=>{e.preventDefault();if(!input.value.trim())return;save.disabled=true;try{const data=await api('/api/cases',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:input.value.trim(),care_scope:'spine_exam'})});const id=data.case?.id||data.case?.case_id||data.id;if(!id)throw Error('未收到检查编号，请返回检查记录确认。');location.assign(href('health-home.html',{case_id:id}));}catch(ex){error.textContent=ex.message;save.disabled=false;}};input.focus();}
  function nav() {const n=$('.si-topnav');if(!n)return;const path=location.pathname;const records=new URLSearchParams(location.search).get('terminal_view')==='records';const items=[link('检查',href('health-home.html'),'tui-nav-item'),link('记录',href('health-home.html',{terminal_view:'records'}),'tui-nav-item')];const m=el('button','更多','tui-nav-item');m.type='button';m.onclick=more;items.push(m);if(path.endsWith('health-home.html'))items[records?1:0].setAttribute('aria-current','page');n.replaceChildren(...items);n.setAttribute('aria-label','终端主导航');const brand=$('.si-brand');if(brand)brand.href=href('health-home.html');}
  function watchHealth(node) {
    let timer = null, pending = null, active = false;
    async function refresh() {
      if (!active || document.hidden || pending || !node.isConnected) return;
      const controller = new AbortController();
      pending = controller;
      let label, ready = false;
      // A hung status request must not permanently disable refresh. This is a
      // read-only GET; timing it out does not replay a capture or analysis.
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const status = await api('/terminal/status', {signal: controller.signal});
        const camera = status.camera?.online && status.camera.ageSeconds < 3;
        ready = Boolean(camera && status.backend?.ready);
        label = ready ? '相机与分析服务已连接' : !camera ? '相机未连接' : '分析服务未就绪';
      } catch {
        label = '设备连接中断';
      } finally {
        clearTimeout(timeout);
      }
      // A response started before leaving/hiding the page must never overwrite
      // the new request issued when that page is restored from browser history.
      if (pending !== controller) return;
      pending = null;
      if (!active || document.hidden || !node.isConnected) return;
      if (controller.signal.aborted) { label = '设备连接中断'; ready = false; }
      if (node.textContent !== label) node.textContent = label;
      if (node.dataset.ready !== String(ready)) node.dataset.ready = String(ready);
    }
    function stop() {
      active = false;
      clearInterval(timer);
      timer = null;
      pending?.abort();
      pending = null;
    }
    function start() {
      if (active || document.hidden || !node.isConnected) return;
      active = true;
      node.textContent = '正在连接设备';
      node.dataset.ready = 'false';
      void refresh();
      timer = setInterval(refresh, 5000);
    }
    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', start);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    start();
    return stop;
  }
  function restrictHome(root,message) {root.replaceChildren(el('h1','检查访问受限'),el('p',message),link('打开授权病例',href('health-home.html',{terminal_view:'full'})));}
  async function home() {
    const query=new URLSearchParams(location.search);if(query.get('terminal_view')==='full'||query.get('mode')==='demo'||query.get('demo')==='1')return;
    const original=$('.hub');if(!original)return;
    const root=el('main',null,'tui-home');const records=query.get('terminal_view')==='records';root.innerHTML=`<div class="tui-page-heading"><div><h1>${records?'检查记录':'开始评估'}</h1><p>${records?'查看已保存的素材与分析结果':'选择本次采集方式'}</p></div><div class="tui-heading-actions"><button class="tui-button" id="tui-case">正在载入检查</button><button class="tui-button" id="tui-new">＋ 新建检查</button></div></div>`;
    if(!records){const cards=el('div',null,'tui-cards');for(const [title,sub,mode,page,caption] of [['体表影像','侧位影像采集','rgb','personal-workspace.html','照片'],['步态视频','自然行走记录','gait','gait-workspace.html','视频']]){const c=el('section',null,'tui-assessment');const top=el('div',null,'tui-card-heading');top.append(el('h2',title),el('span',caption,'tui-label'));c.append(top,el('p',sub,'tui-card-sub'),el('p',mode==='rgb'?'拍摄　—　确认素材　—　查看结果':'录制　—　确认素材　—　查看结果','tui-steps'));const actions=el('div',null,'tui-card-actions');actions.append(link(mode==='rgb'?'开始拍照':'开始录像',href(page,{terminal_capture:mode}),'tui-button tui-primary'),link('导入'+caption,href(page)));c.append(actions);cards.append(c);}root.append(cards);}
    const heading=el('div',null,'tui-section-heading');heading.append(el('h2',records?'当前检查记录':'最近记录'),link('完整档案 ›',href('personal-case.html'),'tui-text-link'));const list=el('div',null,'tui-record-list');list.setAttribute('aria-live','polite');list.append(el('p','正在读取记录…','tui-empty'));root.append(heading,list);const status=el('p','正在连接设备','tui-connection');root.append(status);original.before(root);original.hidden=true;document.body.classList.add('tui-home-page');$('#tui-case').onclick=chooseCase;$('#tui-new').onclick=newCase;
    const stopHealth = watchHealth(status);
    let restricted = false;
    window.addEventListener('spineinsight:case-access-state', event => {
      if (!['denied', 'restricted'].includes(event.detail?.state)) return;
      restricted = true;
      stopHealth();
      restrictHome(root, '当前授权已变更，请重新打开病例。');
    });
    try {const id=query.get('case_id');const data=await api('/api/cases/'+(id?encodeURIComponent(id):'default')+'/workspace');if(restricted||!root.isConnected)return;const workspace=data.workspace||{};if(workspace.case?.role==='researcher') {stopHealth();restrictHome(root,'当前检查为研究只读权限。');return;}$('#tui-case').textContent=(workspace.case?.title||'当前检查')+' ▾';window.MindSpineCaseContext?.setCaseId(workspace.case?.id);const jobs=workspace.gait_jobs||[];const timeline=workspace.legacy_timeline||[];const rows=[...jobs.map(j=>({type:'步态评估',date:j.created_at,status:({completed:'已完成',running:'分析中',queued:'排队中',rejected:'需重新采集',failed:'分析失败',cancelled:'已取消'})[j.status]||'待处理',title:j.filename||j.title||'步态视频',url:href('gait-workspace.html',{job_id:j.id||j.job_id})})),...timeline.map(r=>({type:r.type==='rgb'?'体表评估':r.type==='dr'?'DR 影像':'检查资料',date:r.created_at||r.date,status:'已保存',title:r.title||'影像与测量记录',url:href('personal-case.html')}))];const stamp=v=>typeof v==='number'?v*1000:Date.parse(v)||0;rows.sort((a,b)=>stamp(b.date)-stamp(a.date));list.replaceChildren();for(const row of rows.slice(0,records?30:2)){const item=el('article',null,'tui-record');const text=el('div');text.append(el('h3',row.type));const date=new Date(stamp(row.date));text.append(el('p',(stamp(row.date)?date.toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'日期未记录')+'　'+row.title));item.append(text,el('span',row.status,'tui-record-status'),link('查看结果 ›',row.url));list.append(item);}if(!rows.length)list.append(el('p','当前检查暂无记录，可开始采集。','tui-empty'));}catch(e){if(restricted||!root.isConnected)return;list.replaceChildren(el('p',e.message,'tui-error'));$('#tui-case').textContent='切换检查';}
  }
  function captureShortcut() {const mode=new URLSearchParams(location.search).get('terminal_capture');if(!['rgb','gait'].includes(mode))return;const button=$('.terminal-camera-button');if(!button)return;const u=new URL(location.href);u.searchParams.delete('terminal_capture');history.replaceState({},'',u.pathname+u.search);button.click();}
  function boot(){try{document.body.classList.add('terminal-refined');if(!$('#chrome'))nav();void home().catch(()=>window.SpineTerminalBoot?.fail());captureShortcut();window.SpineTerminalBoot?.ready('page');}catch(error){window.SpineTerminalBoot?.fail();console.error('Terminal page initialization failed',error);}}
  if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
