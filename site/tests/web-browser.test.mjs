import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const output = path.join(root, ".analysis_tmp", "web-browser-qa");
const password = "Synthetic-browser-fixture-2026";
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const python = process.env.SPINE_TEST_PYTHON || "python";
const child = spawn(python, ["-u", path.join(root, "tests", "web_browser_server.py")], { cwd: root, stdio: ["pipe", "pipe", "pipe"], windowsHide: true, env: process.env });
let diagnostics = "";
child.stderr.on("data", data => { diagnostics = (diagnostics + data.toString()).slice(-6000); });
let browser;

async function expectText(locator, text) {
  await locator.filter({ hasText: text }).first().waitFor();
}
async function readyData(page, count) {
  await page.waitForFunction(expected => document.querySelector(".hd-summary dd")?.textContent === String(expected), count);
}
async function readyChart(page) {
  await page.locator(".hd-chart svg").waitFor();
  await page.waitForFunction(() => {
    const svg = document.querySelector(".hd-chart svg");
    return svg && svg.getBoundingClientRect().width > 0 && svg.querySelectorAll("path[d]").length > 0;
  });
}
async function login(context, base, username) {
  const response = await context.request.post(base + "/api/auth/login", { data: { username, password } });
  assert.equal(response.status(), 200);
  const me = await context.request.get(base + "/api/auth/me");
  assert.equal((await me.json()).user.username, username);
}
async function checkViewport(page, name, width) {
  await page.setViewportSize({ width, height: 1000 });
  await page.locator("#health-dashboard-root").scrollIntoViewIfNeeded();
  if (await page.locator(".hd-series-meta").count()) await readyChart(page);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${name}: horizontal overflow at ${width}`);
  await page.screenshot({ path: path.join(output, `${name}-${width}.png`), animations: "disabled" });
}

try {
  await fs.mkdir(output, { recursive: true });
  const metadata = await new Promise((resolve, reject) => {
    let buffer = "";
    const timer = setTimeout(() => reject(new Error("Fixture startup timed out: " + diagnostics)), 30000);
    child.once("error", error => { clearTimeout(timer); reject(error); });
    child.once("exit", code => { clearTimeout(timer); reject(new Error(`Fixture exited (${code}): ${diagnostics}`)); });
    child.stdout.on("data", chunk => {
      buffer += chunk.toString();
      const newline = buffer.indexOf("\n");
      if (newline < 0) return;
      try { const value = JSON.parse(buffer.slice(0, newline)); clearTimeout(timer); resolve(value); } catch (error) { clearTimeout(timer); reject(error); }
    });
  });
  const base = metadata.url;
  let available = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    try { if ((await fetch(base + "/__fixture_health")).ok) { available = true; break; } } catch { /* Waiting for uvicorn startup. */ }
    await pause(100);
  }
  assert.ok(available, "Fixture HTTP server did not become ready: " + diagnostics);
  const chromeCandidates = process.platform === "win32" ? [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean).map(dir => path.join(dir, "Google", "Chrome", "Application", "chrome.exe")) : [];
  const executablePath = process.env.BROWSER_EXECUTABLE_PATH || chromeCandidates.find(existsSync);
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const errors = [];
  const makeContext = async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
    await context.route("**/*", route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
    context.on("page", page => page.on("pageerror", error => errors.push(error.message)));
    return context;
  };
  const owner = await makeContext();
  await login(owner, base, "fixture_owner");
  const page = await owner.newPage();
  const caseUrl = `${base}/health-home.html?mode=real&case_id=${metadata.case_id}`;
  const initialReads = { workspace: 0, insights: 0 };
  page.on("request", request => {
    const pathname = new URL(request.url()).pathname;
    if (pathname.endsWith("/workspace")) initialReads.workspace += 1;
    if (pathname.endsWith("/insights")) initialReads.insights += 1;
  });
  await page.goto(caseUrl);
  await readyData(page, 5);
  assert.equal(await page.locator(".hd-summary dd").nth(1).textContent(), "4");
  await page.locator('select').first().waitFor();
  await readyChart(page);
  assert.deepEqual(initialReads, { workspace: 1, insights: 0 }, "first render must reuse workspace insights");
  assert.equal(await page.evaluate(() => Boolean(window.MindSpineDashboardContext?.initialInsights)), false);
  for (const width of [390, 768, 1440]) await checkViewport(page, "real", width);
  await page.locator('[data-theme-option="light"]').click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
  const lightPrimary = await page.locator(".hd-chart").evaluate(node => getComputedStyle(node).getPropertyValue("--si-primary").trim());
  await page.locator('[data-theme-option="dark"]').click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
  const darkPrimary = await page.locator(".hd-chart").evaluate(node => getComputedStyle(node).getPropertyValue("--si-primary").trim());
  assert.notEqual(lightPrimary, darkPrimary);
  await page.waitForFunction(color => document.querySelector(".hd-chart svg")?.innerHTML.toLowerCase().includes(color.toLowerCase()), darkPrimary);
  await checkViewport(page, "dark-chart", 1440);
  await page.locator('[data-theme-option="light"]').click();

  await page.getByLabel("开始日期").fill("2026-10-15");
  await page.getByLabel("结束日期").fill("2026-10-20");
  await page.getByRole("button", { name: "应用", exact: true }).click();
  await readyData(page, 2);
  await page.getByRole("button", { name: "全部记录", exact: true }).click();
  await readyData(page, 5);
  await page.locator(".hd-kind-bars button").filter({ hasText: "体表影像" }).click();
  await expectText(page.locator(".hd-empty"), "此类资料在所选时间内没有数值记录");
  await page.getByRole("button", { name: "查看全部类型", exact: true }).click();
  await page.locator(".hd-kind-bars button").filter({ hasText: "DR / X 光" }).click();
  await expectText(page.locator(".hd-series-meta"), "35");
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "导出当前指标 CSV" }).click();
  const download = await downloadEvent;
  const csvPath = path.join(output, "synthetic-trend.csv");
  await download.saveAs(csvPath);
  const csv = await fs.readFile(csvPath, "utf8");
  assert.ok(csv.includes("32") && csv.includes("35") && csv.includes("2026-10-15"));

  await page.locator(".hd-members summary").click();
  await page.getByLabel("已注册用户名").fill("fixture_reader");
  await page.getByLabel("访问角色", { exact: true }).selectOption("clinician");
  await page.getByRole("button", { name: "添加成员", exact: true }).click();
  const role = page.getByLabel("fixture_reader的角色", { exact: true });
  await role.waitFor();
  const reader = await makeContext();
  await login(reader, base, "fixture_reader");
  const readerPage = await reader.newPage();
  await readerPage.goto(caseUrl);
  await readyData(readerPage, 5);
  await readyChart(readerPage);
  await expectText(readerPage.locator("#hub-feed"), "合成私密记录");
  const beforeDowngrade = await (await reader.request.get(`${base}/api/cases/${metadata.case_id}/insights`)).json();
  assert.equal(beforeDowngrade.insights.permissions.read_only, false);
  const privateEntryId = beforeDowngrade.insights.series[0].points[0].entry_id;
  assert.ok(privateEntryId);
  await role.selectOption("researcher");
  await page.waitForFunction(() => document.querySelector('select[aria-label="fixture_reader的角色"]')?.disabled === false);
  const membership = await (await owner.request.get(`${base}/api/cases/${metadata.case_id}/members`)).json();
  assert.equal(membership.members.find(member => member.username === "fixture_reader").role, "researcher");
  for (const width of [390, 768, 1440]) await checkViewport(page, "members", width);

  await readerPage.getByRole("button", { name: "刷新", exact: true }).click();
  await readyData(readerPage, 5);
  await readerPage.waitForFunction(() => !document.body.textContent.includes("合成私密记录"));
  assert.equal(await readerPage.getByText("合成私密记录", { exact: false }).count(), 0);
  await readerPage.locator(".hd-data-table summary").click();
  await expectText(readerPage.locator(".hd-data-table"), "已脱敏");
  assert.equal(await readerPage.getByText(privateEntryId, { exact: true }).count(), 0);
  await readerPage.locator(".hd-members summary").click();
  assert.equal(await readerPage.getByRole("button", { name: "添加成员", exact: true }).count(), 0);
  const forbidden = await reader.request.post(`${base}/api/cases/${metadata.case_id}/members`, { data: { username: "fixture_owner", role: "clinician" } });
  assert.equal(forbidden.status(), 403);
  const readerInsights = await (await reader.request.get(`${base}/api/cases/${metadata.case_id}/insights`)).json();
  assert.equal(readerInsights.insights.permissions.read_only, true);
  assert.ok(readerInsights.insights.series.every(series => series.points.every(point => !("entry_id" in point))));

  const memberRow = page.locator(".hd-members tbody tr").filter({ hasText: "fixture_reader" });
  await memberRow.getByRole("button", { name: "撤销", exact: true }).click();
  await memberRow.getByRole("button", { name: "确认撤销", exact: true }).click();
  await expectText(page.locator(".hd-notice"), "访问权限已撤销");
  await readerPage.getByRole("button", { name: "刷新", exact: true }).click();
  await expectText(readerPage.locator(".hd-error"), "当前账号没有访问权限");
  assert.equal(await readerPage.locator("#hub-feed .feed-item").count(), 0, "Revocation retained private activity outside the dashboard");
  assert.equal(await readerPage.locator(".hd-summary, .hd-data-table, .hd-trend").count(), 0, "Revoked dashboard retained cached records");
  assert.equal((await reader.request.get(`${base}/api/cases/${metadata.case_id}/insights`)).status(), 403);
  await checkViewport(readerPage, "revoked", 390);

  await page.goto(`${base}/health-home.html?mode=real&case_id=${metadata.empty_case_id}`);
  await readyData(page, 0);
  await expectText(page.locator(".hd-empty"), "暂无可展示的测量记录");
  await checkViewport(page, "empty", 390);

  const demo = await makeContext();
  const demoPage = await demo.newPage();
  const demoRequests = [];
  demoPage.on("request", request => { if (new URL(request.url()).pathname.startsWith("/api/")) demoRequests.push(request.method() + " " + request.url()); });
  await demoPage.goto(base + "/health-home.html?demo=1");
  await demoPage.locator(".hd-summary").waitFor();
  await demoPage.locator(".hd-members summary").click();
  assert.equal(await demoPage.getByRole("button", { name: "添加成员", exact: true }).count(), 0);
  for (const width of [390, 768, 1440]) await checkViewport(demoPage, "demo", width);
  assert.deepEqual(demoRequests, [], "Demo touched real APIs");
  assert.deepEqual(errors, [], "Browser page errors");
  console.log(JSON.stringify({ ok: true, backends: "real SQLite stores + production router", viewports: [390, 768, 1440], scenarios: ["real ECharts SVG", "theme switch", "filters", "CSV", "members invite/change/revoke", "loaded clinician downgraded to read-only researcher", "revocation clears cache", "empty", "demo read-only"], pageErrors: errors }));
} finally {
  await browser?.close();
  if (child.exitCode === null) {
    const exited = once(child, "exit");
    child.stdin.end("stop\n");
    await Promise.race([exited, pause(10000)]);
    if (child.exitCode === null) child.kill();
  }
}
