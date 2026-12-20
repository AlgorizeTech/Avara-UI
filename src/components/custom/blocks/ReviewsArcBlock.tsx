"use client";

import { cn } from "@/lib/utils";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { SETTLE } from "@/components/custom/ui/overlay";
import { Face, ReviewsIntro, StepButton, useCycle } from "@/components/custom/ui/review-parts";
import { MessageSquareQuoteIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

export interface ReviewsArcProps {
  title?: string;
  subtitle?: string;
  reviews?: ReviewItem[];
  className?: string;
}

/**
 * Three cards on a gentle tilted arc. The middle one leads; arrows or a tap
 * on a neighbour slide the next one in. Taken from the Homio template.
 */
export function ReviewsArc({
  title = "Trusted by households everywhere",
  subtitle = "Honest words from people who rely on us every week.",
  reviews = DEFAULT_REVIEWS,
  className,
}: ReviewsArcProps) {
  const { index, set, next, prev } = useCycle(reviews.length, Math.min(1, reviews.length - 1));
  const [expanded, setExpanded] = useState<string | null>(null);
  const total = reviews.length;

  return (
    <section className={cn("w-full overflow-hidden", className)}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <ReviewsIntro title={title} subtitle={subtitle} align="start" />
        <div className="flex shrink-0 items-center gap-2.5">
          <StepButton dir="prev" label="Previous review" onClick={prev} className="w-14" />
          <StepButton dir="next" label="Next review" onClick={next} filled className="w-14" />
        </div>
      </div>

      <div className="relative mt-10 flex h-[19rem] items-center justify-center sm:h-[20rem] lg:mt-14">
        {reviews.map((item, i) => {
          let diff = (i - index + total) % total;
          if (diff > total / 2) diff -= total;
          const center = diff === 0;
          const visible = Math.abs(diff) <= 1;
          const open = expanded === item.id;
          const long = item.content.length > 120;
          return (
            <div
              key={item.id}
              role="group"
              aria-hidden={!visible}
              aria-label={`${item.name}'s review`}
              tabIndex={visible && !center ? 0 : -1}
              onClick={() => (visible && !center ? set(i) : undefined)}
              onKeyDown={(e) => {
                if (visible && !center && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  set(i);
                }
              }}
              style={{
                transform: `translateX(calc(${diff * 100}% + ${diff * 20}px)) translateY(${center ? -8 : visible ? 16 : 34}px) rotate(${diff === -1 ? -3.5 : diff === 1 ? 3.5 : diff * 6}deg) scale(${center ? 1.02 : visible ? 0.96 : 0.9})`,
                opacity: center ? 1 : visible ? 0.92 : 0,
                zIndex: center ? 10 : visible ? 5 : 0,
                transition: `transform 850ms ${SETTLE}, opacity 850ms ${SETTLE}`,
              }}
              className={cn(
                "absolute flex min-h-[15rem] w-[16rem] flex-col justify-between rounded-[1.75rem] bg-card p-5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:!transition-none sm:w-[18rem] sm:p-6 lg:w-[20rem]",
                visible && !center ? "cursor-pointer" : !visible && "pointer-events-none",
              )}
            >
              <div>
                <MessageSquareQuoteIcon animated={false} className={cn("size-6", center ? "text-primary" : "text-foreground/25")} />
                <p className={cn("mt-3 text-pretty text-[13px] leading-relaxed text-foreground/80 sm:text-sm", !open && "line-clamp-5")}>{item.content}</p>
                {center && long && (
                  <button type="button" onClick={() => setExpanded(open ? null : item.id)} className="mt-1 cursor-pointer text-xs font-medium text-primary sm:hidden">
                    {open ? "See less" : "See more"}
                  </button>
                )}
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Face name={item.name} src={item.avatar} className="size-9" />
                <span>
                  <span className="block text-[13px] font-semibold leading-tight text-foreground">{item.name}</span>
                  <span className="block text-xs text-muted-foreground">{item.role}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
