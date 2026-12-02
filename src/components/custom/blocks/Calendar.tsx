"use client";

import {
  CalendarIcon,
  Calendar1Icon as Calendar1,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon as ChevronLeft,
  ChevronLeftIcon,
  ChevronRightIcon as ChevronRight,
  ChevronRightIcon,
  ClockIcon as Clock,
  DownloadIcon as Download,
  Edit2Icon as Edit2,
  type IconComponent,
  MenuIcon as Menu,
  PlusIcon as Plus,
  Trash2Icon as Trash2,
  XIcon as X,
} from "@/components/custom/ui/animated-icons";
import * as React from "react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { DayButton, DayPicker, getDefaultClassNames } from "react-day-picker";

import { accentTokens, isDefaultAccent, resolveAccent } from "@/lib/accent";
import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { buttonVariants } from "../ui/button-variants";
import { SelectBlock } from "./SelectBlock";

type BrandIcon = (props: { className?: string }) => React.ReactElement;

const MeetIcon: BrandIcon = ({ className }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className}>
    <path fill="#00832d" d="M14.5 8.2v7.6l3.1 2.6c.5.4 1.2.1 1.2-.5V6.1c0-.6-.7-.9-1.2-.5z" />
    <path fill="#0066da" d="M2 8.2h12.5v7.6H2z" />
    <path fill="#e94235" d="M2 8.2V5.8C2 4.8 2.8 4 3.8 4H9l5.5 4.2z" />
    <path fill="#ffba00" d="M2 15.8v2.4c0 1 .8 1.8 1.8 1.8H9l5.5-4.2z" />
    <path fill="#00ac47" d="M9 4h4.7c.5 0 .8.4.8.8v3.4z" />
    <path fill="#00832d" d="M14.5 15.8V19.2c0 .5-.4.8-.8.8H9z" />
  </svg>
);

const SlackIcon: BrandIcon = ({ className }) => (
  <svg aria-hidden viewBox="0 0 512 512" fill="none" className={className}>
    <g strokeLinecap="round" strokeWidth="78">
      <path stroke="#36c5f0" d="m110 207h97m0-97h.1v-.1" />
      <path stroke="#2eb67d" d="m305 110v97m97 0v.1h.1" />
      <path stroke="#ecb22e" d="m402 305h-97m0 97h-.1v.1" />
      <path stroke="#e01e5a" d="M110 305h.1v.1m97 0v97" />
    </g>
  </svg>
);

const DiscordIcon: BrandIcon = ({ className }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="#5865F2" className={className}>
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
  </svg>
);

const PLATFORM_ICON: Record<string, BrandIcon> = {
  meet: MeetIcon,
  slack: SlackIcon,
  discord: DiscordIcon,
};
const EVENT_TYPE_OPTIONS = [
  { label: "Pentest", value: "pentest" },
  { label: "Kick-Off", value: "kickoff" },
];

const EVENT_PLATFORM_OPTIONS = [
  { label: "Google Meet", value: "meet" },
  { label: "Slack", value: "slack" },
  { label: "Discord", value: "discord" },
];

// ==========================================
// VARIANT & COLOR CONFIGURATION
// ==========================================
export type CalendarVariant = "default" | "minimal" | "glass" | "liquid-glass";

export function LiquidGlassSvgFilter() {
  return (
    <>
      <img
        src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: "fixed",
          top: "-9999px",
          left: "-9999px",
          width: "1px",
          height: "1px",
          opacity: 0,
          pointerEvents: "none",
        }}
      />
      <svg
        style={{
          position: "fixed",
          top: "-9999px",
          left: "-9999px",
          width: 0,
          height: 0,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        <defs>
          <filter
            id="glass-blur"
            x="0"
            y="0"
            width="100%"
            height="100%"
            filterUnits="objectBoundingBox"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.003 0.007"
              numOctaves="1"
              result="turbulence"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale="200"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
}

const TIME_SLOTS = [
  { label: "12:00 AM", startHour: 0, timeStr: "00:00" },
  { label: "1:00 AM", startHour: 1, timeStr: "01:00" },
  { label: "2:00 AM", startHour: 2, timeStr: "02:00" },
  { label: "3:00 AM", startHour: 3, timeStr: "03:00" },
  { label: "4:00 AM", startHour: 4, timeStr: "04:00" },
  { label: "5:00 AM", startHour: 5, timeStr: "05:00" },
  { label: "6:00 AM", startHour: 6, timeStr: "06:00" },
  { label: "7:00 AM", startHour: 7, timeStr: "07:00" },
  { label: "8:00 AM", startHour: 8, timeStr: "08:00" },
  { label: "9:00 AM", startHour: 9, timeStr: "09:00" },
  { label: "10:00 AM", startHour: 10, timeStr: "10:00" },
  { label: "11:00 AM", startHour: 11, timeStr: "11:00" },
  { label: "12:00 PM", startHour: 12, timeStr: "12:00" },
  { label: "1:00 PM", startHour: 13, timeStr: "13:00" },
  { label: "2:00 PM", startHour: 14, timeStr: "14:00" },
  { label: "3:00 PM", startHour: 15, timeStr: "15:00" },
  { label: "4:00 PM", startHour: 16, timeStr: "16:00" },
  { label: "5:00 PM", startHour: 17, timeStr: "17:00" },
  { label: "6:00 PM", startHour: 18, timeStr: "18:00" },
  { label: "7:00 PM", startHour: 19, timeStr: "19:00" },
  { label: "8:00 PM", startHour: 20, timeStr: "20:00" },
  { label: "9:00 PM", startHour: 21, timeStr: "21:00" },
  { label: "10:00 PM", startHour: 22, timeStr: "22:00" },
  { label: "11:00 PM", startHour: 23, timeStr: "23:00" },
];

const getSlotIndexForTime = (timeStr?: string) => {
  if (!timeStr) return 2;
  const parts = timeStr.split(":");
  const hour = parseInt(parts[0], 10);
  if (isNaN(hour)) return 2;

  for (let i = TIME_SLOTS.length - 1; i >= 0; i--) {
    if (hour >= TIME_SLOTS[i].startHour) {
      return i;
    }
  }
  return 0;
};

/** `"default"` is black in light mode and white in dark mode; any CSS colour or docs picker swatch name restyles the accents. */
export type CalendarColor = "default" | (string & {});

const dashboardVariants: Record<CalendarVariant, Record<string, string>> = {
  default: {
    wrapper:
      "bg-card text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    sidebar:
      "bg-card text-card-foreground",
    header:
      "bg-card text-card-foreground",
    gridOuter: "px-3 pb-3 lg:px-6 lg:pb-6",
    gridGap: "gap-1 lg:gap-2",
    gridHeader: "bg-card/95 backdrop-blur-sm",
    cellBg: "rounded-[6px] sm:rounded-xl lg:rounded-[1.15rem] bg-[#F7F7F6] dark:bg-background/50",
  },
  minimal: {
    wrapper: "bg-transparent border-none",
    sidebar:
      "bg-[#F7F7F6] dark:bg-background/50 rounded-[1.25rem] lg:mr-6",
    header: "bg-transparent border-none mb-4 rounded-xl",
    gridOuter: "bg-transparent p-0",
    gridGap: "gap-2 sm:gap-3",
    gridHeader: "bg-background/90 backdrop-blur-sm",
    cellBg: "rounded-[6px] sm:rounded-xl lg:rounded-[1.15rem] bg-[#F7F7F6] dark:bg-background/50",
  },
  glass: {
    wrapper:
      "bg-white/30 dark:bg-black/25 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-2xl text-neutral-900 dark:text-white",
    sidebar:
      "bg-white/20 dark:bg-black/20 border-r border-white/30 dark:border-white/10",
    header: "bg-transparent border-b border-white/30 dark:border-white/10",
    gridOuter: "bg-white/20 dark:bg-black/20 p-px",
    gridGap: "gap-px",
    gridHeader:
      "bg-white/30 dark:bg-black/30 backdrop-blur-md border-b border-white/30 dark:border-white/10",
    cellBg:
      "bg-white/25 dark:bg-black/30 backdrop-blur-sm",
  },
  "liquid-glass": {
    wrapper:
      "bg-transparent border-0 shadow-[0_25px_60px_rgba(0,0,0,0.45)] text-white rounded-[22px] sm:rounded-[28px] [--foreground:#ffffff] [--muted-foreground:rgba(255,255,255,0.75)] [--color-foreground:#ffffff] [--color-muted-foreground:rgba(255,255,255,0.75)]",
    sidebar:
      "bg-white/[0.06] dark:bg-white/[0.04] border-r border-white/20 text-white",
    header: "bg-white/[0.04] dark:bg-white/[0.02] border-b border-white/20 text-white",
    gridOuter: "bg-white/15 p-px",
    gridGap: "gap-px",
    gridHeader:
      "bg-white/[0.08] dark:bg-white/[0.05] backdrop-blur-xs border-b border-white/20 text-white",
    cellBg:
      "bg-white/[0.03] text-white",
  },
};

/** Every accent runs through `--primary`, which the root points at the `color` prop (black and white by default). */
const PRIMARY_THEME: Record<string, string> = {
  primaryBg: "bg-primary hover:opacity-90 text-primary-foreground shadow-sm",
  primaryText: "text-primary",
  lightBg: "bg-primary/15 text-primary dark:bg-primary/20 dark:text-primary",
  focusRing: "focus:ring-ring",
  pulse: "bg-primary",
};

// --- START: react-day-picker wrapper ---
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
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "bg-background group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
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
          "size-(--cell-size) aria-disabled:opacity-50 p-0 cursor-pointer select-none",
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) aria-disabled:opacity-50 p-0 cursor-pointer select-none",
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
          "relative bg-[#F7F7F6] dark:bg-background/50 has-focus:ring-ring/50 has-focus:ring-[3px] rounded-full cursor-pointer",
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
          "text-muted-foreground rounded-md flex-1 font-normal text-[0.8rem] select-none",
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
          "relative w-full h-full p-0 text-center cursor-pointer [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md group/day aspect-square select-none",
          defaultClassNames.day,
        ),
        range_start: cn(
          "rounded-l-md bg-muted",
          defaultClassNames.range_start,
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("rounded-r-md bg-muted", defaultClassNames.range_end),
        today: cn(
          "bg-[#F7F7F6] dark:bg-background/50 text-foreground rounded-full data-[selected=true]:rounded-full",
          defaultClassNames.today,
        ),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside,
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled,
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => (
          <div
            data-slot="calendar"
            ref={rootRef}
            className={cn(className)}
            {...props}
          />
        ),
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left")
            return (
              <ChevronLeftIcon
                className={cn("size-4 cursor-pointer", className)}
                {...props}
              />
            );
          if (orientation === "right")
            return (
              <ChevronRightIcon
                className={cn("size-4 cursor-pointer", className)}
                {...props}
              />
            );
          return (
            <ChevronDownIcon
              className={cn("size-4 cursor-pointer", className)}
              {...props}
            />
          );
        },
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
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames();
  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString("en-US")}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "data-[selected-single=true]:rounded-full data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal cursor-pointer group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className,
      )}
      {...props}
    />
  );
}
// --- END: react-day-picker wrapper ---

function useThemeDetector() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

const formatDisplayDate = (dateStr: string) => {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const dt = new Date(y, m - 1, d);
  const day = String(dt.getDate()).padStart(2, "0");
  const month = dt.toLocaleString("en-US", { month: "short" });
  const year = dt.getFullYear();
  return `${day}-${month}-${year}`;
};

const formatDisplayTime = (timeStr: string) => {
  if (!timeStr) return "12:00 PM";
  const [hStr, mStr] = timeStr.split(":");
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr || "0", 10);
  if (isNaN(h)) return timeStr;
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  h = h ? h : 12;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
};

