"use client";

import { cn } from "@/lib/utils";
import { RadioIcon } from "@/components/custom/ui/animated-icons";
import {
  BlurIn,
  MapBadge,
  MapCanvas,
  MapControls,
  MapMarker,
  mapHeightStyle,
  resolveAccent,
  TRAY_SURFACE,
  useGeoLayer,
  useMapCamera,
  withAlpha,
  type LngLat,
  type MapAccent,
} from "@/components/custom/ui/map-kit";
import { useMemo, useState } from "react";

// ==========================================
// TYPES
// ==========================================
export interface CoverageZone {
  id: string;
  name: string;
  /** Share of capacity in use, 0 to 100. */
  capacity: number;
  /** Zone colour: hex works everywhere, other CSS colours work on the tiles only. */
  color: string;
  /** Closed ring of [lng, lat] points (first point repeated at the end). */
  polygon: LngLat[];
}

export interface CoverageMapProps {
  zones?: CoverageZone[];
  color?: MapAccent;
  center?: LngLat;
  zoom?: number;
  /** Map height from the md breakpoint up. */
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
  onSelect?: (zone: CoverageZone) => void;
}

export const DEFAULT_ZONES: CoverageZone[] = [
  {
    id: "north", name: "North same-day", capacity: 84, color: "#6366f1",
    polygon: [[-97.776, 30.348], [-97.758, 30.368], [-97.716, 30.365], [-97.698, 30.342], [-97.706, 30.312], [-97.742, 30.306], [-97.772, 30.318], [-97.776, 30.348]],
  },
  {
    id: "core", name: "Core express", capacity: 96, color: "#10b981",
    polygon: [[-97.778, 30.285], [-97.752, 30.302], [-97.712, 30.298], [-97.702, 30.274], [-97.714, 30.246], [-97.748, 30.24], [-97.776, 30.258], [-97.778, 30.285]],
  },
  {
    id: "south", name: "South scheduled", capacity: 71, color: "#f59e0b",
    polygon: [[-97.788, 30.222], [-97.762, 30.238], [-97.72, 30.234], [-97.712, 30.205], [-97.728, 30.182], [-97.768, 30.184], [-97.786, 30.2], [-97.788, 30.222]],
  },
];

const centroid = (ring: LngLat[]): LngLat => {
  const pts = ring.slice(0, -1);
  return [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
};

// ==========================================
// MAP LAYER
// ==========================================
function ZoneLayer({
  zones,
  selectedId,
  onPick,
}: {
  zones: CoverageZone[];
  selectedId?: string;
  onPick: (z: CoverageZone) => void;
}) {
  const { fitTo } = useMapCamera();
  const data = useMemo<GeoJSON.FeatureCollection>(
    () => ({
      type: "FeatureCollection",
      features: zones.map((z) => ({
        type: "Feature",
        properties: { id: z.id, fill: withAlpha(z.color, 1), on: z.id === selectedId ? 1 : 0 },
        geometry: { type: "Polygon", coordinates: [z.polygon] },
      })),
    }),
    [zones, selectedId],
  );
  useGeoLayer("coverage-zones", data, [
    {
      id: "coverage-fill",
      type: "fill",
      paint: { "fill-color": ["get", "fill"], "fill-opacity": ["case", ["==", ["get", "on"], 1], 0.34, 0.16] },
    },
    {
      id: "coverage-edge",
      type: "line",
      layout: { "line-join": "round" },
      paint: { "line-color": ["get", "fill"], "line-width": 1.5, "line-opacity": ["case", ["==", ["get", "on"], 1], 0.8, 0.35] },
    },
  ]);

  return (
    <>
      {zones.map((z, i) => (
        <MapMarker key={z.id} lngLat={centroid(z.polygon)} anchor="bottom" delay={250 + i * 55}>
          <MapBadge
            ariaLabel={`${z.name}, ${z.capacity}% capacity`}
            color={z.color}
            active={z.id === selectedId}
            icon={<RadioIcon className="size-4" />}
            label={<span className="pr-2">{z.capacity}%</span>}
            onClick={() => {
              onPick(z);
              fitTo(z.polygon, 70);
            }}
          />
        </MapMarker>
      ))}
      <MapControls />
    </>
  );
}

// ==========================================
// COMPONENT
// ==========================================
export default function CoverageMap({
  zones = DEFAULT_ZONES,
  color = "primary",
  center = [-97.742, 30.272],
  zoom = 10.4,
  height = 460,
  className,
  lightStyleUrl,
  darkStyleUrl,
  onSelect,
}: CoverageMapProps) {
  const accent = resolveAccent(color);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const pick = (z: CoverageZone) => {
    setSelectedId((cur) => (cur === z.id ? undefined : z.id));
    onSelect?.(z);
  };

  return (
    <section aria-label="Coverage map" className={cn(TRAY_SURFACE, "p-1.5", className)} style={mapHeightStyle(height)}>
      <MapCanvas
        center={center}
        zoom={zoom}
        accent={accent}
        lightStyleUrl={lightStyleUrl}
        darkStyleUrl={darkStyleUrl}
        className="h-80 rounded-[1.25rem] md:h-[var(--map-h)]"
      >
        <ZoneLayer zones={zones} selectedId={selectedId} onPick={pick} />
      </MapCanvas>
      <ul className="mt-1.5 grid gap-1.5 sm:grid-cols-2 md:grid-cols-3">
        {zones.map((z, i) => {
          const active = z.id === selectedId;
          return (
            <BlurIn as="li" key={z.id} delay={300 + i * 55}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => pick(z)}
                className={cn(
                  "w-full rounded-[1.25rem] p-3 text-left outline-offset-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-ring",
                  active ? "bg-[#EFEFED] dark:bg-background/70" : "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70",
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-foreground">
                    <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: z.color }} />
                    <span className="truncate">{z.name}</span>
                  </span>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">{z.capacity}%</span>
                </span>
                <span className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-card">
                  <span
                    className="block h-full rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${z.capacity}%`, background: z.color }}
                  />
                </span>
              </button>
            </BlurIn>
          );
        })}
      </ul>
    </section>
  );
}
