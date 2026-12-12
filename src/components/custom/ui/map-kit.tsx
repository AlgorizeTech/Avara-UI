"use client";

import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { MinusIcon, PlusIcon } from "@/components/custom/ui/animated-icons";
import type * as MapLibreNS from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

// ==========================================
// TYPES
// ==========================================
export type LngLat = [number, number];

export type MapAccent =
  | "primary"
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | (string & {});

const ACCENTS: Record<string, string> = {
  primary: "#2563eb",
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#18181b",
};

/** MapLibre paints need a literal colour, so named accents resolve to hex. */
export const resolveAccent = (color: MapAccent = "primary") =>
  ACCENTS[color] ?? color;

/** The same accent for DOM markers: `primary` follows the theme's `--primary` token. */
export const accentCss = (color: MapAccent = "primary") =>
  color === "primary" ? "var(--primary)" : resolveAccent(color);

/** Text colour that stays legible on an accent: `--primary` flips to white in dark themes. */
export const onAccentCss = (color: string) =>
  color === "var(--primary)" ? "var(--primary-foreground)" : "#fff";

/** "#rrggbb" + alpha, for MapLibre paints (it cannot parse color-mix). Other formats pass through. */
export function withAlpha(color: string, alpha: number) {
  const m = /^#([0-9a-f]{6})$/i.exec(color);
  if (!m) return color;
  const n = parseInt(m[1], 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

// ==========================================
// SURFACE CLASSES (design.md: Tray surface, well, soft shadows)
// ==========================================
export const TRAY_SURFACE =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const FLOAT_SURFACE =
  "rounded-[1.25rem] bg-card/95 backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Desktop height comes from a CSS variable so the prop never needs inline media queries. */
export const mapHeightStyle = (height: number | string): CSSProperties =>
  ({
    "--map-h": typeof height === "number" ? `${height}px` : height,
  }) as CSSProperties;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ==========================================
// BLUR IN (the house entrance: blur + 8-14px rise, filter cleared at rest)
// ==========================================
export function BlurIn({
  children,
  delay = 0,
  x = 0,
  y = 12,
  className,
  style,
  as = "div",
}: {
  children: ReactNode;
  /** Milliseconds before the entrance starts. */
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "span" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof el.animate !== "function") return;
    const anim = el.animate(
      [
        { opacity: 0, transform: `translate(${x}px, ${y}px)`, filter: "blur(10px)" },
        { opacity: 1, transform: "translate(0, 0)", filter: "blur(0px)" },
      ],
      { duration: 480, delay, easing: SOFT, fill: "backwards" },
    );
    return () => anim.cancel();
  }, [delay, x, y]);
  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} style={style}>
      {children}
    </Tag>
  );
}

// ==========================================
// THEME + MOUNT
// ==========================================
const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};
const getIsDark = () => document.documentElement.classList.contains("dark");
const noop = () => () => {};
const useIsMounted = () => useSyncExternalStore(noop, () => true, () => false);

const STYLE_URLS = {
  light: "https://tiles.openfreemap.org/styles/positron",
  dark: "https://tiles.openfreemap.org/styles/dark",
} as const;

// Some static hosts serve .mjs as application/octet-stream, which browsers
// refuse to run as a module worker. Re-wrap the worker as a Blob with a JS MIME
// type. Cached and never revoked: the worker URL is global to MapLibre.
let workerUrlPromise: Promise<string | null> | undefined;
function getWorkerUrl(): Promise<string | null> {
  workerUrlPromise ??= fetch(
    new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url),
  )
    .then((res) => (res.ok ? res.text() : Promise.reject(new Error(res.statusText))))
    .then((src) => URL.createObjectURL(new Blob([src], { type: "text/javascript" })))
    .catch(() => null);
  return workerUrlPromise;
}

