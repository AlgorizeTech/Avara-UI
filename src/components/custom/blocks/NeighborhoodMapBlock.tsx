"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  Building2,
  Car,
  ChevronDown,
  Coffee,
  Compass,
  Footprints,
  Home,
  Landmark,
  Search,
  Trees,
  X,
} from "lucide-react";
import { StayCard } from "@/components/custom/blocks/StayCardBlock";
import {
  FLOAT_SURFACE,
  MapCanvas,
  MapControls,
  MapLine,
  MapMarker,
  TRAY_SURFACE,
  mapHeightStyle,
  useMapCamera,
  type LngLat,
} from "@/components/custom/ui/map-kit";
import { cn } from "@/lib/utils";

export interface NeighborhoodStay {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  price: string;
  priceSuffix: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  walkMinutes: number;
  images: string[];
  lngLat: LngLat;
}

export interface NeighborhoodLocation {
  id: string;
  name: string;
  distance: string;
  badgeBg: string;
  icon: "building" | "coffee" | "trees" | "landmark" | "compass";
  lngLat: LngLat;
  stays: NeighborhoodStay[];
}

export interface NeighborhoodMapProps {
  /** Selectable locations shown in the filter. */
  locations?: NeighborhoodLocation[];
  /** Search input placeholder. Default "Search locations". */
  placeholder?: string;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
}

const STAY_IMAGES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600/v1790516400/red-shows-1790516403807.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600/v1790516403/purple-shows-1790516403806.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600/v1790516399/blue-shows-1790516403806.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600/v1790516397/baby-pink-shows-1790516403806.jpg",
];

const SCATTER_OFFSETS: [number, number, number][] = [
  [0.0024, 0.0018, 4],
  [-0.0032, 0.0022, 6],
  [0.0046, -0.0014, 8],
  [-0.0021, -0.0031, 5],
  [0.0015, 0.0042, 7],
  [-0.0054, 0.0008, 9],
  [0.0062, 0.0031, 11],
  [-0.0045, -0.0046, 10],
  [0.0031, -0.0049, 9],
  [-0.0012, 0.0055, 10],
];

function buildStaysAround(
  prefix: string,
  area: string,
  center: LngLat,
): NeighborhoodStay[] {
  const titles = [
    `Sunlit loft in ${area}`,
    `Quiet garden studio in ${area}`,
    `Boutique flat near ${area}`,
    `Corner terrace suite in ${area}`,
    `Modern townhouse in ${area}`,
    `Skyline view apartment`,
    `Minimalist retreat in ${area}`,
    `Cozy brick flat in ${area}`,
    `Designer penthouse in ${area}`,
    `Courtyard residence in ${area}`,
  ];
  const prices = ["$128", "$164", "$95", "$210", "$145", "$189", "$112", "$240", "$155", "$175"];
  const ratings = [4.96, 4.89, 4.92, 5.0, 4.84, 4.95, 4.91, 4.98, 4.87, 4.93];
  const reviews = [42, 18, 67, 31, 24, 53, 19, 84, 29, 37];

  return SCATTER_OFFSETS.map(([dlng, dlat, walkMin], i) => ({
    id: `${prefix}-stay-${i + 1}`,
    title: titles[i],
    subtitle: `${area} · Private stay`,
    details: `${(i % 2) + 1} bedroom · ${(i % 3) + 1} beds · 1 bath`,
    price: prices[i],
    priceSuffix: "for 2 nights",
    rating: ratings[i],
    reviewCount: reviews[i],
    badge: i % 3 === 0 ? "Guest favorite" : undefined,
    walkMinutes: walkMin,
    images: [
      STAY_IMAGES[i % STAY_IMAGES.length],
      STAY_IMAGES[(i + 1) % STAY_IMAGES.length],
      STAY_IMAGES[(i + 2) % STAY_IMAGES.length],
      STAY_IMAGES[(i + 3) % STAY_IMAGES.length],
    ],
    lngLat: [center[0] + dlng, center[1] + dlat],
  }));
}

