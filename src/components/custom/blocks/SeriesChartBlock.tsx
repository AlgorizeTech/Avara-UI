"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  type ChartSeries,
  type ChartColor,
  FOCUS,
  getThemeColor,
  seriesColor,
  numberFormat,
  compactFormat,
  sum,
  ChartCard,
  type CartesianSeries,
  Cartesian,
} from "@/components/custom/ui/chart-kit";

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

export interface SeriesChartProps {
  /** The x labels shared by every series. */
  labels?: string[];
  /** The series to draw as stacked areas. */
  series?: ChartSeries[];
  /** Accent for the first series. A theme colour name, a CSS colour or a variable. */
  color?: ChartColor;
  valuePrefix?: string;
  valueSuffix?: string;
  /** Pixel height of the plot. */
  height?: number;
  showGrid?: boolean;
  title?: string;
  caption?: string;
  className?: string;
}

/** Several series stacked as areas over shared labels, with a crosshair tooltip and a legend that toggles series. */
export function SeriesChart({
  labels = [],
  series = [],
  color = "var(--primary)",
  valuePrefix = "",
  valueSuffix = "",
  height = 240,
  showGrid = true,
  title,
  caption,
  className,
}: SeriesChartProps) {
  return (
    <MultiAreaChart
      labels={labels}
      series={series}
      base={getThemeColor(color)}
      prefix={valuePrefix}
      suffix={valueSuffix}
      height={height}
      showGrid={showGrid}
      title={title}
      caption={caption}
      className={className}
    />
  );
}

export type { ChartColor, ChartSeries } from "@/components/custom/ui/chart-kit";