function CustomDatePicker({
  value,
  onChange,
  variant,
  theme,
}: {
  value: string;
  onChange: (val: string) => void;
  variant?: CalendarVariant;
  theme: Record<string, string>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const initialDate = useMemo(() => {
    if (!value) return new Date();
    const [y, m, d] = value.split("-").map(Number);
    if (y && m && d) return new Date(y, m - 1, d);
    return new Date();
  }, [value]);

  const [viewDate, setViewDate] = useState<Date>(initialDate);

  const [prevSync, setPrevSync] = useState({ value, isOpen });
  if (prevSync.value !== value || prevSync.isOpen !== isOpen) {
    setPrevSync({ value, isOpen });
    if (value) {
      const [y, m, d] = value.split("-").map(Number);
      if (y && m && d) setViewDate(new Date(y, m - 1, d));
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();

  const calendarCells = useMemo(() => {
    const cells: { day: number; isCurrentMonth: boolean; dateKey: string }[] = [];
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const startOffset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInCurrentMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    for (let i = startOffset - 1; i >= 0; i--) {
      const d = daysInPrevMonth - i;
      const prevDate = new Date(currentYear, currentMonth - 1, d);
      cells.push({
        day: d,
        isCurrentMonth: false,
        dateKey: `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
      });
    }

    for (let i = 1; i <= daysInCurrentMonth; i++) {
      cells.push({
        day: i,
        isCurrentMonth: true,
        dateKey: `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`,
      });
    }

    const totalCells = cells.length > 35 ? 42 : 35;
    const remaining = totalCells - cells.length;
    for (let i = 1; i <= remaining; i++) {
      const nextDate = new Date(currentYear, currentMonth + 1, i);
      cells.push({
        day: i,
        isCurrentMonth: false,
        dateKey: `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`,
      });
    }

    return cells;
  }, [currentYear, currentMonth]);

  return (
    <div ref={containerRef} className="relative">
      <label
        className={cn(
          "block text-sm font-medium mb-1",
          variant === "liquid-glass"
            ? "text-white/90"
            : variant === "glass"
              ? "text-neutral-800 dark:text-white/90"
              : "text-foreground",
        )}
      >
        Date
      </label>
      <input type="hidden" name="date" value={value} />
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full cursor-pointer flex items-center justify-between border rounded-full px-4 py-2.5 text-sm bg-transparent transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring",
          variant === "liquid-glass"
            ? "border-white/25 text-white bg-white/10 hover:bg-white/15 focus:bg-white/20 focus:border-white/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]"
            : variant === "glass"
              ? "border-black/15 text-neutral-900 bg-black/5 hover:bg-black/10 focus:bg-white/40 focus:border-black/30 dark:border-white/25 dark:text-white dark:bg-white/10 dark:hover:bg-white/15 dark:focus:bg-white/20 dark:focus:border-white/50"
              : "border-transparent text-foreground bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70",
          isOpen && (theme.focusRing || "ring-2 ring-primary/20"),
        )}
      >
        <span className="font-medium truncate">{formatDisplayDate(value) || "Pick a date"}</span>
        <CalendarIcon
          className={cn(
            "w-4 h-4 shrink-0 opacity-70 cursor-pointer",
            variant === "liquid-glass"
              ? "text-white/80"
              : variant === "glass"
                ? "text-neutral-700 dark:text-white/80"
                : "text-muted-foreground",
          )}
        />
      </button>

      {isOpen && (
        <div
          className={cn(
            "absolute top-full left-0 mt-2 z-50 w-72 rounded-[1.25rem] border p-3.5 shadow-2xl avara-cal-pop cursor-default",
            variant === "liquid-glass"
              ? "bg-black/50 backdrop-blur-3xl border border-white/30 text-white shadow-[0_25px_60px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.4),inset_-1px_-1px_1px_rgba(255,255,255,0.15)]"
              : variant === "glass"
                ? "bg-white/45 dark:bg-black/60 backdrop-blur-3xl border-white/50 dark:border-white/20 text-neutral-900 dark:text-white shadow-2xl"
                : "bg-card text-card-foreground border-transparent shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold">
              {viewDate.toLocaleString("en-US", { month: "long" })} {currentYear}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setViewDate(new Date(currentYear, currentMonth - 1, 1));
                }}
                className={cn(
                  "p-1.5 rounded-full transition-colors duration-500 cursor-pointer",
                  variant === "liquid-glass"
                    ? "hover:bg-white/20 text-white border border-white/20"
                    : variant === "glass"
                      ? "hover:bg-black/10 dark:hover:bg-white/15"
                      : "hover:bg-[#F7F7F6] dark:hover:bg-background/50",
                )}
              >
                <ChevronLeft className="w-4 h-4 cursor-pointer" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setViewDate(new Date(currentYear, currentMonth + 1, 1));
                }}
                className={cn(
                  "p-1.5 rounded-full transition-colors duration-500 cursor-pointer",
                  variant === "liquid-glass"
                    ? "hover:bg-white/20 text-white border border-white/20"
                    : variant === "glass"
                      ? "hover:bg-black/10 dark:hover:bg-white/15"
                      : "hover:bg-[#F7F7F6] dark:hover:bg-background/50",
                )}
              >
                <ChevronRight className="w-4 h-4 cursor-pointer" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
              <span key={d} className="text-[11px] font-medium opacity-60">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarCells.map((cell, idx) => {
              const isSelected = cell.dateKey === value;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange(cell.dateKey);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "h-8 w-8 mx-auto flex items-center justify-center rounded-full text-xs transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 cursor-pointer",
                    !cell.isCurrentMonth && (variant === "liquid-glass" ? "opacity-35 text-white/50" : "opacity-35"),
                    isSelected
                      ? variant === "liquid-glass"
                        ? "bg-white/30 text-white font-bold border border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                        : cn(theme.primaryBg, "font-bold text-white shadow-xs")
                      : variant === "liquid-glass"
                        ? "hover:bg-white/20 text-white"
                        : variant === "glass"
                          ? "hover:bg-black/10 dark:hover:bg-white/15 text-neutral-900 dark:text-white"
                          : "hover:bg-[#F7F7F6] dark:hover:bg-background/50 text-foreground",
                  )}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          <div className={cn(
            "mt-2 pt-2 border-t flex justify-between items-center text-xs",
            variant === "liquid-glass"
              ? "border-white/15 text-white"
              : "border-transparent",
          )}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const today = new Date();
                const k = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
                setViewDate(today);
                onChange(k);
                setIsOpen(false);
              }}
              className={cn(
                "font-semibold cursor-pointer px-2.5 py-1 rounded-lg transition-all",
                variant === "liquid-glass"
                  ? "bg-white/20 hover:bg-white/30 border border-white/30 text-white backdrop-blur-md shadow-xs"
                  : theme.primaryText || "text-primary font-semibold hover:underline",
              )}
            >
              Today
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              className={cn(
                "opacity-70 hover:opacity-100 cursor-pointer px-2 py-1 rounded transition-colors",
                variant === "liquid-glass" && "hover:bg-white/15 text-white",
              )}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CustomTimePicker({
  value,
  onChange,
  variant,
  theme,
}: {
  value: string;
  onChange: (val: string) => void;
  variant?: CalendarVariant;
  theme: Record<string, string>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { hour12, minute, ampm } = useMemo(() => {
    const [hStr, mStr] = (value || "12:00").split(":");
    let h = parseInt(hStr, 10);
    if (isNaN(h)) h = 12;
    let m = parseInt(mStr || "0", 10);
    if (isNaN(m)) m = 0;
    const period: "AM" | "PM" = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return { hour12: h12, minute: m, ampm: period };
  }, [value]);

  const updateTime = (nextH12: number, nextMin: number, nextPeriod: "AM" | "PM") => {
    let h24 = nextH12 % 12;
    if (nextPeriod === "PM") h24 += 12;
    const formatted = `${String(h24).padStart(2, "0")}:${String(nextMin).padStart(2, "0")}`;
    onChange(formatted);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const hoursList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const minutesList = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

  return (
    <div ref={containerRef} className="relative">
      <label
        className={cn(
          "block text-sm font-medium mb-1",
          variant === "liquid-glass"
            ? "text-white/90"
            : variant === "glass"
              ? "text-neutral-800 dark:text-white/90"
              : "text-foreground",
        )}
      >
        Time
      </label>
      <input type="hidden" name="time" value={value} />
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full cursor-pointer flex items-center justify-between border rounded-full px-4 py-2.5 text-sm bg-transparent transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring",
          variant === "liquid-glass"
            ? "border-white/25 text-white bg-white/10 hover:bg-white/15 focus:bg-white/20 focus:border-white/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]"
            : variant === "glass"
              ? "border-black/15 text-neutral-900 bg-black/5 hover:bg-black/10 focus:bg-white/40 focus:border-black/30 dark:border-white/25 dark:text-white dark:bg-white/10 dark:hover:bg-white/15 dark:focus:bg-white/20 dark:focus:border-white/50"
              : "border-transparent text-foreground bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70",
          isOpen && (theme.focusRing || "ring-2 ring-primary/20"),
        )}
      >
        <span className="font-medium truncate">{formatDisplayTime(value)}</span>
        <Clock
          className={cn(
            "w-4 h-4 shrink-0 opacity-70 cursor-pointer",
            variant === "liquid-glass"
              ? "text-white/80"
              : variant === "glass"
                ? "text-neutral-700 dark:text-white/80"
                : "text-muted-foreground",
          )}
        />
      </button>

      {isOpen && (
        <div
          className={cn(
            "absolute top-full right-0 mt-2 z-50 w-64 rounded-[1.25rem] border p-3.5 shadow-2xl avara-cal-pop cursor-default",
            variant === "liquid-glass"
              ? "bg-black/50 backdrop-blur-3xl border border-white/30 text-white shadow-[0_25px_60px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.4),inset_-1px_-1px_1px_rgba(255,255,255,0.15)]"
              : variant === "glass"
                ? "bg-white/45 dark:bg-black/60 backdrop-blur-3xl border-white/50 dark:border-white/20 text-neutral-900 dark:text-white shadow-2xl"
                : "bg-card text-card-foreground border-transparent shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={cn(
              "flex items-center justify-between mb-2 pb-1.5 border-b",
              variant === "liquid-glass" ? "border-white/20 text-white" : "border-transparent",
            )}
          >
            <span className={cn(
              "text-xs font-semibold uppercase tracking-wider",
              variant === "liquid-glass" ? "text-white/80" : "opacity-70",
            )}>
              Pick Time
            </span>
            <span className={cn(
              "text-xs font-bold",
              variant === "liquid-glass" ? "text-white drop-shadow-xs" : theme.primaryText || "text-primary",
            )}>
              {formatDisplayTime(value)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1 h-44 py-1">
            {/* Hour Column */}
            <HoverPillGroup variant={variant ?? "default"} className="flex flex-col overflow-y-auto pr-0.5 space-y-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="text-[10px] uppercase font-semibold text-center opacity-60 mb-0.5">Hr</span>
              {hoursList.map((h) => {
                const isActive = h === hour12;
                return (
                  <button
                    key={h}
                    data-pill
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTime(h, minute, ampm);
                    }}
                    className={cn(
                      "relative z-10 py-1 text-xs rounded-full transition-colors duration-500 cursor-pointer font-medium",
                      isActive
                        ? variant === "liquid-glass"
                          ? "bg-white/30 text-white font-bold border border-white/40 shadow-[0_0_10px_rgba(255,255,255,0.25),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                          : cn(theme.primaryBg, "text-white font-bold shadow-xs")
                        : variant === "liquid-glass"
                          ? "text-white/90"
                          : variant === "glass"
                            ? "text-neutral-800 dark:text-neutral-200"
                            : "text-foreground",
                    )}
                  >
                    {String(h).padStart(2, "0")}
                  </button>
                );
              })}
            </HoverPillGroup>

            {/* Minute Column */}
            <HoverPillGroup variant={variant ?? "default"} className="flex flex-col overflow-y-auto pr-0.5 space-y-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="text-[10px] uppercase font-semibold text-center opacity-60 mb-0.5">Min</span>
              {minutesList.map((m) => {
                const isActive = m === minute;
                return (
                  <button
                    key={m}
                    data-pill
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTime(hour12, m, ampm);
                    }}
                    className={cn(
                      "relative z-10 py-1 text-xs rounded-full transition-colors duration-500 cursor-pointer font-medium",
                      isActive
                        ? variant === "liquid-glass"
                          ? "bg-white/30 text-white font-bold border border-white/40 shadow-[0_0_10px_rgba(255,255,255,0.25),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                          : cn(theme.primaryBg, "text-white font-bold shadow-xs")
                        : variant === "liquid-glass"
                          ? "text-white/90"
                          : variant === "glass"
                            ? "text-neutral-800 dark:text-neutral-200"
                            : "text-foreground",
                    )}
                  >
                    {String(m).padStart(2, "0")}
                  </button>
                );
              })}
            </HoverPillGroup>

            {/* AM / PM Column */}
            <HoverPillGroup variant={variant ?? "default"} className="flex flex-col gap-1">
              <span className="text-[10px] uppercase font-semibold text-center opacity-60 mb-0.5">Period</span>
              {(["AM", "PM"] as const).map((p) => {
                const isActive = p === ampm;
                return (
                  <button
                    key={p}
                    data-pill
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTime(hour12, minute, p);
                    }}
                    className={cn(
                      "relative z-10 py-2 text-xs rounded-full font-semibold transition-colors duration-500 cursor-pointer",
                      isActive
                        ? variant === "liquid-glass"
                          ? "bg-white/30 text-white font-bold border border-white/40 shadow-[0_0_10px_rgba(255,255,255,0.25),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                          : cn(theme.primaryBg, "text-white font-bold shadow-xs")
                        : variant === "liquid-glass"
                          ? "text-white/90"
                          : variant === "glass"
                            ? "text-neutral-800 dark:text-neutral-200"
                            : "text-foreground",
                    )}
                  >
                    {p}
                  </button>
                );
              })}
            </HoverPillGroup>
          </div>

          <div
            className={cn(
              "mt-2 pt-2 border-t flex justify-end text-xs",
              variant === "liquid-glass" ? "border-white/15 text-white" : "border-transparent",
            )}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              className={cn(
                "cursor-pointer px-3 py-1 font-semibold rounded-lg transition-all",
                variant === "liquid-glass"
                  ? "bg-white/20 hover:bg-white/30 border border-white/30 text-white backdrop-blur-md shadow-xs"
                  : "opacity-70 hover:opacity-100",
              )}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// MOTION + SHARED STYLE TOKENS
// Calm, soft, premium (see DESIGN.md): content enters from blur + 8-14px down
// on the Soft settle curve, staggered. Pure CSS keyframes with `backwards`
// fill, so nothing (filter, transform) is left on an element once it rests.
// Only a `from` frame is given, so a faded cell keeps its own resting opacity.
// ==========================================
const CALENDAR_MOTION_CSS = `
@keyframes avara-cal-rise{from{opacity:0;transform:translateY(14px);filter:blur(10px)}}
@keyframes avara-cal-slide{from{opacity:0;transform:translateX(-14px);filter:blur(10px)}}
@keyframes avara-cal-pop{from{opacity:0;transform:translateY(8px) scale(.96);filter:blur(8px)}}
@keyframes avara-cal-fade{from{opacity:0}}
.avara-cal-rise{animation:avara-cal-rise .4s cubic-bezier(.22,1,.36,1) backwards}
.avara-cal-slide{animation:avara-cal-slide .35s cubic-bezier(.22,1,.36,1) backwards}
.avara-cal-pop{animation:avara-cal-pop .25s cubic-bezier(.22,1,.36,1) backwards}
.avara-cal-fade{animation:avara-cal-fade .2s cubic-bezier(.22,1,.36,1) backwards}
@media (prefers-reduced-motion:reduce){.avara-cal-rise,.avara-cal-slide,.avara-cal-pop,.avara-cal-fade{animation:none}}
`;

function CalendarMotionStyles() {
  return <style>{CALENDAR_MOTION_CSS}</style>;
}

/** Start delay for one of the `avara-cal-*` entrances. Authored in the base stagger, played at 2x. */
const at = (ms: number): React.CSSProperties => ({ animationDelay: `${ms / 2}ms` });

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL_PLAIN =
  "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70";

/** The pill that follows the pointer over a group of adjacent options. */
const HOVER_PILL: Record<Tone, string> = {
  plain: "bg-foreground/[0.06]",
  glass: "bg-black/10 dark:bg-white/15",
  liquid: "bg-white/15",
};

/**
 * A group of adjacent hoverable items (`data-pill`) with one highlight that
 * slides to the item under the pointer (DESIGN.md, Sliding hover pill). Items sit
 * above it (`relative z-10`) and keep only their text colour change.
 */
function HoverPillGroup({
  variant,
  className,
  rounded = "rounded-full",
  pillClass,
  children,
}: {
  variant: CalendarVariant;
  className?: string;
  rounded?: string;
  /** Extra classes for the pill, e.g. a z-index when the items have their own backgrounds. */
  pillClass?: string;
  children: React.ReactNode;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  return (
    <div {...containerProps} className={cn("relative", className)}>
      <span
        ref={pillRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-0 left-0 opacity-0",
          rounded,
          HOVER_PILL[toneOf(variant)],
          pillClass,
        )}
      />
      {children}
    </div>
  );
}

/** Default and minimal share one look (`plain`); the two glass variants keep their own. */
type Tone = "plain" | "glass" | "liquid";
const toneOf = (variant: CalendarVariant): Tone =>
  variant === "liquid-glass" ? "liquid" : variant === "glass" ? "glass" : "plain";

const TEXT: Record<Tone, string> = {
  plain: "text-foreground",
  glass: "text-neutral-900 dark:text-white",
  liquid: "text-white",
};
const MUTED: Record<Tone, string> = {
  plain: "text-muted-foreground",
  glass: "text-neutral-600 dark:text-white/70",
  liquid: "text-white/70",
};
/** Primary action on glass surfaces, where the theme primary (black) would swallow its own text. */
const PRIMARY_ON_SURFACE: Record<Exclude<Tone, "plain">, string> = {
  glass: "bg-neutral-900 text-white hover:opacity-90 dark:bg-white dark:text-neutral-900",
  liquid: "bg-white/35 text-white hover:bg-white/45 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]",
};
/** A button that sits in a surface: a soft gray well with a hover step. */
const WELL_BUTTON: Record<Tone, string> = {
  plain: `${WELL_PLAIN} text-foreground`,
  glass:
    "bg-white/40 hover:bg-white/60 text-neutral-900 backdrop-blur-md dark:bg-white/15 dark:hover:bg-white/25 dark:text-white",
  liquid:
    "bg-white/15 hover:bg-white/25 text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]",
};
const FIELD: Record<Tone, string> = {
  plain: `border-transparent text-foreground placeholder:text-muted-foreground ${WELL_PLAIN}`,
  glass:
    "border-black/15 text-neutral-900 placeholder:text-neutral-400 bg-black/5 hover:bg-black/10 focus:bg-white/40 focus:border-black/30 dark:border-white/25 dark:text-white dark:placeholder:text-white/50 dark:bg-white/10 dark:hover:bg-white/15 dark:focus:bg-white/20 dark:focus:border-white/50",
  liquid:
    "border-white/25 text-white placeholder:text-white/50 bg-white/10 hover:bg-white/15 focus:bg-white/20 focus:border-white/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]",
};

const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const parseKey = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const LIQUID_IMAGE =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

/** The refracted photo layers behind a liquid-glass surface. */
function LiquidBackdrop({
  rounded,
  position = "center",
  dim,
  glow = false,
}: {
  rounded: string;
  position?: string;
  dim: string;
  glow?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", rounded)}
    >
      <div
        className="absolute -inset-10"
        style={{
          backgroundImage: `url("${LIQUID_IMAGE}")`,
          backgroundSize: "cover",
          backgroundPosition: position,
          filter: "url(#glass-blur)",
          transform: "scale(1.1)",
        }}
      />
      <div className={cn("absolute inset-0 backdrop-blur-[2px]", dim)} />
      {glow && (
        <div
          className={cn("absolute inset-0", rounded)}
          style={{
            boxShadow:
              "0 20px 50px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 255, 255, 0.08)",
          }}
        />
      )}
    </div>
  );
}

/** Above the cell backgrounds (z-10), below an open popover (z-30). */
const CELL_PILL_Z = "z-[15]";

const LIQUID_ROUND = "rounded-[22px] sm:rounded-[28px]";

// ==========================================
// FILTERS
// ==========================================
type FilterItem = {
  value: string;
  label: string;
  /** Colour bar for an event type. */
  swatch?: string;
  /** Logo for a platform. */
  Icon?: IconComponent;
  iconClass?: string;
};

type FilterGroup = {
  key: keyof FilterState;
  label: string;
  items: FilterItem[];
};

const FILTER_GROUPS: FilterGroup[] = [
  {
    key: "types",
    label: "Events",
    items: [
      { value: "pentest", label: "Pentest", swatch: "bg-yellow-400" },
      { value: "kickoff", label: "Kick-Off", swatch: "bg-emerald-500" },
    ],
  },
  {
    key: "platforms",
    label: "Platforms",
    items: [
      { value: "meet", label: "Google Meet", Icon: MeetIcon },
      { value: "slack", label: "Slack", Icon: SlackIcon },
      { value: "discord", label: "Discord", Icon: DiscordIcon },
    ],
  },
];

const PLATFORM_LABEL: Record<string, string> = {
  meet: "Google Meet",
  slack: "Slack",
  discord: "Discord",
};

type FilterState = {
  types: Record<string, boolean>;
  platforms: Record<string, boolean>;
  noteTypes: Record<string, boolean>;
};

function FilterPanel({
  groups,
  filters,
  onToggle,
  variant,
  theme,
  onWell = false,
}: {
  groups: FilterGroup[];
  filters: FilterState;
  onToggle: (category: keyof FilterState, key: string) => void;
  variant: CalendarVariant;
  theme: Record<string, string>;
  /** The panel itself is a gray well (minimal), so rows step up to the card tone. */
  onWell?: boolean;
}) {
  const tone = toneOf(variant);
  // Rows are transparent: the group is the well, and one hover pill slides between rows.
  const groupTone: Record<Tone, string> = {
    plain: onWell ? "bg-card dark:bg-background/40" : "bg-[#F7F7F6] dark:bg-background/50",
    glass: "bg-white/30 dark:bg-white/10",
    liquid: "bg-white/10",
  };
  const boxOn: Record<Tone, string> = {
    plain: theme.primaryBg,
    glass: "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",
    liquid: "bg-white/35 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]",
  };
  const boxOff: Record<Tone, string> = {
    plain: "bg-card dark:bg-background/40",
    glass: "bg-white/50 dark:bg-white/10",
    liquid: "bg-white/10",
  };

  let order = 0;
  return (
    <div className="space-y-6">
      {groups.map((group) => {
        const active = group.items.filter((i) => filters[group.key][i.value]).length;
        return (
          <section key={group.key} aria-label={group.label}>
            <h3
              className={cn("avara-cal-rise mb-2 px-1 text-xs", MUTED[tone])}
              style={at(180 + order * 70)}
            >
              {group.label} · {active}
            </h3>
            <HoverPillGroup
              variant={variant}
              rounded="rounded-2xl"
              className={cn("space-y-1 rounded-[1.25rem] p-1", groupTone[tone])}
            >
              {group.items.map((item) => {
                const on = filters[group.key][item.value] ?? true;
                const delay = 240 + order++ * 70;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="checkbox"
                    data-pill
                    aria-checked={on}
                    onClick={() => onToggle(group.key, item.value)}
                    style={at(delay)}
                    className={cn(
                      `avara-cal-slide relative z-10 flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 py-2 text-left text-sm font-medium transition-[opacity,transform] duration-500 ${SOFT} active:scale-[0.98]`,
                      FOCUS,
                      TEXT[tone],
                      !on && "opacity-60",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      {item.swatch && (
                        <span aria-hidden className={cn("h-4 w-1 shrink-0 rounded-full", item.swatch)} />
                      )}
                      {item.Icon && (
                        <item.Icon
                          className={cn(
                            "size-4 shrink-0",
                            tone === "plain" ? item.iconClass : "text-current opacity-80",
                          )}
                        />
                      )}
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        `flex size-5 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${SOFT}`,
                        on ? boxOn[tone] : boxOff[tone],
                      )}
                    >
                      {on && <CheckIcon className="size-3" animateOnMount />}
                    </span>
                  </button>
                );
              })}
            </HoverPillGroup>
          </section>
        );
      })}
    </div>
  );
}

// ==========================================
// HEADER CONTROLS
// ==========================================
type CalendarView = "month" | "week" | "day";

const VIEW_OPTIONS: { value: CalendarView; label: string }[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

const SWITCH_TRACK: Record<Tone, string> = {
  plain: "bg-[#F7F7F6] dark:bg-background/50",
  glass: "bg-white/30 backdrop-blur-md dark:bg-white/10",
  liquid: "bg-black/30 backdrop-blur-md dark:bg-black/40",
};
const SWITCH_PILL: Record<Tone, string> = {
  plain:
    "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] dark:bg-card",
  glass: "bg-white/80 shadow-sm dark:bg-white/20",
  liquid:
    "bg-white/25 shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)]",
};
const SWITCH_ACTIVE: Record<Tone, string> = TEXT;
const SWITCH_IDLE: Record<Tone, string> = {
  plain: "text-muted-foreground hover:text-foreground",
  glass: "text-neutral-600 hover:text-neutral-900 dark:text-white/70 dark:hover:text-white",
  liquid: "text-white/70 hover:text-white",
};

type SwitchOption<T extends string> = { value: T; label: string; Icon?: IconComponent };

type CalendarMode = "events" | "notes";

/**
 * A yellow sticky note drawn as a small picture (folded corner, ruled lines,
 * soft shadow) rather than a one-colour icon, so it keeps its colour on every
 * variant and in both themes.
 */
function NoteImage({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className={className}>
      <ellipse cx="25" cy="44" rx="15" ry="2" fill="#000" opacity=".14" />
      <path
        d="M11 5h26a3 3 0 0 1 3 3v22L28 42H11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"
        fill="#FDE047"
      />
      <path d="M11 5h26a3 3 0 0 1 3 3v3H8V8a3 3 0 0 1 3-3Z" fill="#FACC15" />
      <path d="M28 42v-7a5 5 0 0 1 5-5h7Z" fill="#EAB308" />
      <rect x="13.5" y="16" width="21" height="2.5" rx="1.25" fill="#A16207" opacity=".55" />
      <rect x="13.5" y="22" width="21" height="2.5" rx="1.25" fill="#A16207" opacity=".55" />
      <rect x="13.5" y="28" width="10" height="2.5" rx="1.25" fill="#A16207" opacity=".55" />
    </svg>
  );
}

const MODE_OPTIONS: SwitchOption<CalendarMode>[] = [
  { value: "events", label: "Events", Icon: Calendar1 },
  { value: "notes", label: "Notes", Icon: NoteImage },
];

/** One pill that slides to the active option (DESIGN.md, Sliding pill indicator). Drives the Events / Notes tabs and the Day / Week / Month tabs. */
function SegmentedSwitch<T extends string>({
  value,
  options,
  onChange,
  label,
  variant,
}: {
  value: T;
  options: SwitchOption<T>[];
  onChange: (value: T) => void;
  label: string;
  variant: CalendarVariant;
}) {
  const tone = toneOf(variant);
  const trackRef = useRef<HTMLDivElement>(null);
  const { containerProps, pillRef: hoverPillRef } = useHoverPill<HTMLDivElement>();
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) =>
        prev && prev.left === next.left && prev.width === next.width ? prev : next,
      );
    };
    measure();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [value]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : options.length - 1;
    const next = options[(index + step) % options.length];
    onChange(next.value);
    optionRefs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role="tablist"
      aria-label={label}
      className={cn(
        "relative flex max-w-full shrink-0 rounded-full p-1 text-xs font-medium sm:text-sm",
        SWITCH_TRACK[tone],
      )}
    >
      <span
        ref={hoverPillRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-0 left-0 rounded-full opacity-0",
          HOVER_PILL[tone],
        )}
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            `pointer-events-none absolute inset-y-1 rounded-full transition-[left,width] duration-700 ${SOFT} motion-reduce:transition-none`,
            SWITCH_PILL[tone],
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {options.map((option, index) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              optionRefs.current[option.value] = el;
            }}
            type="button"
            role="tab"
            data-pill
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              `relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors duration-500 ${SOFT} sm:px-4`,
              FOCUS,
              active ? SWITCH_ACTIVE[tone] : SWITCH_IDLE[tone],
            )}
          >
            {option.Icon && <option.Icon className="size-4" animated={false} />}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function NavCluster({
  onPrev,
  onNext,
  onToday,
  variant,
}: {
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  variant: CalendarVariant;
}) {
  const tone = toneOf(variant);
  const base = cn(
    `relative z-10 inline-flex h-8 cursor-pointer items-center justify-center rounded-full transition-[color,transform] duration-500 ${SOFT} active:scale-95`,
    FOCUS,
    TEXT[tone],
  );
  return (
    <HoverPillGroup
      variant={variant}
      className={cn("inline-flex items-center gap-0.5 rounded-full p-1", SWITCH_TRACK[tone])}
    >
      <button type="button" data-pill aria-label="Previous period" onClick={onPrev} className={cn(base, "w-8")}>
        <ChevronLeft className="size-4" />
      </button>
      <button type="button" data-pill onClick={onToday} className={cn(base, "px-3 text-xs font-medium")}>
        Today
      </button>
      <button type="button" data-pill aria-label="Next period" onClick={onNext} className={cn(base, "w-8")}>
        <ChevronRight className="size-4" />
      </button>
    </HoverPillGroup>
  );
}

// ==========================================
// EVENTS: chip in a cell + detail popover
// ==========================================
const chipTone = (tone: Tone, type: string, gray: boolean) => {
  const pentest = type === "pentest";
  if (tone === "liquid")
    return gray
      ? "bg-white/10 text-white/50"
      : pentest
        ? "bg-amber-500/25 text-amber-100 hover:bg-amber-500/35 backdrop-blur-sm"
        : "bg-emerald-500/25 text-emerald-100 hover:bg-emerald-500/35 backdrop-blur-sm";
  if (tone === "glass")
    return gray
      ? "bg-black/5 text-neutral-500 dark:bg-white/10 dark:text-white/50"
      : pentest
        ? "bg-amber-400/30 text-amber-950 hover:bg-amber-400/45 dark:bg-amber-500/25 dark:text-amber-100 backdrop-blur-sm"
        : "bg-emerald-400/30 text-emerald-950 hover:bg-emerald-400/45 dark:bg-emerald-500/25 dark:text-emerald-100 backdrop-blur-sm";
  return gray
    ? "bg-muted text-muted-foreground"
    : pentest
      ? "bg-amber-500/15 text-amber-800 hover:bg-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/25"
      : "bg-emerald-500/15 text-emerald-800 hover:bg-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:hover:bg-emerald-400/25";
};

const POPUP_BACKDROP: Record<Tone, string> = {
  plain: "bg-black/20 dark:bg-black/60",
  glass: "bg-black/30 backdrop-blur-xs dark:bg-black/60",
  liquid: "bg-black/50 backdrop-blur-xs",
};
const POPUP_SURFACE: Record<Tone, string> = {
  plain:
    "rounded-[1.25rem] bg-card text-card-foreground shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] ring-1 ring-[#F7F7F6] dark:ring-border/60",
  glass:
    "rounded-2xl border border-white/50 bg-white/50 text-neutral-900 shadow-2xl backdrop-blur-3xl dark:border-white/20 dark:bg-black/60 dark:text-white",
  liquid:
    "rounded-2xl border border-white/30 bg-black/40 text-white shadow-[0_25px_60px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.4),inset_-1px_-1px_1px_rgba(255,255,255,0.15)] backdrop-blur-3xl dark:bg-black/50",
};

function PopupBackdrop({ tone, onClose }: { tone: Tone; onClose: () => void }) {
  return (
    <div
      aria-hidden
      className={cn(
        "avara-cal-fade fixed inset-0 z-40 cursor-default sm:bg-transparent sm:backdrop-blur-none",
        POPUP_BACKDROP[tone],
      )}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    />
  );
}

function EventPopup({
  event,
  dateStr,
  placement,
  variant,
  theme,
  onEdit,
  onDelete,
  onClose,
}: {
  event: CalendarEvent;
  dateStr: string;
  placement: string;
  variant: CalendarVariant;
  theme: Record<string, string>;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const tone = toneOf(variant);
  const PlatformIcon = PLATFORM_ICON[event.platform] ?? DiscordIcon;
  const dot = tone === "plain" ? theme.pulse : "bg-emerald-400";
  const roundButton = cn(
    `inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ${SOFT} active:scale-95`,
    FOCUS,
    WELL_BUTTON[tone],
  );

  return (
    <>
      <PopupBackdrop tone={tone} onClose={onClose} />
      <div
        role="dialog"
        aria-label={event.title}
        className={cn(
          "avara-cal-pop fixed top-1/2 left-1/2 z-50 w-[90vw] max-w-[320px] -translate-x-1/2 -translate-y-1/2 cursor-default p-4 sm:absolute sm:top-auto sm:left-auto sm:w-72 sm:translate-x-0 sm:translate-y-0",
          placement,
          POPUP_SURFACE[tone],
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h4
            className={cn("avara-cal-rise truncate pr-2 text-base font-semibold", TEXT[tone])}
            style={at(60)}
          >
            {event.title}
          </h4>
          <div className="avara-cal-rise flex shrink-0 items-center gap-1.5" style={at(100)}>
            <button
              type="button"
              aria-label="Edit event"
              onClick={() => onEdit(event)}
              className={roundButton}
            >
              <Edit2 className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Delete event"
              onClick={() => onDelete(event.id)}
              className={cn(roundButton, "hover:text-destructive")}
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        </div>
        <div className="avara-cal-rise mb-3" style={at(140)}>
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold",
              tone === "plain"
                ? theme.lightBg
                : tone === "glass"
                  ? "bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                  : "bg-emerald-500/25 text-emerald-200",
            )}
          >
            <span className="relative flex size-1.5">
              <span
                className={cn(
                  "absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none",
                  dot,
                )}
              />
              <span className={cn("relative inline-flex size-1.5 rounded-full", dot)} />
            </span>
            Pending
          </span>
        </div>
        <div
          className={cn("avara-cal-rise mb-4 flex items-center gap-2 text-sm font-medium", MUTED[tone])}
          style={at(180)}
        >
          <Calendar1 className="size-4 shrink-0" animated={false} />
          {dateStr} at {event.time}
        </div>
        <button
          type="button"
          aria-label={`Join with ${PLATFORM_LABEL[event.platform] ?? "Discord"}`}
          className={cn(
            `avara-cal-rise flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition-[background-color,transform] duration-500 ${SOFT} active:scale-[0.98]`,
            FOCUS,
            WELL_BUTTON[tone],
          )}
          style={at(220)}
        >
          <span className="hidden sm:inline">Join with {PLATFORM_LABEL[event.platform] ?? "Discord"}</span>
          <PlatformIcon className="size-4" />
        </button>
      </div>
    </>
  );
}

/** Every event of a day in one list; picking a row opens that meeting's details. */
function MorePopup({
  events,
  dateStr,
  placement,
  variant,
  onPick,
  onClose,
}: {
  events: CalendarEvent[];
  dateStr: string;
  placement: string;
  variant: CalendarVariant;
  onPick: (id: string) => void;
  onClose: () => void;
}) {
  const tone = toneOf(variant);
  return (
    <>
      <PopupBackdrop tone={tone} onClose={onClose} />
      <div
        role="dialog"
        aria-label={`Events on ${dateStr}`}
        className={cn(
          "avara-cal-pop fixed top-1/2 left-1/2 z-50 w-[90vw] max-w-[320px] -translate-x-1/2 -translate-y-1/2 cursor-default p-2 sm:absolute sm:top-auto sm:left-auto sm:w-64 sm:translate-x-0 sm:translate-y-0",
          placement,
          POPUP_SURFACE[tone],
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          className={cn("avara-cal-rise mb-1 px-2.5 pt-1.5 text-xs", MUTED[tone])}
          style={at(40)}
        >
          {dateStr} · {events.length} events
        </h4>
        <HoverPillGroup variant={variant} rounded="rounded-2xl" className="space-y-0.5">
          {events.map((event, i) => (
            <button
              key={event.id}
              type="button"
              data-pill
              onClick={() => onPick(event.id)}
              style={at(80 + i * 60)}
              className={cn(
                `avara-cal-slide relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-2xl px-2.5 py-2 text-left text-sm font-medium transition-transform duration-500 ${SOFT} active:scale-[0.98]`,
                FOCUS,
                TEXT[tone],
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "h-4 w-1 shrink-0 rounded-full",
                  event.type === "pentest" ? "bg-amber-500" : "bg-emerald-500",
                )}
              />
              <span className="min-w-0 flex-1 truncate">{event.title}</span>
              <span className={cn("shrink-0 text-xs font-normal", MUTED[tone])}>{event.time}</span>
            </button>
          ))}
        </HoverPillGroup>
      </div>
    </>
  );
}

/** Chips shown in a cell before the rest fold into "+N more". */
const MAX_CHIPS = 2;

/** The event chips of one cell, and the popover of whichever is open. Shared by the month and time grids. */
function CellEvents({
  events,
  isGray = false,
  baseDelay,
  dateStr,
  moreId,
  popupPlacement,
  activePopupEventId,
  setActivePopupEventId,
  onEditEvent,
  onDeleteEvent,
  variant,
  theme,
}: {
  events: CalendarEvent[];
  isGray?: boolean;
  baseDelay: number;
  dateStr: string;
  /** Popover id for this cell's full list; shares the one-popover-at-a-time state. */
  moreId: string;
  popupPlacement: string;
  activePopupEventId: string | null;
  setActivePopupEventId: (id: string | null) => void;
  onEditEvent: (event: CalendarEvent) => void;
  onDeleteEvent: (id: string) => void;
  variant: CalendarVariant;
  theme: Record<string, string>;
}) {
  const tone = toneOf(variant);
  const overflow = events.length - MAX_CHIPS;
  const moreOpen = activePopupEventId === moreId;
  return (
    <>
      <div className="min-h-0 flex-1 space-y-0.5 overflow-hidden sm:space-y-1">
        {events.slice(0, MAX_CHIPS).map((event, i) => {
          const isOpen = activePopupEventId === event.id;
          const PlatformIcon = PLATFORM_ICON[event.platform] ?? DiscordIcon;
          return (
            <button
              key={event.id}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              onClick={(e) => {
                e.stopPropagation();
                setActivePopupEventId(isOpen ? null : event.id);
              }}
              style={at(baseDelay + i * 70)}
              className={cn(
                `avara-cal-slide flex w-full cursor-pointer items-center justify-between gap-1 rounded-lg px-1.5 py-0.5 text-left text-[10px] font-medium transition-colors duration-500 ${SOFT} sm:px-2 sm:text-xs`,
                FOCUS,
                chipTone(tone, event.type, isGray),
              )}
            >
              <span className="flex min-w-0 items-center gap-1 sm:gap-1.5">
                <PlatformIcon className="size-2.5 shrink-0 opacity-80 sm:size-3" />
                <span className="truncate">{event.title}</span>
              </span>
              <span className="ml-1 hidden shrink-0 opacity-75 @[8rem]:inline">{event.time}</span>
            </button>
          );
        })}
        {overflow > 0 && (
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={moreOpen}
            onClick={(e) => {
              e.stopPropagation();
              setActivePopupEventId(moreOpen ? null : moreId);
            }}
            style={at(baseDelay + MAX_CHIPS * 70)}
            className={cn(
              `avara-cal-slide w-full cursor-pointer rounded-lg px-1.5 py-0.5 text-left text-[10px] font-semibold transition-colors duration-500 ${SOFT} sm:px-2 sm:text-xs`,
              FOCUS,
              MUTED[tone],
              tone === "plain" ? "hover:text-foreground" : "hover:text-current",
            )}
          >
            +{overflow}<span className="hidden sm:inline"> more</span>
          </button>
        )}
      </div>
      {moreOpen && (
        <MorePopup
          events={events}
          dateStr={dateStr}
          placement={popupPlacement}
          variant={variant}
          onPick={setActivePopupEventId}
          onClose={() => setActivePopupEventId(null)}
        />
      )}
      {events.map((event) =>
        activePopupEventId === event.id ? (
          <EventPopup
            key={`popup-${event.id}`}
            event={event}
            dateStr={dateStr}
            placement={popupPlacement}
            variant={variant}
            theme={theme}
            onEdit={onEditEvent}
            onDelete={onDeleteEvent}
            onClose={() => setActivePopupEventId(null)}
          />
        ) : null,
      )}
    </>
  );
}

// ==========================================
// NOTES: card, day popover, month-cell chips, week / day agenda
// ==========================================
export interface CalendarNote {
  id: string;
  title: string;
  description: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  /** One of NOTE_TYPES: general | important | urgent | idea | reminder | followup. */
  type: string;
}

/** A note as passed in `mockNotes`; the dashboard adds the id and date. */
export interface CalendarNoteSeed {
  title: string;
  description?: string;
  /** "HH:MM", 24-hour. Defaults to 09:00. */
  time?: string;
  /** general (default) | important | urgent | idea | reminder | followup */
  type?: string;
}

/** Note types: a colour per type, written out in full so Tailwind can see every class. */
const NOTE_TYPES = [
  {
    value: "general",
    label: "General",
    dot: "bg-slate-400",
    plain:
      "bg-slate-500/15 text-slate-700 hover:bg-slate-500/25 dark:bg-slate-400/15 dark:text-slate-300 dark:hover:bg-slate-400/25",
    glass:
      "bg-slate-400/30 text-slate-900 hover:bg-slate-400/45 dark:bg-slate-400/25 dark:text-slate-100 backdrop-blur-sm",
    liquid: "bg-slate-400/25 text-slate-100 hover:bg-slate-400/35 backdrop-blur-sm",
  },
  {
    value: "important",
    label: "Important",
    dot: "bg-orange-500",
    plain:
      "bg-orange-500/15 text-orange-800 hover:bg-orange-500/25 dark:bg-orange-400/15 dark:text-orange-300 dark:hover:bg-orange-400/25",
    glass:
      "bg-orange-400/30 text-orange-950 hover:bg-orange-400/45 dark:bg-orange-500/25 dark:text-orange-100 backdrop-blur-sm",
    liquid: "bg-orange-500/25 text-orange-100 hover:bg-orange-500/35 backdrop-blur-sm",
  },
  {
    value: "urgent",
    label: "Urgent",
    dot: "bg-red-500",
    plain:
      "bg-red-500/15 text-red-800 hover:bg-red-500/25 dark:bg-red-400/15 dark:text-red-300 dark:hover:bg-red-400/25",
    glass:
      "bg-red-400/30 text-red-950 hover:bg-red-400/45 dark:bg-red-500/25 dark:text-red-100 backdrop-blur-sm",
    liquid: "bg-red-500/25 text-red-100 hover:bg-red-500/35 backdrop-blur-sm",
  },
  {
    value: "idea",
    label: "Idea",
    dot: "bg-violet-500",
    plain:
      "bg-violet-500/15 text-violet-800 hover:bg-violet-500/25 dark:bg-violet-400/15 dark:text-violet-300 dark:hover:bg-violet-400/25",
    glass:
      "bg-violet-400/30 text-violet-950 hover:bg-violet-400/45 dark:bg-violet-500/25 dark:text-violet-100 backdrop-blur-sm",
    liquid: "bg-violet-500/25 text-violet-100 hover:bg-violet-500/35 backdrop-blur-sm",
  },
  {
    value: "reminder",
    label: "Reminder",
    dot: "bg-sky-500",
    plain:
      "bg-sky-500/15 text-sky-800 hover:bg-sky-500/25 dark:bg-sky-400/15 dark:text-sky-300 dark:hover:bg-sky-400/25",
    glass:
      "bg-sky-400/30 text-sky-950 hover:bg-sky-400/45 dark:bg-sky-500/25 dark:text-sky-100 backdrop-blur-sm",
    liquid: "bg-sky-500/25 text-sky-100 hover:bg-sky-500/35 backdrop-blur-sm",
  },
  {
    value: "followup",
    label: "Follow-up",
    dot: "bg-emerald-500",
    plain:
      "bg-emerald-500/15 text-emerald-800 hover:bg-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:hover:bg-emerald-400/25",
    glass:
      "bg-emerald-400/30 text-emerald-950 hover:bg-emerald-400/45 dark:bg-emerald-500/25 dark:text-emerald-100 backdrop-blur-sm",
    liquid: "bg-emerald-500/25 text-emerald-100 hover:bg-emerald-500/35 backdrop-blur-sm",
  },
];

const NOTE_TYPE_OPTIONS = NOTE_TYPES.map(({ value, label }) => ({ value, label }));
const noteTypeOf = (type: string) => NOTE_TYPES.find((t) => t.value === type) ?? NOTE_TYPES[0];

const NOTE_FILTER_GROUPS: FilterGroup[] = [
  {
    key: "noteTypes",
    label: "Notes",
    items: NOTE_TYPES.map((t) => ({ value: t.value, label: t.label, swatch: t.dot })),
  },
];

const NOTE_CARD: Record<Tone, string> = {
  plain: "bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04)] ring-1 ring-black/[0.05] dark:ring-white/10",
  glass: "border border-white/40 bg-white/40 dark:border-white/15 dark:bg-white/10",
  liquid: "border border-white/20 bg-white/10",
};

const noteChipTone = (tone: Tone, type: string, gray: boolean) => {
  if (gray) {
    return tone === "liquid"
      ? "bg-white/10 text-white/50"
      : tone === "glass"
        ? "bg-black/5 text-neutral-500 dark:bg-white/10 dark:text-white/50"
        : "bg-muted text-muted-foreground";
  }
  return noteTypeOf(type)[tone];
};

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function NoteCard({
  note,
  variant,
  clamp = false,
  delay = 0,
  onEdit,
  onDelete,
}: {
  note: CalendarNote;
  variant: CalendarVariant;
  /** Cut the description at three lines (the agenda); the popover shows all of it. */
  clamp?: boolean;
  delay?: number;
  onEdit: (note: CalendarNote) => void;
  onDelete: (id: string) => void;
}) {
  const tone = toneOf(variant);
  const type = noteTypeOf(note.type);
  const roundButton = cn(
    `inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ${SOFT} active:scale-95`,
    FOCUS,
    WELL_BUTTON[tone],
  );
  return (
    <article style={at(delay)} className={cn("avara-cal-rise rounded-2xl p-3", NOTE_CARD[tone])}>
      <div className="flex items-center gap-2.5">
        <NoteImage className="size-9 shrink-0" />
        <div className="min-w-0 flex-1">
          <h5 className={cn("truncate text-sm font-semibold", TEXT[tone])}>{note.title}</h5>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span
              className={cn(
                "pointer-events-none inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                type[tone],
              )}
            >
              <span aria-hidden className={cn("size-1.5 rounded-full", type.dot)} />
              {type.label}
            </span>
            <span className={cn("inline-flex items-center gap-1 text-xs", MUTED[tone])}>
              <Clock className="size-3" animated={false} />
              {formatDisplayTime(note.time)}
            </span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 self-start">
          <button type="button" aria-label={`Edit note ${note.title}`} onClick={() => onEdit(note)} className={roundButton}>
            <Edit2 className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label={`Delete note ${note.title}`}
            onClick={() => onDelete(note.id)}
            className={cn(roundButton, "hover:text-destructive")}
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      </div>
      {note.description && (
        <p
          className={cn(
            "mt-2.5 text-sm leading-relaxed break-words whitespace-pre-line",
            MUTED[tone],
            clamp && "line-clamp-3",
          )}
        >
          {note.description}
        </p>
      )}
    </article>
  );
}

/** Every note of a day, in full. Opened from a chip or "+N more" in the month cell. */
function NotesPopup({
  notes,
  dateStr,
  placement,
  variant,
  onEdit,
  onDelete,
  onClose,
}: {
  notes: CalendarNote[];
  dateStr: string;
  placement: string;
  variant: CalendarVariant;
  onEdit: (note: CalendarNote) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const tone = toneOf(variant);
  return (
    <>
      <PopupBackdrop tone={tone} onClose={onClose} />
      <div
        role="dialog"
        aria-label={`Notes on ${dateStr}`}
        className={cn(
          "avara-cal-pop fixed top-1/2 left-1/2 z-50 flex max-h-[70vh] w-[90vw] max-w-[340px] -translate-x-1/2 -translate-y-1/2 cursor-default flex-col p-3 sm:absolute sm:top-auto sm:left-auto sm:w-80 sm:translate-x-0 sm:translate-y-0",
          placement,
          POPUP_SURFACE[tone],
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          className={cn("avara-cal-rise mb-2 flex items-center gap-1.5 px-1 text-xs", MUTED[tone])}
          style={at(40)}
        >
          <NoteImage className="size-4" />
          {dateStr} · {plural(notes.length, "note", "notes")}
        </h4>
        <div className="flex flex-col gap-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {notes.map((note, i) => (
            <NoteCard
              key={note.id}
              note={note}
              variant={variant}
              delay={80 + i * 60}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </div>
    </>
  );
}

/** The note chips of one month cell and the popover that lists them. */
function CellNotes({
  notes,
  isGray = false,
  baseDelay,
  dateStr,
  popupId,
  popupPlacement,
  activePopupEventId,
  setActivePopupEventId,
  onEditNote,
  onDeleteNote,
  variant,
}: {
  notes: CalendarNote[];
  isGray?: boolean;
  baseDelay: number;
  dateStr: string;
  /** Popover id for this cell; shares the one-popover-at-a-time state with events. */
  popupId: string;
  popupPlacement: string;
  activePopupEventId: string | null;
  setActivePopupEventId: (id: string | null) => void;
  onEditNote: (note: CalendarNote) => void;
  onDeleteNote: (id: string) => void;
  variant: CalendarVariant;
}) {
  const tone = toneOf(variant);
  const overflow = notes.length - MAX_CHIPS;
  const isOpen = activePopupEventId === popupId;
  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePopupEventId(isOpen ? null : popupId);
  };
  return (
    <>
      <div className="min-h-0 flex-1 space-y-0.5 overflow-hidden sm:space-y-1">
        {notes.slice(0, MAX_CHIPS).map((note, i) => (
          <button
            key={note.id}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            onClick={toggle}
            style={at(baseDelay + i * 70)}
            className={cn(
              `avara-cal-slide flex w-full cursor-pointer items-center gap-1 rounded-lg px-1.5 py-0.5 text-left text-[10px] font-medium transition-colors duration-500 ${SOFT} sm:gap-1.5 sm:px-2 sm:text-xs`,
              FOCUS,
              noteChipTone(tone, note.type, isGray),
            )}
          >
            <NoteImage className={cn("size-3 shrink-0 sm:size-3.5", isGray && "opacity-60")} />
            <span className="truncate">{note.title}</span>
            <span className="ml-auto hidden shrink-0 pl-1 opacity-75 @[8rem]:inline">{note.time}</span>
          </button>
        ))}
        {overflow > 0 && (
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            onClick={toggle}
            style={at(baseDelay + MAX_CHIPS * 70)}
            className={cn(
              `avara-cal-slide w-full cursor-pointer rounded-lg px-1.5 py-0.5 text-left text-[10px] font-semibold transition-colors duration-500 ${SOFT} sm:px-2 sm:text-xs`,
              FOCUS,
              MUTED[tone],
              tone === "plain" ? "hover:text-foreground" : "hover:text-current",
            )}
          >
            +{overflow}<span className="hidden sm:inline"> more</span>
          </button>
        )}
      </div>
      {isOpen && notes.length > 0 && (
        <NotesPopup
          notes={notes}
          dateStr={dateStr}
          placement={popupPlacement}
          variant={variant}
          onEdit={onEditNote}
          onDelete={onDeleteNote}
          onClose={() => setActivePopupEventId(null)}
        />
      )}
    </>
  );
}

/** Week and day views of the notes tab: one section per day, its notes as cards. */
function NotesAgenda({
  days,
  notes,
  todayKey,
  ariaLabel,
  sectionClass,
  gapClass,
  onAdd,
  onEdit,
  onDelete,
  variant,
  theme,
}: {
  days: { day: number; dateKey: string }[];
  notes: CalendarNote[];
  todayKey: string;
  ariaLabel: string;
  sectionClass: string;
  gapClass: string;
  onAdd: (dateKey: string) => void;
  onEdit: (note: CalendarNote) => void;
  onDelete: (id: string) => void;
  variant: CalendarVariant;
  theme: Record<string, string>;
}) {
  const tone = toneOf(variant);
  return (
    <div
      role="tabpanel"
      aria-label={ariaLabel}
      className={cn(
        "relative flex max-h-[580px] min-w-0 flex-1 flex-col overflow-y-auto [scrollbar-width:none] sm:max-h-[660px] [&::-webkit-scrollbar]:hidden",
        gapClass,
      )}
    >
      {days.map((dayObj, idx) => {
        const date = parseKey(dayObj.dateKey);
        const dayNotes = notes.filter((n) => n.date === dayObj.dateKey);
        const label = date.toLocaleDateString("en-US", { month: "long", day: "numeric" });
        return (
          <section
            key={dayObj.dateKey}
            aria-label={label}
            style={at(idx * 40)}
            className={cn("avara-cal-rise flex flex-col gap-3 p-3 sm:p-4", TEXT[tone], sectionClass)}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                  dayObj.dateKey === todayKey ? (tone === "plain" ? theme.primaryBg : PRIMARY_ON_SURFACE[tone]) : WELL_BUTTON[tone],
                )}
              >
                {dayObj.day}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">
                  {date.toLocaleDateString("en-US", { weekday: "long" })}
                </p>
                <p className={cn("truncate text-xs", MUTED[tone])}>
                  {label} · {dayNotes.length ? plural(dayNotes.length, "note", "notes") : "No notes"}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Add note on ${label}`}
                onClick={() => onAdd(dayObj.dateKey)}
                className={cn(
                  `inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,transform] duration-500 ${SOFT} active:scale-95`,
                  FOCUS,
                  WELL_BUTTON[tone],
                )}
              >
                <Plus className="size-4" />
              </button>
            </div>
            {dayNotes.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {dayNotes.map((note, i) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    variant={variant}
                    clamp
                    delay={idx * 40 + 60 + i * 50}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

// ==========================================
// MAIN CALENDAR DASHBOARD
// ==========================================
export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  type: string;
  platform: string;
}

export interface CalendarDashboardProps {
  variant?: CalendarVariant;
  /** Accent for the Add button, active states and focus rings. `"default"` is black in light mode and white in dark mode. */
  color?: CalendarColor;
  /** Extra classes for the outer element, e.g. to cap its width. */
  className?: string;
  /** Show events: the filters, the add / edit form and the CSV export. Default true. */
  showEvents?: boolean;
  /**
   * Show notes. Default false. With `showEvents` also on, an Events / Notes tab
   * appears before Day / Week / Month; with both off the calendar is a plain date grid.
   */
  showNotes?: boolean;
  /**
   * Initial events mapped by date key, e.g. `{"2026-10-2": ["pentest", "kickoff"]}`.
   * Month and day are not zero-padded in keys.
   */
  mockEvents?: Record<string, string[]>;
  /**
   * Initial notes mapped by the same date keys, e.g.
   * `{"2026-10-2": [{ title: "Prep", description: "Bring the scope doc" }]}`.
   */
  mockNotes?: Record<string, CalendarNoteSeed[]>;
}

const DEFAULT_CALENDAR_MOCK_EVENTS: Record<string, string[]> = {};
const DEFAULT_CALENDAR_MOCK_NOTES: Record<string, CalendarNoteSeed[]> = {};

const MODAL_SURFACE: Record<Tone, string> = {
  plain:
    "rounded-[1.75rem] bg-card text-card-foreground shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] ring-1 ring-[#F7F7F6] dark:ring-border/60",
  glass:
    "rounded-[1.75rem] border border-white/50 bg-white/50 text-neutral-900 shadow-2xl backdrop-blur-3xl dark:border-white/20 dark:bg-black/60 dark:text-white",
  liquid: `${LIQUID_ROUND} text-white shadow-[0_25px_60px_rgba(0,0,0,0.5)]`,
};

export default function CalendarDashboard({
  variant = "default",
  color = "default",
  className,
  showEvents = true,
  showNotes = false,
  mockEvents = DEFAULT_CALENDAR_MOCK_EVENTS,
  mockNotes = DEFAULT_CALENDAR_MOCK_NOTES,
}: CalendarDashboardProps) {
  const isDark = useThemeDetector();
  const styles = dashboardVariants[variant] || dashboardVariants.default;
  const theme = PRIMARY_THEME;
  const tone = toneOf(variant);
  const isLiquidGlass = variant === "liquid-glass";
  const isGlass = tone !== "plain";
  const titleId = React.useId();

  // Default is black and white: the primary token follows the page's own foreground and background.
  const accent = resolveAccent(color);
  const customVars = (
    isDefaultAccent(color)
      ? {
          "--primary": "var(--foreground)",
          "--primary-foreground": isLiquidGlass ? "#09090b" : "var(--background)",
        }
      : accentTokens(color)
  ) as React.CSSProperties;

  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<CalendarView>("month");
  const [activePopupEventId, setActivePopupEventId] = useState<string | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Events / Notes: the tab is only there when both are on. With neither, the
  // calendar is a plain date grid (activeMode is null).
  const [mode, setMode] = useState<CalendarMode>("events");
  const modeOptions = MODE_OPTIONS.filter((o) => (o.value === "events" ? showEvents : showNotes));
  const activeMode: CalendarMode | null =
    modeOptions.find((o) => o.value === mode)?.value ?? modeOptions[0]?.value ?? null;
  const eventsOn = activeMode === "events";
  const notesOn = activeMode === "notes";

  // Filters State
  const [filters, setFilters] = useState<FilterState>({
    types: { pentest: true, kickoff: true },
    platforms: { meet: true, slack: true, discord: true },
    noteTypes: Object.fromEntries(NOTE_TYPES.map((t) => [t.value, true])),
  });

  const toggleFilter = (category: keyof FilterState, key: string) => {
    setFilters((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: !prev[category][key],
      },
    }));
  };

  // Add / Edit Event Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [modalDate, setModalDate] = useState("");
  const [modalTime, setModalTime] = useState("12:00");
  const [eventType, setEventType] = useState("pentest");
  const [eventPlatform, setEventPlatform] = useState("meet");
  const [editingNote, setEditingNote] = useState<CalendarNote | null>(null);
  const [noteType, setNoteType] = useState("general");
  const [modalKind, setModalKind] = useState<CalendarMode>("events");
  const isNoteModal = modalKind === "notes";
  const isEditing = isNoteModal ? editingNote !== null : editingEvent !== null;

  // Initial Events Seed
  const initialEvents: CalendarEvent[] = useMemo(() => {
    const defaultTimeSlots = ["09:00", "11:00", "14:00", "16:00", "18:00"];
    let idCounter = 1;
    const list: CalendarEvent[] = [];

    const platforms = ["meet", "slack", "discord"];

    Object.entries(mockEvents).forEach(([dateKey, types]) => {
      const [y, m, d] = dateKey.split("-");
      if (!y || !m || !d) return;
      const formattedDate = `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;

      types.forEach((type, idx) => {
        const time = defaultTimeSlots[idx % defaultTimeSlots.length];
        const platform = platforms[idx % platforms.length];
        const title =
          type === "pentest" ? `Security Audit & Pentest` : `Client Kick-Off Meeting`;

        list.push({
          id: `evt-${idCounter++}`,
          title,
          date: formattedDate,
          time,
          type,
          platform,
        });
      });
    });

    return list;
  }, [mockEvents]);

  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);

  const prevEventsRef = useRef(initialEvents);
  useEffect(() => {
    if (prevEventsRef.current !== initialEvents) {
      prevEventsRef.current = initialEvents;
      setEvents(initialEvents);
    }
  }, [initialEvents]);

  // Initial Notes Seed
  const initialNotes: CalendarNote[] = useMemo(() => {
    let idCounter = 1;
    const list: CalendarNote[] = [];
    Object.entries(mockNotes).forEach(([dateKey, seeds]) => {
      const [y, m, d] = dateKey.split("-");
      if (!y || !m || !d) return;
      const formattedDate = `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
      seeds.forEach((seed) => {
        list.push({
          id: `note-${idCounter++}`,
          title: seed.title,
          description: seed.description ?? "",
          date: formattedDate,
          time: seed.time ?? "09:00",
          type: seed.type ?? "general",
        });
      });
    });
    return list;
  }, [mockNotes]);

  const [notes, setNotes] = useState<CalendarNote[]>(initialNotes);

  const prevNotesRef = useRef(initialNotes);
  useEffect(() => {
    if (prevNotesRef.current !== initialNotes) {
      prevNotesRef.current = initialNotes;
      setNotes(initialNotes);
    }
  }, [initialNotes]);

  // Notes shown: the notes tab only, narrowed by the type filter and in time order
  const filteredNotes = useMemo(() => {
    if (!notesOn) return [];
    return notes
      .filter((n) => filters.noteTypes[n.type] ?? true)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [notes, filters, notesOn]);

  // Active Filtered Events (none while the notes tab or a plain calendar is showing)
  const filteredEvents = useMemo(() => {
    if (!eventsOn) return [];
    return events.filter((e) => {
      const typeAllowed = filters.types[e.type] ?? true;
      const platformAllowed = filters.platforms[e.platform] ?? true;
      return typeAllowed && platformAllowed;
    });
  }, [events, filters, eventsOn]);

  // Date Navigation Helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const date = currentDate.getDate();

  const prevPeriod = () => {
    if (view === "month") {
      setCurrentDate(new Date(year, month - 1, 1));
    } else if (view === "week") {
      setCurrentDate(new Date(year, month, date - 7));
    } else {
      setCurrentDate(new Date(year, month, date - 1));
    }
  };

  const nextPeriod = () => {
    if (view === "month") {
      setCurrentDate(new Date(year, month + 1, 1));
    } else if (view === "week") {
      setCurrentDate(new Date(year, month, date + 7));
    } else {
      setCurrentDate(new Date(year, month, date + 1));
    }
  };

  const goToToday = () => setCurrentDate(new Date());

  // Calendar Grid Calculation
  const calendarDays = useMemo(() => {
    if (view === "day") {
      const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`;
      return [{ day: date, isCurrentMonth: true, dateKey }];
    }

    if (view === "week") {
      const curr = new Date(year, month, date);
      const dayOfWeek = curr.getDay();
      const startOffset = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
      const monday = new Date(year, month, date - startOffset);

      const weekDays = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
        weekDays.push({
          day: d.getDate(),
          isCurrentMonth: d.getMonth() === month,
          dateKey: toKey(d),
        });
      }
      return weekDays;
    }

    // view === "month"
    const firstDay = new Date(year, month, 1).getDay();
    const startOffset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days: { day: number; isCurrentMonth: boolean; dateKey: string }[] = [];

    for (let i = startOffset - 1; i >= 0; i--) {
      const d = daysInPrevMonth - i;
      days.push({ day: d, isCurrentMonth: false, dateKey: toKey(new Date(year, month - 1, d)) });
    }

    for (let i = 1; i <= daysInCurrentMonth; i++) {
      days.push({ day: i, isCurrentMonth: true, dateKey: toKey(new Date(year, month, i)) });
    }

    // Next month padding (up to 35 or 42 cells total)
    const totalCells = days.length > 35 ? 42 : 35;
    const remaining = totalCells - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, isCurrentMonth: false, dateKey: toKey(new Date(year, month + 1, i)) });
    }

    return days;
  }, [year, month, date, view]);

  /** What the heading says: the month, the week's span, or the day. */
  const periodLabel = useMemo(() => {
    if (view === "day") {
      return currentDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    }
    if (view === "week") {
      const first = parseKey(calendarDays[0].dateKey);
      const last = parseKey(calendarDays[calendarDays.length - 1].dateKey);
      const sameMonth = first.getMonth() === last.getMonth();
      const start = first.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      const end = sameMonth
        ? String(last.getDate())
        : last.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return `${start} – ${end}, ${last.getFullYear()}`;
    }
    return currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }, [view, currentDate, calendarDays]);

  /** The phone heading: "Dec 2026" rather than "December 2026". */
  const periodLabelShort = useMemo(
    () =>
      view === "week"
        ? periodLabel
        : currentDate.toLocaleDateString("en-US", {
            month: "short",
            ...(view === "day" && { day: "numeric" }),
            year: "numeric",
          }),
    [view, currentDate, periodLabel],
  );

  const todayKey = toKey(new Date());

  // The week and day views open at the working day instead of midnight.
  const timeScrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (view === "month") return;
    const scroller = timeScrollRef.current;
    const row = scroller?.querySelector<HTMLElement>('[data-hour="8"]');
    if (scroller && row) scroller.scrollTop = Math.max(0, row.offsetTop - 60);
  }, [view, activeMode]);

  // Modal Handlers
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const rememberFocus = () => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
  };

  const openAddModalForDate = (dateKey: string, timeStr?: string) => {
    if (!activeMode) return;
    rememberFocus();
    setEditingEvent(null);
    setEditingNote(null);
    setNoteType("general");
    setModalKind(activeMode);
    setModalDate(dateKey);
    setModalTime(timeStr || "12:00");
    setEventType("pentest");
    setEventPlatform("meet");
    setIsAddModalOpen(true);
  };

  const openEditModal = (event: CalendarEvent) => {
    rememberFocus();
    setEditingEvent(event);
    setModalKind("events");
    setModalDate(event.date);
    setModalTime(event.time);
    setEventType(event.type);
    setEventPlatform(event.platform);
    setIsAddModalOpen(true);
    setActivePopupEventId(null);
  };

  const openEditNote = (note: CalendarNote) => {
    rememberFocus();
    setEditingNote(note);
    setNoteType(note.type);
    setModalKind("notes");
    setModalDate(note.date);
    setModalTime(note.time);
    setIsAddModalOpen(true);
    setActivePopupEventId(null);
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setEditingEvent(null);
    setEditingNote(null);
    returnFocusRef.current?.focus?.();
    returnFocusRef.current = null;
  };

  // Escape closes whatever is on top: the form, then a popover, then the drawer.
  useEffect(() => {
    if (!isAddModalOpen && !activePopupEventId && !isMobileSidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isAddModalOpen) closeModal();
      else if (activePopupEventId) setActivePopupEventId(null);
      else setIsMobileSidebarOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isAddModalOpen, activePopupEventId, isMobileSidebarOpen]);

  const handleSaveEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const dateVal = (formData.get("date") as string) || modalDate;

    if (isNoteModal) {
      if (!title || !dateVal) return;
      const description = ((formData.get("description") as string) || "").trim();
      const time = (formData.get("time") as string) || modalTime;
      const type = (formData.get("noteType") as string) || noteType;
      if (editingNote) {
        setNotes((prev) =>
          prev.map((item) =>
            item.id === editingNote.id
              ? { ...item, title, description, date: dateVal, time, type }
              : item,
          ),
        );
      } else {
        setNotes((prev) => [
          ...prev,
          { id: `note-${Date.now()}`, title, description, date: dateVal, time, type },
        ]);
      }
      closeModal();
      return;
    }

    const timeVal = (formData.get("time") as string) || modalTime;
    const type = (formData.get("type") as string) || eventType;
    const platform = (formData.get("platform") as string) || eventPlatform;

    if (!title || !dateVal) return;

    if (editingEvent) {
      setEvents((prev) =>
        prev.map((item) =>
          item.id === editingEvent.id
            ? { ...item, title, date: dateVal, time: timeVal, type, platform }
            : item,
        ),
      );
    } else {
      const newEvent: CalendarEvent = {
        id: `evt-${Date.now()}`,
        title,
        date: dateVal,
        time: timeVal,
        type,
        platform,
      };
      setEvents((prev) => [...prev, newEvent]);
    }

    closeModal();
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setActivePopupEventId(null);
  };

  const deleteNote = (id: string) => {
    const target = notes.find((n) => n.id === id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
    // Keep a day's popover open while it still has notes; close it with the last one.
    if (target && !notes.some((n) => n.date === target.date && n.id !== id)) {
      setActivePopupEventId(null);
    }
  };

  /** Quotes a CSV field and doubles any quote inside it, so titles and descriptions can hold commas, quotes and line breaks. */
  const csvCell = (value: string) => `"${value.replace(/"/g, '""')}"`;

  /** Downloads whatever the active tab holds: every event, or every note, whatever the filters hide. */
  const handleExportCSV = () => {
    const rows = notesOn
      ? [
          ["ID", "Title", "Description", "Date", "Time", "Type"],
          ...notes.map((n) => [n.id, n.title, n.description, n.date, n.time, noteTypeOf(n.type).label]),
        ]
      : [
          ["ID", "Title", "Date", "Time", "Type", "Platform"],
          ...events.map((e) => [e.id, e.title, e.date, e.time, e.type, e.platform]),
        ];
    const csvRows = rows.map((row) => row.map(csvCell).join(","));
    const blob = new Blob([csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", notesOn ? "calendar_notes.csv" : "calendar_events.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const gridKey = `${activeMode}-${view}-${calendarDays[0]?.dateKey}`;
  const isPlainGrid = !isGlass;
  /** The hover pill takes the shape of the date cells it slides over. */
  const cellRound = isGlass ? "rounded-none" : "rounded-[6px] sm:rounded-xl lg:rounded-[1.15rem]";
  const labelClass = cn("mb-1.5 ml-1 block text-sm font-medium", isGlass ? "text-current opacity-90" : "text-foreground");

  const filterPanel = (onWell: boolean) => (
    <FilterPanel
      groups={notesOn ? NOTE_FILTER_GROUPS : FILTER_GROUPS}
      filters={filters}
      onToggle={toggleFilter}
      variant={variant}
      theme={theme}
      onWell={onWell}
    />
  );

  return (
    <div
      className={cn(
        isDark ? "dark" : "",
        "relative h-full w-full max-w-full",
        isLiquidGlass && "isolate overflow-hidden [contain:paint] [transform:translateZ(0)]",
        className,
      )}
      style={customVars}
    >
      <CalendarMotionStyles />
      <LiquidGlassSvgFilter />

      {isLiquidGlass && (
        <>
          <LiquidBackdrop rounded={LIQUID_ROUND} dim="bg-black/30 dark:bg-black/45" glow />
          {/* Specular inner highlight */}
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 z-40 border border-white/40 dark:border-white/15",
              LIQUID_ROUND,
            )}
            style={{
              boxShadow:
                "inset 2px 2px 2px 0 rgba(255, 255, 255, 0.45), inset -2px -2px 2px 0 rgba(255, 255, 255, 0.3)",
            }}
          />
        </>
      )}

      <div
        className={cn(
          "relative z-10 flex h-auto w-full max-w-full flex-col overflow-hidden font-sans text-foreground transition-colors duration-300 lg:flex-row",
          styles.wrapper,
          variant !== "minimal" && !isLiquidGlass ? "rounded-[1.75rem]" : "",
        )}
      >
        {/* MOBILE SIDEBAR DRAWER */}
        <div
          className={cn(
            "fixed inset-0 z-50 transition-[opacity,visibility] duration-300 lg:hidden",
            isMobileSidebarOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
          )}
        >
          <div
            aria-hidden
            className={cn(
              "fixed inset-0 cursor-pointer bg-black/40 backdrop-blur-sm transition-opacity duration-300",
              isMobileSidebarOpen ? "opacity-100" : "opacity-0",
            )}
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div
            className={cn(
              `relative z-10 flex h-full w-72 max-w-[80vw] flex-col overflow-y-auto p-5 transition-transform duration-500 ${SOFT}`,
              isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full",
              tone === "liquid"
                ? "overflow-hidden rounded-r-2xl border-r border-white/25 bg-black/40 text-white shadow-2xl backdrop-blur-2xl"
                : tone === "glass"
                  ? "border-r border-white/25 bg-white/40 text-neutral-900 shadow-2xl backdrop-blur-2xl dark:bg-black/50 dark:text-white"
                  : "rounded-r-[1.75rem] bg-card text-card-foreground shadow-[0_24px_48px_-12px_rgb(0_0_0/0.28)]",
            )}
          >
            {isLiquidGlass && (
              <LiquidBackdrop rounded="" position="left center" dim="bg-black/40 dark:bg-black/60" />
            )}
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className={cn("avara-cal-rise truncate text-lg font-semibold", TEXT[tone])}>
                  {periodLabel}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsMobileSidebarOpen(false)}
                  aria-label="Close filters"
                  className={cn(
                    `inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,transform] duration-500 ${SOFT} active:scale-95`,
                    FOCUS,
                    WELL_BUTTON[tone],
                  )}
                >
                  <X className="size-4" />
                </button>
              </div>

              {activeMode && filterPanel(false)}

              {activeMode && (
                <button
                  type="button"
                  onClick={() => {
                    handleExportCSV();
                    setIsMobileSidebarOpen(false);
                  }}
                  className={cn(
                    `flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,transform] duration-500 ${SOFT} active:scale-[0.98]`,
                    FOCUS,
                    WELL_BUTTON[tone],
                  )}
                >
                  Export CSV <Download className="size-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside
          className={cn(
            "relative z-10 hidden w-64 flex-shrink-0 overflow-y-auto p-5 transition-colors duration-300 lg:block",
            styles.sidebar,
            isLiquidGlass && "rounded-l-[22px] sm:rounded-l-[28px]",
          )}
        >
          {isLiquidGlass && (
            <LiquidBackdrop
              rounded="rounded-l-[22px] sm:rounded-l-[28px]"
              position="left center"
              dim="bg-black/35 dark:bg-black/50"
            />
          )}
          <div className="relative z-10 flex h-full flex-col gap-6">
            <div className="space-y-3">
              <h2
                key={periodLabel}
                className={cn("avara-cal-rise text-lg font-semibold", TEXT[tone])}
              >
                {periodLabel}
              </h2>
              <div className="avara-cal-rise" style={at(60)}>
                <NavCluster
                  onPrev={prevPeriod}
                  onNext={nextPeriod}
                  onToday={goToToday}
                  variant={variant}
                />
              </div>
            </div>
            {activeMode && filterPanel(variant === "minimal")}
          </div>
        </aside>

        {/* MAIN CALENDAR AREA */}
        <main className="flex h-full min-w-0 flex-1 flex-col">
          <header
            className={cn(
              "z-10 flex flex-shrink-0 flex-wrap items-center gap-x-3 gap-y-2 p-3 transition-colors duration-300 sm:gap-y-3 sm:p-5 lg:justify-end",
              styles.header,
            )}
          >
            <div className="flex min-w-0 items-center gap-2.5 lg:hidden">
              {activeMode && (
                <button
                  type="button"
                  onClick={() => setIsMobileSidebarOpen(true)}
                  aria-label="Open calendar filters"
                  className={cn(
                    `avara-cal-rise inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,transform] duration-500 ${SOFT} active:scale-95 sm:size-9`,
                    FOCUS,
                    WELL_BUTTON[tone],
                  )}
                >
                  <Menu className="size-4" />
                </button>
              )}
              <h2
                key={periodLabel}
                className={cn("avara-cal-rise truncate text-base font-semibold tracking-tight sm:text-2xl", TEXT[tone])}
                style={at(40)}
              >
                <span className="sm:hidden">{periodLabelShort}</span>
                <span className="hidden sm:inline">{periodLabel}</span>
              </h2>
            </div>

            <div className="avara-cal-rise ml-auto lg:hidden" style={at(110)}>
              <NavCluster
                onPrev={prevPeriod}
                onNext={nextPeriod}
                onToday={goToToday}
                variant={variant}
              />
            </div>

            {/* Its own row on a phone: the nav sits beside the month above, the switches and buttons go here. */}
            <div className="flex min-w-0 grow flex-wrap items-center justify-between gap-1.5 sm:justify-end sm:gap-2">
              {modeOptions.length > 1 && activeMode && (
                <div className="avara-cal-rise" style={at(125)}>
                  <SegmentedSwitch
                    value={activeMode}
                    options={modeOptions}
                    onChange={setMode}
                    label="Calendar content"
                    variant={variant}
                  />
                </div>
              )}
              <div className="avara-cal-rise" style={at(140)}>
                <SegmentedSwitch
                  value={view}
                  options={VIEW_OPTIONS}
                  onChange={setView}
                  label="Calendar view"
                  variant={variant}
                />
              </div>
              {activeMode && (
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    aria-label={notesOn ? "Add note" : "Add event"}
                    onClick={() => openAddModalForDate(toKey(currentDate))}
                    style={at(160)}
                    className={cn(
                      `avara-cal-rise inline-flex h-8 w-8 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-[background-color,opacity,transform] duration-500 ${SOFT} active:scale-[0.98] sm:h-9 sm:w-auto sm:gap-2 sm:px-4 sm:text-sm`,
                      FOCUS,
                      tone === "plain" ? theme.primaryBg : PRIMARY_ON_SURFACE[tone],
                    )}
                  >
                    <Plus className="size-3.5 sm:size-4" /> <span className="hidden sm:inline">{notesOn ? "Add note" : "Add event"}</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Export CSV"
                    onClick={handleExportCSV}
                    style={at(180)}
                    className={cn(
                      `avara-cal-rise inline-flex h-8 w-8 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-[background-color,transform] duration-500 ${SOFT} active:scale-[0.98] sm:h-9 sm:w-auto sm:gap-2 sm:px-4 sm:text-sm`,
                      FOCUS,
                      WELL_BUTTON[tone],
                    )}
                  >
                    <span className="hidden sm:inline">Export</span> <Download className="size-3.5 sm:size-4" />
                  </button>
                </div>
              )}
            </div>
          </header>

          {/* Grid */}
          <div
            className={cn(
              "relative flex flex-1 flex-col overflow-hidden transition-colors duration-300",
              styles.gridOuter,
            )}
          >
            {view === "month" ? (
              <div key={gridKey} role="tabpanel" aria-label="Month" className="flex h-full w-full min-w-0 flex-col">
                <div
                  className={cn(
                    "sticky top-0 z-20 grid grid-cols-7 transition-colors duration-300",
                    styles.gridHeader,
                  )}
                >
                  {WEEKDAYS.map((dayName, idx) => (
                    <div
                      key={dayName}
                      style={at(idx * 30)}
                      className={cn(
                        "avara-cal-rise @container truncate px-1 py-1.5 text-center text-[11px] font-medium sm:px-4 sm:py-3 sm:text-xs",
                        isGlass ? cn("font-semibold", MUTED[tone]) : "text-muted-foreground",
                        isGlass && idx !== 6 && "border-r border-white/15",
                      )}
                    >
                      <span className="hidden @[7.5rem]:inline">{dayName}</span>
                      <span className="@[7.5rem]:hidden">{dayName.slice(0, 3)}</span>
                    </div>
                  ))}
                </div>

                <HoverPillGroup
                  variant={variant}
                  rounded={cellRound}
                  pillClass={CELL_PILL_Z}
                  className={cn(
                    "grid flex-1 auto-rows-[6rem] grid-cols-7 sm:auto-rows-[7rem] lg:auto-rows-[8rem]",
                    styles.gridGap,
                  )}
                >
                  {calendarDays.map((dayObj, index) => (
                    <CalendarCell
                      key={dayObj.dateKey}
                      day={dayObj.day}
                      events={filteredEvents.filter((e) => e.date === dayObj.dateKey)}
                      notes={notesOn ? filteredNotes.filter((n) => n.date === dayObj.dateKey) : undefined}
                      isGray={!dayObj.isCurrentMonth}
                      isToday={dayObj.dateKey === todayKey}
                      animDelay={120 + index * 14}
                      activePopupEventId={activePopupEventId}
                      setActivePopupEventId={setActivePopupEventId}
                      colIndex={index % 7}
                      rowIndex={Math.floor(index / 7)}
                      dateStr={dayObj.dateKey.split("-").reverse().join(".")}
                      onDeleteEvent={deleteEvent}
                      onEditEvent={openEditModal}
                      onEditNote={openEditNote}
                      onDeleteNote={deleteNote}
                      onClickCell={activeMode ? () => openAddModalForDate(dayObj.dateKey) : undefined}
                      cellClass={styles.cellBg}
                      theme={theme}
                      variant={variant}
                    />
                  ))}
                </HoverPillGroup>
              </div>
            ) : notesOn ? (
              <NotesAgenda
                key={gridKey}
                days={calendarDays}
                notes={filteredNotes}
                todayKey={todayKey}
                ariaLabel={view === "week" ? "Week" : "Day"}
                sectionClass={styles.cellBg}
                gapClass={styles.gridGap}
                onAdd={openAddModalForDate}
                onEdit={openEditNote}
                onDelete={deleteNote}
                variant={variant}
                theme={theme}
              />
            ) : (
              <div
                key={gridKey}
                ref={timeScrollRef}
                role="tabpanel"
                aria-label={view === "week" ? "Week" : "Day"}
                className={cn(
                  "relative flex max-h-[580px] min-w-0 flex-1 flex-col overflow-y-auto [scrollbar-width:none] sm:max-h-[660px] [&::-webkit-scrollbar]:hidden",
                  "bg-transparent",
                )}
              >
                {/* Sticky day header */}
                <div
                  className={cn(
                    "sticky top-0 z-20 flex shrink-0 transition-colors duration-300",
                    isPlainGrid ? "gap-1.5" : "border-b border-white/15",
                    styles.gridHeader,
                  )}
                >
                  <div
                    className={cn(
                      "flex w-16 shrink-0 items-center justify-center px-1 py-2 text-center text-xs font-medium sm:w-20",
                      MUTED[tone],
                      isGlass && "border-r border-white/15",
                    )}
                  >
                    Time
                  </div>
                  <div
                    className={cn(
                      "grid flex-1",
                      view === "week" ? "grid-cols-7" : "grid-cols-1",
                      isPlainGrid && "gap-1.5",
                    )}
                  >
                    {calendarDays.map((dayObj, idx) => {
                      const dateObj = parseKey(dayObj.dateKey);
                      const dayName = dateObj.toLocaleDateString("en-US", {
                        weekday: view === "day" ? "long" : "short",
                      });
                      const isToday = dayObj.dateKey === todayKey;
                      return (
                        <div
                          key={dayObj.dateKey}
                          style={at(idx * 30)}
                          className={cn(
                            "avara-cal-rise flex flex-col items-center justify-center gap-0.5 truncate px-1 py-2 text-center text-xs font-medium sm:text-sm",
                            TEXT[tone],
                            isGlass && idx < calendarDays.length - 1 && "border-r border-white/15",
                          )}
                        >
                          <span
                            className={cn(
                              "text-[10px] font-medium tracking-wider uppercase sm:text-xs",
                              MUTED[tone],
                            )}
                          >
                            {dayName}
                          </span>
                          <span
                            className={cn(
                              "flex size-6 items-center justify-center rounded-full text-xs font-semibold sm:size-7 sm:text-sm",
                              isToday && (tone === "plain" ? theme.primaryBg : PRIMARY_ON_SURFACE[tone]),
                            )}
                          >
                            {dayObj.day}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Time rows */}
                <HoverPillGroup
                  variant={variant}
                  rounded={cellRound}
                  pillClass={CELL_PILL_Z}
                  className={cn("flex flex-1 flex-col", isPlainGrid && "gap-1.5")}
                >
                  {TIME_SLOTS.map((slot, slotIdx) => (
                    <div
                      key={slot.label}
                      data-hour={slot.startHour}
                      style={at(80 + Math.min(slotIdx, 12) * 30)}
                      className={cn(
                        "avara-cal-rise flex min-h-[38px] sm:min-h-[44px]",
                        isPlainGrid ? "gap-1.5" : "border-b border-white/15",
                      )}
                    >
                      <div
                        className={cn(
                          "flex w-16 shrink-0 items-center justify-center px-1 py-1 text-[10px] font-medium select-none sm:w-20 sm:text-xs",
                          MUTED[tone],
                          isGlass && "border-r border-white/15 bg-white/5",
                        )}
                      >
                        {slot.label}
                      </div>

                      <div
                        className={cn(
                          "grid flex-1",
                          view === "week" ? "grid-cols-7" : "grid-cols-1",
                          isPlainGrid && "gap-1.5",
                        )}
                      >
                        {calendarDays.map((dayObj, dayIdx) => (
                          <TimeGridCell
                            key={`${dayObj.dateKey}-${slot.label}`}
                            events={filteredEvents.filter(
                              (e) =>
                                e.date === dayObj.dateKey &&
                                getSlotIndexForTime(e.time) === slotIdx,
                            )}
                            activePopupEventId={activePopupEventId}
                            setActivePopupEventId={setActivePopupEventId}
                            colIndex={view === "day" ? 0 : dayIdx}
                            rowIndex={slotIdx}
                            dateStr={dayObj.dateKey.split("-").reverse().join(".")}
                            onDeleteEvent={deleteEvent}
                            onEditEvent={openEditModal}
                            onClickCell={
                              eventsOn ? () => openAddModalForDate(dayObj.dateKey, slot.timeStr) : undefined
                            }
                            cellClass={cn(
                              styles.cellBg,
                              isGlass && dayIdx < calendarDays.length - 1 && "border-r border-white/15",
                            )}
                            theme={theme}
                            variant={variant}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </HoverPillGroup>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* --- ADD / EDIT EVENT MODAL --- */}
      {isAddModalOpen && (
        <div
          className="avara-cal-fade fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${titleId}-heading`}
            className={cn("avara-cal-pop relative w-full max-w-md cursor-default", MODAL_SURFACE[tone])}
            onClick={(e) => e.stopPropagation()}
          >
            {isLiquidGlass && (
              <>
                <LiquidBackdrop rounded={LIQUID_ROUND} dim="bg-black/40 dark:bg-black/60" glow />
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 z-30 border border-white/40 dark:border-white/15",
                    LIQUID_ROUND,
                  )}
                  style={{
                    boxShadow:
                      "inset 2px 2px 2px 0 rgba(255, 255, 255, 0.45), inset -2px -2px 2px 0 rgba(255, 255, 255, 0.3)",
                  }}
                />
              </>
            )}

            <div className="relative z-40 flex flex-1 flex-col">
              <div className="flex items-center justify-between gap-3 px-6 pt-6">
                <h3
                  id={`${titleId}-heading`}
                  className="avara-cal-rise text-lg font-semibold"
                  style={at(60)}
                >
                  {isEditing ? "Update" : "Add New"} {isNoteModal ? "Note" : "Event"}
                </h3>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close"
                  className={cn(
                    `avara-cal-rise inline-flex size-9 cursor-pointer items-center justify-center rounded-full transition-[background-color,transform] duration-500 ${SOFT} active:scale-95`,
                    FOCUS,
                    WELL_BUTTON[tone],
                  )}
                  style={at(80)}
                >
                  <X className="size-4" />
                </button>
              </div>
              <form onSubmit={handleSaveEvent} className="space-y-4 p-6">
                <div className="avara-cal-rise" style={at(120)}>
                  <label htmlFor={`${titleId}-title`} className={labelClass}>
                    {isNoteModal ? "Note Title" : "Event Title"}
                  </label>
                  <input
                    id={`${titleId}-title`}
                    required
                    autoFocus
                    name="title"
                    type="text"
                    defaultValue={(isNoteModal ? editingNote?.title : editingEvent?.title) ?? ""}
                    placeholder={isNoteModal ? "e.g. Prep questions for the client" : "e.g. Q3 Roadmap Review"}
                    className={cn(
                      `w-full cursor-text rounded-full border px-4 py-2.5 text-sm outline-none transition-[background-color,border-color,box-shadow] duration-500 ${SOFT} focus-visible:ring-2 focus-visible:ring-ring`,
                      FIELD[tone],
                      theme.focusRing,
                    )}
                  />
                </div>
                <div
                  className="avara-cal-rise grid grid-cols-2 gap-4"
                  style={at(170)}
                >
                  <CustomDatePicker value={modalDate} onChange={setModalDate} variant={variant} theme={theme} />
                  <CustomTimePicker value={modalTime} onChange={setModalTime} variant={variant} theme={theme} />
                </div>
                {isNoteModal ? (
                  <div className="avara-cal-rise space-y-4" style={at(220)}>
                    <div>
                      <span className={labelClass}>Note Type</span>
                      <input type="hidden" name="noteType" value={noteType} />
                      <SelectBlock
                        options={NOTE_TYPE_OPTIONS}
                        value={noteType}
                        onChange={setNoteType}
                        color={accent ?? "zinc"}
                        variant={isLiquidGlass ? "liquid-glass" : isGlass ? "glass" : "filled"}
                        inputSize="sm"
                      />
                    </div>
                    <div>
                    <label htmlFor={`${titleId}-description`} className={labelClass}>
                      Description
                    </label>
                    <textarea
                      id={`${titleId}-description`}
                      name="description"
                      rows={4}
                      defaultValue={editingNote?.description ?? ""}
                      placeholder="Add the details you want to remember"
                      className={cn(
                        `w-full cursor-text resize-none rounded-2xl border px-4 py-3 text-sm outline-none transition-[background-color,border-color,box-shadow] duration-500 ${SOFT} focus-visible:ring-2 focus-visible:ring-ring`,
                        FIELD[tone],
                        theme.focusRing,
                      )}
                    />
                    </div>
                  </div>
                ) : (
                <div className="avara-cal-rise grid grid-cols-2 gap-4" style={at(220)}>
                  <div>
                    <span className={labelClass}>Event Type</span>
                    <input type="hidden" name="type" value={eventType} />
                    <SelectBlock
                      options={EVENT_TYPE_OPTIONS}
                      value={eventType}
                      onChange={setEventType}
                      color={accent ?? "zinc"}
                      variant={isLiquidGlass ? "liquid-glass" : isGlass ? "glass" : "filled"}
                      inputSize="sm"
                    />
                  </div>
                  <div>
                    <span className={labelClass}>Platform</span>
                    <input type="hidden" name="platform" value={eventPlatform} />
                    <SelectBlock
                      options={EVENT_PLATFORM_OPTIONS}
                      value={eventPlatform}
                      onChange={setEventPlatform}
                      color={accent ?? "zinc"}
                      variant={isLiquidGlass ? "liquid-glass" : isGlass ? "glass" : "filled"}
                      inputSize="sm"
                    />
                  </div>
                </div>
                )}
                <div className="avara-cal-rise flex items-center justify-end gap-3 pt-2" style={at(270)}>
                  <button
                    type="button"
                    onClick={closeModal}
                    className={cn(
                      `h-11 cursor-pointer rounded-full px-5 text-sm font-medium transition-[background-color,transform] duration-500 ${SOFT} active:scale-[0.98]`,
                      FOCUS,
                      WELL_BUTTON[tone],
                    )}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={cn(
                      `h-11 cursor-pointer rounded-full px-6 text-sm font-semibold transition-[background-color,opacity,transform] duration-500 ${SOFT} active:scale-[0.98]`,
                      FOCUS,
                      tone === "plain" ? theme.primaryBg : PRIMARY_ON_SURFACE[tone],
                    )}
                  >
                    {isEditing ? "Update" : "Add"} {isNoteModal ? "Note" : "Event"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Shared by the month cell and the time-grid cell. */
interface CalendarCellBaseProps {
  events?: CalendarEvent[];
  activePopupEventId: string | null;
  setActivePopupEventId: (id: string | null) => void;
  colIndex: number;
  rowIndex: number;
  dateStr: string;
  onDeleteEvent: (id: string) => void;
  onEditEvent: (event: CalendarEvent) => void;
  /** Absent when the calendar has nothing to add (events and notes both off): the cell is then inert. */
  onClickCell?: () => void;
  cellClass?: string;
  theme: Record<string, string>;
  variant?: CalendarVariant;
}

interface CalendarCellProps extends CalendarCellBaseProps {
  /** Notes of the day. Present on the notes tab, where they replace the event chips. */
  notes?: CalendarNote[];
  onEditNote: (note: CalendarNote) => void;
  onDeleteNote: (id: string) => void;
  day: number | string;
  isGray?: boolean;
  isToday?: boolean;
  /** Start of the cell's entrance, in ms, so the grid fills in top to bottom, left to right. */
  animDelay?: number;
}

type TimeGridCellProps = CalendarCellBaseProps;

// === Sub Component: CalendarCell ===
function CalendarCell({
  day,
  events = [],
  notes,
  onEditNote,
  onDeleteNote,
  isGray,
  isToday,
  animDelay = 0,
  activePopupEventId,
  setActivePopupEventId,
  colIndex,
  rowIndex,
  dateStr,
  onDeleteEvent,
  onEditEvent,
  onClickCell,
  cellClass,
  theme,
  variant = "default",
}: CalendarCellProps) {
  const tone = toneOf(variant);
  const popupPlacement = cn(
    colIndex >= 4 ? "sm:right-0" : "sm:left-0",
    rowIndex >= 4 ? "sm:bottom-full sm:mb-2" : "sm:top-12",
  );
  const moreId = `more:${dateStr}`;
  const notesId = `notes:${dateStr}`;
  const isAnyPopupOpen =
    activePopupEventId === moreId ||
    activePopupEventId === notesId ||
    events.some((e) => e.id === activePopupEventId);

  return (
    <div
      data-pill={onClickCell ? true : undefined}
      onClick={onClickCell}
      style={at(animDelay)}
      className={cn(
        "avara-cal-rise @container relative flex h-24 flex-col p-1 sm:h-28 lg:h-32 lg:p-3",
        onClickCell ? "cursor-pointer" : "cursor-default",
        isAnyPopupOpen ? "z-30" : "z-10",
        TEXT[tone],
        tone !== "plain" && "font-semibold",
        cellClass,
      )}
    >
      <div
        className={cn(
          "mb-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-medium sm:mb-1 sm:size-6 sm:text-sm lg:size-7",
          isToday ? (tone === "plain" ? theme.primaryBg : PRIMARY_ON_SURFACE[tone]) : isGray && cn("opacity-50", tone === "plain" && "text-muted-foreground"),
        )}
      >
        {day}
      </div>
      {notes ? (
        <CellNotes
          notes={notes}
          isGray={isGray}
          baseDelay={animDelay + 180}
          dateStr={dateStr}
          popupId={notesId}
          popupPlacement={popupPlacement}
          activePopupEventId={activePopupEventId}
          setActivePopupEventId={setActivePopupEventId}
          onEditNote={onEditNote}
          onDeleteNote={onDeleteNote}
          variant={variant}
        />
      ) : (
        <CellEvents
          events={events}
          isGray={isGray}
          baseDelay={animDelay + 180}
          dateStr={dateStr}
          moreId={moreId}
          popupPlacement={popupPlacement}
          activePopupEventId={activePopupEventId}
          setActivePopupEventId={setActivePopupEventId}
          onEditEvent={onEditEvent}
          onDeleteEvent={onDeleteEvent}
          variant={variant}
          theme={theme}
        />
      )}
    </div>
  );
}

// === Sub Component: TimeGridCell ===
function TimeGridCell({
  events = [],
  activePopupEventId,
  setActivePopupEventId,
  colIndex,
  rowIndex,
  dateStr,
  onDeleteEvent,
  onEditEvent,
  onClickCell,
  cellClass,
  theme,
  variant = "default",
}: TimeGridCellProps) {
  const tone = toneOf(variant);
  const popupPlacement = cn(
    colIndex >= 4 ? "sm:right-0" : "sm:left-0",
    rowIndex >= 6 ? "sm:bottom-full sm:mb-2" : "sm:top-10",
  );
  const moreId = `more:${dateStr}:${rowIndex}`;
  const isAnyPopupOpen =
    activePopupEventId === moreId || events.some((e) => e.id === activePopupEventId);

  return (
    <div
      data-pill={onClickCell ? true : undefined}
      onClick={onClickCell}
      className={cn(
        "@container relative flex h-full min-h-[52px] flex-col p-1 sm:p-1.5",
        onClickCell ? "cursor-pointer" : "cursor-default",
        isAnyPopupOpen ? "z-30" : "z-10",
        TEXT[tone],
        cellClass,
      )}
    >
      <CellEvents
        events={events}
        baseDelay={120}
        dateStr={dateStr}
        moreId={moreId}
        popupPlacement={popupPlacement}
        activePopupEventId={activePopupEventId}
        setActivePopupEventId={setActivePopupEventId}
        onEditEvent={onEditEvent}
        onDeleteEvent={onDeleteEvent}
        variant={variant}
        theme={theme}
      />
    </div>
  );
}

export { Calendar, CalendarDashboard, CalendarDayButton };
