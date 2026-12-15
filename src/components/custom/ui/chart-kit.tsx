"use client";

/**
 * Shared plumbing for the chart items (chart, series-chart, radar-chart,
 * metrics-overview-chart, traffic-sources-chart, visitors-by-country-chart):
 * colour ramps, number formats, curve and scale maths, the reveal and tween
 * hooks, the tooltip, the segmented tabs, the card, the share legend and the
 * axis chart core. Not a chart on its own.
 */
import {
  useEffect,
  useId,
  useRef,
  useState,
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
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "@/components/custom/ui/animated-icons";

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

export type ChartColor =
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | "amber"
  | "blue"
  | string;

// ==========================================
// DESIGN TOKENS
// ==========================================
export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** The Tray surface from DESIGN.md: white card, near-invisible ring, soft two-layer shadow. */
export const SURFACE =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const RAISED = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-24px_rgb(0_0_0/0.28)]";
export const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const colorMap: Record<string, string> = {
  indigo: "#4f46e5",
  rose: "#e11d48",
  emerald: "#10b981",
  zinc: "#3f3f46",
  amber: "#f59e0b",
  blue: "#3b82f6",
};

export const getThemeColor = (color: string) => {
  if (color.startsWith("#") || color.startsWith("var(") || color.startsWith("color-mix(")) return color;
  if (/^(rgb|hsl|oklch|oklab)/.test(color)) return color;
  return colorMap[color] ?? "var(--primary)";
};

export const mix = (color: string, percent: number, into = "var(--card)") =>
  `color-mix(in oklab, ${color} ${percent}%, ${into})`;

/** `count` shades of one colour, the first being the colour itself and the last about 40% of it. */
export const ramp = (base: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) =>
    i === 0 ? base : mix(base, Math.round(100 - (i / Math.max(count - 1, 1)) * 60)),
  );

/** Grey for the series after the first, getting darker the further down the stack. */
export const seriesColor = (series: ChartSeries, index: number, base: string) =>
  series.color
    ? getThemeColor(series.color)
    : index === 0
      ? base
      : mix("var(--foreground)", 12 + (index - 1) * 9);

// ==========================================
// FORMATTING & MATH
// ==========================================
export const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
export const wholeFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
export const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export const formatShare = (share: number) =>
  share <= 0 ? "0%" : share < 0.01 ? "<1%" : `${Math.round(share * 100)}%`;
export const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
export const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const formatMoney = (value: number, currency: string, compact = false) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: compact && Math.abs(value) >= 10000 ? "compact" : "standard",
    maximumFractionDigits: compact || Math.abs(value) >= 1000 ? 0 : 2,
  }).format(value);

export const formatChange = (change: number) => {
  const rounded = Math.abs(change) < 0.05 ? 0 : change;
  return `${rounded > 0 ? "+" : rounded < 0 ? "−" : ""}${Math.abs(rounded).toFixed(1)}%`;
};

/** Round the top of an axis up to a step that divides evenly into `count` gridlines. */
export function niceScale(max: number, count = 4) {
  const rough = Math.max(max, 1e-9) / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const fraction = rough / power;
  const step = (fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 2.5 ? 2.5 : fraction <= 5 ? 5 : 10) * power;
  return { ceiling: step * count, ticks: Array.from({ length: count + 1 }, (_, i) => i * step) };
}

export type Point = [number, number];

/** Tangents for a monotone cubic through `points`, so a curve never overshoots its data. */
export function monotoneTangents(points: Point[]): number[] {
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
export function curveSegments(points: Point[]): string {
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

export const curvePath = (points: Point[]) =>
  points.length ? `M ${points[0]![0]} ${points[0]![1]} ${curveSegments(points)}` : "";

/** A vertical bar with its own top and bottom corner radii. */
export function barPath(x: number, y: number, w: number, h: number, top: number, bottom: number) {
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
export function useWidth(ref: RefObject<HTMLElement | null>) {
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
export function useReveal(ref: RefObject<HTMLElement | null>) {
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { amount: 0.1, once: true });
  const t = (property: string, ms: number, delay = 0) =>
    reduced ? "none" : `${property} ${ms}ms ${EASE} ${delay}ms`;
  return { ready: inView || reduced, t };
}

/** Keeps the last non-null value, so a tooltip can fade out still showing what it showed. */
export function useHold<T>(value: T | null) {
  const [held, setHeld] = useState<T | null>(value);
  useEffect(() => {
    if (value !== null) setHeld(value);
  }, [value]);
  return value ?? held;
}

/** Eases a list of numbers toward `target`, so a polygon morphs instead of jumping. */
export function useTween(target: number[], ms = 800) {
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
export interface TipRow {
  color?: string;
  label: string;
  value: string;
}

export interface TipFooter {
  label: string;
  value: string;
  tone?: "up" | "down" | "flat";
}

export const toneText = {
  up: "text-emerald-600 dark:text-emerald-400",
  down: "text-rose-600 dark:text-rose-400",
  flat: "text-muted-foreground",
};

/**
 * The hover card for every chart. It sits at (x, y) inside the nearest positioned
 * ancestor, glides between points while open, and blurs in and out.
 */
export function Tooltip({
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

export interface TabOption {
  id: string;
  label: string;
  icon?: ReactNode;
}

/**
 * One pill that slides to the active option, with a second, fainter pill that
 * follows the pointer. Tabs by default; `kind="switch"` makes it a radio group.
 */
export function SegmentedTabs({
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
export function ChartCard({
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

export function DeltaBadge({ change, className }: { change: number; className?: string }) {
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
export interface ShareItem {
  key: string;
  label: string;
  value: number;
  share: number;
  color: string;
  code?: string;
}

export function makeShares(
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
export function allocateUnits(items: ShareItem[], units: number): string[] {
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
export function LegendList({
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


/** Joins two transition strings, keeping `none` when motion is reduced. */
export function reducedSafe(a: string, b: string) {
  return a === "none" ? "none" : `${a}, ${b}`;
}

// ==========================================
// 1. CARTESIAN CORE (bars + areas: bar, line, multi-area, metrics)
// ==========================================
export interface CartesianSeries {
  id: string;
  label: string;
  color: string;
  values: number[];
}

export function Cartesian({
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


export function unitRange(keys: string[], key: string) {
  const first = keys.indexOf(key);
  const last = keys.lastIndexOf(key);
  return first < 0 ? null : { first, last, mid: (first + last + 1) / 2 };
}
