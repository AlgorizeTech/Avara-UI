"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, useHoverPill } from "@/lib/animate";
import {
  CounterHeader,
  StatFigure,
  type CounterEffect,
  type CounterStat,
} from "@/components/custom/ui/counter-section-parts";

export type { CounterEffect };

export type CounterGridStat = Pick<CounterStat, "value" | "prefix" | "suffix" | "decimals" | "label">;

export interface CounterDividerGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  stats: CounterGridStat[];
  /** A small pill above the heading. */
  badge?: string;
  heading?: string;
  description?: string;
  effect?: CounterEffect;
}

const COLUMNS = 3;

const HAIRLINE = "pointer-events-none absolute hidden md:block";

/**
 * A grid of figures divided by hairlines that fade out toward the edges. One column
 * on a phone, three from `md`, and a soft highlight slides to the figure under the pointer.
 */
export function CounterDividerGrid({
  stats,
  badge,
  heading,
  description,
  effect = "roll",
  className,
  ...props
}: CounterDividerGridProps) {
  const rootRef = useRef<HTMLElement>(null);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  useBlurReveal(rootRef);
  const rows = Math.ceil(stats.length / COLUMNS);

  return (
    <section
      ref={rootRef}
      data-reveal-root=""
      className={cn("flex flex-col gap-10 sm:gap-14", className)}
      {...props}
    >
      <CounterHeader eyebrow={badge} eyebrowTone="primary" heading={heading} description={description} />
      <div {...containerProps} className="relative grid md:grid-cols-3">
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.05] opacity-0"
        />
        {Array.from({ length: COLUMNS - 1 }, (_, k) => (
          <span
            key={`v${k}`}
            aria-hidden
            className={cn(HAIRLINE, "inset-y-0 w-px bg-gradient-to-b from-transparent via-foreground/15 to-transparent")}
            style={{ left: `${((k + 1) * 100) / COLUMNS}%` }}
          />
        ))}
        {Array.from({ length: rows - 1 }, (_, k) => (
          <span
            key={`h${k}`}
            aria-hidden
            className={cn(HAIRLINE, "inset-x-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent")}
            style={{ top: `${((k + 1) * 100) / rows}%` }}
          />
        ))}
        {stats.map((stat, i) => (
          <div
            key={`${stat.label}-${i}`}
            data-pill=""
            data-reveal=""
            className={cn(
              "relative z-10 flex flex-col items-center gap-2 rounded-[1.25rem] px-4 py-8 text-center md:py-12",
              // Phone: a fading rule under every figure but the last.
              i < stats.length - 1 &&
                "after:absolute after:inset-x-6 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-border after:to-transparent after:content-[''] md:after:hidden",
            )}
          >
            <div className="flex items-baseline justify-center gap-1 font-semibold leading-none tracking-tight text-foreground">
              {stat.prefix && <span className="text-xl text-primary sm:text-2xl">{stat.prefix}</span>}
              <StatFigure
                stat={{ value: stat.value, decimals: stat.decimals }}
                effect={effect}
                className="block whitespace-nowrap text-5xl sm:text-6xl"
              />
              {stat.suffix && <span className="text-xl text-primary sm:text-2xl">{stat.suffix}</span>}
            </div>
            <span data-swap="" className="text-base text-muted-foreground sm:text-lg">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CounterDividerGrid;
