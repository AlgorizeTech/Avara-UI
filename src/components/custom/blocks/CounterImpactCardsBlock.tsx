"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import {
  CounterHeader,
  StatFigure,
  type CounterEffect,
  type CounterStat,
} from "@/components/custom/ui/counter-section-parts";

export type { CounterEffect };

export interface CounterImpactStat extends Pick<CounterStat, "value" | "prefix" | "suffix" | "decimals" | "label"> {
  /** A single line along the bottom of the card, in the theme colour. */
  note?: string;
  /** The picture beside the figure: an `<img>` or `<svg>`. It sits on the right (left on every other card), fades into the card at its edges and rises just past the top. */
  media?: React.ReactNode;
}

export interface CounterImpactCardsProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  stats: CounterImpactStat[];
  heading?: string;
  description?: string;
  effect?: CounterEffect;
}

/**
 * Picture cards: a big figure on one side, an illustration on the other, and a
 * warm tint rising from the bottom edge. Side by side on a desktop, stacked on a
 * phone, and the picture swaps sides from one card to the next.
 */
export function CounterImpactCards({
  stats,
  heading,
  description,
  effect = "blur",
  className,
  ...props
}: CounterImpactCardsProps) {
  const rootRef = useRef<HTMLElement>(null);
  useBlurReveal(rootRef);

  return (
    <section
      ref={rootRef}
      data-reveal-root=""
      className={cn("flex flex-col gap-8 sm:gap-12", className)}
      {...props}
    >
      <CounterHeader heading={heading} description={description} />
      <div className="grid gap-5 pt-6 md:grid-cols-3 md:gap-6">
        {stats.map((stat, i) => {
          const mirror = i % 2 === 1;
          return (
            <div
              key={`${stat.label}-${i}`}
              data-reveal=""
              className={cn(
                "group @container relative isolate aspect-[4/3] min-h-[11rem] rounded-[1.25rem] bg-card",
                "shadow-[0_0_0_1px_rgba(0,0,0,0.03),0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
                "transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] motion-reduce:transition-none",
              )}
            >
              {/* The warm wave along the bottom edge. */}
              <svg
                aria-hidden
                viewBox="0 0 300 120"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[52%] w-full overflow-hidden rounded-b-[1.25rem]"
              >
                <defs>
                  <linearGradient id={`impact-wave-${i}`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" style={{ stopColor: "color-mix(in oklab, var(--primary) 8%, var(--card))" }} />
                    <stop offset="1" style={{ stopColor: "color-mix(in oklab, var(--primary) 26%, var(--card))" }} />
                  </linearGradient>
                </defs>
                <path
                  d={mirror ? "M0 22 C60 44 120 40 170 24 C220 8 260 12 300 30 V120 H0Z" : "M0 30 C40 12 90 8 140 26 C200 48 250 40 300 16 V120 H0Z"}
                  fill={`url(#impact-wave-${i})`}
                />
              </svg>

              {stat.media && (
                <div
                  className={cn(
                    "pointer-events-none absolute bottom-[13%] z-0 h-[96%] w-[42%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:transform-none",
                    "[mask-image:radial-gradient(ellipse_52%_52%_at_50%_48%,black_50%,transparent_100%)]",
                    "[&_img]:size-full [&_img]:object-cover [&_img]:object-top [&_img]:mix-blend-multiply dark:[&_img]:mix-blend-normal [&_svg]:size-full",
                    mirror ? "left-3" : "right-3",
                  )}
                >
                  {stat.media}
                </div>
              )}

              {/* A small sticker on the side the picture is not. */}
              {!mirror && (
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="absolute -right-2 top-[46%] z-10 size-6 rotate-12 text-primary"
                >
                  <path
                    d="M10 2h4a2 2 0 0 1 2 2v4h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h4V4a2 2 0 0 1 2-2z"
                    fill="currentColor"
                    opacity="0.55"
                  />
                </svg>
              )}

              <div
                className={cn(
                  "relative z-10 flex h-[74%] w-[56%] flex-col justify-center gap-1 px-[8cqw]",
                  mirror && "ml-auto",
                )}
              >
                <StatFigure
                  stat={stat}
                  effect={effect}
                  className="block whitespace-nowrap text-[min(15.5cqw,3.5rem)] font-extrabold leading-none tracking-tight text-foreground"
                />
                <p className="text-[clamp(0.75rem,5cqw,1rem)] font-medium text-foreground/85">{stat.label}</p>
              </div>

              {stat.note && (
                <p className="absolute inset-x-3 bottom-[5%] z-10 text-center text-[clamp(0.625rem,3.6cqw,0.75rem)] font-medium text-[color-mix(in_oklab,var(--primary)_75%,black)]">
                  {stat.note}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CounterImpactCards;
