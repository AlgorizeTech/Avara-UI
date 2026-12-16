"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import {
  StatFigure,
  formatStat,
  type CounterEffect,
  type CounterStat,
} from "@/components/custom/ui/counter-section-parts";

export type { CounterEffect, CounterStat };

export interface CounterFeatureTilesProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** One tile per stat. `label` is the caption under the figure, `icon` sits top left. The first tile is the featured one. */
  stats: CounterStat[];
  effect?: CounterEffect;
}

/** The featured tile is solid primary with a faint grid that fades toward its corner. */
const FEATURE = cn(
  "bg-primary text-primary-foreground",
  "after:pointer-events-none after:absolute after:inset-0 after:content-['']",
  "after:bg-[linear-gradient(to_right,rgb(255_255_255/0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.1)_1px,transparent_1px)] after:bg-[size:2.25rem_2.25rem]",
  "after:[mask-image:radial-gradient(ellipse_at_70%_35%,black,transparent_75%)]",
);

/** The other tiles are frosted: a primary tint from the left edge fades into the card colour. */
const FROSTED = [
  "bg-[linear-gradient(to_right,color-mix(in_oklab,var(--primary)_22%,var(--card)),var(--card)_70%)]",
  "bg-[linear-gradient(to_right,color-mix(in_oklab,var(--primary)_10%,var(--card)),var(--card)_60%)]",
];

/** Tile one is the wide feature, so it gets the big figure; the rest share a smaller one. */
const FIT = [162, 122];

/**
 * Stat tiles in a row, stacked on a phone. The first tile is solid primary with a
 * huge figure; the others are frosted and smaller.
 */
export function CounterFeatureTiles({
  stats,
  effect = "blur",
  className,
  ...props
}: CounterFeatureTilesProps) {
  const rootRef = useRef<HTMLElement>(null);
  useBlurReveal(rootRef);

  return (
    <section ref={rootRef} data-reveal-root="" className={className} {...props}>
      <div
        className={cn(
          "grid gap-2 md:gap-2.5",
          stats.length === 3 ? "md:grid-cols-[2fr_1fr_1fr]" : "md:grid-flow-col md:auto-cols-fr",
        )}
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const feature = i === 0;
          const chars = Math.max(formatStat(stat, stat.value).length, 2);
          return (
            <div
              key={`${stat.label}-${i}`}
              style={{ "--fs": `calc(${FIT[feature ? 0 : 1]}cqw / ${chars})` } as React.CSSProperties}
              className={cn(
                "@container relative isolate flex min-h-60 flex-col overflow-hidden rounded-[1.75rem] p-6 md:min-h-[26rem] md:p-8",
                feature
                  ? cn("min-h-80", FEATURE)
                  : cn("text-[color-mix(in_oklab,var(--primary)_55%,black)]", FROSTED[Math.min(i - 1, 1)]),
              )}
            >
              <div data-reveal="" data-icon-host="" className="relative z-10 flex flex-1 flex-col">
                {Icon && <Icon className="size-9 shrink-0 stroke-[1.5]" />}
                <div className="mt-auto flex flex-col gap-2.5 pt-10">
                  <StatFigure
                    stat={stat}
                    effect={effect}
                    className="block whitespace-nowrap text-7xl font-normal leading-[0.9] tracking-[-0.04em] md:text-[length:var(--fs)]"
                  />
                  <p className={cn("text-base leading-snug md:text-lg", feature && "md:ml-auto md:w-[42%]")}>
                    {stat.label}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CounterFeatureTiles;
