"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Car,
  ChevronDown,
  Coffee,
  Footprints,
  Home,
  Landmark,
  MapPin,
  Search,
  ShoppingBag,
  ShoppingCart,
  TrainFront,
  Utensils,
  X,
} from "lucide-react";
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

export type NeighborhoodCategoryId =
  | "restaurants"
  | "groceries"
  | "shopping"
  | "transit"
  | "attractions"
  | "cafe";

export interface NeighborhoodCategory {
  id: NeighborhoodCategoryId;
  label: string;
  color: string;
  badgeBg: string;
}

export interface NeighborhoodLocation {
  id: string;
  name: string;
  address: string;
  lngLat: LngLat;
}

export interface NeighborhoodPlace {
  id: string;
  name: string;
  subtitle: string;
  category: NeighborhoodCategoryId;
  distance: string;
  walkMinutes: number;
  image: string;
  lngLat: LngLat;
}

export interface NeighborhoodMapProps {
  /** Anchor property/home coordinates `[lng, lat]`. */
  anchor?: LngLat;
  /** Optional address caption above the map. */
  address?: string;
  /** Selectable anchor locations shown in the left location picker. */
  locations?: NeighborhoodLocation[];
  /** Places shown across categories. */
  places?: NeighborhoodPlace[];
  /** Search input placeholder. Default "Find public transit". */
  placeholder?: string;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
}

const DEFAULT_ANCHOR: LngLat = [-122.4194, 37.7749];

export const DEFAULT_LOCATIONS: NeighborhoodLocation[] = [
  {
    id: "loc-central",
    name: "Civic Center",
    address: "120 Larkin St, Civic Center, San Francisco",
    lngLat: [-122.4194, 37.7749],
  },
  {
    id: "loc-soma",
    name: "SoMa District",
    address: "450 Howard St, South of Market, San Francisco",
    lngLat: [-122.4008, 37.7876],
  },
  {
    id: "loc-mission",
    name: "Mission Dolores",
    address: "612 Valencia St, Mission District, San Francisco",
    lngLat: [-122.4216, 37.7618],
  },
  {
    id: "loc-hayes",
    name: "Hayes Valley",
    address: "380 Octavia St, Hayes Valley, San Francisco",
    lngLat: [-122.4244, 37.7764],
  },
  {
    id: "loc-marina",
    name: "Marina District",
    address: "2140 Chestnut St, Marina District, San Francisco",
    lngLat: [-122.4368, 37.8005],
  },
];

const CATEGORIES: NeighborhoodCategory[] = [
  { id: "restaurants", label: "Restaurants", color: "#F59E0B", badgeBg: "bg-amber-500 text-white" },
  { id: "groceries", label: "Groceries", color: "#3B82F6", badgeBg: "bg-blue-500 text-white" },
  { id: "shopping", label: "Shopping", color: "#2563EB", badgeBg: "bg-blue-600 text-white" },
  { id: "transit", label: "Transit", color: "#64748B", badgeBg: "bg-slate-400 text-white" },
  { id: "attractions", label: "Attractions", color: "#8B5CF6", badgeBg: "bg-violet-500 text-white" },
  { id: "cafe", label: "Cafe", color: "#F59E0B", badgeBg: "bg-amber-400 text-white" },
];

