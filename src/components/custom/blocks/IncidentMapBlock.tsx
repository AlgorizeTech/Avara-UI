"use client";

import { cn } from "@/lib/utils";
import { CircleAlertIcon, ClockIcon, InfoIcon, SirenIcon } from "@/components/custom/ui/animated-icons";
import {
  BlurIn,
  Dot,
  MapBadge,
  FLOAT_SURFACE,
  MapCanvas,
  MapControls,
  MapMarker,
  mapHeightStyle,
  PillTabs,
  resolveAccent,
  TRAY_SURFACE,
  useMapCamera,
  useMapMoved,
  type LngLat,
  type MapAccent,
} from "@/components/custom/ui/map-kit";
import { useMemo, useState } from "react";

// ==========================================
// TYPES
// ==========================================
export type IncidentSeverity = "critical" | "warning" | "info";

export interface Incident {
  id: string;
  title: string;
  severity: IncidentSeverity;
  /** e.g. "2m ago". */
  time: string;
  lngLat: LngLat;
}

export interface IncidentMapProps {
  incidents?: Incident[];
  color?: MapAccent;
  center?: LngLat;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
  onSelect?: (incident: Incident) => void;
}

const SEVERITY_COLOR: Record<IncidentSeverity, string> = {
  critical: "#ef4444",
  warning: "#f59e0b",
  info: "#3b82f6",
};
function SeverityIcon({ severity }: { severity: IncidentSeverity }) {
  if (severity === "critical") return <SirenIcon className="size-4" />;
  if (severity === "warning") return <CircleAlertIcon className="size-4" />;
  return <InfoIcon className="size-4" />;
}
const RANK: Record<IncidentSeverity, number> = { critical: 3, warning: 2, info: 1 };

export const DEFAULT_INCIDENTS: Incident[] = [
  { id: "i1", title: "Substation voltage drop", severity: "critical", time: "2m ago", lngLat: [-73.9845, 40.7585] },
  { id: "i2", title: "Fiber trunk latency", severity: "critical", time: "5m ago", lngLat: [-73.9812, 40.7542] },
  { id: "i3", title: "Dispatch gateway timeout", severity: "warning", time: "8m ago", lngLat: [-73.9889, 40.7518] },
  { id: "i4", title: "Sensor packet loss", severity: "warning", time: "11m ago", lngLat: [-73.9794, 40.7604] },
  { id: "i5", title: "Dock 4 offline", severity: "critical", time: "14m ago", lngLat: [-74.0062, 40.7145] },
  { id: "i6", title: "Route cache stale", severity: "info", time: "18m ago", lngLat: [-74.0014, 40.7182] },
  { id: "i7", title: "Queue depth elevated", severity: "warning", time: "22m ago", lngLat: [-73.9896, 40.7332] },
  { id: "i8", title: "Backup node synced", severity: "info", time: "27m ago", lngLat: [-73.9811, 40.7385] },
  { id: "i9", title: "Cold-chain alert", severity: "warning", time: "31m ago", lngLat: [-73.9632, 40.7695] },
  { id: "i10", title: "Firmware update queued", severity: "info", time: "39m ago", lngLat: [-73.998, 40.744] },
];

// ==========================================
// MAP LAYER
// ==========================================
const CELL = 64; // px: incidents closer than this on screen merge into one bubble

