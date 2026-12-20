"use client";

import { cn } from "@/lib/utils";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { SETTLE_CLASS } from "@/components/custom/ui/overlay";
import { Face, REVIEW_TRAY, ReviewsKeyframes, StepButton, quoteChunks, useCycle } from "@/components/custom/ui/review-parts";
import { useState } from "react";

export interface ReviewsCounterProps {
  /** Text next to the avatar stack. */
  caption?: string;
  reviews?: ReviewItem[];
  className?: string;
}

/**
 * A big three-line quote with a 01/05 counter, a stack of grayscale faces
 * that name themselves on hover, and a tall portrait. Taken from the Orbique
 * template.
 */
export function ReviewsCounter({
  caption = "Trusted by product leaders building standout digital brands.",
  reviews = DEFAULT_REVIEWS,
  className,
}: ReviewsCounterProps) {
  const { index, next, prev } = useCycle(reviews.length);
  const [hover, setHover] = useState<number | null>(null);
  const current = reviews[index];
  if (!current) return null;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className={cn(REVIEW_TRAY, "w-full p-5 sm:p-8 lg:p-10", className)}>
      <ReviewsKeyframes />
      <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <span aria-hidden className="font-serif text-4xl leading-none text-foreground">&ldquo;</span>
            <span key={current.id} data-rv="" style={{ animation: "rv-rise 500ms cubic-bezier(0.22,1,0.36,1) both" }} className="text-sm text-muted-foreground">
              {current.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex">
              {reviews.slice(0, 5).map((r, i) => (
                <span
                  key={r.id}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className={cn("relative transition-transform duration-500", SETTLE_CLASS, i > 0 && "-ml-2", hover === i ? "z-20 -translate-y-0.5 scale-110" : "z-10")}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background transition-[opacity,transform] duration-300",
                      hover === i ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                    )}
                  >
                    {r.name}
                  </span>
                  <Face name={r.name} src={r.avatar} className="size-8 ring-2 ring-card grayscale" />
                </span>
              ))}
            </div>
            <p className="max-w-[16rem] text-xs leading-snug text-muted-foreground">{caption}</p>
          </div>

          <blockquote key={current.id} className="min-h-[7.5rem] text-balance text-xl font-medium leading-[1.3] tracking-[-0.02em] text-foreground sm:text-2xl lg:text-[1.7rem]">
            {quoteChunks(`\u201C${current.content}\u201D`, 3).map((line, i) => (
              <span key={i} data-rv="" style={{ animation: `rv-rise 700ms cubic-bezier(0.22,1,0.36,1) ${i * 0.22}s both` }} className="inline">
                {line}{" "}
              </span>
            ))}
          </blockquote>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium tabular-nums tracking-wide text-foreground">
              {pad(index + 1)}
              <span className="text-muted-foreground">/{pad(reviews.length)}</span>
            </span>
            <span className="flex items-center gap-2">
              <StepButton dir="prev" label="Previous review" onClick={prev} />
              <StepButton dir="next" label="Next review" onClick={next} filled />
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <div className="relative aspect-[0.95/1] w-full overflow-hidden rounded-[1.25rem] bg-muted lg:max-w-[18rem]">
            {current.avatar ? (
              <img key={current.id} data-rv="" src={current.avatar} alt={current.name} style={{ animation: "rv-fade 400ms cubic-bezier(0.22,1,0.36,1) both" }} className="size-full object-cover object-top" />
            ) : (
              <Face name={current.name} className="size-full rounded-none text-4xl" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
