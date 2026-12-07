"use client";

import {
  MapIcon,
  MapPinIcon,
  MenuIcon,
  MinusIcon,
  Navigation2Icon,
  PlusIcon,
  SearchIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";
import {
  Dot,
  MapCanvas,
  MapControls,
  MapMarker,
  resolveAccent,
  useMapCamera,
} from "@/components/custom/ui/map-kit";
import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { useMap } from "react-leaflet";

// `useMap` is a hook and is safe to import statically -- react-leaflet's module body does
// not touch the DOM. Leaflet itself does, so the map components are pulled in at runtime
// (see the effect below) rather than at module scope.
//
// They are loaded as one namespace held in state, NOT as four separate React.lazy
// components: lazy children suspend *after* MapContainer has mounted, which unmounts and
// remounts the leaflet instance mid-flight and throws "Map container is being reused by
// another instance". One gate, one mount.
type ReactLeaflet = typeof import("react-leaflet");

// ==========================================
// TYPES & INTERFACES
// ==========================================
export type FleetVariant = "maplibre" | "default" | "minimal";
export type FleetColor = "indigo" | "rose" | "emerald" | "zinc" | (string & {});

export interface Vehicle {
  id: string;
  location: string;
  lat: number;
  lng: number;
  status?: "active" | "idle" | "maintenance" | (string & {});
  speed?: string;
}

export interface FleetTrackerProps {
  fleetData: Vehicle[];
  variant?: FleetVariant;
  color?: FleetColor;
  zoom?: number;
  tileApiKey?: string;
  tileUrl?: string;
  darkTileUrl?: string;
  attribution?: string;
}

// ==========================================
// SURFACES (design.md section 2: lit by shadow and tone, never outlined)
// ==========================================
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY_SHADOW =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const TRAY_RING = "ring-1 ring-[#F7F7F6] dark:ring-border/60";
const ACCENT_RING =
  "focus-within:ring-2 focus-within:ring-[color-mix(in_oklab,var(--fleet-accent)_25%,transparent)]";

/**
 * One tree, three skins. `engine` picks the map: `maplibre` is the same vector map
 * the Map page uses, `leaflet` is raster tiles. `card` places the selected-vehicle
 * card over the map.
 */
const SPLIT = {
  wrapper: cn(
    "flex flex-col md:flex-row bg-card rounded-[1.75rem] overflow-hidden",
    TRAY_RING,
    TRAY_SHADOW,
  ),
  sidebar: "w-full md:w-[340px] lg:w-[380px] shrink-0 flex-col h-full bg-card",
  map: "flex-1 min-w-0 h-full md:h-auto md:my-3 md:mr-3 md:rounded-[1.25rem]",
  card: "left-3 right-16 bottom-3 sm:right-auto sm:w-72",
};

const fleetVariants: Record<
  FleetVariant,
  {
    engine: "maplibre" | "leaflet";
    wrapper: string;
    sidebar: string;
    map: string;
    card: string;
  }
> = {
  maplibre: { engine: "maplibre", ...SPLIT },
  default: { engine: "leaflet", ...SPLIT },
  minimal: {
    engine: "leaflet",
    wrapper: cn(
      "relative flex bg-card rounded-[1.75rem] overflow-hidden",
      TRAY_RING,
      TRAY_SHADOW,
    ),
    // Mobile: a plain full-width list. md+: a floating panel over the map.
    sidebar:
      "w-full h-full flex-col bg-card md:absolute md:inset-y-3 md:left-3 md:h-auto md:w-[320px] md:rounded-[1.25rem] md:z-20 md:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
    map: "flex-1 min-w-0 h-full",
    card: "left-3 right-16 bottom-3 md:left-[calc(320px+1.5rem)] md:right-auto md:w-72",
  },
};

// ==========================================
// COLOUR
// ==========================================
// One accent drives the chip, the selected pin and the focus ring. `on` is the
// text colour that reads on top of it.
const ACCENTS: Record<string, { accent: string; on: string }> = {
  primary: { accent: "var(--primary)", on: "var(--primary-foreground)" },
  indigo: { accent: "#6366f1", on: "#ffffff" },
  rose: { accent: "#f43f5e", on: "#ffffff" },
  emerald: { accent: "#10b981", on: "#ffffff" },
  zinc: { accent: "var(--foreground)", on: "var(--background)" },
};

type StatusKey = "active" | "idle" | "maintenance";
const STATUS: Record<StatusKey, { label: string; dot: string; hex: string }> = {
  active: { label: "Active", dot: "bg-emerald-500", hex: "#10b981" },
  idle: { label: "Idle", dot: "bg-amber-500", hex: "#f59e0b" },
  maintenance: { label: "Service", dot: "bg-rose-500", hex: "#f43f5e" },
};
const statusOf = (v: Vehicle): StatusKey =>
  v.status === "idle" ? "idle" : v.status === "maintenance" ? "maintenance" : "active";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "idle", label: "Idle" },
  { key: "maintenance", label: "Service" },
] as const;
type FilterKey = (typeof FILTERS)[number]["key"];

