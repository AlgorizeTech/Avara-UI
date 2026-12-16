"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/custom/blocks/AnimatedNumberBlock";
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  type IconComponent,
} from "@/components/custom/ui/animated-icons";
import { WELL } from "@/components/custom/ui/overlay";

/**
 * What the counter sections share: the stat type, the number formatting, the
 * counting figure, one stat cell, the change chip and the section header.
 */

export type CounterEffect = "count" | "roll" | "blur";

export interface CounterStat {
  /** The number the figure settles on. */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Decimal places, so 2.4 does not count as 2. */
  decimals?: number;
  /** Thousands separators, so 1054 reads 1,054. Default true. */
  grouping?: boolean;
  label: string;
  sublabel?: string;
  /** A small chip next to the sublabel, such as "+38%". */
  change?: string;
  /** Which way the chip's arrow points. Up is green, down is red. */
  trend?: "up" | "down";
  /** An animated icon from `animated-icons`, shown in a chip before the label. */
  icon?: IconComponent;
}

/** Grid columns for a tray or a row of cards, by how many stats there are. */
export const COUNTER_COLUMNS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
};
export const columnsFor = (count: number) => COUNTER_COLUMNS[count] ?? "grid-cols-2 lg:grid-cols-3";

/** The Tray surface from the house style. */
export const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** One scale for every layout: the widest figure (such as 48,000+) must fit a quarter-width cell. */
const FIGURE = "whitespace-nowrap text-2xl sm:text-4xl";

const formatters = new Map<string, Intl.NumberFormat>();
function numberFormat(decimals: number, grouping: boolean) {
  const key = `${decimals}:${grouping}`;
  let nf = formatters.get(key);
  if (!nf) {
    nf = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: grouping,
    });
    formatters.set(key, nf);
  }
  return nf;
}

/** The text for a stat at a given running value. */
export function formatStat(stat: Pick<CounterStat, "prefix" | "suffix" | "decimals" | "grouping">, n: number) {
  return `${stat.prefix ?? ""}${numberFormat(stat.decimals ?? 0, stat.grouping ?? true).format(n)}${stat.suffix ?? ""}`;
}

/** A small up or down chip: green for up, red for down. */
export function ChangeChip({ change, trend = "up" }: { change: string; trend?: "up" | "down" }) {
  const Arrow = trend === "down" ? ArrowDownRightIcon : ArrowUpRightIcon;
  return (
    <span
      data-swap=""
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
        trend === "down"
          ? "bg-destructive/10 text-destructive"
          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      )}
    >
      <Arrow className="size-3" />
      {change}
    </span>
  );
}

/**
 * A counting figure. A rolling or blurring figure starts as zeros as wide as the
 * finished number, so no digit pops in late.
 */
export function StatFigure({
  stat,
  effect,
  className,
}: {
  stat: Pick<CounterStat, "value" | "prefix" | "suffix" | "decimals" | "grouping">;
  effect: CounterEffect;
  className?: string;
}) {
  const finished = formatStat(stat, stat.value);
  const startWide = effect !== "count" ? finished.replace(/\d/g, "0") : null;
  const format = (n: number) => (n === 0 && startWide ? startWide : formatStat(stat, n));
  return (
    <AnimatedNumber
      value={stat.value}
      variant={effect}
      format={format}
      duration={effect === "count" ? 1.4 : 1}
      className={className}
    />
  );
}

/** One stat: label, the counting figure, then the sublabel and change chip. */
export function StatCell({
  stat,
  effect,
  className,
}: {
  stat: CounterStat;
  effect: CounterEffect;
  className?: string;
}) {
  const Icon = stat.icon;

  return (
    <div
      data-pill=""
      data-reveal=""
      data-icon-host=""
      className={cn("relative z-10 flex min-w-0 flex-col gap-3 sm:gap-4", className)}
    >
      <div className="flex min-h-10 items-center gap-2.5 sm:min-h-0">
        {Icon && (
          <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground", WELL)}>
            <Icon className="size-4" />
          </span>
        )}
        <span data-swap="" className="min-w-0 text-sm font-medium text-muted-foreground">
          {stat.label}
        </span>
      </div>
      <StatFigure
        stat={stat}
        effect={effect}
        className={cn("block font-semibold leading-none tracking-tight text-foreground", FIGURE)}
      />
      {(stat.sublabel || stat.change) && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          {stat.change && <ChangeChip change={stat.change} trend={stat.trend} />}
          {stat.sublabel && (
            <span data-swap="" className="text-xs leading-relaxed text-muted-foreground">
              {stat.sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/** Eyebrow, heading and description. Each part blurs in on its own. */
export function CounterHeader({
  eyebrow,
  heading,
  description,
  align = "center",
  eyebrowTone = "well",
  children,
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
  align?: "center" | "start";
  /** `well` is a gray chip; `primary` tints it with the theme colour. */
  eyebrowTone?: "well" | "primary";
  children?: React.ReactNode;
}) {
  if (!eyebrow && !heading && !description && !children) return null;
  return (
    <div className={cn("flex flex-col gap-3 sm:gap-4", align === "center" ? "items-center text-center" : "items-start text-left")}>
      {eyebrow && (
        <span data-reveal="" className={cn(
            "rounded-full px-3 py-1 text-xs font-medium",
            eyebrowTone === "primary" ? "bg-primary/10 text-[color-mix(in_oklab,var(--primary)_75%,black)]" : cn("text-muted-foreground", WELL),
          )}>
          {eyebrow}
        </span>
      )}
      {heading && (
        <h2 data-reveal="" className="max-w-2xl text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {heading}
        </h2>
      )}
      {description && (
        <p data-reveal="" className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
      {children && (
        <div data-reveal="" className="mt-1 flex flex-wrap items-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
