import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { takeInitialInsights, parseInsights, parseMembers, makeDemoInsights, csvForSeries } from "../site/browser/dashboard-model.ts";
import { InsightsClient, ApiError, request, mutateMember } from "../site/browser/dashboard-api.ts";

function payload(caseId = "case-a") {
  return { code: 200, insights: {
    case_id: caseId, case: { id: caseId, title: "Test", role: "owner" }, permissions: { can_manage_members: true, read_only: false },
    range: { start_date: null, end_date: null }, summary: { total_records: 2, measurement_count: 2, active_jobs: 0, open_reviews: 0 },
    by_kind: [{ kind: "checkin", label: "状态打卡", count: 2 }], task_states: [],
    series: [{ id: "pain-protocol-a", label: "疼痛自评", metric: "pain_score", kind: "checkin", source: "manual", unit: "分", protocol_version: null, model_version: null, capture_condition: null, comparable: false, points: [{ date: "2026-11-02", value: 3, entry_id: "entry-2" }, { date: "2026-10-02", value: 5, entry_id: "entry-1" }] }],
    coverage: { record_limit: 2000, loaded_records: 2, total_records: 2, truncated: false, task_limits: { gait: 100, agent: 30 } }, refresh_after_seconds: 15,
  } };
}
test("parses real response, sorts points, and preserves unknown comparability", () => {
  const data = parseInsights(payload());
  assert.equal(data.series[0].points[0].entry_id, "entry-1");
  assert.equal(data.series[0].comparable, false);
  assert.equal(data.series[0].protocol_version, "");
  assert.deepEqual(data.coverage.task_limits, { gait: 100, agent: 30 });
});
test("rejects malformed measurements and permission values", () => {
  for (const bad of [NaN, Infinity, "3", null]) {
    const value = payload(); value.insights.series[0].points[0].value = bad;
    assert.throws(() => parseInsights(value), /日期或数值/);
  }
  const value = payload(); value.insights.permissions.can_manage_members = "true";
  assert.throws(() => parseInsights(value), /权限或比较状态/);
  value.insights.permissions.can_manage_members = true; value.insights.series[0].points[0].date = "invalid";
  assert.throws(() => parseInsights(value), /日期或数值/);
});
test("accepts empty records without manufacturing chart points", () => {
  const value = payload(); value.insights.series = []; value.insights.summary.measurement_count = 0;
  assert.deepEqual(parseInsights(value).series, []);
});
test("demo adapter only uses supplied valid measurements and honors dates", () => {
  const raw = { entries: [{ kind: "checkin", recorded_at: "2026-10-02" }], trends: { checkin_pain: [{ date: "2026-10-02", value: 5, entry_id: "a" }, { date: "2026-11-02", value: 3, entry_id: "b" }], video_positive: [{ date: "2026-11-02", value: .9 }] } };
  const data = makeDemoInsights(raw, { start: "2026-11-01", end: "2026-11-03" });
  assert.equal(data.series.length, 1); assert.equal(data.series[0].points.length, 1);
  assert.equal(data.series[0].points[0].entry_id, "b"); assert.equal(data.series[0].comparable, false);
  assert.equal(data.permissions.can_manage_members, false); assert.equal(data.summary.total_records, 0);
});
test("CSV includes provenance and neutralizes spreadsheet formulas", () => {
  const series = parseInsights(payload()).series[0]; series.label = '=HYPERLINK("bad")';
  const result = csvForSeries(series, true);
  assert.ok(result.startsWith("\uFEFF")); assert.match(result, /演示数据/); assert.match(result, /协议/);
  assert.ok(result.includes('"\'=HYPERLINK(""bad"")"')); assert.match(result, /未确认/);
});
test("member parser preserves immutable owner and numeric expiration timestamps", () => {
  const data = parseMembers({ can_manage_members: true, supported_roles: ["patient", "clinician", "researcher"], members: [{ user_id: "owner", username: "test", role: "owner", scopes: ["read"], created_at: 1700000000, expires_at: 1800000000, active: true, immutable: true }] });
  assert.equal(data.members[0].immutable, true); assert.equal(data.members[0].expires_at, new Date(1800000000000).toISOString());
});
test("ETag is reused only for the same case and date range", async (t) => {
  const calls = []; let count = 0;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ url, options }); count++;
    if (count === 2) return new Response(null, { status: 304 });
    return Response.json(payload(url.includes("case-b") ? "case-b" : "case-a"), { headers: { ETag: '"v1"' } });
  });
  const client = new InsightsClient(), signal = new AbortController().signal;
  const first = await client.load("case-a", { start: "", end: "" }, signal);
  assert.equal(await client.load("case-a", { start: "", end: "" }, signal), first);
  await client.load("case-a", { start: "2026-11-01", end: "" }, signal);
  await client.load("case-b", { start: "", end: "" }, signal);
  assert.equal(calls[1].options.headers["If-None-Match"], '"v1"');
  assert.equal(calls[2].options.headers["If-None-Match"], undefined); assert.equal(calls[3].options.headers["If-None-Match"], undefined);
  assert.equal(calls[0].options.credentials, "same-origin"); assert.equal(calls[0].options.cache, "no-store");
});
test("permission revocation removes cached sensitive records", async (t) => {
  const headers = []; let call = 0;
  t.mock.method(globalThis, "fetch", async (_url, options) => { headers.push(options.headers); call++; return call === 2 ? Response.json({ message: "revoked" }, { status: 403 }) : Response.json(payload(), { headers: { ETag: '"private"' } }); });
  const client = new InsightsClient(), signal = new AbortController().signal, range = { start: "", end: "" };
  await client.load("case-a", range, signal);
  await assert.rejects(client.load("case-a", range, signal), (error) => error instanceof ApiError && error.status === 403);
  await client.load("case-a", range, signal);
  assert.equal(headers[2]["If-None-Match"], undefined);
});
test("role downgrade purges cached records from other date ranges", async (t) => {
  const headers = []; let call = 0;
  t.mock.method(globalThis, "fetch", async (_url, options) => {
    headers.push(options.headers); call++; const data = payload();
    if (call >= 3) { data.insights.case.role = "researcher"; data.insights.permissions = { can_manage_members: false, read_only: true }; }
    return Response.json(data, { headers: { ETag: `"${call}"` } });
  });
  const client = new InsightsClient(), signal = new AbortController().signal, all = { start: "", end: "" }, month = { start: "2026-11-01", end: "" };
  await client.load("case-a", all, signal); await client.load("case-a", month, signal);
  await client.load("case-a", all, signal); await client.load("case-a", month, signal);
  assert.equal(headers[3]["If-None-Match"], undefined);
});
test("wrong-case response is rejected", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json(payload("another-case")));
  await assert.rejects(new InsightsClient().load("case-a", { start: "", end: "" }, new AbortController().signal), /病例与当前选择不一致/);
});
test("external cancellation aborts the underlying network request", async (t) => {
  let requestedSignal;
  t.mock.method(globalThis, "fetch", async (_url, options) => { requestedSignal = options.signal; return new Promise((_resolve, reject) => options.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), { once: true })); });
  const controller = new AbortController(); const pending = request("/api/test", { signal: controller.signal }); controller.abort();
  await assert.rejects(pending, { name: "AbortError" }); assert.equal(requestedSignal.aborted, true);
});
test("member update does not report success for an error payload", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ code: 400, message: "Invalid role" }));
  await assert.rejects(mutateMember("case-a", "PUT", { role: "invalid" }, "member"), /Invalid role/);
});
test("access changes clear legacy details only for the selected real case", () => {
  const ids = new Map(["hub-case-title", "hub-next-title", "hub-next-note"].map((id) => [id, { textContent: "Private patient title" }]));
  const sections = new Map([".briefing-footer", ".summary-stack", ".matrix", ".activity-grid"].map((selector) => [selector, { children: ["private case evidence"], hidden: false, style: {}, replaceChildren() { this.children = []; } }]));
  const link = { attributes: { href: "personal-case.html" }, removeAttribute(name) { delete this.attributes[name]; }, setAttribute(name, value) { this.attributes[name] = value; } };
  const listeners = new Map();
  const context = vm.createContext({ window: { addEventListener(name, fn) { listeners.set(name, fn); } }, document: { getElementById: (id) => ids.get(id), querySelector: (selector) => sections.get(selector), querySelectorAll: () => [link], addEventListener() {} } });
  vm.runInContext(readFileSync(new URL("../web/health-home.js", import.meta.url), "utf8"), context);
  vm.runInContext('healthHub.activeCaseId = "case-a"', context);
  listeners.get("spineinsight:case-access-state")({ detail: { caseId: "case-b", state: "denied" } });
  assert.equal(sections.get(".matrix").children.length, 1);
  listeners.get("spineinsight:case-access-state")({ detail: { caseId: "case-a", state: "restricted" } });
  for (const section of sections.values()) { assert.equal(section.children.length, 0); assert.equal(section.hidden, true); }
  assert.equal(ids.get("hub-case-title").textContent, "授权研究病例"); assert.equal(link.attributes.href, undefined);
  listeners.get("spineinsight:case-access-state")({ detail: { caseId: "case-a", state: "denied" } });
  assert.equal(ids.get("hub-case-title").textContent, "病例访问已失效");
});

