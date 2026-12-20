"use client";

/**
 * Shared primitives for the dashboard items (DASHBOARDS-PLAN.md, section 10).
 * Cards, stat tiles, round icon buttons, hatch textures, hatched bars, gauges,
 * a heatmap, mini and area charts, barcode bars, striped progress, a card face,
 * a route card with its step timeline, a flag badge and locale-aware number
 * helpers. Built on `chart-kit` (scales, curves, tooltip, reveal) and the
 * theme tokens only: no colour literal except the fixed well gray.
 *
 * Append only. Later dashboards add primitives at the bottom and never rename,
 * reorder or change an export.
 */
import {
  createElement,
  forwardRef,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ElementType,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import { Skeleton, SkeletonSwap } from "@/components/custom/blocks/SkeletonBlock";
import {
  DeltaBadge,
  EASE,
  SURFACE,
  Tooltip,
  WELL,
  allocateUnits,
  barPath,
  clamp,
  curvePath,
  makeShares,
  mix,
  niceScale,
  reducedSafe,
  sum,
  toneText,
  useReveal,
  useWidth,
  type ChartDataPoint,
  type Point,
  type TipRow,
} from "@/components/custom/ui/chart-kit";

// ==========================================
// DESIGN TOKENS
// ==========================================
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
/** Tint of a theme colour over nothing, for fills that sit on any surface. */
const tint = (color: string, percent: number) => mix(color, percent, "transparent");

// ==========================================
// DATA HELPERS: numbers, money, dates
// ==========================================
export interface FormatOptions {
  /** BCP 47 tag, for example `en-US` or `de-DE`. Defaults to the runtime locale. */
  locale?: string;
  currency?: string;
  /** `12.4K` instead of `12,400`. */
  compact?: boolean;
  /** Fixed number of fraction digits. */
  decimals?: number;
  signDisplay?: "auto" | "always" | "exceptZero" | "never";
}

const numberOptions = (
  { currency, compact, decimals, signDisplay }: FormatOptions,
  style: "currency" | "decimal",
): Intl.NumberFormatOptions => ({
  style,
  ...(style === "currency" ? { currency: currency ?? "USD" } : {}),
  notation: compact ? "compact" : "standard",
  ...(decimals !== undefined
    ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
    : compact
      ? { minimumFractionDigits: 0, maximumFractionDigits: 1 }
      : style === "decimal"
        ? { maximumFractionDigits: 2 }
        : {}),
  ...(signDisplay ? { signDisplay } : {}),
});

export const formatCurrency = (value: number, options: FormatOptions = {}) =>
  new Intl.NumberFormat(options.locale, numberOptions(options, "currency")).format(value);

export const formatNumber = (value: number, options: FormatOptions = {}) =>
  new Intl.NumberFormat(options.locale, numberOptions(options, "decimal")).format(value);

/** `value` is in percent units: `12.5` renders `12.5%`. */
export const formatPercent = (value: number, { locale, decimals = 1, signDisplay }: FormatOptions = {}) =>
  new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    ...(signDisplay ? { signDisplay } : {}),
  }).format(value / 100);

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** Formats an ISO string. A date-only string is read as that calendar day in every time zone. */
export const formatDate = (
  iso: string,
  locale?: string,
  options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" },
) =>
  new Intl.DateTimeFormat(locale, DATE_ONLY.test(iso) ? { timeZone: "UTC", ...options } : options).format(
    new Date(iso),
  );

/**
 * A money amount whose fraction is muted (`$12,450` then `.00` in the secondary
 * colour). Parts come from `Intl`, so the order and separators follow the locale.
 */
export function Money({
  value,
  mutedDecimals = true,
  className,
  decimalClassName,
  ...options
}: FormatOptions & {
  value: number;
  mutedDecimals?: boolean;
  className?: string;
  decimalClassName?: string;
}) {
  const parts = new Intl.NumberFormat(options.locale, numberOptions(options, "currency")).formatToParts(value);
  return (
    <span className={cn("tabular-nums", className)}>
      {parts.map((part, i) =>
        mutedDecimals && (part.type === "decimal" || part.type === "fraction") ? (
          <span key={i} className={cn("opacity-50", decimalClassName)}>
            {part.value}
          </span>
        ) : (
          part.value
        ),
      )}
    </span>
  );
}

/** A percentage in percent units. `tone="auto"` colours it by sign with the status tokens. */
export function Percent({
  value,
  tone = "none",
  className,
  ...options
}: FormatOptions & { value: number; tone?: "auto" | "none"; className?: string }) {
  const rounded = Math.abs(value) < 0.05 ? 0 : value;
  return (
    <span
      className={cn(
        "tabular-nums",
        tone === "auto" && toneText[rounded > 0 ? "up" : rounded < 0 ? "down" : "flat"],
        className,
      )}
    >
      {formatPercent(value, { signDisplay: tone === "auto" ? "exceptZero" : undefined, ...options })}
    </span>
  );
}

/** Controlled when `value` is given, uncontrolled from `defaultValue` otherwise. */
export function useControllableState<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = (next: T) => {
    if (!controlled) setInner(next);
    onChange?.(next);
  };
  return [current, set] as const;
}

// ==========================================
// TEXTURES: hatch
// ==========================================
/** A CSS background of diagonal hatch lines in `color`, for HTML elements. */
export const hatchBackground = (color = "var(--primary)", { gap = 6, thickness = 1.5, angle = 45, opacity = 45 } = {}) =>
  `repeating-linear-gradient(${angle}deg, ${tint(color, opacity)} 0 ${thickness}px, transparent ${thickness}px ${gap}px)`;

/**
 * An SVG `<pattern>` of diagonal hatch lines. Put it in `<defs>` and fill with
 * `url(#id)`. `background` is the tint behind the lines (a share of `color`).
 */
export function HatchPattern({
  id,
  color = "var(--primary)",
  gap = 6,
  thickness = 1.5,
  angle = 45,
  opacity = 55,
  background = 8,
}: {
  id: string;
  color?: string;
  gap?: number;
  thickness?: number;
  angle?: number;
  /** Strength of the lines, in percent of `color`. */
  opacity?: number;
  /** Strength of the fill between the lines, in percent of `color`. 0 for none. */
  background?: number;
}) {
  return (
    <pattern id={id} patternUnits="userSpaceOnUse" width={gap} height={gap} patternTransform={`rotate(${angle})`}>
      {background > 0 ? <rect width={gap} height={gap} style={{ fill: tint(color, background) }} /> : null}
      <rect width={thickness} height={gap} style={{ fill: tint(color, opacity) }} />
    </pattern>
  );
}

// ==========================================
// SURFACES: DashCard, StatTile
// ==========================================
type HeadingTag = "h2" | "h3" | "h4";

/**
 * The card every dashboard region sits in: Tray surface, a header row (title,
 * subtitle, action slot) and a body with the three data states. It is its own
 * `@container`, so padding and type step down with the card, not the viewport.
 */
