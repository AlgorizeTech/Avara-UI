"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import {
  type ChartSeries,
  type ChartColor,
  WELL,
  getThemeColor,
  mix,
  numberFormat,
  sum,
  niceScale,
  type Point,
  useReveal,
  useHold,
  useTween,
  Tooltip,
  SegmentedTabs,
  ChartCard,
  reducedSafe,
} from "@/components/custom/ui/chart-kit";

// ==========================================
// 9. RADAR (tabbed versions, dashed baseline, summary)
// ==========================================
const RADAR_W = 380;
const RADAR_H = 300;

function RadarPlot({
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

export interface RadarChartProps {
  /** The radar axes. */
  labels?: string[];
  /** One tab per series, the last one open at first. */
  series?: ChartSeries[];
  /** A series drawn dashed behind the selected one, to compare against. */
  baseline?: ChartSeries;
  /** Accent for the first series. A theme colour name, a CSS colour or a variable. */
  color?: ChartColor;
  title?: string;
  caption?: string;
  className?: string;
}

/** A radar over shared axes. One tab per series, with an optional dashed baseline to compare against. */
export function RadarChart({
  labels = [],
  series = [],
  baseline,
  color = "var(--primary)",
  title,
  caption,
  className,
}: RadarChartProps) {
  return (
    <RadarPlot
      labels={labels}
      series={series}
      baseline={baseline}
      base={getThemeColor(color)}
      title={title}
      caption={caption}
      className={className}
    />
  );
}

export type { ChartColor, ChartSeries } from "@/components/custom/ui/chart-kit";
