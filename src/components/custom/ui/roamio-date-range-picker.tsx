"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  CalendarIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ActivePill,
  DATE_PICKER_CSS,
  FIELD_HOVER,
  FOCUS,
  HOVER_PILL,
  PILL_SHADOW,
  SOFT,
  TRAY_SHADOW,
  WELL,
  WELL_ACTIVE,
  addDays,
  addMonths,
  dayKey,
  enter,
  isSameDay,
  startOfDay,
  useActivePill,
  useSwapIn,
} from "@/components/custom/ui/date-picker-kit";

// ==========================================
// A date range picker: one field that opens a soft calendar tray. Pick a start
// and an end; the range fills in as a band, the two ends are pills that glide.
// Or choose a preset.
// ==========================================

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export interface DateRangePreset {
  label: string;
  /** Called when the list renders and when the preset is chosen, so "Today" stays today. */
  range: () => DateRange;
}

export interface DateRangePickerProps {
  /** The selected range. Omit it to let the picker keep its own state. */
  value?: DateRange;
  onChange?: (range: DateRange) => void;
  /** Called once a start and an end are both chosen (or a preset is applied). */
  onComplete?: (range: { from: Date; to: Date }) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  disabled?: boolean;
  /** Greys out every day before today. */
  disablePast?: boolean;
  /** Earliest selectable day (inclusive). With `disablePast`, the later bound wins. */
  minDate?: Date;
  /** Latest selectable day (inclusive). */
  maxDate?: Date;
  /** Months side by side on screens from 768 px up, or stacked vertically when `vertical` is true. Default 2. */
  months?: number;
  /** Stack months vertically (one below another) instead of side by side. */
  vertical?: boolean;
  /**
   * Quick ranges beside the calendar (above it on a phone). `true` gives Today,
   * Yesterday, Last 7 days, Last 30 days, This month and Last month; pass a list
   * for your own, such as "Next weekend".
   */
  presets?: boolean | DateRangePreset[];
  /** A small price or note under each day, such as "$120". Return null for none. */
  getPrice?: (date: Date) => string | number | null;
  /** First day of the week: 1 = Monday (default), 0 = Sunday. */
  weekStartsOn?: 0 | 1;
  /** BCP 47 locale for month, weekday and date names. Default "en-US". */
  locale?: string;
  /** Draws the calendar on the page instead of in a popover. */
  inline?: boolean;
  /** When used with `inline`, omits the outer card surface so it can sit inside another container. */
  bare?: boolean;
  /** Hides the Start / End switcher and Clear button above the calendar. */
  hideHeader?: boolean;
  /** Called when the calendar opens or closes, e.g. to make room for it on the page. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const EMPTY: DateRange = { from: null, to: null };

// ---- Presets ----
const defaultPresets = (): DateRangePreset[] => {
  const day = (offset: number) => addDays(startOfDay(new Date()), offset);
  const now = new Date();
  return [
    { label: "Today", range: () => ({ from: day(0), to: day(0) }) },
    { label: "Yesterday", range: () => ({ from: day(-1), to: day(-1) }) },
    { label: "Last 7 days", range: () => ({ from: day(-6), to: day(0) }) },
    { label: "Last 30 days", range: () => ({ from: day(-29), to: day(0) }) },
    {
      label: "This month",
      range: () => ({
        from: new Date(now.getFullYear(), now.getMonth(), 1),
        to: new Date(now.getFullYear(), now.getMonth() + 1, 0),
      }),
    },
    {
      label: "Last month",
      range: () => ({
        from: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        to: new Date(now.getFullYear(), now.getMonth(), 0),
      }),
    },
  ];
};

// ---- Width lookup, spelled out so Tailwind sees every class ----
// `inline`: the card on the page. `tray`: how far the popover grows past the field.
// `panel`: the cap on the calendar inside the tray.
const SIZES = {
  one: { inline: "max-w-[20rem]", tray: "w-[max(100%,min(20rem,calc(100vw-2rem)))]", panel: "max-w-[20rem]" },
  oneRail: {
    inline: "max-w-[20rem] sm:max-w-[29rem]",
    tray: "max-w-[20rem] sm:w-[min(29rem,calc(100vw-2rem))] sm:max-w-none",
    panel: "max-w-[20rem] sm:max-w-none",
  },
  two: {
    inline: "max-w-[20rem] md:max-w-[39rem]",
    tray: "md:w-[max(100%,min(39rem,calc(100vw-2rem)))]",
    panel: "max-w-[20rem] md:max-w-none",
  },
  twoRail: {
    inline: "max-w-[20rem] sm:max-w-[29rem] md:max-w-[49rem]",
    tray: "sm:w-[max(100%,min(29rem,calc(100vw-2rem)))] md:w-[max(100%,min(49rem,calc(100vw-2rem)))]",
    panel: "max-w-[20rem] sm:max-w-none",
  },
} as const;

/** Local CSS for this picker (the entrance of the range pills and the band), shipped inline. */
const RANGE_CSS = `
@keyframes ui-drp-pop{from{opacity:0;transform:scale(.6);filter:blur(4px)}to{opacity:1;transform:scale(1);filter:blur(0)}}
@keyframes ui-drp-fade{from{opacity:0}to{opacity:1}}
.ui-drp-pop{animation:ui-drp-pop 420ms cubic-bezier(.22,1,.36,1) backwards}
.ui-drp-fade{animation:ui-drp-fade 500ms cubic-bezier(.22,1,.36,1) backwards}
@media (prefers-reduced-motion:reduce){.ui-drp-pop,.ui-drp-fade{animation:none}}
`;

// ---- Small helpers ----
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const monthIndex = (d: Date) => d.getFullYear() * 12 + d.getMonth();
const sameRange = (a: DateRange, b: DateRange) =>
  (!a.from ? !b.from : !!b.from && isSameDay(a.from, b.from)) &&
  (!a.to ? !b.to : !!b.to && isSameDay(a.to, b.to));

const subscribeWide = (cb: () => void) => {
  const query = window.matchMedia("(min-width: 768px)");
  query.addEventListener("change", cb);
  return () => query.removeEventListener("change", cb);
};
/** True from 768 px up. False while server-rendering, so the first paint is one month. */
const useIsWide = () =>
  useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );

