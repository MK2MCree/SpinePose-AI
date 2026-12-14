import { object, parseInsights, parseMembers, type DateRange, type Insights, type MemberList } from "./dashboard-model.ts";

export class ApiError extends Error { status: number; constructor(message: string, status: number) { super(message); this.status = status; } }
export async function request(url: string, options: RequestInit = {}): Promise<Response> {
  const timeout = new AbortController();
  const forwardAbort = () => timeout.abort(options.signal?.reason);
  if (options.signal?.aborted) forwardAbort();
  else options.signal?.addEventListener("abort", forwardAbort, { once: true });
  const timer = setTimeout(() => timeout.abort(), 15000);
  try {
    const response = await fetch(url, { ...options, credentials: "same-origin", cache: "no-store", signal: timeout.signal });
    if (response.ok || response.status === 304) return response;
    let message = "服务暂时不可用，请稍后重试。";
    try { const data = object(await response.json()); if (typeof data.message === "string") message = data.message; else if (typeof data.detail === "string") message = data.detail; } catch { /* Non-JSON error response. */ }
    if (response.status === 401) message = "登录已过期，请重新登录后查看病例。";
    if (response.status === 403) message = "当前账号没有访问权限。";
    throw new ApiError(message, response.status);
  } catch (error) {
    if (options.signal?.aborted) throw error;
    if (timeout.signal.aborted) throw new ApiError("读取超时，请检查网络后重试。", 408);
    if (error instanceof ApiError) throw error;
    throw new ApiError("无法连接病例服务，请检查网络后重试。", 0);
  } finally { clearTimeout(timer); options.signal?.removeEventListener("abort", forwardAbort); }
}
export class InsightsClient {
  private cache = new Map<string, { etag: string; data: Insights }>();

  async load(caseId: string, range: DateRange, signal: AbortSignal): Promise<Insights> {
    const query = new URLSearchParams();
    if (range.start) query.set("start_date", range.start);
    if (range.end) query.set("end_date", range.end);
    const url = `/api/cases/${encodeURIComponent(caseId)}/insights?${query}`;
    const cached = this.cache.get(url);
    try {
      const response = await request(url, { signal, headers: cached?.etag ? { "If-None-Match": cached.etag } : {} });
      if (response.status === 304) { if (!cached) throw new Error("病例缓存已失效，请重新读取。"); return cached.data; }
      const data = parseInsights(await response.json());
      if (data.case_id !== caseId) throw new Error("返回的病例与当前选择不一致，已停止显示。");
      if (signal.aborted) throw signal.reason;
      for (const cachedItem of this.cache.values()) {
        if (cachedItem.data.case_id === caseId && cachedItem.data.case.role !== data.case.role) {
          this.cache.clear();
          break;
        }
      }
      this.cache.delete(url);
      this.cache.set(url, { etag: response.headers.get("etag") || "", data });
      if (this.cache.size > 8) {
        const oldest = this.cache.keys().next().value;
        if (oldest !== undefined) this.cache.delete(oldest);
      }
      return data;
    } catch (error) { if (error instanceof ApiError && [401, 403, 404].includes(error.status)) { this.cache.clear(); } throw error; }
  }
}
export async function loadMembers(caseId: string, signal: AbortSignal): Promise<MemberList> {
  return parseMembers(await (await request(`/api/cases/${encodeURIComponent(caseId)}/members`, { signal })).json());
}
export async function mutateMember(caseId: string, method: "POST" | "PUT" | "DELETE", payload: { username?: string; role?: string; expires_at?: number | null }, userId?: string, signal?: AbortSignal): Promise<void> {
  const url = `/api/cases/${encodeURIComponent(caseId)}/members${userId ? "/" + encodeURIComponent(userId) : ""}`;
  const response = await request(url, { method, signal, headers: { "Content-Type": "application/json" }, body: method === "DELETE" ? undefined : JSON.stringify(payload) });
  const result = object(await response.json());
  if (result.code !== 200) throw new ApiError(typeof result.message === "string" ? result.message : "权限修改未完成，请重新读取成员列表。", response.status);
}
