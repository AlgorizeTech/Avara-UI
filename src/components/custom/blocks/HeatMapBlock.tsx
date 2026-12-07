"use client";

import { cn } from "@/lib/utils";
import {
  BlurIn,
  FLOAT_SURFACE,
  MapCanvas,
  MapControls,
  mapHeightStyle,
  PillTabs,
  resolveAccent,
  TRAY_SURFACE,
  useGeoLayer,
  withAlpha,
  type LngLat,
  type MapAccent,
} from "@/components/custom/ui/map-kit";
import { useMemo, useState } from "react";

// ==========================================
// TYPES
// ==========================================
export interface HeatPoint {
  lngLat: LngLat;
  /** 0 to 1. */
  intensity: number;
}

export interface HeatLayer {
  id: string;
  label: string;
  points: HeatPoint[];
}

export interface HeatMapProps {
  /** One tab per layer, e.g. morning, midday and evening. */
  layers?: HeatLayer[];
  /** What the intensity counts, used in the legend. */
  unit?: string;
  color?: MapAccent;
  center?: LngLat;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
}

const hub: LngLat[] = [
  [-73.9855, 40.758], [-73.984, 40.7549], [-73.9776, 40.7614], [-73.9857, 40.7484], [-73.988, 40.7425],
  [-73.9911, 40.7359], [-73.9866, 40.7306], [-73.9985, 40.7223], [-74.006, 40.7128], [-74.0088, 40.7061],
  [-73.9819, 40.7681], [-73.9566, 40.7736], [-73.9934, 40.7505], [-73.9942, 40.7282], [-73.9875, 40.7195],
];
const weights = (w: number[]): HeatPoint[] => hub.map((lngLat, i) => ({ lngLat, intensity: w[i] }));

export const DEFAULT_HEAT_LAYERS: HeatLayer[] = [
  { id: "morning", label: "Morning", points: weights([0.5, 0.45, 0.4, 0.62, 0.5, 0.35, 0.3, 0.42, 1, 0.9, 0.3, 0.25, 0.55, 0.3, 0.35]) },
  { id: "midday", label: "Midday", points: weights([1, 0.9, 0.85, 0.92, 0.72, 0.8, 0.65, 0.78, 0.6, 0.5, 0.7, 0.55, 0.86, 0.74, 0.68]) },
  { id: "evening", label: "Evening", points: weights([0.7, 0.8, 0.5, 0.45, 0.85, 1, 0.95, 0.9, 0.55, 0.6, 0.35, 0.3, 0.6, 0.98, 0.9]) },
];

// ==========================================
// MAP LAYER
// ==========================================
function HeatLayerView({ points, accent }: { points: HeatPoint[]; accent: string }) {
  const data = useMemo<GeoJSON.FeatureCollection>(
    () => ({
      type: "FeatureCollection",
      features: points.map((p) => ({
        type: "Feature",
        properties: { w: p.intensity },
        geometry: { type: "Point", coordinates: p.lngLat },
      })),
    }),
    [points],
  );
  useGeoLayer("heat", data, [
    {
      id: "heat-layer",
      type: "heatmap",
      paint: {
        "heatmap-weight": ["get", "w"],
        "heatmap-intensity": 2,
        "heatmap-radius": ["interpolate", ["linear"], ["zoom"], 10, 26, 14, 72],
        "heatmap-opacity": 0.9,
        "heatmap-color": [
          "interpolate", ["linear"], ["heatmap-density"],
          0, withAlpha(accent, 0),
          0.2, withAlpha(accent, 0.25),
          0.5, withAlpha(accent, 0.65),
          0.8, "rgba(245, 158, 11, 0.85)",
          1, "rgba(239, 68, 68, 0.95)",
        ],
      },
    },
  ]);
  return null;
}

// ==========================================
// COMPONENT
// ==========================================
export default function HeatMap({
  layers = DEFAULT_HEAT_LAYERS,
  unit = "pickups",
  color = "primary",
  center = [-73.989, 40.742],
  zoom = 11.8,
  height = 520,
  className,
  lightStyleUrl,
  darkStyleUrl,
}: HeatMapProps) {
  const accent = resolveAccent(color);
  const [layerId, setLayerId] = useState(layers[0]?.id ?? "");
  const layer = layers.find((l) => l.id === layerId) ?? layers[0];
  const hot = layer ? layer.points.filter((p) => p.intensity >= 0.8).length : 0;

  return (
    <section aria-label="Heat map" className={cn(TRAY_SURFACE, "p-1.5", className)} style={mapHeightStyle(height)}>
      <MapCanvas
        center={center}
        zoom={zoom}
        accent={accent}
        lightStyleUrl={lightStyleUrl}
        darkStyleUrl={darkStyleUrl}
        className="h-[440px] rounded-[1.25rem] md:h-[var(--map-h)]"
      >
        {layer && <HeatLayerView points={layer.points} accent={accent} />}
        {layers.length > 1 && (
          <BlurIn className="absolute top-3 left-3 z-10 max-w-[calc(100%-4.5rem)]">
            <PillTabs
              options={layers.map((l) => ({ value: l.id, label: l.label }))}
              value={layerId}
              onChange={setLayerId}
              label="Time of day"
            floating
            />
          </BlurIn>
        )}
        <MapControls />
        <BlurIn delay={350} className={cn("absolute inset-x-3 bottom-3 z-10 p-3 sm:right-auto sm:w-72", FLOAT_SURFACE)}>
          <BlurIn key={layerId}>
            <p className="text-sm font-medium text-foreground">
              {hot} hot {hot === 1 ? "spot" : "spots"}
            </p>
            <p className="text-xs text-muted-foreground">of {layer?.points.length ?? 0} areas tracked by {unit}</p>
          </BlurIn>
          <div
            aria-hidden
            className="mt-3 h-1.5 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${withAlpha(accent, 0.2)}, ${withAlpha(accent, 0.7)}, #f59e0b, #ef4444)`,
            }}
          />
          <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
            <span>Low</span>
            <span>High</span>
          </div>
        </BlurIn>
      </MapCanvas>
    </section>
  );
}