const MAP_CSS = `
.avara-map .maplibregl-map{font-family:inherit}
.avara-map .maplibregl-ctrl-attrib{background:rgba(255,255,255,.8)!important;backdrop-filter:blur(8px);border-radius:9999px!important;margin:0 10px 10px 0!important;font-size:10px!important;color:#52525b!important}
.avara-map[data-theme=dark] .maplibregl-ctrl-attrib{background:rgba(24,24,27,.8)!important;color:#a1a1aa!important}
.avara-map .maplibregl-ctrl-attrib a{color:inherit!important}
.avara-map .maplibregl-marker{will-change:auto}
@keyframes avara-map-ping{0%{box-shadow:0 0 0 0 color-mix(in oklab,var(--avara-ping,#2563eb) 28%,transparent)}100%{box-shadow:0 0 0 18px color-mix(in oklab,var(--avara-ping,#2563eb) 0%,transparent)}}
.avara-map-ping{animation:avara-map-ping 2.2s cubic-bezier(.22,1,.36,1) infinite}
@media (prefers-reduced-motion:reduce){.avara-map-ping{animation:none}}
`;

// ==========================================
// MAP CONTEXT + CANVAS
// ==========================================
interface MapCtx {
  map: MapLibreNS.Map;
  lib: typeof MapLibreNS;
  isDark: boolean;
  accent: string;
}
const Ctx = createContext<MapCtx | null>(null);

export function useMapCtx() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Map parts must be rendered inside <MapCanvas>.");
  return ctx;
}

export interface MapCanvasProps {
  center: LngLat;
  zoom: number;
  accent?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
  className?: string;
  /** Map parts and floating overlays. They mount once the map has loaded and arrive with a blur. */
  children?: ReactNode;
}

/**
 * Loads MapLibre in the browser only, keeps just near-viewport maps alive (pages
 * with many maps never exhaust WebGL contexts), reveals the basemap with a blur,
 * and mounts its children after the style has loaded.
 */
