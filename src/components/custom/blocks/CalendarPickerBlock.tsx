"use client";

import * as React from "react";
import { DayButton, DayPicker, getDefaultClassNames } from "react-day-picker";

import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/custom/ui/animated-icons";
import { useActivePill, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { buttonVariants } from "../ui/button-variants";

// A react-day-picker wrapper: a date grid you drop into a form, popover or card.
// Colours come from the theme tokens (`primary`, `muted`, `ring`). Two pills slide
// over the grid (DESIGN.md, sliding pill indicator and hover pill): a soft tint
// that follows the pointer, and a primary pill that glides to the selected day in
// single mode. Range and multiple modes keep a fill on each selected cell.

const NAV_BUTTON =
  "size-(--cell-size) rounded-full p-0 cursor-pointer select-none text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground dark:hover:bg-foreground/[0.06] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] aria-disabled:opacity-40 aria-disabled:hover:bg-transparent";

const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

type PillContext = {
  /** True when one pill slides to the selected day (single mode). */
  slide: boolean;
  hoverRef: React.Ref<HTMLSpanElement>;
  activeRef: React.Ref<HTMLSpanElement>;
  containerProps: ReturnType<
    typeof useHoverPill<HTMLDivElement>
  >["containerProps"];
};

const PillCtx = React.createContext<PillContext | null>(null);

// Defined once at module level: a component created inside Calendar would remount
// the whole grid on every render and wipe the pills.
function CalendarRoot({
  className,
  rootRef,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  rootRef?: React.Ref<HTMLDivElement>;
}) {
  const pills = React.useContext(PillCtx);
  return (
    <div
      data-slot="calendar"
      ref={rootRef}
      className={cn("relative", className)}
      {...props}
      {...pills?.containerProps}
    >
      {pills ? (
        <>
          <span
            ref={pills.hoverRef}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-[5] rounded-full bg-foreground/[0.06] opacity-0"
          />
          {pills.slide ? (
            <span
              ref={pills.activeRef}
              aria-hidden
              className={cn(
                "pointer-events-none absolute top-0 left-0 z-[6] rounded-full bg-primary opacity-0",
                "shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_16px_-6px_rgba(0,0,0,0.3)]",
              )}
            />
          ) : null}
        </>
      ) : null}
      {children}
    </div>
  );
}

function CalendarChevron({
  className,
  orientation,
  ...props
}: {
  className?: string;
  orientation?: "up" | "down" | "left" | "right";
} & React.SVGProps<SVGSVGElement>) {
  const Icon =
    orientation === "left"
      ? ChevronLeftIcon
      : orientation === "right"
        ? ChevronRightIcon
        : ChevronDownIcon;
  return <Icon className={cn("size-4 cursor-pointer", className)} {...props} />;
}
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  /** Button style used for the nav and day cells. */
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
}) {
  const defaultClassNames = getDefaultClassNames();
  const {
    containerProps,
    pillRef: hoverRef,
    hide,
  } = useHoverPill<HTMLDivElement>();
  const activeRef = useActivePill();
  // The grid changes under the pointer when the month turns: drop the hover pill,
  // and re-render so the active pill re-measures against the new month.
  const [, setMonthTick] = React.useState(0);
  const slide = props.mode === "single";
  const pills: PillContext = { slide, hoverRef, activeRef, containerProps };
  const onMonthChange = props.onMonthChange;
  return (
    <PillCtx.Provider value={pills}>
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn(
          "bg-card group/calendar rounded-2xl p-3 [--cell-size:--spacing(9)]",
          SURFACE_SHADOW,
          "[[data-slot=card-content]_&]:bg-transparent [[data-slot=card-content]_&]:shadow-none [[data-slot=popover-content]_&]:bg-transparent [[data-slot=popover-content]_&]:shadow-none",
          String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
          String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
          className,
        )}
        captionLayout={captionLayout}
        formatters={{
          formatMonthDropdown: (date) =>
            date.toLocaleString("en-US", { month: "short" }),
          ...formatters,
        }}
        classNames={{
          root: cn("w-fit", defaultClassNames.root),
          months: cn(
            "flex gap-4 flex-col md:flex-row relative",
            defaultClassNames.months,
          ),
          month: cn("flex flex-col w-full gap-4", defaultClassNames.month),
          nav: cn(
            "flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between",
            defaultClassNames.nav,
          ),
          button_previous: cn(
            buttonVariants({ variant: buttonVariant }),
            NAV_BUTTON,
            defaultClassNames.button_previous,
          ),
          button_next: cn(
            buttonVariants({ variant: buttonVariant }),
            NAV_BUTTON,
            defaultClassNames.button_next,
          ),
          month_caption: cn(
            "flex items-center justify-center h-(--cell-size) w-full px-(--cell-size)",
            defaultClassNames.month_caption,
          ),
          dropdowns: cn(
            "w-full flex items-center text-sm font-medium justify-center h-(--cell-size) gap-1.5",
            defaultClassNames.dropdowns,
          ),
          dropdown_root: cn(
            "relative bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] has-focus:ring-ring/50 has-focus:ring-[3px] rounded-full cursor-pointer",
            defaultClassNames.dropdown_root,
          ),
          dropdown: cn(
            "absolute bg-popover inset-0 opacity-0 cursor-pointer",
            defaultClassNames.dropdown,
          ),
          caption_label: cn(
            "select-none font-medium cursor-pointer",
            captionLayout === "label"
              ? "text-sm"
              : "rounded-md pl-2 pr-1 flex items-center gap-1 text-sm h-8 [&>svg]:text-muted-foreground [&>svg]:size-3.5",
            defaultClassNames.caption_label,
          ),
          ...({ table: "w-full border-collapse" } as Record<string, string>),
          weekdays: cn("flex", defaultClassNames.weekdays),
          weekday: cn(
            "text-muted-foreground rounded-md flex-1 font-normal text-[0.75rem] tracking-wide select-none",
            defaultClassNames.weekday,
          ),
          week: cn("flex w-full mt-2", defaultClassNames.week),
          week_number_header: cn(
            "select-none w-(--cell-size)",
            defaultClassNames.week_number_header,
          ),
          week_number: cn(
            "text-[0.8rem] select-none text-muted-foreground",
            defaultClassNames.week_number,
          ),
          day: cn(
            "relative w-full h-full p-0 text-center cursor-pointer [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md group/day aspect-square select-none tabular-nums",
            defaultClassNames.day,
          ),
          range_start: cn(
            "rounded-l-md bg-muted",
            defaultClassNames.range_start,
          ),
          range_middle: cn("rounded-none", defaultClassNames.range_middle),
          range_end: cn("rounded-r-md bg-muted", defaultClassNames.range_end),
          today: cn(
            "bg-[#F7F7F6] dark:bg-background/50 text-foreground font-medium rounded-full data-[selected=true]:rounded-full data-[selected=true]:bg-transparent",
            defaultClassNames.today,
          ),
          outside: cn(
            "text-muted-foreground aria-selected:text-muted-foreground",
            defaultClassNames.outside,
          ),
          disabled: cn(
            "text-muted-foreground opacity-40 pointer-events-none",
            defaultClassNames.disabled,
          ),
          hidden: cn("invisible", defaultClassNames.hidden),
          ...classNames,
        }}
        components={{
          Root: CalendarRoot,
          Chevron: CalendarChevron,
          DayButton: CalendarDayButton,
          WeekNumber: ({ children, ...props }) => (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          ),
          ...components,
        }}
        {...props}
        onMonthChange={(month) => {
          hide();
          setMonthTick((n) => n + 1);
          onMonthChange?.(month);
        }}
      />
    </PillCtx.Provider>
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames();
  const slide = React.useContext(PillCtx)?.slide ?? false;
  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  const single =
    modifiers.selected &&
    !modifiers.range_start &&
    !modifiers.range_end &&
    !modifiers.range_middle;

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString("en-US")}
      // The sliding hover pill tracks every day you can pick.
      data-pill={modifiers.disabled ? undefined : ""}
      // The sliding active pill sits under this day in single mode.
      data-active={slide && single ? "true" : undefined}
      data-selected-single={single}
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        // Hover and active fills belong to the pills, so the cell itself stays clear.
        "relative z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-full leading-none font-normal cursor-pointer",
        "hover:bg-transparent dark:hover:bg-transparent hover:text-foreground",
        "transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50",
        "[&>span]:text-xs [&>span]:opacity-70",
        // Single mode: the pill supplies the fill, the cell only turns its text.
        "data-[active=true]:font-medium data-[active=true]:text-primary-foreground data-[active=true]:hover:text-primary-foreground",
        // Multiple mode: each selected cell carries its own fill.
        "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:hover:bg-primary data-[selected-single=true]:hover:text-primary-foreground data-[selected-single=true]:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_16px_-6px_rgba(0,0,0,0.3)]",
        "data-[active=true]:bg-transparent data-[active=true]:hover:bg-transparent data-[active=true]:shadow-none",
        // Range: soft band in the middle, primary caps on the ends.
        "data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-middle=true]:hover:bg-muted",
        "data-[range-start=true]:rounded-l-full data-[range-start=true]:rounded-r-md data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:hover:bg-primary data-[range-start=true]:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_16px_-6px_rgba(0,0,0,0.3)]",
        "data-[range-end=true]:rounded-r-full data-[range-end=true]:rounded-l-md data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:hover:bg-primary data-[range-end=true]:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_16px_-6px_rgba(0,0,0,0.3)]",
        "motion-reduce:transition-none",
        defaultClassNames.day,
        className,
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
