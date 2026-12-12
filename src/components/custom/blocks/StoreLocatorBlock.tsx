"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  ArrowUpRightIcon,
  ClockIcon,
  CompassIcon,
  MapPinIcon,
  MenuIcon,
  PackageIcon,
  SettingsIcon,
  StoreIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import {
  BlurIn,
  MapBadge,
  accentCss,
  controlButtonClass,
  FLOAT_SURFACE,
  MapCanvas,
  MapControls,
  MapMarker,
  onAccentCss,
  mapHeightStyle,
  PillTabs,
  resolveAccent,
  TRAY_SURFACE,
  useMapCamera,
  WELL,
  type LngLat,
  type MapAccent,
} from "@/components/custom/ui/map-kit";
import { useEffect, useMemo, useRef, useState } from "react";

// ==========================================
// TYPES
// ==========================================
export interface Store {
  id: string;
  name: string;
  /** Groups stores into the filter tabs, e.g. "Pickup" or "Locker". */
  category: string;
  address: string;
  distance?: string;
  hours?: string;
  open?: boolean;
  lngLat: LngLat;
}

export interface StoreLocatorProps {
  stores?: Store[];
  color?: MapAccent;
  /** [lng, lat] the map opens on and the locate button falls back to. */
  center?: LngLat;
  zoom?: number;
  /** Height from the md breakpoint up; below it the map is a fixed height and the list slides in as a drawer. */
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
  onSelect?: (store: Store) => void;
}

// ==========================================
// DEFAULT DATA
// ==========================================
export const DEFAULT_STORES: Store[] = [
  { id: "pearl", name: "Pearl pickup", category: "Pickup", address: "1120 NW Couch St", distance: "0.4 mi", hours: "Open until 9 PM", open: true, lngLat: [-122.6824, 45.5236] },
  { id: "downtown", name: "Downtown desk", category: "Pickup", address: "742 SW Morrison St", distance: "0.9 mi", hours: "Open until 8 PM", open: true, lngLat: [-122.6793, 45.5189] },
  { id: "lloyd", name: "Lloyd locker", category: "Locker", address: "900 NE Multnomah St", distance: "1.6 mi", hours: "Open 24 hours", open: true, lngLat: [-122.6602, 45.5316] },
  { id: "hawthorne", name: "Hawthorne hub", category: "Service", address: "3412 SE Hawthorne Blvd", distance: "2.1 mi", hours: "Closed, opens 9 AM", open: false, lngLat: [-122.6285, 45.5122] },
  { id: "alberta", name: "Alberta counter", category: "Pickup", address: "2108 NE Alberta St", distance: "3.4 mi", hours: "Open until 7 PM", open: true, lngLat: [-122.6436, 45.5589] },
  { id: "sellwood", name: "Sellwood locker", category: "Locker", address: "8200 SE 13th Ave", distance: "4.2 mi", hours: "Open 24 hours", open: true, lngLat: [-122.6505, 45.4721] },
];

const CLOSED = "#a1a1aa";

/** Pickup counters read as a shopfront, lockers as a parcel, anything else as service. */
function StoreCategoryIcon({ category }: { category: string }) {
  const key = category.toLowerCase();
  if (key.includes("locker")) return <PackageIcon className="size-4" />;
  if (key.includes("service")) return <SettingsIcon className="size-4" />;
  return <StoreIcon className="size-4" />;
}

// ==========================================
// MAP LAYER (camera + markers + selected card)
// ==========================================
function StoreLayer({
  stores,
  selected,
  accent,
  fallback,
  onPick,
}: {
  stores: Store[];
  selected?: Store;
  accent: string;
  fallback: LngLat;
  onPick: (store: Store) => void;
}) {
  const { flyTo, fitTo } = useMapCamera();
  const key = stores.map((s) => s.id).join("|");
  const first = useRef(true);

  // Refit when the filter changes (not on the very first paint).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    fitTo(stores.map((s) => s.lngLat), 90);
    // key covers the store list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const locate = () => {
    const fail = () => flyTo(fallback, 13);
    if (!navigator.geolocation) return fail();
    navigator.geolocation.getCurrentPosition(
      (p) => flyTo([p.coords.longitude, p.coords.latitude], 13),
      fail,
      { timeout: 4000 },
    );
  };

  return (
    <>
      {stores.map((store, i) => {
        const active = store.id === selected?.id;
        return (
          <MapMarker key={store.id} lngLat={store.lngLat} anchor="bottom" delay={200 + i * 55} zIndex={active ? 2 : 1}>
            <MapBadge
              ariaLabel={`${store.name}, ${store.category}`}
              color={store.open === false ? CLOSED : accent}
              active={active}
              ping={active}
              icon={<StoreCategoryIcon category={store.category} />}
              onClick={() => {
                onPick(store);
                flyTo(store.lngLat);
              }}
            />
          </MapMarker>
        );
      })}

      <MapControls>
        <button type="button" aria-label="Find my location" onClick={locate} className={controlButtonClass}>
          <CompassIcon className="size-4" />
        </button>
      </MapControls>

      {selected && (
        <BlurIn
          key={selected.id}
          delay={0}
          className={cn("absolute inset-x-3 bottom-3 z-10 p-3 sm:right-auto sm:w-72", FLOAT_SURFACE)}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{selected.name}</p>
              <p className="truncate text-xs text-muted-foreground">{selected.address}</p>
            </div>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lngLat[1]},${selected.lngLat[0]}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`Directions to ${selected.name}`}
              style={{ background: accent, color: onAccentCss(accent) }}
              className="grid size-9 shrink-0 place-items-center rounded-full outline-offset-2 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.98]"
            >
              <ArrowUpRightIcon className="size-4" />
            </a>
          </div>
          {selected.hours && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <ClockIcon className="size-4" />
              {selected.hours}
            </p>
          )}
        </BlurIn>
      )}
    </>
  );
}