export const DEFAULT_NEIGHBORHOOD_PLACES: NeighborhoodPlace[] = [
  {
    id: "r1",
    name: "Nori & Cedar",
    subtitle: "Japanese restaurant",
    category: "restaurants",
    distance: "0.1 km",
    walkMinutes: 3,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    lngLat: [-122.4172, 37.7758],
  },
  {
    id: "r2",
    name: "Saffron Thai Kitchen",
    subtitle: "Thai restaurant",
    category: "restaurants",
    distance: "0.1 km",
    walkMinutes: 4,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516400/red-shows-1790516403807.jpg",
    lngLat: [-122.4216, 37.7764],
  },
  {
    id: "r3",
    name: "Veranda Bistro",
    subtitle: "Seasonal dining",
    category: "restaurants",
    distance: "0.2 km",
    walkMinutes: 5,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516403/purple-shows-1790516403806.jpg",
    lngLat: [-122.4164, 37.7734],
  },
  {
    id: "r4",
    name: "Harbor Noodle House",
    subtitle: "Ramen & bowls",
    category: "restaurants",
    distance: "0.3 km",
    walkMinutes: 6,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516399/blue-shows-1790516403806.jpg",
    lngLat: [-122.4222, 37.7736],
  },
  {
    id: "g1",
    name: "Market Lane Grocers",
    subtitle: "Organic market",
    category: "groceries",
    distance: "0.2 km",
    walkMinutes: 4,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516397/baby-pink-shows-1790516403806.jpg",
    lngLat: [-122.418, 37.7735],
  },
  {
    id: "s1",
    name: "Atrium Arcade",
    subtitle: "Boutique shopping",
    category: "shopping",
    distance: "0.2 km",
    walkMinutes: 5,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516400/red-shows-1790516403807.jpg",
    lngLat: [-122.4208, 37.7755],
  },
  {
    id: "t1",
    name: "Civic Center Station",
    subtitle: "Metro & rapid transit",
    category: "transit",
    distance: "0.1 km",
    walkMinutes: 3,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516399/blue-shows-1790516403806.jpg",
    lngLat: [-122.4168, 37.7768],
  },
  {
    id: "a1",
    name: "City Arts Pavilion",
    subtitle: "Gallery & sculpture garden",
    category: "attractions",
    distance: "0.3 km",
    walkMinutes: 6,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516403/purple-shows-1790516403806.jpg",
    lngLat: [-122.4215, 37.7741],
  },
  {
    id: "c1",
    name: "Halfway Roasters",
    subtitle: "Specialty coffee",
    category: "cafe",
    distance: "0.1 km",
    walkMinutes: 2,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400/v1790516397/baby-pink-shows-1790516403806.jpg",
    lngLat: [-122.4184, 37.7762],
  },
];

function CategoryIcon({ id, className }: { id: NeighborhoodCategoryId; className?: string }) {
  const cls = cn("size-3.5", className);
  switch (id) {
    case "restaurants":
      return <Utensils className={cls} strokeWidth={2} />;
    case "groceries":
      return <ShoppingCart className={cls} strokeWidth={2} />;
    case "shopping":
      return <ShoppingBag className={cls} strokeWidth={2} />;
    case "transit":
      return <TrainFront className={cls} strokeWidth={2} />;
    case "attractions":
      return <Landmark className={cls} strokeWidth={2} />;
    case "cafe":
      return <Coffee className={cls} strokeWidth={2} />;
  }
}

