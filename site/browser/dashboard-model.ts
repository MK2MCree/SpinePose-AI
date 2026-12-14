export interface TrendPoint { date: string; value: number; entry_id: string }
export interface TrendSeries {
  id: string; label: string; metric: string; kind: string; source: string; unit: string;
  protocol_version: string; model_version: string; capture_condition: string;
  comparable: boolean; points: TrendPoint[];
}
export interface Insights {
  case_id: string;
  case: { id: string; title: string; role: string };
  permissions: { can_manage_members: boolean; read_only: boolean };
  range: { start_date: string | null; end_date: string | null };
  summary: { total_records: number; measurement_count: number; active_jobs: number; open_reviews: number };
  by_kind: { kind: string; label: string; count: number }[];
  task_states: { state: string; count: number }[];
  series: TrendSeries[];
  coverage: { record_limit: number; loaded_records: number; total_records: number; truncated: boolean; task_limits?: { gait: number; agent: number } };
  refresh_after_seconds: number;
}
export interface Member {
  user_id: string; username: string; role: string; scopes: string[];
  expires_at: string | null; created_at: string; active: boolean; immutable: boolean;
}
export interface MemberList { members: Member[]; supported_roles: string[]; can_manage_members: boolean }
export interface DateRange { start: string; end: string }
export interface DashboardContext { caseId: string; demo: boolean; demoCase?: unknown; role?: string; initialInsights?: unknown; error?: string }

export const kindLabels: Record<string, string> = { dr: "DR / X 光", rgb: "体表 RGB", clinical: "临床记录", checkin: "状态打卡", video: "步态视频", surface: "体表资料", questionnaire: "健康问卷" };
export const stateLabels: Record<string, string> = { draft: "待确认", queued: "排队中", running: "处理中", completed: "已完成", needs_review: "待复核", failed: "失败", cancelled: "已取消", prepared: "待分析", rejected: "需重采", pending: "待处理", resolved: "已解决", approved: "已通过", uploading: "上传中", confirmed: "已确认", cancelling: "取消中" };
export const sourceLabels: Record<string, string> = { manual: "手工记录", model: "模型测量" };
export const roleLabels: Record<string, string> = { owner: "所有者", patient: "本人 / 患者", clinician: "临床协作者", researcher: "研究只读" };

export function object(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw new Error("服务返回的数据格式不正确，请刷新重试。");
  return value as Record<string, unknown>;
}
function string(value: unknown): string { return typeof value === "string" ? value : ""; }
function requiredString(value: unknown): string { if (typeof value !== "string" || !value) throw new Error("服务返回的记录标识不完整。"); return value; }
function boolean(value: unknown): boolean { if (typeof value !== "boolean") throw new Error("服务返回的权限或比较状态格式不正确。"); return value; }
function timestamp(value: unknown): string | null { if (typeof value === "number" && Number.isFinite(value) && Math.abs(value) < 8640000000000) return new Date(value * 1000).toISOString(); return string(value) || null; }
function count(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) throw new Error("统计数据格式不正确，请刷新重试。");
  return value;
}
function array(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw new Error("服务返回的列表格式不正确，请刷新重试。");
  return value;
}
// Consume at most once. Never use embedded data across cases, ranges or roles.
export function takeInitialInsights(context: DashboardContext, range: DateRange, revision: number): Insights | null {
  const raw = context.initialInsights;
  if (raw === undefined) return null;
  delete context.initialInsights;
  if (!raw || context.demo || revision !== 0 || range.start || range.end || !context.role) return null;
  try {
    const data = parseInsights({ insights: raw });
    if (data.case_id !== context.caseId || data.case.role !== context.role) return null;
    if (data.range.start_date || data.range.end_date) return null;
    if (context.role === "researcher" && !data.permissions.read_only) return null;
    return data;
  } catch {
    return null;
  }
}