export const DEFAULT_LOCATIONS: NeighborhoodLocation[] = [
  {
    id: "loc-central",
    name: "Civic Center",
    distance: "0.2 km",
    badgeBg: "bg-amber-500 text-white",
    icon: "landmark",
    lngLat: [-122.4194, 37.7749],
    stays: buildStaysAround("civic", "Civic Center", [-122.4194, 37.7749]),
  },
  {
    id: "loc-soma",
    name: "SoMa District",
    distance: "0.8 km",
    badgeBg: "bg-blue-500 text-white",
    icon: "building",
    lngLat: [-122.4045, 37.7818],
    stays: buildStaysAround("soma", "SoMa", [-122.4045, 37.7818]),
  },
  {
    id: "loc-hayes",
    name: "Hayes Valley",
    distance: "0.5 km",
    badgeBg: "bg-blue-600 text-white",
    icon: "coffee",
    lngLat: [-122.4265, 37.7768],
    stays: buildStaysAround("hayes", "Hayes Valley", [-122.4265, 37.7768]),
  },
  {
    id: "loc-mission",
    name: "Mission Dolores",
    distance: "1.1 km",
    badgeBg: "bg-violet-500 text-white",
    icon: "trees",
    lngLat: [-122.4242, 37.7642],
    stays: buildStaysAround("mission", "Mission Dolores", [-122.4242, 37.7642]),
  },
  {
    id: "loc-marina",
    name: "Marina District",
    distance: "1.8 km",
    badgeBg: "bg-amber-400 text-white",
    icon: "compass",
    lngLat: [-122.4345, 37.7925],
    stays: buildStaysAround("marina", "Marina District", [-122.4345, 37.7925]),
  },
  {
    id: "loc-union",
    name: "Union Square",
    distance: "1.2 km",
    badgeBg: "bg-emerald-500 text-white",
    icon: "building",
    lngLat: [-122.4074, 37.7879],
    stays: buildStaysAround("union", "Union Square", [-122.4074, 37.7879]),
  },
];

function LocationIcon({
  icon,
  className,
}: {
  icon: NeighborhoodLocation["icon"];
  className?: string;
}) {
  const cls = cn("size-3.5", className);
  switch (icon) {
    case "building":
      return <Building2 className={cls} strokeWidth={2} />;
    case "coffee":
      return <Coffee className={cls} strokeWidth={2} />;
    case "trees":
      return <Trees className={cls} strokeWidth={2} />;
    case "landmark":
      return <Landmark className={cls} strokeWidth={2} />;
    case "compass":
      return <Compass className={cls} strokeWidth={2} />;
  }
}

/** Generates a gentle curved path between Home anchor and selected stay. */
function buildArcPath(from: LngLat, to: LngLat, steps = 20): LngLat[] {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2 + 0.0008;
  const pts: LngLat[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const lng = inv * inv * from[0] + 2 * inv * t * mx + t * t * to[0];
    const lat = inv * inv * from[1] + 2 * inv * t * my + t * t * to[1];
    pts.push([lng, lat]);
  }
  return pts;
}

function CenterOnStayFit({
  anchor,
  target,
}: {
  anchor: LngLat;
  target: LngLat;
}) {
  const { map } = useMapCamera();
  useEffect(() => {
    if (!map) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dlng = Math.abs(target[0] - anchor[0]);
    const dlat = Math.abs(target[1] - anchor[1]);
    const span = Math.max(dlng, dlat * 1.3);
    // Pick a zoom level that keeps the Home anchor visible while centering on `target`
    const zoom =
      span > 0.012 ? 13.4 : span > 0.006 ? 14.0 : span > 0.003 ? 14.6 : 15.1;

    map.flyTo({
      center: target,
      zoom,
      duration: reduced ? 0 : 1100,
      essential: true,
    });
  }, [map, anchor, target]);
  return null;
}

function StayPopupCard({
  stay,
  etaMin,
  travelMode,
  onToggleMode,
  onClose,
}: {
  stay: NeighborhoodStay;
  etaMin: number;
  travelMode: "walk" | "drive";
  onToggleMode: () => void;
  onClose: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const tween = gsap.fromTo(
      el,
      { scale: 0.68, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.36,
        ease: "back.out(1.45)",
        clearProps: "transform,opacity",
      },
    );
    return () => {
      tween.kill();
    };
  }, [stay.id]);

  return (
    <div
      ref={cardRef}
      onClick={(e) => e.stopPropagation()}
      className="pointer-events-auto absolute left-1/2 top-1/2 z-40 w-[195px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-card p-2 text-left shadow-2xl ring-1 ring-border/60 sm:w-[228px] sm:p-2.5"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close stay card"
        className="absolute right-3.5 top-3.5 z-30 flex size-6 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-black/75 sm:size-7"
      >
        <X className="size-3 sm:size-3.5" />
      </button>
      <StayCard
        variant="compact"
        images={stay.images}
        badge={stay.badge}
        title={stay.title}
        subtitle={stay.subtitle}
        details={stay.details}
        price={stay.price}
        priceSuffix={stay.priceSuffix}
        rating={stay.rating}
        reviewCount={stay.reviewCount}
      />
      <div className="mt-1.5 flex items-center justify-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMode();
          }}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-foreground ring-1 ring-border/60 transition-colors hover:bg-muted/60",
            FLOAT_SURFACE,
          )}
        >
          {travelMode === "walk" ? (
            <Footprints className="size-3" />
          ) : (
            <Car className="size-3" />
          )}
          <span>{etaMin} min</span>
          <ChevronDown className="size-3 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}

