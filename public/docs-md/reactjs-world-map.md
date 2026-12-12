---
title: "Shadcn World Map"
description: "Shadcn World Map component. A React-Leaflet choropleth map for geographic data and user distributions, with no external map tiles."
url: https://avaraui.com/docs/nextjs/world-map
---

# Shadcn World Map

A React-Leaflet choropleth world map for geographic data, painted from GeoJSON with no raster tiles.

Countries are shaded on a soft ramp by value, with a legend, an Active / New metric switch, hover cards with trend chips and click-to-pin. It has solid-fill and density-dot variants and follows your site's light or dark mode.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/world-map.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/world-map
```

## Filled regions

- Pass `dataPoints` as `{ id, name, values, trends }[]` — `id` is the ISO-3 country code, and `values` is keyed by filter id. A country only lights up for the filters it has a value for.
- `metrics` lists the filters, each with its own `color` and `format` and its own set of countries. Two or more add a filter switch; one is a plain map. Set `showFilter={false}` to hide the switch.
- `variant="fill"` is the default: it shades each matched country on a ramp of the accent colour, darker for higher values, and leaves the rest a soft grey. Click a country to pin it.

```tsx
import {
  DataMaps,
  type DataMapsMetric,
  type DataPoint,
} from "@/components/custom/blocks/DataMapsBlock";

const metrics: DataMapsMetric[] = [
  { id: "customers", label: "Customers", color: "#6366f1", format: (n) => `${n}K customers` },
  { id: "offices", label: "Offices", color: "#10b981", format: (n) => `${n} people` },
  { id: "partners", label: "Partners", color: "#f59e0b", format: (n) => `${n} partners` },
];

// Each country only carries the filters it belongs to.
const mapData: DataPoint[] = [
  { id: "USA", name: "United States", values: { customers: 38, offices: 420 }, trends: { customers: "up", offices: "up" } },
  { id: "GBR", name: "United Kingdom", values: { customers: 12, offices: 130 }, trends: { customers: "down", offices: "up" } },
  { id: "DEU", name: "Germany", values: { customers: 15, offices: 85 }, trends: { customers: "up", offices: "up" } },
  { id: "FRA", name: "France", values: { customers: 9, partners: 14 }, trends: { customers: "up", partners: "up" } },
  { id: "CAN", name: "Canada", values: { customers: 7, offices: 25 }, trends: { customers: "up", offices: "up" } },
  { id: "BRA", name: "Brazil", values: { customers: 11, offices: 55 }, trends: { customers: "up", offices: "down" } },
  { id: "IND", name: "India", values: { customers: 22, offices: 260 }, trends: { customers: "up", offices: "up" } },
  { id: "JPN", name: "Japan", values: { customers: 10, offices: 40 }, trends: { customers: "down", offices: "down" } },
  { id: "AUS", name: "Australia", values: { customers: 6, offices: 30 }, trends: { customers: "up", offices: "up" } },
  { id: "MEX", name: "Mexico", values: { customers: 5, partners: 11 }, trends: { customers: "up", partners: "up" } },
  { id: "ESP", name: "Spain", values: { customers: 6, partners: 9 }, trends: { customers: "down", partners: "up" } },
  { id: "ITA", name: "Italy", values: { customers: 5, partners: 8 }, trends: { customers: "up", partners: "down" } },
  { id: "ZAF", name: "South Africa", values: { customers: 3, partners: 6 }, trends: { customers: "up", partners: "up" } },
  { id: "NGA", name: "Nigeria", values: { partners: 4 }, trends: { partners: "up" } },
  { id: "KOR", name: "South Korea", values: { partners: 12 }, trends: { partners: "up" } },
  { id: "TUR", name: "Turkey", values: { partners: 5 }, trends: { partners: "down" } },
];

