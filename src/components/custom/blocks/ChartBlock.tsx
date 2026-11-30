"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";
import {
  useBlurReveal,
  useHoverPill,
  useInView,
  usePrefersReducedMotion,
  useSwapBlur,
} from "@/lib/animate";
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  ChartColumnBigIcon,
  ChartSplineIcon,
  MailIcon,
  MinusIcon,
  PenLineIcon,
  UserPlusIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";

// ==========================================
// TYPES & PROPS
// ==========================================
export type ChartColor =
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | "amber"
  | "blue"
  | string;

export type ChartType =
  | "bar"
  | "line"
  | "pie"
  | "donut"
  /** A wide card with the donut on the left and its legend on the right (stacked when narrow). Hover a slice or its row to read a share. */
  | "donut-legend"
  /** One horizontal bar split into shares, legend below. */
  | "stacked-bar"
  /** Semicircular tick gauge with categorized shares and conversion rate. */
  | "traffic-sources"
  /** Proportional barcode visualization with country ISO badges and share breakdown. */
  | "visitors-by-country"
  /** Multi-metric tabs overview with pill columns, dashed average line, and trend spline toggle. */
  | "metrics-overview"
  /** Several series stacked as areas over shared labels, with a crosshair tooltip and a legend that toggles series. */
  | "multi-area"
  /** A radar over shared axes. One tab per series, with an optional dashed baseline to compare against. */
  | "radar";

export interface ChartDataPoint {
  id?: string;
  label: string;
  value: number;
  /** Own colour for this share in the share charts. */
  color?: string;
  /** 2-letter ISO code for country breakdown charts, e.g. "US", "DE". */
  code?: string;
}

/** One line of values over shared `labels`: a `multi-area` layer, or a `radar` version. */
export interface ChartSeries {
  id?: string;
  label: string;
  /** Own colour. Defaults to the accent for the first series and greys after it. */
  color?: string;
  values: number[];
}

export interface MetricTabPoint {
  label: string;
  shortLabel?: string;
  fullLabel?: string;
  value: number;
}

export interface MetricTabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  currency?: string;
  change?: number | null;
  points: MetricTabPoint[];
}

export interface ChartBlockProps {
  data?: ChartDataPoint[];
  type?: ChartType;
  color?: ChartColor;
  /**
   * Fixed pixel height. Defaults to 300 for the axis charts; the legend and breakdown
   * charts size to their content unless set.
   */
  height?: number;
  className?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  showGrid?: boolean;
  showArea?: boolean;
  /**
   * Palette for the share charts, one colour per share in order. A point's own
   * `color` wins over it. Defaults to shades of `color`, so the theme restyles it.
   */
  colors?: string[];
  /** `donut-legend`: caption under the centre value at rest, e.g. "spent". */
  centerLabel?: string;
  /** `donut-legend`: caption under the centre value while a share is hovered. Defaults to the share's name. */
  hoverLabel?: string;
  /** `donut-legend`: show the total in the centre at rest instead of the largest share. */
  showTotal?: boolean;
  /** `traffic-sources`: number of sign-ups to calculate visit-to-sign-up rate. */
  signUps?: number;
  /** `visitors-by-country`: whether to display 2-letter ISO country badge. */
  showCodes?: boolean;
  /** Title for the card charts, and the header of `donut-legend`. */
  title?: string;
  /** Subtitle or period caption under the title. */
  caption?: string;
  /** `metrics-overview`: array of metric tabs with series data. */
  metrics?: MetricTabItem[];
  /** `multi-area` and `radar`: the x labels, or the radar axes. */
  labels?: string[];
  /** `multi-area` and `radar`: the series to draw. */
  series?: ChartSeries[];
  /** `radar`: a series drawn dashed behind the selected one, to compare against. */
  baseline?: ChartSeries;
}

// ==========================================
// DESIGN TOKENS
// ==========================================
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** The Tray surface from DESIGN.md: white card, near-invisible ring, soft two-layer shadow. */
const SURFACE =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const RAISED = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const colorMap: Record<string, string> = {
  indigo: "#4f46e5",
  rose: "#e11d48",
  emerald: "#10b981",
  zinc: "#3f3f46",
  amber: "#f59e0b",
  blue: "#3b82f6",
};

const getThemeColor = (color: string) => {
  if (color.startsWith("#") || color.startsWith("var(") || color.startsWith("color-mix(")) return color;
  if (/^(rgb|hsl|oklch|oklab)/.test(color)) return color;
  return colorMap[color] ?? "var(--primary)";
};

const mix = (color: string, percent: number, into = "var(--card)") =>
  `color-mix(in oklab, ${color} ${percent}%, ${into})`;

/** `count` shades of one colour, the first being the colour itself and the last about 40% of it. */
const ramp = (base: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) =>
    i === 0 ? base : mix(base, Math.round(100 - (i / Math.max(count - 1, 1)) * 60)),
  );

/** Grey for the series after the first, getting darker the further down the stack. */
const seriesColor = (series: ChartSeries, index: number, base: string) =>
  series.color
    ? getThemeColor(series.color)
    : index === 0
      ? base
      : mix("var(--foreground)", 12 + (index - 1) * 9);

// ==========================================
// FORMATTING & MATH
// ==========================================
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const wholeFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

const formatShare = (share: number) =>
  share <= 0 ? "0%" : share < 0.01 ? "<1%" : `${Math.round(share * 100)}%`;
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const formatMoney = (value: number, currency: string, compact = false) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: compact && Math.abs(value) >= 10000 ? "compact" : "standard",
    maximumFractionDigits: compact || Math.abs(value) >= 1000 ? 0 : 2,
  }).format(value);

const formatChange = (change: number) => {
  const rounded = Math.abs(change) < 0.05 ? 0 : change;
  return `${rounded > 0 ? "+" : rounded < 0 ? "−" : ""}${Math.abs(rounded).toFixed(1)}%`;
};

/** Round the top of an axis up to a step that divides evenly into `count` gridlines. */
function niceScale(max: number, count = 4) {
  const rough = Math.max(max, 1e-9) / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const fraction = rough / power;
  const step = (fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 2.5 ? 2.5 : fraction <= 5 ? 5 : 10) * power;
  return { ceiling: step * count, ticks: Array.from({ length: count + 1 }, (_, i) => i * step) };
}

type Point = [number, number];

/** Tangents for a monotone cubic through `points`, so a curve never overshoots its data. */
function monotoneTangents(points: Point[]): number[] {
  const n = points.length;
  const slope = (i: number) => {
    const [x0, y0] = points[i - 1]!;
    const [x1, y1] = points[i]!;
    return x1 === x0 ? 0 : (y1 - y0) / (x1 - x0);
  };
  const tangents = new Array<number>(n).fill(0);
  for (let i = 1; i < n - 1; i++) {
    const s0 = slope(i);
    const s1 = slope(i + 1);
    const h0 = points[i]![0] - points[i - 1]![0];
    const h1 = points[i + 1]![0] - points[i]![0];
    const p = (s0 * h1 + s1 * h0) / (h0 + h1 || 1);
    tangents[i] = (Math.sign(s0) + Math.sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
  }
  const end = (i: number, from: number, other: number) => {
    const h = points[i]![0] - points[from]![0];
    return h ? (3 * (points[i]![1] - points[from]![1]) / h - tangents[other]!) / 2 : tangents[other]!;
  };
  tangents[0] = end(1, 0, 1);
  tangents[n - 1] = end(n - 1, n - 2, n - 2);
  return tangents;
}

/** The `C` segments of a smooth curve through `points`, without a leading move. */
function curveSegments(points: Point[]): string {
  if (points.length < 2) return "";
  if (points.length === 2) return `L ${points[1]![0]} ${points[1]![1]}`;
  const tangents = monotoneTangents(points);
  let path = "";
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i]!;
    const [x1, y1] = points[i + 1]!;
    const dx = (x1 - x0) / 3;
    path += `C ${x0 + dx} ${y0 + dx * tangents[i]!} ${x1 - dx} ${y1 - dx * tangents[i + 1]!} ${x1} ${y1} `;
  }
  return path;
}

const curvePath = (points: Point[]) =>
  points.length ? `M ${points[0]![0]} ${points[0]![1]} ${curveSegments(points)}` : "";

/** A vertical bar with its own top and bottom corner radii. */
function barPath(x: number, y: number, w: number, h: number, top: number, bottom: number) {
  const rt = Math.min(top, w / 2, h / 2);
  const rb = Math.min(bottom, w / 2, h / 2);
  return [
    `M ${x + rt} ${y}`,
    `h ${w - 2 * rt}`,
    `a ${rt} ${rt} 0 0 1 ${rt} ${rt}`,
    `v ${h - rt - rb}`,
    `a ${rb} ${rb} 0 0 1 ${-rb} ${rb}`,
    `h ${-(w - 2 * rb)}`,
    `a ${rb} ${rb} 0 0 1 ${-rb} ${-rb}`,
    `v ${-(h - rt - rb)}`,
    `a ${rt} ${rt} 0 0 1 ${rt} ${-rt}`,
    "Z",
  ].join(" ");
}

// ==========================================
// SHARED HOOKS
// ==========================================
function useWidth(ref: RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setWidth(Math.round(node.getBoundingClientRect().width));
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

/**
 * `ready` flips once the chart is on screen, so marks can start collapsed and
 * grow in. `t` builds a transition string, or `none` under reduced motion.
 */
function useReveal(ref: RefObject<HTMLElement | null>) {
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { amount: 0.1, once: true });
  const t = (property: string, ms: number, delay = 0) =>
    reduced ? "none" : `${property} ${ms}ms ${EASE} ${delay}ms`;
  return { ready: inView || reduced, t };
}