export function MapCanvas({
  center,
  zoom,
  accent = "#2563eb",
  lightStyleUrl,
  darkStyleUrl,
  className,
  children,
}: MapCanvasProps) {
  const mounted = useIsMounted();
  const isDark = useSyncExternalStore(subscribeTheme, getIsDark, () => false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<{ center: LngLat; zoom: number }>({ center, zoom });
  const [inView, setInView] = useState(false);
  const [ctx, setCtx] = useState<MapCtx | null>(null);

  const styleUrl = isDark
    ? darkStyleUrl || STYLE_URLS.dark
    : lightStyleUrl || STYLE_URLS.light;

  useEffect(() => {
    if (!mounted) return;
    void import("maplibre-gl");
    void getWorkerUrl();
  }, [mounted]);

  useEffect(() => {
    if (!mounted || !wrapRef.current || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries[0] && setInView(entries[0].isIntersecting),
      { rootMargin: "800px 0px" },
    );
    observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, [mounted]);

  useEffect(() => {
    const host = canvasRef.current;
    if (!mounted || !inView || !host) return;
    let cancelled = false;
    let map: MapLibreNS.Map | null = null;
    let resizer: ResizeObserver | null = null;

    Promise.all([import("maplibre-gl"), getWorkerUrl()]).then(([mod, workerUrl]) => {
      if (cancelled) return;
      const lib = (mod as unknown as { default?: typeof MapLibreNS }).default ?? mod;
      if (workerUrl && typeof lib.setWorkerUrl === "function") lib.setWorkerUrl(workerUrl);

      const instance = new lib.Map({
        container: host,
        style: styleUrl,
        center: viewRef.current.center,
        zoom: viewRef.current.zoom,
        attributionControl: { compact: true },
        dragRotate: false,
        pitchWithRotate: false,
      });
      map = instance;
      instance.touchZoomRotate.disableRotation();
      resizer = new ResizeObserver(() => instance.resize());
      resizer.observe(host);
      instance.on("moveend", () => {
        const c = instance.getCenter();
        viewRef.current = { center: [c.lng, c.lat], zoom: instance.getZoom() };
      });
      instance.once("load", () => {
        if (cancelled) return;
        host.style.opacity = "";
        if (!prefersReducedMotion()) {
          host.animate(
            [
              { opacity: 0, filter: "blur(12px)" },
              { opacity: 1, filter: "blur(0px)" },
            ],
            { duration: 700, easing: SOFT },
          );
        }
        setCtx({ map: instance, lib, isDark, accent });
      });
    });

    host.style.opacity = "0";
    return () => {
      cancelled = true;
      setCtx(null);
      resizer?.disconnect();
      map?.remove();
    };
    // accent and isDark are read when the map loads; changing them rebuilds the map.
  }, [mounted, inView, styleUrl, isDark, accent]);

  return (
    <div
      ref={wrapRef}
      data-theme={isDark ? "dark" : "light"}
      className={cn("avara-map relative isolate overflow-hidden bg-muted", className)}
    >
      <style>{MAP_CSS}</style>
      <div ref={canvasRef} style={{ position: "absolute", inset: 0 }} />
      {ctx && <Ctx.Provider value={ctx}>{children}</Ctx.Provider>}
    </div>
  );
}

// ==========================================
// MAP PARTS
// ==========================================
type LayerSpec = { id: string } & Record<string, unknown>;

/** Adds one GeoJSON source with its layers, keeps data in sync, removes both on unmount. */
export function useGeoLayer(
  id: string,
  data: GeoJSON.GeoJSON,
  layers: LayerSpec[],
  options: Record<string, unknown> = {},
) {
  const { map } = useMapCtx();
  const layerKey = JSON.stringify(layers);
  const optionKey = JSON.stringify(options);
  const dataRef = useRef(data);
  dataRef.current = data;

  useEffect(() => {
    map.addSource(id, { type: "geojson", data: dataRef.current, ...options } as never);
    (JSON.parse(layerKey) as LayerSpec[]).forEach((layer) =>
      map.addLayer({ ...layer, source: id } as unknown as MapLibreNS.LayerSpecification),
    );
    return () => {
      if (!map.getStyle()) return;
      (JSON.parse(layerKey) as LayerSpec[]).forEach((layer) => {
        if (map.getLayer(layer.id)) map.removeLayer(layer.id);
      });
      if (map.getSource(id)) map.removeSource(id);
    };
    // options is serialised through optionKey.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, id, layerKey, optionKey]);

  useEffect(() => {
    (map.getSource(id) as MapLibreNS.GeoJSONSource | undefined)?.setData(data);
  }, [map, id, data]);
}

export function MapLine({
  id,
  coordinates,
  color,
  width = 4,
  dashed = false,
  opacity = 0.95,
}: {
  id: string;
  coordinates: LngLat[];
  color: string;
  width?: number;
  dashed?: boolean;
  opacity?: number;
}) {
  useGeoLayer(
    id,
    {
      type: "Feature",
      properties: {},
      geometry: { type: "LineString", coordinates },
    },
    [
      {
        id: `${id}-line`,
        type: "line",
        layout: { "line-join": "round", "line-cap": "round" },
        paint: {
          "line-color": color,
          "line-width": width,
          "line-opacity": opacity,
          ...(dashed ? { "line-dasharray": [1.2, 1.8] } : {}),
        },
      },
    ],
  );
  return null;
}

/** A React-rendered marker. The child arrives with a blur, so the map never pops. */
export function MapMarker({
  lngLat,
  children,
  anchor = "center",
  delay = 0,
  zIndex,
}: {
  lngLat: LngLat;
  children: ReactNode;
  anchor?: "center" | "bottom" | "left" | "top";
  /** Milliseconds before the marker blurs in. */
  delay?: number;
  zIndex?: number;
}) {
  const { map, lib } = useMapCtx();
  const [el] = useState(() => document.createElement("div"));
  const markerRef = useRef<MapLibreNS.Marker | null>(null);

  useEffect(() => {
    const marker = new lib.Marker({ element: el, anchor }).setLngLat(lngLat).addTo(map);
    markerRef.current = marker;
    return () => {
      marker.remove();
      markerRef.current = null;
    };
    // lngLat is synced by the next effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, lib, el, anchor]);

  useEffect(() => {
    markerRef.current?.setLngLat(lngLat);
  }, [lngLat]);

  useEffect(() => {
    el.style.zIndex = zIndex === undefined ? "" : String(zIndex);
  }, [el, zIndex]);

  return createPortal(<BlurIn delay={delay} y={8}>{children}</BlurIn>, el);
}

/** Camera helpers that honour reduced motion. */
export function useMapCamera() {
  const { map } = useMapCtx();
  const duration = prefersReducedMotion() ? 0 : 1300;
  return {
    flyTo: (lngLat: LngLat, zoom?: number) =>
      map.flyTo({ center: lngLat, zoom: zoom ?? map.getZoom(), duration, essential: true }),
    fitTo: (points: LngLat[], padding = 80) => {
      if (!points.length) return;
      const lons = points.map((p) => p[0]);
      const lats = points.map((p) => p[1]);
      map.fitBounds(
        [
          [Math.min(...lons), Math.min(...lats)],
          [Math.max(...lons), Math.max(...lats)],
        ],
        { padding, duration, maxZoom: 15 },
      );
    },
    map,
  };
}

/**
 * Frames the points once, on mount, leaving room for a floating card: along the
 * bottom on narrow maps, down the left on wide ones.
 */
export function MapFit({
  points,
  cardHeight = 230,
  cardWidth = 340,
}: {
  points: LngLat[];
  cardHeight?: number;
  cardWidth?: number;
}) {
  const { map } = useMapCtx();
  useEffect(() => {
    const wide = map.getContainer().clientWidth >= 640;
    const lons = points.map((p) => p[0]);
    const lats = points.map((p) => p[1]);
    map.fitBounds(
      [
        [Math.min(...lons), Math.min(...lats)],
        [Math.max(...lons), Math.max(...lats)],
      ],
      {
        padding: wide
          ? { top: 70, right: 80, bottom: 60, left: cardWidth + 40 }
          : { top: 70, right: 50, bottom: cardHeight + 30, left: 50 },
        duration: 0,
        maxZoom: 15,
      },
    );
    // Frame once; later camera moves belong to the user.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);
  return null;
}

/** Re-renders when the camera settles, for overlays that depend on screen position. */
export function useMapMoved() {
  const { map } = useMapCtx();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((n) => n + 1);
    map.on("moveend", bump);
    return () => void map.off("moveend", bump);
  }, [map]);
  return tick;
}

// ==========================================
// OVERLAYS
// ==========================================
/** Zoom pill. Extra controls (locate me) go in as children. */
export function MapControls({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  const { map } = useMapCtx();
  const btn = controlButtonClass;
  return (
    <BlurIn delay={500} y={8} className={cn("absolute top-3 right-3 z-10", className)}>
      <div
        className={cn(
          "flex flex-col items-center gap-0.5 rounded-full bg-card/95 p-1 backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
        )}
      >
        {children}
        <button type="button" aria-label="Zoom in" className={btn} onClick={() => map.zoomIn({ duration: 500 })}>
          <PlusIcon className="size-4" />
        </button>
        <button type="button" aria-label="Zoom out" className={btn} onClick={() => map.zoomOut({ duration: 500 })}>
          <MinusIcon className="size-4" />
        </button>
      </div>
    </BlurIn>
  );
}

export const controlButtonClass =
  "grid size-9 place-items-center rounded-full text-muted-foreground outline-offset-2 transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.98]";

/** A soft dot with an optional ping halo. */
export function Dot({
  color,
  size = 12,
  ping = false,
  className,
}: {
  color: string;
  size?: number;
  ping?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "block shrink-0 rounded-full ring-2 ring-card",
        ping && "avara-map-ping",
        className,
      )}
      style={
        {
          width: size,
          height: size,
          background: color,
          "--avara-ping": color,
        } as CSSProperties
      }
    />
  );
}

/**
 * The marker every map shares: a pin made of a round card, a tinted icon disc, an
 * optional label and a tail that points at the place. Put it in a `MapMarker` with
 * `anchor="bottom"` so the tail tip sits on the coordinate. Active turns the pin
 * solid in its colour. The icon plays on hover and focus.
 */
export function MapBadge({
  icon,
  color,
  label,
  active = false,
  ping = false,
  onClick,
  ariaLabel,
  className,
}: {
  /** An animated icon, sized `size-4`. */
  icon: ReactNode;
  /** Any CSS colour, including a theme variable such as `var(--primary)`. */
  color: string;
  label?: ReactNode;
  active?: boolean;
  /** Soft halo on the icon disc, for live or critical items. */
  ping?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}) {
  const style = { "--c": color, "--fg": onAccentCss(color), "--avara-ping": color } as CSSProperties;
  const ease = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
  const body = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute bottom-0 left-1/2 z-0 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px] shadow-[0_6px_10px_-4px_rgba(0,0,0,0.3)] transition-colors",
          ease,
          active ? "bg-[var(--c)]" : "bg-card",
        )}
      />
      <span
        className={cn(
          "relative z-10 mb-1.5 flex items-center gap-1.5 rounded-full p-1 text-[11px] font-semibold tabular-nums whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.08),0_6px_14px_-6px_rgba(0,0,0,0.3)] transition-colors",
          ease,
          active ? "bg-[var(--c)] text-[var(--fg)]" : "bg-card text-foreground",
          "sm:text-xs",
        )}
      >
        <span
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-full transition-colors",
            ease,
            active
              ? "bg-[color-mix(in_oklab,var(--fg)_20%,transparent)] text-[var(--fg)]"
              : "bg-[color-mix(in_oklab,var(--c)_16%,transparent)] text-[var(--c)]",
            ping && "avara-map-ping",
          )}
        >
          {icon}
        </span>
        {label}
      </span>
    </>
  );
  const classes = cn(
    "relative block origin-bottom outline-offset-2 transition-transform focus-visible:outline-2 focus-visible:outline-ring",
    ease,
    active ? "scale-110" : onClick && "hover:scale-105",
    className,
  );
  if (!onClick) {
    return (
      <span className={classes} style={style} role="img" aria-label={ariaLabel}>
        {body}
      </span>
    );
  }
  return (
    <button type="button" aria-label={ariaLabel} aria-pressed={active} onClick={onClick} className={classes} style={style}>
      {body}
    </button>
  );
}

