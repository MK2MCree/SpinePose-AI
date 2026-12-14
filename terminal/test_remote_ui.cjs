'use strict';
// Exercise the actual preview library and both existing workspace file handlers with synthetic media.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('../site/node_modules/playwright');
const dir = path.join(__dirname, 'public');
const web = path.join(__dirname, '..', 'web');
const origin = 'http://127.0.0.1:18767';
const assets = {'remote-captures.js':'remote-captures.js', 'remote-captures.css':'remote-captures.css',
  'native-bridge.js':'native-bridge.js', 'capture.js':'app.js', 'capture.css':'styles.css'};

(async () => {
  const executablePath = process.env.CHROME_PATH || [
    'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium'
  ].find(candidate => fs.existsSync(candidate));
  const browser = await chromium.launch({executablePath, headless:true});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:800}});
    page.setDefaultTimeout(7000);
    const photo = Buffer.from(await page.evaluate(() => document.createElement('canvas').toDataURL('image/jpeg').split(',')[1]), 'base64');
    const movie = fs.readFileSync(path.join(__dirname, 'tests/remote-preview-tiny.mp4')); // 1 s blue 32×32 H.264.
    const jpg='20261124-120000-abababababab.jpg', mp4='20261124-120001-cdcdcdcdcdcd.mp4';
    const files=new Map([[jpg,photo],[mp4,movie]]);
    const items=[...files].map(([name,data])=>({name, kind:name===jpg?'photo':'video',size:data.length,
      url:'/terminal/remote/media/'+name,createdAt:1700000000}));
    const boot='1234abcd1234abcd', savedItems=new Map(), savedRequests=[], mediaRequests=[];
    let bound=false, online=false, authenticated=true, seq=0, materials=[], recorded=[];
    const mutations=[], errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    await page.route('**/*', async route=>{
      const url=new URL(route.request().url()), p=url.pathname, method=route.request().method();
      const send=(status,json)=>route.fulfill({status,json});
      if (url.origin!==origin) return route.abort();
      if (p==='/terminal/camera') return route.fulfill({path:path.join(dir,'index.html')});
      if (p.startsWith('/terminal/') && assets[p.slice(10)]) return route.fulfill({path:path.join(dir, assets[p.slice(10)])});
      if(p==='/terminal/session') return send(200,{token:'testtoken'});
      if(p==='/terminal/remote/state') return send(200,{boot,seq,recording:'idle',events:recorded.filter(e=>e.id>Number(url.searchParams.get('after')))});
      if(p==='/terminal/remote/bind'){assert.equal(method,'POST');assert.equal(route.request().postDataJSON().code,'012345');
        assert.equal(route.request().headers()['x-terminal-token'],'testtoken');bound=true;return send(200,{bound:true});}
      if(p.startsWith('/terminal/remote/saved/')){
        assert.equal(method,'GET');
        assert.equal(route.request().headers()['x-terminal-token'],'testtoken');
        savedRequests.push({p,bound});
        if(!bound) return send(403,{error:'phone_not_bound'});
        return savedItems.has(p) ? send(200,savedItems.get(p)) : send(404,{error:'saved_event_unavailable'});
      }
      if(p.startsWith('/terminal/remote/media')) {
        if(!bound) return send(403,{error:'phone_not_bound'});
        if(p.endsWith('/media')) return send(200,{items:materials,nextBefore:null});
        const name=p.split('/').pop();mediaRequests.push(name);
        if(!files.has(name)) return send(404,{error:'media_not_found'});
        return route.fulfill({contentType:name===jpg?'image/jpeg':'video/mp4',body:method==='HEAD'?'':files.get(name)});
      }
      if(p==='/camera/frame.jpg') return route.fulfill({contentType:'image/jpeg',body:photo});
      if(p==='/api/auth/me') return online ? send(authenticated?200:401,{user:authenticated?{id:'tester'}:null}) : send(503,{error:'backend_offline'});
      if(p==='/login.html') return route.fulfill({contentType:'text/html; charset=utf-8',body:'<a href="/health-home.html">模拟登录完成</a>'});
      if(p==='/health-home.html') return route.fulfill({contentType:'text/html',body:'<script src="/terminal/remote-captures.js" defer></script><body></body>'});
      if(p==='/personal-workspace.html'||p==='/gait-workspace.html'){
        const js=p.includes('personal')?'personal-app.js':'gait-workspace.js';
        const html=fs.readFileSync(path.join(web,p.slice(1)),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
          .replace('</head>', '<script>window.MindSpineAuth={requireUser:async()=>true}</script><script src="/terminal/native-bridge.js"></script>'+
             '<script src="/shell.js" defer></script><script src="/'+js+'" defer></script><script src="/terminal/remote-captures.js" defer></script></head>');
        return route.fulfill({contentType:'text/html; charset=utf-8',body:html});
      }
      if(['/shell.js','/personal-app.js','/gait-workspace.js'].includes(p)) return route.fulfill({path:path.join(web,p.slice(1))});
      if(p.startsWith('/api/')) {if(method!=='GET') mutations.push(p);return send(200,{workspace:{case:{id:'case-demo'}},health:{available:true},jobs:[]});}
      return route.fulfill({status:404,body:''});
    });
    const dialog=page.getByRole('dialog',{name:'终端素材库'});
    await page.goto(origin+'/terminal/camera?mode=preview');
    await page.getByRole('button',{name:'终端素材库',exact:true}).click();
    if (!await dialog.locator('details').evaluate(details => details.open))
      await dialog.getByText('数字键盘',{exact:true}).click();
    for (const digit of '012345') await dialog.getByRole('button',{name:digit,exact:true}).click();
    assert.equal(await page.getByLabel('手机素材码').inputValue(),'012345');
    await page.getByRole('button',{name:'连接素材库'}).click();
    await page.getByText('终端尚无这部手机遥控拍摄的匹配素材。').waitFor();
    materials=items;seq=2;recorded=[{id:1,type:'photo_capturing'},{id:2,type:'photo_saved'}];
    await page.getByText('手机拍摄的照片已保存',{exact:true}).waitFor({state:'attached'});
    await dialog.getByText(jpg,{exact:true}).waitFor();
    const row=name=>dialog.locator('.remote-file-row').filter({hasText:name});
    await row(mp4).getByText('预览',{exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('.remote-library video')?.readyState>=1);
    const download=page.waitForEvent('download');await dialog.getByText('下载原件').click();
    const downloaded=await download;assert.equal(downloaded.suggestedFilename(),mp4);
    assert.deepEqual(fs.readFileSync(await downloaded.path()),movie);
    await dialog.getByText('＋步态视频').click();
    await dialog.getByText('工作台暂时无法连接。仍可在这里预览或下载原件。').waitFor();
    assert.equal(new URL(page.url()).pathname,'/terminal/camera');
    online=true; authenticated=false;
    await dialog.getByText('＋步态视频').click();
    await dialog.getByRole('link',{name:'登录并打开步态评估'}).click();
    await page.waitForURL('**/login.html');
    authenticated=true; bound=false;
    const moduleNavigation=page.waitForRequest(req=>req.isNavigationRequest() &&
      new URL(req.url()).pathname==='/gait-workspace.html');
    await page.getByText('模拟登录完成').click();
    assert.equal(new URL((await moduleNavigation).url()).searchParams.has('case_id'),false,
      'login handoff should not carry the old case; the workspace can select its own default after loading');
    await page.waitForURL('**/gait-workspace.html*');
    await page.getByLabel('手机素材码').fill('012345');
    await dialog.getByText('连接素材库').click();
    await dialog.getByText('＋步态视频').click();
    await page.waitForURL('**/gait-workspace.html*');
    await page.waitForFunction(name=>document.getElementById('gait-file-name').textContent.includes(name),mp4);
    assert.equal(await page.locator('#gait-file').evaluate(input=>input.files[0].name),mp4);
    await page.waitForFunction(()=>!document.querySelector('.remote-library').open);
    await page.evaluate(()=>history.replaceState({},'',location.pathname+'?case_id=case-demo'));
    await page.getByRole('button',{name:'终端素材库',exact:true}).click();
    await row(jpg).getByText('＋体表影像').click();
    await page.waitForURL('**/personal-workspace.html*');
    await page.waitForFunction(name=>document.getElementById('rgb-file-name').textContent===name,jpg);
    assert.equal(new URL(page.url()).searchParams.get('case_id'),'case-demo');
    assert.equal(await page.locator('#btn-personal-rgb-analyze').isEnabled(),true);

    // A saved notice can point to an older file than the first page of the gallery.
    // Give the gallery different (valid) captures to catch accidental "use latest" behaviour.
    const newer=items.map(item=>{
      const name=item.name.replace('12000','13000');
      files.set(name,files.get(item.name));
      return {...item,name,url:'/terminal/remote/media/'+name};
    });
    async function previewWithNotice(type, id) {
      seq=0;recorded=[];materials=newer;
      const initial=page.waitForResponse(r=>new URL(r.url()).pathname==='/terminal/remote/state');
      await page.goto(origin+'/terminal/camera?mode=preview');
      await (await initial).finished();
      seq=id;recorded=[{id,type}];
      const action=page.getByRole('button',{name:type==='photo_saved'?'导入这张体表影像':'导入这段步态视频',exact:true});
      await action.waitFor();
      return action;
    }
    for (const [index,item] of items.entries()) {
      const id=10+index, target='/terminal/remote/saved/'+boot+'/'+id;
      savedItems.set(target,item);
      bound=index!==0; // The photo needs a link code. The video session is already bound.
      const start=savedRequests.length;
      const action=await previewWithNotice(item.kind==='photo'?'photo_saved':'record_saved',id);
      await action.click();
      if(!bound) {
        await dialog.getByLabel('手机素材码').fill('012345');
        await dialog.getByRole('button',{name:'连接素材库'}).click();
      }
      await page.waitForFunction(([kind,name])=>kind==='photo'
        ? typeof personalApp!=='undefined' && personalApp.rgbFile?.name===name
        : document.getElementById('gait-file')?.files?.[0]?.name===name,[item.kind,item.name]);
      const calls=index===0?[{p:target,bound:false},{p:target,bound:true}]:[{p:target,bound:true}];
      assert.deepEqual(savedRequests.slice(start),calls,'bind and retry the clicked event');
      assert.equal(new URL(page.url()).pathname,item.kind==='photo'?'/personal-workspace.html':'/gait-workspace.html');
    }
    for (const mismatch of [false,true]) {
      const id=mismatch?21:20, target='/terminal/remote/saved/'+boot+'/'+id;
      if(mismatch) savedItems.set(target,items[1]); // A photo notice must not import a video.
      const action=await previewWithNotice('photo_saved',id);
      const start=mediaRequests.length;
      await action.click();
      await row(newer[0].name).waitFor();
      await dialog.getByText(/请在终端素材库中选择原件/).waitFor();
      assert.equal(savedRequests.at(-1).p,target);
      assert.equal(new URL(page.url()).pathname,'/terminal/camera');
      assert.deepEqual(mediaRequests.slice(start),[],'expired or mismatched notice must require explicit file selection');
      await dialog.getByRole('button',{name:'关闭',exact:true}).click();
    }
    assert.deepEqual(mutations,[],'selection must never auto-run analysis or archive');
    assert.deepEqual(errors,[],'no browser exceptions');
    console.log('Remote UI passed: exact saved photo/video, bound retry, unavailable/mismatched fallback, download, gated import and case context.');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
