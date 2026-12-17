"use client";

import React, { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, useInView, usePrefersReducedMotion } from "@/lib/animate";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import { SelectBlock } from "@/components/custom/blocks/SelectBlock";
import {
  StatFigure,
  type CounterEffect,
  type CounterStat,
} from "@/components/custom/ui/counter-section-parts";

export type { CounterEffect };

/** The picture under the figure. */
export type CounterTrendShape = "plateau" | "wave" | "rise";

export interface CounterTrendPeriod {
  /** The name in the dropdown, such as "Weekly". */
  label: string;
  value: number;
}

export interface CounterTrendStat extends Pick<CounterStat, "prefix" | "suffix" | "decimals"> {
  title: string;
  /** The muted line above the figure. */
  label: string;
  /** The figure, when there is no dropdown. */
  value?: number;
  /** Fills the dropdown in the corner. The figure follows the chosen period. */
  periods?: CounterTrendPeriod[];
  /** The period shown first, by `label`. Defaults to the first one. */
  defaultPeriod?: string;
  /** Two lines at the bottom left. */
  caption: string;
  /** `plateau` climbs and levels off, `wave` crests, `rise` curves up to a glowing point. */
  shape?: CounterTrendShape;
  /** Any CSS colour. Defaults to the theme's primary, then chart-2, then chart-1. */
  color?: string;
  /** Where the round button goes. */
  href?: string;
}

export interface CounterTrendCardsProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  stats: CounterTrendStat[];
  effect?: CounterEffect;
  /** The round button's accessible name. */
  ctaLabel?: string;
}

const SHAPES: CounterTrendShape[] = ["plateau", "wave", "rise"];
const COLORS = ["var(--primary)", "var(--chart-2)", "var(--chart-1)"];

const EASE = "cubic-bezier(0.22,1,0.36,1)";

/** Every curve is drawn on a 240 by 120 board and the end point is where the dot sits. */
const CURVES: Record<CounterTrendShape, { line: string; end: [number, number] }> = {
  plateau: { line: "M0 98 L46 42 Q52 34 64 34 L204 34", end: [204, 34] },
  wave: { line: "M0 72 C28 72 44 100 74 100 C108 100 118 24 152 24 C186 24 202 72 240 72", end: [152, 24] },
  rise: { line: "M0 104 C70 102 132 90 176 56 C196 40 206 30 218 22", end: [218, 22] },
};

function TrendChart({ shape, shown }: { shape: CounterTrendShape; shown: boolean }) {
  const id = useId().replace(/:/g, "");
  const { line, end } = CURVES[shape];
  const [x, y] = end;
  const area = shape === "plateau" ? `${line} L${x} 120 L0 120 Z` : null;
  const fade = (delay: number) =>
    ({
      opacity: shown ? 1 : 0,
      filter: shown ? "blur(0px)" : "blur(8px)",
      transition: `opacity 700ms ${EASE} ${delay}ms, filter 700ms ${EASE} ${delay}ms`,
    }) as React.CSSProperties;

  return (
    <div className="relative aspect-[2/1] w-full">
      <svg viewBox="0 0 240 120" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--tone)" stopOpacity="0.3" />
            <stop offset="1" stopColor="var(--tone)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-fade`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--tone)" stopOpacity="0" />
            <stop offset="0.35" stopColor="var(--tone)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--tone)" />
          </linearGradient>
        </defs>
        {area && <path d={area} fill={`url(#${id}-fill)`} style={fade(500)} />}
        {shape === "wave" && (
          <path
            d={line}
            fill="none"
            stroke={`url(#${id}-fade)`}
            strokeOpacity="0.18"
            strokeWidth="16"
            strokeLinecap="round"
            style={fade(300)}
          />
        )}
        <path
          d={line}
          fill="none"
          pathLength={1}
          stroke={shape === "plateau" ? "var(--tone)" : `url(#${id}-fade)`}
          strokeWidth={shape === "plateau" ? 1.6 : 5}
          strokeLinecap="round"
          strokeDasharray={1}
          strokeDashoffset={shown ? 0 : 1}
          style={{ transition: `stroke-dashoffset 1400ms ${EASE}` }}
        />
        {shape === "plateau" && (
          <line x1={x} x2={x} y1={y} y2={120} stroke="var(--tone)" strokeWidth="1" strokeDasharray="2 3" style={fade(900)} />
        )}
      </svg>
      <span
        aria-hidden
        className={cn(
          "absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
          shape === "rise"
            ? "size-9 bg-[color-mix(in_oklab,var(--tone)_20%,transparent)] after:absolute after:inset-[7px] after:rounded-full after:bg-[var(--tone)] after:shadow-[inset_0_2px_3px_rgb(255_255_255/0.45)] after:content-['']"
            : shape === "wave"
              ? "size-3.5 bg-[var(--tone)] ring-4 ring-card"
              : "size-1.5 bg-[var(--tone)]",
        )}
        style={{ left: `${(x / 240) * 100}%`, top: `${(y / 120) * 100}%`, ...fade(1000) }}
      />
    </div>
  );
}

