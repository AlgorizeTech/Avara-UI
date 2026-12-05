"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ActivePill,
  FOCUS,
  HOVER_PILL,
  PILL_SHADOW,
  SOFT,
  WELL,
  addDays,
  addMonths,
  dayKey,
  enter,
  isSameDay,
  isSameMonth,
  startOfDay,
  useActivePill,
  useSwapIn,
} from "./date-picker-kit";

// ==========================================
// The calendar surface: a month grid, a month / year jump view
// and an optional time row. It owns no open / close behaviour, so the same panel
// sits inside the popover or inline on the page.
// ==========================================

export type DatePickerTimeFormat = "12h" | "24h";

export interface DatePickerPanelProps {
  value: Date | null;
  onChange: (date: Date) => void;
  /** Shown as a full-width button under the time row (popover with `showTime`). */
  onDone?: () => void;
  /** Closes the popover after a day is picked (no `showTime`). */
  onPick?: () => void;
  /** Earliest and latest selectable day, already normalised to the start of a day. */
  min?: Date;
  max?: Date;
  weekStartsOn: 0 | 1;
  locale: string;
  showTime: boolean;
  timeFormat: DatePickerTimeFormat;
  minuteStep: number;
  /** True while the panel is on screen; turning it on replays the arrival and resets the view. */
  open: boolean;
  /** Receives focus when the popover opens. */
  focusOnOpen?: boolean;
  className?: string;
}

const NAV_BUTTON = cn(
  "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground",
  "transition-[color,background-color,transform] duration-500 hover:bg-foreground/[0.06] hover:text-foreground",
  "active:scale-[0.98] sm:size-9",
  SOFT,
  FOCUS,
);

