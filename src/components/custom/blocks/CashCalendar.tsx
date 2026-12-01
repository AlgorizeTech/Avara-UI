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
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  EyeIcon,
  PlusIcon,
  Trash2Icon,
  UploadIcon,
  UserPlusIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/custom/blocks/ToggleGroupBlock";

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
  /** A photo URL or data URL. Without one, the customer shows as coloured initials. */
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
const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60";
const RAISED =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28),0_1px_2px_rgb(0_0_0/0.04)] dark:ring-border/60";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const PILL = "bg-foreground/[0.06]";
const TILE_RADIUS = "rounded-xl @2xl/cal:rounded-[1.15rem]";
const PEAK = "bg-orange-600 text-white";

const TYPES: { id: CashEntryType; label: string; hint: string; dot: string }[] = [
  { id: "sales", label: "Sales", hint: "Billed and collected", dot: "bg-foreground" },
  { id: "due", label: "Due", hint: "Still to be collected", dot: "bg-primary" },
];

const TYPE_BY_ID = Object.fromEntries(TYPES.map((t) => [t.id, t])) as Record<
  CashEntryType,
  (typeof TYPES)[number]
>;

/** Faces a new customer can take besides initials or an upload. */
const PRESET_AVATARS = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg",
];

const AMOUNT_PRESETS = [500, 1000, 2500, 5000, 10000, 25000];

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
            fill="#fff"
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
  label,
  onPrev,
  onNext,
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
}) {
  const base = cn(
    "relative z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-foreground transition-transform duration-500 active:scale-95",
    SOFT,
    FOCUS,
  );
  return (
    <PillGroup
      rounded="rounded-full"
      className="inline-flex h-11 items-center gap-1 rounded-full bg-card p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
    >
      <button type="button" data-pill aria-label="Previous month" onClick={onPrev} className={base}>
        <ChevronLeftIcon className="size-4" />
      </button>
      <span aria-live="polite" className="relative z-10 min-w-32 px-1 text-center text-sm font-medium tabular-nums">
        {label}
      </span>
      <button type="button" data-pill aria-label="Next month" onClick={onNext} className={base}>
        <ChevronRightIcon className="size-4" />
      </button>
    </PillGroup>
  );
}