// ==========================================
// COMPONENT
// ==========================================
export default function StoreLocator({
  stores = DEFAULT_STORES,
  color = "primary",
  center = [-122.658, 45.522],
  zoom = 11.8,
  height = 520,
  className,
  lightStyleUrl,
  darkStyleUrl,
  onSelect,
}: StoreLocatorProps) {
  const accent = resolveAccent(color);
  const accentDom = accentCss(color);
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState<string | undefined>(stores[0]?.id);
  const [drawer, setDrawer] = useState(false);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  const categories = useMemo(
    () => [...new Set(stores.map((s) => s.category))],
    [stores],
  );
  const options = [
    { value: "all", label: "All", count: stores.length },
    ...categories.map((c) => ({
      value: c,
      label: c,
      count: stores.filter((s) => s.category === c).length,
    })),
  ];
  const visible = category === "all" ? stores : stores.filter((s) => s.category === category);
  const selected = visible.find((s) => s.id === selectedId) ?? visible[0];

  useEffect(() => hide(), [category, hide]);

  const pick = (store: Store) => {
    setSelectedId(store.id);
    setDrawer(false);
    onSelect?.(store);
  };

  return (
    <section
      aria-label="Store locator"
      className={cn(TRAY_SURFACE, "p-1.5", className)}
      style={mapHeightStyle(height)}
    >
      <div className="relative flex h-[30rem] gap-1.5 md:h-[var(--map-h)]">
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close store list"
          onClick={() => setDrawer(false)}
          className={cn(
            "absolute inset-0 z-20 rounded-[1.25rem] bg-black/30 backdrop-blur-[3px] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden",
            !drawer && "pointer-events-none opacity-0",
          )}
        />
        <aside
          id="store-list"
          className={cn(
            "flex min-h-0 flex-col gap-3 p-3 md:w-80 md:shrink-0",
            "max-md:absolute max-md:inset-y-0 max-md:left-0 max-md:z-30 max-md:w-[min(20rem,85%)] max-md:rounded-[1.25rem] max-md:transition-[transform,opacity,filter,visibility] max-md:duration-500 max-md:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            FLOAT_SURFACE,
            "md:border-0 md:bg-transparent md:shadow-none md:backdrop-blur-none",
            !drawer && "max-md:invisible max-md:-translate-x-6 max-md:opacity-0 max-md:blur-md",
          )}
        >
          <BlurIn className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-medium text-foreground">Find a store</h3>
              <p className="text-xs text-muted-foreground">
                {visible.length} {visible.length === 1 ? "location" : "locations"} near you
              </p>
            </div>
            <button
              type="button"
              aria-label="Close store list"
              onClick={() => setDrawer(false)}
              className={cn("grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground outline-offset-2 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring md:hidden", WELL)}
            >
              <XIcon className="size-4" />
            </button>
          </BlurIn>
          <BlurIn delay={55}>
            <PillTabs options={options} value={category} onChange={setCategory} label="Store type" />
          </BlurIn>
          <div
            {...containerProps}
            className="relative -mx-1 min-h-0 flex-1 overflow-y-auto px-1"
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
            />
            <ul className="flex flex-col gap-0.5">
              {visible.map((store, i) => {
                const active = store.id === selected?.id;
                return (
                  <BlurIn key={`${category}-${store.id}`} as="li" delay={110 + i * 40} x={-14} y={0}>
                    <button
                      type="button"
                      data-pill
                      aria-pressed={active}
                      onClick={() => pick(store)}
                      className={cn(
                        "relative z-10 flex w-full items-center gap-3 rounded-[1.25rem] px-2 py-2 text-left outline-offset-2 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-ring",
                        active && WELL,
                      )}
                    >
                      <span
                        style={active ? { background: accentDom, color: onAccentCss(accentDom) } : undefined}
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full",
                          !active && cn(WELL, "text-muted-foreground"),
                        )}
                      >
                        <MapPinIcon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-foreground">{store.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{store.address}</span>
                      </span>
                      {store.distance && (
                        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{store.distance}</span>
                      )}
                    </button>
                  </BlurIn>
                );
              })}
            </ul>
          </div>
        </aside>

        <MapCanvas
          center={center}
          zoom={zoom}
          accent={accent}
          lightStyleUrl={lightStyleUrl}
          darkStyleUrl={darkStyleUrl}
          className="h-full min-w-0 flex-1 rounded-[1.25rem]"
        >
          <button
            type="button"
            aria-expanded={drawer}
            aria-controls="store-list"
            onClick={() => setDrawer(true)}
            className={cn("absolute top-3 left-3 z-10 flex items-center gap-2 px-3 py-2 text-xs font-medium text-foreground outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring md:hidden", FLOAT_SURFACE)}
          >
            <MenuIcon className="size-4" />
            Stores ({visible.length})
          </button>
          <StoreLayer stores={visible} selected={selected} accent={accentDom} fallback={center} onPick={pick} />
        </MapCanvas>
      </div>
    </section>
  );
}
