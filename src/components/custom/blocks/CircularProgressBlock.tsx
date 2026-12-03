"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { CAPTION, TRAY, WELL, getThemeStyles } from "./counter-theme";

/** GSAP's `power3.out`. */
const power3Out = (p: number) => 1 - Math.pow(1 - p, 4);

/**
 * Tweens 0 → `to` over `duration` ms on requestAnimationFrame, calling
 * `onUpdate` every frame with the eased value. Returns a cancel function.
 */
function tweenNumber(to: number, duration: number, onUpdate: (value: number) => void) {
  const start = performance.now();
  let frame = requestAnimationFrame(function tick(now) {
    const p = Math.min(Math.max((now - start) / duration, 0), 1);
    onUpdate(power3Out(p) * to);
    if (p < 1) frame = requestAnimationFrame(tick);
  });
  return () => cancelAnimationFrame(frame);
}

export interface CircularProgressProps {
  /** A theme name, a hex code or `inherit`. */
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | "inherit" | (string & {});
  label?: string;
  /** A percentage, clamped to 0–100 for the ring. */
  value?: number;
  /** Shown beside the figure, e.g. "%". */
  suffix?: string;
}

export function CircularProgress({
  color = "primary",
  label,
  value = 100,
  suffix,
}: CircularProgressProps) {
  const { theme, style } = getThemeStyles(color);
  const [displayVal, setDisplayVal] = useState(0);
  const circleRef = useRef<SVGCircleElement>(null);
  const size = 168;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  useEffect(() => {
    return tweenNumber(value, 2500, (val) => {
      setDisplayVal(Math.floor(val));
      if (circleRef.current) {
        const percent = Math.min(100, Math.max(0, val));
        const offset = circumference - (percent / 100) * circumference;
        circleRef.current.style.strokeDashoffset = offset.toString();
      }
    });
  }, [value, circumference]);

  return (
    <div className={cn("flex flex-col items-center gap-5 rounded-[1.75rem] p-7", TRAY)} style={style}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="absolute inset-0 rotate-[-90deg]" width={size} height={size} aria-hidden>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="fill-none stroke-foreground/[0.07]"
            strokeWidth={strokeWidth}
          />
          <circle
            ref={circleRef}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className={cn("fill-none", theme.fill)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
          />
        </svg>
        <div
          className={cn("absolute flex items-center justify-center rounded-full text-foreground", WELL)}
          style={{ inset: strokeWidth + 12 }}
        >
          <span className="text-4xl font-semibold leading-none tracking-[-0.04em] tabular-nums">
            {displayVal}
            {suffix && <span className="ml-0.5 text-lg font-medium text-muted-foreground">{suffix}</span>}
          </span>
        </div>
      </div>
      {label && <span className={CAPTION}>{label}</span>}
    </div>
  );
}
