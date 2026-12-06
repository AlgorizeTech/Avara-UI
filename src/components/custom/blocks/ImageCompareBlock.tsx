"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useBlurReveal, useHoverPill, useInView } from "@/lib/animate";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/custom/ui/animated-icons";

/**
 * `elastic`: the divider is a rope. The handle (the middle of the rope) leads,
 * the ends trail behind it, and when you let go they swing past and settle.
 * `plain`: a straight divider that follows the pointer with a soft glide.
 */
export type ImageCompareVariant = "elastic" | "plain";

export interface ImageCompareProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ImageCompareVariant;
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** Share of the frame, 0 to 100, that shows the before image at rest. */
  initialPosition?: number;
  className?: string;
}

const DEFAULT_BEFORE =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg";
const DEFAULT_AFTER =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const TRAY =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Distance the handle keeps from the frame edge so it can always be grabbed. */
const EDGE = 24;
/** Points along the rope. More is smoother and costs a longer clip-path. */
const SEGMENTS = 24;
/** Most the ends may trail the handle, in percent of the width. */
const MAX_TRAIL = 16;
/** How far the intro moves the divider to each side of its resting place, in percent. */
const INTRO_SWEEP = 16;

// Spring constants, per second. The handle follows tightly while dragging and
// softly when moved by the switch or the keyboard; the ends are underdamped on
// purpose, which is the bounce.
const HANDLE_TIGHT = 520;
const HANDLE_SOFT = 110;
const ROPE_STIFFNESS = 170;
const ROPE_DAMPING = 8.5;

const clamp = (n: number, min = 0, max = 100) => Math.min(max, Math.max(min, n));

/** The divider as a clip polygon and an SVG path. `c` is the handle, `e` the rope's ends, both in percent. */
function rope(c: number, e: number) {
  const xs: string[] = [];
  for (let i = 0; i <= SEGMENTS; i++) {
    const t = i / SEGMENTS;
    xs.push(`${(e + (c - e) * Math.sin(Math.PI * t)).toFixed(2)} ${(t * 100).toFixed(2)}`);
  }
  return {
    clip: `polygon(0% 0%, ${xs.map((p) => p.replace(/ (\S+)$/, "% $1%")).join(", ")}, 0% 100%)`,
    path: `M${xs.join(" L")}`,
  };
}

const handleLeft = (c: number) => `clamp(${EDGE}px, ${c.toFixed(2)}%, calc(100% - ${EDGE}px))`;