function TrendCard({
  stat,
  index,
  effect,
  ctaLabel,
}: {
  stat: CounterTrendStat;
  index: number;
  effect: CounterEffect;
  ctaLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { amount: 0.3, once: true });
  const [period, setPeriod] = useState(stat.defaultPeriod ?? stat.periods?.[0]?.label ?? "");
  const value = stat.periods?.find((p) => p.label === period)?.value ?? stat.value ?? 0;
  const tone = stat.color ?? COLORS[index % COLORS.length];

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ "--tone": tone } as React.CSSProperties}
      className={cn(
        "flex min-h-[23.5rem] flex-col rounded-[1.75rem] bg-card p-6",
        "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
        "transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] motion-reduce:transition-none",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-foreground">{stat.title}</h3>
        {stat.periods && (
          <SelectBlock
            variant="well"
            size="sm"
            value={period}
            onChange={setPeriod}
            options={stat.periods.map((p) => ({ label: p.label, value: p.label }))}
            className="w-auto"
          />
        )}
      </div>

      <p className="mt-9 text-sm text-muted-foreground">{stat.label}</p>
      <div className="mt-1 flex items-start gap-1.5">
        <StatFigure
          stat={{ value, prefix: stat.prefix, suffix: stat.suffix, decimals: stat.decimals }}
          effect={effect}
          className="block whitespace-nowrap text-5xl font-medium leading-none tracking-tight text-foreground"
        />
        <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-[var(--tone)]" animated={false} />
      </div>

      <div className="mt-6 flex-1">
        <TrendChart shape={stat.shape ?? SHAPES[index % SHAPES.length]} shown={reduced || inView} />
      </div>

      <div className="mt-5 flex items-end justify-between gap-4">
        <p className="max-w-[11rem] text-sm leading-snug text-muted-foreground">{stat.caption}</p>
        <a
          href={stat.href ?? "#"}
          aria-label={`${stat.title}: ${ctaLabel}`}
          className={cn(
            "group/cta grid size-11 shrink-0 place-items-center rounded-full text-white",
            "bg-[linear-gradient(145deg,color-mix(in_oklab,var(--tone)_65%,white),var(--tone))]",
            "shadow-[0_8px_18px_-8px_var(--tone)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "hover:-translate-y-0.5 hover:shadow-[0_14px_24px_-10px_var(--tone)] active:scale-[0.98]",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
          )}
        >
          <ArrowRightIcon className="size-5" />
        </a>
      </div>

      <div aria-hidden className="mt-6 flex justify-center gap-1">
        {[0, 1, 2, 3, 4].map((dot) => (
          <span key={dot} className={cn("h-0.5 w-4 rounded-full", dot === Math.min(index + 2, 4) ? "bg-foreground" : "bg-foreground/15")} />
        ))}
      </div>
    </div>
  );
}

/**
 * Insight cards in a row, stacked on a phone. Each has a title, a period dropdown, a
 * big figure, a curve that draws itself in, and a round button.
 */
export function CounterTrendCards({
  stats,
  effect = "blur",
  ctaLabel = "View details",
  className,
  ...props
}: CounterTrendCardsProps) {
  const rootRef = useRef<HTMLElement>(null);
  useBlurReveal(rootRef);

  return (
    <section ref={rootRef} data-reveal-root="" className={className} {...props}>
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {stats.map((stat, i) => (
          <TrendCard key={`${stat.title}-${i}`} stat={stat} index={i} effect={effect} ctaLabel={ctaLabel} />
        ))}
      </div>
    </section>
  );
}

export default CounterTrendCards;
