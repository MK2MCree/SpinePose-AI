'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const vm = require('node:vm');
const {readFileSync} = require('node:fs');

function source(filename) {
  return readFileSync(path.join(__dirname, '../web', filename), 'utf8');
}
function deferred() {
  let resolve, reject;
  const promise = new Promise((yes,no) => {resolve=yes;reject=no});
  return {promise, resolve, reject};
}
function harness() {
  const timers = new Map(), nodes = new Map();
  const writes = [], state = {caseId:'case-A', frame:null, saved:[], logs:[]};
  let clock = 0;
  const context = {
    console:{error(){},log(){}}, FormData: class {append(){}}, URLSearchParams,
    document:{addEventListener(){}}, window:{
      location:{hostname:'localhost',search:''},
      MindSpineCaseContext:{id:()=>state.caseId,setCaseId:id=>{state.caseId=id}},
      setTimeout:fn=>{const id=++clock;timers.set(id,fn);return id},
      clearTimeout:id=>timers.delete(id),
    },
  };
  const app=vm.runInNewContext(source('app.js')+'\napp',context);
  for (const name of ['renderBatchProgress','renderXrayBatchList','renderRGBBatchList','renderPseudoCTBatchList',
      'updateBatchCardVisibility','updateXrayBatchFolderUI','updateRgbBatchFolderUI','updateRGBMetrics','updateXrayMetrics',
      'updatePseudoCTMetrics','updateReportAudienceButtons','updatePseudoCTModeButtons','fetchReportAIStatus']) app[name]=()=>{};
  app.el=id=>nodes.get(id) || null;
  app.updateDisplay=(image)=>{state.frame=image};
  app.setStatus=(text)=>state.logs.push(text);
  app.fetchJson=(url,options)=>{
    const response=deferred();
    writes.push({url,options,response});
    return response.promise;
  };
  const finish=(i,result)=>writes[i].response.resolve({code:200,...result});
  const runTimer=()=>{const [id,fn]=timers.entries().next().value; timers.delete(id);return fn()};
  Object.assign(app,{currentImageId:'A',currentImageFilename:'A.jpg',currentImageOrigin:'upload'});
  return {app,context,nodes,state,writes,finish,timers,runTimer};
}

