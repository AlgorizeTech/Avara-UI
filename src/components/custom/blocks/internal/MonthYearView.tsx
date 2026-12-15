"use client";

import { useLayoutEffect, useMemo, useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import {
  ActivePill,
  FOCUS,
  HOVER_PILL,
  PILL_SHADOW,
  SOFT,
  useActivePill,
} from "@/components/custom/ui/date-picker-kit";

// ==========================================
// Year scroller: a long column that glides to the year you pick, with a sliding
// pill on the active year and soft edges where it fades out.
// ==========================================

const YEAR_MIN = 1900;
const YEAR_MAX = 2100;

export function YearColumn({
  year,
  min,
  max,
  onPick,
}: {
  year: number;
  min: number;
  max: number;
  onPick: (year: number) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const placed = useRef(false);
  const refocus = useRef(false);
  const hover = useHoverPill<HTMLDivElement>();
  const pill = useActivePill(String(year), "years");
  const years = useMemo(
    () => Array.from({ length: Math.max(0, max - min + 1) }, (_, i) => min + i),
    [min, max],
  );

  // Centre the active year: at once when the list opens, smoothly after that.
  useLayoutEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !item) return;
    const top = item.offsetTop - list.clientHeight / 2 + item.offsetHeight / 2;
    list.scrollTo({ top, behavior: placed.current && !prefersReducedMotion() ? "smooth" : "auto" });
    placed.current = true;
    if (refocus.current) {
      refocus.current = false;
      item.focus({ preventScroll: true });
    }
  }, [year]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowUp: -1, ArrowDown: 1, PageUp: -10, PageDown: 10 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = Math.min(max, Math.max(min, year + step));
    if (next === year) return;
    refocus.current = true;
    onPick(next);
  };

  return (
    <div
      ref={listRef}
      aria-label="Years"
      onKeyDown={onKey}
      className={cn(
        "h-full w-[4.25rem] shrink-0 overscroll-contain [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-20",
        "[mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)]",
      )}
    >
      <div {...hover.containerProps} className="relative py-[40%]">
        <span ref={hover.pillRef} aria-hidden className={HOVER_PILL} />
        <ActivePill box={pill.box} className={cn("bg-foreground/[0.08]", PILL_SHADOW)} />
        {years.map((y) => {
          const active = y === year;
          return (
            <button
              key={y}
              ref={pill.register(String(y))}
              type="button"
              data-pill=""
              aria-current={active ? "true" : undefined}
              tabIndex={active ? 0 : -1}
              onClick={() => onPick(y)}
              className={cn(
                "relative z-10 grid h-9 w-full cursor-pointer place-items-center rounded-full text-xs tabular-nums sm:text-sm",
                "transition-[color,transform] duration-500 active:scale-[0.98]",
                SOFT,
                FOCUS,
                active ? "font-semibold text-foreground" : "font-medium text-muted-foreground hover:text-foreground",
              )}
            >
              {y}
            </button>
          );
        })}
      </div>
    </div>
  );
}


// ==========================================
// The month and year jump view: a year scroller beside a 3 x 4 month grid. Both
// date pickers show it in place of the day grid when the title is pressed.
// ==========================================

export interface MonthYearViewProps {
  /** The year and month (0 to 11) that are on show. */
  year: number;
  month: number;
  /** Earliest and latest selectable day, already normalised to the start of a day. */
  min?: Date;
  max?: Date;
  locale: string;
  /** Holds the height of the day grid it replaces, so the card never changes size. */
  height?: number;
  onPickYear: (year: number) => void;
  onPickMonth: (month: number) => void;
}

export function MonthYearView({ year, month, min, max, locale, height, onPickYear, onPickMonth }: MonthYearViewProps) {
  const hover = useHoverPill<HTMLDivElement>();
  const pill = useActivePill(String(month), `months-${year}`);
  const names = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { month: "short" });
    return Array.from({ length: 12 }, (_, m) => f.format(new Date(year, m, 1)));
  }, [locale, year]);

  return (
    <div className="flex gap-2" style={{ height }}>
      <YearColumn year={year} min={min?.getFullYear() ?? YEAR_MIN} max={max?.getFullYear() ?? YEAR_MAX} onPick={onPickYear} />
      <div
        {...hover.containerProps}
        role="group"
        aria-label="Months"
        className="relative grid h-full min-w-0 flex-1 grid-cols-3 grid-rows-4 place-items-center"
      >
        <span ref={hover.pillRef} aria-hidden className={HOVER_PILL} />
        <ActivePill box={pill.box} className={cn("bg-primary", PILL_SHADOW)} />
        {names.map((name, m) => {
          const first = new Date(year, m, 1);
          const last = new Date(year, m + 1, 0);
          const ok = (!min || last >= min) && (!max || first <= max);
          const active = month === m;
          return (
            <button
              key={m}
              ref={pill.register(String(m))}
              type="button"
              data-pill={ok ? "" : undefined}
              aria-disabled={!ok}
              aria-pressed={active}
              onClick={() => ok && onPickMonth(m)}
              className={cn(
                "relative z-10 h-11 w-full cursor-pointer rounded-full text-xs font-medium sm:text-sm",
                "transition-[color,transform] duration-500 active:scale-[0.98]",
                SOFT,
                FOCUS,
                active ? "text-primary-foreground" : "text-foreground",
                !ok && "cursor-not-allowed text-muted-foreground opacity-45",
              )}
            >
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
