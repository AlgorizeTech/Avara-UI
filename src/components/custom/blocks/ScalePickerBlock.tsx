"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { FOCUS, SETTLE, TRAY, WELL, getThemeStyles } from "./counter-theme";
import { ROLL_KEYFRAMES, Roll } from "./counter-roll";

const TICK_GAP = 14;

// One deliberate scroll moves the picker one notch, however long the wheel
// keeps firing. Wheel and trackpad events arrive in very different sizes, so:
// - an event of NOTCH px or more (a mouse notch, or the hard part of a swipe)
//   steps once, then waits STEP_GAP ms, so a big scroll reads one number at a time;
// - small events (a trackpad's fine deltas and its momentum tail) have to add up
//   to NOTCH for the first step and to FINE_REPEAT for each one after it, so a
//   light flick is one step, not two or three;
// - IDLE ms without an event ends the gesture.
const NOTCH = 80;
const FINE_REPEAT = 240;
const STEP_GAP = 70;
const IDLE = 150;

/** Pixels for a wheel event, whatever unit the device reports in. */
const wheelPixels = (e: WheelEvent) => {
  const dy = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  return e.deltaMode === 1 ? dy * 16 : e.deltaMode === 2 ? dy * 400 : dy;
};

export interface ScalePickerProps {
  /** A theme name, a hex code or `inherit`. */
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | "inherit" | (string & {});
  label?: string;
  /** The unit under the figure, e.g. "years old". */
  suffix?: string;
  initialValue?: number;
  min?: number;
  max?: number;
  /** Fires with the new figure each time it changes. */
  onChange?: (value: number) => void;
}

export function ScalePicker({
  color = "primary",
  label,
  suffix,
  initialValue = 50,
  min = 0,
  max = 100,
  onChange,
}: ScalePickerProps) {
  const { theme, style } = getThemeStyles(color);
  const start = Math.min(max, Math.max(min, initialValue));
  const [value, setValue] = useState(start);
  const [dir, setDir] = useState<1 | -1>(1);
  const valueRef = useRef(start);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });
  const rulerRef = useRef<HTMLDivElement>(null);
  const wheel = useRef({ sum: 0, at: 0, last: 0, fresh: true });
  const drag = useRef<{ x: number; rest: number } | null>(null);

  const move = (by: number) => {
    const next = Math.min(max, Math.max(min, valueRef.current + by));
    if (next === valueRef.current) return;
    setDir(next > valueRef.current ? 1 : -1);
    valueRef.current = next;
    setValue(next);
    onChangeRef.current?.(next);
  };

  // Scrolling down raises the figure and scrolling up lowers it. The page only
  // scrolls on once the picker hits an end, so it never traps the wheel.
  // Registered by hand because React's wheel handler is passive.
  useEffect(() => {
    const el = rulerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const dy = wheelPixels(e);
      const w = wheel.current;
      const stuck = (dy > 0 && valueRef.current >= max) || (dy < 0 && valueRef.current <= min);
      if (dy === 0 || stuck) {
        w.sum = 0;
        w.fresh = true;
        return;
      }
      e.preventDefault();
      const now = e.timeStamp;
      if (now - w.at > IDLE || Math.sign(dy) !== Math.sign(w.sum || dy)) {
        w.sum = 0;
        w.fresh = true;
      }
      w.at = now;

      const step = () => {
        w.last = now;
        w.sum = 0;
        w.fresh = false;
        move(Math.sign(dy));
      };
      if (Math.abs(dy) >= NOTCH) {
        if (now - w.last >= STEP_GAP) step();
        return;
      }
      w.sum += dy;
      if (Math.abs(w.sum) >= (w.fresh ? NOTCH : FINE_REPEAT) && now - w.last >= STEP_GAP) step();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, max]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: 1,
      ArrowUp: 1,
      ArrowLeft: -1,
      ArrowDown: -1,
      PageUp: 10,
      PageDown: -10,
    };
    if (e.key === "Home") move(min - valueRef.current);
    else if (e.key === "End") move(max - valueRef.current);
    else if (keys[e.key]) move(keys[e.key]!);
    else return;
    e.preventDefault();
  };

  const count = max - min + 1;
  return (
    <div
      className={cn("w-full max-w-md select-none rounded-[1.75rem] px-6 pb-5 pt-7 text-center", TRAY)}
      style={style}
    >
      <style>{ROLL_KEYFRAMES}</style>
      {label && <p className="text-lg font-medium text-foreground">{label}</p>}
      <div
        role="status"
        aria-live="polite"
        className="mt-3 inline-flex select-none justify-center text-7xl font-semibold leading-none tracking-[-0.05em] text-foreground"
      >
        <Roll text={String(value)} dir={dir} />
      </div>
      {suffix && <p className="mt-2 text-sm text-muted-foreground">{suffix}</p>}
      <div
        ref={rulerRef}
        role="slider"
        tabIndex={0}
        aria-label={label ?? "Value"}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={suffix ? `${value} ${suffix}` : String(value)}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, rest: 0 };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          // The scale follows the pointer, so dragging left raises the figure.
          d.rest += (d.x - e.clientX) / TICK_GAP;
          d.x = e.clientX;
          const whole = Math.trunc(d.rest);
          if (whole) {
            d.rest -= whole;
            move(whole);
          }
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        className={cn(
          "relative mt-5 h-[4.5rem] cursor-grab touch-pan-y overflow-hidden rounded-[1.25rem] active:cursor-grabbing",
          WELL,
          FOCUS,
        )}
        style={{
          maskImage: "linear-gradient(to right, transparent, #000 20%, #000 80%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 20%, #000 80%, transparent)",
        }}
      >
        <div
          aria-hidden
          className={cn(
            "absolute left-1/2 top-0 h-full transition-transform duration-300 motion-reduce:transition-none",
            SETTLE,
          )}
          style={{
            width: count * TICK_GAP,
            transform: `translateX(${-((value - min) * TICK_GAP + TICK_GAP / 2)}px)`,
          }}
        >
          {Array.from({ length: count }, (_, i) => {
            const n = min + i;
            const tall = n % 10 === 0;
            const mid = n % 5 === 0;
            return (
              <span
                key={n}
                className="absolute top-0 flex h-full flex-col items-center"
                style={{ left: i * TICK_GAP, width: TICK_GAP }}
              >
                <span
                  className={cn(
                    "mt-3 w-px rounded-full bg-foreground",
                    tall ? "h-9 opacity-40" : mid ? "h-6 opacity-30" : "h-4 opacity-20",
                  )}
                />
                {tall && (
                  <span className="mt-1 text-xs font-medium tabular-nums text-muted-foreground">
                    {n}
                  </span>
                )}
              </span>
            );
          })}
        </div>
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full",
            theme.bg,
          )}
        >
          <span className={cn("absolute -top-px left-1/2 size-2.5 -translate-x-1/2 rounded-full", theme.bg)} />
        </span>
      </div>
    </div>
  );
}