export default function AnalyticsDashboard() {
  return (
    <div className="h-[500px] w-full">
      <DataMaps
        variant="fill"
        zoomable={false}
        scrollWheelZoom={false}
        dataPoints={mapData}
        metrics={metrics}
        zoom={2}
        center={[30, 0]}
        mapId="map-fill"
      />
    </div>
  );
}
```

## Density dots

- Set `variant="dots"` to swap the fills for pulsing centroid markers — the same data read as points rather than areas, which is easier when regions are small or crowded.

```tsx
import {
  DataMaps,
  type DataMapsMetric,
  type DataPoint,
} from "@/components/custom/blocks/DataMapsBlock";

const metrics: DataMapsMetric[] = [
  { id: "customers", label: "Customers", color: "#6366f1", format: (n) => `${n}K customers` },
  { id: "offices", label: "Offices", color: "#10b981", format: (n) => `${n} people` },
  { id: "partners", label: "Partners", color: "#f59e0b", format: (n) => `${n} partners` },
];

// Each country only carries the filters it belongs to.
const mapData: DataPoint[] = [
  { id: "USA", name: "United States", values: { customers: 38, offices: 420 }, trends: { customers: "up", offices: "up" } },
  { id: "GBR", name: "United Kingdom", values: { customers: 12, offices: 130 }, trends: { customers: "down", offices: "up" } },
  { id: "DEU", name: "Germany", values: { customers: 15, offices: 85 }, trends: { customers: "up", offices: "up" } },
  { id: "FRA", name: "France", values: { customers: 9, partners: 14 }, trends: { customers: "up", partners: "up" } },
  { id: "CAN", name: "Canada", values: { customers: 7, offices: 25 }, trends: { customers: "up", offices: "up" } },
  { id: "BRA", name: "Brazil", values: { customers: 11, offices: 55 }, trends: { customers: "up", offices: "down" } },
  { id: "IND", name: "India", values: { customers: 22, offices: 260 }, trends: { customers: "up", offices: "up" } },
  { id: "JPN", name: "Japan", values: { customers: 10, offices: 40 }, trends: { customers: "down", offices: "down" } },
  { id: "AUS", name: "Australia", values: { customers: 6, offices: 30 }, trends: { customers: "up", offices: "up" } },
  { id: "MEX", name: "Mexico", values: { customers: 5, partners: 11 }, trends: { customers: "up", partners: "up" } },
  { id: "ESP", name: "Spain", values: { customers: 6, partners: 9 }, trends: { customers: "down", partners: "up" } },
  { id: "ITA", name: "Italy", values: { customers: 5, partners: 8 }, trends: { customers: "up", partners: "down" } },
  { id: "ZAF", name: "South Africa", values: { customers: 3, partners: 6 }, trends: { customers: "up", partners: "up" } },
  { id: "NGA", name: "Nigeria", values: { partners: 4 }, trends: { partners: "up" } },
  { id: "KOR", name: "South Korea", values: { partners: 12 }, trends: { partners: "up" } },
  { id: "TUR", name: "Turkey", values: { partners: 5 }, trends: { partners: "down" } },
];

export default function DensityMap() {
  // `dots` places a pulsing marker at each country's centroid instead of
  // filling the polygon — better when the regions are small or crowded.
  return (
    <div className="h-[500px] w-full">
      <DataMaps
        variant="dots"
        zoomable={false}
        scrollWheelZoom={false}
        dataPoints={mapData}
        metrics={metrics}
        zoom={2}
        center={[30, 0]}
        mapId="map-dots"
      />
    </div>
  );
}
```

## Zoomable

- Set `zoomable` to add the zoom controls and drag-to-pan. Off by default.
- `scrollWheelZoom` additionally binds the wheel — leave it off inside a scrolling page so the map never steals the scroll.
- `minZoom` and `maxZoom` bound how far the reader can go; `zoom` is the starting level.

```tsx
import {
  DataMaps,
  type DataMapsMetric,
  type DataPoint,
} from "@/components/custom/blocks/DataMapsBlock";

const metrics: DataMapsMetric[] = [
  { id: "customers", label: "Customers", color: "#6366f1", format: (n) => `${n}K customers` },
  { id: "offices", label: "Offices", color: "#10b981", format: (n) => `${n} people` },
  { id: "partners", label: "Partners", color: "#f59e0b", format: (n) => `${n} partners` },
];

