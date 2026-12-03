"use client";

import * as React from "react";

import { PlaneIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

export type RangeSliderValue = number | [number, number];

export interface RangeSliderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** A number for one thumb, `[from, to]` for two. Pass it to control the slider. */
  value?: RangeSliderValue;
  defaultValue?: RangeSliderValue;
  min?: number;
  max?: number;
  step?: number;
  /** Fires on every move with the same shape as `value`. */
  onValueChange?: (value: RangeSliderValue) => void;
  /** Turns a value into text for the bubble and `aria-valuetext`. */
  format?: (value: number) => string;
  /** Accessible name for the thumbs. Not drawn: put the visible heading and readout next to the slider. */
  label?: string;
  /** Text for each mark. Defaults to `format`; pass `String` to show bare numbers under a `format` that adds a unit. */
  formatMark?: (value: number) => string;
  /** Values to label under the track. With 24 steps or fewer the track also shows a tick per step. */
  marks?: number[];
  disabled?: boolean;
  /** `classic` is the original bar with a round thumb, step ticks and a hover bubble. `pill` is a smooth bar with a tall pill thumb. `dotted` is a soft well with a dot per step (24 steps or fewer) and a slim bar thumb inside it. `tile` is the button tile with `label` and the value drawn inside. `flight` is a glowing bar with a plane at its tip, for one thumb. */
  variant?: RangeSliderVariant;
}

const asArray = (v: RangeSliderValue) => (Array.isArray(v) ? v : [v]);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function decimals(n: number) {
  const s = String(n);
  return s.includes(".") ? s.split(".")[1].length : 0;
}

interface SliderStateOptions {
  value?: RangeSliderValue;
  defaultValue?: RangeSliderValue;
  min: number;
  max: number;
  step: number;
  disabled: boolean;
  onValueChange?: (value: RangeSliderValue) => void;
}

/** Value state, snapping, thumb ordering and keyboard handling shared by both sliders. */
function useSliderState({ value, defaultValue, min, max, step, disabled, onValueChange }: SliderStateOptions) {
  const [inner, setInner] = React.useState<number[]>(() =>
    asArray(defaultValue ?? (min + max) / 2),
  );
  const isRange = asArray(value ?? defaultValue ?? 0).length === 2;
  const vals = value !== undefined ? asArray(value) : inner;
  const [dragging, setDragging] = React.useState<number | null>(null);

  const span = max - min || 1;
  const snap = (v: number) => {
    const n = Math.round((v - min) / step) * step + min;
    return clamp(Number(n.toFixed(decimals(step))), min, max);
  };

  const setThumb = (i: number, raw: number) => {
    const lo = i === 1 ? vals[0] : min;
    const hi = i === 0 && vals.length === 2 ? vals[1] : max;
    const next = [...vals];
    next[i] = clamp(snap(raw), lo, hi);
    if (next[i] === vals[i]) return;
    if (value === undefined) setInner(next);
    onValueChange?.(isRange ? ([next[0], next[1]] as [number, number]) : next[0]);
  };

  /** Nearest thumb wins; on a tie the upper one moves when the point is past both. */
  const nearest = (v: number) => {
    if (vals.length !== 2) return 0;
    const d0 = Math.abs(v - vals[0]);
    const d1 = Math.abs(v - vals[1]);
    return d1 < d0 || (d1 === d0 && v > vals[1]) ? 1 : 0;
  };

  const onKeyDown = (i: number) => (e: React.KeyboardEvent) => {
    if (disabled) return;
    const big = Math.max(step, (max - min) / 10);
    const delta: Record<string, number> = {
      ArrowRight: step,
      ArrowUp: step,
      ArrowLeft: -step,
      ArrowDown: -step,
      PageUp: big,
      PageDown: -big,
    };
    let next: number | undefined;
    if (e.key in delta) next = vals[i] + delta[e.key];
    else if (e.key === "Home") next = min;
    else if (e.key === "End") next = max;
    if (next === undefined) return;
    e.preventDefault();
    setThumb(i, next);
  };

  return { vals, isRange, span, snap, setThumb, nearest, onKeyDown, dragging, setDragging };
}

function thumbLabel(label: string | undefined, isRange: boolean, i: number) {
  return label ? `${label}${isRange ? (i === 0 ? " minimum" : " maximum") : ""}` : undefined;
}

