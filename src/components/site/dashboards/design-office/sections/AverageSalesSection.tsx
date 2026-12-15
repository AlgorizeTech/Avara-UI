"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, Info, LineChart } from "lucide-react";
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

export function AverageSalesSection() {
  const {
    title,
    headlineValue,
    delta,
    revenueLabel,
    targetLabel,
    netSalesLabel,
    netSalesValue,
    filters,
    defaultActiveIndex,
    series,
  } = data.averageSales;

  const [activeIdx, setActiveIdx] = useState(defaultActiveIndex);

  const { revPoints, tgtPoints, revPath, revAreaPath, tgtPath } = useMemo(() => {
    const minVal = 9000;
    const maxVal = 26000;
    const plotW = CHART_W - PAD_L - PAD_R;
    const plotH = CHART_H - PAD_T - PAD_B;

    const toCoord = (idx: number, val: number) => ({
      x: PAD_L + (idx / Math.max(series.length - 1, 1)) * plotW,
      y: PAD_T + (1 - (val - minVal) / (maxVal - minVal)) * plotH,
    });

    const rPts = series.map((item, idx) => toCoord(idx, item.revenue));
    const tPts = series.map((item, idx) => toCoord(idx, item.target));
    const rPath = buildSmoothPath(rPts);
    const tPath = buildSmoothPath(tPts);
    const baseLineY = CHART_H - PAD_B;
    const rArea =
      rPts.length > 0
        ? `${rPath} L ${rPts[rPts.length - 1].x} ${baseLineY} L ${rPts[0].x} ${baseLineY} Z`
        : "";

    return {
      revPoints: rPts,
      tgtPoints: tPts,
      revPath: rPath,
      revAreaPath: rArea,
      tgtPath: tPath,
    };
  }, [series]);

  const activePoint = series[activeIdx] ?? series[0];
  const activeRevCoord = revPoints[activeIdx] ?? revPoints[0];
  const activeTgtCoord = tgtPoints[activeIdx] ?? tgtPoints[0];

  const formatCurrency = (val: number) =>
    `$${val.toLocaleString("en-US")}`;

  return (
    <section className="rounded-xl border border-[#ececef] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#52525b] uppercase">
          <LineChart className="size-3.5 text-[#71717a]" />
          <span>{title}</span>
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((label) => (
            <button
              key={label}
              type="button"
              className="inline-flex h-6 items-center gap-1 rounded-md border border-[#e4e4e7] bg-white px-2 text-[10.5px] text-[#3f3f46] hover:bg-[#fafafa] cursor-pointer"
            >
              <span>{label}</span>
              <ChevronDown className="size-3 text-[#71717a]" />
            </button>
          ))}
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
          {headlineValue}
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
            {netSalesValue}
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
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.06" />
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
                  stroke="#f1f5f9"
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

          {/* Vertical Highlight Pill Behind Active Month */}
          {activeRevCoord && (
            <rect
              x={activeRevCoord.x - 13}
              y={Math.min(activeRevCoord.y, activeTgtCoord.y) - 6}
              width="26"
              height={
                CHART_H -
                PAD_B -
                (Math.min(activeRevCoord.y, activeTgtCoord.y) - 6)
              }
              rx="6"
              fill="url(#designOfficeActiveCol)"
            />
          )}

          {/* Target Line */}
          <path
            d={tgtPath}
            fill="none"
            stroke="#d4d4d8"
            strokeWidth="1.75"
            strokeLinecap="round"
          />

          {/* Revenue Area + Line */}
          <path d={revAreaPath} fill="url(#designOfficeRevArea)" />
          <path
            d={revPath}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Interactive Points & X Labels */}
          {series.map((item, idx) => {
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
                <circle
                  cx={tPt.x}
                  cy={tPt.y}
                  r={isActive ? 4 : 2.5}
                  fill={isActive ? "#a1a1aa" : "#ffffff"}
                  stroke="#d4d4d8"
                  strokeWidth="1.5"
                />
                <circle
                  cx={rPt.x}
                  cy={rPt.y}
                  r={isActive ? 4.5 : 2.5}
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
    </section>
  );
}
