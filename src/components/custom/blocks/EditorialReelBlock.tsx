"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Aperture, Compass, Film, Layers, Sparkles } from "lucide-react";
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
  const [stageWidth, setStageWidth] = useState(760);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const wheelTimerRef = useRef<number | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startPos: number;
    lastX: number;
    lastTime: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startPos: safeDefault,
    lastX: 0,
    lastTime: 0,
    moved: false,
  });

  useEffect(() => {
    const el = reelRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      if (el.clientWidth > 0) setStageWidth(el.clientWidth);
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
        startX: e.clientX,
        startPos: scrollPosRef.current,
        lastX: e.clientX,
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
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 4) dragRef.current.moved = true;

      // Dragging right pulls left cards right into center; dragging left pulls right cards left
      const nextPos = dragRef.current.startPos - dx / 190;
      scrollPosRef.current = nextPos;
      setScrollPos(nextPos);

      const now = performance.now();
      const dt = Math.max(12, now - dragRef.current.lastTime) / 1000;
      velocityRef.current =
        -((e.clientX - dragRef.current.lastX) / 190) / dt * 0.35;
      dragRef.current.lastX = e.clientX;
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
    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 1) {
      e.preventDefault();
      velocityRef.current = 0;
      const base =
        targetRef.current !== null ? targetRef.current : scrollPosRef.current;
      targetRef.current = base + delta / 240;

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
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const base =
        targetRef.current !== null
          ? targetRef.current
          : Math.round(scrollPosRef.current);
      targetRef.current = base + 1;
    } else if (e.key === "ArrowLeft") {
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
  const isCompact = stageWidth < 500;
  const cardWidth = isCompact
    ? Math.round(Math.min(175, Math.max(126, stageWidth * 0.42)))
    : Math.round(Math.min(290, Math.max(190, stageWidth * 0.34)));
  const cardGap = isCompact ? 6 : 10;

  return (
    <section
      tabIndex={0}
      aria-label="3D horizontal editorial photo reel"
      onKeyDown={handleKeyDown}
      className={cn(
        "relative flex h-[470px] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#f4f4f6] px-4 py-4 text-neutral-900 select-none outline-none sm:h-[560px] sm:px-7 sm:py-6 md:h-[620px] md:px-8 md:py-7 dark:bg-[#242424] dark:text-white",
        className,
      )}
    >
      {/* Subtle studio vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.6)_0%,rgba(0,0,0,0.04)_100%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.04)_0%,rgba(0,0,0,0.35)_100%)]"
        aria-hidden="true"
      />

      {/* Top Corner Metadata */}
      <div className="relative z-20 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/80 px-2.5 py-1.5 shadow-2xs backdrop-blur-xs sm:px-3 dark:border-white/10 dark:bg-white/[0.06]">
          <span
            className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
            style={
              themeColor
                ? { backgroundColor: themeColor, color: "#ffffff" }
                : undefined
            }
          >
            <Compass className="size-3" />
          </span>
          <div className="flex flex-wrap items-center gap-x-1.5 text-[9px] font-semibold tracking-[0.16em] text-neutral-700 uppercase sm:text-[10px] dark:text-white/85">
            <span>{topLeftLines[0]}</span>
            {topLeftLines.slice(1, 3).map((line) => (
              <React.Fragment key={line}>
                <span className="text-neutral-300 dark:text-white/25">·</span>
                <span className="text-neutral-500 dark:text-white/60">
                  {line}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/80 px-2.5 py-1.5 shadow-2xs backdrop-blur-xs sm:px-3 dark:border-white/10 dark:bg-white/[0.06]">
          <Layers
            className="size-3.5 shrink-0 text-primary"
            style={themeColor ? { color: themeColor } : undefined}
          />
          <span className="text-[9px] font-semibold tracking-[0.16em] text-neutral-700 uppercase sm:text-[10px] dark:text-white/85">
            {topRightLines.join(" · ")}
          </span>
        </div>
      </div>

      {/* Middle 3D Horizontal Reel */}
      <div className="relative z-10 flex flex-1 items-center justify-center">
        {/* Interactive 3D Cylindrical Drum */}
        <div
          ref={reelRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          className="relative flex h-[190px] w-full cursor-grab touch-none items-center justify-center active:cursor-grabbing sm:h-[250px] md:h-[290px]"
          style={{ perspective: "2000px" }}
        >
          {items.map((item, idx) => {
            let offset = ((idx - scrollPos) % total + total) % total;
            if (offset > total / 2) offset -= total;

            const abs = Math.abs(offset);
            if (abs > 2.32) return null;

            // Compute exact visual gap at rest AND mid-scroll on every screen size
            const a1 = (48 * Math.PI) / 180;
            const a2 = (62 * Math.PI) / 180;
            const w0 = cardWidth;
            const w1 = cardWidth * Math.cos(a1) * 0.985;
            const w2 = cardWidth * Math.cos(a2) * 0.97;
            const d1 = (w0 + w1) * 0.5 + cardGap;
            const d2 = d1 + (w1 + w2) * 0.5 + cardGap;

            const sign = offset >= 0 ? 1 : -1;
            const angleDeg =
              -sign * (abs <= 1 ? abs * 48 : 48 + (abs - 1) * 14);
            const translateX =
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
                  width: cardWidth,
                  zIndex,
                  opacity,
                  filter:
                    blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : "none",
                  transform: `translate3d(${translateX.toFixed(1)}px, 0, 0) rotateY(${angleDeg.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                  transformStyle: "preserve-3d",
                }}
                className={cn(
                  "absolute aspect-[1/0.72] overflow-hidden rounded-[14px] bg-neutral-200 shadow-[0_14px_34px_rgba(15,23,42,0.14)] will-change-transform dark:bg-neutral-800 dark:shadow-[0_18px_40px_rgba(0,0,0,0.45)]",
                  abs > 0.2 ? "cursor-pointer" : "cursor-grab",
                )}
              >
                <img
                  src={item.image}
                  alt={item.alt ?? item.title}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                {/* Subtle depth shading on angled left/right cards */}
                <div
                  className="pointer-events-none absolute inset-0 bg-white/60 transition-opacity dark:bg-black/80"
                  style={{ opacity: Math.min(0.42, abs * 0.15) }}
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar: Active Editorial Title + Right Metadata */}
      <div className="relative z-20 flex flex-wrap items-end justify-between gap-3">
        <div className="pointer-events-none flex items-center gap-3">
          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-[15px] font-bold tracking-tight text-primary-foreground tabular-nums shadow-sm sm:size-12 sm:text-[18px]"
            style={
              themeColor
                ? { backgroundColor: themeColor, color: "#ffffff" }
                : undefined
            }
          >
            {activeItem.number}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-[14px] leading-tight font-semibold tracking-[0.04em] text-neutral-900 uppercase sm:text-[18px] dark:text-white">
              {activeItem.title}
            </h3>
            <div className="mt-1 flex items-center gap-1.5 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase sm:text-[10px] dark:text-white/60">
              <Aperture
                className="size-3 shrink-0 text-primary"
                style={themeColor ? { color: themeColor } : undefined}
              />
              <span className="truncate">
                {activeItem.subtitleLines.join(" · ")}
              </span>
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs dark:border-white/10 dark:bg-white/[0.06]">
            <Film
              className="size-3.5 shrink-0 text-primary"
              style={themeColor ? { color: themeColor } : undefined}
            />
            <span className="text-[9.5px] font-semibold tracking-[0.16em] text-neutral-600 uppercase dark:text-white/75">
              {rightMiddleLines.slice(0, 2).join(" · ")}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/80 px-3 py-1.5 shadow-2xs backdrop-blur-xs dark:border-white/10 dark:bg-white/[0.06]">
            <Sparkles
              className="size-3.5 shrink-0 text-primary"
              style={themeColor ? { color: themeColor } : undefined}
            />
            <span className="text-[9.5px] font-semibold tracking-[0.16em] text-neutral-600 uppercase dark:text-white/75">
              {bottomRightLines.slice(0, 2).join(" · ")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
