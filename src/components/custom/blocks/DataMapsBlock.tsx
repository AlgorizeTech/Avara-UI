"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import { MapPinIcon, XIcon } from "@/components/custom/ui/animated-icons";
import "leaflet/dist/leaflet.css";
import { useMap } from "react-leaflet";

/**
 * Leaflet reads `window` at import time, so it must never load on a server.
 *
 * The map components are pulled in at runtime and held in state, NOT as React.lazy
 * components. Lazy children (GeoJSON, ZoomControl) suspend *after* MapContainer has
 * mounted, and the resulting unmount/remount tears down the leaflet instance mid-flight
 * -- "Map container is being reused by another instance". One import, one gate, one mount.
 *
 * Held in state rather than next/dynamic because this component ships to Vite apps too,
 * where next/dynamic does not resolve.
 */
type ReactLeaflet = typeof import("react-leaflet");
type Leaflet = typeof import("leaflet");

/** A country polygon, carrying the GeoJSON feature it was built from. */
type FeatureLayer = import("leaflet").Polygon & {
  feature?: { id?: string | number; properties?: Record<string, string> };
};

/** Below this wrapper width the map starts zoomed further out. */
const COMPACT_WIDTH = 640;
/** Zoom that fits the whole world into about `COMPACT_WIDTH` px (256 * 2^1.3 is about 630 px). */
const COMPACT_ZOOM = 1.3;

function ResizeHandler({ zoom, zoomable }: { zoom: number; zoomable?: boolean }) {
  const map = useMap();

  useEffect(() => {
    if (zoomable) return;
    map.invalidateSize();
    map.setZoom(zoom);
  }, [map, zoom, zoomable]);
  return null;
}

export interface DataPoint {
  id: string; // ISO 3166-1 alpha-3 country code
  name: string; // Name to display on hover
  active?: number; // Active count
  activeTrend?: "up" | "down" | (string & {});
  new?: number; // New count
  newTrend?: "up" | "down" | (string & {});
  /** Values per metric id, e.g. `{ revenue: 4.2, signups: 1800 }`. */
  values?: Record<string, number>;
  /** Trend per metric id, shown as a chip on the hover card. */
  trends?: Record<string, "up" | "down" | (string & {})>;
  color?: string; // Optional custom fill color
  flag?: string; // Optional flag emoji
}

/**
 * A measure the map can shade by, such as revenue or signups. Give each its own
 * `color` so switching the filter visibly changes the map. Values live on each
 * data point under the same `id`.
 */
export interface DataMapsMetric {
  id: string;
  label: string;
  /** Shade and bar colour for this metric. Defaults to `highlightColor`. */
  color?: string;
  /** Formats a value for the card, chip and legend, e.g. `(n) => "$" + n + "M"`. */
  format?: (value: number) => string;
}

export interface DataMapsProps extends React.HTMLAttributes<HTMLDivElement> {
  dataPoints: DataPoint[];
  variant?: "fill" | "dots";
  /**
   * The measures to shade by. With two or more, a filter switch appears on the
   * map. Omit it to use the `active` / `new` fields of each data point.
   */
  metrics?: DataMapsMetric[];
  /** Id of the metric shown first. Defaults to the first metric. */
  defaultMetric?: string;
  /** Show the filter switch when there are two or more metrics. Default true. */
  showFilter?: boolean;
  center?: [number, number];
  zoom?: number;
  minZoom?: number;
  maxZoom?: number;
  zoomable?: boolean;
  scrollWheelZoom?: boolean;
  highlightColor?: string;
  defaultColor?: string;
  mapGeoJsonUrl?: string;
  mapId?: string;
}