function CameraCenterSync({
  active,
  center,
  zoom,
}: {
  active: boolean;
  center: LngLat;
  zoom: number;
}) {
  const { flyTo } = useMapCamera();
  useEffect(() => {
    if (active) flyTo(center, zoom);
  }, [active, center, zoom, flyTo]);
  return null;
}

function NeighborhoodMapMarkers({
  anchor,
  stays,
  selectedStay,
  travelMode,
  onToggleMode,
  onSelectStay,
  onCloseStay,
}: {
  anchor: LngLat;
  stays: NeighborhoodStay[];
  selectedStay: NeighborhoodStay | null;
  travelMode: "walk" | "drive";
  onToggleMode: () => void;
  onSelectStay: (stay: NeighborhoodStay) => void;
  onCloseStay: () => void;
}) {
  const arcPath = useMemo(
    () => (selectedStay ? buildArcPath(anchor, selectedStay.lngLat, 20) : null),
    [anchor, selectedStay],
  );

  // Progressive dot-by-dot growth from Home anchor to selected stay
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    if (!arcPath) {
      setRevealedCount(0);
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setRevealedCount(arcPath.length);
      return;
    }

    setRevealedCount(2);
    const timer = window.setInterval(() => {
      setRevealedCount((prev) => {
        if (prev >= arcPath.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 30);

    return () => window.clearInterval(timer);
  }, [arcPath]);

  const visibleArc = arcPath ? arcPath.slice(0, Math.max(2, revealedCount)) : null;

  const etaMin = selectedStay
    ? travelMode === "walk"
      ? selectedStay.walkMinutes
      : Math.max(1, Math.round(selectedStay.walkMinutes / 2.5))
    : 0;

  return (
    <>
      {selectedStay && (
        <CenterOnStayFit anchor={anchor} target={selectedStay.lngLat} />
      )}

      {visibleArc && visibleArc.length >= 2 && (
        <MapLine
          id="neighborhood-route"
          coordinates={visibleArc}
          color="#222222"
          width={3}
          dashed
        />
      )}

      {/* Home anchor marker */}
      <MapMarker lngLat={anchor} zIndex={25}>
        <div
          aria-label="Your location"
          className="relative flex size-8 items-center justify-center rounded-full bg-foreground text-background shadow-lg ring-2 ring-background"
        >
          <Home className="size-4" strokeWidth={2} aria-hidden="true" />
        </div>
      </MapMarker>

      {/* Scattered stay price-pill markers */}
      {stays.map((stay) => {
        const active = selectedStay?.id === stay.id;
        return (
          <MapMarker
            key={stay.id}
            lngLat={stay.lngLat}
            zIndex={active ? 40 : 15}
          >
            <div className="relative flex flex-col items-center justify-center">
              {/* StayCard centered directly over the clicked pin with zoom-in animation */}
              {active && (
                <StayPopupCard
                  stay={stay}
                  etaMin={etaMin}
                  travelMode={travelMode}
                  onToggleMode={onToggleMode}
                  onClose={onCloseStay}
                />
              )}

              <button
                type="button"
                onClick={() => onSelectStay(stay)}
                className={cn(
                  "relative z-10 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold shadow-md ring-1 transition-transform hover:scale-105",
                  active
                    ? "bg-foreground text-background ring-foreground"
                    : "bg-card text-foreground ring-black/10 dark:ring-border",
                )}
              >
                {stay.price}
              </button>
            </div>
          </MapMarker>
        );
      })}
    </>
  );
}

/**
 * A neighborhood explorer map with a colorful location filter, scattered stay
 * price-pill pins around each area, dot-by-dot route animation, and a multi-image
 * `StayCard` popup on pin click.
 */
export function NeighborhoodMap({
  locations = DEFAULT_LOCATIONS,
  placeholder = "Search locations",
  zoom = 14.3,
  height = 520,
  className,
  lightStyleUrl,
  darkStyleUrl,
}: NeighborhoodMapProps) {
  const [activeLocation, setActiveLocation] = useState<NeighborhoodLocation>(
    locations[0],
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedStay, setSelectedStay] = useState<NeighborhoodStay | null>(null);
  const [travelMode, setTravelMode] = useState<"walk" | "drive">("walk");
  const [thumb, setThumb] = useState<{ visible: boolean; topPct: number }>({
    visible: false,
    topPct: 0,
  });
  const panelRef = useRef<HTMLDivElement>(null);
  const listScrollRef = useRef<HTMLDivElement>(null);

  const syncListScrollbar = useCallback(() => {
    const el = listScrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    if (scrollHeight <= clientHeight + 1) {
      setThumb((prev) => (prev.visible ? { visible: false, topPct: 0 } : prev));
      return;
    }
    const maxScroll = scrollHeight - clientHeight;
    const topPct = maxScroll > 0 ? (scrollTop / maxScroll) * 68 : 0;
    setThumb({ visible: true, topPct });
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const id = requestAnimationFrame(syncListScrollbar);
    return () => cancelAnimationFrame(id);
  }, [dropdownOpen, query, syncListScrollbar]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const filteredLocations = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter((loc) => loc.name.toLowerCase().includes(q));
  }, [locations, query]);

  return (
    <div className={cn("w-full", className)}>
      <section
        aria-label="Neighborhood map"
        className={cn("relative w-full overflow-hidden p-1.5", TRAY_SURFACE)}
        style={mapHeightStyle(height)}
      >
        <MapCanvas
          center={activeLocation.lngLat}
          zoom={zoom}
          lightStyleUrl={lightStyleUrl}
          darkStyleUrl={darkStyleUrl}
          className="h-[460px] rounded-[1.25rem] md:h-[var(--map-h)]"
        >
          <CameraCenterSync
            active={!selectedStay}
            center={activeLocation.lngLat}
            zoom={zoom}
          />
          <NeighborhoodMapMarkers
            anchor={activeLocation.lngLat}
            stays={activeLocation.stays}
            selectedStay={selectedStay}
            travelMode={travelMode}
            onToggleMode={() =>
              setTravelMode((m) => (m === "walk" ? "drive" : "walk"))
            }
            onSelectStay={(stay) => {
              setSelectedStay(stay);
              setDropdownOpen(false);
            }}
            onCloseStay={() => setSelectedStay(null)}
          />
          <MapControls className="hidden sm:flex" />
        </MapCanvas>

        {/* Single Location Filter Panel */}
        <div
          ref={panelRef}
          className="pointer-events-none absolute left-3 right-3 top-3 z-20 flex flex-col gap-2 sm:right-auto sm:w-[255px]"
        >
          <div className="pointer-events-auto flex items-center gap-2">
            <div
              className={cn(
                "flex h-10 flex-1 items-center gap-2 rounded-full px-3.5 shadow-md",
                FLOAT_SURFACE,
              )}
            >
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                type="text"
                value={dropdownOpen ? query : activeLocation.name}
                onFocus={() => {
                  setDropdownOpen(true);
                  setQuery("");
                }}
                onChange={(e) => {
                  setDropdownOpen(true);
                  setQuery(e.target.value);
                }}
                placeholder={placeholder}
                aria-label="Search locations"
                className="min-w-0 w-full bg-transparent text-xs font-medium text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
              />
            </div>

            {(query || selectedStay) && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedStay(null);
                  setDropdownOpen(false);
                }}
                aria-label="Clear selection"
                className={cn(
                  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground shadow-md transition-transform hover:scale-105 active:scale-95",
                  FLOAT_SURFACE,
                )}
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Focus-triggered colorful location dropdown with custom 6px centered overlay scrollbar */}
          {dropdownOpen && (
            <div
              className={cn(
                "pointer-events-auto relative overflow-hidden rounded-2xl shadow-lg",
                FLOAT_SURFACE,
              )}
            >
              <div
                ref={listScrollRef}
                onScroll={syncListScrollbar}
                className="max-h-[260px] overflow-y-auto p-2 pr-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {filteredLocations.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-muted-foreground">
                    No locations found
                  </p>
                ) : (
                  <div className="flex flex-col gap-1">
                    {filteredLocations.map((loc) => {
                      const isCurrent = loc.id === activeLocation.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => {
                            setActiveLocation(loc);
                            setSelectedStay(null);
                            setQuery("");
                            setDropdownOpen(false);
                          }}
                          className={cn(
                            "flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-muted/70",
                            isCurrent && "bg-muted/80",
                          )}
                        >
                          <span
                            className={cn(
                              "flex size-7 shrink-0 items-center justify-center rounded-full",
                              loc.badgeBg,
                            )}
                          >
                            <LocationIcon icon={loc.icon} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-medium text-foreground sm:text-[13px]">
                              {loc.name}
                            </div>
                          </div>
                          <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                            {loc.distance}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {thumb.visible && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 top-1/2 z-20 h-24 w-[6px] -translate-y-1/2"
                >
                  <div
                    className="h-[32%] w-full rounded-full bg-neutral-300/85 transition-transform duration-75 dark:bg-neutral-600/75"
                    style={{
                      transform: `translateY(${(thumb.topPct / 32) * 100}%)`,
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

      </section>
    </div>
  );
}

export default NeighborhoodMap;