export function DatePickerPanel({
  value,
  onChange,
  onDone,
  onPick,
  min,
  max,
  weekStartsOn,
  locale,
  showTime,
  timeFormat,
  minuteStep,
  open,
  focusOnOpen = false,
  className,
}: DatePickerPanelProps) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [view, setView] = useState(() => startOfDay(value ?? today));
  const [focusDay, setFocusDay] = useState(() => startOfDay(value ?? today));
  const [mode, setMode] = useState<"days" | "months">("days");
  const [direction, setDirection] = useState(1);
  const [stageH, setStageH] = useState<number>();
  const panelRef = useRef<HTMLDivElement>(null);
  const wantFocus = useRef(false);

  const enabled = (d: Date) => (!min || d >= min) && (!max || d <= max);

  // Format helpers (Intl only, no date library).
  const fmt = useMemo(
    () => ({
      title: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
      titleShort: new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }),
      month: new Intl.DateTimeFormat(locale, { month: "short" }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: "full" }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: "narrow" }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: "long" }),
    }),
    [locale],
  );

  const weekdays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        // 4 Jan 2026 is a Sunday.
        const d = new Date(2026, 0, 4 + ((i + weekStartsOn) % 7));
        return { short: fmt.weekday.format(d), long: fmt.weekdayLong.format(d) };
      }),
    [fmt, weekStartsOn],
  );

  const cells = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const lead = (first.getDay() - weekStartsOn + 7) % 7;
    const length = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    // Always 42 cells, so the card keeps one height from month to month.
    return Array.from({ length: 42 }, (_, i) => {
      const n = i - lead + 1;
      return n >= 1 && n <= length ? new Date(view.getFullYear(), view.getMonth(), n) : null;
    });
  }, [view, weekStartsOn]);

  const goToMonth = (next: Date, focus = false) => {
    const target = new Date(next.getFullYear(), next.getMonth(), 1);
    setDirection(target > view ? 1 : -1);
    setView(target);
    wantFocus.current = focus;
  };

  // Reset to the selected day (or today) each time the panel opens.
  useEffect(() => {
    if (!open) return;
    const start = startOfDay(value ?? today);
    setView(new Date(start.getFullYear(), start.getMonth(), 1));
    setFocusDay(start);
    setMode("days");
    wantFocus.current = focusOnOpen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Follow the value when it is changed from outside (a preset, a controlled reset).
  useEffect(() => {
    if (!value || isSameMonth(value, view)) return;
    goToMonth(value);
    setFocusDay(startOfDay(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Arrival: every part blurs in top to bottom each time the panel opens.
  useEffect(() => {
    if (!open || !panelRef.current) return;
    panelRef.current
      .querySelectorAll("[data-arrive]")
      .forEach((el, i) => enter(el, { y: 12, delay: 100 + i * 40, duration: 420 }));
  }, [open]);

  // Move DOM focus to the focused day after keyboard navigation or opening.
  useEffect(() => {
    if (!wantFocus.current || mode !== "days") return;
    const frame = requestAnimationFrame(() => {
      const el = panelRef.current?.querySelector<HTMLElement>(`[data-day="${dayKey(focusDay)}"]`);
      if (!el) return;
      wantFocus.current = false;
      el.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  });

  const body = useSwapIn<HTMLDivElement>(`${mode}-${view.getTime()}`, mode === "days" ? direction * 16 : 0, mode === "days" ? 0 : 8);
  const title = useSwapIn<HTMLSpanElement>(view.getTime(), 0, 6);

  const dayHover = useHoverPill<HTMLDivElement>();
  const monthHover = useHoverPill<HTMLDivElement>();
  const selectedDay = value && isSameMonth(value, view) ? dayKey(value) : null;
  const dayPill = useActivePill(selectedDay, `${mode}-${view.getFullYear()}-${view.getMonth()}`);
  const monthPill = useActivePill(mode === "months" ? String(view.getMonth()) : null, `months-${mode}`);

  const toggleMode = () => {
    // Hold the days page's height so the month and year view never changes the card's size.
    if (mode === "days") setStageH(body.current?.offsetHeight);
    setMode((m) => (m === "days" ? "months" : "days"));
  };
  const pickYear = (y: number) => {
    setDirection(y >= view.getFullYear() ? 1 : -1);
    setView(new Date(y, view.getMonth(), 1));
  };

  const pick = (day: Date) => {
    if (!enabled(day)) return;
    const next = new Date(day);
    if (showTime) {
      // Keep the time already chosen; a first pick starts at 9:00.
      next.setHours(value ? value.getHours() : 9, value ? value.getMinutes() : 0, 0, 0);
    }
    setFocusDay(day);
    onChange(next);
    if (!showTime) onPick?.();
  };

  const onGridKey = (e: KeyboardEvent) => {
    const steps: Record<string, Date> = {
      ArrowLeft: addDays(focusDay, -1),
      ArrowRight: addDays(focusDay, 1),
      ArrowUp: addDays(focusDay, -7),
      ArrowDown: addDays(focusDay, 7),
      PageUp: addMonths(focusDay, e.shiftKey ? -12 : -1),
      PageDown: addMonths(focusDay, e.shiftKey ? 12 : 1),
      Home: addDays(focusDay, -((focusDay.getDay() - weekStartsOn + 7) % 7)),
      End: addDays(focusDay, 6 - ((focusDay.getDay() - weekStartsOn + 7) % 7)),
    };
    const next = steps[e.key];
    if (!next) return;
    e.preventDefault();
    setFocusDay(next);
    if (!isSameMonth(next, view)) goToMonth(next, true);
    else wantFocus.current = true;
  };

  const tabKey = isSameMonth(focusDay, view)
    ? dayKey(focusDay)
    : dayKey(new Date(view.getFullYear(), view.getMonth(), 1));

  const stepYear = (n: number) => pickYear(view.getFullYear() + n);

  return (
    <div ref={panelRef} className={cn("flex w-full flex-col sm:mx-auto sm:w-fit sm:flex-row", className)}>
      <div className="min-w-0 p-3 sm:w-80 sm:shrink-0 sm:p-4">
      <div data-arrive className="flex items-center justify-between gap-1">
        <button
          type="button"
          aria-label={mode === "days" ? "Previous month" : "Previous year"}
          onClick={() => (mode === "days" ? goToMonth(addMonths(view, -1)) : stepYear(-1))}
          className={NAV_BUTTON}
        >
          <ChevronLeftIcon className="size-4" />
        </button>
        <button
          type="button"
          aria-live="polite"
          aria-label={`${fmt.title.format(view)}. ${mode === "days" ? "Choose month and year" : "Back to days"}`}
          aria-expanded={mode === "months"}
          onClick={toggleMode}
          className={cn(
            "group flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-sm font-medium text-foreground sm:h-9",
            "transition-[background-color,transform] duration-500 hover:bg-foreground/[0.06] active:scale-[0.98]",
            SOFT,
            FOCUS,
          )}
        >
          <span ref={title}>
            <span className="sm:hidden">{fmt.titleShort.format(view)}</span>
            <span className="hidden sm:inline">{fmt.title.format(view)}</span>
          </span>
          <ChevronDownIcon
            className={cn(
              "size-3.5 text-muted-foreground transition-transform duration-500",
              SOFT,
              mode === "months" && "rotate-180",
            )}
          />
        </button>
        <button
          type="button"
          aria-label={mode === "days" ? "Next month" : "Next year"}
          onClick={() => (mode === "days" ? goToMonth(addMonths(view, 1)) : stepYear(1))}
          className={NAV_BUTTON}
        >
          <ChevronRightIcon className="size-4" />
        </button>
      </div>

      <div data-arrive className="mt-2 sm:mt-3">
        <div ref={body}>
          {mode === "days" ? (
            <>
              <div className="grid grid-cols-7" aria-hidden>
                {weekdays.map((w, i) => (
                  <span
                    key={i}
                    title={w.long}
                    className="grid h-7 place-items-center text-[11px] font-medium text-muted-foreground sm:h-8 sm:text-xs"
                  >
                    {w.short}
                  </span>
                ))}
              </div>
              <div
                {...dayHover.containerProps}
                role="group"
                aria-label={fmt.title.format(view)}
                onKeyDown={onGridKey}
                className="relative grid grid-cols-7"
              >
                <span ref={dayHover.pillRef} aria-hidden className={HOVER_PILL} />
                <ActivePill box={dayPill.box} className={cn("bg-primary", PILL_SHADOW)} />
                {cells.map((day, i) => {
                  if (!day) return <span key={i} aria-hidden className="aspect-square" />;
                  const key = dayKey(day);
                  const ok = enabled(day);
                  const selected = !!value && isSameDay(day, value);
                  const isToday = isSameDay(day, today);
                  return (
                    <button
                      key={key}
                      ref={dayPill.register(key)}
                      type="button"
                      data-day={key}
                      data-pill={ok ? "" : undefined}
                      tabIndex={key === tabKey ? 0 : -1}
                      aria-label={fmt.full.format(day)}
                      aria-pressed={selected}
                      aria-disabled={!ok}
                      aria-current={isToday ? "date" : undefined}
                      onClick={() => pick(day)}
                      onFocus={() => setFocusDay((prev) => (isSameDay(prev, day) ? prev : day))}
                      className={cn(
                        "relative z-10 grid aspect-square w-full cursor-pointer place-items-center rounded-full text-xs tabular-nums sm:text-sm",
                        "transition-[color,transform] duration-500 active:scale-[0.98]",
                        SOFT,
                        FOCUS,
                        selected
                          ? "font-semibold text-primary-foreground"
                          : "font-medium text-foreground",
                        !ok && "cursor-not-allowed text-muted-foreground opacity-45 line-through decoration-[0.5px]",
                      )}
                    >
                      {day.getDate()}
                      {isToday && (
                        <span
                          aria-hidden
                          className={cn(
                            "absolute bottom-[18%] size-1 rounded-full transition-colors duration-500",
                            selected ? "bg-primary-foreground" : "bg-primary",
                          )}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="flex gap-2" style={{ height: stageH }}>
              <YearColumn
                year={view.getFullYear()}
                min={min?.getFullYear() ?? YEAR_MIN}
                max={max?.getFullYear() ?? YEAR_MAX}
                onPick={pickYear}
              />
              <div
                {...monthHover.containerProps}
                role="group"
                aria-label="Months"
                className="relative grid h-full min-w-0 flex-1 grid-cols-3 grid-rows-4 place-items-center"
              >
                <span ref={monthHover.pillRef} aria-hidden className={HOVER_PILL} />
                <ActivePill box={monthPill.box} className={cn("bg-primary", PILL_SHADOW)} />
                {Array.from({ length: 12 }, (_, m) => {
                  const first = new Date(view.getFullYear(), m, 1);
                  const last = new Date(view.getFullYear(), m + 1, 0);
                  const ok = (!min || last >= min) && (!max || first <= max);
                  const active = view.getMonth() === m;
                  return (
                    <button
                      key={m}
                      ref={monthPill.register(String(m))}
                      type="button"
                      data-pill={ok ? "" : undefined}
                      aria-disabled={!ok}
                      aria-pressed={active}
                      onClick={() => {
                        if (!ok) return;
                        setFocusDay(first);
                        goToMonth(first);
                        setMode("days");
                      }}
                      className={cn(
                        "relative z-10 h-11 w-full cursor-pointer rounded-full text-xs font-medium sm:text-sm",
                        "transition-[color,transform] duration-500 active:scale-[0.98]",
                        SOFT,
                        FOCUS,
                        active ? "text-primary-foreground" : "text-foreground",
                        !ok && "cursor-not-allowed text-muted-foreground opacity-45",
                      )}
                    >
                      {fmt.month.format(first)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      </div>

      {showTime && (
        <TimeRail
          value={value}
          onChange={onChange}
          onDone={onDone}
          format={timeFormat}
          step={minuteStep}
        />
      )}
    </div>
  );
}

// ==========================================
// Year scroller: a long column that glides to the year you pick, with a sliding
// pill on the active year and soft edges where it fades out.
// ==========================================

const YEAR_MIN = 1900;
const YEAR_MAX = 2100;

function YearColumn({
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
// Time rail: once a day is picked it unfolds beside the calendar (below it on a
// phone) with hour and minute steppers, an AM / PM switch and Done.
// ==========================================

function TimeRail({
  value,
  onChange,
  onDone,
  format,
  step,
}: {
  value: Date | null;
  onChange: (date: Date) => void;
  onDone?: () => void;
  format: DatePickerTimeFormat;
  step: number;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const shown = !!value;
  const h24 = value ? value.getHours() : 9;
  const minute = value ? value.getMinutes() : 0;
  const pm = h24 >= 12;
  const twelve = format === "12h";
  const shownHour = twelve ? h24 % 12 || 12 : h24;
  const hourSwap = useSwapIn<HTMLSpanElement>(shownHour, 0, 6);
  const minuteSwap = useSwapIn<HTMLSpanElement>(minute, 0, 6);
  const meridiem = useActivePill(value ? (pm ? "pm" : "am") : null, "meridiem");
  const meridiemHover = useHoverPill<HTMLDivElement>();

  // The parts blur in one after another as the rail unfolds.
  useEffect(() => {
    if (!shown) return;
    railRef.current
      ?.querySelectorAll("[data-rail]")
      .forEach((el, i) => enter(el, { x: -14, y: 0, delay: 200 + i * 45, duration: 420 }));
  }, [shown]);

  const set = (h: number, m: number) => {
    if (!value) return;
    const next = new Date(value);
    next.setHours(h, m, 0, 0);
    onChange(next);
  };
  const stepHour = (n: number) => set((h24 + n + 24) % 24, minute);
  const stepMinute = (n: number) =>
    set(h24, (Math.round(minute / step) * step + n * step + 60) % 60);

  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={cn(
        "grid overflow-hidden transition-[grid-template-rows,width,opacity] duration-700 motion-reduce:transition-none sm:block",
        SOFT,
        shown ? "grid-rows-[1fr] opacity-100 sm:w-48" : "grid-rows-[0fr] opacity-0 sm:w-0",
      )}
    >
      <div ref={railRef} className="min-h-0 sm:h-full sm:w-48">
        <div role="group" aria-label="Time" className="flex h-full flex-col gap-2 p-3 pt-0 sm:p-4 sm:pl-0">
          <p data-rail className="flex items-center gap-1.5 px-1 text-xs text-muted-foreground sm:mt-1">
            <ClockIcon className="size-3.5" />
            Time
          </p>
          <Stepper label="Hour" valueText={String(shownHour).padStart(2, "0")} onStep={stepHour} swapRef={hourSwap} />
          <Stepper label="Minute" valueText={String(minute).padStart(2, "0")} onStep={stepMinute} swapRef={minuteSwap} />
          {twelve && (
            <div
              {...meridiemHover.containerProps}
              data-rail
              role="radiogroup"
              aria-label="AM or PM"
              className={cn("relative flex rounded-full p-1", WELL)}
            >
              <span ref={meridiemHover.pillRef} aria-hidden className={HOVER_PILL} />
              <ActivePill box={meridiem.box} className={cn("bg-card", PILL_SHADOW)} />
              {(["am", "pm"] as const).map((half) => (
                <button
                  key={half}
                  ref={meridiem.register(half)}
                  type="button"
                  role="radio"
                  data-pill=""
                  aria-checked={(half === "pm") === pm}
                  onClick={() => set(half === "pm" ? (h24 % 12) + 12 : h24 % 12, minute)}
                  className={cn(
                    "relative z-10 h-8 flex-1 cursor-pointer rounded-full text-xs font-medium uppercase transition-colors duration-500",
                    SOFT,
                    FOCUS,
                    (half === "pm") === pm ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {half}
                </button>
              ))}
            </div>
          )}
          {onDone && (
            <button
              data-rail
              type="button"
              onClick={onDone}
              className={cn(
                "mt-1 h-11 w-full cursor-pointer rounded-full bg-primary text-sm font-medium text-primary-foreground sm:mt-auto",
                "transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98]",
                SOFT,
                FOCUS,
              )}
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Stepper({
  label,
  valueText,
  onStep,
  swapRef,
}: {
  label: string;
  valueText: string;
  onStep: (n: number) => void;
  swapRef: React.RefObject<HTMLSpanElement | null>;
}) {
  const btn = cn(
    "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground",
    "transition-[color,background-color,transform] duration-500 hover:bg-card hover:text-foreground active:scale-[0.98]",
    SOFT,
    FOCUS,
  );
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    onStep(e.key === "ArrowUp" ? 1 : -1);
  };
  return (
    <div data-rail className={cn("flex items-center justify-between rounded-full p-1", WELL)}>
      <button type="button" aria-label={`Earlier ${label.toLowerCase()}`} onClick={() => onStep(-1)} className={btn}>
        <MinusIcon className="size-3.5" />
      </button>
      <span
        role="spinbutton"
        aria-label={label}
        aria-valuetext={valueText}
        aria-valuenow={Number(valueText)}
        tabIndex={0}
        onKeyDown={onKey}
        className={cn("select-none rounded-md px-2 text-center text-sm font-medium tabular-nums text-foreground", FOCUS)}
      >
        <span ref={swapRef} className="inline-block">
          {valueText}
        </span>
      </span>
      <button type="button" aria-label={`Later ${label.toLowerCase()}`} onClick={() => onStep(1)} className={btn}>
        <PlusIcon className="size-3.5" />
      </button>
    </div>
  );
}