export function DashCard({
  title,
  subtitle,
  icon,
  action,
  as: Heading = "h3",
  padded = true,
  loading = false,
  error,
  empty = false,
  emptyLabel = "No data yet",
  skeleton,
  bodyMinHeight,
  className,
  bodyClassName,
  children,
}: {
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Leading mark before the title, usually an `IconChip`. */
  icon?: ReactNode;
  /** Right side of the header: a `SelectBlock`, a `Popover` menu, a button. */
  action?: ReactNode;
  as?: HeadingTag;
  /** `false` lets the body run to the card edge (a table). The header keeps its padding. */
  padded?: boolean;
  loading?: boolean;
  /** Failed load: shown as `role="alert"` text in place of the body. */
  error?: string;
  /** No rows or series: shows `emptyLabel`. */
  empty?: boolean;
  emptyLabel?: ReactNode;
  /** Replaces the default placeholder. Mirror the shape of `children`. */
  skeleton?: ReactNode;
  /** Keeps the body one height across loading, empty, error and content, so nothing shifts. */
  bodyMinHeight?: number;
  className?: string;
  bodyClassName?: string;
  children?: ReactNode;
}) {
  const pad = "px-4 @md:px-5 @2xl:px-6";
  const hasHeader = title || subtitle || action || icon;
  const body = error ? (
    <p role="alert" className="grid place-items-center text-center text-xs text-destructive" style={{ minHeight: bodyMinHeight }}>
      {error}
    </p>
  ) : empty ? (
    <p className="grid place-items-center text-center text-sm text-muted-foreground" style={{ minHeight: bodyMinHeight }}>
      {emptyLabel}
    </p>
  ) : (
    children
  );
  return (
    <section className={cn("@container", SURFACE, className)}>
      <div className={cn("py-4 @md:py-5 @2xl:py-6", !padded && "px-0 @md:px-0 @2xl:px-0")}>
        {hasHeader ? (
          <header className={cn("mb-3 flex items-start justify-between gap-3 @md:mb-4", pad)}>
            <div className="flex min-w-0 items-center gap-3">
              {icon}
              <div className="min-w-0">
                <Heading className="truncate text-sm font-semibold text-foreground @md:text-base">{title}</Heading>
                {subtitle ? <p className="truncate text-xs text-muted-foreground @md:text-[13px]">{subtitle}</p> : null}
              </div>
            </div>
            {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
          </header>
        ) : null}
        <div className={cn(padded && pad, bodyClassName)} style={{ minHeight: bodyMinHeight }}>
          <SkeletonSwap
            loading={loading}
            label="Loading"
            skeleton={skeleton ?? <Skeleton className="w-full rounded-2xl" style={{ height: bodyMinHeight ?? 120 }} />}
          >
            {body}
          </SkeletonSwap>
        </div>
      </div>
    </section>
  );
}

export type IconChipTone = "tint" | "primary" | "foreground" | "well" | "card";
export type IconChipSize = "sm" | "md" | "lg";

const CHIP_TONES: Record<IconChipTone, string> = {
  tint: "bg-primary/10 text-primary",
  primary: "bg-primary text-primary-foreground",
  foreground: "bg-foreground text-background",
  well: cn(WELL, "text-foreground"),
  card: cn("bg-card text-foreground", SURFACE_SHADOW),
};
const CHIP_SIZES: Record<IconChipSize, string> = {
  sm: "size-8 [&_svg:not([class*='size-'])]:size-4",
  md: "size-10 [&_svg:not([class*='size-'])]:size-5",
  lg: "size-12 [&_svg:not([class*='size-'])]:size-6",
};

/** The round or rounded-square icon holder in front of a title or a figure. */
export function IconChip({
  children,
  tone = "tint",
  size = "md",
  shape = "circle",
  className,
}: {
  children: ReactNode;
  tone?: IconChipTone;
  size?: IconChipSize;
  shape?: "circle" | "rounded";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid shrink-0 place-items-center",
        shape === "circle" ? "rounded-full" : "rounded-xl",
        CHIP_TONES[tone],
        CHIP_SIZES[size],
        className,
      )}
    >
      {children}
    </span>
  );
}

export type RoundIconButtonTone = "well" | "card" | "foreground" | "primary";
export type RoundIconButtonSize = "sm" | "md" | "lg";

const ROUND_TONES: Record<RoundIconButtonTone, string> = {
  well: cn(WELL, WELL_HOVER, "text-foreground"),
  card: cn("bg-card text-foreground hover:bg-muted/50", SURFACE_SHADOW),
  foreground: "bg-foreground text-background hover:bg-foreground/85",
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
};
const ROUND_SIZES: Record<RoundIconButtonSize, string> = {
  sm: "size-9 [&_svg:not([class*='size-'])]:size-4",
  md: "size-10 [&_svg:not([class*='size-'])]:size-[18px]",
  lg: "size-12 [&_svg:not([class*='size-'])]:size-5",
};

export interface RoundIconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  /** What the button does. Required, because it has no visible text. */
  label: string;
  tone?: RoundIconButtonTone;
  size?: RoundIconButtonSize;
  /** A small unread dot in the corner (notifications). */
  dot?: boolean;
}

/** A round icon-only button. Smallest size is 36 px, the tap-target floor. */
export const RoundIconButton = forwardRef<HTMLButtonElement, RoundIconButtonProps>(function RoundIconButton(
  { label, tone = "well", size = "md", dot = false, className, children, type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cn(
        "relative inline-grid shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color,color,transform] duration-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 motion-reduce:transition-none",
        SETTLE,
        FOCUS,
        ROUND_TONES[tone],
        ROUND_SIZES[size],
        className,
      )}
      {...props}
    >
      {children}
      {dot ? <span aria-hidden className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-card" /> : null}
    </button>
  );
});

/** Delta chip that reads on a primary-filled tile (the status colours would not). */
function OnPrimaryDelta({ change }: { change: number }) {
  const sign = change > 0 ? "+" : change < 0 ? "−" : "";
  return (
    <span className="inline-flex items-center rounded-full bg-primary-foreground/15 px-2 py-0.5 text-xs font-medium tabular-nums text-primary-foreground">
      {sign}
      {Math.abs(change).toFixed(1)}%
    </span>
  );
}

/**
 * A KPI: icon chip, label, value, delta with its caption and an optional footer
 * link. `tone="primary"` fills it with the theme colour; `plain` drops the
 * surface for inline stats in a top bar. It is its own `@container`.
 */
export function StatTile({
  label,
  value,
  icon,
  iconTone,
  delta,
  deltaLabel,
  href,
  linkLabel,
  linkComponent: LinkComponent = "a",
  action,
  tone = "card",
  loading = false,
  className,
  valueClassName,
  children,
}: {
  label: ReactNode;
  /** A number formatted by the caller (`Money`, `formatNumber`) or any node. */
  value: ReactNode;
  icon?: ReactNode;
  iconTone?: IconChipTone;
  /** Change in percent units. Positive is up. */
  delta?: number;
  /** Words after the delta: "from last month", "vs Last Week". */
  deltaLabel?: ReactNode;
  /** Footer link such as "Details". */
  href?: string;
  linkLabel?: ReactNode;
  linkComponent?: ElementType;
  /** Menu or button at the top right. */
  action?: ReactNode;
  tone?: "card" | "primary" | "plain";
  loading?: boolean;
  className?: string;
  valueClassName?: string;
  /** Extra content under the value, for example a `MiniChart`. */
  children?: ReactNode;
}) {
  const onPrimary = tone === "primary";
  return (
    <div
      className={cn(
        "@container",
        tone === "card" && cn("rounded-[1.25rem] bg-card", SURFACE_SHADOW),
        onPrimary && cn("rounded-[1.25rem] bg-primary text-primary-foreground", SURFACE_SHADOW),
        className,
      )}
    >
      <div className={cn(tone !== "plain" && "p-4 @[16rem]:p-5")}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            {icon ? (
              <IconChip tone={iconTone ?? (onPrimary ? "card" : "tint")} size="sm" className="@[16rem]:size-10 @[16rem]:[&_svg:not([class*='size-'])]:size-5">
                {icon}
              </IconChip>
            ) : null}
            <span className={cn("truncate text-[13px] font-medium", onPrimary ? "text-primary-foreground/85" : "text-muted-foreground")}>
              {label}
            </span>
          </div>
          {action}
        </div>
        <SkeletonSwap
          loading={loading}
          label="Loading"
          skeleton={<Skeleton className="mt-3 h-9 w-2/3 rounded-xl @[16rem]:mt-4" />}
        >
          <div
            className={cn(
              "mt-3 text-2xl font-semibold leading-none tracking-tight tabular-nums @[16rem]:mt-4 @[16rem]:text-[1.75rem] @[22rem]:text-4xl",
              valueClassName,
            )}
          >
            {value}
          </div>
          {delta !== undefined || deltaLabel ? (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              {delta !== undefined ? onPrimary ? <OnPrimaryDelta change={delta} /> : <DeltaBadge change={delta} /> : null}
              {deltaLabel ? (
                <span className={onPrimary ? "text-primary-foreground/80" : "text-muted-foreground"}>{deltaLabel}</span>
              ) : null}
            </div>
          ) : null}
          {children}
          {href && linkLabel ? (
            <LinkComponent
              href={href}
              className={cn(
                "group mt-3 inline-flex items-center gap-1 rounded-full text-xs font-medium",
                FOCUS,
                onPrimary ? "text-primary-foreground" : "text-foreground",
              )}
            >
              {linkLabel}
              <ArrowUpRightIcon className="size-3.5" />
            </LinkComponent>
          ) : null}
        </SkeletonSwap>
      </div>
    </div>
  );
}

