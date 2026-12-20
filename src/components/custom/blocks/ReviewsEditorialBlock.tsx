"use client";

import { cn } from "@/lib/utils";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import { SETTLE_CLASS } from "@/components/custom/ui/overlay";
import { Face, REVIEW_TRAY, ReviewsKeyframes, StepButton, quoteChunks, useCycle } from "@/components/custom/ui/review-parts";

export interface ReviewsEditorialProps {
  reviews?: ReviewItem[];
  /** Small label under the portrait. Default "Partner feedback". */
  label?: string;
  className?: string;
}

/**
 * An editorial quote: a portrait that slides in beside a large quote whose
 * lines arrive out of order, with a preview of the next story. Taken from
 * the Animora template.
 */
export function ReviewsEditorial({ reviews = DEFAULT_REVIEWS, label = "Partner feedback", className }: ReviewsEditorialProps) {
  const { index, set, next, prev } = useCycle(reviews.length);
  const current = reviews[index];
  const upcoming = reviews[(index + 1) % reviews.length];
  if (!current) return null;

  return (
    <section className={cn(REVIEW_TRAY, "grid w-full gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10", className)}>
      <ReviewsKeyframes />
      <div className="flex items-end justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between">
        <div className="flex flex-col gap-3">
          <div className="relative size-28 overflow-hidden rounded-[1.25rem] bg-muted sm:size-36 lg:size-40">
            {current.avatar ? (
              <img
                key={current.id}
                data-rv=""
                src={current.avatar}
                alt={current.name}
                style={{ animation: "rv-slide 650ms cubic-bezier(0.22,1,0.36,1) both" }}
                className="absolute inset-0 size-full object-cover object-top"
              />
            ) : (
              <Face name={current.name} className="size-full rounded-none text-2xl" />
            )}
          </div>
          <span className="text-xs font-medium text-muted-foreground">{label}</span>
        </div>
        <div className="flex flex-col items-end gap-4 lg:items-start">
          <div className="flex items-center gap-2">
            <StepButton dir="prev" label="Previous review" onClick={prev} />
            <StepButton dir="next" label="Next review" onClick={next} filled />
          </div>
          <div role="tablist" aria-label="Choose a review" className="flex gap-1.5">
            {reviews.map((r, i) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${r.name}`}
                onClick={() => set(i)}
                className={cn("h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-500", SETTLE_CLASS, i === index ? "w-6 bg-foreground" : "w-1.5 bg-foreground/20 hover:bg-foreground/40")}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-8 lg:col-span-9">
        <div key={current.id} className="flex items-start gap-4 sm:gap-8">
          <span aria-hidden className="select-none font-serif text-6xl leading-[0.8] text-foreground sm:text-7xl">&ldquo;</span>
          <div className="min-w-0 flex-1">
            <blockquote className="text-balance text-2xl font-medium leading-[1.15] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.6rem]">
              {quoteChunks(current.content, 5).map((line, i) => (
                <span
                  key={i}
                  data-rv=""
                  style={{ animation: `rv-rise 700ms cubic-bezier(0.22,1,0.36,1) ${i * 0.22}s both` }}
                  className="inline"
                >
                  {line}{" "}
                </span>
              ))}
            </blockquote>
            <p className="mt-6 text-sm text-muted-foreground sm:text-base">
              {current.name}
              {current.role ? `, ${current.role}` : ""}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label={`Next review: ${upcoming.name}`}
          className="group flex items-end gap-3 self-end text-right focus-visible:outline-none"
        >
          <span className="pb-1">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
              Next story
              <ArrowRightIcon animated={false} className="size-3 transition-transform duration-500 group-hover:translate-x-0.5" />
            </span>
            <span className="mt-0.5 block text-sm font-medium text-foreground">{upcoming.name}</span>
          </span>
          <span className={cn("relative block h-20 w-28 overflow-hidden rounded-2xl bg-muted transition-transform duration-500 group-hover:-translate-y-0.5 sm:h-24 sm:w-36", SETTLE_CLASS)}>
            {upcoming.avatar ? <img src={upcoming.avatar} alt="" className="size-full object-cover object-top" /> : <Face name={upcoming.name} className="size-full rounded-none text-xl" />}
          </span>
        </button>
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
