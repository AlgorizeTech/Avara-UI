"use client";

import { cn } from "@/lib/utils";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { Face, ReviewsKeyframes } from "@/components/custom/ui/review-parts";

export interface ReviewsStaggerProps {
  title?: string;
  reviews?: ReviewItem[];
  /** Seconds for one full loop. Default 40. */
  duration?: number;
  className?: string;
}

function QuoteGlyph({ delay }: { delay: number }) {
  return (
    <svg viewBox="0 0 18 14" aria-hidden className="mt-0.5 h-3.5 w-[18px] shrink-0 text-foreground/25" fill="currentColor">
      <path data-rv="" style={{ animation: "rv-pulse 2.8s ease-in-out infinite" }} d="M1.2 13V7.6C1.2 4.4 2.7 2.2 5.7 1.1L6.6 2.5C4.7 3.3 3.9 4.7 3.8 6.8H6.6V13H1.2Z" />
      <path data-rv="" style={{ animation: `rv-pulse 2.8s ease-in-out ${delay}s infinite` }} d="M9.6 13V7.6C9.6 4.4 11.1 2.2 14.1 1.1L15 2.5C13.1 3.3 12.3 4.7 12.2 6.8H15V13H9.6Z" />
    </svg>
  );
}

/**
 * Soft cards in a slow right-to-left loop, every other one dropped lower so
 * the row reads as a stagger. Pauses on hover. Taken from the Mailora template.
 */
export function ReviewsStagger({ title = "Trusted by teams, founders and growing brands", reviews = DEFAULT_REVIEWS, duration = 40, className }: ReviewsStaggerProps) {
  const row = (clone: boolean) => (
    <div aria-hidden={clone || undefined} className={cn("flex shrink-0 items-start gap-5 pr-5 lg:gap-6 lg:pr-6", clone && "motion-reduce:hidden")}>
      {reviews.map((item, i) => (
        <article
          key={`${clone ? "b" : "a"}-${item.id}`}
          className={cn(
            "relative w-[16.5rem] shrink-0 rounded-[1.75rem] bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] px-6 pb-8 pt-7 sm:w-[18rem] lg:w-[19.5rem]",
            i % 2 === 1 && "mt-8 sm:mt-10",
          )}
        >
          <div className="flex items-start gap-2.5">
            <QuoteGlyph delay={0.25} />
            <div className="min-w-0 flex-1">
              <p className="text-pretty text-[13px] leading-[1.65] text-foreground/80">{item.content}</p>
              <div className="mt-7 flex items-center gap-3">
                <Face name={item.name} src={item.avatar} className="size-9 shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold tracking-tight text-foreground">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section className={cn("w-full", className)}>
      <ReviewsKeyframes />
      <h2 className="mx-auto max-w-2xl text-balance text-center text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-3xl lg:text-4xl">{title}</h2>
      <div
        className="group/stagger relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto sm:mt-12 py-6"
      >
        <div
          data-rv=""
          style={{ animation: `rv-marquee ${duration}s linear infinite` }}
          className="flex w-max items-start will-change-transform hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
        >
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
