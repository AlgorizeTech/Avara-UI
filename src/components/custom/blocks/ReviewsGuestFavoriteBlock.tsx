"use client";

import React from "react";
import { AnimatedNumber } from "@/components/custom/blocks/AnimatedNumberBlock";
import { RatingBars } from "@/components/custom/blocks/StarRatingBlock";
import { REVIEW_TRAY } from "@/components/custom/ui/review-parts";
import { cn } from "@/lib/utils";

export type GuestFavoriteIconName =
  | "cleanliness"
  | "accuracy"
  | "check-in"
  | "communication"
  | "location"
  | "value";

export interface RatingDistributionItem {
  /** Star level from 5 down to 1. */
  level: number;
  /** Fill percentage (0–100). */
  percentage: number;
}

export interface RatingCategoryItem {
  /** Category label, e.g. "Cleanliness". */
  label: string;
  /** Numeric or formatted score, e.g. 4.6 or "5.0". */
  score: number | string;
  /** Built-in icon key or custom React node. */
  icon?: GuestFavoriteIconName | React.ReactNode;
}

export interface ReviewsGuestFavoriteProps {
  /** Overall rating score displayed inside the laurel wreath. Default 5.0. */
  rating?: number;
  /** Headline below the rating. Default "Guest favorite". */
  title?: string;
  /** Supporting description below the headline. */
  subtitle?: string;
  /** Rating distribution bars (levels 5 to 1). */
  distribution?: RatingDistributionItem[];
  /** Category breakdown items shown beside the overall rating bars. */
  categories?: RatingCategoryItem[];
  /** Whether to show the left and right laurel wreaths around the rating. Default true. */
  showLaurel?: boolean;
  className?: string;
}

const DEFAULT_DISTRIBUTION: RatingDistributionItem[] = [
  { level: 5, percentage: 100 },
  { level: 4, percentage: 0 },
  { level: 3, percentage: 0 },
  { level: 2, percentage: 0 },
  { level: 1, percentage: 0 },
];

const DEFAULT_CATEGORIES: RatingCategoryItem[] = [
  { label: "Cleanliness", score: "4.6", icon: "cleanliness" },
  { label: "Accuracy", score: "5.0", icon: "accuracy" },
  { label: "Check-in", score: "5.0", icon: "check-in" },
  { label: "Communication", score: "5.0", icon: "communication" },
  { label: "Location", score: "4.9", icon: "location" },
  { label: "Value", score: "5.0", icon: "value" },
];

