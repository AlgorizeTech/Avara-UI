"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type DeckSlideKind =
  | "process"
  | "opportunity"
  | "metrics-dark"
  | "brand-cover"
  | "metrics-light";

export interface DeckSlideData {
  id: string;
  kind: DeckSlideKind;
  indexLabel: string;
  title: string;
  image?: string;
}

export interface DeckCascadeProps {
  slides?: DeckSlideData[];
  defaultIndex?: number;
  accentColor?: string;
  themeColor?: string;
  className?: string;
}

export const DEFAULT_DECK_SLIDES: DeckSlideData[] = [
  {
    id: "strategy-top",
    kind: "opportunity",
    indexLabel: "1.4",
    title: "VISION",
  },
  {
    id: "cover-top",
    kind: "brand-cover",
    indexLabel: "00",
    title: "Avara",
  },
  {
    id: "process",
    kind: "process",
    indexLabel: "2.4",
    title: "PROCESS",
  },
  {
    id: "opportunity",
    kind: "opportunity",
    indexLabel: "2.2",
    title: "OPPORTUNITY",
  },
  {
    id: "metrics-dark",
    kind: "metrics-dark",
    indexLabel: "4.1",
    title: "METRICS",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
  },
  {
    id: "brand-cover",
    kind: "brand-cover",
    indexLabel: "01",
    title: "Noteform",
  },
  {
    id: "metrics-light",
    kind: "metrics-light",
    indexLabel: "4.2",
    title: "METRICS",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
  },
  {
    id: "process-bottom",
    kind: "process",
    indexLabel: "1.1",
    title: "SYSTEMS",
  },
  {
    id: "cover-bottom",
    kind: "brand-cover",
    indexLabel: "02",
    title: "Kanso",
  },
];

