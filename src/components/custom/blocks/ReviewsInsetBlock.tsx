"use client";

import { cn } from "@/lib/utils";
import { ShieldCheckIcon, TrendingUpIcon } from "@/components/custom/ui/animated-icons";
import { WELL } from "@/components/custom/ui/overlay";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { Face, REVIEW_SURFACE, Reveal, ReviewsIntro, Stars } from "@/components/custom/ui/review-parts";
import { useEffect, useRef, useState } from "react";

export interface ReviewsInsetProps {
  title?: string;
  subtitle?: string;
  reviews?: ReviewItem[];
  /** Scroll speed in pixels per second. Default 28. */
  speed?: number;
  className?: string;
}

/**
 * Inset review cards, one per customer, drifting upward like a marquee. Each
 * card shows the full review in a soft well. Hover or focus to pause. Built
 * from the Accordion's inset look.
 */
export function ReviewsInset({
  title = "Teams ship faster with us",
  subtitle = "Real results from the teams that switched, in their own words.",
  reviews = DEFAULT_REVIEWS,
  speed = 28,
  className,
}: ReviewsInsetProps) {
  const [dist, setDist] = useState(0);
  const copyRef = useRef<HTMLDivElement>(null);
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  // One loop is the height of one copy of the list, in pixels.
  useEffect(() => {
    const el = copyRef.current;
    if (!el) return;
    const measure = () => setDist(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [reviews.length]);

  const renderRow = (review: ReviewItem, clone: boolean) => (
    <div key={review.id} role="listitem" tabIndex={clone ? undefined : 0} className={cn(REVIEW_SURFACE, "shrink-0 p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50")}>
      <div className="flex items-center gap-3 px-2.5 py-2.5 sm:gap-4 sm:px-3">
        <Face name={review.name} src={review.avatar} className="size-10 sm:size-11" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground sm:text-[15px]">{review.name}</span>
          <span className="block truncate text-xs text-muted-foreground sm:text-[13px]">{review.role}</span>
        </span>
        <Stars rating={review.rating} className="hidden sm:inline-flex" />
      </div>
      <div className="px-1.5 pb-1.5">
        <div className={cn("flex flex-col gap-3.5 rounded-[1.25rem] px-3.5 py-3.5 sm:px-4 sm:py-4", WELL)}>
          <Stars rating={review.rating} className="sm:hidden" />
          <p className="text-pretty text-[15px] leading-relaxed text-foreground/85 sm:text-base">{review.content}</p>
          {(review.metric || review.verified) && (
            <div className="flex flex-wrap items-center gap-2">
              {review.metric && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                  <TrendingUpIcon animated={false} className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="tabular-nums">{review.metric.value}</span>
                  <span className="text-muted-foreground">{review.metric.label}</span>
                </span>
              )}
              {review.verified && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                  <ShieldCheckIcon animated={false} className="size-3.5" />
                  Verified customer
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section className={cn("grid w-full gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14", className)}>
      <style>{`@keyframes reviews-inset-drift{to{transform:translateY(calc(var(--inset-dist) * -1))}}`}</style>
      <div className="flex flex-col gap-5">
        <Reveal>
          <ReviewsIntro title={title} subtitle={subtitle} align="start" />
        </Reveal>
        <Reveal delay={80} className="flex items-center gap-3">
          <span className="text-3xl font-semibold tabular-nums tracking-tight text-foreground sm:text-4xl">{average.toFixed(1)}</span>
          <span className="flex flex-col gap-1">
            <Stars rating={average} />
            <span className="text-xs text-muted-foreground">from {reviews.length} verified customers</span>
          </span>
        </Reveal>
      </div>

      <div
        className={cn(
          "relative -mx-4 h-[30rem] overflow-hidden sm:h-[34rem] motion-reduce:overflow-y-auto",
          "[mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent),linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        <div
          className="flex flex-col will-change-transform hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:!animate-none"
          style={{
            ["--inset-dist" as string]: `${dist}px`,
            animationName: dist ? "reviews-inset-drift" : undefined,
            animationDuration: `${Math.max(dist / speed, 8)}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          }}
        >
          <div ref={copyRef} role="list" className="flex flex-col gap-2.5 px-4 pb-6 pt-1">
            {reviews.map((review) => renderRow(review, false))}
          </div>
          <div aria-hidden className="flex flex-col gap-2.5 px-4 pb-6 pt-1 motion-reduce:hidden">
            {reviews.map((review) => renderRow(review, true))}
          </div>
        </div>
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