// ==========================================
// TILE SOURCES
// ==========================================
// Uses OpenStreetMap tiles as the reliable, completely free default (no API key required).
// Users can optionally provide `tileApiKey` (for CARTO basemaps) or custom `tileUrl` / `darkTileUrl`.
const TILES = {
  light: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  dark: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
} as const;

const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';

// ==========================================
// MAP STYLES
// ==========================================
// Dark mode with the default tile provider inverts the light tiles with a CSS filter,
// so no dark-tile account or paid API is needed. Pins are DOM, so they keep true colour.
const MAP_STYLES = `
.fleet-map-root .leaflet-container {
  background: #ececea;
  font-family: inherit;
}
.fleet-map-root[data-fleet-theme="dark"] .leaflet-container {
  background: #12151b;
}
.fleet-map-root .fleet-tiles-base {
  filter: saturate(0.7);
}
.fleet-map-root[data-fleet-theme="dark"] .fleet-tiles-osm-dark {
  filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%) saturate(0.7);
}

/* Pins: a status dot with a cut-out ring in the surface colour. The selected one
   grows, takes the accent and sends out a soft halo. Leaflet owns the marker's
   transform, so everything animates on the children. */
.fleet-map-root .fleet-pin-wrap { background: none; border: 0; }
.fleet-map-root .fleet-pin {
  position: relative;
  display: block;
  width: 28px;
  height: 28px;
}
.fleet-map-root .fleet-pin i {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 9999px;
  transform: translate(-50%, -50%);
}
.fleet-map-root .fleet-pin .core {
  width: 14px;
  height: 14px;
  background: var(--pin);
  box-shadow: 0 0 0 3px var(--card), 0 3px 8px -2px rgba(0, 0, 0, 0.35);
}
.fleet-map-root .fleet-pin[data-active="true"] .core {
  width: 20px;
  height: 20px;
  background: var(--fleet-accent);
}
.fleet-map-root .fleet-pin .halo { display: none; }
.fleet-map-root .fleet-pin[data-active="true"] .halo {
  display: block;
  width: 20px;
  height: 20px;
  animation: fleet-halo 2.4s ease-out infinite;
}
@keyframes fleet-halo {
  0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--fleet-accent) 28%, transparent); }
  100% { box-shadow: 0 0 0 20px color-mix(in oklab, var(--fleet-accent) 0%, transparent); }
}

/* Entrances: blur and 8px rise, staggered by --i. The end state is the resting
   style, so no filter is left behind. */
@keyframes fleet-rise {
  from { opacity: 0; transform: translateY(8px); filter: blur(8px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
.fleet-map-root .fleet-rise {
  animation: fleet-rise 0.32s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  animation-delay: calc(var(--i, 0) * 40ms + 60ms);
}
@media (prefers-reduced-motion: reduce) {
  .fleet-map-root .fleet-pin .halo,
  .fleet-map-root .fleet-rise { animation: none; }
}
`;