function SlideContent({
  slide,
  accent,
}: {
  slide: DeckSlideData;
  accent: string;
}) {
  if (slide.kind === "process") {
    const rows = [
      { num: "1", label: "DISCOVER", note: "Research & field audits" },
      { num: "2", label: "DIRECTION", note: "Visual & verbal framing" },
      { num: "3", label: "DESIGN", note: "Systems & craft" },
      { num: "4", label: "DELIVERY", note: "Production rollout" },
    ];
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#141416] p-3.5 text-white sm:p-5">
        <div className="flex items-center justify-between text-[7px] tracking-[0.18em] text-white/45 uppercase sm:text-[8px]">
          <span>STUDIO / ARCHIVE</span>
          <span>•</span>
        </div>

        <div className="mt-1 flex items-baseline gap-4 border-b border-white/15 pb-1.5 sm:gap-8 sm:pb-2">
          <span className="font-mono text-[10px] text-white/40 sm:text-xs">
            {slide.indexLabel}
          </span>
          <span className="text-[11px] font-medium tracking-[0.06em] uppercase sm:text-sm">
            {slide.title}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-end divide-y divide-white/15">
          {rows.map((r) => (
            <div
              key={r.num}
              className="flex items-center justify-between py-1 sm:py-1.5"
            >
              <div className="flex items-baseline gap-4 sm:gap-7">
                <span className="w-3 font-mono text-[11px] text-white/40 sm:text-sm">
                  {r.num}
                </span>
                <span className="text-[18px] leading-none font-normal tracking-[-0.025em] sm:text-[26px] md:text-[30px]">
                  {r.label}
                </span>
              </div>
              <span className="hidden max-w-[110px] text-[6.5px] leading-tight text-white/45 sm:inline sm:text-[7.5px]">
                {r.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slide.kind === "opportunity") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#f4f4f5] p-3.5 text-neutral-900 sm:p-5">
        <div className="flex items-center justify-between text-[7px] tracking-[0.18em] text-neutral-400 uppercase sm:text-[8px]">
          <span>STRATEGY / BRIEF</span>
          <span>•</span>
        </div>

        <div className="mt-1 grid flex-1 grid-cols-12 gap-3 pt-1.5 sm:gap-4 sm:pt-2">
          <div className="col-span-7 flex flex-col justify-between">
            <div className="flex items-baseline gap-4 border-b border-neutral-300/70 pb-1.5 sm:gap-6">
              <span className="font-mono text-[10px] text-neutral-400 sm:text-xs">
                {slide.indexLabel}
              </span>
              <span className="text-[11px] font-medium tracking-[0.04em] uppercase sm:text-sm">
                {slide.title}
              </span>
            </div>
            <div className="flex items-baseline gap-4 border-b border-neutral-300/70 py-2 sm:gap-6">
              <span className="font-mono text-[10px] text-neutral-400 sm:text-xs">
                1
              </span>
              <span className="text-[10px] font-medium tracking-[0.05em] uppercase sm:text-xs">
                GAP
              </span>
              <span className="ml-auto hidden max-w-[110px] text-[7px] leading-tight text-neutral-500 sm:inline">
                Fragmented tools slow down brand consistency.
              </span>
            </div>
            <div className="flex items-baseline gap-4 pt-2 sm:gap-6">
              <span className="font-mono text-[10px] text-neutral-400 sm:text-xs">
                2
              </span>
              <span className="text-[10px] font-medium tracking-[0.05em] uppercase sm:text-xs">
                SHIFT
              </span>
              <span className="ml-auto hidden max-w-[110px] text-[7px] leading-tight text-neutral-500 sm:inline">
                Unified system with living modular blocks.
              </span>
            </div>
          </div>

          <div className="col-span-5 flex items-center justify-center rounded-[6px] bg-[#161618] p-2.5 sm:p-3">
            <div className="relative flex h-full w-full items-center justify-center">
              <div className="h-[78%] w-[52%] rounded-[2px] bg-gradient-to-br from-white via-neutral-100 to-neutral-300 shadow-[0_0_24px_rgba(255,255,255,0.45)]" />
              <span className="absolute top-2 right-4 text-[9px] font-bold text-neutral-800">
                +
              </span>
              <span className="absolute bottom-2 right-4 text-[9px] font-bold text-neutral-800">
                +
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slide.kind === "metrics-dark") {
    const cities = [
      { name: "NEW YORK", pct: "33%" },
      { name: "LOS ANGELES", pct: "22%" },
      { name: "MIAMI", pct: "11%" },
      { name: "LONDON", pct: "7%" },
      { name: "PARIS", pct: "1%" },
    ];
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#141416] p-3.5 text-white sm:p-5">
        <div className="flex items-center justify-between text-[7px] tracking-[0.18em] text-white/40 uppercase sm:text-[8px]">
          <span>ANALYTICS / REPORT</span>
          <span>•</span>
        </div>

        {/* Header Row */}
        <div className="mt-1 grid grid-cols-12 items-baseline gap-2 border-b border-white/15 pb-1.5">
          <div className="col-span-5 flex items-baseline gap-3">
            <span className="font-mono text-[10px] text-white/45 sm:text-xs">
              {slide.indexLabel}
            </span>
            <span className="text-[11px] font-medium tracking-[0.05em] uppercase sm:text-sm">
              {slide.title}
            </span>
          </div>
          <div className="col-span-7 grid grid-cols-3 text-[11px] font-medium tabular-nums sm:text-sm">
            <span>2.1M</span>
            <span>55K</span>
            <span>12</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-2 grid flex-1 grid-cols-12 gap-3 sm:gap-4">
          <div className="col-span-5 overflow-hidden rounded-[6px] bg-neutral-800">
            {slide.image && (
              <img
                src={slide.image}
                alt={slide.title}
                draggable={false}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="col-span-7 flex flex-col justify-between">
            <div className="grid grid-cols-12 items-center gap-2">
              <span className="col-span-4 text-[11px] font-medium tabular-nums sm:text-sm">
                72K
              </span>
              <div className="col-span-8 flex h-4 gap-1 sm:h-5">
                <span
                  className="h-full flex-[3] rounded-[1px]"
                  style={{ backgroundColor: accent }}
                />
                <span
                  className="h-full flex-[1.5] rounded-[1px]"
                  style={{ backgroundColor: accent }}
                />
                <span className="h-full flex-[2.5] rounded-[1px] bg-white" />
                <span className="h-full flex-1 rounded-[1px] bg-white" />
              </div>
            </div>

            <div className="grid grid-cols-12 items-start gap-2 border-t border-white/15 pt-1.5">
              <div className="col-span-4 flex h-full flex-col justify-between">
                <span className="text-[11px] font-medium tabular-nums sm:text-sm">
                  3M
                </span>
                <span className="mt-2 text-[8px] font-medium tracking-[0.08em] text-white/75 uppercase sm:text-[9.5px]">
                  MALE
                </span>
              </div>
              <div className="col-span-8 space-y-0.5 text-[7.5px] leading-tight tracking-wide sm:text-[9px]">
                {cities.map((c) => (
                  <div key={c.name} className="flex justify-between">
                    <span className="text-white/85">{c.name}</span>
                    <span className="font-mono text-white/60">{c.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slide.kind === "brand-cover") {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3.5 text-white sm:p-5"
        style={{ backgroundColor: accent }}
      >
        <div className="flex items-start justify-between text-[6.5px] tracking-[0.18em] text-white/75 uppercase sm:text-[7.5px]">
          <span>BRAND IDENTITY · 2026</span>
          <div className="hidden space-y-0.5 text-right sm:block">
            <div>SYSTEMS</div>
            <div>TYPOGRAPHY</div>
            <div>DIRECTION</div>
            <div>MOTION</div>
          </div>
        </div>

        <div className="-mb-4 -ml-1.5 text-[54px] leading-[0.8] font-semibold tracking-[-0.045em] text-white/85 sm:-mb-6 sm:text-[84px] md:text-[98px]">
          {slide.title}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#f4f4f5] p-3.5 text-neutral-900 sm:p-5">
      <div className="flex items-center justify-between text-[7px] tracking-[0.18em] text-neutral-400 uppercase sm:text-[8px]">
        <span>AUDIENCE / INSIGHTS</span>
        <span>•</span>
      </div>

      <div className="mt-1 flex items-baseline gap-4 border-b border-neutral-300/70 pb-1.5 sm:gap-6">
        <span className="font-mono text-[10px] text-neutral-400 sm:text-xs">
          {slide.indexLabel}
        </span>
        <span className="text-[11px] font-medium tracking-[0.05em] uppercase sm:text-sm">
          {slide.title}
        </span>
      </div>

      <div className="mt-2 grid flex-1 grid-cols-12 gap-3 sm:gap-4">
        <div className="col-span-5 overflow-hidden rounded-[6px] bg-neutral-200">
          {slide.image && (
            <img
              src={slide.image}
              alt={slide.title}
              draggable={false}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="col-span-7 flex flex-col justify-between py-1">
          <div className="text-[9px] leading-relaxed text-neutral-600 sm:text-[11px]">
            Cross-channel organic reach grew 3.4× quarter over quarter across
            core editorial markets.
          </div>
          <div className="flex items-baseline gap-6 border-t border-neutral-300/70 pt-2">
            <div>
              <div className="text-[14px] font-semibold sm:text-lg">2.8M</div>
              <div className="text-[7px] tracking-wider text-neutral-500 uppercase">
                IMPRESSIONS
              </div>
            </div>
            <div>
              <div className="text-[14px] font-semibold sm:text-lg">94%</div>
              <div className="text-[7px] tracking-wider text-neutral-500 uppercase">
                RETENTION
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeckCascade({
  slides = DEFAULT_DECK_SLIDES,
  defaultIndex = 4,
  accentColor,
  themeColor,
  className,
}: DeckCascadeProps) {
  const accent = themeColor || accentColor || "#e65233";
  const total = slides.length;
  const safeDefault = Math.max(0, Math.min(total - 1, defaultIndex));
  const [slidePositions, setSlidePositions] = useState<number[]>(() =>
    Array.from({ length: total }, () => safeDefault),
  );
  const scrollPosRef = useRef(safeDefault);
  const slidePosRef = useRef<number[]>(
    Array.from({ length: total }, () => safeDefault),
  );
  const dirRef = useRef(0);
  const prevMasterRef = useRef(safeDefault);
  const [slideWidth, setSlideWidth] = useState(480);
  const stageRef = useRef<HTMLDivElement | null>(null);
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
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      if (el.clientWidth > 0) setSlideWidth(el.clientWidth);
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
          if (Math.abs(diff) < 0.0015) {
            scrollPosRef.current = targetRef.current;
            targetRef.current = null;
          } else {
            scrollPosRef.current += diff * Math.min(1, dt * 8.5);
          }
        } else if (Math.abs(velocityRef.current) > 0.01) {
          const next = scrollPosRef.current + velocityRef.current * dt;
          scrollPosRef.current = next;
          velocityRef.current *= Math.pow(0.06, dt);
          if (Math.abs(velocityRef.current) <= 0.08) {
            velocityRef.current = 0;
            targetRef.current = Math.round(next);
          }
        }
      }

      const master = scrollPosRef.current;
      const masterDelta = master - prevMasterRef.current;
      prevMasterRef.current = master;
      if (Math.abs(masterDelta) > 0.0005) {
        dirRef.current = masterDelta > 0 ? 1 : -1;
      }

      // Strong directional staggered follow-through:
      // 1st leading slide moves immediately, each following slide trails noticeably later
      let changed = false;
      const arr = slidePosRef.current;
      for (let i = 0; i < total; i++) {
        let off = ((i - master) % total + total) % total;
        if (off > total / 2) off -= total;

        const leadRank =
          dirRef.current >= 0 ? Math.max(0, 4 - off) : Math.max(0, 4 + off);
        const lag = 1.0 + leadRank * 0.45;
        // Sprint fast from far outside, then suddenly brake as it enters center
        const sprintBoost =
          Math.abs(off) > 1.35
            ? 1.0 + Math.min(1.8, (Math.abs(off) - 1.35) * 0.85)
            : 1.0;
        const stiffness = (12 / lag) * sprintBoost;

        const diff = master - arr[i];
        if (Math.abs(diff) > 0.0002) {
          arr[i] += diff * Math.min(1, dt * stiffness);
          changed = true;
        } else if (arr[i] !== master) {
          arr[i] = master;
          changed = true;
        }
      }

      if (changed) {
        setSlidePositions([...arr]);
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
  }, [total]);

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

      const nextPos = dragRef.current.startPos - dy / 185;
      scrollPosRef.current = nextPos;

      const now = performance.now();
      const dt = Math.max(12, now - dragRef.current.lastTime) / 1000;
      velocityRef.current =
        -((e.clientY - dragRef.current.lastY) / 185) / dt * 0.35;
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

  const slideH = slideWidth * 0.625;

  return (
    <section
      tabIndex={0}
      aria-label="Tilted editorial slide deck cascade"
      onKeyDown={handleKeyDown}
      className={cn(
        "relative flex h-[680px] w-full items-center justify-center overflow-hidden rounded-[24px] select-none outline-none sm:h-[840px] md:h-[940px]",
        "bg-[radial-gradient(circle_at_50%_45%,#f1f2f4_0%,#dcdfe5_68%,#cdd1d9_100%)]",
        "dark:bg-[radial-gradient(circle_at_50%_45%,#1c1d22_0%,#121317_68%,#0b0c0f_100%)]",
        className,
      )}
    >
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className="relative flex h-full w-[260px] cursor-grab touch-none items-center justify-center active:cursor-grabbing sm:w-[370px] md:w-[440px] lg:w-[470px]"
      >
        {slides.map((slide, idx) => {
          const pos = slidePositions[idx] ?? safeDefault;
          let offset = ((idx - pos) % total + total) % total;
          if (offset > total / 2) offset -= total;

          const abs = Math.abs(offset);

          // Gentle circular wheel arc extending further outside so slides sprint in cleanly
          const sign = offset >= 0 ? 1 : -1;
          const edgeSpread =
            abs <= 1.4 ? abs : 1.4 + (abs - 1.4) * 1.18;
          const radius = slideWidth * 1.98;
          const theta = sign * edgeSpread * 0.255;
          const rotateDeg = (theta * 180) / Math.PI;
          const translateY = radius * Math.sin(theta);
          const translateX = -radius * (1 - Math.cos(theta)) + slideWidth * 0.04;
          const scale = Math.max(0.9, 1 - abs * 0.015);
          const zIndex = Math.round(50 + offset * 10);

          return (
            <div
              key={slide.id}
              onClick={() => {
                if (!dragRef.current.moved && abs > 0.2) {
                  selectIndex(idx);
                }
              }}
              style={{
                zIndex,
                transform: `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
              }}
              className={cn(
                "absolute aspect-[16/10] w-full overflow-hidden rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.16)] will-change-transform dark:shadow-[0_22px_55px_rgba(0,0,0,0.5)]",
                abs > 0.2 ? "cursor-pointer" : "cursor-grab",
              )}
            >
              <SlideContent slide={slide} accent={accent} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
