/** Read the real static app with intercepted synthetic responses. No actual account or server. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../web");
const origin = "http://preview.invalid";
const id = "a".repeat(32);
const other = "c".repeat(32);
const workspacePath = `/api/cases/${id}/workspace`;
const candidates = process.platform === "win32"
  ? [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA]
    .filter(Boolean).map(dir => path.join(dir, "Google/Chrome/Application/chrome.exe")) : [];
const executablePath = process.env.BROWSER_EXECUTABLE_PATH || candidates.find(fs.existsSync);
const browser = await chromium.launch({headless:true, ...(executablePath ? {executablePath} : {})});

async function testWidth(width) {
  const ctx = await browser.newContext({locale:"zh-CN", viewport:{width, height:900}, reducedMotion:"reduce"});
  const page = await ctx.newPage();
  const errors = [], gets = [], writes = [], checks = [];
  let mode = "shared";
  const role = () => mode === "owner" ? "owner" : "clinician";
  const entry = {id:"1", kind:"dr", title:"合成协作记录", case_id:id,
    recorded_at:"2026-02-14", created_at:"2026-02-14", payload:{angles:{LL:40}}};
  const inspect = () => page.locator("main").innerText();
  page.setDefaultTimeout(5500);
  page.on("pageerror", e => errors.push(e.message));
  await ctx.route("**/*", async route => {
    const req = route.request(), url = new URL(req.url()), p = decodeURIComponent(url.pathname);
    const reply = (data, status = 200) => route.fulfill({status, json:{code:status,...data}});
    if (url.origin !== origin) return route.abort();
    if (p === "/favicon.ico") return route.fulfill({status:204, body:""});
    if (!p.startsWith("/api/")) {
      const file = path.resolve(web, "." + p);
      if (file.startsWith(web + path.sep) && fs.statSync(file,{throwIfNoEntry:false})?.isFile()) return route.fulfill({path:file});
      errors.push(p);
      return route.abort();
    }
    if (req.method() === "GET") gets.push(p + url.search);
    if (p === "/api/auth/me") return reply({user:{id:"b".repeat(32),username:"QA"}});
    if (p === "/api/personal-case/entries" && req.method() === "POST") {
      writes.push(req.postDataJSON());
      return reply({entry});
    }
    if (p === "/api/personal-case") {
      const scoped = url.searchParams.has("case_id");
      if (scoped && mode === "denied") return reply({message:"不可用"},403);
      const record = scoped ? entry : {...entry,case_id:other,title:"本人账号记录示例"};
      const profile = scoped && role() !== "owner" ? {} : {display_name:"QA 个人资料"};
      return reply({case:{profile, entries:[record], overview:{total_entries:1,latest_entry:record},
        ...(scoped ? {role:role(), case_title:"协作病例", case_id:mode === "wrongLedger" ? other : id} : {}),
        trends:{dr_ll:[{date:record.recorded_at,value:40,comparable:false}]}}});
    }
    if (p === workspacePath) {
      if (mode === "revoked") return reply({message:"权限已变化"},403);
      return reply({workspace:{case:{id:mode === "wrongCase" ? other : id,title:"协作病例",
        role:mode === "downgraded" ? "researcher" : role()},legacy_timeline:[entry],
        messages:[{id:"msg",role:"assistant",content:"测试回复 · 随访资料"}]}});
    }
    if (p === "/api/agent/plugins") return reply({plugins:[]});
    if (p === "/api/cases/"+id+"/agent/messages") return reply({message:"访问状态已改变"},403);
    if (p === "/api/gait/health") return reply({health:{available:false}});
    if (p === "/api/gait/jobs") return reply({jobs:[]});
    if (p === "/api/gait/jobs/mismatch") return reply({job:{id:"mismatch",case_id:other,status:"pending"}});
    errors.push(p);
    return reply({message:"unexpected request"},404);
  });
  const gotoCase = async (query="") => {
    await page.goto(`${origin}/personal-case.html?mode=real&case_id=${id}${query}`);
  };
  try {
    await gotoCase("&modal=profile");
    await page.getByText(/当前仅列出/).waitFor();
    assert.match(await inspect(), /合成协作记录/);
    assert.doesNotMatch(await inspect(), /QA 个人资料|本人账号记录示例/);
    assert.equal(await page.locator("#case-modal-layer").isVisible(),false);
    assert.equal(await page.locator("#btn-case-edit-profile").isVisible(),false);
    assert.equal(await page.getByRole("button",{name:"删除"}).count(),0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false);
    assert(gets.includes("/api/personal-case?case_id="+id));
    checks.push("shared");
    await page.locator("#ledger-switch").click();
    await page.getByText(/此处列出本人账号/).waitFor();
    assert.match(await inspect(), /本人账号记录示例/);
    assert.equal(await page.locator("#btn-case-edit-profile").isVisible(),true);
    assert(gets.includes("/api/personal-case"));
    assert.equal(new URL(page.url()).searchParams.get("scope"),"account");
    checks.push("account");
    await page.locator("#ledger-switch").click();
    await page.getByText(/当前仅列出/).waitFor();
    assert.equal(new URL(page.url()).searchParams.get("case_id"),id);
    assert.equal(new URL(page.url()).searchParams.has("scope"),false);
    await page.locator("#btn-case-new-checkin").click();
    await page.locator("#case-checkin-pain").fill("3");
    await page.getByRole("button",{name:"保存状态打卡"}).click();
    await page.locator("#case-modal-layer").waitFor({state:"hidden"});
    assert.equal(writes.length,1);
    assert.equal(writes[0].case_id,id);
    assert.equal(writes[0].payload.pain_score,3);
    checks.push("switchBackAndSave");
    mode = "owner";
    await gotoCase();
    await page.getByRole("button",{name:"删除"}).first().waitFor();
    assert.equal(await page.locator("#btn-case-edit-profile").isVisible(),true);
    checks.push("owner");
    for (mode of ["denied","revoked","wrongCase","downgraded","wrongLedger"]) {
      gets.length = 0;
      await gotoCase();
      await page.getByText(/所选病例不可用/).waitFor();
      assert.doesNotMatch(await inspect(), /合成协作记录|本人账号记录示例|QA 个人资料/);
      assert(!gets.includes("/api/personal-case"));
      assert.equal(await page.locator("#case-modal-layer").isVisible(),false);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      if (mode === "revoked") {
        mode = "shared";
        await page.getByRole("button", {name:"重新载入"}).click();
        await page.getByText(/当前仅列出/).waitFor();
        mode = "revoked";
      }
      checks.push(mode);
    }
    for (mode of ["shared","wrongCase","revoked","wrongJob"]) {
      gets.length = 0;
      await page.goto(`${origin}/gait-workspace.html?case_id=${id}${mode === "wrongJob" ? "&job_id=mismatch" : ""}`);
      if (mode === "wrongJob") {
        await page.getByText(/任务与所选病例不一致/).waitFor();
        assert.equal(new URL(page.url()).searchParams.get("case_id"),id);
      } else {
        await page.locator("#gait-case-label").filter({hasText:mode === "shared" ? /协作病例/ : /所选病例不可用/}).waitFor();
        assert.equal(await page.locator("#gait-file").isDisabled(),mode!=="shared");
        if (mode !== "shared") assert(!gets.includes("/api/gait/jobs"));
      }
      assert(!gets.includes("/api/cases/default/workspace"));
      assert(gets.includes(workspacePath));
      checks.push("gait-"+mode);
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    mode = "shared";
    await page.goto(origin+"/health-agent.html?mode=real&case_id="+id);
    const log = page.locator("#agent-chat-log");
    await log.filter({hasText:"测试回复"}).waitFor();
    await page.locator("#agent-chat-input").fill("合成提问");
    await page.locator("#agent-send-button").click();
    await log.filter({hasText:"病例不可访问"}).waitFor();
    assert.doesNotMatch(await log.innerText(),/测试回复|合成提问/);
    assert.equal(await page.locator("#agent-send-button").isDisabled(),true);
    checks.push("assistant-access-lost");
    mode = "wrongCase";
    await page.goto(origin+"/health-agent.html?mode=real&case_id="+id);
    await log.filter({hasText:"无法在助手中打开"}).waitFor();
    assert.doesNotMatch(await log.innerText(),/测试回复/);
    assert.equal(new URL(page.url()).searchParams.get("case_id"),id);
    checks.push("assistant-scope-mismatch");
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({width,checks,errors}));
  } catch (error) {
    console.error(JSON.stringify({width,mode,checks,errors,gets,preview:(await inspect()).slice(0,180)}));
    throw error;
  } finally { await ctx.close(); }
}
try { for (const width of [1440,390]) await testWidth(width); }
finally { await browser.close(); }