const BUBBLE =
  "pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 translate-y-1 rounded-lg bg-foreground px-2.5 py-1 text-xs font-semibold tabular-nums whitespace-nowrap text-background opacity-0 blur-[6px] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover/thumb:translate-y-0 group-hover/thumb:opacity-100 group-hover/thumb:blur-[0px] group-focus-visible/thumb:translate-y-0 group-focus-visible/thumb:opacity-100 group-focus-visible/thumb:blur-[0px]";
const BUBBLE_ACTIVE = "translate-y-0 opacity-100 blur-[0px]";
const BUBBLE_ARROW =
  "absolute left-1/2 top-full size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] bg-foreground";

const THUMB_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.10),0_6px_16px_-4px_rgba(0,0,0,0.22)]";

export type RangeSliderVariant = "pill" | "classic" | "dotted" | "tile" | "flight";

const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TILE_FULL_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_color-mix(in_oklab,var(--primary)_40%,transparent)]";

// The flight fill: lit from above, deepest at the bottom, all derived from the theme primary.
const FLIGHT_FILL: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, color-mix(in oklab, var(--primary), white 42%) 0%, var(--primary) 52%, color-mix(in oklab, var(--primary), black 22%) 100%)",
  boxShadow:
    "inset 0 1px 0 color-mix(in oklab, var(--primary-foreground) 45%, transparent), inset 0 -3px 6px color-mix(in oklab, var(--foreground) 16%, transparent), 0 6px 22px -4px color-mix(in oklab, var(--primary) 70%, transparent)",
};

/**
 * Per-variant classes. `track` is the rounded surface, `rail` the strip the thumbs travel along
 * (inset so a thumb never leaves the track), `fill` the part behind the thumb, `clip` what keeps
 * the fill inside the track, and `thumb` the handle.
 */
const SKINS: Record<
  RangeSliderVariant,
  { height: string; track: string; rail: string; fill?: string; clip: string; thumb: string; thumbActive: string }
> = {
  // The original bar: a round thumb, a tick per step and a value bubble on hover.
  classic: {
    height: "h-8",
    track: "h-2.5 rounded-full bg-muted",
    rail: "inset-x-0",
    fill: "rounded-full bg-primary",
    clip: "",
    thumb: cn(
      "size-6 grid place-items-center rounded-full bg-card",
      THUMB_SHADOW,
      "hover:scale-110 focus-visible:ring-4 focus-visible:ring-primary/25",
    ),
    thumbActive: "scale-110",
  },
  // A smooth light well, or a dark one in dark mode, with a tall pill that overhangs it.
  pill: {
    height: "h-12",
    track: "h-10 rounded-xl bg-muted",
    rail: "inset-x-3",
    fill: "bg-primary/15",
    clip: "overflow-hidden",
    thumb:
      "h-12 w-[18px] rounded-[10px] bg-primary shadow-[0_2px_8px_-1px_color-mix(in_oklab,var(--primary)_55%,transparent)] hover:scale-y-105 focus-visible:ring-4 focus-visible:ring-primary/25",
    thumbActive: "scale-y-105",
  },
  // The "shards-control" tile: label left, value right, the fill closed by a thin edge line.
  tile: {
    height: "h-12",
    track: cn("h-12 rounded-full bg-card text-foreground", SURFACE_SHADOW),
    rail: "inset-x-0",
    fill: "bg-primary/10 shadow-[inset_-2px_0_0_color-mix(in_oklab,var(--primary)_28%,transparent)]",
    clip: "overflow-hidden",
    thumb: "h-8 w-3 rounded-full focus-visible:ring-2 focus-visible:ring-primary/40",
    thumbActive: "",
  },
  // A soft well with a dot per step, a lighter fill and a slim bar thumb that stays inside it.
  dotted: {
    height: "h-10",
    track: "h-10 rounded-xl bg-[#F7F7F6] dark:bg-background/50",
    rail: "inset-x-3",
    fill: "bg-foreground/[0.08]",
    clip: "overflow-hidden",
    thumb:
      "h-6 w-1.5 rounded-full bg-foreground shadow-[0_1px_3px_rgba(0,0,0,0.25)] hover:scale-y-110 focus-visible:ring-4 focus-visible:ring-ring/30",
    thumbActive: "scale-y-110",
  },
  // A glowing bar with a plane at its tip, on a sunken track. One thumb.
  flight: {
    height: "h-16",
    track:
      "h-14 rounded-full bg-muted shadow-[inset_0_2px_8px_color-mix(in_oklab,var(--foreground)_14%,transparent)]",
    rail: "inset-x-7",
    clip: "",
    thumb: "size-14 grid place-items-center rounded-full text-primary-foreground focus-visible:ring-4 focus-visible:ring-primary/30",
    thumbActive: "scale-[1.04]",
  },
};