// --- LEAFLET DEFAULT ICON PATCH ---
// This module is client-only: it imports leaflet's stylesheet at the top level,
// which only a bundler can resolve. leaflet is imported at runtime (see the effect
// in FleetTracker) rather than at module scope, so nothing touches `window` on the
// server and a Vite or Rollup consumer never needs `require`.
let iconDefaultsPatched = false;

/**
 * Suppress leaflet's default icon URL resolution, which assumes the images sit next to
 * the stylesheet -- bundlers rewrite that path. Runs once, after leaflet has loaded.
 */
function patchIconDefaults(L: typeof LeafletNS) {
  if (iconDefaultsPatched) return;
  iconDefaultsPatched = true;
  delete (L.Icon.Default.prototype as unknown as { _getIconUrl: unknown })._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  });
}

const getPin = (
  L: typeof LeafletNS,
  pinColor: string,
  active: boolean,
): LeafletNS.DivIcon =>
  L.divIcon({
    className: "fleet-pin-wrap",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    html: `<span class="fleet-pin" data-active="${active}" style="--pin:${pinColor}"><i class="halo"></i><i class="core"></i></span>`,
  });

function MapController({
  activeVehicle,
  zoom = 15,
}: {
  activeVehicle: Vehicle | null;
  zoom?: number;
}) {
  const map = useMap();
  useEffect(() => {
    if (
      !activeVehicle ||
      typeof activeVehicle.lat !== "number" ||
      typeof activeVehicle.lng !== "number"
    )
      return;

    const target: [number, number] = [activeVehicle.lat, activeVehicle.lng];

    // On mobile the map pane is revealed in the same render that selects a
    // vehicle, so Leaflet still holds the zero size it measured while hidden.
    // flyTo divides by that size and ends up with NaN coordinates, so
    // re-measure first and skip the animation until the pane has a real box.
    map.invalidateSize({ animate: false, pan: false });
    const size = map.getSize();
    if (!size.x || !size.y) {
      map.setView(target, zoom, { animate: false });
      return;
    }

    map.flyTo(target, zoom, { duration: 1.5 });
  }, [activeVehicle, map, zoom]);
  return null;
}

function ZoomControls() {
  const map = useMap();
  const button =
    "flex size-9 items-center justify-center rounded-full text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] cursor-pointer";
  return (
    <div
      className={cn(
        "leaflet-bottom leaflet-right pointer-events-auto z-[1000] m-3 flex flex-col rounded-full bg-card p-0.5",
        SURFACE_SHADOW,
      )}
    >
      <button
        type="button"
        aria-label="Zoom in"
        onClick={(e) => {
          e.stopPropagation();
          map.zoomIn();
        }}
        onDoubleClick={(e) => e.stopPropagation()}
        className={button}
      >
        <PlusIcon className="size-4" />
      </button>
      <button
        type="button"
        aria-label="Zoom out"
        onClick={(e) => {
          e.stopPropagation();
          map.zoomOut();
        }}
        onDoubleClick={(e) => e.stopPropagation()}
        className={button}
      >
        <MinusIcon className="size-4" />
      </button>
    </div>
  );
}

