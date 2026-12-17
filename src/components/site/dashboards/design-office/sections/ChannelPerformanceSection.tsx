"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

export function ChannelPerformanceSection({
  selectedChannel = "All Channels",
}: {
  selectedChannel?: string;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, totalLabel, totalSegments, channels } =
    data.channelPerformance;

  const profile =
    data.topbar.channelProfiles[
      selectedChannel as keyof typeof data.topbar.channelProfiles
    ] ?? data.topbar.channelProfiles["All Channels"];

  const filteredChannels =
    selectedChannel === "All Channels"
      ? channels
      : channels.filter(
          (ch) => ch.name.toLowerCase() === selectedChannel.toLowerCase(),
        );
  const displayChannels =
    filteredChannels.length > 0 ? filteredChannels : channels;

  const segments = Array.from({ length: totalSegments }, (_, index) => {
    const angle = Math.PI - (index / (totalSegments - 1)) * Math.PI;
    const cx = 140;
    const cy = 128;
    const rInner = 74;
    const rOuter = 108;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      index,
      x1: cx + rInner * cos,
      y1: cy - rInner * sin,
      x2: cx + rOuter * cos,
      y2: cy - rOuter * sin,
      filled: index < profile.gaugeFilled,
    };
  });

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
          <PieChart className="size-3.5 text-[color:var(--do-text-subtle)]" />
          <span>{title}</span>
        </span>
        <ArrowUpRight className="size-3.5 text-[color:var(--do-text-subtle)]" />
      </div>

      {/* Segmented Semicircle Gauge */}
      <div className="relative mx-auto mt-3 w-full max-w-[250px]">
        <svg viewBox="0 0 280 142" className="block w-full" aria-hidden>
          {segments.map((seg) => (
            <motion.line
              key={seg.index}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              initial={prefersReducedMotion ? false : { stroke: "#e4e4e7" }}
              animate={{
                stroke: seg.filled ? "#27272a" : "#e4e4e7",
              }}
              transition={{
                duration: 0.35,
                delay: prefersReducedMotion ? 0 : 0.14 + seg.index * 0.025,
              }}
              strokeWidth="8"
              strokeLinecap="round"
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-col items-center text-center">
          <span className="text-[20px] font-semibold leading-none tracking-[-0.02em] text-[color:var(--do-text)] tabular-nums">
            <CountUpNumber value={profile.totalSold} />
          </span>
          <span className="mt-1 text-[10px] text-[color:var(--do-text-subtle)]">{totalLabel}</span>
        </div>
      </div>

      {/* Channel List */}
      <ul className="mt-4 divide-y divide-[color:var(--do-border-subtle)]">
        {displayChannels.map((ch, idx) => {
          const isUp = ch.trend === "up";
          return (
            <motion.li
              key={ch.name}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.38,
                delay: prefersReducedMotion ? 0 : 0.22 + idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center justify-between gap-2 py-2.5 first:pt-1 last:pb-0"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[var(--do-primary)]" />
                  <span className="text-[11.5px] font-medium text-[color:var(--do-text)]">
                    {ch.name}
                  </span>
                </div>
                <p className="mt-0.5 pl-3 text-[10px] text-[color:var(--do-text-faint)]">
                  {ch.sold}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span
                  className={cn(
                    "text-[10.5px] font-semibold tabular-nums",
                    isUp ? "text-[color:var(--do-green-text)]" : "text-[color:var(--do-red-text)]",
                  )}
                >
                  {ch.delta}
                </span>
                <span className="text-[11.5px] font-semibold text-[color:var(--do-text)] tabular-nums">
                  {ch.amount}
                </span>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </motion.section>
  );
}
