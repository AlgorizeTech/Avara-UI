"use client";

import { cn } from "@/lib/utils";
import { BikeIcon, ClockIcon, TruckIcon } from "@/components/custom/ui/animated-icons";
import {
  BlurIn,
  Dot,
  MapBadge,
  FLOAT_SURFACE,
  MapCanvas,
  MapControls,
  MapLine,
  MapMarker,
  mapHeightStyle,
  PillTabs,
  resolveAccent,
  TRAY_SURFACE,
  useMapCamera,
  type LngLat,
  type MapAccent,
} from "@/components/custom/ui/map-kit";
import { useState } from "react";

// ==========================================
// TYPES
// ==========================================
export type UnitStatus = "en-route" | "delivering" | "loading" | "idle";

export interface DispatchUnit {
  id: string;
  label: string;
  driver: string;
  /** Picks the marker icon. Defaults to a van. */
  vehicle?: "bike" | "van";
  status: UnitStatus;
  /** Minutes until the unit's next drop. */
  etaMin?: number;
  lngLat: LngLat;
}

export interface DispatchMapProps {
  units?: DispatchUnit[];
  /** Optional corridor drawn under the units. */
  route?: LngLat[];
  color?: MapAccent;
  center?: LngLat;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
  onSelect?: (unit: DispatchUnit) => void;
}

const STATUS_LABEL: Record<UnitStatus, string> = {
  "en-route": "En route",
  delivering: "Delivering",
  loading: "Loading",
  idle: "Idle",
};
/** The vehicle says what it is; the colour and halo say what it is doing. */
function UnitIcon({ vehicle }: { vehicle?: DispatchUnit["vehicle"] }) {
  return vehicle === "bike" ? <BikeIcon className="size-4" /> : <TruckIcon className="size-4" />;
}
const STATUS_COLOR: Record<UnitStatus, string> = {
  "en-route": "var(--primary)",
  delivering: "#10b981",
  loading: "#f59e0b",
  idle: "#a1a1aa",
};

export const DEFAULT_UNITS: DispatchUnit[] = [
  { id: "bike-14", vehicle: "bike", label: "Bike 14", driver: "Maya", status: "en-route", etaMin: 6, lngLat: [-122.3365, 47.6145] },
  { id: "van-03", label: "Van 03", driver: "Liam", status: "loading", etaMin: 12, lngLat: [-122.3321, 47.6062] },
  { id: "bike-22", vehicle: "bike", label: "Bike 22", driver: "Aria", status: "delivering", etaMin: 3, lngLat: [-122.3493, 47.6205] },
  { id: "van-07", label: "Van 07", driver: "Noah", status: "en-route", etaMin: 9, lngLat: [-122.3402, 47.6118] },
  { id: "bike-31", vehicle: "bike", label: "Bike 31", driver: "Zoe", status: "idle", lngLat: [-122.3267, 47.6159] },
];

export const DEFAULT_DISPATCH_ROUTE: LngLat[] = [
  [-122.3493, 47.6205],
  [-122.3428, 47.6172],
  [-122.3365, 47.6145],
  [-122.3342, 47.6101],
  [-122.3321, 47.6062],
];

// ==========================================
// MAP LAYER
// ==========================================
function DispatchLayer({
  units,
  all,
  selected,
  onPick,
}: {
  units: DispatchUnit[];
  all: DispatchUnit[];
  selected?: DispatchUnit;
  onPick: (u: DispatchUnit) => void;
}) {
  const { flyTo } = useMapCamera();
  const quickest = all.filter((u) => u.etaMin !== undefined).sort((a, b) => a.etaMin! - b.etaMin!)[0];
  return (
    <>
      {units.map((u, i) => {
        const active = u.id === selected?.id;
        return (
          <MapMarker key={u.id} lngLat={u.lngLat} anchor="bottom" delay={200 + i * 55} zIndex={active ? 3 : 1}>
            <MapBadge
              ariaLabel={`${u.label}, ${STATUS_LABEL[u.status]}`}
              color={STATUS_COLOR[u.status]}
              active={active}
              ping={active || u.status === "delivering"}
              icon={<UnitIcon vehicle={u.vehicle} />}
              label={<span className="pr-2">{u.label}</span>}
              onClick={() => {
                onPick(u);
                flyTo(u.lngLat);
              }}
            />
          </MapMarker>
        );
      })}
      <MapControls />
      <BlurIn
        key={selected?.id ?? "summary"}
        delay={selected ? 0 : 350}
        className={cn("absolute inset-x-3 bottom-3 z-10 p-3 sm:right-auto sm:w-80", FLOAT_SURFACE)}
      >
        {selected ? (
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {selected.label} <span className="text-muted-foreground">· {selected.driver}</span>
              </p>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Dot color={STATUS_COLOR[selected.status]} size={8} className="ring-0" />
                {STATUS_LABEL[selected.status]}
              </p>
            </div>
            {selected.etaMin !== undefined && (
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#F7F7F6] px-3 py-1.5 text-xs font-medium tabular-nums text-foreground dark:bg-background/50">
                <ClockIcon className="size-4" />
                {selected.etaMin} min
              </span>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              ["Units", String(all.length)],
              ["Delivering", String(all.filter((u) => u.status === "delivering").length)],
              ["Next drop", quickest ? `${quickest.etaMin} min` : "–"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-[#F7F7F6] px-2 py-2 dark:bg-background/50">
                <p className="text-sm font-semibold tabular-nums text-foreground">{value}</p>
                <p className="text-[11px] text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        )}
      </BlurIn>
    </>
  );
}

// ==========================================
// COMPONENT
// ==========================================
export default function DispatchMap({
  units = DEFAULT_UNITS,
  route = DEFAULT_DISPATCH_ROUTE,
  color = "primary",
  center = [-122.3395, 47.6125],
  zoom = 13.2,
  height = 520,
  className,
  lightStyleUrl,
  darkStyleUrl,
  onSelect,
}: DispatchMapProps) {
  const accent = resolveAccent(color);
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState<string | undefined>();

  const present = (Object.keys(STATUS_LABEL) as UnitStatus[]).filter((s) => units.some((u) => u.status === s));
  const options = [
    { value: "all", label: "All", count: units.length },
    ...present.map((s) => ({ value: s, label: STATUS_LABEL[s], count: units.filter((u) => u.status === s).length })),
  ];
  const visible = status === "all" ? units : units.filter((u) => u.status === status);
  const selected = visible.find((u) => u.id === selectedId);

  return (
    <section aria-label="Dispatch map" className={cn(TRAY_SURFACE, "p-1.5", className)} style={mapHeightStyle(height)}>
      <MapCanvas
        center={center}
        zoom={zoom}
        accent={accent}
        lightStyleUrl={lightStyleUrl}
        darkStyleUrl={darkStyleUrl}
        className="h-[460px] rounded-[1.25rem] md:h-[var(--map-h)]"
      >
        {route.length > 1 && <MapLine id="dispatch-route" coordinates={route} color={accent} width={3} opacity={0.35} />}
        <BlurIn className="absolute top-3 left-3 z-10 max-w-[calc(100%-4.5rem)]">
          <PillTabs
            options={options}
            value={status}
            onChange={(v) => {
              setStatus(v);
              setSelectedId(undefined);
            }}
            label="Unit status"
            floating
          />
        </BlurIn>
        <DispatchLayer
          units={visible}
          all={units}
          selected={selected}
          onPick={(u) => {
            setSelectedId(u.id);
            onSelect?.(u);
          }}
        />
      </MapCanvas>
    </section>
  );
}
