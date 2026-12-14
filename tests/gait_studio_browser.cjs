'use strict';
// Exercise the shipped documents in Chromium. Every request is locally fulfilled,
// including camera, account, job and report requests. No hardware or database.
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const {chromium}=require('../site/node_modules/playwright');
const root=path.resolve(__dirname,'..');
const camera=path.join(root,'terminal/public'), web=path.join(root,'web');
const video=fs.readFileSync(path.join(root,'terminal/tests/remote-preview-tiny.mp4'));
const origin='http://127.0.0.1:18762';
const files={'camera':'index.html','capture.css':'styles.css','capture.js':'app.js',
 'remote-captures.js':'remote-captures.js','remote-captures.css':'remote-captures.css'};
const png=path.join(web,'assets/case-demo/video-pose-overlay.png');
const snapshots=process.env.STUDIO_TEST_SNAPSHOTS;
const sizes=[[1440,900],[1280,800],[1024,768],[768,1024],[844,390],[390,844],[320,640]];
const shot=async(p,name)=>{
  if (snapshots) {
    fs.mkdirSync(snapshots,{recursive:true});
    await p.screenshot({path:path.join(snapshots,name+'.png'),animations:'disabled'});
  }
};
(async()=>{
 const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium'].find(x=>fs.existsSync(x));
 const browser=await chromium.launch({executablePath,headless:true});
 try{
  const ctx=await browser.newContext({locale:'zh-CN',reducedMotion:'reduce',viewport:{width:1440,height:900}});
  const p=await ctx.newPage();p.setDefaultTimeout(5200);
  const errors=[],posts=[];
  let display='single',online=true,recording={state:'idle'};
  p.on('pageerror',e=>errors.push(e.message));
  const current=()=>({id:'clip',filename:'walk.mp4',case_id:'case1',status:display==='selection'?'rejected':'completed',
    options:{analysis_mode:display==='multi'?'all':'single'},progress:100,review:{archived:posts.includes('/api/gait/jobs/clip/review')}});
  const preview=()=>({quality:{passed:display!=='selection',sampled_frames:10,valid_frames:9},tracking:{tracks:[{track_id:1},{track_id:2}]},
    source:{video:{width:32,height:32,fps:10}},preview:{fps:10},requires_target_selection:display==='selection',multi_subject:display==='multi',
    prediction:display==='single'?{label:'示例类别',scores:{A:.5,B:.3,C:.2}}:null,
    subject_results:[1,2].map(track_id=>({track_id,quality:{passed:true}})),
    file_urls:{'input_preview.mp4':'/fixture/a.mp4','overlay.mp4':'/fixture/b.mp4',...(display==='single'?{'masks.mp4':'/fixture/c.mp4'}:{})}});
  await ctx.route('**/*',route=>{
    const req=route.request();const url=new URL(req.url());const u=url.pathname;
    if (url.origin!==origin) { errors.push('external request');return route.abort(); }
    if(req.method()!=='GET')posts.push(u);
    const send=json=>route.fulfill({json});
    if(u==='/api/auth/me')return send({user:{id:'local',username:'test'}});
    if(u==='/api/gait/health')return send({health:{available:true}});
    if(u.endsWith('/workspace'))return send({workspace:{case:{id:'case1',title:'步态随访'}}});
    if(u==='/api/gait/jobs'&&req.method()==='GET')return send({jobs:[current()]});
    if(u==='/api/gait/jobs/clip/report')return send({report:preview()});
    if(u.startsWith('/api/gait/jobs'))return send({job:current()});
    if(u.startsWith('/fixture/')||u.endsWith('.mp4')){
      const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers().range||'');
      const headers={'Accept-Ranges':'bytes'};
      if(!range)return route.fulfill({headers,contentType:'video/mp4',body:video});
      const start=Number(range[1]),end=Math.min(video.length-1,Number(range[2]||video.length-1));
      if(start>end)return route.fulfill({status:416,headers:{'Content-Range':'bytes */'+video.length}});
      headers['Content-Range']='bytes '+start+'-'+end+'/'+video.length;
      return route.fulfill({status:206,headers,contentType:'video/mp4',body:video.subarray(start,end+1)});
    }
    if(u==='/terminal/session')return send({token:'synthetic'});
    if(u==='/terminal/status')return send({camera:{online,ageSeconds:online ? .15 : 6,frames:51},backend:{online:true,ready:true},recording});
    if(u==='/terminal/remote/state')return send({seq:0,boot:1,events:[],recording:'recording',elapsedSeconds:7});
    if(u==='/camera/frame.jpg')return online?route.fulfill({contentType:'image/png',path:png}):route.fulfill({status:503,body:''});
    if(u==='/camera/record/start'){
      assert.equal(req.postDataJSON().durationSeconds,15);
      recording={state:'recording',id:'mock',durationSeconds:2};
      return send(recording);
    }
    if(u==='/camera/record/stop'){recording.state='ready';return send(recording);}
    if(u==='/camera/record/discard')return send({});
    if(u.startsWith('/terminal/')&&files[path.basename(u)])return route.fulfill({path:path.join(camera,files[path.basename(u)])});
    const file=path.join(web,u);
    if(file.startsWith(web+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile())return route.fulfill({path:file});
    return route.fulfill({status:404,body:''});
  });
  const l=q=>p.locator(q),click=q=>l(q).click();
  async function matrix(key){
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height});
      await p.emulateMedia({colorScheme:width===768||width===320?'dark':'light'});
      await p.evaluate(async()=>{await document.fonts.ready;await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))});
      const dims=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]);
      await shot(p,key+'-'+width);
      assert.ok(dims[0]<=width+1,key+' overflow at '+width+' by '+(dims[0]-width));
      if(key.startsWith('camera'))assert.ok(dims[1]<=height+1,key+' vertical overflow at '+width+' by '+(dims[1]-height));
    }
    await p.setViewportSize({width:1280,height:800});
  }
  await p.goto(origin+'/gait-workspace.html');
  await l('#gait-case-label').filter({hasText:'步态随访'}).waitFor();
  await matrix('empty');
  await click('#gait-more');await click('#gait-setup summary');
  assert.ok(await l('#gait-analysis-mode').isVisible());
  await p.keyboard.press('Escape');
  await l('#gait-file').setInputFiles({name:'walk.mp4',mimeType:'video/mp4',buffer:video});
  await l('#gait-size-row').waitFor();
  await l('#gait-case-choice').selectOption('current');
  await matrix('preview');
  await click('#gait-start');
  await l('#gait-frames canvas').nth(7).waitFor();
  await matrix('single');
  await l('#gait-frames button').nth(4).click();
  assert.ok(await l('#gait-video-masks').evaluate(v=>v.currentTime > v.duration * .5));
  await click('[data-view=overlay]');
  assert.ok(await l('#gait-frames').isHidden());
  await click('#gait-frame-next');
  await click('#gait-results-link');await click('#gait-archive');
  assert.ok(await l('#gait-confirm-save').isDisabled());
  await l('#gait-verified').check();await click('#gait-confirm-save');
  await l('#gait-review-message').filter({hasText:'已归入'}).waitFor();
  assert.deepEqual(posts,['/api/gait/jobs','/api/gait/jobs/clip/review']);
  for (display of ['multi','selection']) {
    await p.goto(origin+'/gait-workspace.html?case_id=case1&job_id=clip');
    await l(display==='multi'?'.gait-subject-card':'#gait-target-prompt').first().waitFor();
    await matrix(display);
    assert.ok(await l('#gait-archive').isDisabled());
  }
  await p.goto(origin+'/terminal/camera?mode=gait');
  await l('#liveBadge').waitFor();
  await matrix('camera-gait');
  await click('#toggleGrid');await click('#cameraOptions');assert.ok(await l('#gridSetting').isChecked());
  await l('#durationSetting').selectOption('15');await click('#settingsClose');
  await click('#captureAction');await l('#stopRecording').waitFor({timeout:7000});
  assert.equal(await l('#recordTime').innerText(),'00:02');
  await click('#stopRecording');await l('#reviewVideo').waitFor();
  await click('#retake');await l('#liveBadge').waitFor();
  online=false;await l('#cameraMask').waitFor();assert.ok(await l('#captureAction').isDisabled());
  online=true;
  await p.goto(origin+'/terminal/camera?mode=preview');
  await l('#liveBadge').waitFor();await matrix('camera-preview');
  assert.equal(await l('#recordTime').innerText(),'00:07');
  assert.ok(await l('#captureAction').isHidden());
  await p.goto(origin+'/terminal/camera?mode=rgb');
  await l('#liveBadge').waitFor();
  await click('#cameraOptions');
  assert.ok(await l('#durationRow').isHidden());
  assert.deepEqual(errors,[]);
  console.log('Gait and capture browser checks passed.',sizes.length*7,'layouts; no external requests.');
 }finally{await browser.close()}
})().catch(error=>{console.error(error.stack);process.exitCode=1});
