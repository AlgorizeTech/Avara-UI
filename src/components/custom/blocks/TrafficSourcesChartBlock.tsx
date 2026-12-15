"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  type ChartDataPoint,
  WELL,
  getThemeColor,
  numberFormat,
  formatShare,
  sum,
  clamp,
  useReveal,
  useHold,
  Tooltip,
  ChartCard,
  type ShareItem,
  makeShares,
  allocateUnits,
  LegendList,
  reducedSafe,
  unitRange,
} from "@/components/custom/ui/chart-kit";

const GAUGE_TICKS = 44;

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