test("consume the workspace snapshot exactly once and reject stale context", () => {
  const initial = () => ({caseId:"case-a",role:"owner",demo:false,initialInsights:payload().insights});
  const all = {start:"",end:""};
  const ctx=initial();
  assert.equal(takeInitialInsights(ctx,all,0).summary.total_records,2);
  assert.equal(takeInitialInsights(ctx,all,0),null);
  assert.equal(Object.hasOwn(ctx,"initialInsights"),false);
  assert.equal(takeInitialInsights(initial(),{start:"2026-01-01",end:""},0),null);
  assert.equal(takeInitialInsights(initial(),all,1),null);
  assert.equal(takeInitialInsights({...initial(),caseId:"case-b"},all,0),null);
  assert.equal(takeInitialInsights({...initial(),role:"researcher"},all,0),null);
  assert.equal(takeInitialInsights({...initial(),initialInsights:{}},all,0),null);
  const mismatch = payload(); mismatch.insights.case.id="case-b";
  assert.throws(()=>parseInsights(mismatch),/标识不一致/);
});

test("bounded dashboard cache evicts the oldest filter and drops mismatched responses", async () => {
  const original=globalThis.fetch;
  try {
    const client = new InsightsClient();
    const signal = new AbortController().signal;
    const requests = [];
    let mismatch = false;
    globalThis.fetch = async (_, options) => {
      requests.push(options.headers);
      return new Response(JSON.stringify(payload(mismatch ? "other" : "case-a")), {headers:{etag:'"example"'}});
    };
    for (let i=1;i<=9;i++) await client.load("case-a",{start:"2026-01-0"+i,end:""},signal);
    await client.load("case-a",{start:"2026-01-01",end:""},signal);
    assert.deepEqual(requests.at(-1),{});
    await client.load("case-a",{start:"2026-01-09",end:""},signal);
    assert.equal(requests.at(-1)["If-None-Match"],'"example"');
    mismatch = true;
    await assert.rejects(()=>client.load("case-a",{start:"",end:""},signal),/不一致/);
  } finally { globalThis.fetch=original; }
});