// ==========================================
// CHARTS
// ==========================================
const REVEAL_STEP = 38;

export interface HatchedBarDatum {
  label: string;
  /** Long label for the tooltip, for example "March 2025". */
  fullLabel?: string;
  /** The hatched part of the bar. Alone, it is the whole bar. */
  value: number;
  /** A solid part below the hatched one (stacked bars). */
  base?: number;
}

/**
 * Hatched bars with rounded tops. The active bar is solid; the rest are hatched.
 * Optional solid base under the hatch, dashed average line with a tag, a tag
 * over the active bar and a hover tooltip. Hover or arrow keys move the active bar.
 */
export function HatchedBarChart({
  data,
  height = 220,
  activeIndex,
  defaultActiveIndex = null,
  onActiveChange,
  average,
  averageLabel = "Avg",
  ticks = 4,
  showGrid = true,
  tone = "primary",
  shape = "rounded",
  baseColor = "var(--foreground)",
  formatAxis = (value) => String(value),
  formatValue = (value) => String(value),
  renderTag,
  tooltipRows,
  ariaLabel,
  className,
}: {
  data: HatchedBarDatum[];
  height?: number;
  /** Controlled active bar. `null` for none. */
  activeIndex?: number | null;
  defaultActiveIndex?: number | null;
  onActiveChange?: (index: number | null) => void;
  /** Value of the dashed average line. Omit for no line. */
  average?: number;
  averageLabel?: string;
  /** Number of gridline steps above zero. */
  ticks?: number;
  showGrid?: boolean;
  /** Hatch colour of the inactive bars: the theme colour, or a neutral grey. */
  tone?: "primary" | "muted";
  /** `pill` rounds both ends and slims the bar. */
  shape?: "rounded" | "pill";
  baseColor?: string;
  formatAxis?: (value: number) => string;
  formatValue?: (value: number) => string;
  /** Content of the tag over the active bar. Return `null` to hide it. Defaults to the formatted total. */
  renderTag?: (datum: HatchedBarDatum, index: number) => ReactNode;
  /** Rows of a hover tooltip. Omit for no tooltip. */
  tooltipRows?: (datum: HatchedBarDatum, index: number) => TipRow[];
  ariaLabel: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useWidth(rootRef);
  const { ready, t } = useReveal(rootRef);
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useControllableState<number | null>(activeIndex, defaultActiveIndex, onActiveChange);
  const [hovered, setHovered] = useState<number | null>(null);

  const n = data.length;
  const totals = data.map((d) => (d.base ?? 0) + d.value);
  const { ceiling, ticks: marks } = niceScale(Math.max(...totals, average ?? 0, 1), ticks);
  const axisWidth = Math.max(...marks.map((m) => formatAxis(m).length)) * 6.4 + 14;
  const M = { t: 34, r: 6, b: 28, l: Math.max(30, axisWidth) };
  const pw = Math.max(width - M.l - M.r, 0);
  const ph = Math.max(height - M.t - M.b, 0);
  const y = (value: number) => M.t + ph - (value / ceiling) * ph;
  const band = n ? pw / n : 0;
  const cx = (i: number) => M.l + band * (i + 0.5);
  const bw = shape === "pill" ? clamp(band * 0.5, 8, 40) : clamp(band * 0.56, 6, 34);
  const topR = shape === "pill" ? bw / 2 : Math.min(8, bw / 2);
  const bottomR = shape === "pill" ? bw / 2 : 0;
  const step = Math.max(1, Math.ceil(36 / (band || 1)));
  const hatchColor = tone === "primary" ? "var(--primary)" : "var(--foreground)";

  const indexAt = (event: PointerEvent<SVGRectElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return clamp(Math.floor(((event.clientX - box.left) / (box.width || 1)) * n), 0, n - 1);
  };
  const onMove = (event: PointerEvent<SVGRectElement>) => {
    if (event.pointerType === "touch" && event.type === "pointermove") return;
    const index = indexAt(event);
    setHovered(index);
    if (index !== active) setActive(index);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move || !n) return;
    event.preventDefault();
    setActive(clamp((active ?? (move > 0 ? -1 : n)) + move, 0, n - 1));
  };

  if (!n) {
    return (
      <div className={cn("grid place-items-center text-sm text-muted-foreground", className)} style={{ height }}>
        No data yet
      </div>
    );
  }

  const focus = active ?? hovered;
  const tagDatum = active !== null ? data[active] : undefined;
  const tag = tagDatum && active !== null ? (renderTag ? renderTag(tagDatum, active) : formatValue(totals[active] ?? 0)) : null;
  const shownIndex = hovered ?? active ?? 0;
  const rows = tooltipRows?.(data[shownIndex]!, shownIndex);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setHovered(null)}
      className={cn("relative w-full rounded-2xl", FOCUS, className)}
      style={{ height }}
    >
      <div className="absolute inset-0 [overflow-x:clip]">
      {width > 0 ? (
        <svg width={width} height={height} className="absolute inset-0 overflow-visible" aria-hidden>
          <defs>
            <HatchPattern id={`${uid}h`} color={hatchColor} opacity={tone === "primary" ? 55 : 30} background={tone === "primary" ? 8 : 5} />
          </defs>

          {marks.map((mark, i) => (
            <g key={mark}>
              {showGrid || i === 0 ? (
                <line
                  x1={M.l}
                  x2={M.l + pw}
                  y1={y(mark)}
                  y2={y(mark)}
                  stroke="currentColor"
                  strokeDasharray={i === 0 ? undefined : "3 5"}
                  className={i === 0 ? "text-foreground/[0.12]" : "text-foreground/[0.1]"}
                />
              ) : null}
              <text x={M.l - 10} y={y(mark) + 3.5} textAnchor="end" className="fill-muted-foreground text-[10px] font-medium tabular-nums">
                {formatAxis(mark)}
              </text>
            </g>
          ))}

          {data.map((datum, i) => {
            const base = datum.base ?? 0;
            const x = cx(i) - bw / 2;
            const yBase = y(base);
            const yTop = y(base + datum.value);
            const isActive = focus === i;
            const hatchedH = Math.max(yBase - yTop, 0);
            const baseH = Math.max(y(0) - yBase, 0);
            return (
              <g
                key={`${datum.label}-${i}`}
                style={{
                  transformOrigin: `${cx(i)}px ${y(0)}px`,
                  transform: ready ? "scaleY(1)" : "scaleY(0)",
                  opacity: ready ? 1 : 0,
                  transition: reducedSafe(t("transform", 700, i * REVEAL_STEP), t("opacity", 500, i * REVEAL_STEP)),
                }}
              >
                {baseH > 0 ? <path d={barPath(x, yBase, bw, baseH, 0, bottomR)} style={{ fill: baseColor }} /> : null}
                {hatchedH > 0 ? (
                  <>
                    <path d={barPath(x, yTop, bw, hatchedH, topR, base > 0 ? 0 : bottomR)} fill={`url(#${uid}h)`} />
                    <path
                      d={barPath(x, yTop, bw, hatchedH, topR, base > 0 ? 0 : bottomR)}
                      style={{
                        fill: "var(--primary)",
                        opacity: isActive ? 1 : 0,
                        transition: `opacity 500ms ${EASE}`,
                      }}
                    />
                  </>
                ) : null}
              </g>
            );
          })}

          {average !== undefined ? (
            <line
              x1={M.l}
              x2={M.l + pw}
              y1={y(average)}
              y2={y(average)}
              stroke="currentColor"
              strokeDasharray="4 5"
              className="text-foreground/40"
              style={{ opacity: ready ? 1 : 0, transition: t("opacity", 600, 600) }}
            />
          ) : null}

          {data.map((datum, i) =>
            i % step === 0 ? (
              <text
                key={i}
                x={cx(i)}
                y={height - 8}
                textAnchor="middle"
                className={cn("text-[10px] font-medium transition-[fill] duration-500", focus === i ? "fill-foreground" : "fill-muted-foreground")}
              >
                {datum.label}
              </text>
            ) : null,
          )}

          <rect x={M.l} y={0} width={pw} height={height} fill="transparent" className="touch-pan-y" onPointerMove={onMove} onPointerDown={onMove} />
        </svg>
      ) : null}

      {width > 0 && average !== undefined ? (
        <span
          className="pointer-events-none absolute rounded-full bg-foreground px-2 py-0.5 text-[10px] font-medium text-background"
          style={{ left: M.l + pw, top: y(average), transform: "translate(-100%, -50%)" }}
        >
          {averageLabel}
        </span>
      ) : null}

      {width > 0 && tag !== null && active !== null ? (
        <span
          className={cn(
            "pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background transition-transform duration-500 motion-reduce:transition-none",
            SETTLE,
          )}
          style={{ transform: `translate(${cx(active)}px, ${y(totals[active] ?? 0) - 10}px) translate(-50%, -100%)` }}
        >
          {tag}
        </span>
      ) : null}

      {width > 0 && rows ? (
        <Tooltip
          open={hovered !== null}
          x={cx(shownIndex)}
          y={clamp(y(totals[shownIndex] ?? 0) + 26, M.t + 40, Math.max(M.t + ph - 24, M.t + 40))}
          place={cx(shownIndex) > width * 0.55 ? "left" : "right"}
          title={data[shownIndex]?.fullLabel ?? data[shownIndex]?.label}
          rows={rows}
        />
      ) : null}
      </div>
    </div>
  );
}

