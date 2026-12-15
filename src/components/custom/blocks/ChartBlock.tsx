"use client";

/**
 * Bar, line, pie, donut, donut-legend and stacked-bar charts over one `data`
 * array. The other chart types are their own items now (series-chart,
 * radar-chart, metrics-overview-chart, traffic-sources-chart,
 * visitors-by-country-chart); `type` still accepts their old values and
 * forwards to them for one release.
 */
import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, useSwapBlur } from "@/lib/animate";
import {
  type ChartDataPoint,
  type ChartSeries,
  type ChartColor,
  FOCUS,
  getThemeColor,
  numberFormat,
  compactFormat,
  formatShare,
  sum,
  clamp,
  useReveal,
  useHold,
  Tooltip,
  type ShareItem,
  makeShares,
  LegendList,
  reducedSafe,
  type CartesianSeries,
  Cartesian,
} from "@/components/custom/ui/chart-kit";
import { MetricsOverviewChart, type MetricTabItem } from "./MetricsOverviewChartBlock";
import { TrafficSourcesChart } from "./TrafficSourcesChartBlock";
import { VisitorsByCountryChart } from "./VisitorsByCountryChartBlock";
import { RadarChart } from "./RadarChartBlock";
import { SeriesChart } from "./SeriesChartBlock";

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
        <SeriesChart
          labels={labels}
          series={series}
          color={color}
          valuePrefix={valuePrefix}
          valueSuffix={valueSuffix}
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
          color={color}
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

export type { ChartColor, ChartDataPoint, ChartSeries } from "@/components/custom/ui/chart-kit";
export {
  MetricsOverviewChart,
  defaultOverviewMetrics,
  type MetricTabItem,
  type MetricTabPoint,
  type MetricsOverviewChartProps,
} from "./MetricsOverviewChartBlock";
export { TrafficSourcesChart, type TrafficSourcesChartProps } from "./TrafficSourcesChartBlock";
export { VisitorsByCountryChart, type VisitorsByCountryChartProps } from "./VisitorsByCountryChartBlock";
