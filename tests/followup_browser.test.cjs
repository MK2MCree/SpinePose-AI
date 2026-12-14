/** Production follow-up pages. Immutable demo and synthetic case records with all requests intercepted. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('../site/node_modules/playwright');

const source = path.resolve(__dirname, '../web');
const origin = 'http://preview.invalid';
const candidates = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]
  .filter(Boolean).map(dir => path.join(dir, 'Google/Chrome/Application/chrome.exe'));
const executablePath = process.env.BROWSER_EXECUTABLE_PATH || candidates.find(fs.existsSync);

async function exercise(browser, width, height, dark) {
  const ctx = await browser.newContext({locale:'zh-CN', viewport:{width,height}, reducedMotion:'reduce',
    colorScheme:dark ? 'dark' : 'light'});
  const page = await ctx.newPage();
  const errors = [];
  page.setDefaultTimeout(4500);
  page.on('pageerror', e => errors.push(e.message));
  await ctx.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === origin && url.pathname === '/api/auth/me') {
      return route.fulfill({json:{code:200,user:null}});
    }
    if (url.origin === origin && url.pathname === '/favicon.ico') return route.fulfill({status:204});
    const file = path.resolve(source, '.' + decodeURIComponent(url.pathname));
    if (url.origin === origin && file.startsWith(source + path.sep) &&
        fs.statSync(file,{throwIfNoEntry:false})?.isFile()) return route.fulfill({path:file});
    errors.push(url.pathname);
    return route.abort();
  });
  async function check(pageName) {
    if (process.env.FOLLOWUP_SCREENSHOTS) {
      await page.screenshot({path:path.join(process.env.FOLLOWUP_SCREENSHOTS, `${pageName}-${width}.png`)});
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true, pageName);
    assert.deepEqual(errors,[]);
  }
  try {
    await page.goto(origin + '/health-home.html?demo=1');
    await page.locator('[data-plan]').waitFor();
    await check('health');
    assert.match(await page.locator('[data-plan]').getAttribute('aria-label'),/75%/);
    await page.locator('[data-plan]').click();
    await page.locator('dialog.record-sheet[open] [data-dismiss]').click();
    const bars = page.locator('#followup-view .plot-bar');
    assert.equal(await bars.count(),2);
    await bars.first().click();
    assert.match(await page.locator('#followup-view .plot-main').innerText(), /41\.6/);
    await page.locator('#followup-view .plot-go').click();
    await page.locator('dialog.record-sheet[open] a').click();
    await page.waitForURL(/personal-case\.html\?.*demo=1.*#entry=demo-dr-feb/);
    await page.locator('#recordDetail .rec-tools').waitFor();
    assert.match(await page.locator('#recordDetail').innerText(), /41\.6/);
    await check('record');
    const back = page.locator('button.case-back');
    if (await back.isVisible()) await back.click();
    await check('archive');
    assert.ok(await page.locator('.page-header h1').evaluate(el => parseFloat(getComputedStyle(el).fontSize) > 25));
    await page.locator('[data-filter="surface,rgb"]').click();
    await page.locator('#caseList button[data-record="demo-surface-cloud-aug"]').click();
    await page.locator('#recordDetail .record-media').first().click();
    await page.locator('dialog.asset-sheet img').evaluate(el => el.decode());
    await page.keyboard.press('Escape');
    if (await back.isVisible()) await back.click();
    await page.locator('[data-filter="all"]').click();
    await page.locator('#searchbox').fill('Cobb');
    const filtered = page.locator('#caseList .hist-row');
    assert.equal(await filtered.count(),1);
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await page.locator('#case-print-records .record').count(),1);
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    const download = page.waitForEvent('download');
    await page.locator('#case-export').click();
    const file = await download;
    assert.match(file.suggestedFilename(),/1条\.csv$/);
    const csv = fs.readFileSync(await file.path(),'utf8');
    assert.match(csv,/20\.6/);
    assert.doesNotMatch(csv,/41\.6/);
    await filtered.click();
    await page.locator('#recordDetail .rec-tools a[href*="health-agent"]').click();
    await page.locator('#agent-quote .row').waitFor();
    assert.match(await page.locator('#agent-quote').innerText(),/临床复查/);
    await page.locator('#agent-send-button').click();
    assert.match(await page.locator('.assistant .message-text').last().innerText(),/20\.6/);
    await page.locator('.citations button').first().click();
    assert.match(await page.locator('dialog.record-sheet[open]').innerText(),/20\.6/);
    await page.keyboard.press('Escape');
    await check('answer');
    await page.locator('#agent-sidebar-toggle').click();
    await page.locator('#agent-new-chat').click();
    await page.locator('.talk-welcome').waitFor();
    await check('agent');
    await page.locator('.sample-qs button').last().click();
    assert.match(await page.locator('.assistant .message-text').last().innerText(),/0\.94/);
    await page.locator('#agent-sidebar-toggle').click();
    await page.locator('#agent-restore').click();
    assert.ok(await page.locator('.assistant').count() > 1);
    await page.locator('#agent-add-button').click();
    await check('agent-menu');
    await page.locator('#agent-pick-record').click();
    await page.locator('dialog .ref-picker .hist-row').first().click();
    await page.locator('#agent-quote button[aria-label="移除引用"]').click();
    assert.equal(await page.locator('#agent-quote').isVisible(),false);
    assert.deepEqual(errors,[]);
    // A selected entry is looked up by ID in this workspace. Only its numeric fields travel in a prompt.
    const id = 'b'.repeat(32);
    const record = {id:'example',kind:'clinical',title:'测试资料',recorded_at:'2026-06-17',
      payload:{cobb_angle:13,diagnosis:'测试内容',note:'不应自动发送'},source_filename:'private.pdf'};
    let sent;
    await page.route(origin + '/api/agent/plugins', r => r.fulfill({json:{code:200,plugins:[]}}));
    await page.route(`${origin}/api/cases/${id}/workspace`, r => r.fulfill({json:{code:200,
      workspace:{case:{id,title:'测试病例',role:'owner'},legacy_timeline:[record],messages:[]}}}));
    await page.route(`${origin}/api/cases/${id}/agent/messages`, r => {
      sent = r.request().postDataJSON();
      return r.fulfill({status:403,json:{code:403,message:'已撤权'}});
    });
    const url = `${origin}/health-agent.html?mode=real&case_id=${id}`;
    await page.goto(url + '#entry=unknown');
    await page.locator('#agent-toast').filter({hasText:'未添加引用'}).waitFor();
    assert.equal(await page.locator('#agent-quote').isVisible(),false);
    await page.goto(url + '&check=2#entry=example');
    await page.locator('#agent-quote .row').waitFor();
    await page.locator('#agent-add-button').click();
    await page.locator('[data-attach-type="image"]').waitFor();
    await check('agent-real');
    await page.keyboard.press('Escape');
    await page.locator('#agent-send-button').click();
    await page.locator('#agent-chat-log').filter({hasText:'病例不可访问'}).waitFor();
    assert.match(sent.message,/Cobb 角 13°/);
    assert.doesNotMatch(sent.message,/测试内容|测试资料|不应自动发送|private|example/);
    assert.equal(sent.web_search,false);
    assert.equal(await page.locator('#agent-quote').textContent(),'');
    assert.equal(await page.locator('#agent-chat-input').inputValue(),'');
    assert.deepEqual(errors,[]);
    console.log(`follow-up pages OK ${width}x${height}`);
  } catch (err) {
    console.error({width,errors,url:page.url()});
    throw err;
  } finally {
    await ctx.close();
  }
}

(async () => {
  const browser = await chromium.launch({headless:true,executablePath});
  try {
    await exercise(browser,1440,900,false);
    await exercise(browser,390,844,false);
    await exercise(browser,768,1024,true);
    await exercise(browser,320,660,true);
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error);process.exitCode=1;});
