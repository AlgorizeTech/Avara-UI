"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import { accentForeground, resolveAccent } from "@/lib/accent";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  MenuIcon,
  PlusIcon,
  Trash2Icon,
  UploadIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

// ==========================================
// TYPES
// ==========================================
/** `sales` is money billed and collected, `due` is money still to be collected. */
export type CashEntryType = "sales" | "due";

export type CashEntry = {
  id: string;
  /** Local calendar day as `YYYY-MM-DD`. */
  date: string;
  type: CashEntryType;
  /** The customer the money belongs to. */
  party: string;
  amount: number;
  note?: string;
  /** A photo URL or data URL. New entries get a drawn face; without one the customer shows as initials. */
  avatar?: string;
};

/** A customer the entry form can suggest, even before they have an entry. */
export type CashUser = { name: string; avatar?: string };

export type CashCalendarProps = {
  /** Entries to start with. Later edits live in the component's own state. */
  defaultEntries?: CashEntry[];
  /** Customers to suggest in the form, besides those already in the entries. */
  users?: CashUser[];
  /** Called with the full list after an entry is added, edited or removed. */
  onEntriesChange?: (entries: CashEntry[]) => void;
  /** ISO 4217 code used for every amount. */
  currency?: string;
  /** BCP 47 locale for dates and amounts. */
  locale?: string;
  /** First column of the month grid: 1 is Monday, 0 is Sunday. */
  weekStartsOn?: 0 | 1;
  /** Treat this day as today. Pass it for stable server and test output. */
  today?: Date | string;
  /**
   * Accent of the Add entry button, the entry form's buttons, the peak day and the summary card (a one-colour gradient). `"default"` is black in light mode and
   * white in dark mode; any CSS colour (`"#6366f1"`) or docs picker swatch name restyles them, with
   * legible text picked to match.
   */
  color?: string;
  title?: string;
  className?: string;
};

type Lens = "all" | CashEntryType;
type Totals = Record<CashEntryType, number> & { total: number };

type CashDirectoryUser = CashUser & { count: number; total: number };

// ==========================================
// DESIGN TOKENS (DESIGN.md)
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
/** The filled buttons. `--cash-btn` and `--cash-btn-fg` are set from the `color` prop on the root and on the form. */
const BTN_FILL = "bg-[var(--cash-btn)] text-[var(--cash-btn-fg)]";
const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60";
const RAISED =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28),0_1px_2px_rgb(0_0_0/0.04)] dark:ring-border/60";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const PILL = "bg-foreground/[0.06]";
/** The light gray track Calendar puts its tabs and nav on, with a card-coloured pill on it. */
const TRACK = "bg-[#F7F7F6] dark:bg-background/50";
const TRACK_PILL =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
/** A button that sits in a surface: a soft gray well with a hover step. */
const WELL_BUTTON =
  "bg-[#F7F7F6] hover:bg-[#EFEFED] text-foreground dark:bg-background/50 dark:hover:bg-background/70";
const TILE_RADIUS = "rounded-[6px] @md/cal:rounded-xl @2xl/cal:rounded-[1.15rem]";
/** The peak day takes the `color` prop, so it follows the docs picker like the buttons. */
const PEAK = BTN_FILL;

/** Sales sage and due clay: muted enough to sit beside the violet primary, the gray wells and the accent peak. */
const SALES_DOT = "bg-[#4FA37C]";
const DUE_DOT = "bg-[#DB6A60]";

const TYPES: { id: CashEntryType; label: string; hint: string; dot: string }[] = [
  { id: "sales", label: "Sales", hint: "Billed and collected", dot: SALES_DOT },
  { id: "due", label: "Due", hint: "Still to be collected", dot: DUE_DOT },
];

/** Soft tints a day tile is washed with: pale enough that the foreground text stays readable in both themes. */
const TILE_TINT =
  "[--cash-sales:#e4f0e8] [--cash-due:#f8e5e1] dark:[--cash-sales:rgb(79_163_124/0.2)] dark:[--cash-due:rgb(219_106_96/0.2)]";

/** Sales green into due red, split where the amounts split: a day that is 70% sales is 70% green. */
function tintOf(sales: number, due: number): string {
  if (due <= 0) return "var(--cash-sales)";
  if (sales <= 0) return "var(--cash-due)";
  const share = (sales / (sales + due)) * 100;
  const from = Math.max(0, share - 12);
  const to = Math.min(100, share + 12);
  return `linear-gradient(135deg, var(--cash-sales) ${from}%, var(--cash-due) ${to}%)`;
}

const TYPE_BY_ID = Object.fromEntries(TYPES.map((t) => [t.id, t])) as Record<
  CashEntryType,
  (typeof TYPES)[number]
>;

type FacePalette = { bg: string; skin: string; hair: string; shirt: string };

const MALE_FACE: FacePalette = { bg: "#DCE6F5", skin: "#F1C9A5", hair: "#2B2118", shirt: "#3F5E9A" };
const FEMALE_FACE: FacePalette = { bg: "#F8DDE4", skin: "#F4D3B8", hair: "#6B3F24", shirt: "#C2546E" };

/** A small drawn face, kept as a data URL so a customer needs no image hosting. */
function drawFace(gender: "male" | "female", p: FacePalette): string {
  const back =
    gender === "female"
      ? `<path d="M19 28c0-10 5-16 13-16s13 6 13 16v14c0 2-2 3-4 3H23c-2 0-4-1-4-3z" fill="${p.hair}"/>`
      : "";
  const front =
    gender === "female"
      ? `<path d="M21 28c0-7 4-12 11-12s11 5 11 12c-4-1-8-4-10-7-2 4-6 6-12 7z" fill="${p.hair}"/>`
      : `<path d="M20.5 27c-1.5-9 5-15 11.5-15s13 6 11.5 15c-1.5-5-5-8-11.5-8s-10 3-11.5 8z" fill="${p.hair}"/>`;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${p.bg}"/>${back}` +
    `<rect x="28" y="34" width="8" height="14" rx="3" fill="${p.skin}"/>` +
    `<path d="M9 64c0-12 10-18 23-18s23 6 23 18z" fill="${p.shirt}"/>` +
    `<circle cx="32" cy="27" r="11" fill="${p.skin}"/>${front}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/** The two drawn faces a customer can take besides an uploaded photo. The male face is the default. */
const MALE_AVATAR = drawFace("male", MALE_FACE);
const FEMALE_AVATAR = drawFace("female", FEMALE_FACE);
const DEFAULT_AVATAR = MALE_AVATAR;

const NOTE_PRESETS: Record<CashEntryType, string[]> = {
  sales: ["Invoice paid", "Final payment", "Repeat order", "Year-end payment"],
  due: ["Net 15", "Net 30", "Net 45", "Promised by email"],
};

// Entrances use the blur recipe: from 14px down and a 10px blur, nothing left
// on the element once it settles. Only `from` frames, so the resting style wins.
const MOTION_CSS = `
@keyframes avara-cash-rise{from{opacity:0;transform:translateY(14px);filter:blur(10px)}}
@keyframes avara-cash-pop{from{opacity:0;transform:scale(.96) translateY(6px);filter:blur(8px)}}
@keyframes avara-cash-fade{from{opacity:0}}
.avara-cash-rise{animation:avara-cash-rise .45s cubic-bezier(.215,.61,.355,1) backwards}
.avara-cash-pop{animation:avara-cash-pop .35s cubic-bezier(.22,1,.36,1) backwards}
.avara-cash-fade{animation:avara-cash-fade .3s ease backwards}
@media (prefers-reduced-motion:reduce){.avara-cash-rise,.avara-cash-pop,.avara-cash-fade{animation:none}}
`;

const at = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` });

