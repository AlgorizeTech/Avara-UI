"use client";

import { cn } from "@/lib/utils";
import { AlertCircle, Clock, RotateCcw } from "lucide-react";
import { CalendarIcon } from "@/components/custom/ui/animated-icons";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CalendarPanel } from "./internal/CalendarPanel";
import { getThemeStyles } from "./date-picker-theme";
import { springLinear } from "./motion-curves";
import { TimePicker } from "./TimePickerBlock";
import {
  formatTime,
  roundToStep,
  setTime,
  type TimeFormat,
} from "./time-picker-utils";

// ==========================================
// DYNAMIC THEME ENGINE
// ==========================================
export type DatePickerColor = "indigo" | "rose" | "emerald" | "zinc" | string;
export type DatePickerVariant = "default" | "filled" | "underlined" | "glow" | "calendar" | "well";
export type DatePickerSize = "sm" | "md" | "lg";

/**
 * Popover widths: the calendar alone (18rem) and the calendar with the time
 * rail unfolded beside it (30rem). The 12rem difference is exactly the rail
 * plus its gutter, so the calendar grid keeps its size while the rail opens.
 */
const POPOVER_PX = 288;
const WIDE_POPOVER_PX = 480;

/** The time rail beside the calendar: its w-44 column plus the ml-4 gutter. */
const RAIL_PX = 192;

// ==========================================
// MOTION
// Same curves as DateRangePicker so both pickers unfold identically: panels
// unfold on a spring (stiffness 240, damping 30, mass 0.9, drawn as a CSS
// `linear()` curve) and fold away on a short ease. Reduced motion: instant.
// ==========================================
const UNFOLD = springLinear({ stiffness: 240, damping: 30, mass: 0.9 });
const unfoldOn = (property: string) => `${property} ${UNFOLD.duration}ms ${UNFOLD.easing}`;
const settleOn = (property: string) => `${property} 0.28s cubic-bezier(0.22, 1, 0.36, 1)`;
const popOn = (property: string) => `${property} 0.2s cubic-bezier(0, 0, 0.58, 1)`;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
/** The visitor's reduced-motion setting; false while server-rendering. */
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

type FoldPhase = "closed" | "entering" | "open" | "closing";

/**
 * A panel that unfolds when `show` turns on and folds away before it leaves:
 * open on the spring, closed on the ease, already open if shown from the
 * start, and still showing what it last showed while it folds. `axis="x"`
 * unfolds its width to `size`; `axis="y"` its height to whatever it holds.
 */
