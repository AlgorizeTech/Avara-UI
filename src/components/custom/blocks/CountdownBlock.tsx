"use client";

import { cn } from "@/lib/utils";
import { ClockIcon } from "@/components/custom/ui/animated-icons";
import { useEffect, useState } from "react";
import { CAPTION, TRAY, WELL, getThemeStyles } from "./counter-theme";
import { ROLL_KEYFRAMES, Roll } from "./counter-roll";

type Remaining = { d: number; h: number; m: number; s: number };

function remainingUntil(target: number): Remaining | null {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

/**
 * Ticks once a second. `undefined` until the first client tick, so the server
 * and the first client paint agree; `null` once the date has passed. With no
 * date it counts down three days from mount.
 */
function useCountdown(targetDate?: string | number | Date) {
  const target = targetDate === undefined ? undefined : new Date(targetDate).getTime();
  const [left, setLeft] = useState<Remaining | null | undefined>(undefined);

  useEffect(() => {
    const at = target ?? Date.now() + 3 * 24 * 60 * 60 * 1000;
    const tick = () => setLeft(remainingUntil(at));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return left;
}

const two = (value: number | null) => (value === null ? "--" : String(value).padStart(2, "0"));

/**
 * Defined at module scope on purpose: declared inside Countdown it would be a
 * new component type on every tick, remounting every figure each second.
 */
function TimeCell({
  value,
  unit,
  themeText,
}: {
  value: number | null;
  unit: string;
  themeText: string;
}) {
  return (
    <div
      className={cn(
        "flex w-[4.25rem] flex-col items-center gap-1.5 rounded-[1.25rem] py-3.5 sm:w-24 sm:py-4",
        WELL,
      )}
    >
      <Roll
        text={two(value)}
        className={cn("text-3xl font-semibold leading-none tracking-[-0.04em] sm:text-4xl", themeText)}
      />
      <span className="text-[11px] font-medium text-muted-foreground">{unit}</span>
    </div>
  );
}

/** One compact tile of the slide countdown, for sitting on a coloured ground. */
function SlideFigure({
  value,
  unit,
  themeText,
}: {
  value: number | null;
  unit: string;
  themeText: string;
}) {
  return (
    <div className="flex min-w-[3.75rem] flex-col items-center rounded-[1.25rem] bg-foreground/[0.06] px-3 py-2.5">
      <Roll
        text={two(value)}
        className={cn("text-[1.5rem] font-semibold leading-[1.75rem] tracking-[-0.03em]", themeText)}
      />
      <span className="mt-1 text-[11px] font-medium opacity-55">{unit}</span>
    </div>
  );
}

export interface CountdownProps {
  /** `default` is a tray with one cell per unit; `slide` is compact tiles for a coloured ground. */
  variant?: "default" | "slide";
  /** A theme name, a hex code or `inherit`. */
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | "inherit" | (string & {});
  label?: string;
  /** When it reaches zero: a Date, an ISO string or a timestamp. Defaults to three days from mount. */
  targetDate?: Date | string | number;
  /** What the label becomes once the date has passed. */
  doneLabel?: string;
}

export function Countdown({
  variant = "default",
  color = "primary",
  label,
  targetDate,
  doneLabel = "Time's up",
}: CountdownProps) {
  const { theme, style } = getThemeStyles(color);
  const left = useCountdown(targetDate);
  const over = left === null;
  const caption = over ? doneLabel : label;
  const units = [
    ["days", left?.d],
    ["hours", left?.h],
    ["minutes", left?.m],
    ["seconds", left?.s],
  ] as const;

  if (variant === "slide") {
    return (
      <div className="flex flex-col items-center" style={style}>
        <style>{ROLL_KEYFRAMES}</style>
        {caption && <p className="mb-3 text-[13px] font-medium opacity-60">{caption}</p>}
        {!over && (
          <div className="flex items-center gap-2" role="timer" aria-live="off">
            {units.map(([unit, value]) => (
              <SlideFigure key={unit} themeText={theme.text} value={value ?? null} unit={unit} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn("flex flex-col items-center gap-4 rounded-[1.75rem] p-4 sm:p-5", TRAY)}
      style={style}
    >
      <style>{ROLL_KEYFRAMES}</style>
      {caption && (
        <div className={cn("inline-flex items-center gap-2 rounded-full px-3.5 py-1.5", CAPTION, WELL)}>
          <ClockIcon className={cn("size-3.5", theme.text)} />
          {caption}
        </div>
      )}
      {!over && (
        <div className="flex gap-2 sm:gap-2.5" role="timer" aria-live="off">
          {units.map(([unit, value]) => (
            <TimeCell key={unit} themeText={theme.text} value={value ?? null} unit={unit} />
          ))}
        </div>
      )}
    </div>
  );
}