test('last requested upload wins even when the first one completes later',async()=>{
  const {app,state,finish}=harness();
  const a=app.triggerUpload({name:'a'}), b=app.triggerUpload({name:'b'});
  finish(1,{id:'B',preview_b64:'second'});await b;
  finish(0,{id:'A',preview_b64:'first'});await a;
  assert.equal(app.currentImageId,'B');
  assert.equal(state.frame,'second');
});
test('selection change removes the previous id before parsing, including on failure',async()=>{
  const {app,state,finish,writes}=harness();
  const loading=app.triggerUpload({name:'new'});
  const xray=app.runXray();
  assert.equal(writes.length,1);
  await xray;
  finish(0,{code:422,message:'bad file'});await loading;
  assert.equal(app.currentImageId,null);assert.equal(state.frame,null);
});
test('late inference cannot redraw or archive the previous image',async()=>{
  const {app,state,writes,finish}=harness();
  app.saveDoctorExamResult=async()=>{state.saved.push('stale');return true};
  const older=app.runXray(),newer=app.triggerUpload({name:'b'});
  finish(1,{id:'B',preview_b64:'B'});await newer;
  finish(0,{main_img_b64:'old result',angles:{LL:12}});await older;
  assert.equal(state.frame,'B');assert.deepEqual(state.saved,[]);assert.equal(writes.length,2);
});
test('changing the case before results arrive prevents cross-case auto-save',async()=>{
  const {app,state,finish}=harness();
  app.saveDoctorExamResult=async()=>{state.saved.push(state.caseId);return true};
  const older=app.runXray();state.caseId='case-B';
  finish(0,{main_img_b64:'old result',angles:{LL:12}});await older;
  assert.deepEqual(state.saved,[]);assert.equal(state.frame,null);
});
test('a late save acknowledgement does not overwrite the active case',async()=>{
  const {app,state,finish}=harness();
  const save=app.saveDoctorExamResult({angles:{LL:20}},{imageId:'A',filename:'a',scale:1.5});
  state.caseId='case-B';app.currentImageId='B';
  finish(0,{entry:{case_id:'case-A'}});assert.equal(await save,true);assert.equal(state.caseId,'case-B');
});
test('DICOM metadata and automatic scale are retired when switching to JPEG',async()=>{
  const {app,nodes,finish}=harness();
  const flags=new Set(['hidden']);
  nodes.set('dicom-settings',{classList:{add:n=>flags.add(n),remove:n=>flags.delete(n)}});
  nodes.set('scale-input',{value:'1.5',defaultValue:'1.5'});
  const one=app.triggerUpload({name:'test.dcm'});
  finish(0,{id:'A',preview_b64:'A',dicom_info:{ww:900,wl:450,auto_scale:2,min_v:0,max_v:500}});
  await one;
  assert.equal(+app.el('scale-input').value,2);assert.ok(!flags.has('hidden'));
  const two=app.triggerUpload({name:'test.jpg'});
  finish(1,{id:'B',preview_b64:'B',dicom_info:{ww:null,auto_scale:1.5}});
  await two;
  assert.ok(flags.has('hidden'));assert.equal(+app.el('scale-input').value,1.5);
});
test('mode switch prevents reuse of an old asset id',async()=>{
  const {app,writes}=harness();
  app.setMode('rgb');const rgb=app.runRgb();
  assert.equal(app.currentImageId,null);assert.equal(writes.length,0);await rgb;
});
for (const method of ['runRgb','cropRgb','updateWindowing','runPseudoCTSingle']) {
  test(method+' cannot repopulate a cleared workspace',async()=>{
    const {app,finish,state}=harness();
    const loading=app[method]({name:'test'});app.clear();
    finish(0,{main_img_b64:'old',item:{generated_url:'stale',filename:'old'}});
    await loading;
    assert.equal(state.frame,null);assert.equal(app.pseudoctItems.length,0);
    assert.equal(state.logs.at(-1),'工作区已清空');
  });
}
test('a delayed window response cannot overwrite the newer window',async()=>{
  const {app,finish,state}=harness();
  const a=app.updateWindowing(),b=app.updateWindowing();
  finish(1,{main_img_b64:'new'});await b;finish(0,{main_img_b64:'old'});await a;
  assert.equal(state.frame,'new');
});
test('an in-flight poll cannot restart its timer after stop',async()=>{
  const {app,finish,timers,runTimer}=harness();
  app.startBatchPolling('xray','job-1');
  const running=runTimer();app.stopBatchPolling('xray');
  finish(0,{job:{status:'running',items:[]}});
  await running;
  assert.equal(timers.size,0);assert.equal(app.xrayBatchJob,null);
});
test('replaced poll cannot cancel the current job',async()=>{
  const {app,finish,timers,runTimer,writes}=harness();
  app.startBatchPolling('xray','old');const a=runTimer();
  app.startBatchPolling('xray','current');
  finish(0,{job:{status:'completed',items:[]}});await a;
  assert.equal(timers.size,1);
  const b=runTimer();assert.match(writes[1].url,/current/);
  finish(1,{job:{status:'completed',items:[],job_id:'current'}});await b;
  assert.equal(app.xrayBatchJob.job_id,'current');assert.equal(timers.size,0);
});
test('batch preview retires the previous single-image report target',()=>{
  const {app,state}=harness();
  app.xrayBatchJob={items:[{status:'success',filename:'new.jpg',preview_url:'preview'}]};
  app.previewXrayBatchItem(0);assert.equal(state.frame,'preview');assert.equal(app.currentImageId,null);
});
test('all demonstration trends resolve to a record of the right type, date and value',()=>{
  const window={location:{search:'?demo=1'}};
  vm.runInNewContext(source('spine-demo.js'),{window,URLSearchParams});
  const {entries,trends}=window.MindSpineDemo.personalCase();
  const spec={dr_ll:['dr',p=>p.angles.LL],clinical_cobb:['clinical',p=>p.cobb_angle],
    checkin_pain:['checkin',p=>p.pain_score],video_positive:['video',p=>p.protocol_quality]};
  for(const [type,points] of Object.entries(trends)){
    const [kind,extract]=spec[type];
    assert.equal(points.length,entries.filter(e=>e.kind===kind).length);
    for(const p of points){
      const row=entries.find(e=>e.id===p.entry_id);
      assert.equal(row.kind,kind); assert.equal(row.recorded_at,p.date);assert.equal(extract(row.payload),p.value);
    }
  }
});
test('summary change requires explicit comparability for the entire group',()=>{
  const app=vm.runInNewContext(source('personal-case.js')+'\npersonalCaseApp',{window:{},document:{addEventListener(){}}});
  const points=[{value:2,comparable:true},{value:5}];
  assert.doesNotMatch(app.seriesChange(points,'°','empty'),/较上次/);
  points[1].comparable=true;
  assert.match(app.seriesChange(points,'°','empty'),/较上次/);
});