// ==========================================
// DATE + MONEY HELPERS
// ==========================================
const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function parseKey(key: string): Date {
  const [y = 1970, m = 1, d = 1] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const addDays = (key: string, days: number) => {
  const d = parseKey(key);
  return keyOf(new Date(d.getFullYear(), d.getMonth(), d.getDate() + days));
};

function toDay(value: Date | string | undefined): Date {
  const date = typeof value === "string" ? parseKey(value) : (value ?? new Date());
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isoWeek(date: Date): number {
  const t = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  const yearStart = Date.UTC(t.getUTCFullYear(), 0, 1);
  return Math.ceil(((t.getTime() - yearStart) / 86400000 + 1) / 7);
}

type Cell = { key: string; day: number; inMonth: boolean; date: Date };

function buildWeeks(year: number, month: number, weekStartsOn: 0 | 1): Cell[][] {
  const lead = (new Date(year, month, 1).getDay() - weekStartsOn + 7) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const count = Math.ceil((lead + days) / 7) * 7;
  const weeks: Cell[][] = [];
  for (let i = 0; i < count; i++) {
    const date = new Date(year, month, 1 - lead + i);
    if (i % 7 === 0) weeks.push([]);
    weeks[weeks.length - 1]?.push({
      key: keyOf(date),
      day: date.getDate(),
      inMonth: date.getMonth() === month,
      date,
    });
  }
  return weeks;
}

const emptyTotals = (): Totals => ({ sales: 0, due: 0, total: 0 });

function totalsOf(entries: CashEntry[] | undefined): Totals {
  const totals = emptyTotals();
  for (const e of entries ?? []) {
    totals[e.type] += e.amount;
    totals.total += e.amount;
  }
  return totals;
}

const UNITS: [string, number][] = [
  ["b", 1e9],
  ["m", 1e6],
  ["k", 1e3],
];

/** 50000 → "50k", 1234567 → "1.23m". Two decimals at most; a trailing "…" says digits were cut. */
function abbreviate(abs: number, digits: Intl.NumberFormat): string {
  const [suffix, unit] = UNITS.find(([, size]) => abs >= size) ?? ["", 1];
  const scaled = Math.round((abs / unit) * 1e6) / 1e6;
  const kept = Math.floor(scaled * 100 + 1e-6) / 100;
  return `${digits.format(kept)}${suffix}${scaled - kept > 1e-6 ? "…" : ""}`;
}

/** Keeps digits and one decimal point, so the field always holds a plain number like 50000. */
function cleanAmount(raw: string): string {
  const [whole = "", ...fraction] = raw.replace(/[^\d.]/g, "").split(".");
  return fraction.length ? `${whole}.${fraction.join("")}` : whole;
}

const lensValue = (totals: Totals, lens: Lens) => (lens === "all" ? totals.total : totals[lens]);

const newId = () => `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "?";

/** A stable hue per name, so a customer keeps one colour everywhere. */
const hueOf = (name: string) => {
  let hash = 0;
  for (const ch of name.toLowerCase()) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return hash;
};

/** Shrinks an uploaded photo to a small square so it is cheap to keep in state. */
function readAvatar(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const size = 160;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("canvas"));
      const side = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/webp", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image"));
    };
    img.src = url;
  });
}

// ==========================================
// AVATARS
// ==========================================
function Avatar({
  name,
  src,
  size = 36,
  className,
}: {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}) {
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [src]);
  const box = { width: size, height: size };
  if (src && !broken) {
    return (
      <img
        src={src}
        alt=""
        draggable={false}
        onError={() => setBroken(true)}
        style={box}
        className={cn("shrink-0 rounded-full object-cover", className)}
      />
    );
  }
  return (
    <span
      aria-hidden
      style={{ ...box, fontSize: size * 0.38, background: `oklch(0.62 0.15 ${hueOf(name)})` }}
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-semibold text-white",
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
}

type Face = { name: string; avatar?: string };

const uniqueFaces = (entries: CashEntry[]): Face[] => {
  const seen = new Map<string, Face>();
  for (const e of entries) {
    const key = e.party.toLowerCase();
    if (!seen.has(key)) seen.set(key, { name: e.party, avatar: e.avatar });
  }
  return [...seen.values()];
};

/** Overlapping faces with a "+N" chip for the rest, as on the day tiles. */
function FaceStack({ faces, max = 2, size = 22 }: { faces: Face[]; max?: number; size?: number }) {
  const shown = faces.slice(0, max);
  const extra = faces.length - shown.length;
  return (
    <span className="flex items-center" aria-hidden>
      {shown.map((face, i) => (
        <Avatar
          key={face.name}
          name={face.name}
          src={face.avatar}
          size={size}
          className={cn("ring-2 ring-white/80", i > 0 && "-ml-2")}
        />
      ))}
      {extra > 0 && (
        <span
          style={{ width: size, height: size, fontSize: size * 0.43 }}
          className="-ml-2 grid shrink-0 place-items-center rounded-full bg-white font-semibold text-neutral-900 ring-2 ring-white/80"
        >
          +{extra}
        </span>
      )}
    </span>
  );
}

// ==========================================
// DOT-MATRIX NUMBER
// ==========================================
const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  $: ["00100", "01111", "10100", "01110", "00101", "11110", "00100"],
  "€": ["00110", "01001", "11110", "01000", "11110", "01001", "00110"],
  "£": ["00110", "01001", "01000", "11100", "01000", "01000", "11111"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  ".": ["0", "0", "0", "0", "0", "0", "1"],
};

/** A figure drawn as a grid of dots that light up, the way the card shows its total. */
function DotMatrix({ text, label }: { text: string; label: string }) {
  const glyphs = [...text].map((ch) => GLYPHS[ch]).filter((g): g is string[] => Boolean(g));
  const width = glyphs.reduce((sum, g) => sum + (g[0]?.length ?? 0), 0) + Math.max(glyphs.length - 1, 0);
  let col = 0;
  const dots: React.ReactNode[] = [];
  glyphs.forEach((glyph, gi) => {
    const w = glyph[0]?.length ?? 0;
    glyph.forEach((row, y) =>
      [...row].forEach((cell, x) => {
        dots.push(
          <circle
            key={`${gi}-${x}-${y}`}
            cx={col + x + 0.5}
            cy={y + 0.5}
            r={0.4}
            fill="currentColor"
            fillOpacity={cell === "1" ? 0.96 : 0.09}
            className={cell === "1" ? "avara-cash-fade" : undefined}
            style={cell === "1" ? { animationDelay: `${120 + (col + x) * 14}ms` } : undefined}
          />,
        );
      }),
    );
    col += w + 1;
  });
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${width} 7`}
      className="block w-full"
      style={{ aspectRatio: `${width} / 7` }}
    >
      {dots}
    </svg>
  );
}

// ==========================================
// SMALL PARTS
// ==========================================
/** A group of adjacent hover targets with one highlight that slides between them. */
function PillGroup({
  className,
  rounded = "rounded-2xl",
  children,
}: {
  className?: string;
  rounded?: string;
  children: React.ReactNode;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  return (
    <div {...containerProps} className={cn("relative", className)}>
      <span
        ref={pillRef}
        aria-hidden
        className={cn("pointer-events-none absolute top-0 left-0 opacity-0", rounded, PILL)}
      />
      {children}
    </div>
  );
}

function NavCluster({
  onPrev,
  onToday,
  onNext,
}: {
  onPrev: () => void;
  onToday: () => void;
  onNext: () => void;
}) {
  const base = cn(
    "relative z-10 inline-flex h-7 cursor-pointer items-center justify-center rounded-full text-foreground transition-[color,transform] duration-500 active:scale-95 @2xl/cash:h-8",
    SOFT,
    FOCUS,
  );
  return (
    <PillGroup rounded="rounded-full" className={cn("inline-flex items-center gap-0.5 rounded-full p-0.5 @2xl/cash:p-1", TRACK)}>
      <button type="button" data-pill aria-label="Previous month" onClick={onPrev} className={cn(base, "w-7 @2xl/cash:w-8")}>
        <ChevronLeftIcon className="size-3.5 @2xl/cash:size-4" />
      </button>
      <button type="button" data-pill onClick={onToday} className={cn(base, "px-2.5 text-[11px] font-medium @2xl/cash:px-3 @2xl/cash:text-xs")}>
        Today
      </button>
      <button type="button" data-pill aria-label="Next month" onClick={onNext} className={cn(base, "w-7 @2xl/cash:w-8")}>
        <ChevronRightIcon className="size-3.5 @2xl/cash:size-4" />
      </button>
    </PillGroup>
  );
}

type SwitchOption<T extends string> = { value: T; label: string; dot?: string };

/** One pill that slides to the active option on a light gray track, the tab design Calendar uses. `fill` stretches it across its parent. */
function SegmentedSwitch<T extends string>({
  value,
  options,
  onChange,
  label,
  fill,
  compact,
}: {
  value: T;
  options: SwitchOption<T>[];
  onChange: (value: T) => void;
  label: string;
  fill?: boolean;
  /** Smaller on a narrow calendar, for the header's switch. It steps back up as the calendar widens. */
  compact?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) => (prev && prev.left === next.left && prev.width === next.width ? prev : next));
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
    const next = options[(index + (e.key === "ArrowRight" ? 1 : options.length - 1)) % options.length];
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
        "relative flex rounded-full text-xs font-medium @2xl/cash:text-sm",
        compact ? "p-0.5 text-[11px] @2xl/cash:p-1" : "p-1",
        fill ? "w-full" : "shrink-0",
        TRACK,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className={cn("pointer-events-none absolute top-0 left-0 rounded-full opacity-0", PILL)}
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute rounded-full transition-[left,width] duration-700 motion-reduce:transition-none",
            compact ? "inset-y-0.5 @2xl/cash:inset-y-1" : "inset-y-1",
            SOFT,
            TRACK_PILL,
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
              "relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full transition-colors duration-500",
              compact ? "px-2.5 py-1 @2xl/cash:px-4 @2xl/cash:py-1.5" : "px-3 py-1 sm:py-1.5 @2xl/cash:px-4",
              fill && "flex-1",
              SOFT,
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.dot && <span aria-hidden className={cn("size-1.5 rounded-full", option.dot)} />}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** Sales or Due as a sliding-pill choice. `withAll` adds "All". */
function TypeSwitch({
  value,
  onChange,
  withAll,
  label,
  fill,
  compact,
}: {
  value: Lens;
  onChange: (value: Lens) => void;
  withAll?: boolean;
  label: string;
  fill?: boolean;
  compact?: boolean;
}) {
  const options: SwitchOption<Lens>[] = [
    ...(withAll ? [{ value: "all" as const, label: "All" }] : []),
    ...TYPES.map((t) => ({ value: t.id, label: t.label, dot: t.dot })),
  ];
  return (
    <SegmentedSwitch value={value} options={options} onChange={onChange} label={label} fill={fill} compact={compact} />
  );
}