/** Keeps the last non-null value, so a tooltip can fade out still showing what it showed. */
function useHold<T>(value: T | null) {
  const [held, setHeld] = useState<T | null>(value);
  useEffect(() => {
    if (value !== null) setHeld(value);
  }, [value]);
  return value ?? held;
}

/** Eases a list of numbers toward `target`, so a polygon morphs instead of jumping. */
function useTween(target: number[], ms = 800) {
  const reduced = usePrefersReducedMotion();
  const [values, setValues] = useState(target);
  const current = useRef(values);
  const key = target.join(",");

  useEffect(() => {
    if (reduced) {
      current.current = target;
      setValues(target);
      return;
    }
    const from = current.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = clamp((now - start) / ms, 0, 1);
      const eased = 1 - (1 - progress) ** 3;
      const next = target.map((value, i) => (from[i] ?? 0) + (value - (from[i] ?? 0)) * eased);
      current.current = next;
      setValues(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // `target` is a fresh array each render; its contents are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ms, reduced]);

  return values;
}

// ==========================================
// SHARED PARTS
// ==========================================
interface TipRow {
  color?: string;
  label: string;
  value: string;
}

interface TipFooter {
  label: string;
  value: string;
  tone?: "up" | "down" | "flat";
}

const toneText = {
  up: "text-emerald-600 dark:text-emerald-400",
  down: "text-rose-600 dark:text-rose-400",
  flat: "text-muted-foreground",
};

/**
 * The hover card for every chart. It sits at (x, y) inside the nearest positioned
 * ancestor, glides between points while open, and blurs in and out.
 */
function Tooltip({
  open,
  x,
  y,
  place = "right",
  title,
  rows,
  footer,
}: {
  open: boolean;
  x: number | string;
  y: number | string;
  place?: "right" | "left" | "top";
  title?: string;
  rows: TipRow[];
  footer?: TipFooter | null;
}) {
  const [warm, setWarm] = useState(false);
  useEffect(() => setWarm(open), [open]);
  const reduced = usePrefersReducedMotion();
  const length = (value: number | string) => (typeof value === "number" ? `${value}px` : value);
  const fade = "opacity 180ms ease, filter 180ms ease";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute z-30"
      style={{
        left: length(x),
        top: length(y),
        opacity: open ? 1 : 0,
        filter: open ? "none" : "blur(6px)",
        transition: reduced ? "none" : warm ? `left 240ms ${EASE}, top 240ms ${EASE}, ${fade}` : fade,
      }}
    >
      <div
        className={cn(
          "w-max min-w-36 max-w-60 rounded-2xl bg-card p-3 text-xs text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60",
          RAISED,
          place === "right" && "ml-4 -translate-y-1/2",
          place === "left" && "-ml-4 -translate-x-full -translate-y-1/2",
          place === "top" && "-mt-3 -translate-x-1/2 -translate-y-full",
        )}
      >
        {title ? <div className="text-[11px] font-medium text-muted-foreground">{title}</div> : null}
        <div className={cn("flex flex-col gap-1.5", title && "mt-2")}>
          {rows.map((row, i) => (
            <div key={`${row.label}-${i}`} className="flex items-center gap-2">
              {row.color ? (
                <span className="size-2 shrink-0 rounded-full" style={{ background: row.color }} />
              ) : null}
              {row.label ? <span className="flex-1 text-foreground">{row.label}</span> : null}
              <span
                className={cn(
                  "font-semibold tabular-nums text-foreground",
                  row.label ? "ml-auto" : "text-sm",
                )}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
        {footer ? (
          <div className={cn("-mx-1.5 -mb-1.5 mt-2.5 flex items-center gap-4 rounded-xl px-2 py-1.5", WELL)}>
            <span className="text-muted-foreground">{footer.label}</span>
            <span className={cn("ml-auto font-semibold tabular-nums", footer.tone ? toneText[footer.tone] : "text-foreground")}>
              {footer.value}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface TabOption {
  id: string;
  label: string;
  icon?: ReactNode;
}

/**
 * One pill that slides to the active option, with a second, fainter pill that
 * follows the pointer. Tabs by default; `kind="switch"` makes it a radio group.
 */
function SegmentedTabs({
  options,
  value,
  onChange,
  label,
  kind = "tabs",
  className,
}: {
  options: TabOption[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  kind?: "tabs" | "switch";
  className?: string;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const items = useRef<Record<string, HTMLButtonElement | null>>({});
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);
  const [armed, setArmed] = useState(false);
  const ids = options.map((option) => option.id).join("|");

  useEffect(() => {
    const measure = () => {
      const node = items.current[value];
      if (!node) return;
      const left = node.offsetLeft;
      const width = node.offsetWidth;
      setBox((prev) => (prev && prev.left === left && prev.width === width ? prev : { left, width }));
    };
    measure();
    const frame = requestAnimationFrame(() => setArmed(true));
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value, ids]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = options.findIndex((option) => option.id === value);
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % options.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    const id = options[next]?.id;
    if (!id) return;
    onChange(id);
    items.current[id]?.focus();
  };

  const tabs = kind === "tabs";

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role={tabs ? "tablist" : "radiogroup"}
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        "relative inline-flex max-w-full items-center rounded-full p-1",
        WELL,
        "[overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
          armed && "transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        )}
        style={{ left: box?.left ?? 0, width: box?.width ?? 0, opacity: box ? 1 : 0 }}
      />
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            ref={(node) => {
              items.current[option.id] = node;
            }}
            type="button"
            role={tabs ? "tab" : "radio"}
            {...(tabs ? { "aria-selected": active } : { "aria-checked": active })}
            tabIndex={active ? 0 : -1}
            data-pill
            onClick={() => onChange(option.id)}
            className={cn(
              "relative z-10 inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors duration-500",
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.icon}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** The card the self-contained charts sit in: Tray surface, an optional header, a blur entrance. */
function ChartCard({
  title,
  caption,
  href,
  action,
  swapKey,
  className,
  children,
}: {
  title?: string;
  caption?: string;
  href?: string;
  action?: ReactNode;
  swapKey?: unknown;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useBlurReveal(ref);
  useSwapBlur(ref, swapKey, 0, 1.5);

  return (
    <section ref={ref} data-reveal-root className={cn(SURFACE, "w-full p-6 text-card-foreground", className)}>
      {title || caption || action ? (
        <header data-reveal className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            {title ? (
              <h3 className="text-base font-semibold tracking-tight">
                {href ? (
                  <a
                    href={href}
                    className={cn("group inline-flex items-center gap-1 rounded-md", FOCUS)}
                  >
                    {title}
                    <ArrowUpRightIcon className="size-4 text-muted-foreground" />
                  </a>
                ) : (
                  title
                )}
              </h3>
            ) : null}
            {caption ? <p className="mt-0.5 text-sm text-muted-foreground">{caption}</p> : null}
          </div>
          {action}
        </header>
      ) : null}
      {children}
    </section>
  );
}

function DeltaBadge({ change, className }: { change: number; className?: string }) {
  const rounded = Math.abs(change) < 0.05 ? 0 : change;
  const tone = rounded > 0 ? "up" : rounded < 0 ? "down" : "flat";
  const Icon = tone === "up" ? ArrowUpRightIcon : tone === "down" ? ArrowDownRightIcon : MinusIcon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
        tone === "up" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        tone === "down" && "bg-rose-500/10 text-rose-600 dark:text-rose-400",
        tone === "flat" && cn(WELL, "text-muted-foreground"),
        className,
      )}
    >
      <Icon className="size-3" animated={false} />
      {formatChange(change)}
    </span>
  );
}

// ==========================================
// SHARES: ITEMS, LEGEND, RING
// ==========================================
interface ShareItem {
  key: string;
  label: string;
  value: number;
  share: number;
  color: string;
  code?: string;
}

function makeShares(
  data: ChartDataPoint[],
  base: string,
  colors?: string[],
  sorted = false,
): ShareItem[] {
  const rows = sorted ? [...data].sort((a, b) => b.value - a.value) : data;
  const total = sum(rows.map((row) => row.value)) || 1;
  const shades = ramp(base, rows.length);
  return rows.map((row, i) => ({
    key: row.id ?? `${row.label}-${i}`,
    label: row.label,
    value: row.value,
    share: row.value / total,
    code: row.code,
    color: row.color
      ? getThemeColor(row.color)
      : colors?.length
        ? getThemeColor(colors[i % colors.length]!)
        : shades[i]!,
  }));
}

/** Spread `units` slots across the shares by size, every share with a value getting at least one. */
function allocateUnits(items: ShareItem[], units: number): string[] {
  const live = items.filter((item) => item.value > 0);
  const total = sum(live.map((item) => item.value));
  if (!live.length || !total) return [];
  const counts = live.map((item) => Math.floor((item.value / total) * units));
  const order = live
    .map((item, i) => ({ i, rest: (item.value / total) * units - counts[i]! }))
    .sort((a, b) => b.rest - a.rest);
  let spare = units - sum(counts);
  for (let k = 0; spare > 0; k = (k + 1) % order.length, spare--) counts[order[k]!.i]! += 1;
  counts.forEach((count, i) => {
    if (count > 0) return;
    const donor = counts.indexOf(Math.max(...counts));
    if (counts[donor]! > 1) {
      counts[donor]! -= 1;
      counts[i] = 1;
    }
  });
  return live.flatMap((item, i) => Array.from({ length: counts[i]! }, () => item.key));
}

/** A list of shares. Hover or focus a row to light its slice; one pill slides between rows. */
function LegendList({
  items,
  active,
  onActive,
  format,
  showShare = false,
  className,
}: {
  items: ShareItem[];
  active: string | null;
  onActive: (key: string | null) => void;
  format: (value: number) => string;
  showShare?: boolean;
  className?: string;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  return (
    <div {...containerProps} role="list" className={cn("relative flex flex-col", className)}>
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.04] opacity-0"
      />
      {items.map((item) => (
        <div
          key={item.key}
          role="listitem"
          tabIndex={0}
          data-pill
          data-reveal
          onPointerEnter={() => onActive(item.key)}
          onPointerLeave={() => onActive(null)}
          onFocus={() => onActive(item.key)}
          onBlur={() => onActive(null)}
          className={cn(
            "relative z-10 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-opacity duration-500",
            FOCUS,
            active !== null && active !== item.key && "opacity-55",
          )}
        >
          <span className="size-2.5 shrink-0 rounded-full" style={{ background: item.color }} />
          {item.code ? (
            <span
              className={cn(
                "w-7 rounded-md py-0.5 text-center text-[10px] font-semibold tracking-wide text-muted-foreground",
                WELL,
              )}
            >
              {item.code}
            </span>
          ) : null}
          <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
          <span className="tabular-nums text-muted-foreground">{format(item.value)}</span>
          {showShare ? (
            <span className="w-10 text-right tabular-nums text-muted-foreground/80">
              {formatShare(item.share)}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

const RING = 220;

function RingCenter({ value, caption, swapKey }: { value: string; caption?: string; swapKey: unknown }) {
  const ref = useRef<HTMLDivElement>(null);
  useSwapBlur(ref, swapKey, 0, 2);
  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 grid place-content-center px-[22%] text-center"
    >
      <span data-swap className="block text-2xl font-semibold tracking-tight tabular-nums">
        {value}
      </span>
      {caption ? (
        <span data-swap className="mt-0.5 block truncate text-xs text-muted-foreground">
          {caption}
        </span>
      ) : null}
    </div>
  );
}

/**
 * A ring of rounded, gapped slices (a pie when `thickness` fills the radius).
 * Slices sweep in clockwise, pop out on hover and open a tooltip at their edge.
 */
function Ring({
  items,
  thickness = 36,
  active,
  onActive,
  format,
  children,
  className,
  style,
}: {
  items: ShareItem[];
  thickness?: number;
  active: string | null;
  onActive: (key: string | null) => void;
  format: (value: number) => string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(ref);
  const uid = useId().replace(/:/g, "");
  const shown = useHold(active);

  const c = RING / 2;
  const ro = c - 8;
  const ri = Math.max(ro - thickness, 0);
  const gap = 5;
  const corner = Math.max(Math.min(9, (ro - ri) / 2 - 1), 1);
  const outer = ro - corner;
  const inner = ri + corner + (ri <= 0 ? 5 : 0);
  const point = (r: number, a: number) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;

  const live = items.filter((item) => item.value > 0);
  const total = sum(live.map((item) => item.value)) || 1;
  let angle = -Math.PI / 2;
  const sectors = live.map((item) => {
    const from = angle;
    angle += (item.value / total) * Math.PI * 2;
    return { item, from, to: angle, mid: (from + angle) / 2 };
  });

  const sectorPath = (from: number, to: number) => {
    const offsetOuter = (gap / 2 + corner) / outer;
    const offsetInner = (gap / 2 + corner) / inner;
    let os = from + offsetOuter;
    let oe = to - offsetOuter;
    let is = from + offsetInner;
    let ie = to - offsetInner;
    if (oe < os) os = oe = (from + to) / 2;
    if (ie < is) is = ie = (from + to) / 2;
    return [
      `M ${point(outer, os)}`,
      `A ${outer} ${outer} 0 ${oe - os > Math.PI ? 1 : 0} 1 ${point(outer, oe)}`,
      `L ${point(inner, ie)}`,
      `A ${inner} ${inner} 0 ${ie - is > Math.PI ? 1 : 0} 0 ${point(inner, is)}`,
      "Z",
    ].join(" ");
  };

  const focus = sectors.find((sector) => sector.item.key === shown);
  const maskRadius = (ro + 14) / 2;

  return (
    <div ref={ref} className={cn("relative mx-auto aspect-square w-full", className)} style={style}>
      <svg viewBox={`0 0 ${RING} ${RING}`} className="size-full overflow-visible">
        <defs>
          <mask id={`${uid}m`} maskUnits="userSpaceOnUse" x={0} y={0} width={RING} height={RING}>
            <circle
              cx={c}
              cy={c}
              r={maskRadius}
              fill="none"
              stroke="white"
              strokeWidth={ro + 14}
              pathLength={1}
              transform={`rotate(-90 ${c} ${c})`}
              style={{
                strokeDasharray: 1,
                strokeDashoffset: ready ? 0 : 1,
                transition: t("stroke-dashoffset", 1100),
              }}
            />
          </mask>
        </defs>
        <g mask={`url(#${uid}m)`}>
          {sectors.map(({ item, from, to, mid }) => {
            const isActive = active === item.key;
            const dim = active !== null && !isActive;
            return (
              <g
                key={item.key}
                style={{
                  transform: isActive
                    ? `translate(${(Math.cos(mid) * 5).toFixed(2)}px, ${(Math.sin(mid) * 5).toFixed(2)}px)`
                    : "translate(0px, 0px)",
                  opacity: dim ? 0.35 : 1,
                  transition: reducedSafe(t("transform", 500), t("opacity", 500)),
                }}
              >
                <path
                  d={sectorPath(from, to)}
                  tabIndex={0}
                  role="img"
                  aria-label={`${item.label}: ${format(item.value)}, ${formatShare(item.share)}`}
                  onPointerEnter={() => onActive(item.key)}
                  onPointerLeave={() => onActive(null)}
                  onFocus={() => onActive(item.key)}
                  onBlur={() => onActive(null)}
                  strokeWidth={corner * 2}
                  strokeLinejoin="round"
                  style={{ fill: item.color, stroke: item.color }}
                  className="cursor-pointer outline-none"
                />
              </g>
            );
          })}
        </g>
      </svg>
      {children}
      <Tooltip
        open={active !== null}
        x={focus ? `${((c + ro * Math.cos(focus.mid)) / RING) * 100}%` : "50%"}
        y={focus ? `${((c + ro * Math.sin(focus.mid)) / RING) * 100}%` : "50%"}
        place={focus && Math.cos(focus.mid) < 0 ? "left" : "right"}
        title={focus?.item.label}
        rows={focus ? [{ color: focus.item.color, label: "", value: format(focus.item.value) }] : []}
        footer={focus ? { label: "Share", value: formatShare(focus.item.share) } : null}
      />
    </div>
  );
}

/** Joins two transition strings, keeping `none` when motion is reduced. */
function reducedSafe(a: string, b: string) {
  return a === "none" ? "none" : `${a}, ${b}`;
}

// ==========================================
// 1. CARTESIAN CORE (bars + areas: bar, line, multi-area, metrics)
// ==========================================
interface CartesianSeries {
  id: string;
  label: string;
  color: string;
  values: number[];
}

function Cartesian({
  labels,
  fullLabels,
  series,
  mode,
  stacked = false,
  showGrid = true,
  showArea = true,
  height,
  formatAxis,
  formatValue,
  average,
  averageLabel = "Avg",
  tracks = false,
  totalLabel = "Total",
  tipFooter,
  ariaLabel,
  onActiveChange,
  className,
}: {
  labels: string[];
  fullLabels?: string[];
  series: CartesianSeries[];
  mode: "bars" | "area";
  stacked?: boolean;
  showGrid?: boolean;
  showArea?: boolean;
  height: number;
  formatAxis: (value: number) => string;
  formatValue: (value: number) => string;
  average?: number | null;
  averageLabel?: string;
  tracks?: boolean;
  totalLabel?: string;
  tipFooter?: (index: number) => TipFooter | null;
  ariaLabel: string;
  onActiveChange?: (index: number | null) => void;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useWidth(rootRef);
  const { ready, t } = useReveal(rootRef);
  useBlurReveal(rootRef);
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState<number | null>(null);
  const shown = useHold(active);

  useEffect(() => {
    onActiveChange?.(active);
  }, [active, onActiveChange]);

  const n = labels.length;
  const totals = labels.map((_, i) =>
    stacked
      ? sum(series.map((s) => s.values[i] ?? 0))
      : Math.max(0, ...series.map((s) => s.values[i] ?? 0)),
  );
  const { ceiling, ticks } = niceScale(Math.max(...totals, average ?? 0, 1));

  const axisWidth = Math.max(...ticks.map((tick) => formatAxis(tick).length)) * 6.4 + 14;
  const M = { t: 16, r: 10, b: 30, l: Math.max(30, axisWidth) };
  const pw = Math.max(width - M.l - M.r, 0);
  const ph = Math.max(height - M.t - M.b, 0);
  const y = (value: number) => M.t + ph - (value / ceiling) * ph;
  const band = n ? pw / n : 0;
  const xAt = (i: number) =>
    mode === "bars" ? M.l + band * (i + 0.5) : M.l + (n < 2 ? pw / 2 : (pw * i) / (n - 1));

  // Top edge of every layer. Stacked, the first series sits on top.
  const edges = series.map((s, k) =>
    labels.map((_, i) =>
      stacked ? sum(series.slice(k).map((x) => x.values[i] ?? 0)) : (s.values[i] ?? 0),
    ),
  );
  const floors = (k: number) =>
    stacked && k < series.length - 1 ? edges[k + 1]! : labels.map(() => 0);

  const step = Math.max(1, Math.ceil(36 / (mode === "bars" ? band : pw / Math.max(n - 1, 1) || 1)));
  const barWidth = clamp(band * 0.56, 6, 34);

  const onMove = (event: PointerEvent<SVGRectElement>) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect || !n) return;
    const px = event.clientX - rect.left - M.l;
    const index = mode === "bars" ? Math.floor(px / band) : Math.round(px / (pw / Math.max(n - 1, 1)));
    setActive(clamp(index, 0, n - 1));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!n) return;
    if (event.key === "ArrowRight") setActive((a) => (a === null ? 0 : Math.min(a + 1, n - 1)));
    else if (event.key === "ArrowLeft") setActive((a) => (a === null ? n - 1 : Math.max(a - 1, 0)));
    else if (event.key === "Home") setActive(0);
    else if (event.key === "End") setActive(n - 1);
    else if (event.key === "Escape") setActive(null);
    else return;
    event.preventDefault();
  };

  const index = shown ?? 0;
  const cx = xAt(index);
  const place = cx > width * 0.55 ? "left" : "right";
  const tipY =
    mode === "bars"
      ? clamp(y(totals[index] ?? 0) + 26, M.t + 40, Math.max(M.t + ph - 24, M.t + 40))
      : M.t + ph * 0.3;
  const rows: TipRow[] = series.map((s) => ({
    color: s.label ? s.color : undefined,
    label: s.label,
    value: formatValue(s.values[index] ?? 0),
  }));
  const footer =
    tipFooter?.(index) ??
    (stacked && series.length > 1 ? { label: totalLabel, value: formatValue(totals[index] ?? 0) } : null);

  const lead = series[0];
  const gridColor = "text-foreground/[0.07]";

  if (!n || !lead) {
    return <div className={cn("grid place-items-center text-sm text-muted-foreground", className)} style={{ height }}>No data yet</div>;
  }

  return (
    <div
      ref={rootRef}
      data-reveal-root
      role="group"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onBlur={() => setActive(null)}
      className={cn("relative w-full rounded-2xl", FOCUS, className)}
      style={{ height }}
    >
      {width > 0 ? (
        <svg width={width} height={height} className="absolute inset-0 overflow-visible" aria-hidden>
          <defs>
            {series.map((s, k) => (
              <linearGradient key={s.id} id={`${uid}g${k}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: s.color, stopOpacity: mode === "bars" ? 1 : 0.3 }} />
                <stop offset="100%" style={{ stopColor: s.color, stopOpacity: mode === "bars" ? 0.62 : 0.03 }} />
              </linearGradient>
            ))}
          </defs>

          {/* grid + y axis */}
          {ticks.map((tick, i) => (
            <g key={tick}>
              {showGrid || i === 0 ? (
                <line
                  x1={M.l}
                  x2={M.l + pw}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="currentColor"
                  strokeWidth={1}
                  className={i === 0 ? "text-foreground/[0.12]" : gridColor}
                />
              ) : null}
              <text
                x={M.l - 10}
                y={y(tick) + 3.5}
                textAnchor="end"
                className="fill-muted-foreground text-[10px] font-medium tabular-nums"
              >
                {formatAxis(tick)}
              </text>
            </g>
          ))}

          {mode === "bars" ? (
            <g>
              {labels.map((_, i) => {
                const value = totals[i] ?? 0;
                const h = Math.max((value / ceiling) * ph, value > 0 ? 3 : 0);
                const x = xAt(i) - barWidth / 2;
                const isActive = active === i;
                return (
                  <g key={i}>
                    {tracks ? (
                      <rect
                        x={x}
                        y={M.t}
                        width={barWidth}
                        height={ph}
                        rx={barWidth / 2}
                        className="fill-[#F7F7F6] dark:fill-background/50"
                      />
                    ) : (
                      <rect
                        x={M.l + band * i + 2}
                        y={M.t - 6}
                        width={Math.max(band - 4, 0)}
                        height={ph + 6}
                        rx={Math.min(14, band / 2)}
                        className="fill-foreground"
                        style={{ opacity: isActive ? 0.045 : 0, transition: t("opacity", 500) }}
                      />
                    )}
                    <path
                      d={barPath(x, y(value), barWidth, h, Math.min(barWidth / 2, 10), Math.min(barWidth / 2, 5))}
                      fill={`url(#${uid}g0)`}
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "50% 100%",
                        transform: ready ? "scaleY(1)" : "scaleY(0)",
                        opacity: active !== null && !isActive ? 0.42 : 1,
                        transition: reducedSafe(t("transform", 800, i * 28), t("opacity", 500)),
                      }}
                    />
                  </g>
                );
              })}
            </g>
          ) : n > 1 ? (
            <g>
              {series.map((s, k) => {
                const top: Point[] = edges[k]!.map((value, i) => [xAt(i), y(value)]);
                const floor: Point[] = floors(k).map((value, i) => [xAt(i), y(value)]);
                const area = `${curvePath(top)} L ${floor[n - 1]![0]} ${floor[n - 1]![1]} ${curveSegments([...floor].reverse())} Z`;
                const first = k === 0;
                const draw = 1200;
                return (
                  <g key={s.id}>
                    {showArea || stacked ? (
                      <path
                        d={area}
                        fill={first || !stacked ? `url(#${uid}g${k})` : s.color}
                        style={{
                          opacity: ready ? (first || !stacked ? 1 : 0.9) : 0,
                          transition: t("opacity", 900, 250 + (series.length - k) * 90),
                        }}
                      />
                    ) : null}
                    <path
                      d={curvePath(top)}
                      fill="none"
                      pathLength={1}
                      strokeWidth={first ? 2.25 : 1.25}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        stroke: s.color,
                        strokeDasharray: 1,
                        strokeDashoffset: ready ? 0 : 1,
                        opacity: ready ? (first ? 1 : 0.7) : 0,
                        transition: reducedSafe(t("stroke-dashoffset", draw, k * 90), t("opacity", 200, k * 90)),
                      }}
                    />
                  </g>
                );
              })}
            </g>
          ) : null}

          {average != null ? (
            <g style={{ opacity: ready ? 1 : 0, transition: t("opacity", 600, 700) }}>
              <line
                x1={M.l}
                x2={M.l + pw}
                y1={y(average)}
                y2={y(average)}
                stroke="currentColor"
                strokeDasharray="4 5"
                className="text-foreground/30"
              />
              <text
                x={M.l + pw}
                y={y(average) - 6}
                textAnchor="end"
                className="fill-muted-foreground text-[10px] font-medium"
              >
                {averageLabel} {formatAxis(average)}
              </text>
            </g>
          ) : null}

          {/* x axis */}
          {labels.map((label, i) =>
            i % step === 0 ? (
              <text
                key={i}
                x={xAt(i)}
                y={height - 8}
                textAnchor="middle"
                className={cn(
                  "text-[10px] font-medium transition-[fill] duration-500",
                  active === i ? "fill-foreground" : "fill-muted-foreground",
                )}
              >
                {label}
              </text>
            ) : null,
          )}

          {/* crosshair + dots (areas) */}
          {mode === "area" && n > 1 ? (
            <g
              style={{
                transform: `translate(${cx}px, 0px)`,
                opacity: active !== null ? 1 : 0,
                transition: reducedSafe(t("transform", 220), "opacity 180ms ease"),
              }}
            >
              <line
                x1={0}
                x2={0}
                y1={M.t}
                y2={M.t + ph}
                stroke="currentColor"
                strokeDasharray="3 4"
                className="text-foreground/25"
              />
              {series.map((s, k) => (
                <circle
                  key={s.id}
                  cx={0}
                  cy={0}
                  r={4.5}
                  strokeWidth={2}
                  className="fill-card"
                  style={{
                    stroke: s.color,
                    transform: `translateY(${y(edges[k]![index] ?? 0)}px)`,
                    transition: t("transform", 220),
                  }}
                />
              ))}
            </g>
          ) : null}

          <rect
            x={M.l}
            y={0}
            width={pw}
            height={height}
            fill="transparent"
            className="touch-pan-y"
            onPointerMove={onMove}
            onPointerDown={onMove}
            onPointerLeave={() => setActive(null)}
          />
        </svg>
      ) : null}

      {width > 0 ? (
        <Tooltip
          open={active !== null}
          x={cx}
          y={tipY}
          place={place}
          title={fullLabels?.[index] ?? labels[index]}
          rows={rows}
          footer={footer}
        />
      ) : null}
      <span className="sr-only" aria-live="polite">
        {active !== null
          ? `${fullLabels?.[active] ?? labels[active]}: ${rows.map((row) => `${row.label} ${row.value}`.trim()).join(", ")}`
          : ""}
      </span>
    </div>
  );
}

// ==========================================
// 2. BAR + LINE (single series)
// ==========================================
function singleSeries(data: ChartDataPoint[], color: string): CartesianSeries[] {
  return [{ id: "value", label: "", color, values: data.map((d) => d.value) }];
}

// ==========================================
// 3. PIE / DONUT (+ chip legend)
// ==========================================
function CircularChart({
  items,
  kind,
  prefix,
  suffix,
  height,
  className,
}: {
  items: ShareItem[];
  kind: "pie" | "donut";
  prefix: string;
  suffix: string;
  height: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);
  const [active, setActive] = useState<string | null>(null);
  const format = (value: number) => `${prefix}${numberFormat.format(value)}${suffix}`;
  const focus = items.find((item) => item.key === active);

  return (
    <div
      ref={ref}
      data-reveal-root
      className={cn("flex w-full flex-col items-center justify-center gap-5", className)}
      style={{ minHeight: height }}
    >
      <Ring
        items={items}
        thickness={kind === "pie" ? RING : 40}
        active={active}
        onActive={setActive}
        format={format}
        className="w-full"
        style={{ maxWidth: Math.max(height - 56, 120) }}
      >
        {kind === "donut" ? (
          <RingCenter
            value={format(focus ? focus.value : sum(items.map((item) => item.value)))}
            caption={focus ? focus.label : "total"}
            swapKey={active}
          />
        ) : null}
      </Ring>
      <div data-reveal className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs">
        {items.map((item) => (
          <span
            key={item.key}
            tabIndex={0}
            onPointerEnter={() => setActive(item.key)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(item.key)}
            onBlur={() => setActive(null)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-1.5 py-0.5 text-muted-foreground transition-[opacity,color] duration-500",
              FOCUS,
              active === item.key && "text-foreground",
              active !== null && active !== item.key && "opacity-55",
            )}
          >
            <span className="size-2 rounded-full" style={{ background: item.color }} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 4. DONUT + LEGEND (wide card: donut left, legend right)
// ==========================================
function DonutLegendChart({
  items,
  prefix,
  suffix,
  centerLabel,
  hoverLabel,
  showTotal,
  title,
  caption,
  className,
}: {
  items: ShareItem[];
  prefix: string;
  suffix: string;
  centerLabel: string;
  hoverLabel?: string;
  showTotal: boolean;
  title?: string;
  caption?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);
  const [active, setActive] = useState<string | null>(null);

  const format = (value: number) => `${prefix}${numberFormat.format(value)}${suffix}`;
  const focus = items.find((item) => item.key === active);
  const largest = items.reduce<ShareItem | undefined>((a, b) => (!a || b.value > a.value ? b : a), undefined);

  const centerValue = focus
    ? format(focus.value)
    : showTotal
      ? format(sum(items.map((item) => item.value)))
      : largest
        ? format(largest.value)
        : "";
  const centerCaption = focus ? (hoverLabel ?? focus.label) : centerLabel;

  return (
    <div ref={ref} data-reveal-root className={cn("@container w-full", className)}>
      {title || caption ? (
        <div data-reveal className="mb-5">
          {title ? <h3 className="text-base font-semibold tracking-tight">{title}</h3> : null}
          {caption ? <p className="mt-0.5 text-sm text-muted-foreground">{caption}</p> : null}
        </div>
      ) : null}

      <div className="flex flex-col items-stretch gap-6 @md:flex-row @md:items-center @md:gap-10">
        <Ring
          items={items}
          active={active}
          onActive={setActive}
          format={format}
          className="max-w-[15rem] shrink-0 @md:mx-0 @md:w-60"
        >
          <RingCenter value={centerValue} caption={centerCaption} swapKey={active} />
        </Ring>
        <LegendList items={items} active={active} onActive={setActive} format={format} className="min-w-0 flex-1" />
      </div>
    </div>
  );
}

// ==========================================
// 5. STACKED BAR
// ==========================================
function StackedBarChart({
  items,
  prefix,
  suffix,
  className,
}: {
  items: ShareItem[];
  prefix: string;
  suffix: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(ref);
  useBlurReveal(ref);
  const [active, setActive] = useState<string | null>(null);
  const shown = useHold(active);
  const format = (value: number) => `${prefix}${numberFormat.format(value)}${suffix}`;

  let start = 0;
  const segments = items
    .filter((item) => item.value > 0)
    .map((item) => {
      const from = start;
      start += item.share;
      return { item, mid: from + item.share / 2 };
    });
  const focus = segments.find((segment) => segment.item.key === shown);

  return (
    <div ref={ref} data-reveal-root className={cn("w-full", className)}>
      <div className="relative">
        <div
          role="img"
          aria-label={items.map((item) => `${item.label} ${format(item.value)}`).join(", ")}
          className="flex h-10 gap-1"
        >
          {segments.map(({ item }, i) => (
            <div
              key={item.key}
              tabIndex={0}
              onPointerEnter={() => setActive(item.key)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(item.key)}
              onBlur={() => setActive(null)}
              className={cn("min-w-1.5 origin-left cursor-pointer rounded-full", FOCUS)}
              style={{
                flex: `${item.value} 1 0%`,
                background: item.color,
                transform: ready ? "scaleX(1)" : "scaleX(0)",
                opacity: active !== null && active !== item.key ? 0.4 : 1,
                transition: reducedSafe(t("transform", 900, i * 80), t("opacity", 500)),
              }}
            />
          ))}
        </div>
        <Tooltip
          open={active !== null}
          x={focus ? `clamp(4.5rem, ${focus.mid * 100}%, calc(100% - 4.5rem))` : "50%"}
          y={0}
          place="top"
          title={focus?.item.label}
          rows={focus ? [{ color: focus.item.color, label: "", value: format(focus.item.value) }] : []}
          footer={focus ? { label: "Share", value: formatShare(focus.item.share) } : null}
        />
      </div>
      <LegendList items={items} active={active} onActive={setActive} format={format} showShare={suffix !== "%"} className="mt-5" />
    </div>
  );
}

// ==========================================
// 6. TRAFFIC SOURCES & VISITORS BY COUNTRY
// ==========================================
const GAUGE_TICKS = 44;
const BARCODE_BARS = 60;

function unitRange(keys: string[], key: string) {
  const first = keys.indexOf(key);
  const last = keys.lastIndexOf(key);
  return first < 0 ? null : { first, last, mid: (first + last + 1) / 2 };
}

function TickGauge({
  items,
  active,
  onActive,
  format,
  total,
  caption,
}: {
  items: ShareItem[];
  active: string | null;
  onActive: (key: string | null) => void;
  format: (value: number) => string;
  total: string;
  caption: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(ref);
  const shown = useHold(active);
  const keys = allocateUnits(items, GAUGE_TICKS);
  const colors = new Map(items.map((item) => [item.key, item.color]));
  const W = 320;
  const H = 176;
  const cx = W / 2;
  const cy = 160;
  const r0 = 110;
  const r1 = 146;
  const angleOf = (unit: number) => Math.PI - (unit / GAUGE_TICKS) * Math.PI;
  const focus = items.find((item) => item.key === shown);
  const range = focus ? unitRange(keys, focus.key) : null;
  const tipAngle = range ? angleOf(range.mid) : Math.PI / 2;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-sm">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label={`${total} ${caption}`}>
        {keys.map((key, i) => {
          const a = angleOf(i + 0.5);
          const lit = active === key;
          const inner = lit ? r0 - 4 : r0;
          const line = (radius: number) => [cx + radius * Math.cos(a), cy - radius * Math.sin(a)] as const;
          const [x0, y0] = line(inner);
          const [x1, y1] = line(r1);
          return (
            <g key={i}>
              <line
                x1={x0}
                y1={y0}
                x2={x1}
                y2={y1}
                strokeWidth={4}
                strokeLinecap="round"
                style={{
                  stroke: colors.get(key),
                  opacity: ready ? (active !== null && !lit ? 0.22 : 1) : 0,
                  transition: reducedSafe(t("opacity", 500, i * 14), "stroke-width 300ms ease"),
                }}
              />
              <line
                x1={x0}
                y1={y0}
                x2={x1}
                y2={y1}
                strokeWidth={12}
                stroke="transparent"
                className="cursor-pointer"
                onPointerEnter={() => onActive(key)}
                onPointerLeave={() => onActive(null)}
              />
            </g>
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center">
        <div className="text-3xl font-semibold tracking-tight tabular-nums">{total}</div>
        <div className="text-xs text-muted-foreground">{caption}</div>
      </div>
      <Tooltip
        open={active !== null}
        x={`${((cx + (r1 + 4) * Math.cos(tipAngle)) / W) * 100}%`}
        y={`${((cy - (r1 + 4) * Math.sin(tipAngle)) / H) * 100}%`}
        place="top"
        title={focus?.label}
        rows={focus ? [{ color: focus.color, label: "", value: format(focus.value) }] : []}
        footer={focus ? { label: "Share", value: formatShare(focus.share) } : null}
      />
    </div>
  );
}

function Barcode({
  items,
  active,
  onActive,
  format,
}: {
  items: ShareItem[];
  active: string | null;
  onActive: (key: string | null) => void;
  format: (value: number) => string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(ref);
  const shown = useHold(active);
  const keys = allocateUnits(items, BARCODE_BARS);
  const colors = new Map(items.map((item) => [item.key, item.color]));
  const focus = items.find((item) => item.key === shown);
  const range = focus ? unitRange(keys, focus.key) : null;

  return (
    <div ref={ref} className="relative">
      <div className="flex h-16 items-stretch gap-[3px]" role="img" aria-label="Share of visitors by country">
        {keys.map((key, i) => (
          <div
            key={i}
            onPointerEnter={() => onActive(key)}
            onPointerLeave={() => onActive(null)}
            className="flex-1 origin-bottom cursor-pointer rounded-full"
            style={{
              background: colors.get(key),
              transform: ready ? "scaleY(1)" : "scaleY(0.15)",
              opacity: ready ? (active !== null && active !== key ? 0.25 : 1) : 0,
              transition: reducedSafe(t("transform", 800, i * 12), t("opacity", 500, active === null ? i * 12 : 0)),
            }}
          />
        ))}
      </div>
      <Tooltip
        open={active !== null}
        x={range ? `clamp(4.5rem, ${(range.mid / BARCODE_BARS) * 100}%, calc(100% - 4.5rem))` : "50%"}
        y={0}
        place="top"
        title={focus?.label}
        rows={focus ? [{ color: focus.color, label: "", value: format(focus.value) }] : []}
        footer={focus ? { label: "Share", value: formatShare(focus.share) } : null}
      />
    </div>
  );
}

function ConversionRate({ signUps, visits, noun }: { signUps: number; visits: number; noun: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(ref);
  const rate = visits > 0 ? signUps / visits : 0;
  return (
    <div ref={ref} data-reveal className={cn("mt-5 rounded-[1.25rem] p-4", WELL)}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium">{noun} to sign-up</span>
        <span className="text-lg font-semibold tabular-nums">
          {rate === 0 ? "0%" : `${(rate * 100).toFixed(rate < 0.1 ? 1 : 0)}%`}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-foreground/[0.07]">
        <div
          className="h-full origin-left rounded-full bg-primary"
          style={{
            width: `${clamp(rate, 0, 1) * 100}%`,
            transform: ready ? "scaleX(1)" : "scaleX(0)",
            transition: t("transform", 1000, 300),
          }}
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {numberFormat.format(signUps)} sign-ups from {numberFormat.format(visits)} visits
      </p>
    </div>
  );
}

export interface TrafficSourcesChartProps {
  data?: ChartDataPoint[];
  title?: string;
  caption?: string;
  signUps?: number;
  showConversionRate?: boolean;
  className?: string;
  colors?: string[];
  color?: string;
  unitLabel?: string;
  pluralUnitLabel?: string;
  href?: string;
}

export function TrafficSourcesChart({
  data = [
    { label: "Direct", value: 3420 },
    { label: "Google Search", value: 2180 },
    { label: "GitHub", value: 1450 },
    { label: "Twitter / X", value: 890 },
    { label: "LinkedIn", value: 430 },
  ],
  title = "Traffic sources",
  caption = "Today",
  signUps = 412,
  showConversionRate = true,
  className,
  colors,
  color = "var(--primary)",
  unitLabel = "visit",
  pluralUnitLabel = "visits",
  href,
}: TrafficSourcesChartProps) {
  const [active, setActive] = useState<string | null>(null);
  const items = makeShares(data, getThemeColor(color), colors, true);
  const total = sum(items.map((item) => item.value));
  const format = (value: number) => `${numberFormat.format(value)} ${value === 1 ? unitLabel : pluralUnitLabel}`;

  return (
    <ChartCard title={title} caption={caption} href={href} className={className}>
      <TickGauge
        items={items}
        active={active}
        onActive={setActive}
        format={format}
        total={numberFormat.format(total)}
        caption={total === 1 ? unitLabel : pluralUnitLabel}
      />
      <LegendList
        items={items}
        active={active}
        onActive={setActive}
        format={(value) => numberFormat.format(value)}
        showShare
        className="mt-6"
      />
      {showConversionRate ? (
        <ConversionRate signUps={signUps} visits={total} noun={unitLabel.charAt(0).toUpperCase() + unitLabel.slice(1)} />
      ) : null}
    </ChartCard>
  );
}

export interface VisitorsByCountryChartProps {
  data?: ChartDataPoint[];
  title?: string;
  caption?: string;
  className?: string;
  colors?: string[];
  color?: string;
  showCodes?: boolean;
  href?: string;
}

export function VisitorsByCountryChart({
  data = [
    { label: "United States", value: 4250, code: "US" },
    { label: "Germany", value: 1820, code: "DE" },
    { label: "United Kingdom", value: 1340, code: "GB" },
    { label: "India", value: 980, code: "IN" },
    { label: "Canada", value: 650, code: "CA" },
    { label: "France", value: 420, code: "FR" },
  ],
  title = "Visitors by country",
  caption = "Today",
  className,
  colors,
  color = "var(--primary)",
  showCodes = true,
  href,
}: VisitorsByCountryChartProps) {
  const [active, setActive] = useState<string | null>(null);
  const items = makeShares(data, getThemeColor(color), colors, true).map((item) =>
    showCodes ? item : { ...item, code: undefined },
  );
  const format = (value: number) => `${numberFormat.format(value)} ${value === 1 ? "visit" : "visits"}`;

  return (
    <ChartCard title={title} caption={caption} href={href} className={className}>
      <Barcode items={items} active={active} onActive={setActive} format={format} />
      <LegendList
        items={items}
        active={active}
        onActive={setActive}
        format={(value) => numberFormat.format(value)}
        showShare
        className="mt-6"
      />
    </ChartCard>
  );
}

// ==========================================
// 7. METRICS OVERVIEW (tabs, columns / spline, total + average)
// ==========================================
export const defaultOverviewMetrics: MetricTabItem[] = [
  {
    id: "users",
    label: "New users",
    icon: <UserPlusIcon className="size-4" />,
    change: 9.1,
    points: [
      { label: "Jan", shortLabel: "J", fullLabel: "January", value: 850 },
      { label: "Feb", shortLabel: "F", fullLabel: "February", value: 940 },
      { label: "Mar", shortLabel: "M", fullLabel: "March", value: 1050 },
      { label: "Apr", shortLabel: "A", fullLabel: "April", value: 1000 },
      { label: "May", shortLabel: "M", fullLabel: "May", value: 1120 },
      { label: "Jun", shortLabel: "J", fullLabel: "June", value: 1200 },
      { label: "Jul", shortLabel: "J", fullLabel: "July", value: 1180 },
      { label: "Aug", shortLabel: "A", fullLabel: "August", value: 1280 },
      { label: "Sep", shortLabel: "S", fullLabel: "September", value: 1094 },
    ],
  },
  {
    id: "posts",
    label: "Posts",
    icon: <PenLineIcon className="size-4" />,
    change: 5.6,
    points: [
      { label: "Jan", shortLabel: "J", fullLabel: "January", value: 110 },
      { label: "Feb", shortLabel: "F", fullLabel: "February", value: 125 },
      { label: "Mar", shortLabel: "M", fullLabel: "March", value: 130 },
      { label: "Apr", shortLabel: "A", fullLabel: "April", value: 120 },
      { label: "May", shortLabel: "M", fullLabel: "May", value: 140 },
      { label: "Jun", shortLabel: "J", fullLabel: "June", value: 150 },
      { label: "Jul", shortLabel: "J", fullLabel: "July", value: 145 },
      { label: "Aug", shortLabel: "A", fullLabel: "August", value: 160 },
      { label: "Sep", shortLabel: "S", fullLabel: "September", value: 149 },
    ],
  },
  {
    id: "messages",
    label: "Messages",
    icon: <MailIcon className="size-4" />,
    change: 4.4,
    points: [
      { label: "Jan", shortLabel: "J", fullLabel: "January", value: 420 },
      { label: "Feb", shortLabel: "F", fullLabel: "February", value: 460 },
      { label: "Mar", shortLabel: "M", fullLabel: "March", value: 490 },
      { label: "Apr", shortLabel: "A", fullLabel: "April", value: 470 },
      { label: "May", shortLabel: "M", fullLabel: "May", value: 520 },
      { label: "Jun", shortLabel: "J", fullLabel: "June", value: 580 },
      { label: "Jul", shortLabel: "J", fullLabel: "July", value: 550 },
      { label: "Aug", shortLabel: "A", fullLabel: "August", value: 610 },
      { label: "Sep", shortLabel: "S", fullLabel: "September", value: 571 },
    ],
  },
  {
    id: "revenue",
    label: "Revenue",
    icon: <WalletIcon className="size-4" />,
    currency: "USD",
    change: 7.7,
    points: [
      { label: "Jan", shortLabel: "J", fullLabel: "January", value: 52000 },
      { label: "Feb", shortLabel: "F", fullLabel: "February", value: 58000 },
      { label: "Mar", shortLabel: "M", fullLabel: "March", value: 64000 },
      { label: "Apr", shortLabel: "A", fullLabel: "April", value: 61000 },
      { label: "May", shortLabel: "M", fullLabel: "May", value: 69000 },
      { label: "Jun", shortLabel: "J", fullLabel: "June", value: 74000 },
      { label: "Jul", shortLabel: "J", fullLabel: "July", value: 71000 },
      { label: "Aug", shortLabel: "A", fullLabel: "August", value: 82000 },
      { label: "Sep", shortLabel: "S", fullLabel: "September", value: 77400 },
    ],
  },
];

export interface MetricsOverviewChartProps {
  metrics?: MetricTabItem[];
  title?: string;
  compareCaption?: string;
  periodLabel?: string;
  className?: string;
  defaultMetricId?: string;
  color?: string;
}

export function MetricsOverviewChart({
  metrics = defaultOverviewMetrics,
  title = "This year by month",
  compareCaption = "vs last month",
  periodLabel = "a month",
  className,
  defaultMetricId,
  color = "var(--primary)",
}: MetricsOverviewChartProps) {
  const base = getThemeColor(color);
  const [metricId, setMetricId] = useState(defaultMetricId ?? metrics[0]?.id ?? "");
  const [view, setView] = useState<"columns" | "spline">("columns");
  const metric = metrics.find((m) => m.id === metricId) ?? metrics[0];
  if (!metric) return null;

  const points = metric.points;
  const values = points.map((p) => p.value);
  const current = values[values.length - 1] ?? 0;
  const previous = values[values.length - 2];
  const change =
    metric.change !== undefined
      ? metric.change
      : previous
        ? ((current - previous) / previous) * 100
        : null;
  const average = values.length ? sum(values) / values.length : 0;
  const money = metric.currency;
  const format = (value: number) => (money ? formatMoney(value, money) : numberFormat.format(Math.round(value)));
  const formatAxis = (value: number) =>
    money ? formatMoney(value, money, true) : value >= 10000 ? compactFormat.format(value) : wholeFormat.format(value);

  const series: CartesianSeries[] = [{ id: metric.id, label: metric.label, color: base, values }];
  const labels = points.map((p) => p.shortLabel ?? p.label);
  const fullLabels = points.map((p) => p.fullLabel ?? p.label);
  const tipFooter = (i: number): TipFooter | null => {
    const before = values[i - 1];
    if (i === 0 || !before) return null;
    const delta = ((values[i]! - before) / before) * 100;
    return { label: "vs previous", value: formatChange(delta), tone: delta > 0 ? "up" : delta < 0 ? "down" : "flat" };
  };

  return (
    <ChartCard
      title={title}
      swapKey={`${metricId}-${view}`}
      className={className}
      action={
        <SegmentedTabs
          kind="switch"
          label="Chart style"
          value={view}
          onChange={(id) => setView(id === "spline" ? "spline" : "columns")}
          options={[
            { id: "columns", label: "Columns", icon: <ChartColumnBigIcon className="size-4" /> },
            { id: "spline", label: "Trend", icon: <ChartSplineIcon className="size-4" /> },
          ]}
        />
      }
    >
      <div data-reveal className="-mt-1 mb-5">
        <SegmentedTabs
          label="Metric"
          value={metric.id}
          onChange={setMetricId}
          options={metrics.map((m) => ({ id: m.id, label: m.label, icon: m.icon }))}
        />
      </div>

      <div data-swap className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-4xl font-semibold tracking-tight tabular-nums">{format(current)}</span>
        {change !== null ? <DeltaBadge change={change} /> : null}
        <span className="text-sm text-muted-foreground">{compareCaption}</span>
      </div>

      <div data-swap className="mt-6">
        <Cartesian
          key={`${metric.id}-${view}`}
          labels={labels}
          fullLabels={fullLabels}
          series={series}
          mode={view === "columns" ? "bars" : "area"}
          tracks={view === "columns"}
          height={260}
          average={average}
          averageLabel="Avg"
          formatAxis={formatAxis}
          formatValue={format}
          tipFooter={tipFooter}
          ariaLabel={`${metric.label} by period`}
        />
      </div>

      <div data-swap className="mt-6 grid grid-cols-2 gap-3">
        <div className={cn("rounded-[1.25rem] p-4", WELL)}>
          <div className="text-xs text-muted-foreground">Total</div>
          <div className="mt-1 text-lg font-semibold tabular-nums">{format(sum(values))}</div>
        </div>
        <div className={cn("rounded-[1.25rem] p-4", WELL)}>
          <div className="text-xs text-muted-foreground">Average</div>
          <div className="mt-1 text-lg font-semibold tabular-nums">
            {format(average)} <span className="text-xs font-normal text-muted-foreground">{periodLabel}</span>
          </div>
        </div>
      </div>
    </ChartCard>
  );
}

// ==========================================
// 8. MULTI AREA (stacked series, toggleable legend)
// ==========================================
function SeriesToggle({
  series,
  hidden,
  onToggle,
}: {
  series: CartesianSeries[];
  hidden: string[];
  onToggle: (id: string) => void;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  return (
    <div {...containerProps} className="relative -mx-2 mt-5 flex flex-wrap gap-1">
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.05] opacity-0"
      />
      {series.map((s) => {
        const off = hidden.includes(s.id);
        return (
          <button
            key={s.id}
            type="button"
            data-pill
            aria-pressed={!off}
            onClick={() => onToggle(s.id)}
            className={cn(
              "relative z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-[opacity,color] duration-500",
              FOCUS,
              off ? "text-muted-foreground opacity-50" : "text-foreground",
            )}
          >
            <span className="size-2.5 rounded-full" style={{ background: s.color }} />
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

function MultiAreaChart({
  labels,
  series,
  base,
  prefix,
  suffix,
  height,
  showGrid,
  title,
  caption,
  className,
}: {
  labels: string[];
  series: ChartSeries[];
  base: string;
  prefix: string;
  suffix: string;
  height: number;
  showGrid: boolean;
  title?: string;
  caption?: string;
  className?: string;
}) {
  const [hidden, setHidden] = useState<string[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const all: CartesianSeries[] = series.map((s, i) => ({
    id: s.id ?? `${s.label}-${i}`,
    label: s.label,
    color: seriesColor(s, i, base),
    values: s.values,
  }));
  const visible = all.filter((s) => !hidden.includes(s.id));
  const format = (value: number) => `${prefix}${numberFormat.format(value)}${suffix}`;
  const formatAxis = (value: number) => `${prefix}${compactFormat.format(value)}${suffix}`;

  const index = hover ?? labels.length - 1;
  const total = sum(visible.map((s) => s.values[index] ?? 0));

  const toggle = (id: string) =>
    setHidden((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : visible.length > 1 ? [...prev, id] : prev,
    );

  return (
    <ChartCard className={className}>
      <div data-reveal className="flex flex-wrap items-baseline gap-x-2">
        {title ? <h3 className="text-base font-semibold tracking-tight">{title}</h3> : null}
        {caption ? <span className="text-sm text-muted-foreground">· {caption}</span> : null}
      </div>
      <Readout value={format(total)} caption={labels[index] ?? ""} />
      <Cartesian
        labels={labels}
        series={visible}
        mode="area"
        stacked
        showGrid={showGrid}
        height={height}
        formatAxis={formatAxis}
        formatValue={format}
        ariaLabel={title ?? "Stacked area chart"}
        onActiveChange={setHover}
        className="mt-4"
      />
      <SeriesToggle series={all} hidden={hidden} onToggle={toggle} />
    </ChartCard>
  );
}

/** The big figure above an area chart: it reads out the hovered point, or the latest one. */
function Readout({ value, caption }: { value: string; caption: string }) {
  return (
    <div data-reveal className="mt-2">
      <div className="text-4xl font-semibold tracking-tight tabular-nums">{value}</div>
      <div className="mt-0.5 text-sm text-muted-foreground">{caption}</div>
    </div>
  );
}

// ==========================================
// 9. RADAR (tabbed versions, dashed baseline, summary)
// ==========================================
const RADAR_W = 380;
const RADAR_H = 300;

function RadarChart({
  labels,
  series,
  baseline,
  base,
  title,
  caption,
  className,
}: {
  labels: string[];
  series: ChartSeries[];
  baseline?: ChartSeries;
  base: string;
  title?: string;
  caption?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(ref);
  const uid = useId().replace(/:/g, "");
  const entries = series.map((s, i) => ({ ...s, id: s.id ?? `${s.label}-${i}` }));
  // Opens on the last series: versions run oldest to newest, and the newest is the one under review.
  const [selected, setSelected] = useState(entries[entries.length - 1]?.id ?? "");
  const [axis, setAxis] = useState<number | null>(null);
  const shownAxis = useHold(axis);
  const current = entries.find((s) => s.id === selected) ?? entries[0];
  const n = labels.length;

  const target = ready && current ? labels.map((_, i) => current.values[i] ?? 0) : labels.map(() => 0);
  const values = useTween(target, 900);

  if (!current || n < 3) return null;

  const cx = RADAR_W / 2;
  const cy = 152;
  const R = 100;
  const allValues = [...entries.flatMap((s) => s.values), ...(baseline?.values ?? [])];
  const top = Math.max(...allValues, 1) <= 100 ? 100 : niceScale(Math.max(...allValues)).ceiling;
  const angle = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / n;
  const at = (i: number, radius: number): Point => [cx + radius * Math.cos(angle(i)), cy + radius * Math.sin(angle(i))];
  const polygon = (radii: number[]) => radii.map((r, i) => at(i, r).join(",")).join(" ");
  const levels = [0.25, 0.5, 0.75, 1];

  const scale = (value: number) => (value / top) * R;
  const baseValues = baseline ? labels.map((_, i) => baseline.values[i] ?? 0) : null;
  const currentValues = labels.map((_, i) => current.values[i] ?? 0);
  const avg = sum(currentValues) / n;
  const baseAvg = baseValues ? sum(baseValues) / n : null;
  const deltas = baseValues ? currentValues.map((v, i) => v - baseValues[i]!) : null;
  const below = deltas
    ? deltas.map((d, i) => ({ d, label: labels[i]! })).filter((x) => x.d < 0).sort((a, b) => a.d - b.d)
    : [];
  const baseLabel = baseline?.label ?? "baseline";
  const signed = (n2: number) => `${n2 > 0 ? "+" : n2 < 0 ? "−" : ""}${numberFormat.format(Math.abs(Math.round(n2 * 10) / 10))}`;
  const mainColor = current.color ? getThemeColor(current.color) : base;

  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const k = RADAR_W / rect.width;
    const px = (event.clientX - rect.left) * k - cx;
    const py = (event.clientY - rect.top) * k - cy;
    if (Math.hypot(px, py) > R * 1.4) return setAxis(null);
    const turn = (Math.atan2(py, px) + Math.PI / 2 + 2 * Math.PI) % (2 * Math.PI);
    setAxis(Math.round(turn / ((2 * Math.PI) / n)) % n);
  };

  const hoverIndex = shownAxis ?? 0;
  const [vx, vy] = at(hoverIndex, scale(currentValues[hoverIndex] ?? 0));
  const hoverDelta = deltas?.[hoverIndex];

  return (
    <ChartCard title={title} caption={caption} swapKey={selected} className={className}>
      <div data-reveal className="-mt-1 mb-4">
        <SegmentedTabs
          label="Version"
          value={current.id}
          onChange={setSelected}
          options={entries.map((s) => ({ id: s.id, label: s.label }))}
        />
      </div>

      <div ref={ref} className="relative mx-auto w-full max-w-md">
        <svg
          viewBox={`0 0 ${RADAR_W} ${RADAR_H}`}
          className="w-full overflow-visible"
          role="img"
          aria-label={`${title ?? "Radar"}: ${labels.map((l, i) => `${l} ${currentValues[i]}`).join(", ")}`}
          onPointerMove={onMove}
          onPointerLeave={() => setAxis(null)}
        >
          <defs>
            <radialGradient id={`${uid}f`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" style={{ stopColor: mainColor, stopOpacity: 0.05 }} />
              <stop offset="100%" style={{ stopColor: mainColor, stopOpacity: 0.26 }} />
            </radialGradient>
          </defs>

          {levels.map((level) => (
            <polygon
              key={level}
              points={polygon(labels.map(() => R * level))}
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
              className="text-foreground/[0.09]"
            />
          ))}
          {labels.map((_, i) => {
            const [x, y] = at(i, R);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke="currentColor"
                className={axis === i ? "text-foreground/25" : "text-foreground/[0.09]"}
                style={{ transition: "color 300ms ease" }}
              />
            );
          })}

          {baseValues ? (
            <polygon
              points={polygon(baseValues.map(scale))}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              strokeLinejoin="round"
              className="text-muted-foreground"
              style={{ opacity: ready ? 0.8 : 0, transition: t("opacity", 800, 300) }}
            />
          ) : null}

          <polygon
            points={polygon(values.map(scale))}
            fill={`url(#${uid}f)`}
            strokeWidth={2.25}
            strokeLinejoin="round"
            style={{ stroke: mainColor }}
          />

          {labels.map((_, i) => {
            const [x, y] = at(i, scale(values[i] ?? 0));
            const behind = deltas ? deltas[i]! < 0 : false;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={axis === i ? 6 : 4}
                strokeWidth={2}
                className={cn("stroke-card", behind ? "fill-rose-500" : undefined)}
                style={{
                  fill: behind ? undefined : mainColor,
                  opacity: ready ? 1 : 0,
                  transition: reducedSafe(t("r", 250), t("opacity", 600, 500)),
                }}
              />
            );
          })}

          {labels.map((label, i) => {
            const [x, y] = at(i, R + 16);
            const cos = Math.cos(angle(i));
            const sin = Math.sin(angle(i));
            return (
              <text
                key={label}
                x={x}
                y={y + (sin < -0.5 ? -2 : sin > 0.5 ? 12 : 4)}
                textAnchor={cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle"}
                className="text-[12px]"
                style={{ opacity: ready ? 1 : 0, transition: t("opacity", 600, 200 + i * 60) }}
              >
                <tspan className={cn("transition-[fill] duration-500", axis === i ? "fill-foreground" : "fill-muted-foreground")}>
                  {label}
                </tspan>
                <tspan dx={5} className="fill-foreground font-semibold tabular-nums">
                  {currentValues[i]}
                </tspan>
              </text>
            );
          })}
        </svg>
        <Tooltip
          open={axis !== null}
          x={`${(vx / RADAR_W) * 100}%`}
          y={`${(vy / RADAR_H) * 100}%`}
          place={vx < cx ? "left" : "right"}
          title={labels[hoverIndex]}
          rows={[
            { color: mainColor, label: current.label, value: String(currentValues[hoverIndex] ?? 0) },
            ...(baseValues
              ? [{ color: "var(--muted-foreground)", label: baseLabel, value: String(baseValues[hoverIndex] ?? 0) }]
              : []),
          ]}
          footer={
            hoverDelta === undefined
              ? null
              : {
                  label: "Difference",
                  value: signed(hoverDelta),
                  tone: hoverDelta > 0 ? "up" : hoverDelta < 0 ? "down" : "flat",
                }
          }
        />
      </div>

      <div data-swap className="mt-6">
        <p className="text-xs text-muted-foreground">Average across all axes</p>
        <div className="mt-3 grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span
                className="h-3 w-4 rounded-[5px]"
                style={{ background: mix(mainColor, 18), boxShadow: `inset 0 0 0 2px ${mainColor}` }}
              />
              {current.label}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="text-3xl font-semibold tracking-tight tabular-nums">{avg.toFixed(1)}</span>
              {baseAvg !== null ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
                    avg - baseAvg < 0
                      ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                      : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                  )}
                >
                  {signed(avg - baseAvg)}
                </span>
              ) : null}
            </div>
          </div>
          {baseAvg !== null ? (
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden className="text-muted-foreground">
                  <rect x="1" y="1" width="14" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" />
                </svg>
                {baseLabel}
              </div>
              <div className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
                {baseAvg.toFixed(1)}
              </div>
            </div>
          ) : null}
        </div>

        {baseValues ? (
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            {below.length ? (
              <>
                <span className="text-muted-foreground">Below {baseLabel}</span>
                {below.slice(0, 2).map((x) => (
                  <span
                    key={x.label}
                    className="rounded-full bg-rose-500/10 px-2.5 py-1 font-medium tabular-nums text-rose-600 dark:text-rose-400"
                  >
                    {x.label} {signed(x.d)}
                  </span>
                ))}
                {below.length > 2 ? (
                  <span className={cn("rounded-full px-2.5 py-1 font-medium tabular-nums text-muted-foreground", WELL)}>
                    +{below.length - 2}
                  </span>
                ) : null}
              </>
            ) : (
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-600 dark:text-emerald-400">
                At or above {baseLabel} on every axis
              </span>
            )}
          </div>
        ) : null}
      </div>
    </ChartCard>
  );
}

// ==========================================
// MAIN COMPONENT EXPORT
// ==========================================
export function ChartBlock({
  data = [],
  type = "bar",
  color = "var(--primary)",
  height,
  className,
  valuePrefix = "",
  valueSuffix = "",
  showGrid = true,
  showArea = true,
  colors,
  centerLabel = "largest",
  hoverLabel,
  showTotal = false,
  signUps,
  showCodes = true,
  title,
  caption,
  metrics,
  labels = [],
  series = [],
  baseline,
}: ChartBlockProps) {
  const base = getThemeColor(color);

  switch (type) {
    case "metrics-overview": {
      const fallback =
        data.length > 0
          ? [{ id: "metric-1", label: title || "Overview", points: data.map((d) => ({ label: d.label, value: d.value })) }]
          : undefined;
      return (
        <MetricsOverviewChart
          metrics={metrics ?? fallback}
          title={title}
          compareCaption={caption}
          color={color}
          className={className}
        />
      );
    }
    case "traffic-sources":
      return (
        <TrafficSourcesChart
          data={data.length ? data : undefined}
          colors={colors}
          color={color}
          signUps={signUps}
          title={title}
          caption={caption}
          className={className}
        />
      );
    case "visitors-by-country":
      return (
        <VisitorsByCountryChart
          data={data.length ? data : undefined}
          colors={colors}
          color={color}
          showCodes={showCodes}
          title={title}
          caption={caption}
          className={className}
        />
      );
    case "multi-area":
      return (
        <MultiAreaChart
          labels={labels}
          series={series}
          base={base}
          prefix={valuePrefix}
          suffix={valueSuffix}
          height={height ?? 240}
          showGrid={showGrid}
          title={title}
          caption={caption}
          className={className}
        />
      );
    case "radar":
      return (
        <RadarChart
          labels={labels}
          series={series}
          baseline={baseline}
          base={base}
          title={title}
          caption={caption}
          className={className}
        />
      );
    case "donut-legend":
      return (
        <DonutLegendChart
          items={makeShares(data, base, colors)}
          prefix={valuePrefix}
          suffix={valueSuffix}
          centerLabel={centerLabel}
          hoverLabel={hoverLabel}
          showTotal={showTotal}
          title={title}
          caption={caption}
          className={className}
        />
      );
    case "stacked-bar":
      return (
        <StackedBarChart
          items={makeShares(data, base, colors)}
          prefix={valuePrefix}
          suffix={valueSuffix}
          className={className}
        />
      );
    case "pie":
    case "donut":
      return (
        <CircularChart
          items={makeShares(data, base, colors)}
          kind={type}
          prefix={valuePrefix}
          suffix={valueSuffix}
          height={height ?? 300}
          className={className}
        />
      );
    case "line":
    case "bar": {
      const h = height ?? 300;
      const fmt = (value: number) => `${valuePrefix}${numberFormat.format(value)}${valueSuffix}`;
      return (
        <Cartesian
          labels={data.map((d) => d.label)}
          series={singleSeries(data, base)}
          mode={type === "bar" ? "bars" : "area"}
          showGrid={showGrid}
          showArea={showArea}
          height={h}
          formatAxis={(value) => `${valuePrefix}${compactFormat.format(value)}${valueSuffix}`}
          formatValue={fmt}
          ariaLabel={type === "bar" ? "Bar chart" : "Line chart"}
          className={className}
        />
      );
    }
  }
}