/** A value per step, or none when there are more than 24 steps. */
function ticksFor(min: number, step: number, stepCount: number, snap: (v: number) => number) {
  return stepCount > 0 && stepCount <= 24
    ? Array.from({ length: stepCount + 1 }, (_, i) => snap(min + i * step))
    : [];
}

export function RangeSlider({
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  format = String,
  label,
  marks,
  formatMark,
  disabled = false,
  variant = "pill",
  className,
  ...rest
}: RangeSliderProps) {
  const { vals, isRange, span, snap, setThumb, nearest, onKeyDown, dragging, setDragging } =
    useSliderState({ value, defaultValue, min, max, step, disabled, onValueChange });
  const trackRef = React.useRef<HTMLDivElement>(null);
  const pct = (v: number) => ((v - min) / span) * 100;

  const valueAt = (clientX: number) => {
    const r = trackRef.current!.getBoundingClientRect();
    return min + clamp((clientX - r.left) / r.width, 0, 1) * span;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (disabled) return;
    const v = valueAt(e.clientX);
    const i = nearest(v);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(i);
    setThumb(i, v);
    (e.currentTarget.querySelectorAll<HTMLElement>("[role=slider]")[i])?.focus({
      preventScroll: true,
    });
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging !== null) setThumb(dragging, valueAt(e.clientX));
  };

  const from = vals.length === 2 ? vals[0] : min;
  const to = vals[vals.length - 1];
  const skin = SKINS[variant];
  const stepCount = Math.round(span / step);
  const ticks = variant === "classic" ? ticksFor(min, step, stepCount, snap) : [];

  const dots = variant === "dotted" ? ticksFor(min, step, stepCount, snap) : [];

  // The pill rail is 0.75rem in from the track on each side, the flight rail 1.75rem; the fill is
  // measured from the track so it reaches the thumb's centre and, for flight, wraps the plane's tip.
  const edge = (p: number, inset: string) => `calc(${inset} + (100% - 2 * ${inset}) * ${p / 100})`;
  const fillStyle: React.CSSProperties =
    variant === "pill" || variant === "dotted"
      ? { left: isRange ? edge(pct(from), "0.75rem") : 0, right: `calc(100% - ${edge(pct(to), "0.75rem")})` }
      : variant === "flight"
        ? { ...FLIGHT_FILL, left: 0, width: `calc(3.5rem + (100% - 3.5rem) * ${pct(to) / 100})` }
        : { left: `${pct(from)}%`, width: `${pct(to) - pct(from)}%` };

  return (
    <div
      className={cn("w-full select-none", disabled && "pointer-events-none opacity-55", className)}
      {...rest}
    >
      <div
        className={cn("relative flex touch-none items-center", skin.height)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(null)}
        onPointerCancel={() => setDragging(null)}
      >
        <div
          className={cn(
            "relative w-full transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            skin.track,
            variant === "tile" && to >= max && TILE_FULL_SHADOW,
          )}
        >
          {skin.fill !== undefined || variant === "flight" ? (
            <div className={cn("pointer-events-none absolute inset-0 rounded-[inherit]", skin.clip)} aria-hidden>
              <div
                className={cn(
                  "absolute inset-y-0",
                  variant === "flight" ? "rounded-full" : skin.fill,
                  dragging === null && "transition-[left,right,width] duration-200 ease-out motion-reduce:transition-none",
                )}
                style={fillStyle}
              />
            </div>
          ) : null}

          {variant === "dotted" && dots.length > 0 && (
            <div className="pointer-events-none absolute inset-y-0 inset-x-3" aria-hidden>
              {dots.map((t) => (
                <span
                  key={t}
                  className={cn(
                    "absolute top-1/2 size-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-200 motion-reduce:transition-none",
                    t >= from && t <= to ? "bg-primary/45" : "bg-foreground/20",
                  )}
                  style={{ left: `${pct(t)}%` }}
                />
              ))}
            </div>
          )}

          {variant === "tile" && (
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-between px-5 text-xs font-semibold"
              aria-hidden
            >
              <span className="tracking-wide">{label}</span>
              <span className="font-mono">{vals.map(format).join(" – ")}</span>
            </div>
          )}

          {variant === "flight" && (
            <span
              className={cn(
                "pointer-events-none absolute inset-y-0 right-6 flex items-center text-sm font-semibold tracking-wide text-muted-foreground tabular-nums transition-opacity duration-300 motion-reduce:transition-none",
                pct(to) > 78 && "opacity-0",
              )}
              aria-hidden
            >
              {format(to)}
            </span>
          )}

          <div ref={trackRef} className={cn("absolute inset-y-0", skin.rail)}>
            {vals.map((v, i) => (
              <div
                key={i}
                role="slider"
                tabIndex={disabled ? -1 : 0}
                aria-label={thumbLabel(label, isRange, i)}
                aria-orientation="horizontal"
                aria-disabled={disabled || undefined}
                aria-valuemin={i === 1 ? vals[0] : min}
                aria-valuemax={i === 0 && isRange ? vals[1] : max}
                aria-valuenow={v}
                aria-valuetext={format(v)}
                onKeyDown={onKeyDown(i)}
                className={cn(
                  "group/thumb absolute top-1/2 -translate-x-1/2 -translate-y-1/2 outline-none ease-out motion-reduce:transition-none",
                  skin.thumb,
                  dragging === null
                    ? "transition-[left,transform] duration-200"
                    : "transition-transform duration-200",
                  dragging === i ? cn("z-10 cursor-grabbing", skin.thumbActive) : "cursor-grab",
                )}
                style={{ left: `${pct(v)}%` }}
              >
                {variant === "classic" && (
                  <>
                    <span className="size-2.5 rounded-full bg-primary" />
                    <span className={cn(BUBBLE, dragging === i && BUBBLE_ACTIVE)}>
                      {format(v)}
                      <span className={BUBBLE_ARROW} aria-hidden />
                    </span>
                  </>
                )}
                {variant === "flight" && <PlaneIcon className="size-5 rotate-45" animated={false} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {variant === "classic" && ticks.length > 0 && (
        <div className="relative h-2" aria-hidden>
          {ticks.map((t) => (
            <span
              key={t}
              className={cn(
                "absolute top-0 h-1.5 w-0.5 -translate-x-1/2 rounded-full transition-colors duration-200 motion-reduce:transition-none",
                t >= from && t <= to ? "bg-primary" : "bg-foreground/15",
              )}
              style={{ left: `${pct(t)}%` }}
            />
          ))}
        </div>
      )}

      {marks && marks.length > 0 && (
        <div
          className={cn(
            "relative mt-1.5 h-5 text-xs font-medium text-muted-foreground tabular-nums",
            (variant === "pill" || variant === "dotted") && "mx-3",
          )}
          aria-hidden
        >
          {marks.map((m) => (
            <span
              key={m}
              className="absolute -translate-x-1/2"
              style={{ left: `${pct(clamp(m, min, max))}%` }}
            >
              {(formatMark ?? format)(m)}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}


export interface CircularRangeSliderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** A number for one thumb, `[from, to]` for two. Pass it to control the slider. */
  value?: RangeSliderValue;
  defaultValue?: RangeSliderValue;
  min?: number;
  max?: number;
  step?: number;
  /** Fires on every move with the same shape as `value`. */
  onValueChange?: (value: RangeSliderValue) => void;
  /** Turns a value into text for the bubble and `aria-valuetext`. */
  format?: (value: number) => string;
  /** Accessible name for the thumbs. Not drawn. */
  label?: string;
  disabled?: boolean;
  /** Drawn in the middle of the ring: the readout, a caption, anything. Its pointer events are off. */
  children?: React.ReactNode;
}

// A near-full ring: min sits at 12 o'clock and max stops ARC_GAP degrees short of it,
// so the two round ends never touch.
const ARC_START = -90;
const ARC_GAP = 12;
const ARC_SWEEP = 360 - ARC_GAP;
const ARC_LEN = (ARC_SWEEP / 360) * 100;
const ARC_RADIUS = 42;

const ARC_MOTION = (dragging: number | null) =>
  dragging === null &&
  "transition-[stroke-dasharray,stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none";

export function CircularRangeSlider({
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  format = String,
  label,
  disabled = false,
  className,
  children,
  ...rest
}: CircularRangeSliderProps) {
  const { vals, isRange, span, setThumb, nearest, onKeyDown, dragging, setDragging } =
    useSliderState({ value, defaultValue, min, max, step, disabled, onValueChange });
  const boxRef = React.useRef<HTMLDivElement>(null);
  const lastFrac = React.useRef(0);

  const frac = (v: number) => (v - min) / span;
  const pointAt = (v: number) => {
    const a = ((ARC_START + frac(v) * ARC_SWEEP) * Math.PI) / 180;
    return { x: 50 + ARC_RADIUS * Math.cos(a), y: 50 + ARC_RADIUS * Math.sin(a) };
  };

  /** Value under the pointer, or null when it is off the ring (so content in the middle stays clickable). */
  const valueAt = (clientX: number, clientY: number, anywhere: boolean) => {
    const r = boxRef.current!.getBoundingClientRect();
    const dx = clientX - (r.left + r.width / 2);
    const dy = clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy) / (r.width / 2);
    if (!anywhere && (dist < 0.55 || dist > 1.1)) return null;
    const deg = ((((Math.atan2(dy, dx) * 180) / Math.PI - ARC_START) % 360) + 360) % 360;
    // The gap belongs to whichever end is nearer.
    let f = deg <= ARC_SWEEP ? deg / ARC_SWEEP : deg > ARC_SWEEP + ARC_GAP / 2 ? 0 : 1;
    // Crossing 12 o'clock must not jump from max to min: stick to the end it came from.
    if (dragging !== null) {
      if (lastFrac.current > 0.75 && f < 0.25) f = 1;
      else if (lastFrac.current < 0.25 && f > 0.75) f = 0;
    }
    lastFrac.current = f;
    return min + f * span;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (disabled) return;
    const v = valueAt(e.clientX, e.clientY, false);
    if (v === null) return;
    const i = nearest(v);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(i);
    setThumb(i, v);
    (e.currentTarget.querySelectorAll<HTMLElement>("[role=slider]")[i])?.focus({
      preventScroll: true,
    });
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging === null) return;
    const v = valueAt(e.clientX, e.clientY, true);
    if (v !== null) setThumb(dragging, v);
  };

  const from = vals.length === 2 ? vals[0] : min;
  const to = vals[vals.length - 1];

  return (
    <div
      ref={boxRef}
      className={cn(
        "relative aspect-square w-full max-w-64 touch-none select-none",
        disabled && "pointer-events-none opacity-55",
        className,
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => setDragging(null)}
      onPointerCancel={() => setDragging(null)}
      {...rest}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
        <g transform={`rotate(${ARC_START} 50 50)`} fill="none" strokeLinecap="round">
          <circle
            cx={50}
            cy={50}
            r={ARC_RADIUS}
            strokeWidth={10}
            className="stroke-muted"
          />
          {/* A card-coloured halo under the fill cuts a clean gap between the fill's ends and the track. */}
          <circle
            cx={50}
            cy={50}
            r={ARC_RADIUS}
            pathLength={100}
            strokeWidth={15}
            strokeDasharray={`${Math.max(0.01, (frac(to) - frac(from)) * ARC_LEN)} 100`}
            strokeDashoffset={-frac(from) * ARC_LEN}
            className={cn("stroke-card", ARC_MOTION(dragging))}
          />
          <circle
            cx={50}
            cy={50}
            r={ARC_RADIUS}
            pathLength={100}
            strokeWidth={10}
            strokeDasharray={`${Math.max(0.01, (frac(to) - frac(from)) * ARC_LEN)} 100`}
            strokeDashoffset={-frac(from) * ARC_LEN}
            className={cn("stroke-primary", ARC_MOTION(dragging))}
          />
        </g>
      </svg>

      {children && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          {children}
        </div>
      )}

      {vals.map((v, i) => {
        const pt = pointAt(v);
        return (
          <div
            key={i}
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={thumbLabel(label, isRange, i)}
            aria-orientation="horizontal"
            aria-disabled={disabled || undefined}
            aria-valuemin={i === 1 ? vals[0] : min}
            aria-valuemax={i === 0 && isRange ? vals[1] : max}
            aria-valuenow={v}
            aria-valuetext={format(v)}
            onKeyDown={onKeyDown(i)}
            className={cn(
              "group/thumb absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card outline-none",
              THUMB_SHADOW,
              "ease-out motion-reduce:transition-none",
              dragging === null ? "transition-[left,top,transform] duration-200" : "transition-transform duration-200",
              "hover:scale-110 focus-visible:ring-4 focus-visible:ring-primary/25",
              dragging === i ? "z-10 scale-110 cursor-grabbing" : "cursor-grab",
            )}
            style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
          >
            <span className="size-2.5 rounded-full bg-primary" />
            <span className={cn(BUBBLE, dragging === i && BUBBLE_ACTIVE)}>
              {format(v)}
              <span className={BUBBLE_ARROW} aria-hidden />
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default RangeSlider;
