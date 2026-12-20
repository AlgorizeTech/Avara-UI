"use client";

import { cn } from "@/lib/utils";
import { TrendingUpIcon } from "@/components/custom/ui/animated-icons";
import { SETTLE_CLASS, WELL } from "@/components/custom/ui/overlay";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { Face, REVIEW_SURFACE, Reveal, ReviewsIntro, Stars } from "@/components/custom/ui/review-parts";
import type { ReactNode } from "react";

export interface ReviewsBentoProps {
  title?: string;
  subtitle?: string;
  reviews?: ReviewItem[];
  /** The number shown on the rating tile when it is larger than `reviews.length`, e.g. 2400. */
  totalReviews?: number;
  className?: string;
}

const TILE = cn(
  REVIEW_SURFACE,
  "flex h-full flex-col justify-between gap-6 p-5 transition-transform duration-500 hover:-translate-y-px motion-reduce:transition-none sm:p-6",
  SETTLE_CLASS,
);

function Author({ review, inverted }: { review: ReviewItem; inverted?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Face name={review.name} src={review.avatar} className="size-9" />
      <span className="min-w-0">
        <span className={cn("block truncate text-sm font-medium", inverted ? "text-primary-foreground" : "text-foreground")}>{review.name}</span>
        <span className={cn("block truncate text-xs", inverted ? "text-primary-foreground/70" : "text-muted-foreground")}>{review.role}</span>
      </span>
    </div>
  );
}

function Tile({ delay, className, children }: { delay: number; className?: string; children: ReactNode }) {
  return (
    <Reveal delay={delay} className={className}>
      {children}
    </Reveal>
  );
}

/**
 * A bento wall that mixes tile types: one large featured quote, the average
 * rating, a result stat and short quotes. Which review fills which tile
 * follows the order of `reviews`.
 */
export function ReviewsBento({
  title = "Loved by the teams who ship with it",
  subtitle = "Real results from product, design and engineering teams.",
  reviews = DEFAULT_REVIEWS,
  totalReviews,
  className,
}: ReviewsBentoProps) {
  if (!reviews.length) return null;
  const [featured, ...rest] = reviews;
  const statReview = rest.find((r) => r.metric);
  const quotes = rest.filter((r) => r !== statReview).slice(0, 4);
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const total = Math.max(totalReviews ?? 0, reviews.length);
  const faces = reviews.slice(0, 5);

  return (
    <section className={cn("flex w-full flex-col gap-8 sm:gap-10", className)}>
      <Reveal>
        <ReviewsIntro title={title} subtitle={subtitle} />
      </Reveal>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        <Tile delay={60} className="sm:col-span-2 lg:row-span-2">
          <figure className={cn(TILE, "bg-primary text-primary-foreground")}>
            <blockquote>
              <Stars rating={featured.rating} className="mb-4 [&_svg]:text-primary-foreground" />
              <p className="text-balance text-xl font-medium leading-snug tracking-[-0.015em] sm:text-2xl lg:text-[1.65rem]">{featured.content}</p>
            </blockquote>
            <figcaption>
              <Author review={featured} inverted />
            </figcaption>
          </figure>
        </Tile>

        <Tile delay={120}>
          <div className={TILE}>
            <div className="flex -space-x-2">
              {faces.map((r) => (
                <Face key={r.id} name={r.name} src={r.avatar} className="size-8 ring-2 ring-card" />
              ))}
            </div>
            <div>
              <span className="block text-4xl font-semibold tabular-nums tracking-[-0.03em] text-foreground">{average.toFixed(1)}</span>
              <Stars rating={average} className="mt-1.5" />
              <span className="mt-2 block text-xs text-muted-foreground">from {total.toLocaleString("en-US")} reviews</span>
            </div>
          </div>
        </Tile>

        {statReview?.metric && (
          <Tile delay={180}>
            <div className={TILE}>
              <span className={cn("flex size-9 items-center justify-center rounded-full text-emerald-600 dark:text-emerald-400", WELL)}>
                <TrendingUpIcon animated={false} className="size-4" />
              </span>
              <div>
                <span className="block text-4xl font-semibold tabular-nums tracking-[-0.03em] text-foreground">{statReview.metric.value}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{statReview.metric.label}</span>
                <span className="mt-3 block truncate text-xs text-muted-foreground/80">{statReview.name}, {statReview.role.split(",").pop()?.trim()}</span>
              </div>
            </div>
          </Tile>
        )}

        {quotes.map((review, i) => (
          <Tile key={review.id} delay={240 + i * 60} className={cn(i === 0 && "sm:col-span-2", i === 3 && "sm:col-span-2")}>
            <figure className={TILE}>
              <blockquote className="text-pretty text-[15px] leading-relaxed text-foreground/85">{review.content}</blockquote>
              <figcaption>
                <Author review={review} />
              </figcaption>
            </figure>
          </Tile>
        ))}
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
