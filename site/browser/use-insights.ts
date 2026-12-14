import { useEffect, useRef, useState } from "react";
import { ApiError, InsightsClient } from "./dashboard-api";
import { makeDemoInsights, takeInitialInsights, type DashboardContext, type DateRange, type Insights } from "./dashboard-model";

interface Snapshot { key: string; data: Insights | null; error: string; loading: boolean; updated: Date | null; denied: boolean }
export function useInsights(context: DashboardContext, range: DateRange, automatic: boolean, revision: number) {
  const client = useRef<InsightsClient | null>(null);
  if (client.current === null) client.current = new InsightsClient();
  const key = `${context.caseId}:${context.demo}:${range.start}:${range.end}`;
  const [snapshot, setSnapshot] = useState<Snapshot>({ key: "", data: null, error: "", loading: true, updated: null, denied: false });
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inflight = false;
    let stopped = false;
    const load = async () => {
      if (inflight || stopped || controller.signal.aborted) return;
      inflight = true;
      let interval = 30000;
      setSnapshot((previous) => ({ key, data: previous.key === key ? previous.data : null, error: "", loading: true, updated: previous.key === key ? previous.updated : null, denied: false }));
      try {
        if (context.error) throw new Error(context.error);
        if (!context.caseId) throw new Error("病例尚未载入，请刷新页面后重试。");
        const data = context.demo ? makeDemoInsights(context.demoCase, range)
          : takeInitialInsights(context, range, revision) ?? await client.current!.load(context.caseId, range, controller.signal);
        if (controller.signal.aborted) return;
        interval = data.refresh_after_seconds * 1000;
        if (data.permissions.read_only && !context.demo) window.dispatchEvent(new CustomEvent("spineinsight:case-access-state", { detail: { caseId: context.caseId, state: "restricted" } }));
        setSnapshot({ key, data, error: "", loading: false, updated: new Date(), denied: false });
      } catch (error) {
        if (controller.signal.aborted) return;
        const denied = error instanceof ApiError && [401, 403, 404].includes(error.status);
        stopped = denied;
        if (denied) window.dispatchEvent(new CustomEvent("spineinsight:case-access-state", { detail: { caseId: context.caseId, state: "denied" } }));
        setSnapshot((previous) => ({ key, data: denied || previous.key !== key ? null : previous.data, error: error instanceof Error ? error.message : "读取失败，请重试。", loading: false, updated: denied ? null : previous.updated, denied }));
      } finally {
        inflight = false;
        if (automatic && !context.demo && !stopped && !controller.signal.aborted) timer = setTimeout(tick, interval);
      }
    };
    const tick = () => { if (document.hidden) timer = setTimeout(tick, 15000); else void load(); };
    const visible = () => { if (!document.hidden && automatic && !context.demo) { clearTimeout(timer); void load(); } };
    void load();
    document.addEventListener("visibilitychange", visible);
    return () => { stopped = true; controller.abort(); clearTimeout(timer); document.removeEventListener("visibilitychange", visible); };
  }, [context, key, range, automatic, revision]);
  return snapshot.key === key ? snapshot : { key, data: null, error: "", loading: true, updated: null, denied: false };
}
