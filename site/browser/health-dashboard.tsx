import { Component, Suspense, lazy, useEffect, useMemo, useRef, useState, type ReactNode, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import { useInsights } from "./use-insights";
import { MemberPanel } from "./MemberPanel";
import { csvForSeries, kindLabels, stateLabels, sourceLabels, type DashboardContext, type DateRange, type TrendSeries } from "./dashboard-model";
import "./health-dashboard.css";

const TrendChart = lazy(() => import("./TrendChart"));
declare global { interface Window { MindSpineDashboardContext?: DashboardContext } }

class ChartBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <p className="hd-empty" role="status">图表未能载入，可继续查看下方数据表或刷新页面。</p> : this.props.children; }
}
function localDate(date: Date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; }
function displayDate(value: string) { const date = new Date(value); return Number.isFinite(date.getTime()) ? date.toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: value.length === 10 ? "UTC" : undefined }) : value; }
function download(series: TrendSeries, demo: boolean) {
  const url = URL.createObjectURL(new Blob([csvForSeries(series, demo)], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${demo ? "演示-" : ""}病例指标-${localDate(new Date())}.csv`; anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function DataTable({ series, demo }: { series: TrendSeries; demo: boolean }) {
  return <details className="hd-data-table"><summary>查看 {series.points.length} 条记录与来源</summary>
    <div className="hd-table-scroll" tabIndex={0} aria-label="测量记录，可水平滚动"><table>
      <caption>{demo ? "演示数据 · " : ""}{series.label}（{series.unit || "无单位"}）</caption>
      <thead><tr><th scope="col">记录日期</th><th scope="col">数值</th><th scope="col">来源</th><th scope="col">记录标识</th></tr></thead>
      <tbody>{series.points.map((point, index) => <tr key={`${point.entry_id}-${index}`}><td><time dateTime={point.date}>{displayDate(point.date)}</time></td><td>{point.value.toLocaleString("zh-CN", { maximumFractionDigits: 4 })} {series.unit}</td><td>{sourceLabels[series.source] || series.source || "未标明"}</td><td>{point.entry_id || "已脱敏"}</td></tr>)}</tbody>
    </table></div>
    <p className="hd-muted">协议：{series.protocol_version || "未记录"}；模型：{series.model_version || "未记录"}；采集条件：{series.capture_condition || "未记录"}。</p>
  </details>;
}
function Dashboard({ context }: { context: DashboardContext }) {
  const [range, setRange] = useState<DateRange>({ start: "", end: "" });
  const [draft, setDraft] = useState<DateRange>({ start: "", end: "" });
  const [rangeError, setRangeError] = useState("");
  const [automatic, setAutomatic] = useState(true);
  const [revision, setRevision] = useState(0);
  const [kind, setKind] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");
  const surface = useRef<HTMLElement>(null);
  const snapshot = useInsights(context, range, automatic, revision);
  const data = snapshot.data;
  const series = useMemo(() => data?.series.filter((item) => item.points.length > 0 && (!kind || item.kind === kind)) || [], [data, kind]);
  const selected = series.find((item) => item.id === selectedId) || series[0];
  useEffect(() => { const listener = () => setFullscreen(document.fullscreenElement === surface.current); document.addEventListener("fullscreenchange", listener); return () => document.removeEventListener("fullscreenchange", listener); }, []);
  function preset(days: number) {
    const end = new Date(); const start = new Date(); start.setDate(start.getDate() - days + 1);
    const next = days ? { start: localDate(start), end: localDate(end) } : { start: "", end: "" }; setDraft(next); setRange(next); setRangeError("");
  }
  function applyRange(event: FormEvent) { event.preventDefault(); if (draft.start && draft.end && draft.start > draft.end) { setRangeError("开始日期不能晚于结束日期。"); return; } setRangeError(""); setRange({ ...draft }); }
  async function toggleFullscreen() { try { if (document.fullscreenElement) await document.exitFullscreen(); else await surface.current?.requestFullscreen(); setFullscreenError(""); } catch { setFullscreenError("当前浏览器无法进入全屏，可继续使用本页图表。"); } }
  const counts = data ? [["档案记录", data.summary.total_records], ["测量点", data.summary.measurement_count], ["近期进行中任务", context.demo ? "—" : data.summary.active_jobs], ["当前待复核", context.demo ? "—" : data.summary.open_reviews]] as const : [];
  return <section className="hd-dashboard panel" ref={surface} aria-labelledby="hd-title" aria-busy={snapshot.loading && !data}>
    <header className="hd-heading"><div><h2 id="hd-title">病例数据与随访</h2><p>{context.demo ? "演示资料，只读展示；不写入真实档案。" : "按来源与测量条件查看记录，保留每次结果的边界。"}</p></div><div className="hd-actions">
      <button type="button" disabled={snapshot.loading} onClick={() => setRevision((value) => value + 1)}>{snapshot.loading ? "正在读取…" : "刷新"}</button>
      {typeof document.documentElement.requestFullscreen === "function" && <button type="button" onClick={() => void toggleFullscreen()} aria-pressed={fullscreen}>{fullscreen ? "退出全屏" : "全屏查看"}</button>}
    </div></header>
    <div className="hd-toolbar"><div className="hd-presets" role="group" aria-label="时间范围"><button onClick={() => preset(0)} aria-pressed={!range.start && !range.end}>全部记录</button><button onClick={() => preset(30)}>近 30 天</button><button onClick={() => preset(90)}>近 90 天</button></div>
      <form className="hd-date-form" onSubmit={applyRange}><label>从<input type="date" aria-label="开始日期" value={draft.start} onChange={(event) => setDraft({ ...draft, start: event.target.value })} /></label><label>至<input type="date" aria-label="结束日期" value={draft.end} onChange={(event) => setDraft({ ...draft, end: event.target.value })} /></label><button type="submit">应用</button></form>
    </div>
    {rangeError && <p role="alert" className="hd-error">{rangeError}</p>}
    {fullscreenError && <p role="status" className="hd-muted">{fullscreenError}</p>}
    <div className="hd-refresh-status"><p role="status">{context.demo ? "本地演示资料" : snapshot.loading ? "正在同步病例记录…" : snapshot.updated ? `最后核对 ${snapshot.updated.toLocaleTimeString("zh-CN")} ${snapshot.error ? "· 当前显示上次成功读取的数据" : ""}` : "尚未读取记录"}</p>{!context.demo && <label><input type="checkbox" checked={automatic} onChange={(event) => setAutomatic(event.target.checked)} />自动刷新</label>}</div>
    {snapshot.error && <div className="hd-error" role="alert">{snapshot.error} {snapshot.denied ? <a href="login.html">重新登录</a> : <button type="button" onClick={() => setRevision((value) => value + 1)}>重试</button>}</div>}
    {!data && !snapshot.error && <p className="hd-empty" role="status">正在读取病例统计与测量记录…</p>}
    {data && <>
      <dl className="hd-summary">{counts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{typeof value === "number" ? value.toLocaleString("zh-CN") : value}</dd></div>)}</dl>
      {data.coverage.truncated && <p className="hd-warning" role="status">当前加载 {data.coverage.loaded_records} / {data.coverage.total_records} 条记录。请缩小日期范围后查看完整趋势。</p>}
      <div className="hd-content"><section className="hd-trend" aria-labelledby="hd-trend-title"><div className="hd-trend-heading"><h3 id="hd-trend-title">测量记录</h3>{selected && <button onClick={() => download(selected, context.demo)}>导出当前指标 CSV</button>}</div>
        {series.length > 0 && <label className="hd-metric-label">选择指标与比较条件<select value={selected?.id || ""} onChange={(event) => setSelectedId(event.target.value)}>{series.map((item, index) => <option key={item.id} value={item.id}>{item.label} · {item.unit || "无单位"} · {sourceLabels[item.source] || item.source || "来源未记录"} · {item.protocol_version || "协议未记录"} · {item.model_version || "模型未记录"}{item.capture_condition ? ` · ${item.capture_condition}` : ""}（{index + 1}）</option>)}</select></label>}
        {selected ? <><div className="hd-series-meta"><strong>{selected.points.at(-1)?.value.toLocaleString("zh-CN", { maximumFractionDigits: 3 })}<small>{selected.unit}</small></strong><span>最新记录 {displayDate(selected.points.at(-1)?.date || "")}</span></div>
          <p className="hd-comparability">{selected.comparable ? "该序列的来源、单位和比较条件一致，连线展示记录变化。" : "比较条件未完整确认，仅显示独立测量点，不推断改善或恶化。"}</p>
          <ChartBoundary key={selected.id}><Suspense fallback={<p className="hd-empty">正在载入交互图表…</p>}><TrendChart series={selected} /></Suspense></ChartBoundary>
          <DataTable series={selected} demo={context.demo} />
        </> : <div className="hd-empty"><p>{kind ? "此类资料在所选时间内没有数值记录。" : "所选时间内暂无可展示的测量记录。"}</p><a href="personal-case.html">打开档案，添加记录</a>{kind && <button onClick={() => setKind("")}>查看全部类型</button>}</div>}
      </section><aside className="hd-breakdown"><section aria-labelledby="hd-kind-title"><div className="hd-trend-heading"><h3 id="hd-kind-title">资料类型</h3><button onClick={() => setKind("")} aria-pressed={!kind}>全部</button></div><p className="hd-muted">选择类型，筛选左侧指标。</p><div className="hd-kind-bars">{data.by_kind.map((item) => <button key={item.kind} className={kind === item.kind ? "is-selected" : ""} aria-pressed={kind === item.kind} onClick={() => setKind(kind === item.kind ? "" : item.kind)}><span>{item.label || kindLabels[item.kind] || item.kind}</span><strong>{item.count}</strong><span className="hd-bar" aria-hidden="true"><span style={{ width: `${item.count / Math.max(1, ...data.by_kind.map((row) => row.count)) * 100}%` }} /></span></button>)}</div>{data.by_kind.length === 0 && <p className="hd-muted">此范围内没有资料。</p>}</section>
        <section aria-labelledby="hd-task-title"><h3 id="hd-task-title">近期任务状态</h3>{data.task_states.length ? <ul className="hd-task-list">{data.task_states.map((item) => <li key={item.state}><span>{stateLabels[item.state] || item.state}</span><strong>{item.count}</strong></li>)}</ul> : <p className="hd-muted">{context.demo ? "演示模式不读取真实任务。" : "此范围内暂无任务。"}</p>}{data.coverage.task_limits && <p className="hd-muted">统计最近 {data.coverage.task_limits.gait} 项步态与 {data.coverage.task_limits.agent} 项助手任务中符合日期的任务。待复核数始终表示当前全部待办。</p>}</section>
      </aside></div>
      <MemberPanel key={context.caseId} caseId={context.caseId} enabled={!context.demo && data.permissions.can_manage_members} />
    </>}
  </section>;
}
function App() {
  const [context, setContext] = useState<DashboardContext | undefined>(() => window.MindSpineDashboardContext);
  useEffect(() => { const update = () => setContext(window.MindSpineDashboardContext); window.addEventListener("spineinsight:dashboard-context", update); update(); return () => window.removeEventListener("spineinsight:dashboard-context", update); }, []);
  return context ? <Dashboard key={`${context.caseId}:${context.demo}`} context={context} /> : <section className="hd-dashboard panel"><h2>病例数据与随访</h2><p role="status">正在等待病例载入…</p></section>;
}
const root = document.getElementById("health-dashboard-root");
if (root) createRoot(root).render(<App />);
