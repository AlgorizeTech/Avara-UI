"use client";

import { cn } from "@/lib/utils";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { SETTLE_CLASS } from "@/components/custom/ui/overlay";
import { REVIEW_TRAY, ReviewsKeyframes, StepButton, quoteChunks, useCycle } from "@/components/custom/ui/review-parts";
import { StarIcon } from "@/components/custom/ui/animated-icons";
import { useId } from "react";

export interface ReviewsChamferProps {
  reviews?: ReviewItem[];
  className?: string;
}

/**
 * A portrait cut with a chamfered corner, a large quote, dots and two
 * headline numbers worked out from the reviews. Taken from the Marvella
 * template.
 */
export function ReviewsChamfer({ reviews = DEFAULT_REVIEWS, className }: ReviewsChamferProps) {
  const { index, set, next } = useCycle(reviews.length);
  const clipId = `chamfer-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const current = reviews[index];
  if (!current) return null;
  const lines = quoteChunks(current.content, 4);
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section className={cn(REVIEW_TRAY, "relative w-full overflow-hidden p-5 sm:p-8 lg:p-10", className)}>
      <ReviewsKeyframes />
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M0.08,0 L0.92,0 Q1,0 1,0.08 L1,0.56 Q1,0.66 0.94,0.73 L0.74,0.94 Q0.68,1 0.58,1 L0.04,1 Q0,1 0,0.95 L0,0.08 Q0,0 0.08,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-0">
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:pr-6">
          <span className="flex size-8 items-center justify-center self-end rounded-full bg-primary text-primary-foreground lg:mr-2">
            <StarIcon animated={false} className="size-4" />
          </span>
          <div className="relative w-full max-w-[17rem]">
            <div key={current.id} data-rv="" style={{ clipPath: `url(#${clipId})`, animation: "rv-fade 400ms cubic-bezier(0.22,1,0.36,1) both" }} className="relative aspect-[1/1.05] w-full overflow-hidden bg-muted">
              {current.avatar && <img src={current.avatar} alt={current.name} className="size-full object-cover object-[50%_20%]" />}
              <span className="absolute right-4 top-3.5 rounded-md bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-primary-foreground">{current.name}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <StepButton dir="next" label="Next review" onClick={next} />
            <div role="tablist" aria-label="Choose a review" className="flex items-center gap-1.5">
              {reviews.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${r.name}`}
                  onClick={() => set(i)}
                  className={cn("size-1.5 cursor-pointer rounded-full transition-colors duration-500", SETTLE_CLASS, i === index ? "bg-foreground" : "bg-foreground/20 hover:bg-foreground/40")}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-5 lg:px-4">
          <blockquote key={current.id} className="text-balance text-2xl font-normal leading-[1.18] tracking-[-0.03em] text-foreground sm:text-[1.7rem]">
            {lines.map((line, i) => (
              <span key={i} data-rv="" style={{ animation: `rv-rise 700ms cubic-bezier(0.22,1,0.36,1) ${i * 0.22}s both` }} className="inline">
                {line}{" "}
              </span>
            ))}
          </blockquote>
          <div className="mt-6 flex items-end justify-between gap-4">
            <span key={current.id} data-rv="" style={{ animation: `rv-line 900ms cubic-bezier(0.22,1,0.36,1) ${lines.length * 0.22 + 0.1}s both` }} className="text-sm text-muted-foreground">
              {current.role ?? "Verified customer"}
            </span>
            <span aria-hidden className="select-none font-serif text-4xl font-black leading-none text-foreground">&rdquo;</span>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-3 lg:pl-6">
          <dl className="flex gap-8 lg:flex-col lg:gap-5 lg:pl-2">
            <div>
              <dd className="text-3xl font-normal leading-none tracking-[-0.03em] tabular-nums text-foreground">{average.toFixed(1)}</dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">average rating</dt>
            </div>
            <div className="hidden h-px w-full bg-foreground/10 lg:block" />
            <div className="lg:pl-8">
              <dd className="text-3xl font-normal leading-none tracking-[-0.03em] tabular-nums text-foreground">{reviews.length}</dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">customer reviews</dt>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