// ==========================================
// CASH CALENDAR
// ==========================================
type Formatters = {
  full: (n: number) => string;
  compact: (n: number) => string;
  matrix: (n: number) => string;
  symbol: string;
  long: Intl.DateTimeFormat;
  dayShort: Intl.DateTimeFormat;
  short: Intl.DateTimeFormat;
};

type ModalState = { mode: "add"; date: string; type?: CashEntryType } | { mode: "edit"; entry: CashEntry };

export function CashCalendar({
  defaultEntries = [],
  users = [],
  onEntriesChange,
  currency = "USD",
  locale = "en-US",
  weekStartsOn = 1,
  today: todayProp,
  color = "default",
  title = "Cash calendar",
  className,
}: CashCalendarProps) {
  const today = useMemo(() => toDay(todayProp), [todayProp]);
  const todayKey = keyOf(today);

  const [entries, setEntries] = useState<CashEntry[]>(defaultEntries);
  const [cursor, setCursor] = useState({ y: today.getFullYear(), m: today.getMonth() });
  const [selected, setSelected] = useState(todayKey);
  const [openDay, setOpenDay] = useState<string | null>(null);
  const [lens, setLens] = useState<Lens>("all");
  const [modal, setModal] = useState<ModalState | null>(null);
  const [sideOpen, setSideOpen] = useState(false);
  const [listType, setListType] = useState<CashEntryType>("due");

  const gridRef = useRef<HTMLDivElement>(null);
  const focusAfterRender = useRef<string | null>(null);

  // ---- formatting
  const fmt = useMemo<Formatters>(() => {
    const full = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
    const digits = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    const symbol = full.formatToParts(0).find((p) => p.type === "currency")?.value ?? currency;
    const trim = (v: number) => String(Math.round(v * 10) / 10);
    return {
      full: (n) => full.format(n),
      compact: (n) => `${n < 0 ? "-" : ""}${symbol}${abbreviate(Math.abs(n), digits)}`,
      matrix: (n) => {
        const abs = Math.abs(n);
        const body =
          abs >= 1e9
            ? `${trim(abs / 1e9)}B`
            : abs >= 1e6
              ? `${trim(abs / 1e6)}M`
              : abs >= 1e4
                ? `${Math.round(abs / 1e3)}K`
                : abs >= 1e3
                  ? `${trim(abs / 1e3)}K`
                  : String(Math.round(abs));
        return `${symbol}${body}`;
      },
      symbol,
      long: new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric" }),
      dayShort: new Intl.DateTimeFormat(locale, { weekday: "short", month: "short", day: "numeric" }),
      short: new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }),
    };
  }, [locale, currency]);

  const monthFmt = useMemo(() => new Intl.DateTimeFormat(locale, { month: "long" }), [locale]);
  const monthYearFmt = useMemo(() => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }), [locale]);
  const monthYearShortFmt = useMemo(() => new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }), [locale]);
  const weekdayFmt = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: "short" }), [locale]);

  // ---- data
  const byDay = useMemo(() => {
    const map = new Map<string, CashEntry[]>();
    for (const e of entries) map.set(e.date, [...(map.get(e.date) ?? []), e]);
    return map;
  }, [entries]);

  const directory = useMemo<CashDirectoryUser[]>(() => {
    const map = new Map<string, CashDirectoryUser>();
    for (const u of users) map.set(u.name.toLowerCase(), { ...u, count: 0, total: 0 });
    for (const e of entries) {
      const key = e.party.toLowerCase();
      const user = map.get(key) ?? { name: e.party, avatar: e.avatar, count: 0, total: 0 };
      user.count += 1;
      user.total += e.amount;
      user.avatar = user.avatar ?? e.avatar;
      map.set(key, user);
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [users, entries]);

  const weeks = useMemo(
    () => buildWeeks(cursor.y, cursor.m, weekStartsOn),
    [cursor.y, cursor.m, weekStartsOn],
  );

  const view = useMemo(() => {
    const dayTotals = new Map<string, Totals>();
    const month = emptyTotals();
    let entryCount = 0;
    let maxDay = 0;
    let peak: string | null = null;
    const customers = new Set<string>();
    const weekTotals = weeks.map((week) => {
      const sum = emptyTotals();
      for (const cell of week) {
        if (!cell.inMonth) continue;
        const list = byDay.get(cell.key);
        const t = totalsOf(list);
        dayTotals.set(cell.key, t);
        entryCount += list?.length ?? 0;
        list?.forEach((e) => customers.add(e.party.toLowerCase()));
        for (const type of TYPES) {
          sum[type.id] += t[type.id];
          month[type.id] += t[type.id];
        }
        sum.total += t.total;
        month.total += t.total;
        const value = lensValue(t, lens);
        if (value > maxDay) {
          maxDay = value;
          peak = cell.key;
        }
      }
      return sum;
    });
    const maxWeek = Math.max(0, ...weekTotals.map((w) => lensValue(w, lens)));
    return {
      dayTotals,
      month,
      entryCount,
      customerCount: customers.size,
      maxDay,
      peak: peak as string | null,
      weekTotals,
      maxWeek,
    };
  }, [weeks, byDay, lens]);

  const upcomingDues = useMemo(
    () =>
      entries
        .filter((e) => e.type === "due" && e.date >= todayKey)
        .sort((a, b) => a.date.localeCompare(b.date) || b.amount - a.amount),
    [entries, todayKey],
  );

  const monthPrefix = `${cursor.y}-${pad(cursor.m + 1)}`;
  const monthSales = useMemo(
    () =>
      entries
        .filter((e) => e.type === "sales" && e.date.startsWith(monthPrefix))
        .sort((a, b) => b.date.localeCompare(a.date) || b.amount - a.amount),
    [entries, monthPrefix],
  );

  // On a narrow container the sidebar is a drawer; Escape closes it.
  useEffect(() => {
    if (!sideOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSideOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sideOpen]);

  // ---- navigation
  const go = useCallback((key: string, options?: { focus?: boolean; open?: boolean }) => {
    const date = parseKey(key);
    setCursor((c) =>
      c.y === date.getFullYear() && c.m === date.getMonth()
        ? c
        : { y: date.getFullYear(), m: date.getMonth() },
    );
    setSelected(key);
    setOpenDay(options?.open ? key : null);
    if (options?.focus) focusAfterRender.current = key;
  }, []);

  const shiftMonth = (delta: number) => {
    const first = new Date(cursor.y, cursor.m + delta, 1);
    const inThisMonth = first.getFullYear() === today.getFullYear() && first.getMonth() === today.getMonth();
    go(inThisMonth ? todayKey : keyOf(first));
  };

  const onGridKeyDown = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const delta = step[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    go(addDays(selected, delta), { focus: true });
  };

  useEffect(() => {
    const key = focusAfterRender.current;
    if (!key) return;
    focusAfterRender.current = null;
    gridRef.current?.querySelector<HTMLElement>(`[data-day="${key}"]`)?.focus();
  }, [selected, cursor, openDay]);

  // ---- changes
  const commit = (next: CashEntry[]) => {
    setEntries(next);
    onEntriesChange?.(next);
  };

  const saveEntry = (draft: Omit<CashEntry, "id"> & { id?: string }) => {
    const entry: CashEntry = { ...draft, id: draft.id ?? newId() };
    commit(draft.id ? entries.map((e) => (e.id === draft.id ? entry : e)) : [...entries, entry]);
    setModal(null);
    go(entry.date, { open: true });
  };

  const removeEntry = (id: string) => {
    commit(entries.filter((e) => e.id !== id));
    setModal(null);
  };

  const exportCsv = () => {
    const quote = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [...entries]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((e) => [e.date, e.type, e.party, e.amount, e.note ?? ""].map(quote).join(","));
    const csv = ["Date,Type,Customer,Amount,Note", ...rows].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "cash_calendar.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const accent = resolveAccent(color);
  const buttonVars = {
    "--cash-btn": accent ?? "var(--foreground)",
    "--cash-btn-fg": accent ? accentForeground(accent) : "var(--background)",
  } as React.CSSProperties;
  const monthName = monthFmt.format(new Date(cursor.y, cursor.m, 1));
  const monthLabel = monthYearFmt.format(new Date(cursor.y, cursor.m, 1));
  const monthLabelShort = monthYearShortFmt.format(new Date(cursor.y, cursor.m, 1));
  const lensLabel = lens === "all" ? "Total" : TYPE_BY_ID[lens].label;
  const sideId = `${useId()}-side`;
  const nav = (
    <NavCluster
      onPrev={() => shiftMonth(-1)}
      onToday={() => go(todayKey)}
      onNext={() => shiftMonth(1)}
    />
  );
  const actionBase =
    "inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-[background-color,opacity,transform] duration-500 active:scale-[0.98] @2xl/cash:h-9 @2xl/cash:gap-2 @2xl/cash:text-sm";

  return (
    <div className={cn("@container/cash w-full", className)} style={buttonVars}>
      <style>{MOTION_CSS}</style>

      <div
        role="region"
        aria-label={title}
        className={cn(
          "avara-cash-rise relative flex flex-col overflow-hidden @4xl/cash:flex-row",
          TRAY,
        )}
      >
        <div
          aria-hidden
          onClick={() => setSideOpen(false)}
          className={cn(
            "absolute inset-0 z-30 bg-black/30 backdrop-blur-sm transition-opacity duration-500 @4xl/cash:hidden",
            sideOpen ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        />

        {/* SIDEBAR: beside the grid when there is room, a drawer when there is not */}
        <aside
          id={sideId}
          aria-label="Month summary"
          className={cn(
            "absolute inset-y-0 left-0 z-40 flex w-80 max-w-[88%] flex-col gap-4 overflow-y-auto rounded-r-[1.75rem] bg-card p-4 shadow-[0_24px_48px_-12px_rgb(0_0_0/0.28)] transition-[translate,visibility] duration-500",
            SOFT,
            sideOpen ? "translate-x-0" : "invisible -translate-x-full",
            "@4xl/cash:visible @4xl/cash:static @4xl/cash:w-72 @4xl/cash:max-w-none @4xl/cash:shrink-0 @4xl/cash:translate-x-0 @4xl/cash:rounded-none @4xl/cash:shadow-none",
          )}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <h2
                key={monthLabel}
                aria-live="polite"
                className="avara-cash-rise text-lg font-semibold tracking-tight text-foreground"
              >
                {monthLabel}
              </h2>
              <button
                type="button"
                onClick={() => setSideOpen(false)}
                aria-label="Close summary"
                className={cn(
                  "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground transition-[background-color,transform] duration-500 active:scale-95 @4xl/cash:hidden",
                  WELL,
                  SOFT,
                  FOCUS,
                )}
              >
                <XIcon className="size-4" />
              </button>
            </div>
            <div className="avara-cash-rise hidden @4xl/cash:block" style={at(60)}>
              {nav}
            </div>
          </div>

          <ExpectedCard
            label={`${lensLabel} in ${monthName}`}
            value={lensValue(view.month, lens)}
            entryCount={view.entryCount}
            customerCount={view.customerCount}
            weeks={weeks}
            weekTotals={view.weekTotals}
            lens={lens}
            maxWeek={view.maxWeek}
            fmt={fmt}
          />
          <EntryList
            type={listType}
            onType={setListType}
            entries={listType === "due" ? upcomingDues : monthSales}
            fmt={fmt}
            onJump={(key) => {
              go(key, { open: true });
              setSideOpen(false);
            }}
          />
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center gap-x-3 gap-y-2 p-3 @2xl/cash:gap-y-3 @2xl/cash:p-5 @4xl/cash:justify-end">
            <div className="flex min-w-0 items-center gap-2.5 @4xl/cash:hidden">
              <button
                type="button"
                onClick={() => setSideOpen(true)}
                aria-label="Open month summary"
                aria-expanded={sideOpen}
                aria-controls={sideId}
                className={cn(
                  "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground transition-[background-color,transform] duration-500 active:scale-95 @2xl/cash:size-9",
                  WELL,
                  SOFT,
                  FOCUS,
                )}
              >
                <MenuIcon className="size-4" />
              </button>
              <h2
                key={monthLabel}
                className="avara-cash-rise truncate text-base font-semibold tracking-tight text-foreground @2xl/cash:text-2xl"
              >
                <span className="@2xl/cash:hidden">{monthLabelShort}</span>
                <span className="hidden @2xl/cash:inline">{monthLabel}</span>
              </h2>
            </div>

            <div className="ml-auto @4xl/cash:hidden">{nav}</div>
            {/* Its own row on a phone: the nav sits beside the month above, the switch and buttons go here. */}
            <div className="flex grow items-center justify-between gap-1.5 @2xl/cash:justify-end @2xl/cash:gap-2">
              <TypeSwitch withAll label="Show" value={lens} onChange={setLens} compact />
              <div className="flex items-center gap-1.5 @2xl/cash:gap-2">
                <button
                  type="button"
                  onClick={() => setModal({ mode: "add", date: selected })}
                  aria-label="Add entry"
                  className={cn(actionBase, BTN_FILL, "w-8 font-semibold hover:opacity-90 @md/cash:w-auto @md/cash:px-3 @2xl/cash:px-4", SOFT, FOCUS)}
                >
                  <PlusIcon className="size-3.5 @2xl/cash:size-4" />
                  <span className="hidden @md/cash:inline">Add entry</span>
                </button>
                <button
                  type="button"
                  onClick={exportCsv}
                  aria-label="Export CSV"
                  className={cn(actionBase, WELL_BUTTON, "w-8 @2xl/cash:w-auto @2xl/cash:px-4", SOFT, FOCUS)}
                >
                  <span className="hidden @2xl/cash:inline">Export</span>
                  <DownloadIcon className="size-3.5 @2xl/cash:size-4" />
                </button>
              </div>
            </div>
          </header>

          <section className="@container/cal flex min-w-0 flex-1 flex-col px-3 pb-3 @2xl/cal:px-6 @2xl/cal:pb-6">
            <MonthHeader weeks={weeks} view={view} lens={lens} fmt={fmt} />

            <div
              aria-hidden
              className="mt-3 mb-1.5 grid grid-cols-7 gap-1 text-[11px] text-muted-foreground @2xl/cal:grid-cols-[repeat(7,minmax(0,1fr))_4.75rem] @2xl/cal:gap-2"
            >
              {Array.from({ length: 7 }, (_, i) => (
                <span key={i} className="truncate px-1 @2xl/cal:px-1.5">
                  {weekdayFmt.format(new Date(2021, 0, 3 + weekStartsOn + i))}
                </span>
              ))}
            </div>

            <MonthGrid
              key={`${cursor.y}-${cursor.m}`}
              gridRef={gridRef}
              weeks={weeks}
              lens={lens}
              view={view}
              selected={selected}
              todayKey={todayKey}
              openDay={openDay}
              fmt={fmt}
              byDay={byDay}
              onPick={(key) => (openDay === key ? setOpenDay(null) : go(key, { open: true }))}
              onKeyDown={onGridKeyDown}
              onClose={(restoreFocus) => {
                setOpenDay(null);
                if (restoreFocus) focusAfterRender.current = selected;
              }}
              onAdd={(date) => setModal({ mode: "add", date })}
              onEdit={(entry) => setModal({ mode: "edit", entry })}
            />
          </section>
        </main>
      </div>

      {modal &&
        createPortal(
          <EntryModal
            key={modal.mode === "edit" ? modal.entry.id : `add-${modal.date}`}
            state={modal}
            directory={directory}
            weekStartsOn={weekStartsOn}
            fmt={fmt}
            onSave={saveEntry}
            onDelete={removeEntry}
            onClose={() => setModal(null)}
            style={buttonVars}
          />,
          document.body,
        )}
    </div>
  );
}

// ==========================================
// MONTH CARD: heading, legend and the day strip
// ==========================================
type MonthView = {
  dayTotals: Map<string, Totals>;
  month: Totals;
  maxDay: number;
  peak: string | null;
  weekTotals: Totals[];
  maxWeek: number;
};

function dominantType(totals: Totals, lens: Lens): CashEntryType {
  if (lens !== "all") return lens;
  return totals.sales >= totals.due ? "sales" : "due";
}

function MonthHeader({
  weeks,
  view,
  lens,
  fmt,
}: {
  weeks: Cell[][];
  view: MonthView;
  lens: Lens;
  fmt: Formatters;
}) {
  const days = weeks.flat().filter((c) => c.inMonth);
  return (
    <div className="avara-cash-rise" style={at(60)}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <p className="text-xs text-muted-foreground">Sales and dues, day by day</p>
        <ul className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
          {[
            { label: "Sales", dot: SALES_DOT },
            { label: "Due", dot: DUE_DOT },
            { label: "Peak day", dot: "bg-[var(--cash-btn)]" },
          ].map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-1.5 rounded-full", item.dot)} />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-4 text-xs text-muted-foreground @2xl/cal:mt-5">
        <p>
          <span className="font-semibold text-foreground tabular-nums">{fmt.compact(view.month.sales)}</span>{" "}
          sales logged
        </p>
        <p>
          <span className="font-semibold text-foreground tabular-nums">{fmt.compact(view.month.due)}</span>{" "}
          due to collect
        </p>
      </div>
      <div aria-hidden className="mt-2 flex items-center justify-between">
        {days.map((cell, i) => {
          const totals = view.dayTotals.get(cell.key) ?? emptyTotals();
          const value = lensValue(totals, lens);
          const type = dominantType(totals, lens);
          return (
            <span
              key={cell.key}
              style={at(120 + i * 12)}
              className={cn(
                "avara-cash-pop size-[7px] rounded-full",
                value === 0
                  ? "bg-foreground/15"
                  : cell.key === view.peak
                    ? "bg-[var(--cash-btn)]"
                    : type === "sales"
                      ? SALES_DOT
                      : DUE_DOT,
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// MONTH GRID
// ==========================================
function MonthGrid({
  gridRef,
  weeks,
  lens,
  view,
  selected,
  todayKey,
  openDay,
  fmt,
  byDay,
  onPick,
  onKeyDown,
  onClose,
  onAdd,
  onEdit,
}: {
  gridRef: React.RefObject<HTMLDivElement | null>;
  weeks: Cell[][];
  lens: Lens;
  view: MonthView;
  selected: string;
  todayKey: string;
  openDay: string | null;
  fmt: Formatters;
  byDay: Map<string, CashEntry[]>;
  onPick: (key: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onClose: (restoreFocus: boolean) => void;
  onAdd: (date: string) => void;
  onEdit: (entry: CashEntry) => void;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const [frame, setFrame] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const placed = useRef(false);

  // One frame slides to the selected day rather than each tile outlining itself.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const measure = () => {
      const tile = grid.querySelector<HTMLElement>(`[data-day="${selected}"]`);
      if (!tile) return setFrame(null);
      setFrame({ x: tile.offsetLeft, y: tile.offsetTop, w: tile.offsetWidth, h: tile.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [gridRef, selected, weeks, lens]);

  useEffect(() => {
    if (frame) placed.current = true;
  }, [frame]);

  const peakWeek = weeks.findIndex((w) => w.some((c) => c.key === view.peak));

  return (
    <div className="relative flex flex-1 flex-col">
      <div
        {...containerProps}
        ref={gridRef}
        role="group"
        aria-label="Days of the month"
        onKeyDown={onKeyDown}
        className="relative grid flex-1 grid-cols-7 auto-rows-[minmax(2.75rem,1fr)] gap-1 @2xl/cal:grid-cols-[repeat(7,minmax(0,1fr))_4.75rem] @2xl/cal:auto-rows-[minmax(5.75rem,1fr)] @2xl/cal:gap-2"
      >
        <span
          ref={pillRef}
          aria-hidden
          className={cn("pointer-events-none absolute top-0 left-0 z-1 opacity-0", TILE_RADIUS, PILL)}
        />
        {frame && (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-0 left-0 z-2 bg-black/[0.08] dark:bg-black/25",
              TILE_RADIUS,
              placed.current && `transition-[translate,width,height] duration-500 ${SOFT}`,
            )}
            style={{ translate: `${frame.x}px ${frame.y}px`, width: frame.w, height: frame.h }}
          />
        )}

        {weeks.map((week, row) => {
          const weekTotals = view.weekTotals[row] ?? emptyTotals();
          const weekValue = lensValue(weekTotals, lens);
          const isPeakWeek = row === peakWeek;
          return (
            <React.Fragment key={row}>
              {week.map((cell, col) => {
                if (!cell.inMonth) {
                  return (
                    <span key={cell.key} aria-hidden className="p-1 text-[11px] text-muted-foreground/40 tabular-nums @2xl/cal:p-2">
                      {cell.day}
                    </span>
                  );
                }
                const totals = view.dayTotals.get(cell.key) ?? emptyTotals();
                const value = lensValue(totals, lens);
                const list = byDay.get(cell.key) ?? [];
                const faces = uniqueFaces(lens === "all" ? list : list.filter((e) => e.type === lens));
                const salesValue = lens === "due" ? 0 : totals.sales;
                const dueValue = lens === "sales" ? 0 : totals.due;
                const isPeak = view.peak === cell.key;
                const isToday = cell.key === todayKey;
                const isSelected = cell.key === selected;
                const tinted = value > 0 && !isPeak;
                const label = `${fmt.long.format(cell.date)}, ${
                  value === 0 ? "nothing logged" : `${fmt.full(value)} ${lens === "all" ? "logged" : lens}`
                }`;
                return (
                  <button
                    key={cell.key}
                    type="button"
                    data-pill
                    data-day={cell.key}
                    tabIndex={isSelected ? 0 : -1}
                    aria-pressed={isSelected}
                    aria-haspopup="dialog"
                    aria-expanded={openDay === cell.key}
                    aria-label={label}
                    onClick={() => onPick(cell.key)}
                    style={{
                      ...at(90 + (row + col) * 28),
                      ...(tinted && { background: tintOf(salesValue, dueValue) }),
                    }}
                    className={cn(
                      "avara-cash-rise @container relative flex h-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden p-1 text-left transition-transform duration-500 active:scale-[0.97] @2xl/cal:p-3",
                      SOFT,
                      TILE_RADIUS,
                      FOCUS,
                      isPeak ? PEAK : "text-foreground",
                      value === 0 && WELL,
                      tinted && TILE_TINT,
                    )}
                  >
                    <span className="relative flex items-start justify-between gap-1">
                      <span
                        className={cn(
                          "grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full px-1 text-[11px] font-medium tabular-nums",
                          isToday
                            ? isPeak
                              ? "bg-[var(--cash-btn-fg)] text-[var(--cash-btn)]"
                              : "bg-foreground text-background"
                            : isPeak
                              ? "text-[var(--cash-btn-fg)] opacity-80"
                              : "text-muted-foreground",
                        )}
                      >
                        {cell.day}
                      </span>
                      {faces.length > 0 && (
                        <span className="hidden @[3.5rem]:block">
                          <FaceStack faces={faces} />
                        </span>
                      )}
                    </span>
                    {value > 0 && (
                      <span className="relative hidden flex-col gap-0.5 text-[10px] font-semibold tracking-tight tabular-nums @[3rem]:flex @[3.5rem]:text-xs @[5rem]:text-[0.8125rem]">
                        {TYPES.map((t) => {
                          const amount = t.id === "sales" ? salesValue : dueValue;
                          if (amount <= 0) return null;
                          return (
                            <span key={t.id} className="flex items-center gap-1.5">
                              <span
                                aria-hidden
                                className={cn(
                                  "shrink-0 rounded-full",
                                  isPeak ? "size-2 ring-1 ring-[var(--cash-btn-fg)]" : "size-1.5",
                                  t.dot,
                                )}
                              />
                              <span className="truncate">{fmt.compact(amount)}</span>
                            </span>
                          );
                        })}
                      </span>
                    )}
                  </button>
                );
              })}

              <div
                aria-hidden
                className="avara-cash-rise hidden min-w-0 flex-col justify-center gap-1 px-1 @2xl/cal:flex"
                style={at(90 + row * 28)}
              >
                <span className="text-[11px] text-muted-foreground">Week {isoWeek(week[3]?.date ?? new Date())}</span>
                <span
                  className={cn(
                    "truncate text-sm font-semibold tabular-nums",
                    isPeakWeek && weekValue > 0 ? "text-[var(--cash-btn)]" : "text-foreground",
                  )}
                >
                  {weekValue > 0 ? fmt.compact(weekValue) : "—"}
                </span>
                <span className="block h-[3px] w-full overflow-hidden rounded-full bg-foreground/10">
                  <span
                    className={cn(
                      "block h-full rounded-full transition-[width] duration-700",
                      SOFT,
                      isPeakWeek ? "bg-[var(--cash-btn)]" : "bg-foreground",
                    )}
                    style={{ width: `${view.maxWeek > 0 ? (weekValue / view.maxWeek) * 100 : 0}%` }}
                  />
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {openDay && frame && (
        <DayPopover
          key={openDay}
          dateKey={openDay}
          anchor={frame}
          entries={byDay.get(openDay) ?? []}
          totals={view.dayTotals.get(openDay) ?? emptyTotals()}
          isPeak={view.peak === openDay}
          fmt={fmt}
          onClose={onClose}
          onAdd={() => onAdd(openDay)}
          onEdit={onEdit}
        />
      )}
    </div>
  );
}

// ==========================================
// DAY POPOVER: the day's total and who is behind it
// ==========================================
const VISIBLE_ROWS = 3;

function DayPopover({
  dateKey,
  anchor,
  entries,
  totals,
  isPeak,
  fmt,
  onClose,
  onAdd,
  onEdit,
}: {
  dateKey: string;
  anchor: { x: number; y: number; w: number; h: number };
  entries: CashEntry[];
  totals: Totals;
  isPeak: boolean;
  fmt: Formatters;
  onClose: (restoreFocus: boolean) => void;
  onAdd: () => void;
  onEdit: (entry: CashEntry) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [expanded, setExpanded] = useState(false);

  const sorted = useMemo(() => [...entries].sort((a, b) => b.amount - a.amount), [entries]);
  const rows = expanded ? sorted : sorted.slice(0, VISIBLE_ROWS);
  const rest = expanded ? [] : sorted.slice(VISIBLE_ROWS);

  // Open on the first side of the tile that has room (right, left, below, above), judged against what
  // is actually visible: the calendar's clipped frame and the viewport. Re-checked on scroll and resize.
  useLayoutEffect(() => {
    const pop = ref.current;
    const host = pop?.offsetParent as HTMLElement | null;
    if (!pop || !host) return;
    const place = () => {
      const gap = 10;
      const edge = 8;
      const w = pop.offsetWidth;
      const h = pop.offsetHeight;
      const hostBox = host.getBoundingClientRect();
      const clip = (pop.closest("[role=region]") ?? host).getBoundingClientRect();
      // The visible area, in the host's own coordinates.
      const minX = Math.max(clip.left, 0) + edge - hostBox.left;
      const maxX = Math.min(clip.right, window.innerWidth) - edge - hostBox.left;
      const minY = Math.max(clip.top, 0) + edge - hostBox.top;
      const maxY = Math.min(clip.bottom, window.innerHeight) - edge - hostBox.top;
      const fitX = (x: number) => Math.max(minX, Math.min(x, maxX - w));
      const fitY = (y: number) => Math.max(minY, Math.min(y, maxY - h));
      const right = anchor.x + anchor.w;
      const bottom = anchor.y + anchor.h;
      const options = [
        { room: maxX - (right + gap) - w, left: right + gap, top: fitY(anchor.y - 8) },
        { room: anchor.x - gap - w - minX, left: anchor.x - gap - w, top: fitY(anchor.y - 8) },
        { room: maxY - (bottom + gap) - h, left: fitX(anchor.x + anchor.w / 2 - w / 2), top: bottom + gap },
        { room: anchor.y - gap - h - minY, left: fitX(anchor.x + anchor.w / 2 - w / 2), top: anchor.y - gap - h },
      ];
      const sides = h <= maxY - minY ? options : options.slice(2);
      const best =
        sides.find((o) => o.room >= 0) ?? sides.reduce((a, b) => (b.room > a.room ? b : a));
      setPos({ left: fitX(best.left), top: fitY(best.top) });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, { passive: true, capture: true });
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, { capture: true });
    };
  }, [anchor.x, anchor.y, anchor.w, anchor.h, expanded, entries.length]);

  // Escape and an outside press both close it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose(true);
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element;
      if (ref.current?.contains(target) || target.closest("[data-day], [aria-modal=true]")) return;
      onClose(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [onClose]);

  const date = parseKey(dateKey);
  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Entries for ${fmt.long.format(date)}`}
      style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? "visible" : "hidden" }}
      className={cn(
        "avara-cash-pop absolute z-30 w-[min(16.5rem,calc(100%-0.5rem))] rounded-2xl p-3.5 @md/cal:w-[min(18rem,calc(100%-0.5rem))] @md/cal:rounded-[1.75rem] @md/cal:p-4 @2xl/cal:w-[min(20rem,calc(100%-0.5rem))] @2xl/cal:p-5",
        RAISED,
      )}
    >
      <div className="flex items-center justify-between gap-3 text-[11px] @2xl/cal:text-[13px]">
        <span className="text-muted-foreground">{fmt.dayShort.format(date)}</span>
        <span className="flex items-center gap-3">
          {isPeak && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--cash-btn)]">
              <span aria-hidden className="size-1.5 rounded-full bg-[var(--cash-btn)]" />
              Peak day
            </span>
          )}
          <button
            type="button"
            aria-label="Add entry"
            onClick={onAdd}
            className={cn(
              "-mr-1 grid size-7 cursor-pointer place-items-center rounded-full text-muted-foreground transition-[background-color,color] duration-500 hover:bg-foreground/[0.06] hover:text-foreground",
              SOFT,
              FOCUS,
            )}
          >
            <PlusIcon className="size-4" />
          </button>
        </span>
      </div>

      <p
        className="avara-cash-rise mt-1.5 truncate text-base leading-none font-semibold tracking-[-0.02em] text-foreground tabular-nums @md/cal:text-xl @2xl/cal:mt-2 @2xl/cal:text-[2rem] @2xl/cal:tracking-[-0.03em]"
        style={at(40)}
      >
        {fmt.full(totals.total)}
      </p>
      <p className="avara-cash-rise mt-1.5 text-[11px] text-muted-foreground @2xl/cal:text-xs" style={at(70)}>
        {entries.length === 0
          ? "Nothing logged for this day yet"
          : `${entries.length} ${entries.length === 1 ? "entry" : "entries"} · ${fmt.compact(totals.sales)} sales · ${fmt.compact(totals.due)} due`}
      </p>

      {entries.length > 0 ? (
        <ul
          className={cn(
            "mt-3 space-y-1 @2xl/cal:mt-4",
            // Four rows in view; the rest scroll. The padding gives the rows' negative margins room.
            expanded && "-mx-2 max-h-[10.5rem] overflow-y-auto @2xl/cal:max-h-[12.75rem] overflow-x-hidden overscroll-contain px-2 [scrollbar-width:thin]",
          )}
        >
          {rows.map((entry, i) => (
            <li key={entry.id} className="avara-cash-rise" style={at(100 + i * 45)}>
              <button
                type="button"
                onClick={() => onEdit(entry)}
                aria-label={`Edit ${entry.party}, ${fmt.full(entry.amount)}`}
                className={cn(
                  "-mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors duration-500 hover:bg-foreground/[0.05] @2xl/cal:gap-3 @2xl/cal:rounded-2xl",
                  SOFT,
                  FOCUS,
                )}
              >
                <Avatar name={entry.party} src={entry.avatar} size={32} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-foreground @2xl/cal:text-sm">{entry.party}</span>
                  <span className="block truncate text-[11px] text-muted-foreground @2xl/cal:text-xs">
                    <span
                      className={
                        entry.type === "due"
                          ? "text-[#C4493F] dark:text-[#F0948B]"
                          : "text-[#2F8460] dark:text-[#7CCBA5]"
                      }
                    >{TYPE_BY_ID[entry.type].label}</span>
                    {entry.note ? ` · ${entry.note}` : ""}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-semibold text-foreground tabular-nums @2xl/cal:text-sm">
                  {fmt.full(entry.amount)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <button
          type="button"
          onClick={onAdd}
          className={cn(
            "mt-3 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-xs font-medium @2xl/cal:mt-4 @2xl/cal:h-10 @2xl/cal:text-sm transition-[transform,opacity] duration-500 hover:opacity-90 active:scale-[0.98]",
            BTN_FILL,
            SOFT,
            FOCUS,
          )}
        >
          <PlusIcon className="size-4" />
          Add entry
        </button>
      )}

      {sorted.length > VISIBLE_ROWS && (
        <>
          <div aria-hidden className="mt-3 h-px bg-foreground/[0.07]" />
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className={cn(
              "-mx-2 mt-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 @2xl/cal:gap-3 @2xl/cal:rounded-2xl text-left transition-colors duration-500 hover:bg-foreground/[0.05]",
              SOFT,
              FOCUS,
            )}
          >
            {expanded ? (
              <span className="flex-1 text-xs text-muted-foreground">Show less</span>
            ) : (
              <>
                <FaceStack faces={uniqueFaces(rest)} max={2} size={24} />
                <span className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground @2xl/cal:text-xs">
                  {rest.length} more {rest.length === 1 ? "entry" : "entries"}
                </span>
                <span className="shrink-0 text-xs font-semibold text-foreground tabular-nums @2xl/cal:text-sm">
                  {fmt.full(rest.reduce((sum, e) => sum + e.amount, 0))}
                </span>
              </>
            )}
          </button>
        </>
      )}
    </div>
  );
}

// ==========================================
// ASIDE: the month at a glance, and dues to chase
// ==========================================
function ExpectedCard({
  label,
  value,
  entryCount,
  customerCount,
  weeks,
  weekTotals,
  lens,
  maxWeek,
  fmt,
}: {
  label: string;
  value: number;
  entryCount: number;
  customerCount: number;
  weeks: Cell[][];
  weekTotals: Totals[];
  lens: Lens;
  maxWeek: number;
  fmt: Formatters;
}) {
  const text = fmt.matrix(value);
  return (
    <section
      aria-label={label}
      className="avara-cash-rise relative flex min-h-[12rem] flex-col overflow-hidden rounded-[1.5rem] p-4 text-[var(--cash-btn-fg)] @4xl/cash:min-h-[17rem] @4xl/cash:rounded-[1.6rem] @4xl/cash:p-[1.125rem] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]"
      style={{
        ...at(120),
        backgroundColor: "var(--cash-btn)",
        backgroundImage:
          "linear-gradient(160deg, color-mix(in oklab, var(--cash-btn) 76%, var(--cash-btn-fg)) 0%, var(--cash-btn) 72%)",
      }}
    >
      <p className="text-xs opacity-85">{label}</p>
      <div className="mt-2 max-w-36 @4xl/cash:mt-3 @4xl/cash:max-w-[11.25rem]">
        <DotMatrix key={text} text={text} label={fmt.full(value)} />
      </div>
      <p className="mt-2 text-xs leading-snug opacity-85 @4xl/cash:mt-2.5">
        {entryCount === 0
          ? "Nothing logged this month"
          : `From ${entryCount} ${entryCount === 1 ? "entry" : "entries"} across ${customerCount} ${customerCount === 1 ? "customer" : "customers"}`}
      </p>

      <div className="mt-auto flex items-end justify-between gap-1.5 pt-3 @4xl/cash:pt-5">
        {weeks.map((week, i) => {
          const totals = weekTotals[i] ?? emptyTotals();
          const v = lensValue(totals, lens);
          const top = maxWeek > 0 && v === maxWeek;
          const inMonth = week.filter((c) => c.inMonth);
          const range = `${fmt.short.format(inMonth[0].date)} – ${fmt.short.format(inMonth[inMonth.length - 1].date)}`;
          const weekNo = isoWeek(week[3]?.date ?? new Date());
          const rows = TYPES.filter((t) => lens === "all" || t.id === lens);
          return (
            <div
              key={i}
              tabIndex={0}
              role="img"
              aria-label={`Week ${weekNo}, ${range}: ${v === 0 ? "nothing logged" : fmt.full(v)}`}
              className={cn("group relative flex min-w-0 flex-1 cursor-default flex-col items-center gap-1.5 rounded-lg", FOCUS)}
            >
              <span
                role="tooltip"
                className={cn(
                  "pointer-events-none absolute bottom-full z-20 mb-2 w-max min-w-32 rounded-xl bg-card p-2.5 text-left text-foreground opacity-0 shadow-[0_12px_28px_-10px_rgb(0_0_0/0.35)] ring-1 ring-[#F0F0EE] transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 dark:ring-border/60",
                  "translate-y-1",
                  SOFT,
                  i === 0 ? "left-0" : i === weeks.length - 1 ? "right-0" : "left-1/2 -translate-x-1/2",
                )}
              >
                <span className="block text-[11px] text-muted-foreground">
                  Week {weekNo} · {range}
                </span>
                <span className="mt-0.5 block text-sm font-semibold tabular-nums">
                  {v === 0 ? "Nothing logged" : fmt.full(v)}
                </span>
                {v > 0 &&
                  rows.map((t) => (
                    <span key={t.id} className="mt-1 flex items-center justify-between gap-4 text-[11px]">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <span aria-hidden className={cn("size-1.5 rounded-full", t.dot)} />
                        {t.label}
                      </span>
                      <span className="font-medium tabular-nums">{fmt.full(totals[t.id])}</span>
                    </span>
                  ))}
              </span>
              <span className="flex h-9 w-full items-end justify-center @4xl/cash:h-[5.4rem]">
                <span
                  aria-hidden
                  style={{ height: `${Math.round(30 + (maxWeek > 0 ? (v / maxWeek) * 70 : 0))}%`, ...at(260 + i * 60) }}
                  className={cn(
                    "avara-cash-rise w-full max-w-6 rounded-full backdrop-blur-sm transition-colors duration-300 @4xl/cash:max-w-8",
                    top ? "bg-current" : "bg-current/25 group-hover:bg-current/55 group-focus-visible:bg-current/55",
                  )}
                />
              </span>
              <span className="text-[10px] opacity-75 tabular-nums">W{weekNo}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const LIST_ROWS = 4;

/** Sales or dues as a switch, then the customers behind them: the top few, the rest behind "View +n more". */
function EntryList({
  type,
  onType,
  entries,
  fmt,
  onJump,
}: {
  type: CashEntryType;
  onType: (type: CashEntryType) => void;
  entries: CashEntry[];
  fmt: Formatters;
  onJump: (key: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isDue = type === "due";
  const total = entries.reduce((sum, e) => sum + e.amount, 0);
  const more = entries.length - LIST_ROWS;
  const rows = expanded ? entries : entries.slice(0, LIST_ROWS);
  return (
    <section
      aria-label="Sales and dues by customer"
      className="avara-cash-rise rounded-[1.5rem] p-3 ring-1 ring-[#F0F0EE] dark:ring-border/60"
      style={at(180)}
    >
      <TypeSwitch
        label="List"
        value={type}
        onChange={(next) => {
          setExpanded(false);
          onType(next as CashEntryType);
        }}
        fill
      />
      <p className="mt-3 truncate text-base leading-snug font-semibold tracking-tight text-foreground">
        {entries.length === 0
          ? isDue
            ? "Nothing left to collect"
            : "No sales this month"
          : isDue
            ? `${fmt.compact(total)} still to come`
            : `${fmt.compact(total)} collected`}
      </p>
      {entries.length > 0 && (
        <div
          className={cn(
            "-mx-2 mt-3",
            // Same height open or closed (3 rows on a narrow container, 4 on a wide one): opening only adds a scrollbar.
            expanded &&
              "max-h-[8.625rem] overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:thin] @4xl/cash:max-h-[11.5rem]",
          )}
        >
          <PillGroup>
            {rows.map((entry, i) => (
              <button
                key={entry.id}
                type="button"
                data-pill
                onClick={() => onJump(entry.date)}
                className={cn(
                  "relative z-10 flex h-[2.875rem] w-full cursor-pointer items-center gap-2.5 rounded-2xl px-2 text-left transition-transform duration-500 active:scale-[0.98]",
                  !expanded && i === LIST_ROWS - 1 && "hidden @4xl/cash:flex",
                  SOFT,
                  FOCUS,
                )}
              >
                <Avatar name={entry.party} src={entry.avatar} size={30} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-foreground">{entry.party}</span>
                  <span className="block text-[11px] text-muted-foreground">
                    {fmt.short.format(parseKey(entry.date))}
                  </span>
                </span>
                <span className="shrink-0 text-[13px] font-semibold text-foreground tabular-nums">
                  {fmt.full(entry.amount)}
                </span>
              </button>
            ))}
          </PillGroup>
        </div>
      )}
      {entries.length > LIST_ROWS - 1 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className={cn(
            more === 0 && !expanded && "@4xl/cash:hidden",
            "mt-2 inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-full text-[13px] font-medium text-muted-foreground transition-[background-color,color] duration-500 hover:bg-foreground/[0.05] hover:text-foreground",
            SOFT,
            FOCUS,
          )}
        >
          {expanded ? (
            "Show less"
          ) : (
            <>
              View +<span className="@4xl/cash:hidden">{more + 1}</span>
              <span className="hidden @4xl/cash:inline">{more}</span>
              {" more"}
            </>
          )}
        </button>
      )}
    </section>
  );
}

// ==========================================
// ENTRY MODAL: everything is picked, typing is optional
// ==========================================
const FIELD = cn(
  "h-9 w-full rounded-full px-3.5 text-xs text-foreground sm:h-11 sm:px-4 sm:text-sm outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring",
  WELL,
);

/** Highlights the part of a name the visitor has typed. */
function Match({ text, query }: { text: string; query: string }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (index < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <span className="font-semibold text-primary">{text.slice(index, index + query.length)}</span>
      {text.slice(index + query.length)}
    </>
  );
}

/** A text field that suggests rows once the visitor has started typing. */
function SuggestInput<T>({
  id,
  value,
  items,
  itemKey,
  renderItem,
  onType,
  onChoose,
  placeholder,
  leading,
  invalid,
  describedBy,
  autoFocus,
}: {
  id: string;
  value: string;
  items: T[];
  itemKey: (item: T) => string;
  renderItem: (item: T) => React.ReactNode;
  onType: (value: string) => void;
  onChoose: (item: T) => void;
  placeholder: string;
  /** Sits inside the field's left edge, such as the customer's avatar. */
  leading?: React.ReactNode;
  invalid?: boolean;
  describedBy?: string;
  autoFocus?: boolean;
}) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const query = value.trim();
  const shown = open && query.length > 0 && items.length > 0;

  useEffect(() => setActive(0), [query]);

  const choose = (index: number) => {
    const item = items[index];
    if (item !== undefined) onChoose(item);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!query || items.length === 0) return;
      e.preventDefault();
      setOpen(true);
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length);
    } else if (e.key === "Enter" && shown) {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" && shown) {
      e.stopPropagation();
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      {leading}
      <input
        id={id}
        role="combobox"
        aria-label={placeholder}
        aria-expanded={shown}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={shown ? `${listId}-${active}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        autoComplete="off"
        autoFocus={autoFocus}
        value={value}
        placeholder={placeholder}
        onBlur={() => setOpen(false)}
        onChange={(e) => {
          onType(e.target.value);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        className={cn(FIELD, leading ? "pl-12" : undefined)}
      />
      {shown && (
        <ul
          id={listId}
          role="listbox"
          // Keep focus in the input while a row is pressed.
          onMouseDown={(e) => e.preventDefault()}
          className={cn(
            "avara-cash-pop absolute top-[calc(100%+0.5rem)] right-0 left-0 z-20 max-h-72 space-y-0.5 overflow-y-auto bg-card/95 p-1.5 backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            RAISED,
            "rounded-[1.5rem]",
          )}
        >
          {items.map((item, i) => (
            <li
              key={itemKey(item)}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={active === i}
              onMouseMove={() => setActive(i)}
              onClick={() => choose(i)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-[1.1rem] px-2.5 py-2 transition-colors duration-300",
                SOFT,
                active === i && "bg-foreground/[0.05]",
              )}
            >
              {renderItem(item)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** The customer's face inside the field. A click opens drawn faces and an upload. */
function AvatarMenu({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (src: string) => {
    onChange(src);
    setOpen(false);
  };

  const face = (src: string, label: string) => (
    <button
      key={label}
      type="button"
      role="radio"
      aria-checked={value === src}
      aria-label={label}
      onClick={() => pick(src)}
      className={cn(
        "grid size-12 cursor-pointer place-items-center rounded-full transition-[transform,box-shadow] duration-500 active:scale-95",
        SOFT,
        FOCUS,
        value === src ? "ring-2 ring-primary/50 ring-offset-2 ring-offset-card" : "hover:scale-105",
      )}
    >
      <Avatar name={name} src={src} size={48} />
    </button>
  );

  return (
    <div
      ref={rootRef}
      className="absolute top-1/2 left-1.5 z-10 -translate-y-1/2"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-label="Choose an avatar"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "block cursor-pointer rounded-full transition-transform duration-500 hover:scale-105 active:scale-95",
          SOFT,
          FOCUS,
        )}
      >
        <Avatar name={name || "?"} src={value} size={32} />
      </button>
      {open && (
        <div
          role="group"
          aria-label="Avatars"
          className={cn("avara-cash-pop absolute top-[calc(100%+0.75rem)] left-0 w-52 p-3", RAISED, "rounded-3xl")}
        >
          <div role="radiogroup" aria-label="Avatar" className="flex justify-center gap-4">
            {face(MALE_AVATAR, "Male avatar")}
            {face(FEMALE_AVATAR, "Female avatar")}
          </div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className={cn(
              "mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70",
              WELL,
              SOFT,
              FOCUS,
            )}
          >
            <UploadIcon className="size-4" />
            Add image
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              try {
                setFailed(false);
                pick(await readAvatar(file));
              } catch {
                setFailed(true);
              }
            }}
          />
          {failed && (
            <p role="alert" className="mt-2 px-1 text-xs text-destructive">
              That file could not be read as an image.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function CustomerField({
  id,
  value,
  avatar,
  directory,
  fmt,
  invalid,
  describedBy,
  onType,
  onPick,
  onAvatar,
}: {
  id: string;
  value: string;
  avatar: string;
  directory: CashDirectoryUser[];
  fmt: Formatters;
  invalid: boolean;
  describedBy?: string;
  onType: (value: string) => void;
  onPick: (user: CashDirectoryUser) => void;
  onAvatar: (value: string) => void;
}) {
  const query = value.trim();
  const matches = useMemo(
    () =>
      query
        ? directory.filter((u) => u.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
        : [],
    [directory, query],
  );

  return (
    <SuggestInput
      id={id}
      value={value}
      items={matches}
      itemKey={(user) => user.name}
      placeholder="Customer name"
      invalid={invalid}
      describedBy={describedBy}
      autoFocus
      onType={onType}
      onChoose={onPick}
      leading={<AvatarMenu name={query} value={avatar} onChange={onAvatar} />}
      renderItem={(user) => (
        <>
          <Avatar name={user.name} src={user.avatar} size={36} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-medium text-foreground sm:text-sm">
              <Match text={user.name} query={query} />
            </span>
            <span className="block text-[11px] text-muted-foreground">
              {user.count === 0 ? "No entries yet" : `${user.count} ${user.count === 1 ? "entry" : "entries"}`}
            </span>
          </span>
          {user.count > 0 && (
            <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-foreground tabular-nums", PILL)}>
              {fmt.compact(user.total)}
            </span>
          )}
        </>
      )}
    />
  );
}

/** Typing a note suggests matching phrases, the way the customer field does. */
function NoteField({
  id,
  value,
  suggestions,
  onType,
}: {
  id: string;
  value: string;
  suggestions: string[];
  onType: (value: string) => void;
}) {
  const query = value.trim().toLowerCase();
  const matches = useMemo(
    () => suggestions.filter((s) => s.toLowerCase().includes(query) && s.toLowerCase() !== query).slice(0, 5),
    [suggestions, query],
  );

  return (
    <SuggestInput
      id={id}
      value={value}
      items={matches}
      itemKey={(s) => s}
      placeholder="Note"
      autoFocus
      onType={onType}
      onChoose={onType}
      renderItem={(s) => (
        <span className="min-w-0 flex-1 truncate px-1 text-xs text-foreground sm:text-sm">
          <Match text={s} query={value.trim()} />
        </span>
      )}
    />
  );
}

function EntryModal({
  state,
  directory,
  weekStartsOn,
  fmt,
  onSave,
  onDelete,
  onClose,
  style,
}: {
  state: ModalState;
  directory: CashDirectoryUser[];
  weekStartsOn: 0 | 1;
  fmt: Formatters;
  onSave: (entry: Omit<CashEntry, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
  style?: React.CSSProperties;
}) {
  const uid = useId();
  const editing = state.mode === "edit" ? state.entry : null;
  const initialDate = state.mode === "edit" ? state.entry.date : state.date;

  const [date, setDate] = useState(initialDate);
  const [type, setType] = useState<CashEntryType>(
    editing?.type ?? (state.mode === "add" ? state.type : undefined) ?? "sales",
  );
  const [party, setParty] = useState(editing?.party ?? "");
  const [avatar, setAvatar] = useState(editing?.avatar ?? DEFAULT_AVATAR);
  const [amount, setAmount] = useState(editing ? String(editing.amount) : "");
  const [note, setNote] = useState(editing?.note ?? "");
  // The note field stays out of the way until it is asked for.
  const [noteOpen, setNoteOpen] = useState(Boolean(editing?.note));
  const [error, setError] = useState<{ field: "party" | "amount"; message: string } | null>(null);

  const dialogRef = useRef<HTMLFormElement>(null);

  // Give focus back on close and stop the page scrolling behind the modal.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = scroll;
      opener?.focus?.();
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return onClose();
    if (e.key !== "Tab") return;
    const nodes = Array.from(
      dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([hidden]):not([disabled])') ?? [],
    ).filter((n) => n.offsetParent !== null);
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const dateValue = useMemo(() => parseKey(date), [date]);

  const amountValue = Number.parseFloat(amount);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!party.trim()) return setError({ field: "party", message: "Enter a customer name." });
    if (!Number.isFinite(amountValue) || amountValue <= 0)
      return setError({ field: "amount", message: "Enter an amount above zero." });
    onSave({
      id: editing?.id,
      date,
      type,
      party: party.trim(),
      amount: amountValue,
      note: note.trim() || undefined,
      avatar,
    });
  };

  const pickUser = (user: CashDirectoryUser) => {
    setParty(user.name);
    setAvatar(user.avatar ?? DEFAULT_AVATAR);
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex overflow-y-auto p-3 [scrollbar-width:none] sm:p-4 [&::-webkit-scrollbar]:hidden"
      style={style}
      onKeyDown={onKeyDown}
    >
      <div aria-hidden onClick={onClose} className="avara-cash-fade fixed inset-0 bg-black/30 backdrop-blur-sm" />
      <form
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        noValidate
        onSubmit={submit}
        className={cn(
          // The card never clips: the date, avatar and suggestion popovers float past it, and a short window scrolls the overlay instead.
          "avara-cash-pop relative m-auto w-full max-w-[26rem] rounded-3xl p-4 sm:rounded-[1.75rem] sm:p-6",
          RAISED,
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={`${uid}-title`} className="text-[15px] font-semibold tracking-tight text-foreground sm:text-xl">
              {editing ? "Edit entry" : "New entry"}
            </h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">{fmt.long.format(parseKey(date))}</p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className={cn(
              "-mt-1 -mr-1 grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors duration-500 hover:bg-foreground/[0.06] hover:text-foreground",
              SOFT,
              FOCUS,
            )}
          >
            <XIcon className="size-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
          <TypeSwitch label="Entry type" value={type} onChange={(v) => v !== "all" && setType(v)} fill />

          <DatePickerBlock
            variant="well"
            placeholder="Date"
            inputSize="sm"
            className="sm:[&>button]:min-h-11 sm:[&>button]:px-4 sm:[&>button_span]:text-sm"
            value={dateValue}
            weekStartsOn={weekStartsOn}
            onChange={(d) => setDate(keyOf(d))}
          />

          <CustomerField
            id={`${uid}-party`}
            value={party}
            avatar={avatar}
            directory={directory}
            fmt={fmt}
            invalid={error?.field === "party"}
            describedBy={error ? `${uid}-error` : undefined}
            onType={(v) => {
              setParty(v);
              setError(null);
            }}
            onPick={pickUser}
            onAvatar={setAvatar}
          />

          <div className="relative">
            <span
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-xs text-muted-foreground sm:left-4 sm:text-sm"
            >
              {fmt.symbol}
            </span>
            <input
              id={`${uid}-amount`}
              inputMode="decimal"
              aria-label="Amount"
              value={amount}
              aria-invalid={error?.field === "amount"}
              aria-describedby={error ? `${uid}-error` : undefined}
              placeholder="Amount"
              onChange={(e) => {
                setAmount(cleanAmount(e.target.value));
                setError(null);
              }}
              className={cn(FIELD, "pl-8 tabular-nums sm:pl-9")}
            />
          </div>

          {noteOpen ? (
            <NoteField
              id={`${uid}-note`}
              value={note}
              suggestions={NOTE_PRESETS[type]}
              onType={setNote}
            />
          ) : (
            <button
              type="button"
              onClick={() => setNoteOpen(true)}
              className={cn(
                "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium text-muted-foreground sm:h-9 sm:px-3.5 sm:text-sm transition-colors duration-500 hover:bg-foreground/[0.06] hover:text-foreground",
                SOFT,
                FOCUS,
              )}
            >
              <PlusIcon className="size-3.5" />
              Add a note
            </button>
          )}
        </div>

        {error && (
          <p id={`${uid}-error`} role="alert" className="mt-4 px-1 text-xs text-destructive">
            {error.message}
          </p>
        )}

        <div className="mt-4 flex items-center gap-1.5 sm:mt-6 sm:gap-2">
          {editing && (
            <button
              type="button"
              aria-label="Delete entry"
              onClick={() => onDelete(editing.id)}
              className={cn(
                "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-destructive sm:size-11 transition-colors duration-500 hover:bg-destructive/10",
                SOFT,
                FOCUS,
              )}
            >
              <Trash2Icon className="size-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={cn(
              "ml-auto inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-xs font-medium text-foreground sm:h-11 sm:px-5 sm:text-sm transition-colors duration-500 hover:bg-foreground/[0.06]",
              SOFT,
              FOCUS,
            )}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={cn(
              "inline-flex h-9 cursor-pointer items-center rounded-full px-5 text-xs font-medium transition-[transform,opacity] sm:h-11 sm:px-6 sm:text-sm duration-500 hover:opacity-90 active:scale-[0.98]",
              BTN_FILL,
              SOFT,
              FOCUS,
            )}
          >
            {editing ? "Save changes" : "Add entry"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CashCalendar;