// ---- gauges ----
const arc = (cx: number, cy: number, r: number, from: number, to: number) => {
  const a0 = Math.PI + from * Math.PI;
  const a1 = Math.PI + to * Math.PI;
  return `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 ${to - from > 1 ? 1 : 0} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`;
};

/**
 * Half-circle gauge. `solid`: a solid arc for the value, a light segment for
 * `secondary`, hatched remainder. `segmented`: rounded segments, the filled ones
 * graded from light to full theme colour. Children render in the centre.
 */
export function SemiGauge({
  value,
  max = 100,
  secondary = 0,
  mode = "solid",
  segments = 10,
  thickness = 18,
  ariaLabel,
  className,
  children,
}: {
  value: number;
  max?: number;
  /** Extra amount drawn as a light segment after `value` (solid mode). */
  secondary?: number;
  mode?: "solid" | "segmented";
  segments?: number;
  /** Arc width in a 200-unit-wide drawing; it scales with the gauge. */
  thickness?: number;
  ariaLabel: string;
  className?: string;
  children?: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(rootRef);
  const uid = useId().replace(/:/g, "");
  const R = 100 - thickness / 2 - 1;
  const cx = 100;
  const cy = 100;
  const pct = clamp(value / (max || 1), 0, 1);
  const second = clamp((value + secondary) / (max || 1), 0, 1);
  const filled = Math.round(pct * segments);
  const cap = thickness / 2 / R / Math.PI;
  const gap = 0.02;

  return (
    <div
      ref={rootRef}
      role="meter"
      aria-label={ariaLabel}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("relative w-full", className)}
    >
      <svg viewBox={`0 0 200 ${cy + thickness / 2 + 2}`} className="block w-full overflow-visible" aria-hidden>
        <defs>
          <HatchPattern id={`${uid}h`} gap={6} thickness={1.6} opacity={50} background={6} />
        </defs>
        {mode === "solid" ? (
          <>
            <path d={arc(cx, cy, R, 0, 1)} pathLength={100} fill="none" stroke={`url(#${uid}h)`} strokeWidth={thickness} />
            {secondary > 0 ? (
              <path
                d={arc(cx, cy, R, 0, 1)}
                pathLength={100}
                fill="none"
                style={{ stroke: tint("var(--primary)", 22), transition: t("stroke-dasharray", 900, 150) }}
                strokeWidth={thickness}
                strokeDasharray={ready ? `0 ${pct * 100} ${(second - pct) * 100} 200` : "0 0 0 200"}
              />
            ) : null}
            <path
              d={arc(cx, cy, R, 0, 1)}
              pathLength={100}
              fill="none"
              stroke="var(--primary)"
              strokeWidth={thickness}
              strokeLinecap={pct > 0 ? "round" : "butt"}
              strokeDasharray={ready && pct > 0 ? `${pct * 100} 200` : "0 200"}
              style={{ transition: t("stroke-dasharray", 900) }}
            />
          </>
        ) : (
          Array.from({ length: segments }, (_, i) => {
            const from = i / segments + gap / 2 + cap;
            const to = (i + 1) / segments - gap / 2 - cap;
            const on = i < filled;
            const grade = filled > 1 ? 35 + (65 * i) / (filled - 1) : 100;
            return (
              <path
                key={i}
                d={arc(cx, cy, R, from, Math.max(to, from + 0.001))}
                fill="none"
                strokeWidth={thickness}
                strokeLinecap="round"
                style={{
                  stroke: on ? tint("var(--primary)", grade) : tint("var(--foreground)", 8),
                  opacity: ready ? 1 : 0,
                  transition: t("opacity", 500, i * 40),
                }}
              />
            );
          })
        )}
      </svg>
      {children ? <div className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center">{children}</div> : null}
    </div>
  );
}

/**
 * A ring of radial ticks that fill clockwise up to `value`, opening at the
 * bottom. Optional `markers` (an average) draw longer ticks. Children render in the centre.
 */
export function TickGauge({
  value,
  max = 100,
  ticks = 48,
  sweep = 270,
  markers = [],
  ariaLabel,
  className,
  children,
}: {
  value: number;
  max?: number;
  ticks?: number;
  /** Degrees of the ring that carry ticks. The rest is the opening at the bottom. */
  sweep?: number;
  /** Values (in `max` units) that get a longer tick, for example an average. */
  markers?: number[];
  ariaLabel: string;
  className?: string;
  children?: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(rootRef);
  const pct = clamp(value / (max || 1), 0, 1);
  const start = 90 + (360 - sweep) / 2;
  const markIndex = new Set(markers.map((m) => Math.round(clamp(m / (max || 1), 0, 1) * (ticks - 1))));
  return (
    <div
      ref={rootRef}
      role="meter"
      aria-label={ariaLabel}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("relative mx-auto aspect-square w-full", className)}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
        {Array.from({ length: ticks }, (_, i) => {
          const f = ticks > 1 ? i / (ticks - 1) : 0;
          const angle = ((start + sweep * f) * Math.PI) / 180;
          const long = markIndex.has(i);
          const outer = 96;
          const inner = long ? 74 : 82;
          const on = f <= pct + 1e-9;
          return (
            <line
              key={i}
              x1={100 + outer * Math.cos(angle)}
              y1={100 + outer * Math.sin(angle)}
              x2={100 + inner * Math.cos(angle)}
              y2={100 + inner * Math.sin(angle)}
              strokeWidth={long ? 3.5 : 3}
              strokeLinecap="round"
              style={{
                stroke: long ? "var(--foreground)" : on && ready ? "var(--primary)" : tint("var(--foreground)", 12),
                transition: t("stroke", 400, i * 10),
              }}
            />
          );
        })}
      </svg>
      {children ? <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div> : null}
    </div>
  );
}

/**
 * A grid of cells tinted by value in steps of the theme colour. `values[row][col]`.
 * Empty (zero) cells sit on a faint well. Cells are square and scale with the container.
 */
export function Heatmap({
  values,
  max,
  levels = 5,
  rowLabels,
  colLabels,
  formatValue = (value) => String(value),
  onCellClick,
  ariaLabel,
  className,
}: {
  values: number[][];
  /** Value of the strongest tint. Defaults to the largest value. */
  max?: number;
  /** Number of tint steps above empty. */
  levels?: number;
  rowLabels?: string[];
  colLabels?: string[];
  formatValue?: (value: number) => string;
  onCellClick?: (row: number, col: number, value: number) => void;
  ariaLabel: string;
  className?: string;
}) {
  const cols = Math.max(0, ...values.map((row) => row.length));
  const top = max ?? Math.max(0, ...values.flat());
  const level = (value: number) => (value <= 0 || top <= 0 ? 0 : clamp(Math.ceil((value / top) * levels), 1, levels));
  const fill = (lv: number) =>
    lv === 0 ? tint("var(--foreground)", 5) : tint("var(--primary)", 14 + ((lv - 1) * 86) / Math.max(levels - 1, 1));
  if (!values.length || !cols) {
    return <p className={cn("grid place-items-center text-sm text-muted-foreground", className)}>No data yet</p>;
  }
  const template: CSSProperties = {
    gridTemplateColumns: `${rowLabels ? "auto " : ""}repeat(${cols}, minmax(0, 1fr))`,
  };
  return (
    <div role="group" aria-label={ariaLabel} className={cn("@container grid gap-1 @sm:gap-1.5", className)} style={template}>
      {colLabels ? (
        <>
          {rowLabels ? <span /> : null}
          {Array.from({ length: cols }, (_, c) => (
            <span key={c} className="truncate text-center text-[11px] font-medium text-muted-foreground">
              {colLabels[c]}
            </span>
          ))}
        </>
      ) : null}
      {values.map((row, r) => (
        <div key={r} className="contents">
          {rowLabels ? <span className="pr-1 text-[11px] font-medium text-muted-foreground">{rowLabels[r]}</span> : null}
          {Array.from({ length: cols }, (_, c) => {
            const v = row[c] ?? 0;
            const label = `${rowLabels?.[r] ?? r + 1}, ${colLabels?.[c] ?? c + 1}: ${formatValue(v)}`;
            const style: CSSProperties = { backgroundColor: fill(level(v)) };
            const base = cn(
              "aspect-square w-full rounded-md transition-[transform,background-color] duration-500 motion-reduce:transition-none @sm:rounded-lg",
              SETTLE,
            );
            return onCellClick ? (
              <button
                key={c}
                type="button"
                title={label}
                aria-label={label}
                onClick={() => onCellClick(r, c, v)}
                className={cn(base, "cursor-pointer hover:scale-105", FOCUS)}
                style={style}
              />
            ) : (
              <span key={c} title={label} role="img" aria-label={label} className={base} style={style} />
            );
          })}
        </div>
      ))}
    </div>
  );
}

/**
 * A 56 px sparkline for a KPI card. `bars`: one bar per value, the highlighted
 * one in full colour. `range`: floating bars from `[low, high]` pairs. `dots`:
 * a dotted smooth line ending in a solid dot.
 */
export function MiniChart({
  type,
  values,
  height = 56,
  highlightIndex,
  ariaLabel,
  className,
}: {
  type: "bars" | "range" | "dots";
  /** Numbers for `bars` and `dots`, `[low, high]` pairs for `range`. */
  values: Array<number | [number, number]>;
  height?: number;
  highlightIndex?: number;
  ariaLabel: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useWidth(rootRef);
  const { ready, t } = useReveal(rootRef);
  const n = values.length;
  const pairs = values.map((v): [number, number] => (Array.isArray(v) ? v : [0, v]));
  const hi = Math.max(...pairs.map((p) => Math.max(p[0], p[1])), 1);
  const lo = type === "range" ? Math.min(...pairs.map((p) => Math.min(p[0], p[1]))) : 0;
  const pad = type === "dots" ? 4 : 0;
  const y = (v: number) => pad + (height - pad * 2) * (1 - (v - lo) / (hi - lo || 1));
  const band = n ? width / n : 0;
  const bw = clamp(band * 0.55, 3, 14);
  const last = highlightIndex ?? n - 1;
  const idle = tint("var(--primary)", 28);
  const points: Point[] = pairs.map((p, i) => [n > 1 ? pad + ((width - pad * 2) * i) / (n - 1) : width / 2, y(p[1])]);

  return (
    <div ref={rootRef} role="img" aria-label={ariaLabel} className={cn("w-full", className)} style={{ height }}>
      {width > 0 && n ? (
        <svg width={width} height={height} aria-hidden>
          {type === "dots" ? (
            <>
              <path
                d={curvePath(points)}
                fill="none"
                stroke="var(--primary)"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="0.1 7"
                style={{ opacity: ready ? 1 : 0, transition: t("opacity", 700) }}
              />
              <circle
                cx={points[n - 1]![0]}
                cy={points[n - 1]![1]}
                r={4}
                fill="var(--primary)"
                style={{ opacity: ready ? 1 : 0, transition: t("opacity", 500, 500) }}
              />
            </>
          ) : (
            pairs.map((p, i) => {
              const top = y(Math.max(p[0], p[1]));
              const bottom = type === "range" ? y(Math.min(p[0], p[1])) : height;
              return (
                <path
                  key={i}
                  d={barPath(band * i + (band - bw) / 2, top, bw, Math.max(bottom - top, 2), bw / 2, bw / 2)}
                  style={{
                    fill: i === last ? "var(--primary)" : idle,
                    transformOrigin: `${band * (i + 0.5)}px ${bottom}px`,
                    transform: ready ? "scaleY(1)" : "scaleY(0)",
                    transition: t("transform", 600, i * 28),
                  }}
                />
              );
            })
          )}
        </svg>
      ) : null}
    </div>
  );
}

/**
 * A smooth line with a gradient fill under it, no axes. Hover or arrow keys
 * move a dot along the line and open a tooltip.
 */
export function AreaLineChart({
  values,
  labels,
  height = 160,
  baseline = "zero",
  lineWidth = 2.5,
  formatValue = (value) => String(value),
  ariaLabel,
  className,
}: {
  values: number[];
  /** One label per value, shown in the tooltip title. */
  labels?: string[];
  height?: number;
  /** `zero` anchors the fill at 0; `fit` zooms the line to its own range. */
  baseline?: "zero" | "fit";
  lineWidth?: number;
  formatValue?: (value: number) => string;
  ariaLabel: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useWidth(rootRef);
  const { ready, t } = useReveal(rootRef);
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState<number | null>(null);
  const n = values.length;
  const hi = Math.max(...values, 1);
  const lo = baseline === "zero" ? 0 : Math.min(...values) - (hi - Math.min(...values)) * 0.15;
  const padT = 12;
  const padB = 4;
  const padX = lineWidth + 2;
  const ph = Math.max(height - padT - padB, 0);
  const x = (i: number) => padX + (n < 2 ? (width - padX * 2) / 2 : ((width - padX * 2) * i) / (n - 1));
  const y = (v: number) => padT + ph * (1 - (v - lo) / (hi - lo || 1));
  const points: Point[] = values.map((v, i) => [x(i), y(v)]);
  const line = curvePath(points);
  const area = n > 1 ? `${line} L ${x(n - 1)} ${height} L ${x(0)} ${height} Z` : "";

  const onMove = (event: PointerEvent<SVGRectElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setActive(clamp(Math.round(((event.clientX - box.left) / (box.width || 1)) * (n - 1)), 0, n - 1));
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move || !n) return;
    event.preventDefault();
    setActive(clamp((active ?? (move > 0 ? -1 : n)) + move, 0, n - 1));
  };
  const shown = active ?? n - 1;

  if (n < 2) {
    return (
      <div className={cn("grid place-items-center text-sm text-muted-foreground", className)} style={{ height }}>
        No data yet
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onBlur={() => setActive(null)}
      className={cn("relative w-full rounded-2xl", FOCUS, className)}
      style={{ height }}
    >
      <div className="absolute inset-0 [overflow-x:clip]">
      {width > 0 ? (
        <svg width={width} height={height} className="absolute inset-0 overflow-visible" aria-hidden>
          <defs>
            <linearGradient id={`${uid}g`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--primary)", stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: "var(--primary)", stopOpacity: 0.02 }} />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${uid}g)`} style={{ opacity: ready ? 1 : 0, transition: t("opacity", 900, 200) }} />
          <path
            d={line}
            pathLength={1}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={lineWidth}
            strokeLinecap="round"
            strokeDasharray="1"
            strokeDashoffset={ready ? 0 : 1}
            style={{ transition: t("stroke-dashoffset", 1100) }}
          />
          <g
            style={{
              transform: `translate(${x(shown)}px, ${y(values[shown] ?? 0)}px)`,
              opacity: active !== null ? 1 : 0,
              transition: reducedSafe(t("transform", 220), "opacity 180ms ease"),
            }}
          >
            <circle r={5} strokeWidth={2.5} className="fill-card" style={{ stroke: "var(--primary)" }} />
          </g>
          <rect x={0} y={0} width={width} height={height} fill="transparent" className="touch-pan-y" onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setActive(null)} />
        </svg>
      ) : null}
      {width > 0 ? (
        <Tooltip
          open={active !== null}
          x={x(shown)}
          y={y(values[shown] ?? 0)}
          place={x(shown) > width * 0.55 ? "left" : "right"}
          title={labels?.[shown]}
          rows={[{ label: "", value: formatValue(values[shown] ?? 0) }]}
        />
      ) : null}
      </div>
    </div>
  );
}

/**
 * One row of thin vertical ticks split among shares, one colour per share, in
 * proportion to size. Hovering a tick lights its share and dims the rest.
 */
export function BarcodeBars({
  items,
  units = 40,
  height = 36,
  colors,
  active,
  onActiveChange,
  ariaLabel,
  className,
}: {
  items: ChartDataPoint[];
  /** Number of ticks across the row. */
  units?: number;
  height?: number;
  /** One colour per item, in order. Defaults to the ramp of the theme colour. */
  colors?: string[];
  /** Controlled lit share (its key). `null` for none. */
  active?: string | null;
  onActiveChange?: (key: string | null) => void;
  ariaLabel: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(rootRef);
  const [lit, setLit] = useControllableState<string | null>(active, null, onActiveChange);
  const shares = makeShares(items, "var(--primary)", colors);
  const slots = allocateUnits(shares, units);
  const colorOf = new Map(shares.map((s) => [s.key, s.color]));
  if (!shares.length || sum(shares.map((s) => s.value)) <= 0) {
    return <p className={cn("grid place-items-center text-sm text-muted-foreground", className)} style={{ height }}>No data yet</p>;
  }
  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={ariaLabel}
      onPointerLeave={() => setLit(null)}
      className={cn("flex w-full items-stretch gap-[2px]", className)}
      style={{ height }}
    >
      {slots.map((key, i) => (
        <span
          key={i}
          onPointerEnter={() => setLit(key)}
          className="min-w-0 flex-1 rounded-full"
          style={{
            backgroundColor: colorOf.get(key),
            opacity: ready ? (lit === null || lit === key ? 1 : 0.28) : 0,
            transform: ready ? "scaleY(1)" : "scaleY(0.2)",
            transition: reducedSafe(t("transform", 600, i * 12), `opacity 500ms ${EASE}`),
          }}
        />
      ))}
    </div>
  );
}

// ==========================================
// PROGRESS, CARD FACE, ROUTE
// ==========================================
/** A progress bar whose fill is diagonal stripes of the theme colour, on a well track. */
export function StripedProgress({
  value,
  max = 100,
  tone = "primary",
  height = 12,
  ariaLabel,
  className,
}: {
  value: number;
  max?: number;
  tone?: "primary" | "foreground";
  height?: number;
  ariaLabel: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(rootRef);
  const pct = clamp((value / (max || 1)) * 100, 0, 100);
  const color = tone === "primary" ? "var(--primary)" : "var(--foreground)";
  return (
    <div
      ref={rootRef}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("w-full overflow-hidden rounded-full", WELL, className)}
      style={{ height }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: ready ? `${pct}%` : "0%",
          backgroundImage: `repeating-linear-gradient(-45deg, ${color} 0 5px, ${tint(color, 55)} 5px 10px)`,
          transition: t("width", 900),
        }}
      />
    </div>
  );
}

const CARD_TONES = {
  foreground: "bg-foreground text-background",
  primary: "bg-primary text-primary-foreground",
  well: cn(WELL, "text-foreground"),
} as const;

/**
 * A payment card face at the 1.586 card ratio. Every text is a prop; `brand`,
 * `chip` and `network` are slots for logos and status. It is its own `@container`.
 */
export function CreditCard({
  tone = "foreground",
  title,
  amount,
  number,
  expiry,
  cvv,
  expiryLabel = "EXP",
  cvvLabel = "CVV",
  brand,
  chip,
  network,
  className,
}: {
  tone?: keyof typeof CARD_TONES;
  /** Small caption, for example the card name. */
  title?: ReactNode;
  amount?: ReactNode;
  /** The masked number, for example `•••• •••• •••• 4821`. */
  number: string;
  expiry?: string;
  cvv?: string;
  expiryLabel?: string;
  cvvLabel?: string;
  /** Top left: the issuer mark. */
  brand?: ReactNode;
  /** Top right: a status chip such as Active. */
  chip?: ReactNode;
  /** Bottom right: the network mark. */
  network?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("@container aspect-[1.586] w-full min-w-[11rem]", className)}>
      <div className={cn("relative flex size-full flex-col justify-between overflow-hidden rounded-[1.25rem] p-4 @[20rem]:p-5", CARD_TONES[tone], SURFACE_SHADOW)}>
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-current opacity-[0.06]" />
        <span aria-hidden className="pointer-events-none absolute -bottom-16 -left-8 size-40 rounded-full bg-current opacity-[0.05]" />
        <div className="relative flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">{brand}</div>
          {chip}
        </div>
        <div className="relative">
          {title ? <p className="truncate text-xs opacity-70 @[20rem]:text-[13px]">{title}</p> : null}
          {amount ? <p className="mt-0.5 text-xl font-semibold tabular-nums @[20rem]:text-2xl">{amount}</p> : null}
        </div>
        <div className="relative flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium tracking-[0.16em] tabular-nums @[20rem]:text-base">{number}</p>
            {expiry || cvv ? (
              <p className="mt-1.5 flex gap-3 text-[11px] tabular-nums opacity-75">
                {expiry ? <span>{expiryLabel} {expiry}</span> : null}
                {cvv ? <span>{cvvLabel} {cvv}</span> : null}
              </p>
            ) : null}
          </div>
          {network}
        </div>
      </div>
    </div>
  );
}