/** Generates a gentle curved path between anchor and destination. */
function buildArcPath(from: LngLat, to: LngLat, steps = 20): LngLat[] {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2 + 0.00065;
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

function CameraSync({
  target,
  zoom,
  paused,
}: {
  target: LngLat;
  zoom: number;
  paused: boolean;
}) {
  const { flyTo } = useMapCamera();
  useEffect(() => {
    if (!paused) flyTo(target, zoom);
  }, [target, zoom, paused, flyTo]);
  return null;
}

function SmoothRouteFit({ points }: { points: LngLat[] }) {
  const { map } = useMapCamera();
  useEffect(() => {
    if (!map || !points.length) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lons = points.map((p) => p[0]);
    const lats = points.map((p) => p[1]);
    const container = map.getContainer();
    const wide = (container?.clientWidth ?? 0) >= 640;
    map.fitBounds(
      [
        [Math.min(...lons), Math.min(...lats)],
        [Math.max(...lons), Math.max(...lats)],
      ],
      {
        padding: wide
          ? { top: 80, right: 80, bottom: 60, left: 300 }
          : { top: 90, right: 50, bottom: 240, left: 50 },
        duration: reduced ? 0 : 1100,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        maxZoom: 15.2,
      },
    );
  }, [map, points]);
  return null;
}

function NeighborhoodMapMarkers({
  anchor,
  places,
  selectedPlace,
  travelMode,
  onToggleMode,
  onSelectPlace,
}: {
  anchor: LngLat;
  places: NeighborhoodPlace[];
  selectedPlace: NeighborhoodPlace | null;
  travelMode: "walk" | "drive";
  onToggleMode: () => void;
  onSelectPlace: (place: NeighborhoodPlace) => void;
}) {
  const { flyTo } = useMapCamera();

  const arcPath = useMemo(
    () => (selectedPlace ? buildArcPath(anchor, selectedPlace.lngLat, 20) : null),
    [anchor, selectedPlace],
  );

  // Progressive dot-by-dot growth from anchor to selectedPlace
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

  const etaMin = selectedPlace
    ? travelMode === "walk"
      ? selectedPlace.walkMinutes
      : Math.max(1, Math.round(selectedPlace.walkMinutes / 2.5))
    : 0;

  return (
    <>
      {/* Smoothly fit map camera so the entire route line stays inside view */}
      {arcPath && <SmoothRouteFit points={arcPath} />}

      {/* Dotted route line growing dot-by-dot from anchor */}
      {visibleArc && visibleArc.length >= 2 && (
        <MapLine
          id="neighborhood-route"
          coordinates={visibleArc}
          color="#222222"
          width={3}
          dashed
        />
      )}

      {/* Anchor home marker */}
      <MapMarker lngLat={anchor} zIndex={25}>
        <div
          aria-label="Your location"
          className="relative flex size-8 items-center justify-center rounded-full bg-foreground text-background shadow-lg ring-2 ring-background"
        >
          <Home className="size-4" strokeWidth={2} aria-hidden="true" />
        </div>
      </MapMarker>

      {/* Place markers */}
      {places.map((place) => {
        const cat = CATEGORIES.find((c) => c.id === place.category);
        const active = selectedPlace?.id === place.id;
        return (
          <MapMarker
            key={place.id}
            lngLat={place.lngLat}
            zIndex={active ? 35 : 15}
          >
            <div className="relative flex flex-col items-center">
              {active && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleMode();
                  }}
                  className={cn(
                    "mb-1.5 flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium text-foreground shadow-md",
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
              )}
              <button
                type="button"
                aria-label={place.name}
                onClick={() => {
                  onSelectPlace(place);
                }}
                className={cn(
                  "flex size-7 cursor-pointer items-center justify-center rounded-full border-2 border-white shadow-md transition-transform",
                  active ? "scale-125 bg-foreground text-background" : cat?.badgeBg,
                )}
              >
                <CategoryIcon id={place.category} className="size-3.5" />
              </button>
            </div>
          </MapMarker>
        );
      })}
    </>
  );
}

/**
 * A neighborhood explorer map with a location search/picker on the left,
 * a 6-category place search/picker beside it, scrollable results, place detail
 * card, and a dot-by-dot animated walking/driving route.
 */
