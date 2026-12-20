"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BarChart3, Box, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

export function TopProductsSection({
  channelMultiplier = 1,
}: {
  channelMultiplier?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, period, periodOptions, summaryCount, items } =
    data.topProducts;

  const [selectedPeriod, setSelectedPeriod] = useState(period);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const currentOpt =
    periodOptions.find((p) => p.label === selectedPeriod) ?? periodOptions[0];

  const maxAxis = currentOpt.maxScale;
  const ticks = [
    maxAxis,
    Math.round(maxAxis * 0.8),
    Math.round(maxAxis * 0.6),
    Math.round(maxAxis * 0.4),
    Math.round(maxAxis * 0.2),
    0,
  ];

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
          <Box className="size-3.5 text-[color:var(--do-text-subtle)]" />
          <span>{title}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex h-6 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
            >
              <span>{currentOpt.label}</span>
              <ChevronDown className="size-3 text-[color:var(--do-text-subtle)]" />
            </button>
            {open && (
              <div className="absolute right-0 top-7 z-30 w-28 rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg">
                {periodOptions.map((opt) => {
                  const active = opt.label === currentOpt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setSelectedPeriod(opt.label);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[10.5px] cursor-pointer",
                        active
                          ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                          : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                      )}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="size-3 text-[color:var(--do-text)]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label="Product chart options"
            className="relative flex size-6 items-center justify-center rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
          >
            <BarChart3 className="size-3" />
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-[#ef4444]" />
          </button>
        </div>
      </div>

      {/* Summary Line */}
      <div className="mt-2.5 flex items-center justify-between text-[10.5px]">
        <span className="text-[color:var(--do-text-subtle)]">{currentOpt.summaryPrefix}</span>
        <span className="flex items-center gap-1.5 font-semibold text-[color:var(--do-text)] tabular-nums">
          <span>
            <CountUpNumber
              value={Math.round(
                summaryCount * currentOpt.multiplier * channelMultiplier,
              )}
              suffix=" units"
            />
          </span>
          <span className="size-2 rounded-full bg-[#16a34a]" />
        </span>
      </div>

      {/* Bar Chart */}
      <div className="mt-3 flex gap-2.5">
        {/* Y-Axis */}
        <div className="flex h-[156px] flex-col justify-between pb-5 text-right text-[9.5px] text-[color:var(--do-text-faint)] tabular-nums">
          {ticks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        {/* Bars */}
        <div className="flex flex-1 items-end gap-2">
          {items.map((item, idx) => {
            const scaledVal = Math.round(
              item.value * currentOpt.multiplier * channelMultiplier,
            );
            const barRatio = Math.min(
              100,
              Math.max(14, Math.round((scaledVal / maxAxis) * 100)),
            );
            return (
              <div key={item.name} className="flex flex-1 flex-col items-center">
                <div className="flex h-[136px] w-full items-end">
                  <motion.div
                    initial={prefersReducedMotion ? false : { height: "0%" }}
                    animate={{ height: `${barRatio}%` }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : 0.15 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "relative flex w-full items-end overflow-hidden rounded-lg p-2",
                      item.tone === "dark" && "bg-[#3f3f46] text-white",
                      item.tone === "medium" && "bg-[#b4b4bc] text-[#111827]",
                      item.tone === "light" && "bg-[#dcdce0] text-[#111827]",
                    )}
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 3px, transparent 3px, transparent 7px)",
                    }}
                  >
                    <span className="text-[11px] font-semibold tabular-nums">
                      <CountUpNumber value={scaledVal} />
                    </span>
                  </motion.div>
                </div>
                <span className="mt-1.5 text-[10.5px] text-[color:var(--do-text-subtle)]">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