// Use an in-memory response and a recorded download. No network or PDF is needed.
function reportHarness() {
  const env=harness(), {app, context}=env;
  const requests=[],downloads=[];
  context.window.confirm=()=>true;
  context.URL={createObjectURL:()=> 'blob:local-sample',revokeObjectURL(){}};
  context.fetch=url=>{
    const request=deferred(); requests.push({url,request});return request.promise;
  };
  app.downloadUrl=(url,name)=>downloads.push(name);
  Object.assign(app,{reportAiReady:true,reportAudience:'personal',hasMeasurement:true,mode:'xray'});
  const release=()=>requests.forEach(r=>r.request.resolve({ok:true,blob:async()=>({})}));
  return {...env,requests,downloads,release};
}
test('report confirmation is cleared on selection of another image',async()=>{
  const {app,finish}=reportHarness();
  app.toggleReportAI();
  assert.equal(app.reportAiEnabled,true);
  const next=app.triggerUpload({name:'new.jpg'});
  finish(0,{id:'B',preview_b64:'B'});await next;
  assert.equal(app.reportAiEnabled,false);
});
test('a different case cannot inherit the previous personal report confirmation',async()=>{
  const {app,state,requests,release}=reportHarness();
  app.toggleReportAI();state.caseId='case-B';
  const run=app.exportPdf();release();await run;
  assert.equal(requests.length,0);
  assert.equal(app.reportAiEnabled,false);
});
test('failed remeasurement clears the old PDF target',async()=>{
  const {app,requests,release,finish}=reportHarness();
  const retry=app.runXray();finish(0,{code:422,message:'failed'});await retry;
  const pdf=app.exportPdf();release();await pdf;
  assert.equal(requests.length,0);
});
test('switching report audience discards the old download',async()=>{
  const {app,downloads,requests,release}=reportHarness();
  const pdf=app.exportPdf();
  assert.equal(requests.length,1);
  app.setReportAudience('doctor');release();await pdf;
  assert.equal(downloads.length,0);
});
test('duplicate export clicks start only one request and one download',async()=>{
  const {app,downloads,requests,release}=reportHarness();
  app.toggleReportAI();
  const a=app.exportPdf(),b=app.exportPdf();
  release();await Promise.all([a,b]);
  assert.equal(requests.length,1);
  assert.equal(downloads.length,1);
  assert.match(requests[0].url,/use_ai=1/);
  const again=app.exportPdf();release();await again;
  assert.equal(requests.length,2);
});