// Leaflet only measures its container once; refit whenever the container
// resizes (docs device preview, responsive layouts). The ResizeObserver must
// come from the container's own window — a parent-realm observer never fires
// for elements inside an iframe.
function MapResizeHandler() {
  const map = useMap();
  useEffect(() => {
    const container = map.getContainer();
    const win = container.ownerDocument.defaultView ?? window;
    const FrameResizeObserver =
      (win as Window & typeof globalThis).ResizeObserver ?? ResizeObserver;
    const observer = new FrameResizeObserver(() => map.invalidateSize());
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);
  return null;
}

/** The vehicles on the MapLibre map: a status dot each, the selected one grows and pings. */
function FleetLayer({
  vehicles,
  activeId,
  zoom,
  onPick,
  accent,
}: {
  vehicles: Vehicle[];
  activeId?: string;
  zoom: number;
  onPick: (v: Vehicle) => void;
  accent: string;
}) {
  const { flyTo } = useMapCamera();
  const active = vehicles.find((v) => v.id === activeId);
  useEffect(() => {
    if (active) flyTo([active.lng, active.lat], zoom);
    // Fly only when the selection changes, not when the list is re-sorted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);
  return (
    <>
      {vehicles.map((v, i) => {
        const isActive = v.id === activeId;
        return (
          <MapMarker key={v.id} lngLat={[v.lng, v.lat]} delay={200 + i * 55} zIndex={isActive ? 3 : 1}>
            <button
              type="button"
              aria-label={`${v.id}, ${v.location}`}
              aria-pressed={isActive}
              onClick={() => onPick(v)}
              className="grid size-8 place-items-center rounded-full outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Dot
                color={isActive ? accent : STATUS[statusOf(v)].hex}
                size={isActive ? 20 : 14}
                ping={isActive}
              />
            </button>
          </MapMarker>
        );
      })}
      <MapControls />
    </>
  );
}

/** One pill glides to the active filter (design.md, sliding pill indicator). */
function StatusTabs({
  value,
  counts,
  onChange,
}: {
  value: FilterKey;
  counts: Record<FilterKey, number>;
  onChange: (key: FilterKey) => void;
}) {
  const index = FILTERS.findIndex((f) => f.key === value);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = FILTERS[(index + step + FILTERS.length) % FILTERS.length];
    onChange(next.key);
    (e.currentTarget.querySelector(`[data-key="${next.key}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div
      {...containerProps}
      role="radiogroup"
      aria-label="Filter by status"
      onKeyDown={onKeyDown}
      className={cn("relative grid grid-cols-4 rounded-full p-1", WELL)}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        style={{ transform: `translateX(${index * 100}%)` }}
        className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      />
      {FILTERS.map((f) => {
        const active = f.key === value;
        return (
          <button
            key={f.key}
            type="button"
            role="radio"
            aria-checked={active}
            data-key={f.key}
            data-pill
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(f.key)}
            className={cn(
              "relative z-10 flex h-8 items-center justify-center gap-1 rounded-full text-xs font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {f.label}
            <span className="tabular-nums text-muted-foreground">{counts[f.key]}</span>
          </button>
        );
      })}
    </div>
  );
}

// --- MAIN COMPONENT ---
/**
 * Dark mode is an external system (a class on <html>), so it is read through
 * useSyncExternalStore rather than mirrored into state from an effect. The
 * server snapshot doubles as the "not mounted yet" signal.
 */
const subscribeToTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};
const getIsDark = () => document.documentElement.classList.contains("dark");
const getIsDarkOnServer = () => null;

const subscribeToNothing = () => () => {};
const useIsMounted = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

export default function FleetTracker({
  fleetData = [],
  variant = "maplibre",
  color = "primary",
  zoom = 15,
  tileApiKey,
  tileUrl,
  darkTileUrl,
  attribution,
}: FleetTrackerProps) {
  const isCustomDark = Boolean(darkTileUrl || tileApiKey);
  const lightTileSource =
    tileUrl ||
    (tileApiKey
      ? `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${tileApiKey}`
      : TILES.light);
  const darkTileSource =
    darkTileUrl ||
    (tileApiKey
      ? `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${tileApiKey}`
      : TILES.dark);
  const tileAttribution =
    attribution ||
    (tileApiKey
      ? '&copy; <a href="https://carto.com/">CartoDB</a>'
      : TILE_ATTRIBUTION);

  const palette = color.startsWith("#")
    ? { accent: color, on: "#ffffff" }
    : (ACCENTS[color] ?? ACCENTS.primary);
  const rootVars = {
    "--fleet-accent": palette.accent,
    "--fleet-on": palette.on,
  } as CSSProperties;

  const styles = fleetVariants[variant];
  const isMapLibre = styles.engine === "maplibre";
  const pinAccent = resolveAccent(palette.accent.startsWith("var(") ? "primary" : palette.accent);

  const mounted = useIsMounted();
  const isDarkMode =
    useSyncExternalStore(subscribeToTheme, getIsDark, getIsDarkOnServer) ?? false;
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(
    fleetData[0] || null,
  );
  // Below md the list and the map share the same box, so only one is shown at a
  // time. The list is the landing view; the header/floating buttons swap them.
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(true);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const listRef = useRef<HTMLDivElement | null>(null);
  // The selected row's well is one pill that glides between rows. It snaps into
  // place on first paint, then slides.
  const [activePill, setActivePill] = useState<{ top: number; height: number } | null>(null);
  const [pillReady, setPillReady] = useState(false);

  // leaflet reaches for `window` as soon as its module body runs, so it is imported
  // here rather than at the top of the file. On the server this stays null and the
  // map subtree is skipped, which is what keeps `next build` prerender working.
  const [leaflet, setLeaflet] = useState<typeof LeafletNS | null>(null);
  const [rl, setRl] = useState<ReactLeaflet | null>(null);
  useEffect(() => {
    if (isMapLibre) return;
    let cancelled = false;
    Promise.all([import("leaflet"), import("react-leaflet")]).then(([L, RL]) => {
      if (cancelled) return;
      patchIconDefaults(L);
      setLeaflet(L);
      setRl(RL);
    });
    return () => {
      cancelled = true;
    };
  }, [isMapLibre]);

  // Rebuilding an icon swaps the marker's element, which restarts its halo, so
  // the set is built once per library load, not once per render.
  const pins = useMemo(() => {
    if (!leaflet) return null;
    const make = (active: boolean) =>
      Object.fromEntries(
        (Object.keys(STATUS) as StatusKey[]).map((k) => [
          k,
          getPin(leaflet, STATUS[k].hex, active),
        ]),
      ) as Record<StatusKey, LeafletNS.DivIcon>;
    return { active: make(true), inactive: make(false) };
  }, [leaflet]);

  const query = searchQuery.trim().toLowerCase();
  const matchesQuery = (v: Vehicle) =>
    v.id.toLowerCase().includes(query) || v.location.toLowerCase().includes(query);
  const searched = fleetData.filter(matchesQuery);
  const counts: Record<FilterKey, number> = {
    all: searched.length,
    active: searched.filter((v) => statusOf(v) === "active").length,
    idle: searched.filter((v) => statusOf(v) === "idle").length,
    maintenance: searched.filter((v) => statusOf(v) === "maintenance").length,
  };
  const filteredVehicles =
    filter === "all" ? searched : searched.filter((v) => statusOf(v) === filter);

  // The list reshuffles under the pointer, so the hover pill steps aside.
  useEffect(() => {
    hide();
  }, [query, filter, hide]);

  const activeId = activeVehicle?.id;
  const visibleIds = filteredVehicles.map((v) => v.id).join("|");
  useLayoutEffect(() => {
    const measure = () => {
      const row = activeId ? rowRefs.current[activeId] : null;
      setActivePill(row ? { top: row.offsetTop, height: row.offsetHeight } : null);
    };
    measure();
    const list = listRef.current;
    if (!list) return;
    const win = list.ownerDocument.defaultView ?? window;
    const Observer = (win as Window & typeof globalThis).ResizeObserver ?? ResizeObserver;
    const observer = new Observer(measure);
    observer.observe(list);
    const frame = win.requestAnimationFrame(() => setPillReady(true));
    return () => {
      observer.disconnect();
      win.cancelAnimationFrame(frame);
    };
  }, [activeId, visibleIds, mounted, isMobileSidebarOpen]);

  if (!mounted)
    return (
      <div
        className={cn(
          "h-[600px] w-full animate-pulse rounded-[1.75rem] md:h-[700px]",
          WELL,
        )}
      />
    );

  const selected = activeVehicle ? STATUS[statusOf(activeVehicle)] : null;

  return (
    <div
      style={rootVars}
      data-fleet-theme={isDarkMode ? "dark" : "light"}
      className={cn("fleet-map-root h-[600px] w-full font-sans md:h-[700px]", styles.wrapper)}
    >
      <style>{MAP_STYLES}</style>

      {/* --- SIDEBAR --- */}
      <aside
        className={cn(styles.sidebar, isMobileSidebarOpen ? "flex" : "hidden md:flex")}
      >
        <div className="shrink-0 space-y-4 p-4 pb-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--fleet-accent)] text-[var(--fleet-on)]">
                <Navigation2Icon className="size-[18px]" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold leading-tight text-foreground">
                  Fleet
                </h2>
                <p className="truncate text-xs text-muted-foreground">
                  {fleetData.length} vehicles · {fleetData.filter((v) => statusOf(v) === "active").length} active
                </p>
              </div>
            </div>
            {/* Mobile: swap the list out for the map */}
            <button
              type="button"
              aria-label="Show map"
              onClick={() => setIsMobileSidebarOpen(false)}
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden",
                WELL,
              )}
            >
              <MapIcon className="size-4" />
            </button>
          </div>

          <label
            className={cn(
              "flex h-11 w-full items-center gap-2 rounded-full px-4 transition-shadow duration-500",
              WELL,
              ACCENT_RING,
            )}
          >
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              aria-label="Search vehicles"
              placeholder="Search vehicles"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </label>

          <StatusTabs value={filter} counts={counts} onChange={setFilter} />
        </div>

        <div
          {...containerProps}
          ref={(el) => {
            listRef.current = el;
          }}
          className="relative flex flex-1 flex-col gap-1 overflow-y-auto p-3 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
          />
          <span
            aria-hidden
            style={{
              transform: `translateY(${activePill?.top ?? 0}px)`,
              height: activePill?.height ?? 0,
            }}
            className={cn(
              "pointer-events-none absolute inset-x-3 top-0 rounded-[1.25rem]",
              WELL,
              activePill ? "opacity-100" : "opacity-0",
              pillReady &&
                "transition-[transform,height,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            )}
          />
          {filteredVehicles.length === 0 && (
            <p className="px-3 py-8 text-center text-xs text-muted-foreground">
              No vehicles match.
            </p>
          )}
          {filteredVehicles.map((vehicle, i) => {
            const isActive = activeVehicle?.id === vehicle.id;
            const status = STATUS[statusOf(vehicle)];
            return (
              <button
                key={vehicle.id}
                ref={(el) => {
                  rowRefs.current[vehicle.id] = el;
                }}
                type="button"
                data-pill
                aria-pressed={isActive}
                style={{ "--i": i } as CSSProperties}
                onClick={() => {
                  setActiveVehicle(vehicle);
                  // On mobile, reveal the map so the fly-to is actually visible.
                  if (window.innerWidth < 768) setIsMobileSidebarOpen(false);
                }}
                className={cn(
                  "fleet-rise relative z-10 flex w-full items-center gap-3 rounded-[1.25rem] px-3 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-500",
                    isActive
                      ? "bg-[var(--fleet-accent)] text-[var(--fleet-on)]"
                      : cn(WELL, "text-muted-foreground"),
                  )}
                >
                  <TruckIcon className="size-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {vehicle.id}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPinIcon className="size-3 shrink-0" />
                    <span className="truncate">{vehicle.location}</span>
                  </span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className={cn("size-1.5 rounded-full", status.dot)} />
                    {status.label}
                  </span>
                  {vehicle.speed && (
                    <span className="text-xs tabular-nums text-foreground">{vehicle.speed}</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* --- LEAFLET MAP AREA --- */}
      <main
        className={cn(
          "relative isolate z-0 overflow-hidden",
          styles.map,
          isMobileSidebarOpen ? "hidden md:block" : "block",
        )}
      >
        {/* Mobile: jump back to the vehicle list while the map is showing */}
        <button
          type="button"
          aria-label="Show vehicle list"
          onClick={() => setIsMobileSidebarOpen(true)}
          className={cn(
            "absolute left-3 top-3 z-[1000] flex size-10 items-center justify-center rounded-full bg-card text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden",
            SURFACE_SHADOW,
          )}
        >
          <MenuIcon className="size-4" />
        </button>

        {activeVehicle && selected && (
          <div
            key={activeVehicle.id}
            className={cn(
              "fleet-rise absolute z-[1000] rounded-[1.25rem] bg-card p-4",
              SURFACE_SHADOW,
              styles.card,
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {activeVehicle.id}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPinIcon className="size-3 shrink-0" />
                  <span className="truncate">{activeVehicle.location}</span>
                </p>
              </div>
              <span
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-foreground",
                  WELL,
                )}
              >
                <span className={cn("size-1.5 rounded-full", selected.dot)} />
                {selected.label}
              </span>
            </div>
            {activeVehicle.speed && (
              <p className="mt-3 text-xs text-muted-foreground">
                Speed <span className="ml-1 tabular-nums text-foreground">{activeVehicle.speed}</span>
              </p>
            )}
          </div>
        )}

        {isMapLibre ? (
          <MapCanvas
            center={
              activeVehicle
                ? [activeVehicle.lng, activeVehicle.lat]
                : fleetData[0]
                  ? [fleetData[0].lng, fleetData[0].lat]
                  : [-74.0014, 40.7465]
            }
            zoom={zoom - 1}
            accent={pinAccent}
            className="h-full w-full"
          >
            <FleetLayer
              vehicles={fleetData}
              activeId={activeVehicle?.id}
              zoom={zoom - 1}
              onPick={setActiveVehicle}
              accent={pinAccent}
            />
          </MapCanvas>
        ) : (
          <>
        {leaflet && rl && pins && (
            <rl.MapContainer
              center={
                activeVehicle
                  ? [activeVehicle.lat, activeVehicle.lng]
                  : fleetData[0]
                    ? [fleetData[0].lat, fleetData[0].lng]
                    : [40.7465, -74.0014]
              }
              zoom={zoom}
              className="z-0 h-full w-full"
              zoomControl={false}
              attributionControl={false}
            >
              {isDarkMode ? (
                <rl.TileLayer
                  key="dark"
                  className={cn("fleet-tiles-base", !isCustomDark && "fleet-tiles-osm-dark")}
                  attribution={tileAttribution}
                  url={darkTileSource}
                  zIndex={1}
                />
              ) : (
                <rl.TileLayer
                  key="light"
                  className="fleet-tiles-base"
                  attribution={tileAttribution}
                  url={lightTileSource}
                  zIndex={1}
                />
              )}
              <MapController activeVehicle={activeVehicle} zoom={zoom} />
              <MapResizeHandler />
              <ZoomControls />
              {fleetData.map((vehicle) => {
                const isActive = activeVehicle?.id === vehicle.id;
                return (
                  <rl.Marker
                    key={vehicle.id}
                    position={[vehicle.lat, vehicle.lng]}
                    icon={(isActive ? pins.active : pins.inactive)[statusOf(vehicle)]}
                    // Lift the selected pin so its halo is not clipped by a
                    // neighbouring marker drawn after it.
                    zIndexOffset={isActive ? 1000 : 0}
                    eventHandlers={{ click: () => setActiveVehicle(vehicle) }}
                  />
                );
              })}
            </rl.MapContainer>
          )}
          </>
        )}
      </main>
    </div>
  );
}