export function NeighborhoodMap({
  anchor = DEFAULT_ANCHOR,
  address,
  locations = DEFAULT_LOCATIONS,
  places = DEFAULT_NEIGHBORHOOD_PLACES,
  placeholder = "Find public transit",
  zoom = 15.2,
  height = 480,
  className,
  lightStyleUrl,
  darkStyleUrl,
}: NeighborhoodMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<NeighborhoodLocation>(
    locations[0] ?? {
      id: "default",
      name: "Current location",
      address: address ?? "120 Larkin St, Civic Center, San Francisco",
      lngLat: anchor,
    },
  );
  const [locationOpen, setLocationOpen] = useState(false);
  const [locationQuery, setLocationQuery] = useState("");

  const [placesOpen, setPlacesOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<NeighborhoodCategoryId | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<NeighborhoodPlace | null>(null);
  const [travelMode, setTravelMode] = useState<"walk" | "drive">("walk");
  const panelsRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside the search panels
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (panelsRef.current && !panelsRef.current.contains(e.target as Node)) {
        setLocationOpen(false);
        setPlacesOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const activeAnchor = selectedLocation.lngLat;
  const activeAddress = address ?? selectedLocation.address;
  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory) ?? null;

  const filteredLocations = useMemo(() => {
    const q = locationQuery.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q),
    );
  }, [locations, locationQuery]);

  const filteredPlaces = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places.filter((p) => {
      if (activeCategory && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [places, activeCategory, query]);

  const showCategories = placesOpen && !activeCategory && !query.trim() && !selectedPlace;
  const showResultsList = placesOpen && Boolean(activeCategory || query.trim()) && !selectedPlace;

  const handleResetPlaces = () => {
    setQuery("");
    setActiveCategory(null);
    setSelectedPlace(null);
    setPlacesOpen(true);
  };

  return (
    <div className={cn("w-full", className)}>
      <section
        aria-label="Neighborhood map"
        className={cn("relative w-full overflow-hidden p-1.5", TRAY_SURFACE)}
        style={mapHeightStyle(height)}
      >
        <MapCanvas
          center={activeAnchor}
          zoom={zoom}
          lightStyleUrl={lightStyleUrl}
          darkStyleUrl={darkStyleUrl}
          className="h-[440px] rounded-[1.25rem] md:h-[var(--map-h)]"
        >
          <CameraSync target={activeAnchor} zoom={zoom} paused={Boolean(selectedPlace)} />
          <NeighborhoodMapMarkers
            anchor={activeAnchor}
            places={activeCategory || query.trim() ? filteredPlaces : places}
            selectedPlace={selectedPlace}
            travelMode={travelMode}
            onToggleMode={() =>
              setTravelMode((m) => (m === "walk" ? "drive" : "walk"))
            }
            onSelectPlace={(p) => {
              setActiveCategory(p.category);
              setSelectedPlace(p);
              setLocationOpen(false);
              setPlacesOpen(false);
            }}
          />
          <MapControls />
        </MapCanvas>

        {/* Top-left floating panels: Location search/select + Category/Places search/select */}
        <div
          ref={panelsRef}
          className="pointer-events-none absolute left-3 right-14 top-3 z-20 flex flex-col items-start gap-2 sm:flex-row sm:items-start sm:gap-2.5"
        >
          {/* Panel 1: Location search & select */}
          <div className="flex w-full flex-col gap-2 sm:w-[235px]">
            <div className="pointer-events-auto flex items-center gap-2">
              <div
                className={cn(
                  "flex h-10 flex-1 items-center gap-2 rounded-full px-3.5 shadow-md",
                  FLOAT_SURFACE,
                )}
              >
                <MapPin className="size-4 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  value={locationQuery}
                  onFocus={() => {
                    setLocationOpen(true);
                    setPlacesOpen(false);
                  }}
                  onChange={(e) => {
                    setLocationOpen(true);
                    setPlacesOpen(false);
                    setLocationQuery(e.target.value);
                  }}
                  placeholder={selectedLocation.name}
                  aria-label="Search location"
                  className="w-full bg-transparent text-xs font-medium text-foreground outline-none placeholder:text-foreground sm:text-sm"
                />
              </div>

              {locationQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setLocationQuery("");
                    setLocationOpen(true);
                  }}
                  aria-label="Clear location search"
                  className={cn(
                    "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground shadow-md transition-transform hover:scale-105 active:scale-95",
                    FLOAT_SURFACE,
                  )}
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {locationOpen && (
              <div
                className={cn(
                  "pointer-events-auto max-h-[280px] overflow-y-auto rounded-2xl p-1.5 shadow-lg [scrollbar-width:thin]",
                  FLOAT_SURFACE,
                )}
              >
                {filteredLocations.length === 0 ? (
                  <p className="px-3 py-3 text-center text-xs text-muted-foreground">
                    No locations found
                  </p>
                ) : (
                  filteredLocations.map((loc) => {
                    const isCurrent = loc.id === selectedLocation.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => {
                          setSelectedLocation(loc);
                          setLocationQuery("");
                          setLocationOpen(false);
                          setSelectedPlace(null);
                        }}
                        className={cn(
                          "flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-muted/70",
                          isCurrent && "bg-muted/80",
                        )}
                      >
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                          <MapPin className="size-3.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-medium text-foreground">
                            {loc.name}
                          </div>
                          <div className="truncate text-[10px] text-muted-foreground">
                            {loc.address}
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Panel 2: Category / Places search & select */}
          <div className="flex w-full flex-col gap-2 sm:w-[255px]">
            {/* Search pill + reset button */}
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
                  value={activeCategoryMeta && !query ? activeCategoryMeta.label : query}
                  onFocus={() => {
                    setPlacesOpen(true);
                    setLocationOpen(false);
                  }}
                  onChange={(e) => {
                    setPlacesOpen(true);
                    setQuery(e.target.value);
                    setSelectedPlace(null);
                    setLocationOpen(false);
                  }}
                  placeholder={placeholder}
                  aria-label="Search neighborhood places"
                  className="w-full bg-transparent text-xs font-medium text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
                />
              </div>

              {(activeCategory || query || selectedPlace) && (
                <button
                  type="button"
                  onClick={handleResetPlaces}
                  aria-label="Clear search"
                  className={cn(
                    "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground shadow-md transition-transform hover:scale-105 active:scale-95",
                    FLOAT_SURFACE,
                  )}
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* State 1: Category picker */}
            {showCategories && (
              <div
                className={cn(
                  "pointer-events-auto flex flex-col gap-1 rounded-2xl p-2 shadow-lg",
                  FLOAT_SURFACE,
                )}
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setPlacesOpen(true);
                      setSelectedPlace(null);
                      setLocationOpen(false);
                    }}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-muted/70"
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full",
                        cat.badgeBg,
                      )}
                    >
                      <CategoryIcon id={cat.id} />
                    </span>
                    <span className="text-xs font-medium text-foreground sm:text-[13px]">
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* State 2: Scrollable results list */}
            {showResultsList && (
              <div
                className={cn(
                  "pointer-events-auto max-h-[260px] overflow-y-auto rounded-2xl p-2 shadow-lg [scrollbar-width:thin]",
                  FLOAT_SURFACE,
                )}
              >
                {filteredPlaces.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-muted-foreground">
                    No places found
                  </p>
                ) : (
                  <div className="divide-y divide-border/50">
                    {filteredPlaces.map((place) => (
                      <button
                        key={place.id}
                        type="button"
                        onClick={() => setSelectedPlace(place)}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-muted/60"
                      >
                        {/* eslint-disable-next-line @next/next/img-element */}
                        <img
                          src={place.image}
                          alt={place.name}
                          className="size-11 shrink-0 rounded-xl bg-muted object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-medium text-foreground">
                            {place.name}
                          </div>
                          <div className="truncate text-[11px] text-muted-foreground">
                            {place.subtitle}
                          </div>
                        </div>
                        <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                          {place.distance}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* State 3: Selected place detail card */}
            {selectedPlace && (
              <div
                className={cn(
                  "pointer-events-auto overflow-hidden rounded-2xl shadow-lg",
                  FLOAT_SURFACE,
                )}
              >
                <div className="relative aspect-[16/10] w-full bg-muted">
                  {/* eslint-disable-next-line @next/next/img-element */}
                  <img
                    src={selectedPlace.image}
                    alt={selectedPlace.name}
                    className="size-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedPlace(null)}
                    aria-label="Back to places list"
                    className="absolute right-2.5 top-2.5 flex size-7 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-black/75"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
                <div className="px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-foreground">
                    {selectedPlace.name}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {selectedPlace.subtitle}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default NeighborhoodMap;