// ==========================================
// SLIDING PILL TABS (design.md: house switch, one pill + hover pill)
// ==========================================
export interface PillOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  floating = false,
}: {
  options: PillOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
  /** Sits on the map: the well gets a card-coloured frame so the pill still reads. */
  floating?: boolean;
}) {
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);
  const keys = options.map((o) => o.value).join("|");

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (el) setBox({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // keys covers the option list.
  }, [value, keys]);

  useEffect(() => hide(), [keys, hide]);

  const move = (dir: number) => {
    const i = options.findIndex((o) => o.value === value);
    const next = options[(i + dir + options.length) % options.length];
    onChange(next.value);
    refs.current[next.value]?.focus();
  };

  const tabs = (
    <div
      {...containerProps}
      role="radiogroup"
      aria-label={label}
      className={cn(
        "relative flex max-w-full gap-0.5 rounded-full p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ left: box?.left ?? 0, width: box?.width ?? 0, opacity: box ? 1 : 0 }}
      />
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[o.value] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            data-pill
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                move(1);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                move(-1);
              }
            }}
            className={cn(
              "relative z-10 shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium outline-offset-2 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-ring sm:text-sm",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className="ml-1.5 tabular-nums text-muted-foreground">{o.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
  if (!floating) return tabs;
  return (
    <div className="max-w-full rounded-full bg-card/95 p-1 backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
      {tabs}
    </div>
  );
}
