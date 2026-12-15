"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown, Info, LineChart } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

const Y_TICKS = [25000, 20000, 15000, 10000];
const CHART_W = 560;
const CHART_H = 190;
const PAD_L = 38;
const PAD_R = 16;
const PAD_T = 16;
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

export function AverageSalesSection({
  channelMultiplier = 1,
}: {
  channelMultiplier?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const {
    title,
    headlineAmount,
    delta,
    revenueLabel,
    targetLabel,
    netSalesLabel,
    netSalesAmount,
    filters,
    filterOptions,
    defaultActiveIndex,
    series,
  } = data.averageSales;

  const [activeIdx, setActiveIdx] = useState(defaultActiveIndex);
  const [selectedFilters, setSelectedFilters] = useState<string[]>(filters);
  const [openFilterIdx, setOpenFilterIdx] = useState<number | null>(null);
  const filterWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        filterWrapRef.current &&
        !filterWrapRef.current.contains(e.target as Node)
      ) {
        setOpenFilterIdx(null);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const filterScale = useMemo(() => {
    const pIdx = filterOptions[0]?.indexOf(selectedFilters[0]) ?? 0;
    const cIdx = filterOptions[1]?.indexOf(selectedFilters[1]) ?? 0;
    const yIdx = filterOptions[2]?.indexOf(selectedFilters[2]) ?? 0;
    const pMul = [1, 0.72, 0.85, 0.64][Math.max(0, pIdx)] ?? 1;
    const cMul = [1, 0.88, 0.78, 0.68][Math.max(0, cIdx)] ?? 1;
    const yMul = [1.14, 1, 0.91, 0.82][Math.max(0, yIdx)] ?? 1;
    return pMul * cMul * yMul * channelMultiplier;
  }, [filterOptions, selectedFilters, channelMultiplier]);

  const selectedYear = selectedFilters[2] ?? "2025";

  const scaledSeries = useMemo(
    () =>
      series.map((item) => ({
        ...item,
        tooltipTitle: item.tooltipTitle.replace(/\d{4}/, selectedYear),
        revenue: Math.round(item.revenue * filterScale),
        target: Math.round(item.target * filterScale),
      })),
    [series, filterScale, selectedYear],
  );

  const {
    revPoints,
    tgtPoints,
    revPath,
    revAreaPath,
    tgtPath,
    tgtAreaPath,
    flatPath,
    flatAreaPath,
  } = useMemo(() => {
    const minVal = 9000;
    const maxVal = 26000;
    const plotW = CHART_W - PAD_L - PAD_R;
    const plotH = CHART_H - PAD_T - PAD_B;

    const toCoord = (idx: number, val: number) => ({
      x: PAD_L + (idx / Math.max(scaledSeries.length - 1, 1)) * plotW,
      y: PAD_T + (1 - (val - minVal) / (maxVal - minVal)) * plotH,
    });

    const rPts = scaledSeries.map((item, idx) => toCoord(idx, item.revenue));
    const tPts = scaledSeries.map((item, idx) => toCoord(idx, item.target));
    const baseLineY = CHART_H - PAD_B;
    const fPts = scaledSeries.map((_, idx) => ({
      x: PAD_L + (idx / Math.max(scaledSeries.length - 1, 1)) * plotW,
      y: baseLineY,
    }));

    const rPath = buildSmoothPath(rPts);
    const tPath = buildSmoothPath(tPts);
    const fPath = buildSmoothPath(fPts);
    const rArea =
      rPts.length > 0
        ? `${rPath} L ${rPts[rPts.length - 1].x} ${baseLineY} L ${rPts[0].x} ${baseLineY} Z`
        : "";
    const tArea =
      tPts.length > 0
        ? `${tPath} L ${tPts[tPts.length - 1].x} ${baseLineY} L ${tPts[0].x} ${baseLineY} Z`
        : "";
    const fArea =
      fPts.length > 0
        ? `${fPath} L ${fPts[fPts.length - 1].x} ${baseLineY} L ${fPts[0].x} ${baseLineY} Z`
        : "";

    return {
      revPoints: rPts,
      tgtPoints: tPts,
      revPath: rPath,
      revAreaPath: rArea,
      tgtPath: tPath,
      tgtAreaPath: tArea,
      flatPath: fPath,
      flatAreaPath: fArea,
    };
  }, [scaledSeries]);

  const activePoint = scaledSeries[activeIdx] ?? scaledSeries[0];
  const activeRevCoord = revPoints[activeIdx] ?? revPoints[0];

  const formatCurrency = (val: number) =>
    `$${val.toLocaleString("en-US")}`;

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[#ececef] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#52525b] uppercase">
          <LineChart className="size-3.5 text-[#71717a]" />
          <span>{title}</span>
        </span>

        <div ref={filterWrapRef} className="flex flex-wrap items-center gap-1.5">
          {selectedFilters.map((label, fIdx) => {
            const options = filterOptions[fIdx] ?? [label];
            const isOpen = openFilterIdx === fIdx;
            return (
              <div key={fIdx} className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenFilterIdx((prev) => (prev === fIdx ? null : fIdx))
                  }
                  className="inline-flex h-6 items-center gap-1 rounded-md border border-[#e4e4e7] bg-white px-2 text-[10.5px] text-[#3f3f46] hover:bg-[#fafafa] cursor-pointer"
                >
                  <span>{label}</span>
                  <ChevronDown className="size-3 text-[#71717a]" />
                </button>
                {isOpen && (
                  <div className="absolute right-0 top-7 z-30 w-36 rounded-xl border border-[#e4e4e7] bg-white p-1 shadow-lg">
                    {options.map((opt) => {
                      const active = opt === label;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setSelectedFilters((prev) =>
                              prev.map((v, i) => (i === fIdx ? opt : v)),
                            );
                            setOpenFilterIdx(null);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[10.5px] cursor-pointer",
                            active
                              ? "bg-[#f4f4f5] font-semibold text-[#111827]"
                              : "text-[#52525b] hover:bg-[#fafafa]",
                          )}
                        >
                          <span>{opt}</span>
                          {active && <Check className="size-3 text-[#111827]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          <button
            type="button"
            aria-label="Open average sales details"
            className="flex size-6 items-center justify-center rounded-md border border-[#e4e4e7] bg-white text-[#52525b] hover:bg-[#fafafa] cursor-pointer"
          >
            <ArrowUpRight className="size-3" />
          </button>
        </div>
      </div>

      {/* Big Value */}
      <div className="mt-2.5 flex items-center gap-2">
        <span className="text-[22px] font-semibold leading-none tracking-[-0.025em] text-[#111827] tabular-nums">
          <CountUpNumber
            value={Math.round(headlineAmount * filterScale)}
            prefix="$"
          />
        </span>
        <span className="inline-flex items-center gap-0.5 rounded bg-[#ecfdf3] px-1.5 py-0.5 text-[10px] font-semibold text-[#16a34a]">
          <ArrowUpRight className="size-2.5" />
          <span>{delta}</span>
        </span>
      </div>

      {/* Legend + Net Sales */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[#3f3f46]">
            <span className="size-1.5 rounded-full bg-[#3b82f6]" />
            <span>{revenueLabel}</span>
          </span>
          <span className="flex items-center gap-1.5 text-[#71717a]">
            <span className="size-1.5 rounded-full bg-[#d4d4d8]" />
            <span>{targetLabel}</span>
          </span>
        </div>

        <div className="flex items-center gap-1 text-[#52525b]">
          <span>{netSalesLabel}</span>
          <span className="font-semibold text-[#111827] tabular-nums">
            <CountUpNumber
              value={Number((netSalesAmount * filterScale).toFixed(2))}
              prefix="$"
              decimals={2}
            />
          </span>
          <Info className="size-3 text-[#16a34a]" />
        </div>
      </div>

      {/* Interactive Chart */}
      <div className="relative mt-2 w-full">
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="block h-auto w-full overflow-visible"
          role="img"
          aria-label="Average sales revenue versus target"
        >
          <defs>
            <linearGradient id="designOfficeRevArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="designOfficeActiveCol" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.42" />
            </linearGradient>
            <linearGradient id="designOfficeTgtArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e4e4e7" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#e4e4e7" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid + Y Labels */}
          {Y_TICKS.map((tick) => {
            const minVal = 9000;
            const maxVal = 26000;
            const plotH = CHART_H - PAD_T - PAD_B;
            const y = PAD_T + (1 - (tick - minVal) / (maxVal - minVal)) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={CHART_W - PAD_R}
                  y2={y}
                  stroke="#f4f4f6"
                  strokeWidth="1"
                />
                <text
                  x={PAD_L - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill="#9ca3af"
                  fontSize="10"
                >
                  ${tick / 1000}k
                </text>
              </g>
            );
          })}

          {/* Vertical Dashed Gridlines per Month */}
          {revPoints.map((pt, idx) => (
            <line
              key={`v-${idx}`}
              x1={pt.x}
              y1={PAD_T}
              x2={pt.x}
              y2={CHART_H - PAD_B}
              stroke="#ececef"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          ))}

          {/* Vertical Highlight Pill Behind Active Month */}
          {activeRevCoord && (
            <motion.rect
              initial={false}
              animate={{
                x: activeRevCoord.x - 13,
                y: activeRevCoord.y,
                height: Math.max(0, CHART_H - PAD_B - activeRevCoord.y),
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              width="26"
              rx="6"
              fill="url(#designOfficeActiveCol)"
            />
          )}

          {/* Target Area + Line */}
          <motion.path
            initial={prefersReducedMotion ? false : { d: flatAreaPath }}
            animate={{ d: tgtAreaPath }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            fill="url(#designOfficeTgtArea)"
          />
          <motion.path
            initial={prefersReducedMotion ? false : { d: flatPath }}
            animate={{ d: tgtPath }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            fill="none"
            stroke="#d4d4d8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Revenue Area + Line */}
          <motion.path
            initial={prefersReducedMotion ? false : { d: flatAreaPath }}
            animate={{ d: revAreaPath }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            fill="url(#designOfficeRevArea)"
          />
          <motion.path
            initial={prefersReducedMotion ? false : { d: flatPath }}
            animate={{ d: revPath }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Interactive Points & X Labels */}
          {scaledSeries.map((item, idx) => {
            const rPt = revPoints[idx];
            const tPt = tgtPoints[idx];
            const isActive = idx === activeIdx;
            return (
              <g
                key={item.month}
                className="cursor-pointer"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
              >
                <rect
                  x={rPt.x - 24}
                  y={PAD_T}
                  width="48"
                  height={CHART_H - PAD_T}
                  fill="transparent"
                />
                <motion.circle
                  initial={
                    prefersReducedMotion
                      ? false
                      : { cx: tPt.x, cy: CHART_H - PAD_B, r: 0 }
                  }
                  animate={{ cx: tPt.x, cy: tPt.y, r: isActive ? 4 : 2.5 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  fill={isActive ? "#a1a1aa" : "#ffffff"}
                  stroke="#d4d4d8"
                  strokeWidth="1.5"
                />
                <motion.circle
                  initial={
                    prefersReducedMotion
                      ? false
                      : { cx: rPt.x, cy: CHART_H - PAD_B, r: 0 }
                  }
                  animate={{ cx: rPt.x, cy: rPt.y, r: isActive ? 4.5 : 2.5 }}
                  transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  fill={isActive ? "#3b82f6" : "#ffffff"}
                  stroke="#3b82f6"
                  strokeWidth="1.75"
                />
                <text
                  x={rPt.x}
                  y={CHART_H - 6}
                  textAnchor="middle"
                  fill={isActive ? "#111827" : "#9ca3af"}
                  fontWeight={isActive ? "600" : "400"}
                  fontSize="10"
                >
                  {item.month}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Dark Tooltip */}
        {activePoint && activeRevCoord && (
          <div
            className="pointer-events-none absolute top-2 z-10 w-[132px] -translate-x-1/2 rounded-lg bg-[#18181b] px-3 py-2 text-white shadow-lg"
            style={{
              left: `${Math.min(
                82,
                Math.max(18, (activeRevCoord.x / CHART_W) * 100 + 8),
              )}%`,
            }}
          >
            <p className="text-[10px] font-medium text-white/90">
              {activePoint.tooltipTitle}
            </p>
            <div className="mt-1.5 space-y-1 text-[10px]">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-white/70">
                  <span className="size-1.5 rounded-full bg-white/70" />
                  <span>{targetLabel}</span>
                </span>
                <span className="font-medium tabular-nums">
                  {formatCurrency(activePoint.target)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-white/70">
                  <span className="size-1.5 rounded-full bg-[#60a5fa]" />
                  <span>{revenueLabel}</span>
                </span>
                <span className="font-medium tabular-nums">
                  {formatCurrency(activePoint.revenue)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}
