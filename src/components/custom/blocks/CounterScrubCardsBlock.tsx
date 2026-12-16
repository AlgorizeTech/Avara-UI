"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, useInView, usePrefersReducedMotion } from "@/lib/animate";
import { ArrowDownIcon, ArrowUpIcon } from "@/components/custom/ui/animated-icons";
import {
  StatFigure,
  type CounterEffect,
  type CounterStat,
} from "@/components/custom/ui/counter-section-parts";

export type { CounterEffect };

export interface CounterScrubPoint {
  /** What the tooltip shows under the figure, such as a date. */
  label: string;
  value: number;
}

export interface CounterScrubStat extends Pick<CounterStat, "value" | "prefix" | "suffix" | "decimals" | "grouping"> {
  title: string;
  /** The small line under the figure, such as "+330 today". Coloured by `tone`. */
  note?: string;
  /** The chip in the corner, such as "56.4%". */
  change?: string;
  /** Which way the chip's arrow points. */
  trend?: "up" | "down";
  /** The muted text beside the chip. */
  period?: string;
  /** `positive` is green, `negative` is red, `neutral` follows the theme. A rise in unfulfilled orders is `negative`. */
  tone?: "positive" | "negative" | "neutral";
  /** The curve. Hover or use the arrow keys to read a point. */
  series: CounterScrubPoint[];
  /** The point the rule rests on when nobody is pointing. Defaults to about a third along. */
  defaultIndex?: number;
  /** Word after the number in the tooltip. */
  unit?: string;
}

export interface CounterScrubCardsProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  stats: CounterScrubStat[];
  effect?: CounterEffect;
}

const TONES = {
  positive: { color: "oklch(0.696 0.17 162.48)", text: "text-emerald-600 dark:text-emerald-400" },
  negative: { color: "var(--destructive)", text: "text-destructive" },
  neutral: { color: "var(--primary)", text: "text-primary" },
} as const;

const EASE = "cubic-bezier(0.22,1,0.36,1)";
const STEPS = 10;

