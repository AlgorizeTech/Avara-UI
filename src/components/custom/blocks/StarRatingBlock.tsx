"use client";

import React, { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CheckIcon, SendIcon } from "@/components/custom/ui/animated-icons";
import {
  blurIn,
  prefersReducedMotion,
  useBlurReveal,
  useInView,
  useSwapBlur,
} from "@/lib/animate";

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const STAR_PATH =
  "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";

const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** Fills a rating to a share of a star, clipping the filled glyph. */
function Star({
  size,
  fill,
  activeColor,
  inactiveColor,
}: {
  size: number;
  fill: number;
  activeColor: string;
  inactiveColor: string;
}) {
  const glyph = (
    <path d={STAR_PATH} fill="currentColor" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
  );
  return (
    <>
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        aria-hidden
        className={cn("absolute inset-0 transition-colors duration-500", SETTLE, inactiveColor)}
      >
        {glyph}
      </svg>
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        aria-hidden
        className={cn("absolute inset-0", activeColor)}
        style={{
          clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)`,
          transition: "clip-path 500ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {glyph}
      </svg>
    </>
  );
}

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

/* -------------------------------------------------------------------------- */
/* StarRating                                                                   */
/* -------------------------------------------------------------------------- */

export interface StarRatingProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  rating: number;
  maxStars?: number;
  size?: number;
  /** Tailwind text colour class for the filled part of a star. */
  activeColor?: string;
  /** Tailwind text colour class for the empty part of a star. */
  inactiveColor?: string;
  /** Prints the score beside the stars. */
  showText?: boolean;
  interactive?: boolean;
  /** 0.5 steps when interactive. */
  allowHalf?: boolean;
  /** Precision of an interactive pick (0.1, 0.5, 1). Overrides `allowHalf`. */
  step?: number;
  onRatingChange?: (rating: number) => void;
  onHoverChange?: (rating: number) => void;
}

/**
 * A row of stars filled to an exact decimal. The fill glides when the value
 * changes, and an interactive row is a keyboard-operable slider.
 */
export const StarRating = React.forwardRef<HTMLDivElement, StarRatingProps>(
  (
    {
      rating,
      maxStars = 5,
      size = 24,
      activeColor = "text-primary",
      inactiveColor = "text-foreground/15",
      showText = true,
      interactive = false,
      allowHalf = true,
      step,
      onRatingChange,
      onHoverChange,
      className,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [hover, setHover] = useState<number | null>(null);
    const stars = useRef<(HTMLDivElement | null)[]>([]);
    const shown = Math.max(0, Math.min(hover ?? rating, maxStars));
    const unit = step ?? (allowHalf ? 0.5 : 1);

    const valueAt = (e: React.PointerEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>, i: number) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const share = Math.max(0, Math.min((e.clientX - rect.left) / rect.width, 1));
      const part = Math.max(Math.ceil(share / unit) * unit, unit);
      return parseFloat((i + Math.min(part, 1)).toFixed(2));
    };

    const pop = (i: number) => {
      const el = stars.current[i];
      if (!el || prefersReducedMotion()) return;
      el.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.28)", offset: 0.4 }, { transform: "scale(1)" }],
        { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    };

    const move = (next: number) => {
      onRatingChange?.(parseFloat(Math.max(0, Math.min(next, maxStars)).toFixed(2)));
    };

    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-3", className)}
        {...props}
      >
        <div
          className={cn(
            "flex items-center gap-1 rounded-full outline-none",
            interactive && "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
          )}
          {...(interactive && {
            role: "slider",
            tabIndex: 0,
            "aria-valuemin": 0,
            "aria-valuemax": maxStars,
            "aria-valuenow": rating,
            "aria-label": "Rating",
            onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
              onKeyDown?.(e as unknown as React.KeyboardEvent<HTMLDivElement>);
              if (e.key === "ArrowRight" || e.key === "ArrowUp") move(rating + unit);
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") move(rating - unit);
              else if (e.key === "Home") move(0);
              else if (e.key === "End") move(maxStars);
              else return;
              e.preventDefault();
            },
          })}
          onPointerLeave={() => {
            if (!interactive) return;
            setHover(null);
            onHoverChange?.(0);
          }}
        >
          {Array.from({ length: maxStars }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                stars.current[i] = el;
              }}
              style={{ width: size, height: size }}
              className={cn(
                "relative shrink-0",
                interactive &&
                  cn(
                    "cursor-pointer transition-transform duration-500 hover:scale-110 active:scale-[0.98]",
                    SETTLE,
                  ),
              )}
              onPointerMove={(e) => {
                if (!interactive || e.pointerType === "touch") return;
                const v = valueAt(e, i);
                if (v !== hover) {
                  setHover(v);
                  onHoverChange?.(v);
                }
              }}
              onClick={(e) => {
                if (!interactive) return;
                onRatingChange?.(valueAt(e, i));
                pop(i);
              }}
            >
              <Star
                size={size}
                fill={Math.max(0, Math.min(1, shown - i))}
                activeColor={activeColor}
                inactiveColor={inactiveColor}
              />
            </div>
          ))}
        </div>
        {showText && (
          <span className="text-xl font-semibold tabular-nums text-foreground">
            {fmt(shown)}
            <span className="ml-1 text-base font-normal text-muted-foreground">/ {maxStars}</span>
          </span>
        )}
      </div>
    );
  },
);
StarRating.displayName = "StarRating";

/* -------------------------------------------------------------------------- */
/* RatingChip                                                                  */
/* -------------------------------------------------------------------------- */

export interface RatingChipProps {
  rating: number;
  /** How many ratings it rests on. */
  count?: number;
  /** Text after the count, such as "reviews". */
  label?: string;
  /** Ratings per star, five stars first. Makes the chip expand into a breakdown on click. */
  distribution?: number[];
  activeColor?: string;
  className?: string;
}

/**
 * A compact pill for product cards and headers: a star chip, the score and the count.
 * With `distribution` it opens in place into a 1-5 star breakdown.
 */
export function RatingChip({
  rating,
  count,
  label = "reviews",
  distribution,
  activeColor = "text-primary",
  className,
}: RatingChipProps) {
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const [open, setOpen] = useState(false);
  useBlurReveal(root);

  const expandable = !!distribution?.length;
  const total = distribution?.reduce((a, b) => a + b, 0) || 1;
  const levels = distribution?.length ?? 0;

  const summary = (
    <>
      <span
        data-reveal
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-500",
          SETTLE,
          WELL,
          activeColor,
          open && "scale-95",
        )}
      >
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
          <path d={STAR_PATH} fill="currentColor" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
        </svg>
      </span>
      <span data-reveal className="text-lg font-semibold tabular-nums text-foreground">
        {rating.toFixed(1)}
      </span>
      <StarRating data-reveal rating={rating} size={16} showText={false} activeColor={activeColor} />
      {count !== undefined && (
        <span data-reveal className="text-sm text-muted-foreground">
          {count.toLocaleString("en-US")} {label}
        </span>
      )}
      {expandable && (
        <svg
          viewBox="0 0 24 24"
          className={cn(
            "ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-500",
            SETTLE,
            open && "rotate-180",
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      )}
    </>
  );

  return (
    <div
      ref={root}
      data-reveal-root
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) setOpen(false);
      }}
      className={cn(
        "inline-flex flex-col bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
        "transition-[border-radius,box-shadow] duration-500",
        SETTLE,
        open
          ? "rounded-[1.75rem] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-24px_rgba(0,0,0,0.28)]"
          : "rounded-[1.25rem]",
        className,
      )}
    >
      {expandable ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex cursor-pointer items-center gap-3 rounded-full p-1.5 pr-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {summary}
        </button>
      ) : (
        <div className="flex items-center gap-3 p-1.5 pr-5">{summary}</div>
      )}

      {expandable && (
        <div
          id={panelId}
          style={{ visibility: open ? "visible" : "hidden", transitionDelay: open ? "0ms" : "500ms" }}
          className={cn(
            "grid transition-[grid-template-rows,visibility] duration-500 motion-reduce:transition-none",
            SETTLE,
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="px-5 pb-5 pt-2">
              <ul className="flex flex-col gap-2.5" aria-label="Ratings by star">
                {distribution!.map((n, i) => {
                  const stars = levels - i;
                  const share = (n / total) * 100;
                  const delay = open ? 120 + i * 55 : 0;
                  return (
                    <li
                      key={stars}
                      className={cn(
                        "flex items-center gap-3 text-xs transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
                        SETTLE,
                        open ? "translate-y-0 opacity-100 blur-0" : "-translate-y-1 opacity-0 blur-[6px]",
                      )}
                      style={{ transitionDelay: `${delay}ms` }}
                    >
                      <span className="flex w-7 shrink-0 items-center justify-end gap-0.5 tabular-nums text-foreground">
                        {stars}
                        <svg viewBox="0 0 24 24" className={cn("size-3", activeColor)} aria-hidden>
                          <path d={STAR_PATH} fill="currentColor" />
                        </svg>
                      </span>
                      <span className={cn("h-2 flex-1 overflow-hidden rounded-full", WELL)}>
                        <span
                          className="block h-full origin-left rounded-full bg-primary motion-reduce:transition-none"
                          style={{
                            width: `${share}%`,
                            transform: open ? "scaleX(1)" : "scaleX(0)",
                            transition: `transform 800ms cubic-bezier(0.22, 1, 0.36, 1) ${open ? 200 + i * 70 : 0}ms`,
                          }}
                        />
                      </span>
                      <span className="w-9 text-right tabular-nums text-muted-foreground">
                        {Math.round(share)}%
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Based on {total.toLocaleString("en-US")} ratings
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* RatingSummary                                                               */
/* -------------------------------------------------------------------------- */

export interface RatingSummaryProps {
  /** Average score. */
  rating: number;
  /** Ratings per star, five stars first. */
  distribution: number[];
  title?: string;
  activeColor?: string;
  className?: string;
}

export interface RatingBarsProps {
  /** Counts or shares per star level, highest star first. */
  distribution: number[];
  /** Show the percentage label on the right of each bar. Default true. */
  showPercentage?: boolean;
  /** Fill color class for each bar. Default "bg-primary". */
  barClassName?: string;
  /** Track background class for each bar. */
  trackClassName?: string;
  /** Height class for each bar track. Default "h-2". */
  barHeightClassName?: string;
  /** Gap between star label and bar. Default "gap-3". */
  rowGapClassName?: string;
  className?: string;
}

/** Animated 5-to-1 horizontal rating distribution bars that fill when scrolled into view. */
export function RatingBars({
  distribution,
  showPercentage = true,
  barClassName = "bg-primary",
  trackClassName = WELL,
  barHeightClassName = "h-2",
  rowGapClassName = "gap-3",
  className,
}: RatingBarsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const seen = useInView(listRef, { amount: 0.3, once: true });
  const total = distribution.reduce((a, b) => a + b, 0) || 1;
  const levels = distribution.length;

  return (
    <ul ref={listRef} className={cn("flex flex-col gap-3", className)} aria-label="Ratings by star">
      {distribution.map((n, i) => {
        const stars = levels - i;
        const share = (n / total) * 100;
        return (
          <li key={stars} data-reveal className={cn("flex items-center text-xs", rowGapClassName)}>
            <span className="w-3 text-right tabular-nums text-muted-foreground">{stars}</span>
            <span className={cn("flex-1 overflow-hidden rounded-full", barHeightClassName, trackClassName)}>
              <span
                className={cn("block h-full origin-left rounded-full", barClassName)}
                style={{
                  width: `${share}%`,
                  transform: seen ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 900ms cubic-bezier(0.22, 1, 0.36, 1) ${250 + i * 70}ms`,
                }}
              />
            </span>
            {showPercentage && (
              <span className="w-9 text-right tabular-nums text-muted-foreground">{Math.round(share)}%</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The review breakdown: a big score, the stars and a bar per star level that fills as it scrolls in. */
export function RatingSummary({
  rating,
  distribution,
  title = "Customer reviews",
  activeColor = "text-primary",
  className,
}: RatingSummaryProps) {
  const root = useRef<HTMLDivElement>(null);
  useBlurReveal(root);
  const total = distribution.reduce((a, b) => a + b, 0) || 1;

  return (
    <div ref={root} data-reveal-root className={cn("w-full max-w-md p-6 sm:p-7", TRAY, className)}>
      <p data-reveal className="text-sm text-muted-foreground">
        {title}
      </p>
      <div className="mt-4 flex items-end gap-5">
        <span data-reveal className="text-6xl font-semibold leading-none tracking-tight tabular-nums text-foreground">
          {rating.toFixed(1)}
        </span>
        <div data-reveal className="pb-1">
          <StarRating rating={rating} size={20} showText={false} activeColor={activeColor} />
          <p className="mt-1.5 text-xs text-muted-foreground">
            Based on {total.toLocaleString("en-US")} ratings
          </p>
        </div>
      </div>
      <RatingBars distribution={distribution} className="mt-6" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* RatingPicker                                                                */
/* -------------------------------------------------------------------------- */

export interface RatingPickerProps {
  title?: string;
  description?: string;
  /** A word per whole star, lowest first. Shown under the stars while picking. */
  labels?: string[];
  maxStars?: number;
  /** Pick in halves (default) or whole stars. */
  allowHalf?: boolean;
  /** Asks for a written note once a rating is chosen. */
  withComment?: boolean;
  commentPlaceholder?: string;
  activeColor?: string;
  onChange?: (rating: number) => void;
  /** Fires on Send with the rating and the note. */
  onSubmit?: (value: { rating: number; comment: string }) => void;
  className?: string;
}

const DEFAULT_LABELS = ["Poor", "Fair", "Good", "Great", "Excellent"];

/** A rating card: hover to preview with a word for each score, click to pick, optionally add a note and send. */
export function RatingPicker({
  title = "How was your stay?",
  description = "Your rating helps other guests choose.",
  labels = DEFAULT_LABELS,
  maxStars = 5,
  allowHalf = true,
  withComment = true,
  commentPlaceholder = "Tell us more (optional)",
  activeColor = "text-primary",
  onChange,
  onSubmit,
  className,
}: RatingPickerProps) {
  const root = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const note = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const id = useId();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);

  const shown = hover || rating;
  const text = shown ? labels[Math.min(labels.length - 1, Math.ceil(shown) - 1)] : "Tap a star";

  useBlurReveal(root);
  useSwapBlur(word, text, 0, 1.4);

  const choose = (v: number) => {
    const first = rating === 0;
    setRating(v);
    onChange?.(v);
    if (first && withComment) {
      requestAnimationFrame(() => {
        if (note.current) blurIn(Array.from(note.current.querySelectorAll<HTMLElement>("[data-part]")), 55, 160, 1.7);
      });
    }
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ rating, comment: comment.trim() });
    setSent(true);
    requestAnimationFrame(() => {
      if (done.current) blurIn(Array.from(done.current.querySelectorAll<HTMLElement>("[data-part]")), 55, 120, 1.7);
    });
  };

  const reset = () => {
    setSent(false);
    setRating(0);
    setHover(0);
    setComment("");
  };

  return (
    <div ref={root} data-reveal-root className={cn("w-full max-w-md p-6 sm:p-7", TRAY, className)}>
      {!sent ? (
        <>
          <h3 data-reveal className="text-base font-semibold text-foreground">
            {title}
          </h3>
          <p data-reveal className="mt-0.5 text-sm text-muted-foreground">
            {description}
          </p>
          <div data-reveal className={cn("mt-5 flex flex-col items-center gap-3 rounded-[1.25rem] px-3 py-3", WELL)}>
            <StarRating
              rating={rating}
              size={37}
              maxStars={maxStars}
              allowHalf={allowHalf}
              showText={false}
              interactive
              activeColor={activeColor}
              inactiveColor="text-foreground/10"
              onRatingChange={choose}
              onHoverChange={setHover}
            />
            <span className="flex h-6 items-center gap-1.5 text-sm">
              <span ref={word} data-swap className={cn("font-medium", shown ? "text-foreground" : "text-muted-foreground")}>
                {text}
              </span>
              {shown > 0 && (
                <span className="tabular-nums text-muted-foreground">{fmt(shown)} / {maxStars}</span>
              )}
            </span>
          </div>

          {/* The note makes room instead of popping in. */}
          <div
            className={cn(
              "grid transition-[grid-template-rows,margin] duration-500",
              SETTLE,
              rating > 0 && withComment ? "mt-4 grid-rows-[1fr]" : "mt-0 grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden">
              <form ref={note} onSubmit={send} className="flex flex-col gap-3 p-0.5" aria-hidden={rating === 0}>
                <label htmlFor={`${id}-note`} className="sr-only">
                  Your note
                </label>
                <textarea
                  id={`${id}-note`}
                  data-part
                  tabIndex={rating === 0 ? -1 : 0}
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={commentPlaceholder}
                  className={cn(
                    "w-full resize-none rounded-[1rem] px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring",
                    WELL,
                  )}
                />
                <button
                  type="submit"
                  data-part
                  tabIndex={rating === 0 ? -1 : 0}
                  className={cn(
                    "group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-200 active:scale-[0.98] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  )}
                >
                  Send rating
                  <SendIcon className="size-4" />
                </button>
              </form>
            </div>
          </div>
        </>
      ) : (
        <div ref={done} className="flex flex-col items-center gap-3 py-6 text-center">
          <span data-part className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
            <CheckIcon className="size-5" animateOnMount />
          </span>
          <p data-part className="text-base font-semibold text-foreground">
            Thanks for rating
          </p>
          <p data-part className="text-sm text-muted-foreground">
            You gave {fmt(rating)} out of {maxStars}.
          </p>
          <button
            type="button"
            data-part
            onClick={reset}
            className={cn(
              "mt-2 h-10 rounded-full px-5 text-sm font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              SETTLE,
              WELL,
            )}
          >
            Rate again
          </button>
        </div>
      )}
    </div>
  );
}