function LaurelWreath({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      aria-hidden="true"
      className={cn(
        "h-16 w-11 shrink-0 select-none text-foreground sm:h-20 sm:w-14",
        "drop-shadow-[0_4px_10px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]",
        side === "right" && "-scale-x-100",
      )}
    >
      <defs>
        <linearGradient id={`laurel-leaf-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.68" />
          <stop offset="55%" stopColor="currentColor" stopOpacity="0.88" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.98" />
        </linearGradient>
      </defs>
      {/* Curved stem */}
      <path
        d="M44 86C31 82 20 67 19 46C18.5 31 23 18 30 9"
        stroke="currentColor"
        strokeOpacity="0.8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Curled bottom tail */}
      <path
        d="M44 86C48 86 50 83 49 80C48 77.5 45 78 44.5 80"
        stroke="currentColor"
        strokeOpacity="0.75"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Leaves along the branch */}
      <path
        d="M30 8C24 12 22 19 25 23C30 20 33 14 30 8Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M21 19C13 21 10 28 14 33C20 31 24 25 21 19Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M24 25C30 21 34 26 31 33C26 34 22 30 24 25Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M17 34C9 36 6 44 11 49C17 47 21 40 17 34Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M22 40C29 37 33 43 29 50C24 51 20 46 22 40Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M18 50C10 53 8 61 13 66C20 63 23 56 18 50Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M24 56C31 54 35 60 31 67C25 68 21 62 24 56Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M23 66C15 70 15 78 21 81C27 77 28 70 23 66Z"
        fill={`url(#laurel-leaf-${side})`}
      />
      <path
        d="M31 70C38 69 42 75 37 81C31 81 28 75 31 70Z"
        fill={`url(#laurel-leaf-${side})`}
      />
    </svg>
  );
}

function CategoryIcon({ icon }: { icon?: GuestFavoriteIconName | React.ReactNode }) {
  if (!icon) return null;
  if (typeof icon !== "string") return <>{icon}</>;

  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-6 w-6 text-foreground/85",
    "aria-hidden": true,
  };

  switch (icon) {
    case "cleanliness":
      return (
        <svg {...shared}>
          <path d="M9 4h5v3H9z" />
          <path d="M11.5 7v2" />
          <path d="M8.5 9h6l1.5 3.5V19a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 7 19v-6.5L8.5 9Z" />
          <path d="M14 5.5h2.5" />
          <circle cx="18.5" cy="4.5" r="0.6" fill="currentColor" stroke="none" />
          <circle cx="19.5" cy="7" r="0.6" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="8.5" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "accuracy":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8.75 12.25 2.25 2.25 4.5-4.75" />
        </svg>
      );
    case "check-in":
      return (
        <svg {...shared}>
          <circle cx="8.5" cy="8.5" r="4" />
          <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
          <path d="m11.5 11.5 7.5 7.5" />
          <path d="m16 16 2-2" />
          <path d="m18.5 18.5 2-2" />
        </svg>
      );
    case "communication":
      return (
        <svg {...shared}>
          <path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-5.5L7 19.5V16H7a2.5 2.5 0 0 1-2.5-2.5v-7Z" />
        </svg>
      );
    case "location":
      return (
        <svg {...shared}>
          <path d="M3.5 6.2 9 4l6 2.2L20.5 4v13.8L15 20l-6-2.2L3.5 20V6.2Z" />
          <path d="M9 4v13.8" />
          <path d="M15 6.2V20" />
        </svg>
      );
    case "value":
      return (
        <svg {...shared}>
          <path d="M12.5 3.5H6a2.5 2.5 0 0 0-2.5 2.5v6.5a2 2 0 0 0 .59 1.41l6.5 6.5a2 2 0 0 0 2.82 0l6.09-6.09a2 2 0 0 0 0-2.82l-6.5-6.5a2 2 0 0 0-1.41-.59Z" />
          <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}

function ScoreValue({ score }: { score: number | string }) {
  const numeric = typeof score === "number" ? score : Number.parseFloat(score);
  if (!Number.isNaN(numeric) && String(score).trim() !== "") {
    return <AnimatedNumber value={numeric} format={(n) => n.toFixed(1)} duration={0.9} />;
  }
  return <>{score}</>;
}

/**
 * A guest-favorite rating showcase with laurel-framed overall score,
 * 5-to-1 rating distribution bars, and a 6-category breakdown row.
 */
export function ReviewsGuestFavorite({
  rating = 5.0,
  title = "Guest favorite",
  subtitle = "This home is a guest favorite based on ratings, reviews, and reliability",
  distribution = DEFAULT_DISTRIBUTION,
  categories = DEFAULT_CATEGORIES,
  showLaurel = true,
  className,
}: ReviewsGuestFavoriteProps) {
  const barValues = distribution.map((d) => Math.max(0, Math.min(100, d.percentage)));

  return (
    <section
      className={cn(
        REVIEW_TRAY,
        "w-full px-5 py-8 text-foreground sm:px-8 sm:py-10 lg:px-10 lg:py-12",
        className,
      )}
    >
      {/* Centered laurel + score hero */}
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2 sm:gap-3.5">
          {showLaurel && <LaurelWreath side="left" />}
          <span className="text-[3.5rem] font-semibold leading-none tracking-[-0.04em] tabular-nums text-foreground sm:text-[4.5rem] lg:text-[5rem]">
            <AnimatedNumber value={rating} format={(n) => n.toFixed(1)} duration={1} />
          </span>
          {showLaurel && <LaurelWreath side="right" />}
        </div>

        <h2 className="mt-3 text-base font-semibold tracking-[-0.015em] text-foreground sm:text-xl">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1.5 max-w-[290px] text-xs leading-[1.4] text-muted-foreground sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom 7-column rating breakdown */}
      <div className="mx-auto mt-8 grid w-full max-w-5xl grid-cols-2 gap-y-6 sm:mt-10 sm:grid-cols-3 lg:mt-12 lg:grid-cols-7 lg:gap-y-0">
        {/* Overall rating bars from StarRatingBlock RatingSummary */}
        <div className="col-span-2 flex flex-col justify-between border-b border-border/80 pb-5 sm:col-span-3 sm:pb-6 lg:col-span-1 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5">
          <span className="mb-2.5 text-xs font-medium text-foreground">
            Overall rating
          </span>
          <RatingBars
            distribution={barValues}
            showPercentage={false}
            barClassName="bg-foreground"
            trackClassName="bg-muted"
            barHeightClassName="h-1"
            rowGapClassName="gap-2"
            className="gap-1"
          />
        </div>

        {/* Category breakdown columns */}
        {categories.map((cat, idx) => {
          const isLast = idx === categories.length - 1;
          const mobileLeftCol = idx % 2 === 0;
          const tabletNotEndCol = idx % 3 !== 2;
          return (
            <div
              key={cat.label}
              className={cn(
                "flex min-h-[84px] flex-col justify-between sm:min-h-[96px] lg:min-h-[100px]",
                mobileLeftCol ? "border-r border-border/80 pr-4" : "pl-4",
                tabletNotEndCol ? "sm:border-r sm:border-border/80 sm:px-5 sm:first:pl-0" : "sm:border-r-0 sm:pl-5 sm:pr-0",
                idx % 3 === 0 && "sm:pl-0",
                "lg:px-5",
                isLast ? "lg:border-r-0 lg:pr-0" : "lg:border-r lg:border-border/80",
              )}
            >
              <div>
                <div className="text-xs font-medium text-foreground">
                  {cat.label}
                </div>
                <div className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                  <ScoreValue score={cat.score} />
                </div>
              </div>
              <div className="mt-auto pt-4">
                <CategoryIcon icon={cat.icon} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ReviewsGuestFavorite;
