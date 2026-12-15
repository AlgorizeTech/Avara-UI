"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  ChartColumnBigIcon,
  ChartSplineIcon,
  MailIcon,
  PenLineIcon,
  UserPlusIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";
import {
  WELL,
  getThemeColor,
  numberFormat,
  wholeFormat,
  compactFormat,
  sum,
  formatMoney,
  formatChange,
  type TipFooter,
  SegmentedTabs,
  ChartCard,
  DeltaBadge,
  type CartesianSeries,
  Cartesian,
} from "@/components/custom/ui/chart-kit";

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
