"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown, Eye, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

const INTENSITY_CLASSES: Record<number, string> = {
  1: "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
  2: "bg-[#d4d4d8] text-[#111827]",
  3: "bg-[#71717a] text-white",
  4: "bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]",
};

export function TotalVisitorSection({
  channelMultiplier = 1,
  selectedChannel = "All Channels",
}: {
  channelMultiplier?: number;
  selectedChannel?: string;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const {
    title,
    period,
    periodOptions,
    visitorCount,
    delta,
    deltaLabel,
    channels,
    days,
    slots,
  } = data.totalVisitor;

  const [selectedPeriod, setSelectedPeriod] = useState(period);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  }>({ row: 0, col: 2 });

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

  const visibleChannels =
    selectedChannel === "All Channels"
      ? channels
      : channels.filter((ch) =>
          ch.name.toLowerCase().startsWith(selectedChannel.toLowerCase()),
        );
  const displayChannels =
    visibleChannels.length > 0 ? visibleChannels : channels;

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
          <Eye className="size-3.5 text-[color:var(--do-text-subtle)]" />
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
            aria-label="Open visitor analytics"
            className="flex size-6 items-center justify-center rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
          >
            <ArrowUpRight className="size-3" />
          </button>
        </div>
      </div>

      {/* Main Count */}
      <div className="mt-2.5 flex items-center gap-2">
        <span className="text-[20px] font-semibold leading-none tracking-[-0.025em] text-[color:var(--do-text)] tabular-nums">
          <CountUpNumber
            value={Math.round(
              visitorCount * currentOpt.multiplier * channelMultiplier,
            )}
          />
        </span>
        <span className="inline-flex items-center gap-0.5 rounded bg-[var(--do-green-bg)] px-1.5 py-0.5 text-[9.5px] font-semibold text-[color:var(--do-green-text)]">
          <ArrowUpRight className="size-2.5" />
          <span>{delta}</span>
        </span>
        <span className="text-[10.5px] text-[color:var(--do-text-subtle)]">{deltaLabel}</span>
      </div>

      {/* Channel Rows */}
      <ul className="mt-2.5 space-y-1 text-[10.5px]">
        {displayChannels.map((ch) => (
          <li key={ch.name} className="flex items-center justify-between">
            <span className="text-[color:var(--do-text-subtle)]">{ch.name}</span>
            <span className="flex items-center gap-1.5 font-medium text-[color:var(--do-text)] tabular-nums">
              <span>
                <CountUpNumber
                  value={Math.round(ch.count * currentOpt.multiplier)}
                  suffix=" people"
                />
              </span>
              <span
                className={cn(
                  "size-2 rounded-full",
                  ch.status === "up" ? "bg-[#16a34a]" : "bg-[#ef4444]",
                )}
              />
            </span>
          </li>
        ))}
      </ul>

      {/* Heatmap Matrix */}
      <div className="mt-3">
        <div className="grid grid-cols-[64px_repeat(5,1fr)] items-center gap-1 text-center text-[9.5px] text-[color:var(--do-text-faint)]">
          <span />
          {days.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>

        <div className="mt-1 space-y-1">
          {slots.map((slot, rIdx) => (
            <div
              key={slot.time}
              className="grid grid-cols-[64px_repeat(5,1fr)] items-center gap-1"
            >
              <span className="text-[9px] text-[color:var(--do-text-faint)] tabular-nums">
                {slot.time}
              </span>
              {slot.cells.map((cell, cIdx) => {
                const isSelected =
                  selectedCell.row === rIdx && selectedCell.col === cIdx;
                const showPill = isSelected || Boolean(cell.highlight);
                return (
                  <motion.button
                    key={`${slot.time}-${days[cIdx]}`}
                    type="button"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: prefersReducedMotion ? 0 : 0.22 + (rIdx * 5 + cIdx) * 0.02,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setSelectedCell({ row: rIdx, col: cIdx })}
                    title={`${days[cIdx]} ${slot.time}: ${cell.value} visitors`}
                    className={cn(
                      "flex h-5 items-center justify-center rounded-[5px] text-[9px] font-semibold transition-colors cursor-pointer",
                      showPill
                        ? "bg-[var(--do-primary)] text-[color:var(--do-primary-fg)] ring-1 ring-[color:var(--do-primary)]"
                        : INTENSITY_CLASSES[cell.intensity] ?? "bg-[var(--do-muted)]",
                    )}
                  >
                    {showPill && (
                      <span className="inline-flex items-center gap-0.5 tabular-nums">
                        <Users className="size-2.5" />
                        <span>{cell.value}</span>
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
