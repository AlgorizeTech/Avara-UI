"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import { prefersReducedMotion, useBlurReveal, useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";

// ==========================================
// ORBIT CAROUSEL
// A ring of photographs standing in a circle in 3D. Each step turns the ring
// one card, so the next photograph swings round to the front while the rest
// keep orbiting behind it. Click a card on the ring to bring it forward.
// ==========================================

export interface OrbitCarouselItem {
  image: string;
  /** Names the photograph for screen readers. Falls back to `title`. */
  alt?: string;
  title: string;
  subtitle?: string;
}

export interface OrbitCarouselProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Fewer than eight are repeated around the ring so it always closes. */
  items?: OrbitCarouselItem[];
  /** Milliseconds between steps. `0` turns autoplay off. */
  interval?: number;
  onChange?: (index: number) => void;
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY = "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const RAISED_SHADOW = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ROUND_BUTTON = `grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-card text-foreground ${SURFACE_SHADOW} transition-[background-color,scale] duration-500 ${SOFT} hover:bg-[#F7F7F6] dark:hover:bg-background/70 active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`;

const DEFAULT_ITEMS: OrbitCarouselItem[] = [
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg", title: "Misty pine forest", subtitle: "Fog through the evergreens" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg", title: "Lush river valley", subtitle: "Sunbeams over still water" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg", title: "Autumn woodland path", subtitle: "Golden trails in October" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg", title: "Mountain falls", subtitle: "Spring water, no crowds" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg", title: "Emerald peak", subtitle: "Ridges into the morning sky" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg", title: "Alpine lake", subtitle: "Glass-calm at dawn" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg", title: "Coastal shore", subtitle: "Sunset on warm sand" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1509316975850-ff9c5deb0cd9-1790146212209.jpg", title: "Desert dunes", subtitle: "Quiet, gold and wide" },
];

const CARD_W = 150;
const CARD_H = 210;
const MIN_CARDS = 8;

export const OrbitCarousel = React.forwardRef<HTMLElement, OrbitCarouselProps>(function OrbitCarousel(
  { items = DEFAULT_ITEMS, interval = 4000, onChange, className, ...props },
  forwardedRef,
) {
  // Short lists repeat until the ring closes; `base` keeps the real item count.
  const base = items.length;
  const cards = useMemo(
    () => (base === 0 ? [] : Array.from({ length: Math.max(1, Math.ceil(MIN_CARDS / base)) }, () => items).flat()),
    [items, base],
  );
  const n = cards.length;
  const step = n > 0 ? 360 / n : 0;
  // The radius at which neighbouring cards just clear each other.
  const radius = n > 2 ? Math.round((CARD_W + 28) / 2 / Math.tan(Math.PI / n)) : 0;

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

  // Click a card on the ring: turn the short way round to bring it forward.
  const bring = (index: number) => {
    let diff = index - active;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    go(diff);
  };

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
      aria-label="Photograph ring"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn("relative flex flex-col items-center overflow-hidden rounded-[1.75rem] px-4 pb-6 pt-4", TRAY, className)}
      {...props}
    >
      {/* The ring: cards stand on a circle around the Y axis and the whole ring turns. */}
      <div className="relative h-[19rem] w-full sm:h-[23rem]" style={{ perspective: "1500px" }}>
        <div
          className={`absolute left-1/2 top-1/2 transition-transform duration-[900ms] motion-reduce:transition-none ${SOFT}`}
          style={{
            width: CARD_W,
            height: CARD_H,
            marginLeft: -CARD_W / 2,
            marginTop: -CARD_H / 2,
            transformStyle: "preserve-3d",
            transform: `translateZ(${-radius}px) rotateX(-7deg) rotateY(${-turn * step}deg)`,
          }}
        >
          {cards.map((card, i) => {
            const rel = (i - active + n) % n;
            const d = Math.min(rel, n - rel);
            const front = d === 0;
            return (
              <button
                type="button"
                key={`${card.image}_${i}`}
                onClick={() => bring(i)}
                aria-label={card.alt ?? card.title}
                aria-current={front}
                tabIndex={d <= 1 ? 0 : -1}
                className={cn(
                  `absolute inset-0 cursor-pointer overflow-hidden rounded-[1.25rem] transition-[opacity,box-shadow] duration-700 motion-reduce:transition-none ${SOFT} ${FOCUS}`,
                  front ? RAISED_SHADOW : SURFACE_SHADOW,
                )}
                style={{
                  transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                  opacity: front ? 1 : d === 1 ? 0.85 : d === 2 ? 0.6 : 0.35,
                }}
              >
                <img src={card.image} alt="" draggable={false} className="size-full object-cover" />
              </button>
            );
          })}
        </div>
      </div>

      <div ref={captionRef} aria-live="polite" className="mt-2 text-center">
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

export default OrbitCarousel;
