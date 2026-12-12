"use client";

import { cn } from "@/lib/utils";
import { CheckIcon, FlagIcon, MapPinIcon, TruckIcon, WarehouseIcon } from "@/components/custom/ui/animated-icons";
import {
  BlurIn,
  MapBadge,
  accentCss,
  FLOAT_SURFACE,
  MapCanvas,
  MapControls,
  MapFit,
  MapLine,
  MapMarker,
  mapHeightStyle,
  onAccentCss,
  resolveAccent,
  TRAY_SURFACE,
  type LngLat,
  type MapAccent,
} from "@/components/custom/ui/map-kit";
import { useEffect, useMemo, useState } from "react";

// ==========================================
// TYPES
// ==========================================
export interface RouteStop {
  id: string;
  label: string;
  /** e.g. "Arrive 9:19 AM". */
  detail?: string;
  lngLat: LngLat;
}

export interface RouteMapProps {
  /** First stop is the origin, last is the destination. */
  stops?: RouteStop[];
  /** The road line the route follows, in order from origin to destination. */
  path?: LngLat[];
  /** Animates a courier along the path. Off shows the planned route only. */
  live?: boolean;
  /** Total trip time in minutes, used for the ETA. */
  durationMin?: number;
  color?: MapAccent;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
}

export const DEFAULT_ROUTE_STOPS: RouteStop[] = [
  { id: "depot", label: "Embarcadero depot", detail: "Departed 9:12 AM", lngLat: [-122.4005, 37.7955] },
  { id: "market", label: "Market Street", detail: "Arrive 9:19 AM", lngLat: [-122.3965, 37.7855] },
  { id: "chase", label: "Chase Center", detail: "Arrive 9:26 AM", lngLat: [-122.3877, 37.768] },
];

export const DEFAULT_ROUTE_PATH: LngLat[] = [
  [-122.4005, 37.7955],
  [-122.3982, 37.7905],
  [-122.3965, 37.7855],
  [-122.3935, 37.781],
  [-122.3905, 37.7755],
  [-122.3888, 37.771],
  [-122.3877, 37.768],
];

// ==========================================
// GEOMETRY
// ==========================================
/** Splits the path at fraction t of its length. Returns the point and both halves. */
function splitPath(path: LngLat[], t: number) {
  const seg = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let target = Math.min(Math.max(t, 0), 1) * total;
  let i = 0;
  while (i < seg.length - 1 && target > seg[i]) target -= seg[i++];
  const f = seg[i] ? target / seg[i] : 0;
  const a = path[i];
  const b = path[i + 1];
  const point: LngLat = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  return { point, done: [...path.slice(0, i + 1), point], left: [point, ...path.slice(i + 1)] };
}

// ==========================================
// COMPONENT
// ==========================================
export default function RouteMap({
  stops = DEFAULT_ROUTE_STOPS,
  path = DEFAULT_ROUTE_PATH,
  live = false,
  durationMin = 14,
  color = "primary",
  zoom = 12.6,
  height = 520,
  className,
  lightStyleUrl,
  darkStyleUrl,
}: RouteMapProps) {
  const accent = resolveAccent(color);
  const accentDom = accentCss(color);
  const [progress, setProgress] = useState(0.35);

  // One loop of the route takes about 40 s; paused for reduced motion.
  useEffect(() => {
    if (!live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      acc += now - last;
      last = now;
      if (acc > 40) {
        const dt = acc;
        acc = 0;
        setProgress((p) => (p >= 1 ? 0.08 : Math.min(1, p + dt / 40000)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live]);

  const split = useMemo(() => splitPath(path, live ? progress : 1), [path, live, progress]);
  const minutesLeft = Math.max(1, Math.round(durationMin * (1 - (live ? progress : 0))));
  const center: LngLat = [
    (Math.min(...path.map((p) => p[0])) + Math.max(...path.map((p) => p[0]))) / 2,
    (Math.min(...path.map((p) => p[1])) + Math.max(...path.map((p) => p[1]))) / 2,
  ];

  return (
    <section aria-label="Route map" className={cn(TRAY_SURFACE, "p-1.5", className)} style={mapHeightStyle(height)}>
      <MapCanvas
        center={center}
        zoom={zoom}
        accent={accent}
        lightStyleUrl={lightStyleUrl}
        darkStyleUrl={darkStyleUrl}
        className="h-[460px] rounded-[1.25rem] md:h-[var(--map-h)]"
      >
        <MapFit points={path} cardHeight={stops.length * 30 + 110} cardWidth={320} />
        <MapLine id="route-todo" coordinates={live ? split.left : path} color={accent} width={4} dashed={live} opacity={live ? 0.55 : 0.95} />
        {live && <MapLine id="route-done" coordinates={split.done} color={accent} width={5} />}

        {stops.map((stop, i) => {
          const passed = live && i < stops.length - 1 && progress > (i / (stops.length - 1));
          return (
            <MapMarker key={stop.id} lngLat={stop.lngLat} anchor="bottom" delay={250 + i * 55}>
              <MapBadge
                ariaLabel={stop.label}
                color={passed ? "#10b981" : i === stops.length - 1 ? "var(--foreground)" : accentDom}
                icon={
                  passed ? (
                    <CheckIcon className="size-4" animateOnMount />
                  ) : i === 0 ? (
                    <WarehouseIcon className="size-4" />
                  ) : i === stops.length - 1 ? (
                    <FlagIcon className="size-4" />
                  ) : (
                    <MapPinIcon className="size-4" />
                  )
                }
                label={<span className="hidden pr-2 sm:inline">{stop.label}</span>}
              />
            </MapMarker>
          );
        })}

        {live && (
          <MapMarker lngLat={split.point} delay={500} zIndex={2}>
            <span
              className="avara-map-ping grid size-9 place-items-center rounded-full shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)]"
              style={{ background: accentDom, color: onAccentCss(accentDom), "--avara-ping": accentDom } as React.CSSProperties}
              role="img"
              aria-label="Courier position"
            >
              <TruckIcon className="size-4" />
            </span>
          </MapMarker>
        )}

        <MapControls />

        <BlurIn delay={350} className={cn("absolute inset-x-3 bottom-3 z-10 p-3 sm:right-auto sm:w-80", FLOAT_SURFACE)}>
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-medium text-foreground">
              {live ? `Arriving in ${minutesLeft} min` : `${stops.length} stops · ${durationMin} min`}
            </p>
            <p className="truncate text-xs text-muted-foreground">{stops[stops.length - 1]?.label}</p>
          </div>
          {live && (
            <div
              role="progressbar"
              aria-label="Trip progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#F7F7F6] dark:bg-background/50"
            >
              <div className="h-full rounded-full" style={{ width: `${progress * 100}%`, background: accentDom }} />
            </div>
          )}
          <ol className="mt-3 flex flex-col gap-2">
            {stops.map((stop, i) => {
              const passed = live && progress > i / (stops.length - 1) && i < stops.length - 1;
              return (
                <BlurIn as="li" key={stop.id} delay={420 + i * 55} x={-14} y={0} className="flex items-center gap-2.5 text-xs">
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full",
                      passed ? "bg-emerald-500 text-white" : "bg-[#F7F7F6] text-muted-foreground dark:bg-background/50",
                    )}
                  >
                    {passed ? <CheckIcon className="size-3" /> : <span className="text-[10px] tabular-nums">{i + 1}</span>}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium text-foreground">{stop.label}</span>
                  {stop.detail && <span className="shrink-0 text-muted-foreground">{stop.detail}</span>}
                </BlurIn>
              );
            })}
          </ol>
        </BlurIn>
      </MapCanvas>
    </section>
  );
}
