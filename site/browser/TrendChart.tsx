import { useEffect, useRef } from "react";
import { init, use as registerCharts, type ECharts } from "echarts/core";
import { LineChart, ScatterChart } from "echarts/charts";
import { GridComponent, TooltipComponent, DataZoomComponent, AriaComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
import type { TrendSeries } from "./dashboard-model";

registerCharts([LineChart, ScatterChart, GridComponent, TooltipComponent, DataZoomComponent, AriaComponent, SVGRenderer]);

export default function TrendChart({ series }: { series: TrendSeries }) {
  const container = useRef<HTMLDivElement>(null);
  const instance = useRef<ECharts | null>(null);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const chart = init(element, undefined, { renderer: "svg" }); instance.current = chart;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const updateTheme = () => {
      const styles = getComputedStyle(element);
      const color = (token: string, fallback: string) => styles.getPropertyValue(token).trim() || fallback;
      const text = color("--si-muted", "#6b667e"), primary = color("--si-primary", "#7655ce"), line = color("--si-line", "#e5e2ed");
      chart.setOption({
        useUTC: true,
        animation: !motion.matches, animationDuration: 180, backgroundColor: "transparent",
        aria: { enabled: true, decal: { show: true }, label: { description: `${series.label}，${series.points.length} 条记录。${series.comparable ? "同一比较条件的趋势。" : "比较条件未确认，仅展示独立测量点。"}完整数据可在图表下方表格中读取。` } },
        grid: { left: 64, right: 24, top: 28, bottom: 88 },
        tooltip: { trigger: series.comparable ? "axis" : "item", renderMode: "richText", valueFormatter: (value: unknown) => `${String(value)} ${series.unit}` },
        xAxis: { type: "time", axisLine: { lineStyle: { color: line } }, axisLabel: { color: text, hideOverlap: true }, splitLine: { show: false } },
        yAxis: { type: "value", name: series.unit, nameTextStyle: { color: text }, scale: true, axisLabel: { color: text }, splitLine: { lineStyle: { color: line, type: "dashed" } } },
        dataZoom: [{ type: "inside", filterMode: "none", zoomOnMouseWheel: "ctrl", moveOnMouseMove: true }, { type: "slider", bottom: 14, height: 24, borderColor: line, textStyle: { color: text }, fillerColor: color("--si-primary-soft", "rgba(118,85,206,.12)"), handleStyle: { color: primary } }],
        series: [{ name: series.label, type: series.comparable && series.points.length > 1 ? "line" : "scatter", data: series.points.map((point) => [Date.parse(point.date), point.value]), symbolSize: 9, connectNulls: false, smooth: false, itemStyle: { color: primary }, lineStyle: { color: primary, width: 2 }, emphasis: { scale: 1.4 } }],
      });
    };
    updateTheme();
    const resize = new ResizeObserver(() => chart.resize()); resize.observe(element);
    window.addEventListener("spineinsight:themechange", updateTheme); motion.addEventListener("change", updateTheme);
    return () => { resize.disconnect(); window.removeEventListener("spineinsight:themechange", updateTheme); motion.removeEventListener("change", updateTheme); instance.current = null; chart.dispose(); };
  }, [series]);
  return <>
    <div className="hd-chart" ref={container} role="img" aria-label={`${series.label}，${series.points.length}条记录，单位${series.unit}。完整数据见下方表格。`} />
    <div className="hd-chart-help"><span>拖动下方滑块缩放时间，按住 Ctrl 滚轮缩放。</span><button type="button" onClick={() => instance.current?.dispatchAction({ type: "dataZoom", start: 0, end: 100 })}>重置缩放</button></div>
  </>;
}
