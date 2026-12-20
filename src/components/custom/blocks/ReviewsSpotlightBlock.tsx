"use client";

import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon, TrendingUpIcon } from "@/components/custom/ui/animated-icons";
import { FOCUS, SETTLE_CLASS, WELL, WELL_HOVER } from "@/components/custom/ui/overlay";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { Face, REVIEW_TRAY, Reveal, ReviewsIntro, Stars } from "@/components/custom/ui/review-parts";
import { useEffect, useId, useRef, useState } from "react";

export interface ReviewsSpotlightProps {
  title?: string;
  subtitle?: string;
  reviews?: ReviewItem[];
  /** Move to the next review on a timer. Pauses on hover and focus. Default true. */
  autoSlide?: boolean;
  /** Milliseconds each review stays up. Default 7000. */
  autoSlideInterval?: number;
  className?: string;
}

/**
 * One big quote at a time, with the result the customer got beside it and a
 * rail of faces underneath. The active face opens into a pill with a progress
 * fill. Quotes cross-fade with a blur, all stacked in one cell so the section
 * never changes height.
 */
export function ReviewsSpotlight({
  title = "Results our customers talk about",
  subtitle,
  reviews = DEFAULT_REVIEWS,
  autoSlide = true,
  autoSlideInterval = 7000,
  className,
}: ReviewsSpotlightProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const count = reviews.length;
  const playing = autoSlide && !paused && !reduced && count > 1;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % count), autoSlideInterval);
    return () => window.clearTimeout(t);
  }, [playing, active, count, autoSlideInterval]);

  if (!count) return null;

  const go = (next: number, focus = false) => {
    const i = (next + count) % count;
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  return (
    <section
      className={cn("flex w-full flex-col gap-8 sm:gap-10", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Reveal>
        <ReviewsIntro title={title} subtitle={subtitle} />
      </Reveal>

      <Reveal delay={80} className={cn(REVIEW_TRAY, "p-2")}>
        <div className="flex flex-col gap-2 lg:flex-row">
          <div className="grid flex-1 rounded-[1.25rem] px-5 py-6 sm:px-8 sm:py-9 lg:px-10 lg:py-11">
            {reviews.map((review, i) => {
              const on = i === active;
              return (
                <figure
                  key={review.id}
                  id={`${id}-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`${id}-tab-${i}`}
                  aria-hidden={!on}
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col justify-between gap-8 transition-[opacity,filter,transform] duration-[600ms] motion-reduce:transition-none",
                    SETTLE_CLASS,
                    on ? "translate-y-0 opacity-100 blur-0" : "pointer-events-none translate-y-2 opacity-0 blur-[8px]",
                  )}
                >
                  <blockquote>
                    <Stars rating={review.rating} className="mb-4" />
                    <p className="text-balance text-xl font-medium leading-snug tracking-[-0.015em] text-foreground sm:text-2xl lg:text-[1.9rem] lg:leading-[1.25]">
                      {review.content}
                    </p>
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <Face name={review.name} src={review.avatar} className="size-11" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">{review.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{review.role}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="grid lg:w-64 lg:shrink-0">
            {reviews.map((review, i) => (
              <div
                key={review.id}
                aria-hidden={i !== active}
                className={cn(
                  "col-start-1 row-start-1 flex min-h-32 flex-col justify-between gap-6 rounded-[1.25rem] px-5 py-5 transition-[opacity,filter] duration-[600ms] motion-reduce:transition-none",
                  SETTLE_CLASS,
                  WELL,
                  i === active ? "opacity-100 blur-0" : "pointer-events-none opacity-0 blur-[6px]",
                )}
              >
                {review.metric ? (
                  <>
                    <span className="flex size-8 items-center justify-center rounded-full bg-card text-emerald-600 shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:text-emerald-400">
                      <TrendingUpIcon animated={false} className="size-4" />
                    </span>
                    <span>
                      <span className="block text-4xl font-semibold tabular-nums tracking-[-0.03em] text-foreground">{review.metric.value}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{review.metric.label}</span>
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-xs text-muted-foreground">Rated</span>
                    <span className="text-4xl font-semibold tabular-nums tracking-[-0.03em] text-foreground">{review.rating.toFixed(1)}</span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={160} className="flex items-center justify-center gap-2">
        <button
          type="button"
          aria-label="Previous review"
          onClick={() => go(active - 1)}
          className={cn("hidden size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 hover:text-foreground sm:flex", SETTLE_CLASS, WELL, WELL_HOVER, FOCUS)}
        >
          <ArrowLeftIcon className="size-4" />
        </button>

        <div
          role="tablist"
          aria-label="Reviews"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(active + 1, true);
            else if (e.key === "ArrowLeft") go(active - 1, true);
            else return;
            e.preventDefault();
          }}
          className={cn("flex max-w-full items-center gap-1 rounded-full p-1", WELL)}
        >
          {reviews.map((review, i) => {
            const on = i === active;
            return (
              <button
                key={review.id}
                ref={(node) => {
                  tabRefs.current[i] = node;
                }}
                id={`${id}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${id}-panel-${i}`}
                aria-label={review.name}
                tabIndex={on ? 0 : -1}
                onClick={() => go(i)}
                className={cn(
                  "relative flex h-10 shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-full p-1 transition-[background-color,padding] duration-700",
                  SETTLE_CLASS,
                  FOCUS,
                  on ? "bg-card pr-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]" : "hover:bg-foreground/[0.05]",
                )}
              >
                <Face
                  name={review.name}
                  src={review.avatar}
                  className={cn("size-8 transition-opacity duration-500", on ? "opacity-100" : "opacity-60")}
                />
                <span
                  className={cn(
                    "hidden overflow-hidden whitespace-nowrap text-sm font-medium text-foreground transition-[max-width,opacity] duration-700 sm:block",
                    SETTLE_CLASS,
                    on ? "max-w-32 opacity-100" : "max-w-0 opacity-0",
                  )}
                >
                  {review.name.split(" ")[0]}
                </span>
                {on && autoSlide && !reduced && count > 1 && (
                  <span
                    aria-hidden
                    key={`${active}-${paused}`}
                    className="absolute inset-x-3 bottom-0 h-0.5 origin-left rounded-full bg-foreground/25"
                    style={{
                      transform: paused ? "scaleX(0)" : undefined,
                      animation: paused ? undefined : `reviews-spotlight-fill ${autoSlideInterval}ms linear forwards`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Next review"
          onClick={() => go(active + 1)}
          className={cn("hidden size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 hover:text-foreground sm:flex", SETTLE_CLASS, WELL, WELL_HOVER, FOCUS)}
        >
          <ArrowRightIcon className="size-4" />
        </button>
      </Reveal>

      <style>{`@keyframes reviews-spotlight-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