/** A smooth line through every point that never overshoots one (monotone cubic). */
function curve(values: number[]) {
  const n = values.length;
  const lo = Math.min(...values);
  const span = Math.max(...values) - lo || 1;
  const x = (i: number) => (i / (n - 1)) * 100;
  const y = (v: number) => 78 - ((v - lo) / span) * 50;

  const slope = Array.from({ length: n - 1 }, (_, i) => values[i + 1] - values[i]);
  const tangent = values.map((_, i) => {
    if (i === 0) return slope[0];
    if (i === n - 1) return slope[n - 2];
    return slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
  });
  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) {
      tangent[i] = 0;
      tangent[i + 1] = 0;
      continue;
    }
    const a = tangent[i] / slope[i];
    const b = tangent[i + 1] / slope[i];
    const r = Math.hypot(a, b);
    if (r > 3) {
      tangent[i] = (3 * a * slope[i]) / r;
      tangent[i + 1] = (3 * b * slope[i]) / r;
    }
  }

  let d = `M0 ${y(values[0]).toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    for (let s = 1; s <= STEPS; s++) {
      const t = s / STEPS;
      const t2 = t * t;
      const t3 = t2 * t;
      const v =
        (2 * t3 - 3 * t2 + 1) * values[i] +
        (t3 - 2 * t2 + t) * tangent[i] +
        (-2 * t3 + 3 * t2) * values[i + 1] +
        (t3 - t2) * tangent[i + 1];
      d += ` L${(x(i) + (x(i + 1) - x(i)) * t).toFixed(2)} ${y(v).toFixed(2)}`;
    }
  }
  return { d, x, y };
}

function ScrubCard({ stat, effect }: { stat: CounterScrubStat; effect: CounterEffect }) {
  const ref = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { amount: 0.3, once: true });
  const shown = reduced || inView;

  const tone = TONES[stat.tone ?? "positive"];
  const last = stat.series.length - 1;
  const rest = Math.min(stat.defaultIndex ?? Math.floor(last * 0.3), last);
  const [index, setIndex] = useState(rest);
  const { d, x, y } = curve(stat.series.map((p) => p.value));
  const point = stat.series[index];
  const left = x(index);
  const top = y(point.value);
  const Arrow = stat.trend === "down" ? ArrowDownIcon : ArrowUpIcon;

  const move = (clientX: number) => {
    const rect = zoneRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return;
    setIndex(Math.max(0, Math.min(last, Math.round(((clientX - rect.left) / rect.width) * last))));
  };

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ "--tone": tone.color } as React.CSSProperties}
      className={cn(
        "relative isolate flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-card p-6 sm:min-h-[18.5rem] sm:p-7",
        "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
      )}
    >
      {/* A wash and a field of dots gather in the bottom right corner. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(75%_80%_at_100%_100%,color-mix(in_oklab,var(--tone)_16%,transparent),transparent_70%)]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_oklab,var(--tone)_40%,transparent)_1.2px,transparent_1.6px)] bg-[size:10px_10px] [mask-image:radial-gradient(60%_70%_at_100%_100%,black,transparent_80%)]"
      />

      <div
        ref={zoneRef}
        role="slider"
        tabIndex={0}
        aria-label={`${stat.title} history`}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={index}
        aria-valuetext={`${point.label}: ${point.value.toLocaleString("en-US")} ${stat.unit ?? "total"}`}
        onPointerMove={(e) => e.pointerType !== "touch" && move(e.clientX)}
        onPointerDown={(e) => move(e.clientX)}
        onPointerLeave={() => setIndex(rest)}
        onBlur={() => setIndex(rest)}
        onKeyDown={(e) => {
          const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }[e.key];
          if (next === undefined) return;
          e.preventDefault();
          setIndex(Math.max(0, Math.min(last, next)));
        }}
        className="absolute inset-y-0 right-0 z-0 w-[52%] touch-pan-y rounded-r-[inherit] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring/40"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
          className="absolute inset-0 size-full"
          style={{
            clipPath: shown ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
            transition: `clip-path 1600ms ${EASE}`,
          }}
        >
          <defs>
            <linearGradient id={`fill-${stat.title.replace(/\W/g, "")}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--tone)" stopOpacity="0.2" />
              <stop offset="1" stopColor="var(--tone)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${d} L100 100 L0 100 Z`} fill={`url(#fill-${stat.title.replace(/\W/g, "")})`} />
          <path d={d} fill="none" stroke="var(--tone)" strokeOpacity="0.7" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>

        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 border-l border-dashed border-foreground/25"
          style={{ left: `${left}%`, transition: `left 350ms ${EASE}` }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--tone)]"
          style={{ left: `${left}%`, top: `${top}%`, transition: `left 350ms ${EASE}, top 350ms ${EASE}` }}
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute whitespace-nowrap rounded-lg bg-card px-3 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_24px_-10px_rgba(0,0,0,0.25)]",
            left > 60 ? "-translate-x-[calc(100%+0.75rem)] -translate-y-1/2" : "translate-x-3 -translate-y-1/2",
          )}
          style={{ left: `${left}%`, top: `${top}%`, transition: `left 350ms ${EASE}, top 350ms ${EASE}` }}
        >
          <span className="block text-sm font-medium leading-tight text-foreground tabular-nums">
            {point.value.toLocaleString("en-US")} {stat.unit ?? "total"}
          </span>
          <span className="mt-0.5 block text-[0.6875rem] leading-tight text-muted-foreground">{point.label}</span>
        </span>
      </div>

      <div className="pointer-events-none relative z-10 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <h3 className="text-lg font-medium text-foreground">{stat.title}</h3>
        {(stat.change || stat.period) && (
          <div className="flex items-center gap-2.5 text-base">
            {stat.change && (
              <span className={cn("inline-flex items-center gap-1.5 font-medium tabular-nums", tone.text)}>
                <span className="grid size-6 place-items-center rounded-md bg-[color-mix(in_oklab,var(--tone)_14%,transparent)]">
                  <Arrow className="size-3.5" animated={false} />
                </span>
                {stat.change}
              </span>
            )}
            {stat.period && <span className="text-muted-foreground">{stat.period}</span>}
          </div>
        )}
      </div>

      <div className="pointer-events-none relative z-10 mt-10">
        <StatFigure
          stat={{ ...stat, grouping: stat.grouping ?? false }}
          effect={effect}
          className="block whitespace-nowrap text-7xl font-light leading-none tracking-[-0.04em] text-foreground sm:text-8xl"
        />
        {stat.note && (
          <p className="mt-3 text-base text-muted-foreground">
            <span className={cn("font-medium", tone.text)}>{stat.note.split(" ")[0]}</span>{" "}
            {stat.note.split(" ").slice(1).join(" ")}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Metric cards with a tall figure and a curve in the corner. Point at the curve, or
 * focus it and use the arrow keys, and a dashed rule and a tooltip follow the pointer
 * from point to point. Side by side from `md`, stacked on a phone.
 */
export function CounterScrubCards({ stats, effect = "roll", className, ...props }: CounterScrubCardsProps) {
  const rootRef = useRef<HTMLElement>(null);
  useBlurReveal(rootRef);

  return (
    <section ref={rootRef} data-reveal-root="" className={className} {...props}>
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {stats.map((stat, i) => (
          <ScrubCard key={`${stat.title}-${i}`} stat={stat} effect={effect} />
        ))}
      </div>
    </section>
  );
}

export default CounterScrubCards;
