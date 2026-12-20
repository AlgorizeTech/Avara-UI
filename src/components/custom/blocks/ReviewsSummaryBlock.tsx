"use client";

import { cn } from "@/lib/utils";
import { CheckIcon, ShieldCheckIcon, ThumbsUpIcon } from "@/components/custom/ui/animated-icons";
import { FOCUS, SETTLE_CLASS, WELL, WELL_HOVER } from "@/components/custom/ui/overlay";
import { PillTabs } from "@/components/custom/ui/pill-tabs";
import { type ReviewItem, DEFAULT_REVIEWS } from "@/components/custom/ui/review-item";
import { Face, REVIEW_TRAY, Reveal, Stars } from "@/components/custom/ui/review-parts";
import { useEffect, useMemo, useState } from "react";

export interface ReviewsSummaryProps {
  /** The heading above the score. Default "Customer reviews". */
  title?: string;
  reviews?: ReviewItem[];
  /** Height of the scrolling review list. Default "28rem". */
  listHeight?: string;
  className?: string;
}

type Sort = "newest" | "helpful" | "highest";

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "helpful", label: "Most helpful" },
  { value: "highest", label: "Highest" },
];

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/**
 * The review block of a product page: the average, a bar per star level that
 * filters the list, a sort control and review rows with a helpful vote.
 */
