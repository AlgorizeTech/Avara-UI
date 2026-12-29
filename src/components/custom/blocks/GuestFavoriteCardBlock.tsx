"use client";

import React, { useId } from "react";
import { Star } from "lucide-react";
import { AnimatedNumber } from "@/components/custom/blocks/AnimatedNumberBlock";
import { cn } from "@/lib/utils";

export interface GuestFavoriteCardProps {
  /** Badge title framed by the laurel wreaths. Default "Guest\nfavorite". */
  badgeTitle?: string;
  /** Supporting tagline beside the badge. */
  subtitle?: string;
  /** Average rating value. Default 4.97. */
  rating?: number;
  /** Total number of reviews. Default 31. */
  reviewCount?: number;
  /** Label under the review count. Default "Reviews". */
  reviewLabel?: string;
  /** Show or hide the laurel wreaths. Default true. */
  showLaurel?: boolean;
  className?: string;
}

function LaurelBranch({ side }: { side: "left" | "right" }) {
  const uid = useId();
  const gradId = `card-laurel-${side}-${uid}`;
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      aria-hidden="true"
      className={cn(
        "h-11 w-7 shrink-0 select-none text-foreground sm:h-12 sm:w-8",
        "drop-shadow-[0_3px_8px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)]",
        side === "right" && "-scale-x-100",
      )}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.68" />
          <stop offset="55%" stopColor="currentColor" stopOpacity="0.88" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.98" />
        </linearGradient>
      </defs>
      <path
        d="M44 86C31 82 20 67 19 46C18.5 31 23 18 30 9"
        stroke="currentColor"
        strokeOpacity="0.8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M44 86C48 86 50 83 49 80C48 77.5 45 78 44.5 80"
        stroke="currentColor"
        strokeOpacity="0.75"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M30 8C24 12 22 19 25 23C30 20 33 14 30 8Z" fill={`url(#${gradId})`} />
      <path d="M21 19C13 21 10 28 14 33C20 31 24 25 21 19Z" fill={`url(#${gradId})`} />
      <path d="M24 25C30 21 34 26 31 33C26 34 22 30 24 25Z" fill={`url(#${gradId})`} />
      <path d="M17 34C9 36 6 44 11 49C17 47 21 40 17 34Z" fill={`url(#${gradId})`} />
      <path d="M22 40C29 37 33 43 29 50C24 51 20 46 22 40Z" fill={`url(#${gradId})`} />
      <path d="M18 50C10 53 8 61 13 66C20 63 23 56 18 50Z" fill={`url(#${gradId})`} />
      <path d="M24 56C31 54 35 60 31 67C25 68 21 62 24 56Z" fill={`url(#${gradId})`} />
      <path d="M23 66C15 70 15 78 21 81C27 77 28 70 23 66Z" fill={`url(#${gradId})`} />
      <path d="M31 70C38 69 42 75 37 81C31 81 28 75 31 70Z" fill={`url(#${gradId})`} />
    </svg>
  );
}

/**
 * A compact horizontal trust banner card featuring a laurel-framed "Guest favorite"
 * badge, tagline, star rating, and review count.
 */
export function GuestFavoriteCard({
  badgeTitle = "Travelers' pick",
  subtitle = "Consistently ranked among the highest-rated stays by recent guests",
  rating = 4.97,
  reviewCount = 31,
  reviewLabel = "Reviews",
  showLaurel = true,
  className,
}: GuestFavoriteCardProps) {
  const filledStars = Math.round(Math.max(0, Math.min(5, rating)));

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-between gap-4 rounded-[1.25rem] bg-card px-5 py-4 text-card-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_28px_-14px_rgb(0_0_0/0.14)] ring-1 ring-border/70 sm:flex-row sm:gap-6 sm:px-6 sm:py-4",
        className,
      )}
    >
      {/* Left: Laurel-framed Guest favorite badge + tagline */}
      <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-5 sm:text-left">
        <div className="flex shrink-0 items-center gap-1.5">
          {showLaurel && <LaurelBranch side="left" />}
          <span className="max-w-[5.25rem] text-center text-[15px] font-semibold leading-[1.15] tracking-tight text-foreground">
            {badgeTitle}
          </span>
          {showLaurel && <LaurelBranch side="right" />}
        </div>

        <p className="max-w-[260px] text-[13px] font-medium leading-snug text-foreground/90 sm:text-sm">
          {subtitle}
        </p>
      </div>

      {/* Right: Rating + stars | vertical divider | review count */}
      <div className="flex shrink-0 items-center gap-5 sm:gap-6">
        <div className="flex flex-col items-center">
          <span className="text-lg font-semibold leading-none tabular-nums tracking-tight text-foreground sm:text-xl">
            <AnimatedNumber
              value={rating}
              format={(n) => n.toFixed(2)}
              duration={0.9}
            />
          </span>
          <div
            className="mt-1.5 flex items-center gap-0.5"
            aria-label={`Rated ${rating.toFixed(2)} out of 5`}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                className={cn(
                  "size-2.5",
                  i < filledStars
                    ? "fill-foreground text-foreground"
                    : "fill-muted text-muted",
                )}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <div className="h-9 w-px bg-border/80" aria-hidden="true" />

        <div className="flex flex-col items-center">
          <span className="text-lg font-semibold leading-none tabular-nums tracking-tight text-foreground sm:text-xl">
            <AnimatedNumber
              value={reviewCount}
              format={(n) => Math.round(n).toLocaleString("en-US")}
              duration={0.9}
            />
          </span>
          <span className="mt-1 text-[11px] font-medium text-muted-foreground">
            {reviewLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

export default GuestFavoriteCard;
