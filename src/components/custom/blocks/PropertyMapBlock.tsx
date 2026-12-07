"use client";

import { cn } from "@/lib/utils";
import { HeartIcon, HomeIcon } from "@/components/custom/ui/animated-icons";
import {
  BlurIn,
  MapBadge,
  accentCss,
  FLOAT_SURFACE,
  MapCanvas,
  MapControls,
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
export interface Property {
  id: string;
  /** Shown on the marker, e.g. "$1.28m". */
  price: string;
  title: string;
  neighborhood: string;
  /** e.g. "3 bd · 2.5 ba · 1,840 sqft". */
  specs: string;
  /** Groups listings into the filter tabs, e.g. "House" or "Condo". */
  kind: string;
  lngLat: LngLat;
}

export interface PropertyMapProps {
  properties?: Property[];
  color?: MapAccent;
  center?: LngLat;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
  onSelect?: (property: Property) => void;
}

export const DEFAULT_PROPERTIES: Property[] = [
  { id: "p1", price: "$1.28m", title: "Pacific Heights townhouse", neighborhood: "Pacific Heights", specs: "3 bd · 2.5 ba · 1,840 sqft", kind: "House", lngLat: [-122.434, 37.7925] },
  { id: "p2", price: "$895k", title: "Mission District loft", neighborhood: "Mission District", specs: "2 bd · 2 ba · 1,210 sqft", kind: "Loft", lngLat: [-122.4148, 37.7599] },
  { id: "p3", price: "$1.05m", title: "Hayes Valley condo", neighborhood: "Hayes Valley", specs: "2 bd · 2 ba · 1,350 sqft", kind: "Condo", lngLat: [-122.4245, 37.7759] },
  { id: "p4", price: "$2.4m", title: "Marina modern residence", neighborhood: "Marina District", specs: "4 bd · 3.5 ba · 2,650 sqft", kind: "House", lngLat: [-122.4368, 37.8012] },
  { id: "p5", price: "$650k", title: "SoMa studio flat", neighborhood: "South of Market", specs: "1 bd · 1 ba · 740 sqft", kind: "Condo", lngLat: [-122.4056, 37.7785] },
  { id: "p6", price: "$1.12m", title: "Noe Valley bungalow", neighborhood: "Noe Valley", specs: "3 bd · 2 ba · 1,520 sqft", kind: "House", lngLat: [-122.4315, 37.7516] },
];

// ==========================================
// MAP LAYER
// ==========================================
function PropertyLayer({
  properties,
  selected,
  accent,
  saved,
  onPick,
  onSave,
}: {
  properties: Property[];
  selected?: Property;
  accent: string;
  saved: Set<string>;
  onPick: (p: Property) => void;
  onSave: (id: string) => void;
}) {
  const { flyTo } = useMapCamera();
  return (
    <>
      {properties.map((p, i) => {
        const active = p.id === selected?.id;
        return (
          <MapMarker key={p.id} lngLat={p.lngLat} anchor="bottom" delay={200 + i * 55} zIndex={active ? 3 : 1}>
            <MapBadge
              ariaLabel={`${p.title}, ${p.price}`}
              color={accent}
              active={active}
              icon={<HomeIcon className="size-4" />}
              label={<span className="pr-2">{p.price}</span>}
              onClick={() => {
                onPick(p);
                flyTo(p.lngLat);
              }}
            />
          </MapMarker>
        );
      })}
      <MapControls />
      {selected && (
        <BlurIn
          key={selected.id}
          className={cn("absolute inset-x-3 bottom-3 z-10 p-3 sm:right-auto sm:w-80", FLOAT_SURFACE)}
        >
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-lg leading-tight font-semibold tabular-nums text-foreground">{selected.price}</p>
              <p className="truncate text-sm font-medium text-foreground">{selected.title}</p>
              <p className="truncate text-xs text-muted-foreground">{selected.neighborhood}</p>
            </div>
            <button
              type="button"
              aria-label={saved.has(selected.id) ? "Remove from saved" : "Save listing"}
              aria-pressed={saved.has(selected.id)}
              onClick={() => onSave(selected.id)}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground outline-offset-2 transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70"
            >
              <HeartIcon className={cn("size-4", saved.has(selected.id) && "fill-current text-rose-500")} />
            </button>
          </div>
          <p className="mt-2 rounded-full bg-[#F7F7F6] px-3 py-1.5 text-xs text-muted-foreground dark:bg-background/50">
            {selected.specs}
          </p>
        </BlurIn>
      )}
    </>
  );
}

// ==========================================
// COMPONENT
// ==========================================
export default function PropertyMap({
  properties = DEFAULT_PROPERTIES,
  color = "primary",
  center = [-122.423, 37.775],
  zoom = 11.8,
  height = 520,
  className,
  lightStyleUrl,
  darkStyleUrl,
  onSelect,
}: PropertyMapProps) {
  const accent = resolveAccent(color);
  const accentDom = accentCss(color);
  const [kind, setKind] = useState("all");
  const [selectedId, setSelectedId] = useState<string | undefined>(properties[1]?.id);
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const kinds = [...new Set(properties.map((p) => p.kind))];
  const options = [
    { value: "all", label: "All", count: properties.length },
    ...kinds.map((k) => ({ value: k, label: k, count: properties.filter((p) => p.kind === k).length })),
  ];
  const visible = kind === "all" ? properties : properties.filter((p) => p.kind === kind);
  const selected = visible.find((p) => p.id === selectedId) ?? visible[0];

  return (
    <section aria-label="Property map" className={cn(TRAY_SURFACE, "p-1.5", className)} style={mapHeightStyle(height)}>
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
            value={kind}
            onChange={setKind}
            label="Property type"
            floating
          />
        </BlurIn>
        <PropertyLayer
          properties={visible}
          selected={selected}
          accent={accentDom}
          saved={saved}
          onPick={(p) => {
            setSelectedId(p.id);
            onSelect?.(p);
          }}
          onSave={(id) =>
            setSaved((prev) => {
              const next = new Set(prev);
              if (!next.delete(id)) next.add(id);
              return next;
            })
          }
        />
      </MapCanvas>
    </section>
  );
}