export function ImageCompare({
  variant = "elastic",
  beforeImage = DEFAULT_BEFORE,
  afterImage = DEFAULT_AFTER,
  beforeLabel = "Original",
  afterLabel = "Enhanced",
  initialPosition = 50,
  className,
  ...props
}: ImageCompareProps) {
  const rest = clamp(initialPosition);
  const elastic = variant === "elastic";

  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  // The intro starts the divider left of rest, sweeps it as far to the right, then settles it.
  const [start] = useState(() => clamp(rest - INTRO_SWEEP));
  const [first] = useState(() => rope(start, start));
  const sim = useRef({ target: start, c: start, e: start, vc: 0, ve: 0, soft: false, raf: 0, last: 0, queue: [] as number[] });
  const grab = useRef<number | null>(null);

  const [side, setSide] = useState<"before" | "after">(rest >= 50 ? "before" : "after");
  const [dragging, setDragging] = useState(false);

  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const inView = useInView(rootRef, { amount: 0.4, once: true });
  useBlurReveal(rootRef);

  const draw = useCallback(() => {
    const s = sim.current;
    const { clip, path } = rope(s.c, s.e);
    if (clipRef.current) clipRef.current.style.clipPath = clip;
    pathRef.current?.setAttribute("d", path);
    if (hostRef.current) hostRef.current.style.left = handleLeft(s.c);
    const handle = handleRef.current;
    if (handle) {
      const now = String(Math.round(s.c));
      if (handle.getAttribute("aria-valuenow") !== now) {
        handle.setAttribute("aria-valuenow", now);
        handle.setAttribute("aria-valuetext", `${now}% ${beforeLabel}, ${100 - Number(now)}% ${afterLabel}`);
      }
    }
  }, [beforeLabel, afterLabel]);

  const tick = useCallback(
    (now: number) => {
      const s = sim.current;
      // A queued stop is a waypoint: aim at the next one as soon as this one is near, so the move flows through it.
      if (s.queue.length && Math.abs(s.target - s.c) < 4) {
        s.target = s.queue.shift()!;
        setSide(s.target >= 50 ? "before" : "after");
      }
      const dt = Math.min((now - s.last) / 1000, 1 / 20);
      s.last = now;
      const steps = 4;
      const h = dt / steps;
      const k = s.soft ? HANDLE_SOFT : HANDLE_TIGHT;
      const damping = 2 * Math.sqrt(k) * (elastic && s.soft ? 0.85 : 1);
      for (let i = 0; i < steps; i++) {
        s.vc += (k * (s.target - s.c) - damping * s.vc) * h;
        s.c += s.vc * h;
        if (elastic) {
          s.ve += (ROPE_STIFFNESS * (s.c - s.e) - ROPE_DAMPING * s.ve) * h;
          s.e += s.ve * h;
          s.e = clamp(s.e, s.c - MAX_TRAIL, s.c + MAX_TRAIL);
        } else {
          s.e = s.c;
        }
      }
      const calm =
        Math.abs(s.target - s.c) < 0.02 && Math.abs(s.vc) < 0.05 && Math.abs(s.c - s.e) < 0.02 && Math.abs(s.ve) < 0.05;
      if (calm) {
        s.c = s.e = s.target;
        s.vc = s.ve = 0;
        s.raf = 0;
      } else {
        s.raf = requestAnimationFrame(tick);
      }
      draw();
    },
    [draw, elastic],
  );

  /** Aims the handle at `p` percent. `soft` is for moves the visitor did not drag. */
  const moveTo = useCallback(
    (p: number, soft: boolean) => {
      const s = sim.current;
      s.target = clamp(p);
      s.soft = soft;
      s.queue = [];
      setSide(s.target >= 50 ? "before" : "after");
      if (prefersReducedMotion()) {
        s.c = s.e = s.target;
        s.vc = s.ve = 0;
        draw();
        return;
      }
      if (!s.raf) {
        s.last = performance.now();
        s.raf = requestAnimationFrame(tick);
      }
    },
    [draw, tick],
  );

  useEffect(() => {
    const s = sim.current;
    draw();
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [draw]);

  // Once on screen: left of rest, across to the same distance on the right, then home.
  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      moveTo(rest, true);
      return;
    }
    const timer = window.setTimeout(() => {
      moveTo(rest + INTRO_SWEEP, true);
      sim.current.queue = [rest];
    }, 380);
    return () => window.clearTimeout(timer);
  }, [inView, rest, moveTo]);

  const pointerPercent = (e: React.PointerEvent) => {
    const rect = frameRef.current!.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * 100;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = pointerPercent(e);
    // Grabbing the handle keeps it where it is; pressing the image sends it to the pointer.
    grab.current = (e.target as Element).closest('[role="slider"]') ? sim.current.c - p : 0;
    setDragging(true);
    moveTo(p + grab.current, false);
    handleRef.current?.focus({ preventScroll: true });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (grab.current === null) return;
    moveTo(pointerPercent(e) + grab.current, false);
  };

  const release = () => {
    grab.current = null;
    setDragging(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const s = sim.current;
    const step = e.shiftKey ? 20 : 5;
    const next =
      e.key === "ArrowLeft" || e.key === "ArrowDown"
        ? s.target - step
        : e.key === "ArrowRight" || e.key === "ArrowUp"
          ? s.target + step
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? 100
              : null;
    if (next === null) return;
    e.preventDefault();
    moveTo(next, true);
  };

  const options = [
    { id: "before" as const, label: beforeLabel, at: 100 },
    { id: "after" as const, label: afterLabel, at: 0 },
  ];

  const onSwitchKey = (e: React.KeyboardEvent, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next = options[(index + 1) % options.length];
    moveTo(next.at, true);
    (e.currentTarget.parentElement?.querySelector(`[data-option="${next.id}"]`) as HTMLElement | null)?.focus();
  };

  return (
    <div
      ref={rootRef}
      data-reveal-root
      className={cn(
        "w-full rounded-[1.75rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:p-2",
        TRAY,
        className,
      )}
      {...props}
    >
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        className={cn(
          "relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50 sm:aspect-[16/10]",
          dragging ? "cursor-grabbing" : "cursor-ew-resize",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterImage}
          alt={afterLabel}
          draggable={false}
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
        <div ref={clipRef} className="pointer-events-none absolute inset-0" style={{ clipPath: first.clip }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeImage}
            alt={beforeLabel}
            draggable={false}
            className="absolute inset-0 size-full object-cover"
          />
        </div>

        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full text-white drop-shadow-[0_1px_3px_rgb(0_0_0/0.35)]"
        >
          <path
            ref={pathRef}
            d={first.path}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div
          ref={hostRef}
          className="pointer-events-none absolute top-1/2 h-0 w-0"
          style={{ left: handleLeft(start) }}
        >
          <div
            ref={handleRef}
            role="slider"
            tabIndex={0}
            data-icon-host
            aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(start)}
            onKeyDown={onKeyDown}
            className={cn(
              "pointer-events-auto absolute flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground sm:size-11",
              "shadow-[0_1px_2px_rgba(0,0,0,0.08),0_10px_22px_-8px_rgba(0,0,0,0.4)]",
              `transition-transform duration-500 ${SOFT} motion-reduce:transition-none`,
              dragging ? "scale-110" : "hover:scale-105",
              FOCUS,
            )}
          >
            <ChevronLeftIcon className="-mr-1 size-4" />
            <ChevronRightIcon className="-ml-1 size-4" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-0.5 pt-1.5 sm:px-1 sm:pt-2">
        <div
          {...containerProps}
          data-reveal
          role="radiogroup"
          aria-label="Show image"
          className="relative grid w-full grid-cols-2 rounded-full bg-[#F7F7F6] p-1 text-xs font-medium dark:bg-background/50 sm:w-64 sm:text-sm"
        >
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
          />
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
              `transition-transform duration-700 ${SOFT} motion-reduce:transition-none`,
              side === "after" && "translate-x-full",
            )}
          />
          {options.map((option, index) => {
            const active = option.id === side;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                data-pill
                data-option={option.id}
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => moveTo(option.at, true)}
                onKeyDown={(e) => onSwitchKey(e, index)}
                className={cn(
                  `relative z-10 min-w-0 cursor-pointer truncate rounded-full px-3 py-2 transition-colors duration-500 ${SOFT} active:scale-[0.98] sm:px-4`,
                  FOCUS,
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p data-reveal className="hidden shrink-0 pr-2 text-xs text-muted-foreground sm:block">
          Drag to compare
        </p>
      </div>
    </div>
  );
}

export default ImageCompare;
