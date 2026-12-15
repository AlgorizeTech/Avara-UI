"use client";

import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  CalendarIcon,
  ChevronDownIcon,
} from "@/components/custom/ui/animated-icons";
import { DatePickerPanel, type DatePickerTimeFormat } from "./internal/DatePickerPanel";
import {
  DATE_PICKER_CSS,
  FOCUS,
  SOFT,
  TRAY_SHADOW,
  WELL,
  WELL_ACTIVE,
  FIELD_HOVER,
  startOfDay,
  useSwapIn,
} from "@/components/custom/ui/date-picker-kit";

export type { DatePickerTimeFormat };

export interface DatePickerBlockProps {
  /** The selected date. Omit it to let the picker keep its own state. */
  value?: Date | null;
  onChange?: (date: Date) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  /** Turns the field's ring red and replaces `helperText`. */
  error?: string;
  disabled?: boolean;
  /** Greys out every day before today. */
  disablePast?: boolean;
  /** Earliest selectable day (inclusive). With `disablePast`, the later bound wins. */
  minDate?: Date;
  /** Latest selectable day (inclusive). */
  maxDate?: Date;
  /** First day of the week: 1 = Monday (default), 0 = Sunday. */
  weekStartsOn?: 0 | 1;
  /** Adds hour, minute and AM / PM controls. The popover then stays open until Done. */
  showTime?: boolean;
  /** 12-hour clock with AM / PM, or 24-hour. Default "12h". */
  timeFormat?: DatePickerTimeFormat;
  /** Minute granularity of the time stepper. Default 5. */
  minuteStep?: number;
  /** Draws the calendar on the page instead of in a popover. */
  inline?: boolean;
  /** Called when the calendar opens or closes, e.g. to make room for it on the page. */
  onOpenChange?: (open: boolean) => void;
  /** BCP 47 locale for month, weekday and date names. Default "en-US". */
  locale?: string;
  className?: string;
}

export const DatePickerBlock = forwardRef<HTMLDivElement, DatePickerBlockProps>(
  (
    {
      value,
      onChange,
      placeholder = "Pick a date",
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
      inline = false,
      locale = "en-US",
      onOpenChange,
      className,
    },
    ref,
  ) => {
    const uid = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [inner, setInner] = useState<Date | null>(null);

    const current = value === undefined ? inner : value;
    const commit = (date: Date) => {
      if (value === undefined) setInner(date);
      onChange?.(date);
    };

    // The earliest bound is the later of `minDate` and today (with `disablePast`).
    const min = (() => {
      const bounds = [minDate && startOfDay(minDate), disablePast ? startOfDay(new Date()) : undefined].filter(
        (d): d is Date => !!d,
      );
      return bounds.length ? new Date(Math.max(...bounds.map((d) => d.getTime()))) : undefined;
    })();
    const max = maxDate && startOfDay(maxDate);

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
      const onKey = (e: KeyboardEvent) => {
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

    const dayText = current
      ? new Intl.DateTimeFormat(locale, {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        }).format(current)
      : null;
    const timeText =
      current && showTime
        ? new Intl.DateTimeFormat(locale, {
            hour: "numeric",
            minute: "2-digit",
            hour12: timeFormat === "12h",
          }).format(current)
        : null;
    const fieldText = useSwapIn<HTMLSpanElement>(`${dayText}${timeText}`, 0, 6);

    const panel = (
      <DatePickerPanel
        value={current}
        onChange={commit}
        onPick={() => window.setTimeout(() => close(true), 260)}
        onDone={() => close(true)}
        min={min}
        max={max}
        weekStartsOn={weekStartsOn}
        locale={locale}
        showTime={showTime}
        timeFormat={timeFormat}
        minuteStep={minuteStep}
        open={inline ? true : open}
        focusOnOpen={!inline}
      />
    );

    // The time rail unfolds once a day is picked, widening the card on wider screens.
    const wide = showTime && !!current;
    const described = error ? `${uid}-error` : helperText ? `${uid}-help` : undefined;

    return (
      <div ref={ref} className={cn("w-full", className)}>
        {label && (
          <label
            htmlFor={inline ? undefined : `${uid}-trigger`}
            className="mb-2 block text-sm font-medium text-foreground"
          >
            {label}
          </label>
        )}

        {inline ? (
          <div
            role="group"
            aria-label={label ?? "Calendar"}
            aria-disabled={disabled}
            className={cn(
              "mx-auto w-full max-w-[20rem] rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] transition-[max-width] duration-700 dark:ring-border/60 motion-reduce:transition-none",
              SOFT,
              wide && "sm:max-w-[32rem]",
              TRAY_SHADOW,
              disabled && "pointer-events-none opacity-60",
            )}
          >
            {panel}
          </div>
        ) : (
          // The root keeps the closed field's height (44px well + 6px margin each side),
          // so the tray that grows from its top floats over what follows: no layout shift.
          <div ref={rootRef} className="relative z-10 h-14 w-full data-[state=open]:z-50" data-state={open ? "open" : "closed"}>
            <style>{DATE_PICKER_CSS}</style>
            <div
              data-state={open ? "open" : "closed"}
              className={cn(
                "ui-dp absolute left-0 top-0 w-full rounded-[1.75rem] bg-card p-1.5",
                "transition-[box-shadow,width] duration-700 motion-reduce:transition-none",
                SOFT,
                // The time rail widens the tray past the field once a day is picked.
                wide && "sm:w-[max(100%,min(32rem,calc(100vw-2rem)))]",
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
                  error && "ring-2 ring-destructive/50",
                )}
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full bg-card text-foreground",
                    "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
                  )}
                >
                  <CalendarIcon className="size-4" />
                </span>
                <span
                  ref={fieldText}
                  className={cn(
                    "min-w-0 flex-1 truncate",
                    current ? "font-medium text-foreground" : "text-muted-foreground",
                  )}
                >
                  {current ? (
                    <>
                      {dayText}
                      {timeText && <span className="text-muted-foreground"> · {timeText}</span>}
                    </>
                  ) : (
                    placeholder
                  )}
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
                aria-label={label ?? "Choose a date"}
                inert={!open}
                data-state={open ? "open" : "closed"}
                className="ui-dp-panel"
              >
                <div className="ui-dp-inner">
                  <div
                    className={cn(
                      "mx-auto w-full max-w-[20rem]",
                      showTime && "sm:max-w-none",
                    )}
                  >
                    {panel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {error ? (
          <p id={`${uid}-error`} role="alert" className="mt-2 text-xs text-destructive">
            {error}
          </p>
        ) : helperText ? (
          <p id={`${uid}-help`} className="mt-2 text-xs text-muted-foreground">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);
DatePickerBlock.displayName = "DatePickerBlock";
