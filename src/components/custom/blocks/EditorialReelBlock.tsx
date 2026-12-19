"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface EditorialReelItem {
  id: string;
  number: string;
  title: string;
  subtitleLines: string[];
  image: string;
  alt?: string;
}

export interface EditorialReelProps {
  items?: EditorialReelItem[];
  topLeftLines?: string[];
  topRightLines?: string[];
  rightMiddleLines?: string[];
  bottomRightLines?: string[];
  defaultIndex?: number;
  themeColor?: string;
  className?: string;
}

export const DEFAULT_EDITORIAL_REEL_ITEMS: EditorialReelItem[] = [
  {
    id: "whispering-woods",
    number: "01",
    title: "WHISPERING WOODS",
    subtitleLines: ["EMERALD", "LIGHT", "CANOPY"],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    alt: "Sunbeams filtering through emerald woodland",
  },
  {
    id: "cloud-summit",
    number: "02",
    title: "CLOUD SUMMIT",
    subtitleLines: ["MORNING", "MIST", "RIDGELINE"],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    alt: "Mountain peaks drifting above morning clouds",
  },
  {
    id: "mirror-lake",
    number: "03",
    title: "MIRROR LAKE",
    subtitleLines: ["ALPINE", "CALM", "REFLECTION"],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
    alt: "Still alpine lake reflecting towering cliffs",
  },
  {
    id: "golden-tide",
    number: "04",
    title: "GOLDEN TIDE",
    subtitleLines: ["COASTAL", "DRIFT", "WARMTH"],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
    alt: "Warm ocean tide rolling onto golden sand",
  },
  {
    id: "velvet-dusk",
    number: "05",
    title: "VELVET DUSK",
    subtitleLines: ["ASTRAL", "PEAKS", "QUIETUDE"],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1519681393784-d120267933ba-1790146212210.jpg",
    alt: "Starlit mountain ridge at velvet dusk",
  },
];