// Each country only carries the filters it belongs to.
const mapData: DataPoint[] = [
  { id: "USA", name: "United States", values: { customers: 38, offices: 420 }, trends: { customers: "up", offices: "up" } },
  { id: "GBR", name: "United Kingdom", values: { customers: 12, offices: 130 }, trends: { customers: "down", offices: "up" } },
  { id: "DEU", name: "Germany", values: { customers: 15, offices: 85 }, trends: { customers: "up", offices: "up" } },
  { id: "FRA", name: "France", values: { customers: 9, partners: 14 }, trends: { customers: "up", partners: "up" } },
  { id: "CAN", name: "Canada", values: { customers: 7, offices: 25 }, trends: { customers: "up", offices: "up" } },
  { id: "BRA", name: "Brazil", values: { customers: 11, offices: 55 }, trends: { customers: "up", offices: "down" } },
  { id: "IND", name: "India", values: { customers: 22, offices: 260 }, trends: { customers: "up", offices: "up" } },
  { id: "JPN", name: "Japan", values: { customers: 10, offices: 40 }, trends: { customers: "down", offices: "down" } },
  { id: "AUS", name: "Australia", values: { customers: 6, offices: 30 }, trends: { customers: "up", offices: "up" } },
  { id: "MEX", name: "Mexico", values: { customers: 5, partners: 11 }, trends: { customers: "up", partners: "up" } },
  { id: "ESP", name: "Spain", values: { customers: 6, partners: 9 }, trends: { customers: "down", partners: "up" } },
  { id: "ITA", name: "Italy", values: { customers: 5, partners: 8 }, trends: { customers: "up", partners: "down" } },
  { id: "ZAF", name: "South Africa", values: { customers: 3, partners: 6 }, trends: { customers: "up", partners: "up" } },
  { id: "NGA", name: "Nigeria", values: { partners: 4 }, trends: { partners: "up" } },
  { id: "KOR", name: "South Korea", values: { partners: 12 }, trends: { partners: "up" } },
  { id: "TUR", name: "Turkey", values: { partners: 5 }, trends: { partners: "down" } },
];