const alpha3ToAlpha2: Record<string, string> = {"AFG":"AF","ALA":"AX","ALB":"AL","DZA":"DZ","ASM":"AS","AND":"AD","AGO":"AO","AIA":"AI","ATA":"AQ","ATG":"AG","ARG":"AR","ARM":"AM","ABW":"AW","AUS":"AU","AUT":"AT","AZE":"AZ","BHS":"BS","BHR":"BH","BGD":"BD","BRB":"BB","BLR":"BY","BEL":"BE","BLZ":"BZ","BEN":"BJ","BMU":"BM","BTN":"BT","BOL":"BO","BES":"BQ","BIH":"BA","BWA":"BW","BVT":"BV","BRA":"BR","IOT":"IO","BRN":"BN","BGR":"BG","BFA":"BF","BDI":"BI","CPV":"CV","KHM":"KH","CMR":"CM","CAN":"CA","CYM":"KY","CAF":"CF","TCD":"TD","CHL":"CL","CHN":"CN","CXR":"CX","CCK":"CC","COL":"CO","COM":"KM","COG":"CG","COD":"CD","COK":"CK","CRI":"CR","CIV":"CI","HRV":"HR","CUB":"CU","CUW":"CW","CYP":"CY","CZE":"CZ","DNK":"DK","DJI":"DJ","DMA":"DM","DOM":"DO","ECU":"EC","EGY":"EG","SLV":"SV","GNQ":"GQ","ERI":"ER","EST":"EE","SWZ":"SZ","ETH":"ET","FLK":"FK","FRO":"FO","FJI":"FJ","FIN":"FI","FRA":"FR","GUF":"GF","PYF":"PF","ATF":"TF","GAB":"GA","GMB":"GM","GEO":"GE","DEU":"DE","GHA":"GH","GIB":"GI","GRC":"GR","GRL":"GL","GRD":"GD","GLP":"GP","GUM":"GU","GTM":"GT","GGY":"GG","GIN":"GN","GNB":"GW","GUY":"GY","HTI":"HT","HMD":"HM","VAT":"VA","HND":"HN","HKG":"HK","HUN":"HU","ISL":"IS","IND":"IN","IDN":"ID","IRN":"IR","IRQ":"IQ","IRL":"IE","IMN":"IM","ISR":"IL","ITA":"IT","JAM":"JM","JPN":"JP","JEY":"JE","JOR":"JO","KAZ":"KZ","KEN":"KE","KIR":"KI","PRK":"KP","KOR":"KR","KWT":"KW","KGZ":"KG","LAO":"LA","LVA":"LV","LBN":"LB","LSO":"LS","LBR":"LR","LBY":"LY","LIE":"LI","LTU":"LT","LUX":"LU","MAC":"MO","MDG":"MG","MWI":"MW","MYS":"MY","MDV":"MV","MLI":"ML","MLT":"MT","MHL":"MH","MTQ":"MQ","MRT":"MR","MUS":"MU","MYT":"YT","MEX":"MX","FSM":"FM","MDA":"MD","MCO":"MC","MNG":"MN","MNE":"ME","MSR":"MS","MAR":"MA","MOZ":"MZ","MMR":"MM","NAM":"NA","NRU":"NR","NPL":"NP","NLD":"NL","NCL":"NC","NZL":"NZ","NIC":"NI","NER":"NE","NGA":"NG","NIU":"NU","NFK":"NF","MKD":"MK","MNP":"MP","NOR":"NO","OMN":"OM","PAK":"PK","PLW":"PW","PSE":"PS","PAN":"PA","PNG":"PG","PRY":"PY","PER":"PE","PHL":"PH","PCN":"PN","POL":"PL","PRT":"PT","PRI":"PR","QAT":"QA","REU":"RE","ROU":"RO","RUS":"RU","RWA":"RW","BLM":"BL","SHN":"SH","KNA":"KN","LCA":"LC","MAF":"MF","SPM":"PM","VCT":"VC","WSM":"WS","SMR":"SM","STP":"ST","SAU":"SA","SEN":"SN","SRB":"RS","SYC":"SC","SLE":"SL","SGP":"SG","SXM":"SX","SVK":"SK","SVN":"SI","SLB":"SB","SOM":"SO","ZAF":"ZA","SGS":"GS","SSD":"SS","ESP":"ES","LKA":"LK","SDN":"SD","SUR":"SR","SJM":"SJ","SWE":"SE","CHE":"CH","SYR":"SY","TWN":"TW","TJK":"TJ","TZA":"TZ","THA":"TH","TLS":"TL","TGO":"TG","TKL":"TK","TON":"TO","TTO":"TT","TUN":"TN","TUR":"TR","TKM":"TM","TCA":"TC","TUV":"TV","UGA":"UG","UKR":"UA","ARE":"AE","GBR":"GB","USA":"US","UMI":"UM","URY":"UY","UZB":"UZ","VUT":"VU","VEN":"VE","VNM":"VN","VGB":"VG","VIR":"VI","WLF":"WF","ESH":"EH","YEM":"YE","ZMB":"ZM","ZWE":"ZW"};

function getFlagHtml(alpha3: string) {
  const alpha2 = alpha3ToAlpha2[alpha3];
  if (!alpha2) return "";
  return `<img src="https://flagcdn.com/w40/${alpha2.toLowerCase()}.png" width="20" height="20" alt="${alpha2}" class="size-5 shrink-0 rounded-full object-cover" />`;
}

type DotMarker = { id: string; lat: number; lng: number; color: string; size: number };

/** Static centroid coordinates for key ISO-3 countries, used as a fallback. */
const COUNTRY_CENTROIDS: Record<string, [number, number]> = {
  CHN: [35.8617, 104.1954],
  IND: [20.5937, 78.9629],
  USA: [37.0902, -95.7129],
  BRA: [-14.2350, -51.9253],
  GBR: [55.3781, -3.4360],
  DEU: [51.1657, 10.4515],
  CAN: [56.1304, -106.3468],
  AUS: [-25.2744, 133.7751],
  FRA: [46.2276, 2.2137],
  JPN: [36.2048, 138.2529],
  RUS: [61.5240, 105.3188],
};