function IncidentLayer({
  incidents,
  selected,
  onPick,
}: {
  incidents: Incident[];
  selected?: Incident;
  onPick: (i: Incident) => void;
}) {
  const { map, flyTo, fitTo } = useMapCamera();
  const moved = useMapMoved();

  // Grid clustering in screen space, re-run whenever the camera settles.
  const groups = useMemo(() => {
    const cells = new Map<string, Incident[]>();
    for (const inc of incidents) {
      const p = map.project(inc.lngLat);
      const key = `${Math.floor(p.x / CELL)}:${Math.floor(p.y / CELL)}`;
      cells.set(key, [...(cells.get(key) ?? []), inc]);
    }
    return [...cells.values()];
    // moved re-runs this when the camera settles.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incidents, map, moved]);

  return (
    <>
      {groups.map((group, i) => {
        const worst = group.reduce((a, b) => (RANK[b.severity] > RANK[a.severity] ? b : a));
        const color = SEVERITY_COLOR[worst.severity];
        const lngLat: LngLat = [
          group.reduce((a, g) => a + g.lngLat[0], 0) / group.length,
          group.reduce((a, g) => a + g.lngLat[1], 0) / group.length,
        ];
        const key = group.map((g) => g.id).sort().join("+");
        if (group.length === 1) {
          const inc = group[0];
          const active = inc.id === selected?.id;
          return (
            <MapMarker key={key} lngLat={lngLat} anchor="bottom" delay={150 + i * 40} zIndex={active ? 3 : 1}>
              <MapBadge
                ariaLabel={`${inc.title}, ${inc.severity}`}
                color={color}
                active={active}
                ping={inc.severity === "critical" || active}
                icon={<SeverityIcon severity={inc.severity} />}
                onClick={() => {
                  onPick(inc);
                  flyTo(inc.lngLat);
                }}
              />
            </MapMarker>
          );
        }
        return (
          <MapMarker key={key} lngLat={lngLat} delay={150 + i * 40} zIndex={2}>
            <button
              type="button"
              aria-label={`${group.length} incidents, worst ${worst.severity}. Zoom in`}
              onClick={() => fitTo(group.map((g) => g.lngLat), 120)}
              style={{ background: color, ["--c" as string]: color }}
              className="grid size-9 place-items-center rounded-full text-xs font-semibold tabular-nums text-white shadow-[0_0_0_4px_color-mix(in_oklab,var(--c)_22%,transparent),0_6px_14px_-6px_rgba(0,0,0,0.4)] outline-offset-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 focus-visible:outline-2 focus-visible:outline-ring"
            >
              {group.length}
            </button>
          </MapMarker>
        );
      })}
      <MapControls />
      <BlurIn
        key={selected?.id ?? "none"}
        delay={selected ? 0 : 350}
        className={cn("absolute inset-x-3 bottom-3 z-10 p-3 sm:right-auto sm:w-80", FLOAT_SURFACE)}
      >
        {selected ? (
          <div className="flex items-center gap-3">
            <Dot color={SEVERITY_COLOR[selected.severity]} size={12} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{selected.title}</p>
              <p className="text-xs text-muted-foreground capitalize">{selected.severity}</p>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
              <ClockIcon className="size-4" />
              {selected.time}
            </span>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {incidents.length} {incidents.length === 1 ? "incident" : "incidents"} on the map. Select a bubble to zoom in.
          </p>
        )}
      </BlurIn>
    </>
  );
}

// ==========================================
// COMPONENT
// ==========================================
export default function IncidentMap({
  incidents = DEFAULT_INCIDENTS,
  color = "primary",
  center = [-73.989, 40.735],
  zoom = 11.4,
  height = 520,
  className,
  lightStyleUrl,
  darkStyleUrl,
  onSelect,
}: IncidentMapProps) {
  const accent = resolveAccent(color);
  const [severity, setSeverity] = useState("all");
  const [selectedId, setSelectedId] = useState<string | undefined>();

  const options = [
    { value: "all", label: "All", count: incidents.length },
    ...(["critical", "warning", "info"] as IncidentSeverity[])
      .filter((s) => incidents.some((i) => i.severity === s))
      .map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1), count: incidents.filter((i) => i.severity === s).length })),
  ];
  const visible = severity === "all" ? incidents : incidents.filter((i) => i.severity === severity);
  const selected = visible.find((i) => i.id === selectedId);

  return (
    <section aria-label="Incident map" className={cn(TRAY_SURFACE, "p-1.5", className)} style={mapHeightStyle(height)}>
      <MapCanvas
        center={center}
        zoom={zoom}
        accent={accent}
        lightStyleUrl={lightStyleUrl}
        darkStyleUrl={darkStyleUrl}
        className="h-[440px] rounded-[1.25rem] md:h-[var(--map-h)]"
      >
        <BlurIn className="absolute top-3 left-3 z-10 max-w-[calc(100%-4.5rem)]">
          <PillTabs
            options={options}
            value={severity}
            onChange={(v) => {
              setSeverity(v);
              setSelectedId(undefined);
            }}
            label="Severity"
            floating
          />
        </BlurIn>
        <IncidentLayer
          incidents={visible}
          selected={selected}
          onPick={(i) => {
            setSelectedId(i.id);
            onSelect?.(i);
          }}
        />
      </MapCanvas>
    </section>
  );
}
