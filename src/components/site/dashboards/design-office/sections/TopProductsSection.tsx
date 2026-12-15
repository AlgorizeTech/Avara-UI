"use client";

import React from "react";
import { BarChart3, Box, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import data from "../data.json";

export function TopProductsSection() {
  const { title, period, summaryLabel, summaryValue, maxScale, items } =
    data.topProducts;
  const ticks = [200, 160, 120, 80, 40, 0];

  return (
    <section className="rounded-xl border border-[#ececef] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#52525b] uppercase">
          <Box className="size-3.5 text-[#71717a]" />
          <span>{title}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="inline-flex h-6 items-center gap-1 rounded-md border border-[#e4e4e7] bg-white px-2 text-[10.5px] text-[#3f3f46] hover:bg-[#fafafa] cursor-pointer"
          >
            <span>{period}</span>
            <ChevronDown className="size-3 text-[#71717a]" />
          </button>
          <button
            type="button"
            aria-label="Product chart options"
            className="relative flex size-6 items-center justify-center rounded-md border border-[#e4e4e7] bg-white text-[#52525b] hover:bg-[#fafafa] cursor-pointer"
          >
            <BarChart3 className="size-3" />
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-[#ef4444]" />
          </button>
        </div>
      </div>

      {/* Summary Line */}
      <div className="mt-2.5 flex items-center justify-between text-[10.5px]">
        <span className="text-[#71717a]">{summaryLabel}</span>
        <span className="flex items-center gap-1.5 font-semibold text-[#111827] tabular-nums">
          <span>{summaryValue}</span>
          <span className="size-2 rounded-full bg-[#16a34a]" />
        </span>
      </div>

      {/* Bar Chart */}
      <div className="mt-3 flex gap-2.5">
        {/* Y-Axis */}
        <div className="flex h-[156px] flex-col justify-between pb-5 text-right text-[9.5px] text-[#9ca3af] tabular-nums">
          {ticks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        {/* Bars */}
        <div className="flex flex-1 items-end gap-2">
          {items.map((item) => {
            const heightPct = Math.round((item.value / maxScale) * 100);
            return (
              <div key={item.name} className="flex flex-1 flex-col items-center">
                <div className="flex h-[136px] w-full items-end">
                  <div
                    className={cn(
                      "relative flex w-full items-end rounded-lg p-2 transition-all",
                      item.tone === "dark" && "bg-[#3f3f46] text-white",
                      item.tone === "medium" && "bg-[#b4b4bc] text-[#18181b]",
                      item.tone === "light" && "bg-[#dcdce0] text-[#18181b]",
                    )}
                    style={{
                      height: `${heightPct}%`,
                      backgroundImage:
                        "repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 3px, transparent 3px, transparent 7px)",
                    }}
                  >
                    <span className="text-[11px] font-semibold tabular-nums">
                      {item.value}
                    </span>
                  </div>
                </div>
                <span className="mt-1.5 text-[10.5px] text-[#71717a]">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