const NAV_BUTTON = cn(
  "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground",
  "transition-[color,background-color,transform] duration-500 hover:bg-foreground/[0.06] hover:text-foreground",
  "active:scale-[0.98] sm:size-9",
  SOFT,
  FOCUS,
);

// ==========================================
// The field and the tray
// ==========================================

export const DateRangePicker = forwardRef<HTMLDivElement, DateRangePickerProps>(
  (
    {
      value,
      onChange,
      onComplete,
      placeholder = "Select dates",
      label,
      helperText,
      disabled = false,
      disablePast = false,
      minDate,
      maxDate,
      months = 2,
      vertical = false,
      presets = false,
      getPrice,
      weekStartsOn = 1,
      locale = "en-US",
      inline = false,
      bare = false,
      hideHeader = false,
      onOpenChange,
      className,
    },
    ref,
  ) => {
    const uid = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [inner, setInner] = useState<DateRange>(EMPTY);
    const wide = useIsWide();

    const current = value ?? inner;
    const commit = (range: DateRange) => {
      if (value === undefined) setInner(range);
      onChange?.(range);
    };

    // The earliest bound is the later of `minDate` and today (with `disablePast`).
    const min = (() => {
      const bounds = [minDate && startOfDay(minDate), disablePast ? startOfDay(new Date()) : undefined].filter(
        (d): d is Date => !!d,
      );
      return bounds.length ? new Date(Math.max(...bounds.map((d) => d.getTime()))) : undefined;
    })();
    const max = maxDate && startOfDay(maxDate);

    const presetList = useMemo(
      () => (presets === true ? defaultPresets() : presets || null),
      [presets],
    );

    const close = useCallback((returnFocus: boolean) => {
      setOpen(false);
      if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
    }, []);

    const toggle = () => {
      if (disabled) return;
      if (open) return close(false);
      setOpen(true);
    };

    useEffect(() => {
      onOpenChange?.(open);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    // Escape and an outside press close the popover.
    useEffect(() => {
      if (!open) return;
      const onKey = (e: globalThis.KeyboardEvent) => {
        if (e.key === "Escape") close(true);
      };
      const onDown = (e: PointerEvent) => {
        if (!rootRef.current?.contains(e.target as Node)) close(false);
      };
      document.addEventListener("keydown", onKey);
      document.addEventListener("pointerdown", onDown);
      return () => {
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("pointerdown", onDown);
      };
    }, [open, close]);

    const rangeText = useMemo(() => {
      const { from, to } = current;
      if (!from) return null;
      const f = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", year: "numeric" });
      const short = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" });
      if (!to) return `${short.format(from)} – End date`;
      const withRange = f as Intl.DateTimeFormat & { formatRange?: (a: Date, b: Date) => string };
      return withRange.formatRange ? withRange.formatRange(from, to) : `${f.format(from)} – ${f.format(to)}`;
    }, [current, locale]);
    const fieldText = useSwapIn<HTMLSpanElement>(rangeText, 0, 6);

    const size = SIZES[months === 2 ? (presetList ? "twoRail" : "two") : presetList ? "oneRail" : "one"];

    // The tray grows centred on the field. Near an edge that would push it out of the
    // window (or the preview card), so it slides toward the side that has room.
    const [shift, setShift] = useState(0);
    useEffect(() => {
      const root = rootRef.current;
      if (!open || !root) return;
      const box = root.getBoundingClientRect();
      const k = root.offsetWidth > 0 ? box.width / root.offsetWidth : 1;
      const card = root.closest<HTMLElement>("[data-overlay-boundary]")?.getBoundingClientRect();
      const lo = ((card?.left ?? 0) - box.left) / k;
      const hi = ((card?.right ?? window.innerWidth) - box.left) / k;
      const room = hi - lo;
      const up = (px: number) => window.matchMedia(`(min-width: ${px}px)`).matches;
      const rem = presetList ? (months === 2 && up(768) ? 49 : up(640) ? 29 : 0) : months === 2 && up(768) ? 39 : months === 2 ? 0 : 20;
      const w = Math.max(root.offsetWidth, Math.min(rem * 16, room - 32));
      const left = (root.offsetWidth - w) / 2;
      setShift(Math.round(Math.max(lo + 16 - left, Math.min(0, hi - 16 - (left + w)))));
    }, [open, months, presetList]);
    const described = helperText ? `${uid}-help` : undefined;

    const panel = (
      <RangePanel
        value={current}
        onChange={commit}
        onComplete={(range) => {
          onComplete?.(range);
          if (!inline) window.setTimeout(() => close(true), 320);
        }}
        min={min}
        max={max}
        weekStartsOn={weekStartsOn}
        locale={locale}
        visible={vertical ? months : months === 2 && wide ? 2 : 1}
        vertical={vertical}
        presets={presetList}
        getPrice={getPrice}
        hideHeader={hideHeader}
        open={inline ? true : open}
        focusOnOpen={!inline}
      />
    );

    return (
      <div ref={ref} className={cn("w-full", className)}>
        <style>{RANGE_CSS}</style>
        {label && (
          // Same width and centring as the card, so the label starts where the card does.
          <div
            className={cn(
              "w-full",
              // The popover label mirrors the tray's width and centring exactly.
              inline ? cn("mx-auto", size.inline) : cn("relative left-1/2 -translate-x-1/2", size.tray),
            )}
          >
            <label
              htmlFor={inline ? undefined : `${uid}-trigger`}
              className={cn("mb-2 block text-start text-sm font-medium text-foreground", !inline && "px-1.5")}
            >
              {label}
            </label>
          </div>
        )}

        {inline ? (
          <div
            role="group"
            aria-label={label ?? "Date range"}
            aria-disabled={disabled}
            className={cn(
              "mx-auto w-full",
              !bare && [
                "rounded-[1.75rem] bg-white ring-1 ring-[#EBEBEB] transition-[max-width] duration-700 dark:bg-card dark:ring-border/60 motion-reduce:transition-none",
                SOFT,
                size.inline,
                TRAY_SHADOW,
              ],
              disabled && "pointer-events-none opacity-60",
            )}
          >
            {panel}
          </div>
        ) : (
          // The root keeps the closed field's height, so the tray that grows from its
          // top floats over what follows: no layout shift.
          <div ref={rootRef} className="relative z-10 h-14 w-full data-[state=open]:z-50" data-state={open ? "open" : "closed"}>
            <style>{DATE_PICKER_CSS}</style>
            <div
              data-state={open ? "open" : "closed"}
              style={{ "--dp-shift": `${open ? shift : 0}px` } as CSSProperties}
              className={cn(
                "ui-dp absolute left-1/2 top-0 w-full rounded-[1.75rem] bg-card p-1.5",
                "[transform:translateX(calc(-50%_+_var(--dp-shift,0px)))]",
                "transition-[box-shadow,width,transform] duration-700 motion-reduce:transition-none",
                SOFT,
                size.tray,
                "data-[state=open]:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] data-[state=open]:ring-1 data-[state=open]:ring-[#F7F7F6] dark:data-[state=open]:ring-border/60",
              )}
            >
              <button
                ref={triggerRef}
                id={`${uid}-trigger`}
                type="button"
                disabled={disabled}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={`${uid}-panel`}
                aria-describedby={described}
                onClick={toggle}
                className={cn(
                  "group flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-full p-1 pr-3.5 text-left text-sm",
                  "transition-[background-color,transform] duration-500 active:scale-[0.98]",
                  "disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100",
                  WELL,
                  FIELD_HOVER,
                  WELL_ACTIVE,
                  open && "bg-[#F1F1EF] hover:bg-[#F1F1EF] dark:bg-background/[0.65] dark:hover:bg-background/[0.65]",
                  SOFT,
                  FOCUS,
                )}
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full bg-card text-foreground",
                    PILL_SHADOW,
                  )}
                >
                  <CalendarIcon className="size-4" />
                </span>
                <span
                  ref={fieldText}
                  className={cn(
                    "min-w-0 flex-1 truncate",
                    rangeText ? "font-medium text-foreground" : "text-muted-foreground",
                  )}
                >
                  {rangeText ?? placeholder}
                </span>
                <ChevronDownIcon
                  className={cn(
                    "size-4 shrink-0 text-muted-foreground transition-transform duration-500",
                    SOFT,
                    open && "rotate-180",
                  )}
                />
              </button>

              <div
                id={`${uid}-panel`}
                role="dialog"
                aria-label={label ?? "Choose a date range"}
                inert={!open}
                data-state={open ? "open" : "closed"}
                className="ui-dp-panel"
              >
                <div className="ui-dp-inner">
                  <div className={cn("mx-auto w-full", size.panel)}>{panel}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {helperText ? (
          <p id={`${uid}-help`} className="mt-2 text-xs text-muted-foreground">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);
DateRangePicker.displayName = "DateRangePicker";

// ==========================================
// The calendar surface. It owns no open / close behaviour, so the same panel
// sits inside the popover or inline on the page.
// ==========================================

interface RangePanelProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  onComplete: (range: { from: Date; to: Date }) => void;
  min?: Date;
  max?: Date;
  weekStartsOn: 0 | 1;
  locale: string;
  /** Months on screen. */
  visible: number;
  vertical?: boolean;
  presets: DateRangePreset[] | null;
  getPrice?: (date: Date) => string | number | null;
  hideHeader?: boolean;
  /** True while the panel is on screen; turning it on replays the arrival and resets the view. */
  open: boolean;
  /** Receives focus when the popover opens. */
  focusOnOpen: boolean;
}

function RangePanel({
  value,
  onChange,
  onComplete,
  min,
  max,
  weekStartsOn,
  locale,
  visible,
  vertical = false,
  presets,
  getPrice,
  hideHeader = false,
  open,
  focusOnOpen,
}: RangePanelProps) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [view, setView] = useState(() => startOfMonth(value.from ?? today));
  const [focusDay, setFocusDay] = useState(() => startOfDay(value.from ?? today));
  const [direction, setDirection] = useState(1);
  const [step, setStep] = useState<"start" | "end">(value.from && !value.to ? "end" : "start");
  const [hoverDay, setHoverDay] = useState<Date | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wantFocus = useRef(false);

  const enabled = (d: Date) => (!min || d >= min) && (!max || d <= max);
  const inView = (d: Date) => monthIndex(d) >= monthIndex(view) && monthIndex(d) < monthIndex(view) + visible;

  // Format helpers (Intl only, no date library).
  const fmt = useMemo(
    () => ({
      title: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
      titleShort: new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: "full" }),
      chip: new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", year: "numeric" }),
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

  const goToMonth = (next: Date, focus = false) => {
    const target = startOfMonth(next);
    setDirection(target > view ? 1 : -1);
    setView(target);
    wantFocus.current = focus;
  };

  // Reset to the selected start (or today) each time the panel opens.
  useEffect(() => {
    if (!open) return;
    const start = startOfDay(value.from ?? today);
    setView(startOfMonth(start));
    setFocusDay(start);
    setHoverDay(null);
    setStep(value.from && !value.to ? "end" : "start");
    wantFocus.current = focusOnOpen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Follow the range when it is changed from outside (a preset, a controlled reset).
  useEffect(() => {
    if (!value.from) setStep("start");
    else if (!inView(value.from)) {
      goToMonth(value.from);
      setFocusDay(startOfDay(value.from));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.from]);

  // Arrival: every part blurs in top to bottom each time the panel opens.
  useEffect(() => {
    if (!open || !panelRef.current) return;
    panelRef.current
      .querySelectorAll("[data-arrive]")
      .forEach((el, i) => enter(el, { y: 12, delay: 100 + i * 40, duration: 420 }));
  }, [open]);

  // Move DOM focus to the focused day after keyboard navigation or opening.
  useEffect(() => {
    if (!wantFocus.current) return;
    const frame = requestAnimationFrame(() => {
      const el = panelRef.current?.querySelector<HTMLElement>(`[data-day="${dayKey(focusDay)}"]`);
      if (!el) return;
      wantFocus.current = false;
      el.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  });

  const body = useSwapIn<HTMLDivElement>(`${view.getTime()}-${visible}`, direction * 16, 0);

  // ---- Picking ----
  const pick = (day: Date) => {
    if (!enabled(day)) return;
    setFocusDay(day);
    if (step === "end" && value.from) {
      if (day < value.from) return onChange({ from: day, to: null });
      onChange({ from: value.from, to: day });
      setStep("start");
      setHoverDay(null);
      onComplete({ from: value.from, to: day });
    } else {
      onChange({ from: day, to: null });
      setStep("end");
    }
  };

  const applyPreset = (preset: DateRangePreset) => {
    const range = preset.range();
    if (!range.from || !range.to) return;
    onChange(range);
    setStep("start");
    onComplete({ from: range.from, to: range.to });
  };

  const clear = () => {
    onChange(EMPTY);
    setStep("start");
    setHoverDay(null);
  };

  // ---- Keyboard ----
  const onGridKey = (e: KeyboardEvent) => {
    const offset = (focusDay.getDay() - weekStartsOn + 7) % 7;
    const steps: Record<string, Date> = {
      ArrowLeft: addDays(focusDay, -1),
      ArrowRight: addDays(focusDay, 1),
      ArrowUp: addDays(focusDay, -7),
      ArrowDown: addDays(focusDay, 7),
      PageUp: addMonths(focusDay, e.shiftKey ? -12 : -1),
      PageDown: addMonths(focusDay, e.shiftKey ? 12 : 1),
      Home: addDays(focusDay, -offset),
      End: addDays(focusDay, 6 - offset),
    };
    const next = steps[e.key];
    if (!next) return;
    e.preventDefault();
    setFocusDay(next);
    if (inView(next)) wantFocus.current = true;
    else goToMonth(monthIndex(next) < monthIndex(view) ? next : addMonths(next, -(visible - 1)), true);
  };
  // The one day in the tab order: the focused day when it is on screen, else the first of the view.
  const tabKey = inView(focusDay) ? dayKey(focusDay) : dayKey(view);

  // ---- Range being shown ----
  const lo = value.from;
  const preview = step === "end" && lo && !value.to && hoverDay && hoverDay > lo ? hoverDay : null;
  const hi = value.to ?? preview;

  const startText = useSwapIn<HTMLSpanElement>(lo?.getTime(), 0, 6);
  const endText = useSwapIn<HTMLSpanElement>(value.to?.getTime(), 0, 6);

  const monthsShown = Array.from({ length: visible }, (_, i) => addMonths(view, i));

  return (
    <div ref={panelRef} className="flex w-full flex-col sm:flex-row">
      {presets && (
        <div data-arrive className="min-w-0 p-3 pb-0 sm:w-36 sm:shrink-0 sm:p-4 sm:pr-0">
          <PresetRail presets={presets} value={value} min={min} max={max} onApply={applyPreset} />
        </div>
      )}

      <div className="min-w-0 flex-1 p-3 sm:p-4">
        {/* Start and End tabs: one pill glides to the end being chosen. The word becomes the date in place. */}
        {!hideHeader && (
        <div data-arrive className="flex items-center gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr]">
          <div
            role="radiogroup"
            aria-label="Choose which end to set"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setStep("start");
              if (e.key === "ArrowRight" && value.from) setStep("end");
            }}
            className={cn("relative grid min-w-0 flex-1 grid-cols-2 rounded-full p-1 sm:col-start-2 sm:flex-none", WELL)}
          >
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-card transition-transform duration-700 motion-reduce:transition-none",
                PILL_SHADOW,
                SOFT,
                step === "end" && "translate-x-full",
              )}
            />
            {(["start", "end"] as const).map((which) => {
              const date = which === "start" ? lo : value.to;
              const active = step === which;
              return (
                <button
                  key={which}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={date ? `${which === "start" ? "Start" : "End"} date ${fmt.chip.format(date)}` : which === "start" ? "Start date" : "End date"}
                  tabIndex={active ? 0 : -1}
                  disabled={which === "end" && !value.from}
                  onClick={() => setStep(which)}
                  className={cn(
                    "relative z-10 h-8 min-w-0 cursor-pointer truncate rounded-full px-3 text-xs font-medium tabular-nums sm:h-9 sm:text-sm",
                    "transition-colors duration-500 disabled:cursor-default",
                    active || date ? "text-foreground" : "text-muted-foreground",
                    SOFT,
                    FOCUS,
                  )}
                >
                  <span ref={which === "start" ? startText : endText}>
                    {date ? fmt.chip.format(date) : which === "start" ? "Start" : "End"}
                  </span>
                </button>
              );
            })}
          </div>
          {/* Always rendered, disabled until a start is picked, so the row never changes. */}
          <button
            type="button"
            onClick={clear}
            disabled={!lo}
            className={cn(
              "h-8 shrink-0 cursor-pointer rounded-full px-3 text-xs font-medium text-muted-foreground sm:col-start-3 sm:h-9 sm:justify-self-end sm:text-sm",
              "transition-[background-color,color,opacity,transform] duration-500 hover:bg-foreground/[0.06] hover:text-foreground active:scale-[0.98]",
              "disabled:pointer-events-none disabled:opacity-40",
              SOFT,
              FOCUS,
            )}
          >
            Clear
          </button>
        </div>
        )}

        {/* Navigation */}
        {vertical ? (
          <div className="space-y-6" onMouseLeave={() => setHoverDay(null)}>
            {monthsShown.map((m) => (
              <div key={m.getTime()} className="space-y-2">
                <div className="px-1">
                  <MonthTitle date={m} fmt={fmt} />
                </div>
                <MonthGrid
                  month={m}
                  weekdays={weekdays}
                  fmt={fmt}
                  today={today}
                  from={lo}
                  to={value.to}
                  hi={hi}
                  ghost={!value.to}
                  tabKey={tabKey}
                  enabled={enabled}
                  getPrice={getPrice}
                  weekStartsOn={weekStartsOn}
                  onPick={pick}
                  onFocusDay={setFocusDay}
                  onHover={(d) => step === "end" && setHoverDay(d)}
                  onKeyDown={onGridKey}
                />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div data-arrive className={cn("flex items-center gap-1 sm:gap-8 md:gap-12", !hideHeader && "mt-3 sm:mt-4")}>
              {monthsShown.map((m, i) => (
                <div key={i} className="flex min-w-0 flex-1 items-center justify-between gap-1">
                  {i === 0 ? (
                    <button
                      type="button"
                      aria-label="Previous month"
                      onClick={() => goToMonth(addMonths(view, -1))}
                      className={NAV_BUTTON}
                    >
                      <ChevronLeftIcon className="size-4" />
                    </button>
                  ) : (
                    <span className="size-8 shrink-0 sm:size-9" aria-hidden />
                  )}
                  <MonthTitle date={m} fmt={fmt} />
                  {i === visible - 1 ? (
                    <button
                      type="button"
                      aria-label="Next month"
                      onClick={() => goToMonth(addMonths(view, 1))}
                      className={NAV_BUTTON}
                    >
                      <ChevronRightIcon className="size-4" />
                    </button>
                  ) : (
                    <span className="size-8 shrink-0 sm:size-9" aria-hidden />
                  )}
                </div>
              ))}
            </div>

            <div data-arrive className="mt-2 sm:mt-3">
              <div ref={body}>
                <div className="flex gap-1 sm:gap-8 md:gap-12" onMouseLeave={() => setHoverDay(null)}>
                  {monthsShown.map((m) => (
                    <MonthGrid
                      key={m.getTime()}
                      month={m}
                      weekdays={weekdays}
                      fmt={fmt}
                      today={today}
                      from={lo}
                      to={value.to}
                      hi={hi}
                      ghost={!value.to}
                      tabKey={tabKey}
                      enabled={enabled}
                      getPrice={getPrice}
                      weekStartsOn={weekStartsOn}
                      onPick={pick}
                      onFocusDay={setFocusDay}
                      onHover={(d) => step === "end" && setHoverDay(d)}
                      onKeyDown={onGridKey}
                    />
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ==========================================
// The month title
// ==========================================

function MonthTitle({
  date,
  fmt,
}: {
  date: Date;
  fmt: { title: Intl.DateTimeFormat; titleShort: Intl.DateTimeFormat };
}) {
  const title = useSwapIn<HTMLSpanElement>(date.getTime(), 0, 6);
  return (
    <span
      ref={title}
      aria-live="polite"
      className="min-w-0 truncate px-2 text-xs font-medium text-foreground sm:px-3 sm:text-sm"
    >
      <span className="sm:hidden">{fmt.titleShort.format(date)}</span>
      <span className="hidden sm:inline">{fmt.title.format(date)}</span>
    </span>
  );
}

// ==========================================
// One month: the weekday row and the day grid. The two ends of the range are
// pills that glide inside it; the days between them are a soft band.
// ==========================================

interface MonthGridProps {
  month: Date;
  weekdays: { short: string; long: string }[];
  fmt: { title: Intl.DateTimeFormat; full: Intl.DateTimeFormat };
  today: Date;
  from: Date | null;
  to: Date | null;
  /** The far end of the band: the chosen end, or the day under the pointer while choosing. */
  hi: Date | null;
  /** True while the end is still being chosen: the band is lighter. */
  ghost: boolean;
  tabKey: string;
  enabled: (d: Date) => boolean;
  getPrice?: (date: Date) => string | number | null;
  weekStartsOn: 0 | 1;
  onPick: (d: Date) => void;
  onFocusDay: (d: Date) => void;
  onHover: (d: Date) => void;
  onKeyDown: (e: KeyboardEvent) => void;
}

function MonthGrid({
  month,
  weekdays,
  fmt,
  today,
  from,
  to,
  hi,
  ghost,
  tabKey,
  enabled,
  getPrice,
  weekStartsOn,
  onPick,
  onFocusDay,
  onHover,
  onKeyDown,
}: MonthGridProps) {
  const hover = useHoverPill<HTMLDivElement>();
  const scope = `${month.getFullYear()}-${month.getMonth()}`;
  const inMonth = (d: Date | null) => !!d && d.getFullYear() === month.getFullYear() && d.getMonth() === month.getMonth();
  const startPill = useActivePill(inMonth(from) ? dayKey(from!) : null, scope);
  const endPill = useActivePill(inMonth(to) && to && from && !isSameDay(to, from) ? dayKey(to) : null, scope);

  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const lead = (first.getDay() - weekStartsOn + 7) % 7;
    const length = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const totalCells = Math.ceil((lead + length) / 7) * 7;
    return Array.from({ length: totalCells }, (_, i) => {
      const n = i - lead + 1;
      return n >= 1 && n <= length ? new Date(month.getFullYear(), month.getMonth(), n) : null;
    });
  }, [month, weekStartsOn]);
  const lastDate = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  // Compare whole days: a value that carries a time of day (new Date() + 6) must still
  // end the band on its own day, not run past it.
  const fromDay = from && startOfDay(from);
  const hiDay = hi && startOfDay(hi);
  const hasBand = !!fromDay && !!hiDay && hiDay > fromDay;
  const priced = !!getPrice;

  return (
    <div className="min-w-0 flex-1">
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
        {...hover.containerProps}
        role="group"
        aria-label={fmt.title.format(month)}
        onKeyDown={onKeyDown}
        className="relative grid grid-cols-7"
      >
        <span ref={hover.pillRef} aria-hidden className={HOVER_PILL} />
        <ActivePill box={startPill.box} className={cn("ui-drp-pop z-[1] bg-primary", PILL_SHADOW)} />
        <ActivePill box={endPill.box} className={cn("ui-drp-pop z-[1] bg-primary", PILL_SHADOW)} />
        {cells.map((day, i) => {
          if (!day) return <span key={i} aria-hidden className={priced ? "h-11 sm:h-12" : "aspect-square"} />;
          const key = dayKey(day);
          const ok = enabled(day);
          const col = i % 7;
          const isFrom = !!from && isSameDay(day, from);
          const isTo = !!to && isSameDay(day, to);
          const selected = isFrom || isTo;
          const isToday = isSameDay(day, today);
          const between = hasBand && day > fromDay! && day < hiDay!;
          const isHi = hasBand && isSameDay(day, hiDay!);
          const price = ok && getPrice ? getPrice(day) : null;

          // The band behind the cell: a full strip between the ends, a half where an end sits.
          let band = "";
          if (between) {
            band = cn(
              "inset-x-[-2px]",
              (col === 0 || day.getDate() === 1) && "rounded-l-full",
              (col === 6 || day.getDate() === lastDate) && "rounded-r-full",
            );
          } else if (hasBand && isFrom) {
            band = "left-0 right-[-2px] rounded-l-full";
          } else if (isHi) {
            band = "left-[-2px] right-0 rounded-r-full";
          }

          return (
            <div
              key={key}
              ref={(el) => {
                startPill.register(key)(el);
                endPill.register(key)(el);
              }}
              className={cn("relative m-0.5", priced ? "h-10 sm:h-11" : "aspect-square")}
            >
              {band && (
                <span
                  aria-hidden
                  className={cn(
                    "ui-drp-fade pointer-events-none absolute inset-y-0",
                    ghost ? "bg-primary/[0.07]" : "bg-primary/10",
                    band,
                  )}
                />
              )}
              <button
                type="button"
                data-day={key}
                data-pill={ok ? "" : undefined}
                tabIndex={key === tabKey ? 0 : -1}
                aria-label={price != null ? `${fmt.full.format(day)}, ${price}` : fmt.full.format(day)}
                aria-pressed={selected}
                aria-disabled={!ok}
                aria-current={isToday ? "date" : undefined}
                onClick={() => onPick(day)}
                onFocus={() => {
                  onFocusDay(day);
                  onHover(day);
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && ok && onHover(day)}
                className={cn(
                  "relative z-10 flex size-full cursor-pointer flex-col items-center justify-center rounded-full text-xs tabular-nums sm:text-sm",
                  "transition-[color,transform] duration-500 active:scale-[0.98]",
                  SOFT,
                  FOCUS,
                  selected ? "font-semibold text-primary-foreground" : "font-medium text-foreground",
                  !ok && "cursor-not-allowed text-muted-foreground opacity-45 line-through decoration-[0.5px]",
                )}
              >
                <span className="leading-none">{day.getDate()}</span>
                {price != null && (
                  <span
                    className={cn(
                      "mt-0.5 text-[9px] font-normal leading-none transition-colors duration-500 sm:text-[10px]",
                      selected ? "text-primary-foreground/80" : "text-muted-foreground",
                    )}
                  >
                    {price}
                  </span>
                )}
                {isToday && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute bottom-[14%] size-1 rounded-full transition-colors duration-500",
                      selected ? "bg-primary-foreground" : "bg-primary",
                    )}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// Presets: a column on wider screens, a scrolling row on a phone. One pill
// glides to the preset that matches the range, a fainter one follows the pointer.
// ==========================================

function PresetRail({
  presets,
  value,
  min,
  max,
  onApply,
}: {
  presets: DateRangePreset[];
  value: DateRange;
  min?: Date;
  max?: Date;
  onApply: (preset: DateRangePreset) => void;
}) {
  const hover = useHoverPill<HTMLDivElement>();
  const ranges = presets.map((p) => p.range());
  const activeIndex = ranges.findIndex((r) => sameRange(r, value));
  const pill = useActivePill(activeIndex >= 0 ? String(activeIndex) : null, "presets");

  return (
    <div
      aria-label="Quick ranges"
      role="group"
      className="[overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:[overflow-x:visible]"
    >
      <div {...hover.containerProps} className="relative flex gap-1 sm:flex-col">
        <span ref={hover.pillRef} aria-hidden className={HOVER_PILL} />
        <ActivePill box={pill.box} className={cn("bg-card", PILL_SHADOW)} />
        {presets.map((preset, i) => {
          const r = ranges[i];
          const ok = !!r.from && !!r.to && (!min || r.from >= min) && (!max || r.to <= max);
          const active = i === activeIndex;
          return (
            <button
              key={preset.label}
              ref={pill.register(String(i))}
              type="button"
              data-pill={ok ? "" : undefined}
              aria-pressed={active}
              aria-disabled={!ok}
              onClick={() => ok && onApply(preset)}
              className={cn(
                "relative z-10 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-left text-xs font-medium sm:text-sm",
                "transition-[color,transform] duration-500 active:scale-[0.98]",
                SOFT,
                FOCUS,
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                !ok && "cursor-not-allowed opacity-45 hover:text-muted-foreground",
              )}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
