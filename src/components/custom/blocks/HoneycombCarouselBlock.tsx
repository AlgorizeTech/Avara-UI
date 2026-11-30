"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import { prefersReducedMotion, useBlurReveal, useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";

// ==========================================
// HONEYCOMB CAROUSEL
// Photographs in hexagons: one large cell in the middle and six small ones
// around it on a real hexagonal lattice. Each step moves every photograph one
// place along the ring, and the one that reaches the middle grows into the
// feature while the one it replaces slips out to the rim.
// ==========================================

export interface HoneycombCarouselItem {
  image: string;
  /** Names the photograph for screen readers. Falls back to `title`. */
  alt?: string;
  title: string;
  subtitle?: string;
}

export interface HoneycombCarouselProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Fewer than seven are repeated around the ring so every cell is filled. */
  items?: HoneycombCarouselItem[];
  /** Milliseconds between steps. `0` turns autoplay off. */
  interval?: number;
  onChange?: (index: number) => void;
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY = "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ROUND_BUTTON = `grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-card text-foreground ${SURFACE_SHADOW} transition-[background-color,scale] duration-500 ${SOFT} hover:bg-[#F7F7F6] dark:hover:bg-background/70 active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`;

const DEFAULT_ITEMS: HoneycombCarouselItem[] = [
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg", title: "Misty pine forest", subtitle: "Fog through the evergreens" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg", title: "Lush river valley", subtitle: "Sunbeams over still water" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg", title: "Autumn woodland path", subtitle: "Golden trails in October" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg", title: "Mountain falls", subtitle: "Spring water, no crowds" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg", title: "Emerald peak", subtitle: "Ridges into the morning sky" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg", title: "Alpine lake", subtitle: "Glass-calm at dawn" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg", title: "Coastal shore", subtitle: "Sunset on warm sand" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1509316975850-ff9c5deb0cd9-1790146212209.jpg", title: "Desert dunes", subtitle: "Quiet, gold and wide" },
];

// ------------------------------------------
// The lattice. Units are the width of a small cell; a pointy-top hexagon is
// 2 / sqrt(3) times taller than it is wide. The feature is two units wide, so
// its six neighbours sit 1.5 units from the middle (a gap's worth more), one
// on each flat side. Cell sizes and places are percentages of the stage, so the
// composition holds at any width.
// ------------------------------------------
const HEX_H = 2 / Math.sqrt(3);
const STAGE_W = 4.2;
const STAGE_H = 3.95;
const RING = 1.56;
const CELLS = 7;
const HEX_CLIP = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";
const FOCUS_HEX = "50,4 96,30.8 96,84.7 50,111.5 4,84.7 4,30.8";

function place(x: number, y: number, w: number) {
  const h = w * HEX_H;
  return {
    left: `${((x + STAGE_W / 2 - w / 2) / STAGE_W) * 100}%`,
    top: `${((y + STAGE_H / 2 - h / 2) / STAGE_H) * 100}%`,
    width: `${(w / STAGE_W) * 100}%`,
  };
}

// Slot 0 is the feature; slots 1 to 6 run clockwise from the upper right.
const SLOTS = Array.from({ length: CELLS }, (_, k) => {
  if (k === 0) return place(0, 0, 2);
  const angle = ((-60 + (k - 1) * 60) * Math.PI) / 180;
  return place(RING * Math.cos(angle), RING * Math.sin(angle), 1);
});

export const HoneycombCarousel = React.forwardRef<HTMLElement, HoneycombCarouselProps>(function HoneycombCarousel(
  { items = DEFAULT_ITEMS, interval = 4000, onChange, className, ...props },
  forwardedRef,
) {
  const base = items.length;
  const cards = useMemo(
    () => (base === 0 ? [] : Array.from({ length: Math.max(1, Math.ceil(CELLS / base)) }, () => items).flat()),
    [items, base],
  );
  const n = cards.length;

  const rootRef = useRef<HTMLElement | null>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  useBlurReveal(rootRef);

  const active = n > 0 ? ((turn % n) + n) % n : 0;
  useSwapBlur(captionRef, active);

  useEffect(() => {
    if (n > 0) onChange?.(active % base);
  }, [active, base, n, onChange]);

  const go = useCallback((delta: number) => setTurn((t) => t + delta), []);

  useEffect(() => {
    if (interval <= 0 || n < 2 || paused || prefersReducedMotion()) return;
    const id = setInterval(() => go(1), interval);
    return () => clearInterval(id);
  }, [interval, n, paused, go, turn]);

  if (n === 0) return null;
  const current = cards[active];

  return (
    <section
      ref={(node) => {
        rootRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      }}
      data-reveal-root=""
      aria-roledescription="carousel"
      aria-label="Photographs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn("relative flex flex-col items-center overflow-hidden rounded-[1.75rem] px-4 pb-6 pt-6", TRAY, className)}
      {...props}
    >
      <div className="relative w-full max-w-[34rem]" style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
        {cards.map((card, i) => {
          const rel = (i - active + n) % n;
          const front = rel === 0;
          // Photographs past the seventh wait at the rim, out of sight.
          const slot = SLOTS[rel < CELLS ? rel : CELLS - 1];
          const visible = rel < CELLS;
          return (
            <div
              key={`${card.image}_${i}`}
              className={`absolute transition-[left,top,width,opacity] duration-[900ms] motion-reduce:transition-none ${SOFT}`}
              style={{ ...slot, aspectRatio: `1 / ${HEX_H}`, opacity: visible ? 1 : 0, zIndex: front ? 2 : 1 }}
            >
              <button
                type="button"
                onClick={() => go(rel < CELLS ? rel : 0)}
                aria-label={card.alt ?? card.title}
                aria-current={front}
                tabIndex={visible ? 0 : -1}
                className={cn(
                  "group absolute inset-[2%] cursor-pointer overflow-hidden bg-muted outline-none transition-[filter] duration-500 motion-reduce:transition-none",
                  SOFT,
                  visible ? "" : "pointer-events-none",
                  front ? "cursor-default" : "hover:brightness-110",
                )}
                style={{ clipPath: HEX_CLIP }}
              >
                <img src={card.image} alt="" draggable={false} className="size-full object-cover" />
                {/* Focus can't be an outline here: the hexagon clips it. */}
                <svg
                  aria-hidden
                  viewBox="0 0 100 115.47"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 size-full opacity-0 group-focus-visible:opacity-100"
                >
                  <polygon points={FOCUS_HEX} fill="none" stroke="var(--ring)" strokeWidth={3} vectorEffect="non-scaling-stroke" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>

      <div ref={captionRef} aria-live="polite" className="mt-3 text-center">
        <h3 data-swap="" className="text-lg font-semibold tracking-tight text-foreground">
          {current.title}
        </h3>
        {current.subtitle && (
          <p data-swap="" className="mt-0.5 text-sm text-muted-foreground">
            {current.subtitle}
          </p>
        )}
      </div>

      <div data-reveal="" className="mt-4 flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photograph" className={ROUND_BUTTON}>
          <ArrowLeftIcon className="size-4" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photograph" className={ROUND_BUTTON}>
          <ArrowRightIcon className="size-4" />
        </button>
      </div>
    </section>
  );
});

export default HoneycombCarousel;
