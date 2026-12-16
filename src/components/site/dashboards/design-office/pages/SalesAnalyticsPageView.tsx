"use client";

import React, { useMemo, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart2,
  Clock,
  DollarSign,
  Download,
  GitCompare,
  Globe,
  Layers,
  Percent,
  Repeat,
  Tag,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

const KPI_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  dollar: DollarSign,
  tag: Tag,
  percent: Percent,
  repeat: Repeat,
};

const HEAT_CELL_STYLE: Record<number, string> = {
  1: "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
  2: "bg-[#d4d4d8] text-[#111827]",
  3: "bg-[#71717a] text-white",
  4: "bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]",
};

const CHART_W = 520;
const CHART_H = 195;
const PAD_L = 40;
const PAD_R = 14;
const PAD_T = 18;
const PAD_B = 26;

function buildSmoothPath(points: Array<{ x: number; y: number }>) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export function SalesAnalyticsPageView({
  searchQuery = "",
  periodMultiplier = 1,
}: {
  searchQuery?: string;
  periodMultiplier?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const {
    title,
    subtitle,
    ranges,
    kpis,
    trendTabs,
    trendSeries,
    funnel,
    categoryMix,
    regions,
    peakDays,
    peakSlots,
  } = data.analyticsPage;

  const [selectedRange, setSelectedRange] = useState(ranges[0].id);
  const [comparePrev, setComparePrev] = useState(true);
  const [activeMetric, setActiveMetric] = useState<"revenue" | "profit" | "orders">(
    "revenue",
  );
  const [activeMonthIdx, setActiveMonthIdx] = useState(5);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPeak, setSelectedPeak] = useState<{ row: number; col: number }>({
    row: 1,
    col: 4,
  });
  const [regionSort, setRegionSort] = useState<"revenue" | "orders">("revenue");

  const rangeMul =
    ranges.find((r) => r.id === selectedRange)?.multiplier ?? 1;
  const categoryMul = selectedCategory
    ? (categoryMix.find((c) => c.name === selectedCategory)?.share ?? 100) / 100
    : 1;
  const effectiveMul = rangeMul * periodMultiplier * categoryMul;

  const {
    points,
    prevPoints,
    linePath,
    areaPath,
    prevPath,
    flatPath,
    flatAreaPath,
    maxVal,
    minVal,
  } = useMemo(() => {
    const prevKey =
      activeMetric === "revenue"
        ? "prevRevenue"
        : activeMetric === "profit"
          ? "prevProfit"
          : "prevOrders";

    const curVals = trendSeries.map((pt) =>
      Math.round(pt[activeMetric] * effectiveMul),
    );
    const prevVals = trendSeries.map((pt) =>
      Math.round(pt[prevKey] * effectiveMul),
    );

    const allVals = comparePrev ? [...curVals, ...prevVals] : curVals;
    const hi = Math.max(...allVals, 10);
    const lo = Math.min(...allVals, 0);
    const paddedMax = Math.ceil(hi * 1.15);
    const paddedMin = Math.max(0, Math.floor(lo * 0.7));
    const span = Math.max(1, paddedMax - paddedMin);

    const plotW = CHART_W - PAD_L - PAD_R;
    const plotH = CHART_H - PAD_T - PAD_B;
    const baseLineY = CHART_H - PAD_B;

    const toPt = (val: number, idx: number) => ({
      x: PAD_L + (idx / Math.max(trendSeries.length - 1, 1)) * plotW,
      y: PAD_T + (1 - (val - paddedMin) / span) * plotH,
      val,
      month: trendSeries[idx].month,
    });

    const pts = curVals.map((v, idx) => toPt(v, idx));
    const pPts = prevVals.map((v, idx) => toPt(v, idx));
    const fPts = pts.map((p) => ({ x: p.x, y: baseLineY }));

    const lPath = buildSmoothPath(pts);
    const pPath = buildSmoothPath(pPts);
    const fPath = buildSmoothPath(fPts);

    const aPath =
      pts.length > 0
        ? `${lPath} L ${pts[pts.length - 1].x} ${baseLineY} L ${pts[0].x} ${baseLineY} Z`
        : "";
    const fArea =
      fPts.length > 0
        ? `${fPath} L ${fPts[fPts.length - 1].x} ${baseLineY} L ${fPts[0].x} ${baseLineY} Z`
        : "";

    return {
      points: pts,
      prevPoints: pPts,
      linePath: lPath,
      areaPath: aPath,
      prevPath: pPath,
      flatPath: fPath,
      flatAreaPath: fArea,
      maxVal: paddedMax,
      minVal: paddedMin,
    };
  }, [trendSeries, activeMetric, effectiveMul, comparePrev]);

  const activePoint = points[activeMonthIdx] ?? points[0];
  const activePrevPoint = prevPoints[activeMonthIdx] ?? prevPoints[0];
  const growthPct =
    activePoint && activePrevPoint && activePrevPoint.val > 0
      ? (((activePoint.val - activePrevPoint.val) / activePrevPoint.val) * 100).toFixed(1)
      : "0.0";

  const filteredRegions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = q
      ? regions.filter(
          (r) =>
            r.country.toLowerCase().includes(q) ||
            r.code.toLowerCase().includes(q),
        )
      : regions;
    const list = base.length > 0 ? base : regions;
    return [...list].sort((a, b) => b[regionSort] - a[regionSort]);
  }, [regions, searchQuery, regionSort]);

  const activeHeatCell =
    peakSlots[selectedPeak.row]?.cells[selectedPeak.col] ??
    peakSlots[0].cells[0];

  const handleExportAnalytics = () => {
    const rows = [
      ["Month", "Current", "Previous", "Metric"],
      ...points.map((pt, i) => [
        pt.month,
        String(pt.val),
        String(prevPoints[i]?.val ?? 0),
        activeMetric,
      ]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `design-office-analytics-${activeMetric}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const formatTick = (val: number) => {
    if (activeMetric === "orders") {
      return val >= 1000 ? `${(val / 1000).toFixed(1)}k` : `${Math.round(val)}`;
    }
    return val >= 1000 ? `$${Math.round(val / 1000)}k` : `$${Math.round(val)}`;
  };

  const formatMetricVal = (val: number) =>
    activeMetric === "orders"
      ? `${val.toLocaleString("en-US")} orders`
      : `$${val.toLocaleString("en-US")}`;

  return (
    <div className="space-y-3.5">
      {/* Header Row */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-start justify-between gap-3"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-[17px] font-semibold tracking-[-0.02em] text-[color:var(--do-text)]">
              {title}
            </h1>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="rounded-full bg-[var(--do-primary)] px-2 py-0.5 text-[9.5px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
              >
                {selectedCategory} ×
              </button>
            )}
          </div>
          <p className="mt-0.5 text-[11px] @sm:text-[11.5px] text-[color:var(--do-text-subtle)]">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Compare Toggle */}
          <button
            type="button"
            onClick={() => setComparePrev((v) => !v)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[10.5px] font-medium transition-colors cursor-pointer",
              comparePrev
                ? "border-[color:var(--do-primary)] bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]"
                : "border-[color:var(--do-border-strong)] bg-[var(--do-card)] text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
            )}
          >
            <GitCompare className="size-3" />
            <span>Compare</span>
          </button>

          {/* Range Switcher */}
          <LayoutGroup id="analytics-range-tabs">
            <div className="flex items-center gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
              {ranges.map((r) => {
                const active = selectedRange === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRange(r.id)}
                    className={cn(
                      "relative rounded-md px-2.5 py-1 text-[10.5px] font-medium transition-colors cursor-pointer",
                      active ? "text-[color:var(--do-primary-fg)]" : "text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="analytics-range-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-[var(--do-primary)]"
                      />
                    )}
                    <span className="relative z-10">{r.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>
      </motion.div>

      {/* Two-Layer KPI Strip */}
      <section className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = KPI_ICON_MAP[kpi.icon] ?? DollarSign;
          const isUp = kpi.trend === "up";
          const isRate = "suffix" in kpi && kpi.suffix === "%";
          const targetVal = isRate
            ? kpi.value
            : Math.round(kpi.value * effectiveMul);

          return (
            <motion.article
              key={kpi.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[14px] border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1"
            >
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                <Icon className="size-3 text-[color:var(--do-text-muted)]" />
                <span>{kpi.title}</span>
              </div>
              <div className="rounded-[10px] border border-[color:var(--do-border)] bg-[var(--do-card)] px-3 py-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[20px] font-semibold leading-none tracking-[-0.025em] text-[color:var(--do-text)] tabular-nums">
                    <CountUpNumber
                      value={targetVal}
                      prefix={"prefix" in kpi ? kpi.prefix : ""}
                      suffix={"suffix" in kpi ? kpi.suffix : ""}
                      decimals={"decimals" in kpi ? kpi.decimals : 0}
                    />
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-[color:var(--do-text-muted)]" />
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 text-[10.5px]">
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold tabular-nums",
                      isUp
                        ? "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]"
                        : "bg-[var(--do-red-bg)] text-[color:var(--do-red-text)]",
                    )}
                  >
                    {isUp ? (
                      <ArrowUpRight className="size-2.5" />
                    ) : (
                      <ArrowDownRight className="size-2.5" />
                    )}
                    <span>{kpi.delta}</span>
                  </span>
                  <span className="text-[color:var(--do-text-subtle)]">{kpi.note}</span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Middle Row: Trend Chart + Conversion Funnel */}
      <div className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12">
        {/* Left: Interactive Trend Chart */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <TrendingUp className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>PERFORMANCE TREND</span>
            </span>

            <LayoutGroup id="analytics-metric-tabs">
              <div className="flex items-center gap-1 rounded-lg bg-[var(--do-surface)] p-1">
                {trendTabs.map((tab) => {
                  const active = activeMetric === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setActiveMetric(tab.id as "revenue" | "profit" | "orders")
                      }
                      className={cn(
                        "relative rounded-md px-2 py-1 text-[10px] font-medium transition-colors cursor-pointer",
                        active
                          ? "text-[color:var(--do-primary-fg)]"
                          : "text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)]",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="analytics-metric-pill"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-md bg-[var(--do-primary)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          {/* Active Readout + Legend */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            {activePoint && (
              <div className="flex items-center gap-2">
                <span className="text-[22px] font-semibold leading-none tracking-[-0.025em] text-[color:var(--do-text)] tabular-nums">
                  <CountUpNumber
                    value={activePoint.val}
                    prefix={activeMetric === "orders" ? "" : "$"}
                    suffix={activeMetric === "orders" ? " orders" : ""}
                  />
                </span>
                {comparePrev && (
                  <span className="inline-flex items-center gap-0.5 rounded bg-[var(--do-green-bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[color:var(--do-green-text)] tabular-nums">
                    <ArrowUpRight className="size-2.5" />
                    <span>+{growthPct}%</span>
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center gap-3 text-[10.5px]">
              <span className="flex items-center gap-1.5 text-[color:var(--do-text-secondary)]">
                <span className="size-1.5 rounded-full bg-[#3b82f6]" />
                <span>Current</span>
              </span>
              {comparePrev && (
                <span className="flex items-center gap-1.5 text-[color:var(--do-text-subtle)]">
                  <span className="size-1.5 rounded-full bg-[#d4d4d8]" />
                  <span>Previous</span>
                </span>
              )}
            </div>
          </div>

          {/* SVG Chart + Floating Tooltip */}
          <div className="relative mt-2 w-full">
            <svg
              viewBox={`0 0 ${CHART_W} ${CHART_H}`}
              className="block h-auto w-full overflow-visible"
              role="img"
              aria-label="Sales analytics trend chart"
            >
              <defs>
                <linearGradient id="analyticsArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="analyticsCol" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.38" />
                </linearGradient>
              </defs>

              {[0, 0.33, 0.66, 1].map((t, i) => {
                const tickVal = minVal + (maxVal - minVal) * t;
                const plotH = CHART_H - PAD_T - PAD_B;
                const y = PAD_T + (1 - t) * plotH;
                return (
                  <g key={i}>
                    <line
                      x1={PAD_L}
                      y1={y}
                      x2={CHART_W - PAD_R}
                      y2={y}
                      stroke="var(--do-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={PAD_L - 8}
                      y={y + 3}
                      textAnchor="end"
                      fill="var(--do-text-faint)"
                      fontSize="10"
                    >
                      {formatTick(tickVal)}
                    </text>
                  </g>
                );
              })}

              {points.map((pt) => (
                <line
                  key={`grid-${pt.month}`}
                  x1={pt.x}
                  y1={PAD_T}
                  x2={pt.x}
                  y2={CHART_H - PAD_B}
                  stroke="var(--do-grid)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              ))}

              {activePoint && (
                <motion.rect
                  initial={false}
                  animate={{
                    x: activePoint.x - 12,
                    y: activePoint.y,
                    height: Math.max(0, CHART_H - PAD_B - activePoint.y),
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  width="24"
                  rx="6"
                  fill="url(#analyticsCol)"
                />
              )}

              {comparePrev && (
                <motion.path
                  initial={prefersReducedMotion ? false : { d: flatPath }}
                  animate={{ d: prevPath }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  fill="none"
                  stroke="var(--do-border-strong)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
              )}

              <motion.path
                initial={prefersReducedMotion ? false : { d: flatAreaPath }}
                animate={{ d: areaPath }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                fill="url(#analyticsArea)"
              />
              <motion.path
                initial={prefersReducedMotion ? false : { d: flatPath }}
                animate={{ d: linePath }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {points.map((pt, idx) => {
                const isActive = idx === activeMonthIdx;
                return (
                  <g
                    key={pt.month}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveMonthIdx(idx)}
                    onClick={() => setActiveMonthIdx(idx)}
                  >
                    <rect
                      x={pt.x - 22}
                      y={PAD_T}
                      width="44"
                      height={CHART_H - PAD_T}
                      fill="transparent"
                    />
                    <motion.circle
                      initial={
                        prefersReducedMotion
                          ? false
                          : { cx: pt.x, cy: CHART_H - PAD_B, r: 0 }
                      }
                      animate={{ cx: pt.x, cy: pt.y, r: isActive ? 4.5 : 2.5 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      fill={isActive ? "#3b82f6" : "var(--do-card)"}
                      stroke="#3b82f6"
                      strokeWidth="1.75"
                    />
                    <text
                      x={pt.x}
                      y={CHART_H - 6}
                      textAnchor="middle"
                      fill={isActive ? "var(--do-text)" : "var(--do-text-faint)"}
                      fontWeight={isActive ? "600" : "400"}
                      fontSize="10"
                    >
                      {pt.month}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Dark Tooltip */}
            {activePoint && activePrevPoint && (
              <div
                className="pointer-events-none absolute top-1 z-10 w-[138px] -translate-x-1/2 rounded-lg bg-[var(--do-tooltip)] border border-[color:var(--do-border)] px-3 py-2 text-[color:var(--do-tooltip-fg)] shadow-lg"
                style={{
                  left: `${Math.min(
                    82,
                    Math.max(18, (activePoint.x / CHART_W) * 100 + 6),
                  )}%`,
                }}
              >
                <p className="text-[10px] font-medium text-white/90">
                  {activePoint.month} Breakdown
                </p>
                <div className="mt-1 space-y-1 text-[10px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-white/70">
                      <span className="size-1.5 rounded-full bg-[#60a5fa]" />
                      <span>Current</span>
                    </span>
                    <span className="font-medium tabular-nums">
                      {formatMetricVal(activePoint.val)}
                    </span>
                  </div>
                  {comparePrev && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-white/70">
                        <span className="size-1.5 rounded-full bg-[var(--do-card)]/60" />
                        <span>Previous</span>
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatMetricVal(activePrevPoint.val)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.section>

        {/* Right: Conversion Funnel */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-5"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <BarChart2 className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>CONVERSION FUNNEL</span>
            </span>
            <span className="text-[10.5px] text-[color:var(--do-text-subtle)]">Drop-off view</span>
          </div>

          <div className="mt-4 space-y-3">
            {funnel.map((step, idx) => (
              <div key={step.stage}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[color:var(--do-text)]">{step.stage}</span>
                  <span className="text-[color:var(--do-text-muted)] tabular-nums">
                    <CountUpNumber value={Math.round(step.count * effectiveMul)} />{" "}
                    <span className="text-[10px] text-[color:var(--do-text-faint)]">
                      ({step.pct}%)
                    </span>
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--do-muted)]">
                  <motion.div
                    initial={prefersReducedMotion ? false : { width: "0%" }}
                    animate={{ width: `${step.pct}%` }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : 0.16 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "h-full rounded-full",
                      idx === 0
                        ? "bg-[var(--do-primary)]"
                        : idx === 1
                          ? "bg-[#3f3f46]"
                          : idx === 2
                            ? "bg-[#3b82f6]"
                            : idx === 3
                              ? "bg-[#60a5fa]"
                              : "bg-[#16a34a]",
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Bottom Row: Category Mix + Peak Buying Hours + Top Regions */}
      <div className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12">
        {/* Category Mix (Clickable Cross-Filter) */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-4"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <Layers className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>SALES BY CATEGORY</span>
            </span>
            <span className="text-[10px] text-[color:var(--do-text-faint)]">Click to filter</span>
          </div>

          <div className="mt-3.5 space-y-2.5">
            {categoryMix.map((cat, idx) => {
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) =>
                      prev === cat.name ? null : cat.name,
                    )
                  }
                  className={cn(
                    "w-full rounded-lg p-1.5 text-left transition-colors cursor-pointer",
                    isSelected ? "bg-[var(--do-muted)] ring-1 ring-[color:var(--do-border-strong)]" : "hover:bg-[var(--do-muted-hover)]",
                  )}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[color:var(--do-text)]">{cat.name}</span>
                    <span className="font-semibold text-[color:var(--do-text)] tabular-nums">
                      <CountUpNumber
                        value={Math.round(cat.amount * rangeMul * periodMultiplier)}
                        prefix="$"
                      />{" "}
                      <span className="font-normal text-[color:var(--do-text-faint)]">
                        ({cat.share}%)
                      </span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--do-muted)]">
                    <motion.div
                      initial={prefersReducedMotion ? false : { width: "0%" }}
                      animate={{ width: `${cat.share}%` }}
                      transition={{
                        duration: 0.65,
                        delay: prefersReducedMotion ? 0 : 0.2 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn("h-full rounded-full", cat.tone)}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* Peak Buying Hours Heatmap */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-4"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <Clock className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>PEAK BUYING HOURS</span>
            </span>
            <span className="text-[10px] font-semibold text-[color:var(--do-text)] tabular-nums">
              {activeHeatCell.orders} orders
            </span>
          </div>

          <div className="mt-3 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-2.5 py-2 text-[10.5px]">
            <span className="text-[color:var(--do-text-subtle)]">
              {peakDays[selectedPeak.col]} ({peakSlots[selectedPeak.row]?.label}):
            </span>{" "}
            <strong className="text-[color:var(--do-text)] tabular-nums">
              ${Math.round(activeHeatCell.revenue * effectiveMul).toLocaleString("en-US")}
            </strong>
          </div>

          <div className="mt-3">
            <div className="grid grid-cols-[62px_repeat(7,1fr)] gap-1 text-center text-[9px] text-[color:var(--do-text-faint)]">
              <span />
              {peakDays.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="mt-1 space-y-1">
              {peakSlots.map((slot, rIdx) => (
                <div
                  key={slot.label}
                  className="grid grid-cols-[62px_repeat(7,1fr)] items-center gap-1"
                >
                  <span className="text-[8.5px] text-[color:var(--do-text-faint)] tabular-nums">
                    {slot.label}
                  </span>
                  {slot.cells.map((cell, cIdx) => {
                    const isSel =
                      selectedPeak.row === rIdx && selectedPeak.col === cIdx;
                    return (
                      <button
                        key={`${slot.label}-${peakDays[cIdx]}`}
                        type="button"
                        onClick={() => setSelectedPeak({ row: rIdx, col: cIdx })}
                        className={cn(
                          "h-6 rounded-[5px] text-[9px] font-semibold transition-all cursor-pointer",
                          HEAT_CELL_STYLE[cell.level],
                          isSel && "ring-2 ring-[#3b82f6] ring-offset-1",
                        )}
                      >
                        {isSel ? cell.orders : ""}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Top Regions Table */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <Globe className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>TOP MARKETS</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setRegionSort((s) => (s === "revenue" ? "orders" : "revenue"))
                }
                className="rounded-md border border-[color:var(--do-border-strong)] px-2 py-0.5 text-[9.5px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
              >
                Sort: {regionSort === "revenue" ? "Rev" : "Ord"}
              </button>
              <button
                type="button"
                onClick={handleExportAnalytics}
                aria-label="Export analytics CSV"
                className="flex size-6 items-center justify-center rounded-md border border-[color:var(--do-border-strong)] text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
              >
                <Download className="size-3" />
              </button>
            </div>
          </div>

          <div className="mt-2.5 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[color:var(--do-border)] text-[9.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-faint)] uppercase">
                  <th className="py-1.5 pr-2">Market</th>
                  <th className="py-1.5 pr-2">Ord</th>
                  <th className="py-1.5 text-right">Rev</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--do-border-subtle)] text-[11px]">
                {filteredRegions.map((reg) => (
                  <tr
                    key={reg.code}
                    className="transition-colors hover:bg-[var(--do-muted-hover)]"
                  >
                    <td className="py-2 pr-2">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex size-5 items-center justify-center rounded bg-[var(--do-muted)] text-[9px] font-semibold text-[color:var(--do-text-muted)]">
                          {reg.code}
                        </span>
                        <span className="truncate font-medium text-[color:var(--do-text)]">
                          {reg.country}
                        </span>
                      </div>
                    </td>
                    <td className="py-2 pr-2 text-[color:var(--do-text-muted)] tabular-nums">
                      <CountUpNumber
                        value={Math.round(reg.orders * effectiveMul)}
                      />
                    </td>
                    <td className="py-2 text-right font-semibold text-[color:var(--do-text)] tabular-nums">
                      <CountUpNumber
                        value={Math.round(reg.revenue * effectiveMul)}
                        prefix="$"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