/** Sales or Due as a sliding-pill choice. `withAll` adds "All". */
function TypeSwitch({
  value,
  onChange,
  withAll,
  label,
  className,
}: {
  value: Lens;
  onChange: (value: Lens) => void;
  withAll?: boolean;
  label: string;
  className?: string;
}) {
  return (
    <ToggleGroup
      type="single"
      variant="segmented"
      size="sm"
      aria-label={label}
      className={className}
      value={value}
      onValueChange={(next) => next && onChange(next as Lens)}
    >
      {withAll && <ToggleGroupItem value="all">All</ToggleGroupItem>}
      {TYPES.map((t) => (
        <ToggleGroupItem key={t.id} value={t.id} className={cn(!withAll && "flex-1")}>
          <span aria-hidden className={cn("mr-1.5 size-1.5 rounded-full", t.dot)} />
          {t.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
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

type ModalState = { mode: "add"; date: string } | { mode: "edit"; entry: CashEntry };

export function CashCalendar({
  defaultEntries = [],
  users = [],
  onEntriesChange,
  currency = "USD",
  locale = "en-US",
  weekStartsOn = 1,
  today: todayProp,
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

  const gridRef = useRef<HTMLDivElement>(null);
  const focusAfterRender = useRef<string | null>(null);

  // ---- formatting
  const fmt = useMemo<Formatters>(() => {
    const money = (compact: boolean) =>
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        ...(compact
          ? { notation: "compact" as const, maximumFractionDigits: 1 }
          : { minimumFractionDigits: 0, maximumFractionDigits: 2 }),
      });
    const full = money(false);
    const compact = money(true);
    const symbol = full.formatToParts(0).find((p) => p.type === "currency")?.value ?? currency;
    const trim = (v: number) => String(Math.round(v * 10) / 10);
    return {
      full: (n) => full.format(n),
      compact: (n) => compact.format(n).replace(/(\d)K\b/, "$1k"),
      matrix: (n) => {
        const abs = Math.abs(n);
        const body =
          abs >= 1e6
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

  const monthName = monthFmt.format(new Date(cursor.y, cursor.m, 1));
  const lensLabel = lens === "all" ? "Total" : TYPE_BY_ID[lens].label;

  return (
    <div className={cn("@container/cash w-full space-y-5", className)}>
      <style>{MOTION_CSS}</style>

      <header
        className="avara-cash-rise flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-1"
        style={at(0)}
      >
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{fmt.long.format(today)}</p>
          <h3 className="mt-1.5 text-4xl leading-none font-semibold tracking-[-0.035em] text-foreground @2xl/cash:text-[2.75rem]">
            {title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <TypeSwitch withAll label="Show" value={lens} onChange={setLens} />
          <NavCluster
            label={monthYearFmt.format(new Date(cursor.y, cursor.m, 1))}
            onPrev={() => shiftMonth(-1)}
            onNext={() => shiftMonth(1)}
          />
          <button
            type="button"
            onClick={exportCsv}
            className={cn(
              "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-[transform,opacity] duration-500 hover:opacity-90 active:scale-[0.98]",
              SOFT,
              FOCUS,
            )}
          >
            <DownloadIcon className="size-4" />
            Export
          </button>
        </div>
      </header>

      <div className="grid gap-4 @4xl/cash:grid-cols-[minmax(0,1fr)_16.5rem]">
        <section aria-label={title} className={cn("@container/cal min-w-0 p-4 @2xl/cal:p-6", TRAY)}>
          <MonthHeader monthName={monthName} weeks={weeks} view={view} lens={lens} fmt={fmt} />

          <div
            aria-hidden
            className="mt-5 mb-2 grid grid-cols-7 gap-1.5 text-[11px] text-muted-foreground @2xl/cal:grid-cols-[repeat(7,minmax(0,1fr))_4.75rem] @2xl/cal:gap-2"
          >
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} className="truncate px-1.5">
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

        <aside className="grid content-start gap-4 @2xl/cash:grid-cols-2 @4xl/cash:grid-cols-1">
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
          <CollectCard dues={upcomingDues} fmt={fmt} onJump={(key) => go(key, { open: true })} />
        </aside>
      </div>

      {modal &&
        createPortal(
          <EntryModal
            key={modal.mode === "edit" ? modal.entry.id : `add-${modal.date}`}
            state={modal}
            directory={directory}
            todayKey={todayKey}
            fmt={fmt}
            onSave={saveEntry}
            onDelete={removeEntry}
            onClose={() => setModal(null)}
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
  monthName,
  weeks,
  view,
  lens,
  fmt,
}: {
  monthName: string;
  weeks: Cell[][];
  view: MonthView;
  lens: Lens;
  fmt: Formatters;
}) {
  const days = weeks.flat().filter((c) => c.inMonth);
  return (
    <div className="avara-cash-rise" style={at(60)}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h4 className="text-lg font-semibold tracking-tight text-foreground">{monthName}</h4>
          <p className="text-xs text-muted-foreground">Sales and dues, day by day</p>
        </div>
        <ul className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
          {[
            { label: "Sales", dot: "bg-foreground" },
            { label: "Due", dot: "bg-primary" },
            { label: "Peak day", dot: "bg-orange-600" },
          ].map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-1.5 rounded-full", item.dot)} />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4 text-xs text-muted-foreground">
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
                    ? "bg-orange-600"
                    : type === "sales"
                      ? "bg-foreground"
                      : "bg-primary/55",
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
    <div className="relative">
      <div
        {...containerProps}
        ref={gridRef}
        role="group"
        aria-label="Days of the month"
        onKeyDown={onKeyDown}
        className="relative grid grid-cols-7 auto-rows-[minmax(3.5rem,1fr)] gap-1.5 @2xl/cal:grid-cols-[repeat(7,minmax(0,1fr))_4.75rem] @2xl/cal:auto-rows-[minmax(5.75rem,1fr)] @2xl/cal:gap-2"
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
              "pointer-events-none absolute top-0 left-0 z-2 ring-2 ring-foreground",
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
                    <span key={cell.key} aria-hidden className="p-2 text-[11px] text-muted-foreground/40 tabular-nums">
                      {cell.day}
                    </span>
                  );
                }
                const totals = view.dayTotals.get(cell.key) ?? emptyTotals();
                const value = lensValue(totals, lens);
                const list = byDay.get(cell.key) ?? [];
                const faces = uniqueFaces(lens === "all" ? list : list.filter((e) => e.type === lens));
                const type = dominantType(totals, lens);
                const isPeak = view.peak === cell.key;
                const isToday = cell.key === todayKey;
                const isSelected = cell.key === selected;
                const settled = !isPeak && type === "sales";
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
                    style={at(90 + (row + col) * 28)}
                    className={cn(
                      "avara-cash-rise @container relative flex h-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden p-1.5 text-left transition-transform duration-500 active:scale-[0.97] @2xl/cal:p-3",
                      SOFT,
                      TILE_RADIUS,
                      FOCUS,
                      isPeak ? PEAK : "text-foreground",
                    )}
                  >
                    {value > 0 && !isPeak && type === "due" && (
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-primary"
                        style={{ opacity: 0.12 + 0.3 * (value / (view.maxDay || 1)) }}
                      />
                    )}
                    <span className="relative flex items-start justify-between gap-1">
                      <span
                        className={cn(
                          "grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full px-1 text-[11px] font-medium tabular-nums",
                          isToday
                            ? isPeak
                              ? "bg-white text-orange-700"
                              : "bg-foreground text-background"
                            : isPeak
                              ? "text-white/80"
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
                      <span
                        className={cn(
                          "relative hidden items-center gap-1 text-[10px] font-semibold tracking-tight tabular-nums @[3rem]:flex @[3.5rem]:text-xs @[5rem]:text-[0.9375rem]",
                          settled && "font-medium text-muted-foreground",
                        )}
                      >
                        {settled && <CheckIcon animated={false} className="size-3 shrink-0" />}
                        <span className="truncate">{fmt.compact(value)}</span>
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
                    isPeakWeek && weekValue > 0 ? "text-orange-600" : "text-foreground",
                  )}
                >
                  {weekValue > 0 ? fmt.compact(weekValue) : "—"}
                </span>
                <span className="block h-[3px] w-full overflow-hidden rounded-full bg-foreground/10">
                  <span
                    className={cn(
                      "block h-full rounded-full transition-[width] duration-700",
                      SOFT,
                      isPeakWeek ? "bg-orange-600" : "bg-foreground",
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

  // Sit beside the tile, on whichever side has room; centre under it when neither does.
  useLayoutEffect(() => {
    const pop = ref.current;
    const host = pop?.offsetParent as HTMLElement | null;
    if (!pop || !host) return;
    const gap = 12;
    const w = pop.offsetWidth;
    const h = pop.offsetHeight;
    const room = host.clientWidth;
    let left: number;
    let top = anchor.y - 8;
    let beside = true;
    if (anchor.x + anchor.w + gap + w <= room) {
      left = anchor.x + anchor.w + gap;
    } else if (anchor.x - gap - w >= 0) {
      left = anchor.x - gap - w;
    } else {
      beside = false;
      left = Math.max(0, Math.min(anchor.x + anchor.w / 2 - w / 2, room - w));
      top = anchor.y + anchor.h + gap;
    }
    if (beside && top + h > host.clientHeight && h < host.clientHeight) top = host.clientHeight - h;
    setPos({ left, top: Math.max(top, 0) });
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
      className={cn("avara-cash-pop absolute z-30 w-[min(20rem,calc(100%-0.5rem))] p-5", RAISED)}
    >
      <div className="flex items-center justify-between gap-3 text-[13px]">
        <span className="text-muted-foreground">{fmt.dayShort.format(date)}</span>
        <span className="flex items-center gap-3">
          {isPeak && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-orange-600">
              <span aria-hidden className="size-1.5 rounded-full bg-orange-600" />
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
        className="avara-cash-rise mt-2 text-[2rem] leading-none font-semibold tracking-[-0.03em] text-foreground tabular-nums"
        style={at(40)}
      >
        {fmt.full(totals.total)}
      </p>
      <p className="avara-cash-rise mt-1.5 text-xs text-muted-foreground" style={at(70)}>
        {entries.length === 0
          ? "Nothing logged for this day yet"
          : `${entries.length} ${entries.length === 1 ? "entry" : "entries"} · ${fmt.compact(totals.sales)} sales · ${fmt.compact(totals.due)} due`}
      </p>

      {entries.length > 0 ? (
        <ul className="mt-4 space-y-1">
          {rows.map((entry, i) => (
            <li key={entry.id} className="avara-cash-rise" style={at(100 + i * 45)}>
              <button
                type="button"
                onClick={() => onEdit(entry)}
                aria-label={`Edit ${entry.party}, ${fmt.full(entry.amount)}`}
                className={cn(
                  "-mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 text-left transition-colors duration-500 hover:bg-foreground/[0.05]",
                  SOFT,
                  FOCUS,
                )}
              >
                <Avatar name={entry.party} src={entry.avatar} size={36} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">{entry.party}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    <span className={cn(entry.type === "due" && "text-primary")}>{TYPE_BY_ID[entry.type].label}</span>
                    {entry.note ? ` · ${entry.note}` : ""}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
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
            "mt-4 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-500 hover:opacity-90 active:scale-[0.98]",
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
              "-mx-2 mt-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 text-left transition-colors duration-500 hover:bg-foreground/[0.05]",
              SOFT,
              FOCUS,
            )}
          >
            {expanded ? (
              <span className="flex-1 text-xs text-muted-foreground">Show less</span>
            ) : (
              <>
                <FaceStack faces={uniqueFaces(rest)} max={2} size={24} />
                <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
                  {rest.length} more {rest.length === 1 ? "entry" : "entries"}
                </span>
                <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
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
      className="avara-cash-rise relative flex min-h-[19rem] flex-col overflow-hidden rounded-[1.75rem] p-5 text-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]"
      style={{
        ...at(120),
        backgroundColor: "#a08fd0",
        backgroundImage:
          "radial-gradient(120% 75% at 15% 0%, #7d86dc 0%, transparent 62%), radial-gradient(90% 70% at 95% 105%, #f4875f 0%, transparent 66%), radial-gradient(80% 60% at 5% 95%, #d95b73 0%, transparent 70%), linear-gradient(180deg, #8d8ed8, #c98fb4)",
      }}
    >
      <p className="text-xs text-white/85">{label}</p>
      <div className="mt-3">
        <DotMatrix key={text} text={text} label={fmt.full(value)} />
      </div>
      <p className="mt-2.5 text-xs text-white/85">
        {entryCount === 0
          ? "Nothing logged this month"
          : `From ${entryCount} ${entryCount === 1 ? "entry" : "entries"} across ${customerCount} ${customerCount === 1 ? "customer" : "customers"}`}
      </p>

      <div className="mt-auto flex items-end justify-between gap-1.5 pt-6">
        {weeks.map((week, i) => {
          const v = lensValue(weekTotals[i] ?? emptyTotals(), lens);
          const top = maxWeek > 0 && v === maxWeek;
          return (
            <div key={i} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <span
                aria-hidden
                title={fmt.compact(v)}
                style={{ height: `${Math.round(30 + (maxWeek > 0 ? (v / maxWeek) * 66 : 0))}px`, ...at(260 + i * 60) }}
                className={cn(
                  "avara-cash-rise w-full max-w-9 rounded-full backdrop-blur-sm",
                  top ? "bg-white" : "bg-white/25",
                )}
              />
              <span className="text-[10px] text-white/75 tabular-nums">W{isoWeek(week[3]?.date ?? new Date())}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function CollectCard({
  dues,
  fmt,
  onJump,
}: {
  dues: CashEntry[];
  fmt: Formatters;
  onJump: (key: string) => void;
}) {
  const total = dues.reduce((sum, d) => sum + d.amount, 0);
  const people = new Set(dues.map((d) => d.party.toLowerCase())).size;
  const first = dues[0];
  return (
    <section aria-label="Collect next" className={cn("avara-cash-rise p-5", TRAY)} style={at(180)}>
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-foreground text-background">
          <EyeIcon className="size-4" />
        </span>
        <h4 className="text-xs text-muted-foreground">Collect next</h4>
      </div>
      <p className="mt-4 text-lg leading-snug font-semibold tracking-tight text-foreground">
        {dues.length === 0 ? "Nothing left to collect" : `${fmt.full(total)} still to come`}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        {first
          ? `${dues.length} ${dues.length === 1 ? "due" : "dues"} from ${people} ${people === 1 ? "customer" : "customers"}, the next on ${fmt.short.format(parseKey(first.date))}.`
          : "Dues you log from today on show up here."}
      </p>
      {dues.length > 0 && (
        <PillGroup className="-mx-2 mt-3">
          {dues.slice(0, 3).map((due) => (
            <button
              key={due.id}
              type="button"
              data-pill
              onClick={() => onJump(due.date)}
              className={cn(
                "relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-2xl px-2 py-1.5 text-left transition-transform duration-500 active:scale-[0.98]",
                SOFT,
                FOCUS,
              )}
            >
              <Avatar name={due.party} src={due.avatar} size={30} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold text-foreground">{due.party}</span>
                <span className="block text-[11px] text-muted-foreground">{fmt.short.format(parseKey(due.date))}</span>
              </span>
              <span className="shrink-0 text-[13px] font-semibold text-foreground tabular-nums">
                {fmt.full(due.amount)}
              </span>
            </button>
          ))}
        </PillGroup>
      )}
    </section>
  );
}

// ==========================================
// ENTRY MODAL: everything is picked, typing is optional
// ==========================================
function QuickFill({
  options,
  isOn,
  onPick,
  label,
}: {
  options: { key: string; label: string }[];
  isOn: (key: string) => boolean;
  onPick: (key: string) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const on = isOn(o.key);
        return (
          <button
            key={o.key}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(o.key)}
            className={cn(
              "h-8 cursor-pointer rounded-full px-3 text-xs font-medium transition-[background-color,color,transform] duration-500 active:scale-95",
              SOFT,
              FOCUS,
              on ? "bg-foreground text-background" : cn(WELL, "text-foreground hover:bg-foreground/[0.08]"),
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Label({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block px-1 text-xs font-medium text-muted-foreground">
      {children}
    </label>
  );
}

const FIELD = cn(
  "h-11 w-full rounded-full px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring",
  WELL,
);

/** Highlights the part of a name the visitor has typed. */
function Match({ text, query }: { text: string; query: string }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (index < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <span className="font-semibold text-foreground">{text.slice(index, index + query.length)}</span>
      {text.slice(index + query.length)}
    </>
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
}: {
  id: string;
  value: string;
  avatar?: string;
  directory: CashDirectoryUser[];
  fmt: Formatters;
  invalid: boolean;
  describedBy?: string;
  onType: (value: string) => void;
  onPick: (user: CashDirectoryUser) => void;
}) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const query = value.trim();
  const matches = useMemo(
    () =>
      directory
        .filter((u) => !query || u.name.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5),
    [directory, query],
  );
  const exact = directory.some((u) => u.name.toLowerCase() === query.toLowerCase());
  const showNew = query.length > 0 && !exact;
  const count = matches.length + (showNew ? 1 : 0);

  useEffect(() => setActive(0), [query]);

  const choose = (index: number) => {
    const user = matches[index];
    if (user) onPick(user);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      if (count > 0) setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + count) % count);
    } else if (e.key === "Enter" && open && count > 0) {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" && open) {
      e.stopPropagation();
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <span className="pointer-events-none absolute top-1/2 left-1.5 -translate-y-1/2">
        <Avatar name={query || "?"} src={avatar} size={32} />
      </span>
      <input
        id={id}
        role="combobox"
        aria-expanded={open && count > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && count > 0 ? `${listId}-${active}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        autoComplete="off"
        autoFocus
        value={value}
        placeholder="Search customers or add a new one"
        onClick={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={(e) => {
          onType(e.target.value);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        className={cn(FIELD, "pl-12")}
      />
      {open && count > 0 && (
        <ul
          id={listId}
          role="listbox"
          // Keep focus in the input while a row is pressed.
          onMouseDown={(e) => e.preventDefault()}
          className={cn(
            "avara-cash-pop absolute top-[calc(100%+0.375rem)] right-0 left-0 z-20 max-h-64 overflow-y-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            RAISED,
            "rounded-3xl",
          )}
        >
          {matches.map((user, i) => (
            <li
              key={user.name}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={active === i}
              onMouseMove={() => setActive(i)}
              onClick={() => choose(i)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors duration-200",
                active === i && "bg-foreground/[0.06]",
              )}
            >
              <Avatar name={user.name} src={user.avatar} size={32} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-muted-foreground">
                  <Match text={user.name} query={query} />
                </span>
                <span className="block text-[11px] text-muted-foreground/80">
                  {user.count === 0
                    ? "Customer"
                    : `${user.count} ${user.count === 1 ? "entry" : "entries"} · ${fmt.compact(user.total)}`}
                </span>
              </span>
              {user.name.toLowerCase() === query.toLowerCase() && (
                <CheckIcon animated={false} className="size-4 text-primary" />
              )}
            </li>
          ))}
          {showNew && (
            <li
              id={`${listId}-${matches.length}`}
              role="option"
              aria-selected={active === matches.length}
              onMouseMove={() => setActive(matches.length)}
              onClick={() => setOpen(false)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors duration-200",
                active === matches.length && "bg-foreground/[0.06]",
              )}
            >
              <span className="grid size-8 place-items-center rounded-full bg-primary/10 text-primary">
                <UserPlusIcon className="size-4" />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                Add <span className="font-semibold">&ldquo;{query}&rdquo;</span> as a new customer
              </span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

function AvatarPicker({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string | undefined;
  onChange: (value: string | undefined) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [failed, setFailed] = useState(false);
  // A face that came from a customer or an upload sits first, as its own choice.
  const custom = value && !PRESET_AVATARS.includes(value) ? value : undefined;
  const faces = custom ? [custom, ...PRESET_AVATARS] : PRESET_AVATARS;

  const choice = (on: boolean) =>
    cn(
      "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full transition-[transform,box-shadow] duration-500 active:scale-95",
      SOFT,
      FOCUS,
      on ? "ring-2 ring-foreground ring-offset-2 ring-offset-card" : "hover:scale-105",
    );

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Avatar"
        className="flex items-center gap-2 p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          type="button"
          aria-label="Upload a photo"
          onClick={() => fileRef.current?.click()}
          className={cn(
            choice(false),
            "border border-dashed border-foreground/25 text-muted-foreground hover:text-foreground",
          )}
        >
          <UploadIcon className="size-4" />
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
              onChange(await readAvatar(file));
            } catch {
              setFailed(true);
            }
          }}
        />
        <button
          type="button"
          role="radio"
          aria-checked={!value}
          aria-label="Initials"
          onClick={() => onChange(undefined)}
          className={choice(!value)}
        >
          <Avatar name={name || "?"} size={40} />
        </button>
        {faces.map((src, i) => (
          <button
            key={src}
            type="button"
            role="radio"
            aria-checked={value === src}
            aria-label={custom && i === 0 ? "Current photo" : `Avatar ${custom ? i : i + 1}`}
            onClick={() => onChange(src)}
            className={choice(value === src)}
          >
            <Avatar name={name || "?"} src={src} size={40} />
          </button>
        ))}
      </div>
      {failed && (
        <p role="alert" className="mt-1 px-1 text-xs text-destructive">
          That file could not be read as an image.
        </p>
      )}
    </div>
  );
}

function EntryModal({
  state,
  directory,
  todayKey,
  fmt,
  onSave,
  onDelete,
  onClose,
}: {
  state: ModalState;
  directory: CashDirectoryUser[];
  todayKey: string;
  fmt: Formatters;
  onSave: (entry: Omit<CashEntry, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const uid = useId();
  const editing = state.mode === "edit" ? state.entry : null;
  const initialDate = state.mode === "edit" ? state.entry.date : state.date;

  const [date, setDate] = useState(initialDate);
  const [type, setType] = useState<CashEntryType>(editing?.type ?? "sales");
  const [party, setParty] = useState(editing?.party ?? "");
  const [avatar, setAvatar] = useState<string | undefined>(editing?.avatar);
  const [amount, setAmount] = useState(editing ? String(editing.amount) : "");
  const [note, setNote] = useState(editing?.note ?? "");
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

  const dateOptions = useMemo(() => {
    const tomorrow = addDays(todayKey, 1);
    const week = addDays(todayKey, 7);
    const named: Record<string, string> = { [todayKey]: "Today", [tomorrow]: "Tomorrow", [week]: "In a week" };
    const keys = [...new Set([initialDate, todayKey, tomorrow, week])].sort();
    return keys.map((key) => ({ key, label: named[key] ?? fmt.short.format(parseKey(key)) }));
  }, [initialDate, todayKey, fmt]);

  const amountValue = Number.parseFloat(amount.replace(/,/g, ""));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!party.trim()) return setError({ field: "party", message: "Pick or type a customer." });
    if (!Number.isFinite(amountValue) || amountValue <= 0)
      return setError({ field: "amount", message: "Pick an amount or type one above zero." });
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
    setAvatar(user.avatar);
    setError(null);
  };

  const topUsers = directory.slice(0, 5);
  const known = directory.some((u) => u.name.toLowerCase() === party.trim().toLowerCase());

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4" onKeyDown={onKeyDown}>
      <div aria-hidden onClick={onClose} className="avara-cash-fade absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <form
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        noValidate
        onSubmit={submit}
        className={cn(
          "avara-cash-pop relative max-h-[calc(100dvh-2rem)] w-full max-w-[26rem] overflow-y-auto p-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          RAISED,
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={`${uid}-title`} className="text-xl font-semibold tracking-tight text-foreground">
              {editing ? "Edit entry" : "New entry"}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">{fmt.long.format(parseKey(date))}</p>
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

        <div className="mt-5 space-y-5">
          <div className="space-y-1.5">
            <Label>Type</Label>
            <TypeSwitch label="Entry type" value={type} onChange={(v) => v !== "all" && setType(v)} className="w-full" />
            <p className="px-1 text-xs text-muted-foreground">{TYPE_BY_ID[type].hint}</p>
          </div>

          <div className="space-y-1.5">
            <Label>When</Label>
            <ToggleGroup
              type="single"
              variant="segmented"
              size="sm"
              aria-label="Date"
              className="w-full"
              value={date}
              onValueChange={(v) => v && setDate(v)}
            >
              {dateOptions.map((o) => (
                <ToggleGroupItem key={o.key} value={o.key} className="flex-1">
                  {o.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`${uid}-party`}>Customer</Label>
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
            />
            {topUsers.length > 0 && (
              <div role="group" aria-label="Frequent customers" className="flex flex-wrap gap-1.5 pt-1">
                {topUsers.map((user) => {
                  const on = user.name.toLowerCase() === party.trim().toLowerCase();
                  return (
                    <button
                      key={user.name}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pickUser(user)}
                      className={cn(
                        "flex h-8 max-w-full cursor-pointer items-center gap-1.5 rounded-full pr-3 pl-1 text-xs font-medium transition-[background-color,transform] duration-500 active:scale-95",
                        SOFT,
                        FOCUS,
                        on ? "bg-foreground text-background" : cn(WELL, "text-foreground hover:bg-foreground/[0.08]"),
                      )}
                    >
                      <Avatar name={user.name} src={user.avatar} size={24} />
                      <span className="truncate">{user.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>{known ? "Avatar" : "Avatar for the new customer"}</Label>
            <AvatarPicker name={party} value={avatar} onChange={setAvatar} />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${uid}-amount`}>Amount</Label>
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm text-muted-foreground"
              >
                {fmt.symbol}
              </span>
              <input
                id={`${uid}-amount`}
                inputMode="decimal"
                value={amount}
                aria-invalid={error?.field === "amount"}
                aria-describedby={error ? `${uid}-error` : undefined}
                placeholder="0"
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError(null);
                }}
                className={cn(FIELD, "pl-9 tabular-nums")}
              />
            </div>
            <QuickFill
              label="Amount presets"
              options={AMOUNT_PRESETS.map((n) => ({ key: String(n), label: fmt.compact(n) }))}
              isOn={(key) => amountValue === Number(key)}
              onPick={(key) => {
                setAmount(key);
                setError(null);
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${uid}-note`}>Note</Label>
            <input
              id={`${uid}-note`}
              value={note}
              placeholder="Optional"
              onChange={(e) => setNote(e.target.value)}
              className={FIELD}
            />
            <QuickFill
              label="Note presets"
              options={NOTE_PRESETS[type].map((n) => ({ key: n, label: n }))}
              isOn={(key) => note === key}
              onPick={(key) => setNote(note === key ? "" : key)}
            />
          </div>
        </div>

        {error && (
          <p id={`${uid}-error`} role="alert" className="mt-4 px-1 text-xs text-destructive">
            {error.message}
          </p>
        )}

        <div className="mt-6 flex items-center gap-2">
          {editing && (
            <button
              type="button"
              aria-label="Delete entry"
              onClick={() => onDelete(editing.id)}
              className={cn(
                "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-destructive transition-colors duration-500 hover:bg-destructive/10",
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
              "ml-auto inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-sm font-medium text-foreground transition-colors duration-500 hover:bg-foreground/[0.06]",
              SOFT,
              FOCUS,
            )}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={cn(
              "inline-flex h-11 cursor-pointer items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-500 hover:opacity-90 active:scale-[0.98]",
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