export interface RouteStop {
  /** Short code, for example an airport or hub id. */
  code: string;
  name?: string;
  /** Departure or arrival time, already formatted. */
  time?: string;
  /** Small word above the time ("Departure", "Arrival"). When either stop has one, the times sit in an inset panel. */
  caption?: string;
}

/**
 * A primary-gradient card for a journey: origin and destination codes, the
 * vehicle under them, a read-only progress track and both times. It is its own
 * `@container`: tight type under 224 px (a dashboard column), larger above.
 */
export function RouteCard({
  origin,
  destination,
  progress,
  icon,
  progressLabel,
  ariaLabel,
  className,
}: {
  origin: RouteStop;
  destination: RouteStop;
  /** 0 to 1. */
  progress: number;
  /** The vehicle mark under the codes. */
  icon?: ReactNode;
  /** Small caption above the track, for example the time left. */
  progressLabel?: ReactNode;
  ariaLabel: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(rootRef);
  const pct = clamp(progress, 0, 1) * 100;
  const inset = Boolean(origin.caption || destination.caption);
  const stop = (s: RouteStop, align: "left" | "right") => (
    <div className={cn("min-w-0", align === "right" && "text-right")}>
      <p className="text-[13px] font-medium leading-4 tracking-tight @[14rem]:text-2xl @[14rem]:leading-none @[22rem]:text-3xl">{s.code}</p>
      {s.name ? <p className="mt-1 truncate text-[8px] text-primary-foreground/75 @[14rem]:text-xs">{s.name}</p> : null}
    </div>
  );
  const time = (s: RouteStop, align: "left" | "right") => (
    <div className={cn("min-w-0", align === "right" && "text-right")}>
      {s.caption ? <p className="text-[5px] leading-[7px] text-primary-foreground/60 @[14rem]:text-[10px] @[14rem]:leading-4">{s.caption}</p> : null}
      <p className="whitespace-nowrap text-[6.5px] leading-[9px] tabular-nums @[14rem]:text-xs @[14rem]:leading-4">{s.time}</p>
    </div>
  );
  return (
    <div
      ref={rootRef}
      className={cn("@container rounded-[1.25rem] text-primary-foreground", SURFACE_SHADOW, className)}
      style={{ backgroundImage: `linear-gradient(160deg, var(--primary), ${mix("var(--primary)", 55, "var(--card)")})` }}
    >
      <div className="p-[9px] @[14rem]:p-4 @[22rem]:p-5">
      <div className="flex items-start justify-between gap-3">
        {stop(origin, "left")}
        {stop(destination, "right")}
      </div>
      {icon ? (
        <span aria-hidden className="mt-2 flex h-[14px] items-center justify-center [&_svg]:size-[18px] @[14rem]:mt-3 @[14rem]:h-auto @[14rem]:[&_svg]:size-9 @[22rem]:[&_svg]:size-10">
          {icon}
        </span>
      ) : null}
      {progressLabel ? (
        <p className="mt-2 text-center text-[5px] leading-[7px] tabular-nums text-primary-foreground/70 @[14rem]:text-xs @[14rem]:leading-4">{progressLabel}</p>
      ) : null}
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative mt-1.5 h-px rounded-full bg-primary-foreground/45 @[14rem]:mt-4 @[14rem]:h-1.5 @[14rem]:bg-primary-foreground/25"
      >
        <span
          className="absolute inset-y-0 left-0 hidden rounded-full bg-primary-foreground @[14rem]:block"
          style={{ width: ready ? `${pct}%` : "0%", transition: t("width", 900) }}
        />
        <span
          aria-hidden
          className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground shadow-[0_2px_8px_rgba(0,0,0,0.25)] @[14rem]:size-3.5"
          style={{ left: ready ? `${pct}%` : "0%", transition: t("left", 900) }}
        />
      </div>
      <div
        className={cn(
          "mt-3.5 flex items-center justify-between gap-2",
          inset && "rounded-lg bg-primary-foreground/15 px-[7px] py-[5px] @[14rem]:rounded-xl @[14rem]:px-3 @[14rem]:py-2",
          !inset && "text-[6.5px] tabular-nums text-primary-foreground/85 @[14rem]:text-xs",
        )}
      >
        {inset ? time(origin, "left") : <span>{origin.time}</span>}
        {inset ? <ArrowRightIcon animated={false} className="size-[8px] shrink-0 text-primary-foreground/80 @[14rem]:size-4" /> : null}
        {inset ? time(destination, "right") : <span>{destination.time}</span>}
      </div>
      </div>
    </div>
  );
}

export interface TimelineStep {
  id: string;
  label: ReactNode;
  /** Time or date, already formatted. */
  time?: ReactNode;
  detail?: ReactNode;
}

/**
 * A vertical list of steps joined by a line. Steps before `activeIndex` are
 * done, the one at it is current, the rest are pending. It is its own
 * `@container`: tight type under 192 px, larger above.
 */
export function StepTimeline({
  steps,
  activeIndex,
  className,
}: {
  steps: TimelineStep[];
  activeIndex: number;
  className?: string;
}) {
  return (
    <ol className={cn("@container flex flex-col", className)}>
      {steps.map((step, i) => {
        const done = i < activeIndex;
        const current = i === activeIndex;
        return (
          <li key={step.id} aria-current={current ? "step" : undefined} className="relative flex gap-[6px] pb-[7.6px] last:pb-0 @[12rem]:gap-3 @[12rem]:pb-4">
            {i < steps.length - 1 ? (
              <span
                aria-hidden
                className={cn("absolute left-[3.5px] top-[12px] bottom-0 w-px @[12rem]:left-[7px] @[12rem]:top-5", done ? "bg-primary/40" : "bg-muted")}
              />
            ) : null}
            <span
              aria-hidden
              className={cn(
                "relative mt-[3px] size-[8px] shrink-0 rounded-full transition-[background-color,box-shadow] duration-500 motion-reduce:transition-none @[12rem]:mt-1 @[12rem]:size-[15px]",
                SETTLE,
                done && "bg-primary/40",
                current && "bg-primary ring-[2px] ring-primary/20 @[12rem]:ring-4",
                !done && !current && "bg-muted",
              )}
            />
            <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
              <div className="min-w-0">
                <p className={cn("text-[6px] font-medium leading-[14px] @[12rem]:text-sm @[12rem]:leading-5", !current && "text-muted-foreground")}>{step.label}</p>
                {step.detail ? <p className="text-[5px] text-muted-foreground @[12rem]:text-xs">{step.detail}</p> : null}
              </div>
              {step.time ? <span className={cn("shrink-0 text-[6px] leading-[14px] tabular-nums @[12rem]:text-xs @[12rem]:leading-5", current ? "font-medium text-foreground" : "text-muted-foreground")}>{step.time}</span> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const FLAG_SIZES = { sm: 20, md: 28, lg: 36 } as const;

/**
 * A round country flag from an ISO 3166 alpha-2 code. Images come from a flag
 * CDN by default; pass `flagSrc` for your own set and `imageComponent` for a
 * framework image. A failed load falls back to the code on a well.
 */
export function FlagBadge({
  code,
  size = "md",
  flagSrc = (iso) => `https://flagcdn.com/w80/${iso.toLowerCase()}.png`,
  imageComponent: ImageComponent = "img",
  className,
}: {
  code: string;
  size?: keyof typeof FLAG_SIZES;
  flagSrc?: (code: string) => string;
  imageComponent?: ElementType;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const px = FLAG_SIZES[size];
  const iso = code.toUpperCase();
  if (failed) {
    return (
      <span
        role="img"
        aria-label={iso}
        className={cn("inline-grid shrink-0 place-items-center rounded-full text-[10px] font-semibold text-muted-foreground", WELL, className)}
        style={{ width: px, height: px }}
      >
        {iso}
      </span>
    );
  }
  return createElement(ImageComponent, {
    src: flagSrc(iso),
    alt: iso,
    width: px,
    height: px,
    loading: "lazy",
    onError: () => setFailed(true),
    className: cn("shrink-0 rounded-full object-cover", className),
    style: { width: px, height: px },
  });
}

// ==========================================
// CONV 1: gradient bars, small flag
// ==========================================
export interface GradientBarDatum {
  label: string;
  /** Long label for the tooltip, for example "August". */
  fullLabel?: string;
  value: number;
}

/**
 * Bars that fade from a tint of the theme colour at the top to nothing at the
 * floor, with one solid active bar carrying a dot and a hover card. The active
 * bar follows the pointer and stays where it last was; pass `activeIndex` to
 * control it. Arrow keys, Home and End move it.
 */
export function GradientBarChart({
  data,
  height = 140,
  activeIndex,
  defaultActiveIndex = null,
  onActiveChange,
  ticks = 4,
  formatAxis = (value) => String(value),
  formatValue = (value) => String(value),
  tooltipLabel,
  bottomPad = 28,
  ariaLabel,
  className,
}: {
  data: GradientBarDatum[];
  height?: number;
  /** Space under the plot for the month labels, in px. */
  bottomPad?: number;
  /** Controlled active bar. `null` for none. */
  activeIndex?: number | null;
  defaultActiveIndex?: number | null;
  onActiveChange?: (index: number | null) => void;
  /** Number of gridline steps above zero. */
  ticks?: number;
  formatAxis?: (value: number) => string;
  formatValue?: (value: number) => string;
  /** Small line above the value in the hover card, for example the series name. */
  tooltipLabel?: ReactNode;
  ariaLabel: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useWidth(rootRef);
  const { ready, t } = useReveal(rootRef);
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useControllableState<number | null>(activeIndex, defaultActiveIndex, onActiveChange);

  const n = data.length;
  const { ceiling, ticks: ticksList } = niceScale(Math.max(...data.map((d) => d.value), 1), ticks);
  const axisWidth = Math.max(...ticksList.map((tick) => formatAxis(tick).length)) * 5.6 + 8;
  const M = { t: 8, r: 0, b: bottomPad, l: Math.max(28, axisWidth + 6) };
  const pw = Math.max(width - M.l - M.r, 0);
  const ph = Math.max(height - M.t - M.b, 0);
  const y = (value: number) => M.t + ph - (value / ceiling) * ph;
  const band = n ? pw / n : 0;
  const barWidth = clamp(band * 0.84, 4, 40);
  const xAt = (i: number) => M.l + band * (i + 0.5);
  const step = Math.max(1, Math.ceil(22 / (band || 1)));

  const onMove = (event: PointerEvent<SVGRectElement>) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect || !n) return;
    setActive(clamp(Math.floor((event.clientX - rect.left - M.l) / band), 0, n - 1));
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!n) return;
    const at = active ?? -1;
    if (event.key === "ArrowRight") setActive(Math.min(at + 1, n - 1));
    else if (event.key === "ArrowLeft") setActive(at < 0 ? n - 1 : Math.max(at - 1, 0));
    else if (event.key === "Home") setActive(0);
    else if (event.key === "End") setActive(n - 1);
    else return;
    event.preventDefault();
  };

  const shown = active ?? null;
  const datum = shown !== null ? data[shown] : undefined;
  const cx = shown !== null ? xAt(shown) : 0;
  const top = datum ? y(datum.value) : 0;
  const flip = cx > width * 0.68;

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn("relative w-full rounded-2xl", FOCUS, className)}
      style={{ height }}
    >
      {width > 0 ? (
        <svg width={width} height={height} className="absolute inset-0 overflow-visible" aria-hidden>
          <defs>
            <linearGradient id={`${uid}-soft`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: tint("var(--primary)", 17) }} />
              <stop offset="100%" style={{ stopColor: tint("var(--primary)", 2) }} />
            </linearGradient>
            <linearGradient id={`${uid}-solid`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--primary)" }} />
              <stop offset="100%" style={{ stopColor: tint("var(--primary)", 8) }} />
            </linearGradient>
          </defs>

          {ticksList.map((tick, i) => (
            <g key={tick}>
              <line
                x1={M.l}
                x2={M.l + pw}
                y1={y(tick)}
                y2={y(tick)}
                stroke="currentColor"
                strokeDasharray={i === 0 ? undefined : "3 4"}
                className="text-foreground/[0.08]"
              />
              <text x={0} y={y(tick) + 3.5} className="fill-muted-foreground text-[10px] tabular-nums">
                {formatAxis(tick)}
              </text>
            </g>
          ))}

          {data.map((d, i) => {
            const h = Math.max((d.value / ceiling) * ph, d.value > 0 ? 3 : 0);
            const x = xAt(i) - barWidth / 2;
            return (
              <path
                key={i}
                d={barPath(x, y(d.value), barWidth, h, Math.min(barWidth / 3, 8), 3)}
                fill={`url(#${uid}-${shown === i ? "solid" : "soft"})`}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "50% 100%",
                  transform: ready ? "scaleY(1)" : "scaleY(0)",
                  transition: reducedSafe(t("transform", 800, i * 28), t("fill", 400)),
                }}
              />
            );
          })}

          {datum ? (
            <g style={{ transition: `opacity 300ms ${EASE}` }}>
              <line
                x1={cx}
                x2={cx}
                y1={top + 7}
                y2={top + (ph + M.t - top) * 0.55}
                strokeWidth={1.2}
                strokeLinecap="round"
                style={{ stroke: "var(--primary-foreground)", opacity: 0.55 }}
              />
              <circle cx={cx} cy={top} r={4.2} style={{ fill: "var(--primary)", stroke: "var(--card)", strokeWidth: 2 }} />
            </g>
          ) : null}

          {data.map((d, i) =>
            i % step === 0 ? (
              <text
                key={i}
                x={xAt(i)}
                y={M.t + ph + 18}
                textAnchor="middle"
                className={cn(
                  "text-[10px] transition-[fill] duration-500",
                  shown === i ? "fill-foreground font-semibold" : "fill-muted-foreground",
                )}
              >
                {d.label}
              </text>
            ) : null,
          )}

          <rect
            x={M.l}
            y={0}
            width={pw}
            height={height}
            fill="transparent"
            onPointerMove={onMove}
            onPointerDown={onMove}
          />
        </svg>
      ) : null}

      <div
        aria-hidden
        className="pointer-events-none absolute z-30"
        style={{
          left: flip ? cx - barWidth / 2 - 4 : cx + barWidth / 2 + 4,
          top: Math.max(top - 28, 0),
          opacity: datum ? 1 : 0,
          filter: datum ? "none" : "blur(6px)",
          transform: flip ? "translateX(-100%)" : undefined,
          transition: `left 240ms ${EASE}, top 240ms ${EASE}, opacity 180ms ease, filter 180ms ease`,
        }}
      >
        <div className="flex w-max items-center gap-2 rounded-xl bg-card py-2 pl-2.5 pr-3.5 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] ring-1 ring-[#F7F7F6] dark:ring-border/60">
          <span className="h-[14px] w-1 shrink-0 rounded-full bg-primary" />
          <div>
            {tooltipLabel ? <p className="text-[9px] leading-[11px] text-muted-foreground">{tooltipLabel}</p> : null}
            <p className="text-[11px] font-semibold leading-[14px] tabular-nums text-foreground">
              {datum ? formatValue(datum.value) : null}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * A round flag at any pixel size. `FlagBadge` only has three, so this scales
 * one down and keeps its image fallback.
 */
export function FlagMark({
  size = 14,
  ...flag
}: {
  size?: number;
  code: string;
  flagSrc?: (code: string) => string;
  imageComponent?: ElementType;
  className?: string;
}) {
  return (
    <span aria-hidden className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <span className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${size / FLAG_SIZES.sm})` }}>
        <FlagBadge size="sm" {...flag} />
      </span>
    </span>
  );
}

// ==========================================
// TICK RINGS (Conv 2)
// ==========================================
export interface TickRing {
  value: number;
  /** Value that fills the ring. Default 100. */
  max?: number;
  /** `primary` or `foreground` (a dark ring that follows the theme). */
  tone?: "primary" | "foreground";
  /** Spoken name of the ring, for example "Current speed". */
  label: string;
}

/**
 * Concentric rings of rounded ticks, full circle, filling clockwise from the
 * top. The first ring is the outer one. Unfilled ticks are `muted`. Children
 * render in the centre. It scales with its container (the SVG is a square
 * viewBox) and the fill ticks arrive one after another.
 */
export function TickRings({
  rings,
  ariaLabel,
  className,
  children,
}: {
  rings: TickRing[];
  ariaLabel: string;
  className?: string;
  children?: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(rootRef);
  const summary = rings.map((ring) => `${ring.label} ${ring.value}`).join(", ");
  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={`${ariaLabel}: ${summary}`}
      className={cn("relative mx-auto aspect-square w-full", className)}
    >
      <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
        {rings.map((ring, k) => {
          const outer = 50 - k * 14;
          const len = Math.max(3, 6 - k * 1.5);
          const mid = outer - len / 2;
          const count = Math.round((2 * Math.PI * mid) / 6.3);
          const filled = Math.round(clamp(ring.value / (ring.max ?? 100), 0, 1) * count);
          const color = ring.tone === "foreground" ? "var(--foreground)" : "var(--primary)";
          const width = Math.min(5.4, (2 * Math.PI * mid) / count - 0.9);
          return (
            <g key={ring.label}>
              {Array.from({ length: count }, (_, i) => {
                const on = i < filled;
                return (
                  <rect
                    key={i}
                    x={50 - width / 2}
                    y={50 - outer}
                    width={width}
                    height={len}
                    rx={Math.min(1.4, width / 2)}
                    transform={`rotate(${(360 / count) * i} 50 50)`}
                    style={{
                      fill: on ? color : "var(--muted)",
                      opacity: on && !ready ? 0 : 1,
                      transition: on ? t("opacity", 380, i * 14) : undefined,
                    }}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
      {children ? <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div> : null}
    </div>
  );
}
