"use client";

import * as React from "react";

import Button from "./Button";
import { cn } from "@/lib/utils";

export type HistogramRangeValue = [number, number];

export interface HistogramRangeSliderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Card heading shown at the top-left. */
  title?: string;
  /** Subtitle shown under the heading. */
  subtitle?: string;
  /** Controlled `[min, max]` range value. */
  value?: HistogramRangeValue;
  /** Uncontrolled initial `[min, max]` range value. Defaults to `[min, max]`. */
  defaultValue?: HistogramRangeValue;
  /** Minimum bound of the scale. */
  min?: number;
  /** Maximum bound of the scale. */
  max?: number;
  /** Step increment for pointer and keyboard movement. */
  step?: number;
  /** Histogram bar weights from `min` to `max`. */
  histogram?: number[];
  /** Fires on every thumb move with the updated `[min, max]` tuple. */
  onValueChange?: (value: HistogramRangeValue) => void;
  /** Formats a bound value for the min/max labels and `aria-valuetext`. */
  formatValue?: (value: number) => string;
  /** Appends a `+` suffix to the upper label when at `max`. */
  maxPlusSuffix?: boolean;
  /** Accessible label prefix for the two slider thumbs. */
  label?: string;
  /** Total matching places used to derive the count when `placeCount` is not provided. */
  totalPlaces?: number;
  /** Explicit count shown in the CTA button (`Show {count} places`). */
  placeCount?: number;
  /** Custom CTA label formatter. Defaults to `Show {count} places`. */
  formatActionLabel?: (count: number) => string;
  /** Show the CTA button even when the range covers `[min, max]`. */
  alwaysShowAction?: boolean;
  /** Fires when the CTA button is clicked. */
  onShowResults?: (range: HistogramRangeValue, count: number) => void;
  /** Optional custom accent color override for active bars and track fill. Defaults to theme `primary`. */
  accentColor?: string;
  disabled?: boolean;
}