export function parseInsights(value: unknown): Insights {
  const data = object(object(value).insights), summary = object(data.summary), coverage = object(data.coverage);
  const caseData = object(data.case), permissions = object(data.permissions), range = object(data.range);
  if (!string(data.case_id) || !string(caseData.id)) throw new Error("服务未返回病例标识。");
  if (data.case_id !== caseData.id) throw new Error("返回的病例标识不一致。");
  return {
    case_id: string(data.case_id), case: { id: string(caseData.id), title: string(caseData.title), role: string(caseData.role) },
    permissions: { can_manage_members: boolean(permissions.can_manage_members), read_only: boolean(permissions.read_only) },
    range: { start_date: string(range.start_date) || null, end_date: string(range.end_date) || null },
    summary: { total_records: count(summary.total_records), measurement_count: count(summary.measurement_count), active_jobs: count(summary.active_jobs), open_reviews: count(summary.open_reviews) },
    coverage: { record_limit: count(coverage.record_limit), loaded_records: count(coverage.loaded_records), total_records: count(coverage.total_records), truncated: boolean(coverage.truncated), ...(coverage.task_limits ? { task_limits: { gait: count(object(coverage.task_limits).gait), agent: count(object(coverage.task_limits).agent) } } : {}) },
    by_kind: array(data.by_kind).map((item) => { const row = object(item); return { kind: string(row.kind), label: string(row.label), count: count(row.count) }; }),
    task_states: array(data.task_states).map((item) => { const row = object(item); return { state: string(row.state), count: count(row.count) }; }),
    series: array(data.series).map((item) => {
      const row = object(item);
      return { id: requiredString(row.id), label: requiredString(row.label), metric: requiredString(row.metric), kind: requiredString(row.kind), source: string(row.source), unit: string(row.unit), protocol_version: string(row.protocol_version), model_version: string(row.model_version), capture_condition: string(row.capture_condition), comparable: boolean(row.comparable),
        points: array(row.points).map((item) => { const point = object(item); if (typeof point.value !== "number" || !Number.isFinite(point.value) || !Number.isFinite(Date.parse(string(point.date)))) throw new Error("测量记录包含无效日期或数值。"); return { date: string(point.date), value: point.value, entry_id: string(point.entry_id) }; }).sort((a, b) => Date.parse(a.date) - Date.parse(b.date)) };
    }),
    refresh_after_seconds: Math.max(15, Math.min(120, Number(data.refresh_after_seconds) || 30)),
  };
}
export function parseMembers(value: unknown): MemberList {
  const data = object(value);
  return { can_manage_members: boolean(data.can_manage_members), supported_roles: array(data.supported_roles).map(requiredString), members: array(data.members).map((item) => {
    const row = object(item);
    return { user_id: requiredString(row.user_id), username: string(row.username), role: requiredString(row.role), scopes: array(row.scopes).map(requiredString), expires_at: timestamp(row.expires_at), created_at: timestamp(row.created_at) || "", active: boolean(row.active), immutable: boolean(row.immutable) };
  }) };
}
export function filterRange(series: TrendSeries[], range: DateRange): TrendSeries[] {
  return series.map((item) => ({ ...item, points: item.points.filter((point) => {
    const date = point.date.slice(0, 10);
    return (!range.start || date >= range.start) && (!range.end || date <= range.end);
  }) })).filter((item) => item.points.length > 0);
}
export function makeDemoInsights(raw: unknown, range: DateRange): Insights {
  const data = object(raw), trends = object(data.trends), entries = array(data.entries).map(object);
  const definitions: Record<string, { label: string; unit: string; kind: string }> = { dr_ll: { label: "DR · LL", unit: "°", kind: "dr" }, clinical_cobb: { label: "临床 · Cobb 角", unit: "°", kind: "clinical" }, checkin_pain: { label: "疼痛自评", unit: "/10", kind: "checkin" } };
  const series = filterRange(Object.entries(definitions).flatMap(([key, definition]) => {
    if (!Array.isArray(trends[key])) return [];
    const points = (trends[key] as unknown[]).map(object).filter((point) => typeof point.value === "number" && Number.isFinite(point.value) && Number.isFinite(Date.parse(string(point.date)))).map((point) => ({ date: string(point.date), value: point.value as number, entry_id: string(point.entry_id) }));
    return [{ id: key, metric: key, ...definition, source: "本地演示资料", protocol_version: "", model_version: "", capture_condition: "", comparable: false, points }];
  }), range);
  const selected = entries.filter((item) => { const date = string(item.recorded_at || item.created_at).slice(0, 10); return (!range.start || date >= range.start) && (!range.end || date <= range.end); });
  const counts = new Map<string, number>(); selected.forEach((item) => { const kind = string(item.kind); counts.set(kind, (counts.get(kind) || 0) + 1); });
  return { case_id: "demo", case: { id: "demo", title: "演示病例", role: "viewer" }, permissions: { can_manage_members: false, read_only: true }, range: { start_date: range.start || null, end_date: range.end || null }, summary: { total_records: selected.length, measurement_count: series.reduce((sum, item) => sum + item.points.length, 0), active_jobs: 0, open_reviews: 0 }, by_kind: [...counts].map(([kind, count]) => ({ kind, label: kindLabels[kind] || kind, count })), task_states: [], series, coverage: { record_limit: entries.length, loaded_records: selected.length, total_records: selected.length, truncated: false }, refresh_after_seconds: 30 };
}
export function csvForSeries(series: TrendSeries, demo: boolean): string {
  // Spreadsheet software must not interpret user-controlled labels as formulas.
  const cell = (value: unknown) => { let result = String(value ?? ""); if (/^[\s]*[=+@-]/.test(result)) result = "'" + result; return '"' + result.replaceAll('"', '""') + '"'; };
  const rows: unknown[][] = [["数据模式", "指标", "日期", "数值", "单位", "来源", "协议", "模型", "采集条件", "可比较", "记录标识"], ...series.points.map((point) => [demo ? "演示数据" : "病例记录", series.label, point.date, point.value, series.unit, series.source, series.protocol_version, series.model_version, series.capture_condition, series.comparable ? "是" : "未确认", point.entry_id])];
  return "\uFEFF" + rows.map((row) => row.map(cell).join(",")).join("\r\n");
}