export function EditorialReel({
  items = DEFAULT_EDITORIAL_REEL_ITEMS,
  topLeftLines = ["EARTH", "HORIZON", "SILENCE", "LIGHT"],
  topRightLines = ["VOLUME", "NO. 04"],
  rightMiddleLines = ["STILL", "FRAMES", "PURE", "FORM"],
  bottomRightLines = ["NATURE", "SPEAKS", "THROUGH", "LIGHT"],
  defaultIndex = 2,
  themeColor,
  className,
}: EditorialReelProps) {
  const total = items.length;
  const safeDefault = Math.max(0, Math.min(total - 1, defaultIndex));
  const [scrollPos, setScrollPos] = useState(safeDefault);
  const scrollPosRef = useRef(safeDefault);
  const [cardWidth, setCardWidth] = useState(380);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const wheelTimerRef = useRef<number | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startY: number;
    startPos: number;
    lastY: number;
    lastTime: number;
    moved: boolean;
  }>({
    active: false,
    startY: 0,
    startPos: safeDefault,
    lastY: 0,
    lastTime: 0,
    moved: false,
  });

  useEffect(() => {
    const el = reelRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      if (el.clientWidth > 0) setCardWidth(el.clientWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!dragRef.current.active) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - scrollPosRef.current;
          if (Math.abs(diff) < 0.002) {
            scrollPosRef.current = targetRef.current;
            targetRef.current = null;
            setScrollPos(scrollPosRef.current);
          } else {
            scrollPosRef.current += diff * Math.min(1, dt * 10);
            setScrollPos(scrollPosRef.current);
          }
        } else if (Math.abs(velocityRef.current) > 0.01) {
          const next = scrollPosRef.current + velocityRef.current * dt;
          scrollPosRef.current = next;
          velocityRef.current *= Math.pow(0.05, dt);
          if (Math.abs(velocityRef.current) <= 0.08) {
            velocityRef.current = 0;
            targetRef.current = Math.round(next);
          }
          setScrollPos(next);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
    };
  }, []);

  const selectIndex = useCallback(
    (targetIdx: number) => {
      const cur = scrollPosRef.current;
      const currentWrapped = ((cur % total) + total) % total;
      let delta = targetIdx - currentWrapped;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      velocityRef.current = 0;
      targetRef.current = cur + delta;
    },
    [total],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      targetRef.current = null;
      velocityRef.current = 0;
      dragRef.current = {
        active: true,
        startY: e.clientY,
        startPos: scrollPosRef.current,
        lastY: e.clientY,
        lastTime: performance.now(),
        moved: false,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragRef.current.active) return;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.abs(dy) > 4) dragRef.current.moved = true;

      // Dragging down pulls upper cards down into center; dragging up pulls lower cards up
      const nextPos = dragRef.current.startPos - dy / 190;
      scrollPosRef.current = nextPos;
      setScrollPos(nextPos);

      const now = performance.now();
      const dt = Math.max(12, now - dragRef.current.lastTime) / 1000;
      velocityRef.current =
        -((e.clientY - dragRef.current.lastY) / 190) / dt * 0.35;
      dragRef.current.lastY = e.clientY;
      dragRef.current.lastTime = now;
    },
    [],
  );

  const handlePointerUp = useCallback(() => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (Math.abs(velocityRef.current) < 0.35) {
      velocityRef.current = 0;
      targetRef.current = Math.round(scrollPosRef.current);
    }
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) > 1) {
      e.preventDefault();
      velocityRef.current = 0;
      const base =
        targetRef.current !== null ? targetRef.current : scrollPosRef.current;
      targetRef.current = base + e.deltaY / 240;

      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = window.setTimeout(() => {
        if (targetRef.current !== null) {
          targetRef.current = Math.round(targetRef.current);
        }
      }, 120);
    }
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const base =
        targetRef.current !== null
          ? targetRef.current
          : Math.round(scrollPosRef.current);
      targetRef.current = base + 1;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const base =
        targetRef.current !== null
          ? targetRef.current
          : Math.round(scrollPosRef.current);
      targetRef.current = base - 1;
    }
  }, []);

  const activeIdx = ((Math.round(scrollPos) % total) + total) % total;
  const activeItem = items[activeIdx] ?? items[0];

  return (
    <section
      tabIndex={0}
      aria-label="3D vertical editorial photo reel"
      onKeyDown={handleKeyDown}
      className={cn(
        "relative flex h-[620px] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#f4f4f6] px-4 py-5 text-neutral-900 select-none outline-none sm:h-[760px] sm:px-8 sm:py-7 md:h-[860px] dark:bg-[#242424] dark:text-white",
        className,
      )}
    >
      {/* Subtle studio vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.6)_0%,rgba(0,0,0,0.04)_100%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.04)_0%,rgba(0,0,0,0.35)_100%)]"
        aria-hidden="true"
      />

      {/* Top Corner Metadata (md+ only to keep mobile reel clean) */}
      <div className="relative z-20 hidden items-start justify-between gap-4 md:flex">
        <div className="space-y-1.5">
          <span
            className="block h-px w-5 bg-neutral-400/70 dark:bg-white/40"
            style={themeColor ? { backgroundColor: themeColor } : undefined}
          />
          <div className="space-y-0.5 text-[7px] leading-[1.5] font-medium tracking-[0.26em] text-neutral-500 uppercase sm:text-[8px] dark:text-white/55">
            {topLeftLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        <div className="space-y-1.5 text-right">
          <div className="space-y-0.5 text-[7px] leading-[1.5] font-medium tracking-[0.26em] text-neutral-500 uppercase sm:text-[8px] dark:text-white/55">
            {topRightLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <span
            className="ml-auto block h-px w-5 bg-neutral-400/70 dark:bg-white/40"
            style={themeColor ? { backgroundColor: themeColor } : undefined}
          />
        </div>
      </div>

      {/* Middle 3D Vertical Reel + Side Editorial Callouts */}
      <div className="relative z-10 flex flex-1 items-center justify-center">
        {/* Desktop Left Editorial Title (md+) */}
        <div className="pointer-events-none absolute top-1/2 left-0 z-20 hidden -translate-y-1/2 md:block">
          <div
            className="font-serif text-[48px] leading-none italic tracking-[-0.04em] text-neutral-800 lg:text-[58px] dark:text-white/90"
            style={themeColor ? { color: themeColor } : undefined}
          >
            {activeItem.number}
          </div>
          <span
            className="my-3 block h-px w-6 bg-neutral-400/70 dark:bg-white/40"
            style={themeColor ? { backgroundColor: themeColor } : undefined}
          />
          <h3 className="max-w-[165px] text-[22px] leading-[1.02] font-semibold tracking-[0.04em] text-neutral-900 uppercase lg:text-[26px] dark:text-white">
            {activeItem.title}
          </h3>
          <div className="mt-3.5 space-y-0.5 text-[8px] leading-[1.55] font-medium tracking-[0.26em] text-neutral-500 uppercase dark:text-white/55">
            {activeItem.subtitleLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        {/* Interactive 3D Cylindrical Drum */}
        <div
          ref={reelRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          className="relative flex h-[560px] w-[280px] cursor-grab touch-none items-center justify-center active:cursor-grabbing sm:h-[680px] sm:w-[340px] md:h-[780px] md:w-[380px]"
          style={{ perspective: "2000px" }}
        >
          {items.map((item, idx) => {
            let offset = ((idx - scrollPos) % total + total) % total;
            if (offset > total / 2) offset -= total;

            const abs = Math.abs(offset);
            if (abs > 2.32) return null;

            // Compute exact 8px visual gap at rest AND mid-scroll on every screen size
            const cardH = cardWidth * 0.64;
            const a1 = (48 * Math.PI) / 180;
            const a2 = (62 * Math.PI) / 180;
            const h0 = cardH;
            const h1 = cardH * Math.cos(a1) * 0.985;
            const h2 = cardH * Math.cos(a2) * 0.97;
            const d1 = (h0 + h1) * 0.5 + 8;
            const d2 = d1 + (h1 + h2) * 0.5 + 8;

            const sign = offset >= 0 ? 1 : -1;
            const angleDeg =
              sign * (abs <= 1 ? abs * 48 : 48 + (abs - 1) * 14);
            const translateY =
              sign *
              (abs <= 1
                ? d1 * Math.pow(abs, 0.84)
                : d1 + (d2 - d1) * Math.pow(abs - 1, 0.92));
            const scale = Math.max(0.95, 1 - abs * 0.015);
            const blurPx = Math.max(0, (abs - 0.5) * 0.9);
            const opacity = Math.max(0, 1 - Math.max(0, abs - 1.55) / 0.75);
            const zIndex = Math.round(50 - abs * 10);

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!dragRef.current.moved && abs > 0.2) {
                    selectIndex(idx);
                  }
                }}
                style={{
                  zIndex,
                  opacity,
                  filter:
                    blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : "none",
                  transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) rotateX(${angleDeg.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                  transformStyle: "preserve-3d",
                }}
                className={cn(
                  "absolute aspect-[1/0.64] w-full overflow-hidden rounded-[14px] bg-neutral-200 shadow-[0_14px_34px_rgba(15,23,42,0.14)] will-change-transform dark:bg-neutral-800 dark:shadow-[0_18px_40px_rgba(0,0,0,0.45)]",
                  abs > 0.2 ? "cursor-pointer" : "cursor-grab",
                )}
              >
                <img
                  src={item.image}
                  alt={item.alt ?? item.title}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                {/* Subtle depth shading on angled upper/lower cards */}
                <div
                  className="pointer-events-none absolute inset-0 bg-white/60 transition-opacity dark:bg-black/80"
                  style={{ opacity: Math.min(0.42, abs * 0.15) }}
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>

        {/* Desktop Right Editorial Vertical Rule + Copy (md+) */}
        <div className="pointer-events-none absolute top-1/2 right-0 z-20 hidden -translate-y-1/2 items-center gap-4 md:flex">
          <span className="h-24 w-px bg-neutral-300 dark:bg-white/30" />
          <div className="space-y-1 text-[8px] leading-[1.55] font-medium tracking-[0.26em] text-neutral-500 uppercase dark:text-white/55">
            {rightMiddleLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar (md+ only to keep mobile reel clean) */}
      <div className="relative z-20 hidden items-end justify-between gap-4 md:flex">
        <div className="flex items-center gap-2 text-[7px] font-medium tracking-[0.24em] text-neutral-500 uppercase sm:text-[8px] md:hidden dark:text-white/55">
          <span>{rightMiddleLines.join(" · ")}</span>
        </div>

        <div className="ml-auto space-y-1.5 text-right">
          <div className="space-y-0.5 text-[7px] leading-[1.5] font-medium tracking-[0.26em] text-neutral-500 uppercase sm:text-[8px] dark:text-white/55">
            {bottomRightLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <span
            className="ml-auto block h-px w-5 bg-neutral-400/70 dark:bg-white/40"
            style={themeColor ? { backgroundColor: themeColor } : undefined}
          />
        </div>
      </div>
    </section>
  );
}