export default function ZoomableMap() {
  // Pan and zoom are opt-in. `zoomable` adds the controls and drag handling;
  // `scrollWheelZoom` also binds the wheel, which you may want off inside a
  // scrolling page.
  return (
    <div className="h-[500px] w-full">
      <DataMaps
        variant="fill"
        zoomable
        scrollWheelZoom
        dataPoints={mapData}
        metrics={metrics}
        zoom={2}
        center={[30, 0]}
        mapId="map-zoomable"
      />
    </div>
  );
}
```

## About Shadcn World Map

**What it is.** **Shadcn World Map** (`DataMaps`, exported from `DataMapsBlock.tsx`) is a React-Leaflet choropleth and density-dot world map that renders country polygons from GeoJSON without raster map tiles.

**How it is built.** `DataMaps` loads Leaflet with a dynamic `import()` after client mount and fetches the country GeoJSON at runtime, but the file also imports `useMap` from `react-leaflet` at the top, which touches `window` when it loads. In Next.js render it from a client-only boundary; a Vite SPA needs nothing extra. It matches ISO-3 country codes from `dataPoints`, and supports `"fill"` polygon shading, `"dots"` pulsing centroid markers, and optional `zoomable` controls. Unless `zoomable`, the map keeps the full width of the world at its zoom and scrolls sideways inside its frame, under a transparent scrollbar, on every screen size (on a screen under 640 px it also starts zoomed out).

**When to use it.** Use it for global user distribution dashboards, regional revenue maps, latency/traffic heatmaps, and market expansion overviews.

## For AI agents

**When to use**

- Global user distribution dashboards, regional revenue maps
- Latency/traffic heatmaps, market expansion overviews

**When not to use**

- Data that is not geographic: use [Chart](https://avaraui.com/docs/reactjs/chart)
- Live vehicle positions on a map: use [Fleet Tracker](https://avaraui.com/docs/reactjs/fleet-tracker)

**Agent notes**

- Import `DataMaps` (the file is `DataMapsBlock.tsx`) and the `DataPoint` type. It accepts `dataPoints` (`{ id, name, active, activeTrend, new, newTrend, color }[]` with ISO-3 country `id`), `variant` (`"fill" | "dots"`), `zoomable`, `scrollWheelZoom`, `minZoom`, `maxZoom`, `center`, `zoom`, `highlightColor`, `defaultColor`, `mapGeoJsonUrl` and `mapId`. There is no `color` prop.
- The map fills its parent (`h-full`, minimum 250 px, 400 px from `sm`), so give the parent an explicit height.
- Leave `scrollWheelZoom` off inside scrollable pages so the map does not intercept page scroll.
- Not SSR-safe on its own in Next.js: wrap it in `next/dynamic` with `ssr: false` or another client-only boundary, because `react-leaflet` is imported at the top of the file.
- Install `leaflet`, `react-leaflet` and `geojson`. At runtime it fetches the GeoJSON from `mapGeoJsonUrl` and flag images from flagcdn.com.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/world-map

**When to use it.** A React-Leaflet world map for geographic data, with hover tooltips, flag badges and trend indicators, drawn without external map tiles and following your light or dark theme. Two looks: filled country regions or pulsing density dots.

**Gotchas:**

- Both are looks of the one `world-map` item: install it once and set `variant` from the index.
- Zoom controls and drag-to-pan are the `zoomable` prop (off by default); leave wheel zoom off inside a scrolling page so the map does not steal the scroll.
- Each data entry's `id` is the ISO-3 country code the map matches on.

### The 2 variants

1. **Filled regions** (`fill`): Each matched country is filled in the accent colour and the rest is dimmed. The default.
   - Live: https://avaraui.com/view/world-map/fill
   - Best for: showing which countries have users, sales or coverage
   - Avoid if: the regions of interest are small or crowded
   - Traits: country fills, default look
   - Install: `npx shadcn@latest add @avara-ui/world-map`
   - Set these props: `{"variant":"fill"}`
   - Docs: https://avaraui.com/docs/nextjs/world-map#filled-regions
2. **Density dots** (`dots`): Pulsing markers at each country's centre: the same data read as points rather than areas.
   - Live: https://avaraui.com/view/world-map/dots
   - Best for: small or crowded regions, where area fills would be hard to see
   - Avoid if: you want whole countries highlighted
   - Traits: pulsing centroid markers
   - Install: `npx shadcn@latest add @avara-ui/world-map`
   - Set these props: `{"variant":"dots"}`
   - Docs: https://avaraui.com/docs/nextjs/world-map#density-dots

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `DataMaps` | `dataPoints` | `DataPoint[]` | Required | An array of data point objects to display on the map. See the DataPoint reference below. |
| `DataMaps` | `variant` | `"fill" \| "dots"` | `"fill"` | The visual style of the map. `fill` colors the entire country polygon, while `dots` places a pulsing dot at the center of the country. |
| `DataMaps` | `defaultMetric` | `"active" \| "new"` | `"active"` | Which metric shades the countries first. When the data has both `active` and `new`, a switch on the map changes it. |
| `DataMaps` | `center` | `[number, number]` | `[20, 0]` | The initial latitude and longitude coordinates to center the map on. |
| `DataMaps` | `zoom` | `number` | `2` | The initial zoom level of the map. When `zoomable` is false, a container narrower than 640px lowers it to `1`, and narrower than 450px to `0`. |
| `DataMaps` | `highlightColor` | `string` | `var(--primary)` | The default fill color for highlighted countries. |
| `DataMaps` | `defaultColor` | `string` | `var(--map-default-fill)` | The fill color for non-highlighted countries. The default is a theme-aware mix of `--foreground` and `--card`. |
| `DataMaps` | `zoomable` | `boolean` | `false` | Adds the zoom control (bottom right), double-click, touch, box and keyboard zoom. |
| `DataMaps` | `scrollWheelZoom` | `boolean` | `false` | Also binds the mouse wheel. Only has an effect when `zoomable` is true. |
| `DataMaps` | `minZoom / maxZoom` | `number` | `1 / 8` | Lowest and highest zoom level the reader can reach. |
| `DataMaps` | `mapGeoJsonUrl` | `string` | `raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json` | URL of the world GeoJSON fetched at runtime. Each feature needs its ISO-3 code as `id` (or `properties.id` / `properties.ISO_A3`). |
| `DataMaps` | `mapId` | `string` | `undefined` | Stable React key for the underlying Leaflet map. Give each map on a page its own value; changing it remounts the map. |

### DataPoint Object

| Object | Property | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `DataPoint` | `id` | `string` | Required | A 3-letter ISO 3166-1 alpha-3 country code (e.g. 'USA', 'IND', 'GBR'). Used to map data to the correct polygon. |
| `DataPoint` | `name` | `string` | Required | The title displayed in the header of the hover card. |
| `DataPoint` | `flag` | `string` | `undefined` | Accepted by the type, but the hover card does not render it. It shows a flag image from flagcdn.com chosen by `id` instead. |
| `DataPoint` | `active` | `number` | `undefined` | An optional metric to display on the first line. |
| `DataPoint` | `activeTrend` | `"up" \| "down"` | `undefined` | Renders a green up-arrow or red down-arrow next to the `active` value. |
| `DataPoint` | `new` | `number` | `undefined` | An optional metric to display on the second line. |
| `DataPoint` | `newTrend` | `"up" \| "down"` | `undefined` | Renders a green up-arrow or red down-arrow next to the `new` value. |
| `DataPoint` | `color` | `string` | `undefined` | An optional custom fill color for this specific country, overriding the global highlight. |

## Works with other components

- Pair `DataMaps` with [Chart](https://avaraui.com/docs/reactjs/chart) for country-level breakdowns.
- Use [Fleet Tracker Map](https://avaraui.com/docs/reactjs/fleet-tracker) for live vehicle and street-level maps.
- Add [Table](https://avaraui.com/docs/reactjs/table) beside it for ranked regional leaderboards.

## Does DataMaps work with Next.js server rendering?

Not by itself. `DataMaps` loads Leaflet after mount, but it also imports `useMap` from `react-leaflet` at the top of the file, and that package touches `window` as soon as it loads. In Next.js, render it through `next/dynamic` with `ssr: false`. A client-only Vite app needs no wrapper.

## Can I host the world GeoJSON myself?

Yes. By default the map fetches `countries.geo.json` from raw.githubusercontent.com when it mounts. Serve your own copy, for example from `public`, and pass its URL as `mapGeoJsonUrl`. Each feature must carry its ISO-3 code as `id`, `properties.id` or `properties.ISO_A3`. If the request fails, the map stays on its loading placeholder.

## What does the DataMaps hover card show?

Hovering a country in `dataPoints` shows its `name`, a round flag from flagcdn.com, and an `Active` and `New` row when those values are set, each with a bar sized against the highest value and a green or red trend chip for `"up"` or `"down"`. Clicking the country pins it in a chip at the top right. The `flag` field is not rendered.

## How do I color countries individually on DataMaps?

Set `highlightColor` for the shared accent, `defaultColor` for countries without data, and `color` on a single `DataPoint` to override the accent for that country. Any CSS color works, including `var(--primary)`. Countries with data are shaded from 32% to 100% of the accent by value; a `color` on a point is used as is.

## How do I make DataMaps zoomable without hijacking page scroll?

Set `zoomable` to add the zoom buttons, double-click, pinch and keyboard zoom, and bound them with `minZoom` and `maxZoom`. Leave `scrollWheelZoom` off so the wheel keeps scrolling the page. Without `zoomable`, the map picks its zoom from the container width: `0` under 450px, `1` under 640px, otherwise `zoom`.

## What does variant="dots" change in DataMaps?

It stops filling country polygons and places a pulsing marker at the center of each matched country instead, using `color` or `highlightColor`. A badge in the bottom-right corner shows how many countries are selected. The hover card still comes from the country polygon underneath, so tooltips behave as in `fill`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/world-map
