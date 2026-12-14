"use strict";
// Exercise the public entry points with a synthetic account. Never call a live service.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("../site/node_modules/playwright");
const web = path.resolve(__dirname, "../web");
const origin = "http://entry.example.test";
const output = process.env.ENTRY_SHOTS;
const candidates = ["PROGRAMFILES","PROGRAMFILES(X86)","LOCALAPPDATA"]
  .map(n => process.env[n]).filter(Boolean).map(dir => path.join(dir,"Google/Chrome/Application/chrome.exe"));

async function run(browser, width, height, colorScheme) {
  const context = await browser.newContext({
    viewport: {width,height},locale:"zh-CN",hasTouch:width<800,colorScheme,reducedMotion:"reduce"
  });
  const page = await context.newPage();
  const errors = [];
  const user = {username:"测试账号",id:"12345678"};
  let member = false;
  const calls = [];
  await context.route("**/*", async route => {
    const req = route.request(), url = new URL(req.url());
    if (url.origin !== origin) { errors.push("external request");return route.abort(); }
    if (url.pathname.startsWith("/api/")) {
      const task = url.pathname.split("/").pop();
      calls.push(task);
      if (["register","login","logout"].includes(task)) {
        assert.equal(req.method(),"POST");
        member = task !== "logout";
      }
      return route.fulfill({status:member || task==="logout" ? 200:401,json:member?{user}:{}});
    }
    if (/\/(workspace|gait-workspace|health-home)\.html$/.test(url.pathname)) {
      return route.fulfill({contentType:"text/html",body:"<main>target</main>"});
    }
    const file = path.resolve(web, "."+url.pathname);
    if (!file.startsWith(web+path.sep)||!fs.existsSync(file)) {
      errors.push(url.pathname);return route.fulfill({status:404,body:"missing"});
    }
    await route.fulfill({path:file});
  });
  page.on("pageerror",e=>errors.push(e.message));
  page.setDefaultTimeout(6500);
  const click = s => page.locator(s).click();
  const record = async key => {
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).filter(i=>i.offsetWidth&&i.loading!=="lazy").map(i=>i.decode()));});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),key+" overflow");
    const contrast = await page.evaluate(()=>{
      const tone = css => css.match(/\d+/g).slice(0,3).map(x => Number(x) / 255)
        .map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
        .reduce((sum,v,i) => sum + v*[.2126,.7152,.0722][i], .05);
      const text = tone(getComputedStyle(document.querySelector("h1:not([hidden])")).color);
      const bg = tone(getComputedStyle(document.body).backgroundColor);
      return Math.max(text/bg,bg/text);
    });
    assert.ok(contrast>=4.5, key+" contrast");
    if (output) {
      fs.mkdirSync(output,{recursive:true});
      await page.screenshot({path:path.join(output,`${key}-${width}-${colorScheme}.png`),animations:"disabled"});
    }
  };
  try {
    await page.goto(origin+"/index.html");
    await page.waitForSelector('.hero a[href*="login.html?entry=health"]');
    assert.equal(await page.locator(".device img:visible").count(),2);
    await record("home");
    await click("[data-shell-menu]");
    await click(".si-shell-sheet [data-shell-settings]");
    await click('[data-shell-theme="dark"]');
    assert.equal(await page.locator("html").getAttribute("data-theme"),"dark");
    await click('[data-shell-theme="system"]');
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+k");
    await page.fill("#shellQuery","问卷");
    assert.equal(await page.locator("#shellResults a").count(),1);
    await page.keyboard.press("Escape");
    await click("#guest-actions a");
    await record("choose");
    await click('[data-entry="work"]');
    await click("#entry-next");
    await record("login");
    await page.fill("#login-username",user.username);
    await page.fill("#login-password","synthetic-only");
    await click("[data-toggle-password]");
    assert.equal(await page.locator("#login-password").getAttribute("type"),"text");
    await click("#login-submit");
    await page.waitForURL(origin+"/workspace.html");
    await page.goto(origin+"/index.html");
    await click("#account-avatar-button");
    assert.equal(await page.locator("#account-menu-name").innerText(),user.username);
    await click("#account-logout");
    await page.waitForSelector("#guest-actions a:visible");
    await page.goto(origin+"/register.html?entry=https://invalid.example");
    await record("register");
    await page.fill("#register-username",user.username);
    await page.fill("#register-password","synthetic-only");
    await page.fill("#register-password-confirm","incorrect");
    await click("#register-submit");
    assert.equal(calls.includes("register"),false);
    await page.fill("#register-password-confirm","synthetic-only");
    await click("#register-submit");
    await page.waitForURL(origin+"/index.html");
    assert.ok(["register","login","logout"].every(k=>calls.includes(k)));
    assert.deepEqual(errors,[]);
    console.log("entry",width,colorScheme,"ok");
  }finally{await context.close()}
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE_PATH||candidates.find(fs.existsSync)});
 try {
   for(const [w,h] of [[1440,900],[390,844],[320,690],[768,1024]]) {
     for(const theme of ["light","dark"])await run(browser,w,h,theme);
   }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