const DEFAULT_HISTOGRAM = [
  2, 3, 2, 4, 3, 6, 4, 8, 7, 17, 25, 23, 33, 36, 51, 37, 46, 47, 52, 34, 41, 43,
  38, 43, 39, 44, 34, 38, 25, 32, 21, 18, 18, 12, 15, 9, 12, 8, 10, 6, 5, 7, 5,
  4, 4, 5,
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function decimals(n: number) {
  const s = String(n);
  return s.includes(".") ? s.split(".")[1].length : 0;
}

export function HistogramRangeSlider({
  title = "See what's in your price range",
  subtitle = "Trip price, includes all fees",
  value,
  defaultValue,
  min = 20,
  max = 250,
  step = 1,
  histogram = DEFAULT_HISTOGRAM,
  onValueChange,
  formatValue = (v) => `$${v.toLocaleString("en-US")}`,
  maxPlusSuffix = true,
  label = "Price range",
  totalPlaces = 120,
  placeCount,
  formatActionLabel = (count) => `Show ${count} places`,
  alwaysShowAction = false,
  onShowResults,
  accentColor,
  disabled = false,
  className,
  ...rest
}: HistogramRangeSliderProps) {
  const [inner, setInner] = React.useState<HistogramRangeValue>(
    () => defaultValue ?? [min, max],
  );
  const vals = value ?? inner;
  const [lo, hi] = vals;

  const trackRef = React.useRef<HTMLDivElement>(null);
  const activeThumbRef = React.useRef<0 | 1 | null>(null);
  const [dragging, setDragging] = React.useState<0 | 1 | null>(null);

  const span = max - min || 1;
  const snap = React.useCallback(
    (raw: number) => {
      const n = Math.round((raw - min) / step) * step + min;
      return clamp(Number(n.toFixed(decimals(step))), min, max);
    },
    [min, max, step],
  );

  const updateThumb = React.useCallback(
    (index: 0 | 1, raw: number) => {
      const lowerBound = index === 1 ? vals[0] : min;
      const upperBound = index === 0 ? vals[1] : max;
      const nextValue = clamp(snap(raw), lowerBound, upperBound);
      if (nextValue === vals[index]) return;
      const next: HistogramRangeValue =
        index === 0 ? [nextValue, vals[1]] : [vals[0], nextValue];
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    },
    [vals, min, max, snap, value, onValueChange],
  );

  const valueFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return min;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    return min + ratio * span;
  };

  const nearestThumb = (raw: number): 0 | 1 => {
    const d0 = Math.abs(raw - vals[0]);
    const d1 = Math.abs(raw - vals[1]);
    return d1 < d0 || (d1 === d0 && raw > vals[1]) ? 1 : 0;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    const raw = valueFromClientX(e.clientX);
    const targetThumb = nearestThumb(raw);
    activeThumbRef.current = targetThumb;
    setDragging(targetThumb);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateThumb(targetThumb, raw);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || activeThumbRef.current === null) return;
    updateThumb(activeThumbRef.current, valueFromClientX(e.clientX));
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeThumbRef.current === null) return;
    activeThumbRef.current = null;
    setDragging(null);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (index: 0 | 1) => (e: React.KeyboardEvent) => {
    if (disabled) return;
    const big = Math.max(step, (max - min) / 10);
    const deltas: Record<string, number> = {
      ArrowRight: step,
      ArrowUp: step,
      ArrowLeft: -step,
      ArrowDown: -step,
      PageUp: big,
      PageDown: -big,
    };
    let next: number | undefined;
    if (e.key in deltas) next = vals[index] + deltas[e.key];
    else if (e.key === "Home") next = min;
    else if (e.key === "End") next = max;
    if (next === undefined) return;
    e.preventDefault();
    updateThumb(index, next);
  };

  const loPct = ((lo - min) / span) * 100;
  const hiPct = ((hi - min) / span) * 100;

  const bars = histogram.length > 0 ? histogram : DEFAULT_HISTOGRAM;
  const peak = Math.max(...bars, 1);
  const totalWeight = bars.reduce((sum, w) => sum + w, 0) || 1;

  const activeWeight = bars.reduce((sum, w, i) => {
    const mid = min + ((i + 0.5) / bars.length) * span;
    return mid >= lo && mid <= hi ? sum + w : sum;
  }, 0);

  const computedCount =
    placeCount ??
    Math.max(1, Math.round((activeWeight / totalWeight) * totalPlaces));
  const isFiltered = lo > min || hi < max;
  const showAction = alwaysShowAction || isFiltered;

  const maxLabel =
    maxPlusSuffix && hi >= max ? `${formatValue(hi)}+` : formatValue(hi);

  return (
    <div
      className={cn(
        "w-full rounded-[1.75rem] bg-card px-7 py-7 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] sm:px-10 sm:py-8",
        disabled && "opacity-60",
        className,
      )}
      {...rest}
    >
      {(title || subtitle) && (
        <div>
          {title && (
            <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-foreground">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="mt-0.5 text-[14px] text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="mx-auto mt-10 w-full max-w-[500px]">
        {/* Histogram bars sit flush on top of the slider track */}
        <div
          className="flex h-[88px] items-end gap-[3px]"
          aria-hidden="true"
        >
          {bars.map((count, i) => {
            const mid = min + ((i + 0.5) / bars.length) * span;
            const active = mid >= lo && mid <= hi;
            const heightPct = Math.max(4, (count / peak) * 100);
            return (
              <span
                key={i}
                className={cn(
                  "flex-1 rounded-t-[2px] transition-colors duration-150",
                  active ? !accentColor && "bg-primary" : "bg-muted",
                )}
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: active ? accentColor : undefined,
                }}
              />
            );
          })}
        </div>

        {/* Interactive track and dual circular thumbs */}
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={cn(
            "relative flex h-6 touch-none select-none items-center -mt-[11px]",
            disabled ? "cursor-not-allowed" : "cursor-pointer",
          )}
        >
          <div className="relative h-[2px] w-full bg-muted">
            <div
              className={cn("absolute inset-y-0", !accentColor && "bg-primary")}
              style={{
                left: `${loPct}%`,
                width: `${Math.max(0, hiPct - loPct)}%`,
                backgroundColor: accentColor,
              }}
            />
          </div>

          {([0, 1] as const).map((i) => {
            const pct = i === 0 ? loPct : hiPct;
            const val = vals[i];
            const thumbAriaText =
              i === 1 && maxPlusSuffix && val >= max
                ? `${formatValue(val)}+`
                : formatValue(val);
            return (
              <div
                key={i}
                role="slider"
                tabIndex={disabled ? -1 : 0}
                aria-label={`${label} ${i === 0 ? "minimum" : "maximum"}`}
                aria-valuemin={i === 1 ? lo : min}
                aria-valuemax={i === 0 ? hi : max}
                aria-valuenow={val}
                aria-valuetext={thumbAriaText}
                aria-disabled={disabled || undefined}
                onKeyDown={onKeyDown(i)}
                onPointerDown={(e) => {
                  if (disabled || e.button !== 0) return;
                  e.stopPropagation();
                  activeThumbRef.current = i;
                  setDragging(i);
                  trackRef.current?.setPointerCapture(e.pointerId);
                }}
                style={{ left: `${pct}%` }}
                className={cn(
                  "absolute top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.16),0_0_0_1px_rgba(0,0,0,0.06)] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  dragging === i ? "z-20 scale-105" : "z-10 hover:scale-105",
                )}
              />
            );
          })}
        </div>

        {/* Min / Max readout labels */}
        <div className="mt-2.5 flex items-center justify-between text-[13px] font-medium tabular-nums text-foreground">
          <span>{formatValue(lo)}</span>
          <span>{maxLabel}</span>
        </div>

        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            showAction ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
          aria-hidden={!showAction}
        >
          <div className="overflow-hidden">
            <div className="flex justify-center pt-6 pb-1">
              <Button
                type="button"
                variant="scenic-primary"
                disabled={disabled || !showAction}
                tabIndex={showAction ? 0 : -1}
                onClick={() => onShowResults?.([lo, hi], computedCount)}
              >
                {formatActionLabel(computedCount)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HistogramRangeSlider;