const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

/** Legacy `active` / `new` fields are read as the metrics of those ids. */
const metricOf = (dp: DataPoint, id: string) =>
  dp.values?.[id] ?? (id === "active" ? dp.active : id === "new" ? dp.new : undefined);
const trendOf = (dp: DataPoint, id: string) =>
  dp.trends?.[id] ?? (id === "active" ? dp.activeTrend : id === "new" ? dp.newTrend : undefined);
const plain = (n: number) => String(n);

/** 0 to 1 share of the busiest country, used for shade and dot size. */
const ratioOf = (value: number | undefined, max: number) =>
  max > 0 && value !== undefined ? Math.min(1, Math.max(0, value / max)) : 0;

const idOf = (feature?: { id?: string | number; properties?: Record<string, string> }) =>
  String(feature?.id ?? feature?.properties?.id ?? feature?.properties?.ISO_A3 ?? "").toUpperCase();

/**
 * True only after hydration. useSyncExternalStore reports a different snapshot
 * on the server than on the client, so this needs no state update in an effect.
 */
const subscribeToNothing = () => () => {};
const useIsMounted = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

/**
 * Metric switch: the house sliding-pill control. One pill glides to the active
 * option and a fainter one follows the pointer.
 */
function MetricSwitch({
  value,
  options,
  fallbackColor,
  onChange,
}: {
  value: string;
  options: DataMapsMetric[];
  fallbackColor: string;
  onChange: (next: string) => void;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [box, setBox] = useState({ left: 0, width: 0, ready: false });
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (el) setBox((b) => ({ left: el.offsetLeft, width: el.offsetWidth, ready: b.ready || b.width > 0 }));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value, options]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const at = options.findIndex((o) => o.id === value);
    const next = options[(at + (e.key === "ArrowRight" ? 1 : options.length - 1)) % options.length];
    onChange(next.id);
    refs.current[next.id]?.focus();
  };

  return (
    <div className={cn("map-enter map-enter-1 rounded-full bg-card p-1", SURFACE_SHADOW)}>
      <div
        {...containerProps}
        role="radiogroup"
        aria-label="Metric"
        onKeyDown={onKeyDown}
        className="relative inline-flex rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50"
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] motion-reduce:transition-none",
            box.ready && "transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          )}
          style={{ left: box.left, width: box.width }}
        />
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <button
              key={opt.id}
              ref={(n) => {
                refs.current[opt.id] = n;
              }}
              data-pill
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => {
                hide();
                onChange(opt.id);
              }}
              className={cn(
                "relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span
                aria-hidden
                className={cn("size-2 rounded-full transition-opacity duration-500", !active && "opacity-60")}
                style={{ background: opt.color || fallbackColor }}
              />
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const DataMaps = React.forwardRef<HTMLDivElement, DataMapsProps>(
  (
    {
      dataPoints,
      variant = "fill",
      metrics: metricsProp,
      defaultMetric,
      showFilter = true,
      center = [20, 0],
      zoom = 2,
      minZoom = 1,
      maxZoom = 8,
      zoomable = false,
      scrollWheelZoom = false,
      highlightColor = "var(--primary, #2563eb)",
      defaultColor = "var(--map-default-fill)",
      mapGeoJsonUrl = "https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json",
      mapId,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const isMounted = useIsMounted();
    const instanceId = React.useId();
    const [geoData, setGeoData] =
      useState<import("geojson").FeatureCollection | null>(null);
    const mapRef = useRef<import("leaflet").Map | null>(null);
    const mapWrapperRef = useRef<HTMLDivElement>(null);
    const geoJsonRef = useRef<import("leaflet").GeoJSON | null>(null);
    const markersGroupRef = useRef<import("leaflet").LayerGroup | null>(null);
    const [leafletLib, setLeafletLib] = useState<Leaflet | null>(null);
    const [rl, setRl] = useState<ReactLeaflet | null>(null);
    const [metricId, setMetricId] = useState<string | undefined>(defaultMetric);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    // True when the wrapper is narrower than COMPACT_WIDTH: the map starts
    // zoomed further out. A map that is not `zoomable` always keeps the full
    // width of the world at its zoom and scrolls sideways inside the wrapper.
    const [compact, setCompact] = useState(false);
    const scrollerRef = useRef<HTMLDivElement>(null);
    const viewZoom = !zoomable && compact ? COMPACT_ZOOM : zoom;
    // Dots placed on the drawn country layers. Null until those layers exist
    // (or whenever they are detached), and then the dots sit on the static
    // centroids instead.
    const [layerDots, setLayerDots] = useState<{ markers: DotMarker[]; count: number } | null>(null);

    const points = useMemo(() => dataPoints ?? [], [dataPoints]);
    const metrics = useMemo<DataMapsMetric[]>(() => {
      if (metricsProp?.length) return metricsProp;
      const legacy: DataMapsMetric[] = [];
      if (points.some((p) => p.active !== undefined)) legacy.push({ id: "active", label: "Active" });
      if (points.some((p) => p.new !== undefined)) legacy.push({ id: "new", label: "New" });
      return legacy;
    }, [metricsProp, points]);
    const metric = metrics.find((m) => m.id === metricId) ?? metrics[0];
    const shownMetric = metric?.id ?? "";
    // Each metric paints in its own colour; a metric without one uses the map accent.
    const accent = metric?.color || highlightColor;
    const formatValue = metric?.format ?? plain;
    // The ramp runs from the lowest to the highest value, so a tight range such as
    // 72% to 96% still reads as a spread.
    const [minValue, maxValue] = useMemo(() => {
      const vals = points.map((p) => metricOf(p, shownMetric)).filter((v): v is number => v !== undefined);
      return vals.length ? [Math.min(...vals), Math.max(...vals)] : [0, 0];
    }, [points, shownMetric]);
    const spread = useCallback(
      (value: number | undefined) =>
        value === undefined ? 0 : maxValue > minValue ? (value - minValue) / (maxValue - minValue) : 1,
      [minValue, maxValue],
    );
    // Rebuilds the country layers (and their hover cards) when the content changes.
    const layerKey = useMemo(() => JSON.stringify([points, metrics.map((m) => m.id)]), [points, metrics]);

    /** With metrics, a country belongs to a filter only if it carries a value for it. */
    const inFilter = useCallback(
      (dp: DataPoint) => !shownMetric || metricOf(dp, shownMetric) !== undefined,
      [shownMetric],
    );

    /** Shade of a country: a sequential ramp from soft to full accent, or its own colour. */
    const fillFor = useCallback(
      (dp: DataPoint) => {
        if (dp.color) return dp.color;
        const pct = Math.round(32 + 68 * spread(metricOf(dp, shownMetric)));
        return `color-mix(in oklab, ${accent} ${pct}%, ${defaultColor})`;
      },
      [accent, defaultColor, shownMetric, spread],
    );
    const dotSizeFor = useCallback(
      (dp: DataPoint) => Math.round(8 + 6 * spread(metricOf(dp, shownMetric))),
      [shownMetric, spread],
    );

    const centroidDots = useMemo(
      () =>
        points.filter(inFilter).map((dp) => {
          const dpId = String(dp.id).toUpperCase();
          const coords = COUNTRY_CENTROIDS[dpId] || [20, 0];
          return {
            id: dpId,
            lat: coords[0],
            lng: coords[1],
            color: dp.color || accent,
            size: dotSizeFor(dp),
          };
        }),
      [points, accent, dotSizeFor, inFilter],
    );
    const dotMarkers = layerDots?.markers ?? centroidDots;
    const dotCount = layerDots?.count ?? centroidDots.length;
    const wrapperRef = useRef<HTMLDivElement>(null);
    const selected = selectedId
      ? points.find((p) => String(p.id).toUpperCase() === selectedId) ?? null
      : null;

    useEffect(() => {
      let cancelled = false;
      Promise.all([import("leaflet"), import("react-leaflet")]).then(([L, RL]) => {
        if (cancelled) return;
        setLeafletLib(L);
        setRl(RL);
      });
      return () => {
        cancelled = true;
      };
    }, []);

    useEffect(() => {
      const map = mapRef.current;
      if (!map) return;

      // Dragging pans a zoomable map; otherwise the swipe belongs to the sideways scroll.
      if (zoomable) map.dragging?.enable();
      else map.dragging?.disable();

      if (zoomable) {
        map.touchZoom?.enable();
        map.doubleClickZoom?.enable();
        if (scrollWheelZoom) map.scrollWheelZoom?.enable();
        else map.scrollWheelZoom?.disable();
        map.boxZoom?.enable();
        map.keyboard?.enable();
      } else {
        map.touchZoom?.disable();
        map.doubleClickZoom?.disable();
        map.scrollWheelZoom?.disable();
        map.boxZoom?.disable();
        map.keyboard?.disable();
      }

      // Reset view position to default center & initial zoom level whenever variant changes or tab switches
      map.setView(center, viewZoom, { animate: false });
    }, [variant, zoomable, scrollWheelZoom, center, viewZoom, isMounted, geoData]);

    useEffect(() => {
      // Update existing layers dynamically to prevent unmounting React-Leaflet
      if (geoJsonRef.current && leafletLib) {
        const isDots = variant === "dots";
        const map = (geoJsonRef.current as unknown as { _map?: import("leaflet").Map })
          ._map;

        if (map && !markersGroupRef.current) {
          markersGroupRef.current = leafletLib.layerGroup().addTo(map);
        }

        if (markersGroupRef.current) {
          markersGroupRef.current.clearLayers();
        }

        let currentDotCount = 0;
        const newDotMarkers: DotMarker[] = [];

        geoJsonRef.current.eachLayer((baseLayer) => {
          const layer = baseLayer as FeatureLayer;
          const countryId = idOf(layer.feature);
          const dataPoint = points.find((p) => String(p.id).toUpperCase() === countryId);
          const shaded = !!dataPoint && !isDots && inFilter(dataPoint);

          layer.setStyle({ fillColor: shaded && dataPoint ? fillFor(dataPoint) : defaultColor });
          // Leaflet only reads className on creation, so keep the state classes in step by hand.
          const el = layer.getElement?.();
          el?.classList.toggle("map-data", shaded);
          el?.classList.toggle("map-land", !shaded);

          if (isDots && dataPoint && inFilter(dataPoint) && layer.getBounds) {
            currentDotCount++;
            const c = layer.getBounds().getCenter();
            newDotMarkers.push({
              id: String(dataPoint.id),
              lat: c.lat,
              lng: c.lng,
              color: dataPoint.color || accent,
              size: dotSizeFor(dataPoint),
            });
          }
        });

        // Fallback for any data points not matched by layer bounds
        if (isDots) {
          points.filter(inFilter).forEach((dp) => {
            const dpId = String(dp.id).toUpperCase();
            if (!newDotMarkers.some((m) => m.id.toUpperCase() === dpId)) {
              const coords = COUNTRY_CENTROIDS[dpId];
              if (coords) {
                newDotMarkers.push({
                  id: dpId,
                  lat: coords[0],
                  lng: coords[1],
                  color: dp.color || accent,
                  size: dotSizeFor(dp),
                });
                currentDotCount++;
              }
            }
          });
        }

        setLayerDots({
          markers: newDotMarkers,
          count: currentDotCount > 0 ? currentDotCount : points.filter(inFilter).length,
        });
      } else {
        // The country layers are not attached yet, so the dots fall back to the
        // static centroids, which are derived from the props during render.
        setLayerDots(null);
      }

      return () => {
        if (markersGroupRef.current) {
          markersGroupRef.current.clearLayers();
        }
      };
    }, [accent, defaultColor, points, variant, geoData, leafletLib, fillFor, dotSizeFor, inFilter]);

    // Mark the pinned country so the stylesheet can lift it and dim the rest.
    useEffect(() => {
      geoJsonRef.current?.eachLayer((baseLayer) => {
        const layer = baseLayer as FeatureLayer;
        layer.getElement?.()?.classList.toggle("map-selected", !!selectedId && idOf(layer.feature) === selectedId);
      });
    }, [selectedId, geoData, leafletLib, variant]);

    // A click on open sea clears the pin.
    useEffect(() => {
      const map = mapRef.current;
      if (!map) return;
      const clear = () => setSelectedId(null);
      map.on("click", clear);
      return () => {
        map.off("click", clear);
      };
    }, [rl, geoData]);

    useEffect(() => {
      fetch(mapGeoJsonUrl)
        .then((res) => res.json())
        .then((data) => setGeoData(data))
        .catch((err) => console.error("Error loading map GeoJSON:", err));
    }, [mapGeoJsonUrl]);

    useEffect(() => {
      return () => {
        if (mapRef.current) {
          try {
            mapRef.current.remove();
          } catch {
            // Ignore
          }
          mapRef.current = null;
        }
        if (mapWrapperRef.current) {
          mapWrapperRef.current.innerHTML = "";
        }
      };
    }, []);

    useEffect(() => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const win = wrapper.ownerDocument.defaultView ?? window;
      const Observer = (win as Window & typeof globalThis).ResizeObserver ?? ResizeObserver;
      const update = () => setCompact(wrapper.clientWidth < COMPACT_WIDTH);
      update();
      const observer = new Observer(update);
      observer.observe(wrapper);
      return () => observer.disconnect();
    }, [isMounted, geoData]);

    // Start a scrolling map on its middle, where the default view sits.
    useEffect(() => {
      const scroller = scrollerRef.current;
      if (zoomable || !scroller) return;
      scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;
    }, [zoomable, viewZoom, isMounted, geoData]);

    // Leaflet sizes its canvas once at creation — refit whenever the wrapper
    // resizes (responsive preview, layout changes) so the full map stays visible.
    useEffect(() => {
      const wrapper = mapWrapperRef.current;
      if (!wrapper) return;
      const win = wrapper.ownerDocument.defaultView ?? window;
      const Observer = (win as Window & typeof globalThis).ResizeObserver ?? ResizeObserver;
      const observer = new Observer(() => {
        mapRef.current?.invalidateSize();
      });
      observer.observe(wrapper);
      return () => observer.disconnect();
    }, [isMounted, geoData]);

    if (!isMounted || !geoData) {
      return (
        <div ref={ref} className={cn("w-full h-full min-h-[250px] sm:min-h-[400px] bg-muted rounded-[1.75rem] animate-pulse flex items-center justify-center", className)} style={style} {...props}>
          <p className="text-muted-foreground text-sm">Loading Maps...</p>
        </div>
      );
    }

    const showSwitch = showFilter && metrics.length > 1;

    return (
      <div
        ref={(node) => { wrapperRef.current = node; if (typeof ref === 'function') ref(node); else if (ref) ref.current = node; }}
        className={cn(
          "map-wrapper relative h-full min-h-[250px] w-full overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:min-h-[400px]",
          selectedId && "has-selection",
          className,
        )}
        style={{ ...style, "--map-accent": accent } as React.CSSProperties}
        {...props}
      >
        <style dangerouslySetInnerHTML={{__html: `
          .map-wrapper {
            --map-default-fill: color-mix(in oklab, var(--foreground) 7%, var(--card));
            --map-land-hover: color-mix(in oklab, var(--foreground) 13%, var(--card));
            --map-ease: cubic-bezier(0.22, 1, 0.36, 1);
          }
          .map-wrapper .leaflet-container { font: inherit; outline: none; }
          .map-wrapper path.leaflet-interactive:focus { outline: none; }
          .map-wrapper path.leaflet-interactive:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
          .map-stroke {
            stroke: var(--card);
            stroke-width: 0.75;
            stroke-linejoin: round;
            transition: fill 0.5s var(--map-ease), opacity 0.5s var(--map-ease), stroke-width 0.3s var(--map-ease);
          }
          .map-land:hover { fill: var(--map-land-hover); }
          .map-data { cursor: pointer; }
          .map-data:hover, .map-data.map-selected { stroke-width: 1.5; }
          .map-wrapper:has(.map-data:hover) .map-data:not(:hover) { opacity: 0.62; }
          .map-wrapper.has-selection .map-data:not(.map-selected) { opacity: 0.4; }
          .map-wrapper.has-selection .map-data:not(.map-selected):hover { opacity: 0.85; }
          .custom-leaflet-tooltip {
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            opacity: 1 !important;
          }
          .custom-leaflet-tooltip::before { display: none !important; }
          .leaflet-marker-icon {
            background: transparent !important;
            border: none !important;
            overflow: visible !important;
          }
          .map-tip { animation: map-tip-in 0.32s var(--map-ease) backwards; }
          .map-enter { animation: map-enter 0.6s var(--map-ease) backwards; }
          .map-enter-1 { animation-delay: 0.15s; }
          .map-enter-2 { animation-delay: 0.25s; }
          .map-enter-3 { animation-delay: 0.35s; }
          @keyframes map-tip-in {
            from { opacity: 0; transform: translateY(8px); filter: blur(8px); }
          }
          @keyframes map-enter {
            from { opacity: 0; transform: translateY(14px); filter: blur(10px); }
          }
          .map-stage { animation: map-stage-in 0.9s var(--map-ease) backwards; }
          @keyframes map-stage-in {
            from { opacity: 0; filter: blur(10px); }
          }
          .map-wrapper .leaflet-right .leaflet-control { margin-right: 16px; }
          .map-wrapper .leaflet-bottom .leaflet-control { margin-bottom: 16px; }
          .map-wrapper .leaflet-bar {
            border: none;
            border-radius: 9999px;
            overflow: hidden;
            box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 12px 32px -16px rgba(0,0,0,0.18);
          }
          .map-wrapper .leaflet-bar a {
            width: 34px;
            height: 34px;
            line-height: 34px;
            border: none;
            background-color: var(--card);
            color: var(--foreground);
            transition: background-color 0.5s var(--map-ease);
          }
          .map-wrapper .leaflet-bar a:hover { background-color: color-mix(in oklab, var(--foreground) 6%, var(--card)); }
          .map-wrapper .leaflet-bar a.leaflet-disabled { color: var(--muted-foreground); opacity: 0.5; background-color: var(--card); }
          .map-pulse-dot {
            --dot: 8px;
            width: var(--dot);
            height: var(--dot);
            border-radius: 50%;
            position: relative;
            background-color: var(--pulse-color, #2563eb);
            box-shadow: 0 0 0 2px var(--card), 0 2px 6px color-mix(in oklab, var(--pulse-color, #2563eb) 55%, transparent);
            display: block;
            pointer-events: none;
          }
          .map-pulse-dot::after {
            content: "";
            position: absolute;
            top: 50%;
            left: 50%;
            width: 100%;
            height: 100%;
            transform: translate(-50%, -50%);
            border-radius: 50%;
            box-shadow: 0 0 0 0 var(--pulse-color, #2563eb);
            animation: map-pulse 2.4s infinite cubic-bezier(0.4, 0, 0.2, 1);
          }
          @keyframes map-pulse {
            0% { transform: translate(-50%, -50%) scale(0.8); box-shadow: 0 0 0 0 var(--pulse-color, #2563eb); opacity: 0.8; }
            70% { transform: translate(-50%, -50%) scale(1.4); box-shadow: 0 0 0 24px transparent; opacity: 0; }
            100% { transform: translate(-50%, -50%) scale(0.8); box-shadow: 0 0 0 0 transparent; opacity: 0; }
          }
          @media (prefers-reduced-motion: reduce) {
            .map-tip, .map-enter, .map-stage, .map-pulse-dot::after { animation: none; }
            .map-stroke, .map-wrapper .leaflet-bar a { transition: none; }
          }
        `}} />
        <div
          ref={scrollerRef}
          className="absolute inset-0 z-0 [overflow-x:auto] [overflow-y:hidden] [scrollbar-color:transparent_transparent] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:bg-transparent [&::-webkit-scrollbar-track]:bg-transparent"
        >
        <div
          ref={mapWrapperRef}
          className="map-stage relative h-full w-full"
          style={zoomable ? undefined : { minWidth: Math.ceil(256 * 2 ** viewZoom) }}
        >
          {rl && (
            <rl.MapContainer
              key={mapId ?? `${instanceId}-${variant}-${center.join(",")}-${zoom}`}
              ref={mapRef}
            center={center}
            zoom={viewZoom}
            zoomSnap={0.1}
            minZoom={minZoom}
            maxZoom={maxZoom}
            style={{ height: "100%", width: "100%", background: "transparent" }}
            scrollWheelZoom={zoomable ? scrollWheelZoom : false}
            doubleClickZoom={zoomable}
            dragging={zoomable}
            touchZoom={zoomable}
            zoomControl={false}
            attributionControl={false}
          >
            <ResizeHandler zoom={viewZoom} zoomable={zoomable} />
            {zoomable && <rl.ZoomControl position="bottomright" />}
            <rl.GeoJSON
              ref={geoJsonRef}
              key={`geojson-${variant}-${layerKey}`}
              data={geoData}
              style={(feature) => {
                const dataPoint = points.find((p) => String(p.id).toUpperCase() === idOf(feature));
                const shaded = !!dataPoint && variant !== "dots" && inFilter(dataPoint);
                return {
                  fillColor: shaded && dataPoint ? fillFor(dataPoint) : defaultColor,
                  className: cn("map-stroke", shaded ? "map-data" : "map-land"),
                  weight: 0.75,
                  fillOpacity: 1,
                };
              }}
              onEachFeature={(feature, layer) => {
                const countryId = idOf(feature);
                const dataPoint = points.find((p) => String(p.id).toUpperCase() === countryId);
                const flagHtml = countryId ? getFlagHtml(countryId) : "";
                const card =
                  "map-tip font-sans w-max rounded-[1.25rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

                if (dataPoint) {
                  const trend = (t?: string) =>
                    t === "up"
                      ? `<span class="inline-flex size-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg></span>`
                      : t === "down"
                        ? `<span class="inline-flex size-5 items-center justify-center rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l10 10"/><path d="M17 7v10H7"/></svg></span>`
                        : "";
                  const row = (m: DataMapsMetric) => {
                    const value = metricOf(dataPoint, m.id);
                    if (value === undefined) return "";
                    const max = points.reduce((x, p) => Math.max(x, metricOf(p, m.id) ?? 0), 0);
                    const w = Math.max(4, Math.round(ratioOf(value, max) * 100));
                    const color = dataPoint.color || m.color || "var(--map-accent)";
                    return `
                      <div class="flex flex-col gap-1.5">
                        <div class="flex items-center justify-between gap-6">
                          <span class="flex items-center gap-1.5 text-xs text-muted-foreground"><span class="size-1.5 rounded-full" style="background:${color}"></span>${m.label}</span>
                          <span class="flex items-center gap-1.5">
                            <span class="text-sm font-medium tabular-nums text-foreground">${(m.format ?? plain)(value)}</span>
                            ${trend(trendOf(dataPoint, m.id))}
                          </span>
                        </div>
                        <div class="h-1.5 w-full overflow-hidden rounded-full bg-[#F7F7F6] dark:bg-background/50">
                          <div class="h-full rounded-full" style="width:${w}%;background:${color}"></div>
                        </div>
                      </div>`;
                  };

                  layer.bindTooltip(`
                    <div class="${card} flex min-w-[190px] flex-col gap-3 p-3.5">
                      <div class="flex items-center gap-2 whitespace-nowrap">
                        ${flagHtml}
                        <strong class="text-sm font-medium text-foreground">${dataPoint.name}</strong>
                      </div>
                      ${metrics.map(row).join("")}
                    </div>
                  `, {
                    sticky: true,
                    direction: "auto",
                    offset: [14, 0],
                    className: "custom-leaflet-tooltip"
                  });

                  // Click pins the country; clicks must not reach the map or they would clear it at once.
                  (layer as import("leaflet").Path).options.bubblingMouseEvents = false;
                  layer.on("click", () => setSelectedId((cur) => (cur === countryId ? null : countryId)));
                } else if (feature?.properties?.name) {
                  layer.bindTooltip(`
                    <div class="${card} flex items-center gap-2 whitespace-nowrap px-3 py-2 text-sm">
                      ${flagHtml}
                      <span class="font-medium text-foreground">${feature.properties.name}</span>
                    </div>
                  `, {
                    sticky: true,
                    direction: "auto",
                    offset: [14, 0],
                    className: "custom-leaflet-tooltip"
                  });
                }

                // Lift the hovered country so its stroke is not buried by neighbours.
                layer.on({
                  mouseover: (e) => {
                    e.target.bringToFront?.();
                  },
                });
              }}
            />
            {variant === "dots" && leafletLib && dotMarkers.map((dm) => {
              const icon = leafletLib.divIcon({
                className: 'bg-transparent border-none overflow-visible',
                html: `<div class="map-pulse-dot" style="--pulse-color: ${dm.color}; --dot: ${dm.size}px;"></div>`,
                iconSize: [dm.size, dm.size],
                iconAnchor: [dm.size / 2, dm.size / 2]
              });
              return (
                <rl.Marker
                  key={dm.id}
                  position={[dm.lat, dm.lng]}
                  icon={icon}
                  interactive={false}
                />
              );
            })}
          </rl.MapContainer>
          )}
        </div>
        </div>

        {showSwitch && (
          <div className="absolute left-4 top-4 z-[400]">
            <MetricSwitch value={shownMetric} options={metrics} fallbackColor={highlightColor} onChange={setMetricId} />
          </div>
        )}

        <div className="pointer-events-none absolute right-4 top-4 z-[400] flex flex-col items-end gap-2">
          {variant === "dots" && (
            <div className={cn("map-enter map-enter-2 flex items-center gap-1.5 rounded-full bg-card px-3 py-2", SURFACE_SHADOW)}>
              <MapPinIcon className="size-3.5" style={{ color: accent }} animateOnMount />
              <span className="text-xs font-medium tabular-nums text-foreground">
                {dotCount} {dotCount === 1 ? "country" : "countries"}
              </span>
            </div>
          )}
          {selected && (
            <div
              key={selected.id}
              className={cn("map-enter pointer-events-auto flex items-center gap-2 rounded-full bg-card py-1.5 pl-3.5 pr-1.5", SURFACE_SHADOW)}
            >
              <span className="size-2 rounded-full" style={{ background: selected.color || accent }} />
              <span className="text-xs font-medium text-foreground">{selected.name}</span>
              {metricOf(selected, shownMetric) !== undefined && (
                <span className="text-xs tabular-nums text-muted-foreground">
                  {formatValue(metricOf(selected, shownMetric) ?? 0)} {metric?.label.toLowerCase()}
                </span>
              )}
              <button
                type="button"
                aria-label="Clear selection"
                onClick={() => setSelectedId(null)}
                className="grid size-6 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70"
              >
                <XIcon className="size-3.5" />
              </button>
            </div>
          )}
        </div>

        {variant === "fill" && maxValue > 0 && (
          <div className={cn("map-enter map-enter-3 pointer-events-none absolute bottom-4 left-4 z-[400] flex items-center gap-3 rounded-full bg-card py-2 pl-3.5 pr-4", SURFACE_SHADOW)}>
            <span className="text-xs text-muted-foreground">{metric?.label}</span>
            <span className="text-xs tabular-nums text-foreground">{formatValue(minValue)}</span>
            <span
              aria-hidden
              className="h-1.5 w-20 rounded-full"
              style={{
                background: `linear-gradient(90deg, color-mix(in oklab, ${accent} 32%, ${defaultColor}), ${accent})`,
              }}
            />
            <span className="text-xs tabular-nums text-foreground">{formatValue(maxValue)}</span>
          </div>
        )}
      </div>
    );
  }
);

DataMaps.displayName = "DataMaps";
