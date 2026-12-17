"use client";

import { cn } from "@/lib/utils";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { SETTLE_CLASS } from "@/components/custom/ui/overlay";
import { Face, REVIEW_TRAY, ReviewsKeyframes, quoteChunks, useCycle } from "@/components/custom/ui/review-parts";

export interface ReviewsAtelierProps {
  reviews?: ReviewItem[];
  /** Line under the face stack. */
  proof?: string;
  className?: string;
}

/**
 * A small square portrait with a pill arrow, a large quote that arrives line
 * by line, and a quiet proof row. Taken from the Artora template.
 */
export function ReviewsAtelier({ reviews = DEFAULT_REVIEWS, proof = "They stayed for more than the visuals.", className }: ReviewsAtelierProps) {
  const { index, next, prev } = useCycle(reviews.length);
  const current = reviews[index];
  if (!current) return null;
  const lines = quoteChunks(current.content, 4);

  return (
    <section className={cn(REVIEW_TRAY, "grid w-full gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10", className)}>
      <ReviewsKeyframes />
      <div className="flex flex-col gap-3 lg:col-span-4">
        <div className="flex w-44 items-center justify-between sm:w-48">
          <button
            type="button"
            aria-label="Previous review"
            onClick={prev}
            className={cn("inline-flex h-7 w-11 cursor-pointer items-center justify-center rounded-full bg-foreground/[0.06] text-foreground transition-colors duration-500 hover:bg-foreground/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50", SETTLE_CLASS)}
          >
            <span aria-hidden className="text-sm leading-none">&larr;</span>
          </button>
          <span aria-hidden className="font-mono text-xs text-muted-foreground">+</span>
        </div>
        <div className="relative aspect-square w-44 overflow-hidden rounded-[1.25rem] bg-muted sm:w-48">
          {current.avatar ? (
            <img key={current.id} data-rv="" src={current.avatar} alt={current.name} style={{ animation: "rv-fade 300ms cubic-bezier(0.22,1,0.36,1) both" }} className="size-full object-cover" />
          ) : (
            <Face name={current.name} className="size-full rounded-none text-4xl" />
          )}
        </div>
        <div className="flex w-44 items-center justify-between text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground sm:w-48">
          <span>{current.verified ? "Verified customer" : "Customer"}</span>
          <span>{current.date ? current.date.slice(0, 4) : ""}</span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-10 lg:col-span-8">
        <blockquote key={current.id} className="text-balance text-2xl font-medium leading-[1.2] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.4rem]">
          {lines.map((line, i) => (
            <span key={i} data-rv="" style={{ animation: `rv-rise 700ms cubic-bezier(0.22,1,0.36,1) ${i * 0.22}s both` }} className="inline">
              {i === 0 && <span aria-hidden className="mr-2 inline-block font-serif text-foreground/30">&ldquo;</span>}
              {line}{" "}
            </span>
          ))}
        </blockquote>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <span key={current.id} data-rv="" style={{ animation: `rv-line 900ms cubic-bezier(0.22,1,0.36,1) ${lines.length * 0.22 + 0.1}s both` }} className="text-base font-medium text-muted-foreground sm:text-lg">
            &mdash; {current.name}
          </span>
          <span className="flex flex-col gap-2">
            <span className="flex items-center gap-2">
              <span className="flex">
                {reviews.slice(0, 4).map((r, i) => (
                  <Face key={r.id} name={r.name} src={r.avatar} className={cn("size-7 ring-2 ring-card", i > 0 && "-ml-2")} />
                ))}
              </span>
              <span className="text-xs font-semibold text-foreground">+{reviews.length}</span>
            </span>
            <span className="max-w-[14rem] text-xs leading-snug text-muted-foreground">{proof}</span>
          </span>
          <button
            type="button"
            aria-label="Next review"
            onClick={next}
            className={cn("inline-flex h-7 w-11 cursor-pointer items-center justify-center rounded-full bg-foreground/[0.06] text-foreground transition-colors duration-500 hover:bg-foreground/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50", SETTLE_CLASS)}
          >
            <span aria-hidden className="text-sm leading-none">&rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