function Fold({
  show,
  axis,
  size,
  instant,
  className,
  children,
}: {
  show: boolean;
  axis: "x" | "y";
  size?: number | string;
  instant: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<FoldPhase>(show ? "open" : "closed");
  // What it last showed, kept so the panel still holds it while it folds.
  const [shown, setShown] = useState(children);
  if (show && shown !== children) setShown(children);

  // Follow `show` while rendering, so the new phase is what first commits.
  if (show && phase === "closed") setPhase(instant ? "open" : "entering");
  else if (show && phase === "closing") setPhase("open");
  else if (!show && (phase === "open" || phase === "entering")) setPhase(instant ? "closed" : "closing");

  // Entering: the panel mounts with the folded look; commit it, then
  // transition to the open one before the first paint.
  const enter = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    void el.offsetWidth;
    setPhase((p) => (p === "entering" ? "open" : p));
  }, []);

  // In case the fold never reports its end (a hidden tab, `display: none`).
  useEffect(() => {
    if (phase !== "closing") return;
    const t = window.setTimeout(() => setPhase("closed"), 400);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (phase === "closed") return null;

  const open = phase === "open";
  const dimension = axis === "x" ? "width" : "grid-template-rows";
  const on = phase === "closing" ? settleOn : unfoldOn;
  return (
    <div
      ref={enter}
      className={className}
      style={{
        ...(axis === "x"
          ? { width: open ? size : 0 }
          : { display: "grid", gridTemplateRows: open ? "1fr" : "0fr" }),
        opacity: open ? 1 : 0,
        transition: instant ? "none" : `${on(dimension)}, ${on("opacity")}`,
      }}
      onTransitionEnd={(e) => {
        if (phase === "closing" && e.target === e.currentTarget && e.propertyName === dimension) setPhase("closed");
      }}
    >
      {axis === "x" ? shown : <div className="min-h-0">{shown}</div>}
    </div>
  );
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const endOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
const isSameDay = (d1: Date, d2: Date) =>
  d1.getDate() === d2.getDate() &&
  d1.getMonth() === d2.getMonth() &&
  d1.getFullYear() === d2.getFullYear();

// ==========================================
// DATEPICKER COMPONENT
// ==========================================
export interface DatePickerBlockProps {
  value?: Date | null;
  onChange?: (date: Date) => void;
  placeholder?: string;
  variant?: DatePickerVariant;
  color?: DatePickerColor;
  inputSize?: DatePickerSize;
  label?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  /** Greys out every day before today so it cannot be picked. */
  disablePast?: boolean;
  /** Earliest selectable day (inclusive). Combine with `disablePast` freely — the later bound wins. */
  minDate?: Date;
  /** Latest selectable day (inclusive). */
  maxDate?: Date;
  /** First day of the week: 1 = Monday (default), 0 = Sunday. */
  weekStartsOn?: 0 | 1;
  /**
   * Adds hour / minute (and AM-PM) columns. The popover opens on the calendar
   * alone and unfolds the columns — beside it when there is room, below it
   * otherwise — as soon as a day is picked, staying open until Done. `value`
   * then carries the time as well as the day.
   */
  showTime?: boolean;
  /** 12-hour clock with AM / PM, or 24-hour. Default "12h". */
  timeFormat?: TimeFormat;
  /** Minute granularity of the time columns. Default 5. */
  minuteStep?: number;
  className?: string;
}

export const DatePickerBlock = forwardRef<HTMLDivElement, DatePickerBlockProps>(
  (
    {
      value,
      onChange,
      placeholder = "Pick a date",
      variant = "default",
      color = "primary",
      inputSize = "md",
      label,
      helperText,
      error,
      disabled = false,
      disablePast = false,
      minDate,
      maxDate,
      weekStartsOn = 1,
      showTime = false,
      timeFormat = "12h",
      minuteStep = 5,
      className,
    },
    ref,
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [viewDate, setViewDate] = useState(value || new Date());
    // The time a freshly picked day receives — "now" rounded up to the step.
    // The columns only exist once a day is chosen, so this seeds that first
    // pick rather than being something the user edits beforehand.
    const [pendingTime, setPendingTime] = useState(() => roundToStep(new Date(), minuteStep));
    // With time columns the popover can go wide and put them to the right of
    // the calendar — but only when the viewport has room for that width, so it
    // never runs off-screen in a narrow column or on a phone. `alignRight`
    // flips the popover to hang from the trigger's right edge when that is the
    // side with space.
    const [sideLayout, setSideLayout] = useState(false);
    const [alignRight, setAlignRight] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const { theme, style } = getThemeStyles(color);

    // containerRef drives the click-outside handler, so the forwarded ref is
    // mirrored onto it rather than replacing it.
    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    const hasError = Boolean(error);

    const reduceMotion = useReducedMotion();
    // The time panel is absent until a day lands: the popover opens on the
    // calendar alone, unfolds on the first pick, and folds away again if the
    // date is cleared. Mirrors `railOpen` in DateRangePicker.
    const railOpen = showTime && Boolean(value);

    // Close on click outside
    useEffect(() => {
      // Resolve the document the picker actually lives in (supports iframe rendering).
      const doc = containerRef.current?.ownerDocument ?? document;
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      doc.addEventListener("mousedown", handleClickOutside);
      return () => doc.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Sync view date with value when opened (or when value changes while open).
    // Tracked while rendering rather than in an effect, so the calendar never
    // paints a frame on the old month first.
    const [syncedTo, setSyncedTo] = useState({ isOpen, value });
    if (syncedTo.isOpen !== isOpen || syncedTo.value !== value) {
      setSyncedTo({ isOpen, value });
      if (isOpen && value) setViewDate(value);
    }

    // Measure the room on either side of the trigger whenever the popover opens
    // or the window resizes, and pick the widest layout that fits on-screen.
    useEffect(() => {
      if (!isOpen) return;
      const el = containerRef.current;
      if (!el) return;
      const win = el.ownerDocument.defaultView ?? window;
      const MARGIN = 16;
      const measure = () => {
        const rect = el.getBoundingClientRect();
        const roomRight = win.innerWidth - rect.left - MARGIN;
        const roomLeft = rect.right - MARGIN;
        const wide = showTime && (roomRight >= WIDE_POPOVER_PX || roomLeft >= WIDE_POPOVER_PX);
        const need = wide ? WIDE_POPOVER_PX : POPOVER_PX;
        setSideLayout(wide);
        // Hang from the right edge only when the left-anchored popover would
        // overflow the viewport and the other side actually has the room.
        setAlignRight(roomRight < need && roomLeft >= need);
      };
      measure();
      win.addEventListener("resize", measure);
      return () => win.removeEventListener("resize", measure);
    }, [showTime, isOpen]);

    // --- Bounds ---
    // `disablePast` is sugar for minDate = today; whichever lower bound is
    // later wins, so both can be passed together without surprises.
    const today = new Date();
    const lowerCandidates = [
      disablePast ? startOfDay(today) : null,
      minDate ? startOfDay(minDate) : null,
    ].filter(Boolean) as Date[];
    const lower = lowerCandidates.length
      ? new Date(Math.max(...lowerCandidates.map((d) => d.getTime())))
      : null;
    const upper = maxDate ? endOfDay(maxDate) : null;
    const isDayDisabled = (date: Date) =>
      (lower !== null && endOfDay(date) < lower) ||
      (upper !== null && startOfDay(date) > upper);

    // Time bounds only bite on the boundary days themselves — any other day
    // has every time available. On today, with `disablePast`, the floor is the
    // current moment rather than midnight.
    const timeSource = value ?? pendingTime;
    const minTime =
      lower && value && isSameDay(value, lower)
        ? disablePast && isSameDay(lower, today)
          ? today
          : lower
        : null;
    const maxTime = upper && value && isSameDay(value, upper) ? upper : null;

    const handleSelectDate = (date: Date) => {
      if (isDayDisabled(date)) return;
      let newDate = date;
      if (showTime) {
        newDate = setTime(newDate, timeSource.getHours(), timeSource.getMinutes());
        // Landing on today with a time that has already passed: bump to now.
        if (disablePast && isSameDay(newDate, today) && newDate < today) {
          newDate = roundToStep(today, minuteStep);
        }
      }
      if (onChange) onChange(newDate);
      // With time columns the popover stays open so the time can be set too.
      if (!showTime) setIsOpen(false);
    };

    const handleTimeChange = (next: Date) => {
      if (value) onChange?.(next);
      else setPendingTime(next);
    };

    // --- Formatting ---
    const formatDate = (date: Date) => {
      const day = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(date);
      return showTime ? `${day}, ${formatTime(date, timeFormat)}` : day;
    };

    // --- Size Classes ---
    const sizeClasses = {
      sm: {
        wrapper: "min-h-9 px-3 py-1.5",
        text: "text-xs",
        icon: "w-3.5 h-3.5",
      },
      md: { wrapper: "min-h-11 px-4 py-2.5", text: "text-sm", icon: "w-4 h-4" },
      lg: {
        wrapper: "min-h-14 px-5 py-3.5",
        text: "text-base",
        icon: "w-5 h-5",
      },
    };
    const s = sizeClasses[inputSize];

    // --- Variant Styles ---
    const getVariantStyles = () => {
      const baseWrapper = cn(
        "relative flex items-center justify-between w-full transition-all duration-300 cursor-pointer outline-none",
        s.wrapper,
      );

      if (disabled)
        return {
          wrapper: cn(
            baseWrapper,
            "opacity-50 cursor-not-allowed border border-border bg-muted",
          ),
          active: "",
        };
      if (variant === "well")
        return {
          wrapper: cn(
            baseWrapper,
            "rounded-full bg-[#F7F7F6] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:ring-2 focus-visible:ring-ring dark:bg-background/50 dark:hover:bg-background/70",
            hasError && "ring-2 ring-destructive/40",
          ),
          active: "ring-2 ring-ring",
        };
      if (hasError)
        return {
          wrapper: cn(
            baseWrapper,
            "border border-red-500 bg-background",
            variant === "underlined" && "border-0 border-b-2 rounded-none",
            variant !== "underlined" && "rounded-xl",
          ),
          active: "ring-4 ring-red-500/10",
        };

      switch (variant) {
        case "filled":
          return {
            wrapper: cn(
              baseWrapper,
              "bg-muted border border-transparent rounded-xl",
            ),
            active: cn("bg-background ring-4", theme.ring),
          };
        case "underlined":
          return {
            wrapper: cn(
              baseWrapper,
              "border-b-2 border-border bg-transparent rounded-none px-0",
            ),
            active: theme.ring.split(" ")[1],
          };
        case "glow":
          return {
            wrapper: cn(
              baseWrapper,
              "bg-background border border-border rounded-xl shadow-sm",
            ),
            active: theme.glow,
          };
        case "default":
        default:
          return {
            wrapper: cn(
              baseWrapper,
              "bg-background border border-border rounded-xl shadow-sm",
            ),
            active: cn("ring-4", theme.ring),
          };
      }
    };

    const styles = getVariantStyles();

    // Only the side rail widens the popover; the stacked panel grows downward.
    const popoverWidth = railOpen && sideLayout ? WIDE_POPOVER_PX : POPOVER_PX;

    const timeHeader = (
      <div className="flex items-center justify-between mb-2">
        <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <Clock className="w-3.5 h-3.5" /> Time
        </span>
        <span
          className={cn(
            "text-xs font-semibold tabular-nums",
            value ? theme.text : "text-muted-foreground",
          )}
        >
          {formatTime(timeSource, timeFormat)}
        </span>
      </div>
    );

    if (variant === "calendar") {
      return (
        <article
          ref={containerRef}
          style={style}
          className={cn(
            "w-full max-w-sm rounded-3xl bg-card border border-border/60 p-6 flex flex-col gap-4 text-foreground select-none overflow-hidden shadow-lg mx-auto my-auto",
            disabled && "opacity-60 pointer-events-none",
            className,
          )}
        >
          <CalendarPanel
            viewDate={viewDate}
            onViewDateChange={setViewDate}
            value={value}
            onSelect={(date) => onChange?.(date)}
            isDayDisabled={isDayDisabled}
            lower={lower}
            upper={upper}
            color={color}
            weekStartsOn={weekStartsOn}
            reduceMotion={reduceMotion}
            active={true}
          />

          {/* Bottom Footer Status Bar */}
          <footer className="flex items-center justify-between pt-3 mt-1 border-t border-border/60">
            <div className="text-[11px] font-medium text-muted-foreground truncate max-w-[240px]">
              {value ? (
                <span className="flex items-center gap-1.5">
                  <span
                    className={cn("size-2 rounded-full", theme.bg.split(" ")[0])}
                  />
                  <strong className="text-foreground">
                    {formatDate(value)}
                  </strong>
                </span>
              ) : (
                <span>{placeholder || "Select a date"}</span>
              )}
            </div>

            {value && (
              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  onChange?.(now);
                  setViewDate(now);
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border/80 text-[11px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <RotateCcw className="size-3" />
                Reset
              </button>
            )}
          </footer>
        </article>
      );
    }

    return (
      <div
        ref={containerRef}
        className={cn("flex flex-col gap-1.5 w-full relative", className)}
        style={style}
      >
        {/* Label */}
        {label && (
          <label
            className={cn(
              "text-sm font-semibold",
              hasError ? "text-red-500" : "text-foreground",
              disabled && "opacity-50",
            )}
          >
            {label}
          </label>
        )}

        {/* Trigger Button */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={cn(styles.wrapper, isOpen && styles.active)}
        >
          <div className="flex items-center gap-2 overflow-hidden w-full">
            <div
              className={cn(
                "shrink-0 text-muted-foreground",
                isOpen && theme.text,
              )}
            >
              <CalendarIcon className={s.icon} />
            </div>
            <span
              className={cn(
                "truncate",
                s.text,
                !value
                  ? "text-muted-foreground"
                  : "text-foreground",
              )}
            >
              {value ? formatDate(value) : placeholder}
            </span>
          </div>

          <div className="absolute right-4 flex items-center gap-2 shrink-0 bg-transparent">
            {hasError && <AlertCircle className={cn(s.icon, "text-red-500")} />}
          </div>
        </button>

        {/* Calendar Popover — grows in step with the time rail beside it.
            Closed, it is out of the tab order as well as out of sight. */}
        <div
          inert={!isOpen}
          style={{
            width: popoverWidth,
            opacity: isOpen ? 1 : 0,
            scale: `1 ${isOpen ? 1 : 0.95}`,
            translate: `0 ${isOpen ? 0 : -8}px`,
            transition: reduceMotion
              ? "none"
              : [unfoldOn("width"), popOn("opacity"), popOn("scale"), popOn("translate")].join(", "),
          }}
          className={cn(
            "absolute z-50 overflow-hidden origin-top",
            variant === "well"
              ? "rounded-[1.75rem] bg-card text-card-foreground ring-1 ring-[#F7F7F6] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28),0_1px_2px_rgb(0_0_0/0.04)] dark:ring-border/60"
              : "rounded-xl border border-border bg-popover text-popover-foreground shadow-xl",
            alignRight ? "right-0" : "left-0",
            // Never wider than the viewport minus a margin, so a phone still
            // sees the whole thing.
            "max-w-[calc(100vw-2rem)]",
            variant === "underlined" ? "top-[100%]" : "top-[calc(100%+8px)]",
            isOpen ? "pointer-events-auto" : "pointer-events-none",
          )}
        >
          <div className="p-4">
            <div className={cn(showTime && sideLayout && "flex items-stretch")}>
              <div className="min-w-0 flex-1">
                <CalendarPanel
                  viewDate={viewDate}
                  onViewDateChange={setViewDate}
                  value={value}
                  onSelect={handleSelectDate}
                  isDayDisabled={isDayDisabled}
                  lower={lower}
                  upper={upper}
                  color={color}
                  weekStartsOn={weekStartsOn}
                  reduceMotion={reduceMotion}
                  active={isOpen}
                />
              </div>

              {/* Time — unfolds to the RIGHT of the calendar on the first pick
                  when there is room, and DOWN from under it otherwise. The
                  inner column is a fixed width so the lists are never squeezed
                  mid-unfold, and its margin rides along so the calendar holds
                  still. */}
              <Fold
                show={railOpen && sideLayout}
                axis="x"
                size={RAIL_PX}
                instant={reduceMotion}
                className="shrink-0 overflow-hidden"
              >
                <div className="flex h-full w-44 ml-4 flex-col border-l border-border pl-4">
                  {timeHeader}
                  {/* The picker fills whatever height the calendar gives
                      the row — absolutely positioned so its long lists
                      never stretch the popover themselves. */}
                  <div className="relative flex-1 min-h-32">
                    <TimePicker
                      value={timeSource}
                      onChange={handleTimeChange}
                      format={timeFormat}
                      minuteStep={minuteStep}
                      minTime={minTime}
                      maxTime={maxTime}
                      color={color}
                      className="absolute inset-0 h-auto"
                    />
                  </div>
                </div>
              </Fold>
            </div>

            <Fold show={railOpen && !sideLayout} axis="y" instant={reduceMotion} className="overflow-hidden">
              <div className="mt-4 pt-4 border-t border-border">
                {timeHeader}
                <TimePicker
                  value={timeSource}
                  onChange={handleTimeChange}
                  format={timeFormat}
                  minuteStep={minuteStep}
                  minTime={minTime}
                  maxTime={maxTime}
                  color={color}
                />
              </div>
            </Fold>

            {/* Done confirms the day and its time, so it rides in with the
                panel rather than sitting under an empty calendar. */}
            <Fold show={railOpen} axis="y" instant={reduceMotion} className="overflow-hidden">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                className={cn(
                  "mt-3 w-full h-9 rounded-lg text-sm font-semibold transition-colors",
                  theme.bg,
                )}
              >
                Done
              </button>
            </Fold>
          </div>
        </div>

        {/* Helper & Error Text */}
        {error && (
          <p className="text-xs font-semibold text-red-500 flex items-center gap-1 mt-0.5">
            <AlertCircle className="w-3.5 h-3.5" /> {error}
          </p>
        )}
        {helperText && !error && (
          <p className="text-xs font-medium text-muted-foreground mt-0.5">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);
DatePickerBlock.displayName = "DatePickerBlock";