export function ReviewsSummary({
  title = "Customer reviews",
  reviews = DEFAULT_REVIEWS,
  listHeight = "28rem",
  className,
}: ReviewsSummaryProps) {
  const [star, setStar] = useState<number | null>(null);
  const [sort, setSort] = useState<Sort>("newest");
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  const [barsReady, setBarsReady] = useState(false);

  // The bars grow from zero once, after the first paint.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setBarsReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  const levels = useMemo(
    () => [5, 4, 3, 2, 1].map((level) => ({ level, count: reviews.filter((r) => Math.round(r.rating) === level).length })),
    [reviews],
  );

  const list = useMemo(() => {
    const filtered = star ? reviews.filter((r) => Math.round(r.rating) === star) : reviews;
    return [...filtered].sort((a, b) => {
      if (sort === "helpful") return (b.helpful ?? 0) - (a.helpful ?? 0);
      if (sort === "highest") return b.rating - a.rating;
      return (b.date ?? "").localeCompare(a.date ?? "");
    });
  }, [reviews, star, sort]);

  const recommend = reviews.length ? Math.round((reviews.filter((r) => r.rating >= 4).length / reviews.length) * 100) : 0;
  const verifiedCount = reviews.filter((r) => r.verified).length;

  return (
    <section className={cn(REVIEW_TRAY, "grid w-full gap-6 p-3 sm:p-4 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8", className)}>
      <div className={cn("flex flex-col gap-5 rounded-[1.25rem] p-5 sm:p-6", WELL)}>
        <h2 className="text-base font-semibold tracking-[-0.01em] text-foreground">{title}</h2>
        <div className="flex items-end gap-3">
          <span className="text-5xl font-semibold tabular-nums leading-none tracking-[-0.04em] text-foreground">{average.toFixed(1)}</span>
          <span className="flex flex-col gap-1 pb-0.5">
            <Stars rating={average} />
            <span className="text-xs text-muted-foreground">{reviews.length} reviews</span>
          </span>
        </div>

        <div role="group" aria-label="Filter by rating" className="flex flex-col gap-0.5">
          {levels.map(({ level, count }, i) => {
            const on = star === level;
            const share = reviews.length ? (count / reviews.length) * 100 : 0;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={on}
                disabled={count === 0}
                onClick={() => {
                  setStar(on ? null : level);
                }}
                className={cn(
                  "group flex h-9 cursor-pointer items-center gap-3 rounded-full px-2 text-xs transition-colors duration-500 disabled:cursor-default disabled:opacity-50",
                  SETTLE_CLASS,
                  FOCUS,
                  on ? "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]" : "enabled:hover:bg-foreground/[0.05]",
                )}
              >
                <span className="w-4 shrink-0 text-left font-medium tabular-nums text-foreground">{level}</span>
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/[0.08]">
                  <span
                    className={cn("absolute inset-y-0 left-0 rounded-full bg-amber-500 transition-[width] duration-700 motion-reduce:transition-none", SETTLE_CLASS)}
                    style={{ width: barsReady ? `${share}%` : 0, transitionDelay: `${120 + i * 50}ms` }}
                  />
                </span>
                <span className="w-5 shrink-0 text-right tabular-nums text-muted-foreground">{count}</span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground">{star ? `Showing ${star}-star reviews. Tap the bar again to clear.` : "Tap a bar to filter the list."}</p>

        <dl className="mt-auto grid grid-cols-2 gap-4 pt-5 lg:pt-8">
          <div className="flex flex-col gap-1">
            <dd className="text-2xl font-semibold tabular-nums leading-none tracking-[-0.03em] text-foreground">{recommend}%</dd>
            <dt className="text-xs text-muted-foreground">would recommend</dt>
          </div>
          <div className="flex flex-col gap-1">
            <dd className="text-2xl font-semibold tabular-nums leading-none tracking-[-0.03em] text-foreground">{verifiedCount}</dd>
            <dt className="text-xs text-muted-foreground">verified buyers</dt>
          </div>
        </dl>
      </div>

      <div className="flex min-w-0 flex-col gap-3 pb-2 sm:pr-2">
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between sm:pt-2">
          <span className="shrink-0 whitespace-nowrap text-sm text-muted-foreground" aria-live="polite">
            {list.length} {list.length === 1 ? "review" : "reviews"}
          </span>
          <PillTabs tabs={SORTS} value={sort} onValueChange={(v) => setSort(v as Sort)} className="w-full sm:w-auto" />
        </div>

        {list.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">No reviews with that rating yet.</p>
        ) : (
          <div
            key={`${star}-${sort}`}
            style={{ maxHeight: listHeight }}
            tabIndex={0}
            role="region"
            aria-label="Reviews"
            className={cn(
              "-mr-1 flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain pr-2 outline-none",
              "[@supports(-moz-appearance:none)]:[scrollbar-width:thin] [@supports(-moz-appearance:none)]:[scrollbar-color:color-mix(in_oklab,var(--foreground)_24%,transparent)_transparent]",
              "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-foreground/20 hover:[&::-webkit-scrollbar-thumb]:bg-foreground/35",
              "focus-visible:ring-2 focus-visible:ring-ring/50 rounded-[1.25rem]",
            )}
          >
            {list.map((review, i) => (
              <Reveal key={review.id} delay={i * 40}>
                <article className="flex gap-3 rounded-[1.25rem] p-3 transition-colors duration-500 hover:bg-muted/50 sm:gap-4 sm:p-4">
                  <Face name={review.name} src={review.avatar} className="size-10 sm:size-11" />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <header className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="text-sm font-medium text-foreground">{review.name}</span>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          <ShieldCheckIcon animated={false} className="size-3" />
                          Verified
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground">{formatDate(review.date)}</span>
                    </header>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Stars rating={review.rating} />
                      {review.title && <h3 className="text-sm font-medium text-foreground">{review.title}</h3>}
                    </div>
                    <p className="text-pretty text-sm leading-relaxed text-foreground/80">{review.content}</p>
                    <div className="flex items-center gap-3 pt-0.5">
                      <button
                        type="button"
                        aria-pressed={!!voted[review.id]}
                        onClick={() => setVoted((v) => ({ ...v, [review.id]: !v[review.id] }))}
                        className={cn(
                          "group inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors duration-500 active:scale-[0.98]",
                          SETTLE_CLASS,
                          FOCUS,
                          WELL,
                          WELL_HOVER,
                          voted[review.id] ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {voted[review.id] ? <CheckIcon animateOnMount className="size-3.5" /> : <ThumbsUpIcon className="size-3.5" />}
                        Helpful
                        <span className="tabular-nums">{(review.helpful ?? 0) + (voted[review.id] ? 1 : 0)}</span>
                      </button>
                      <span className="truncate text-xs text-muted-foreground">{review.role}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
