---
title: "Shadcn Fleet Tracker"
description: "A vehicle list synchronised with a live map: pick a row and the map flies to it, pick a pin and the list follows. Free shadcn/ui Fleet Tracker component."
url: https://avaraui.com/docs/nextjs/fleet-tracker
---

# Shadcn Fleet Tracker

A vehicle list synchronised with a live map: pick a row and the map flies to it, pick a pin and the list follows.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/fleet-map.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/fleet-map
```

## Fleet Tracker

- Pass `fleetData` as `{ id, location, lat, lng }[]`; `status` (`active`, `idle`, `maintenance`) and `speed` are optional.
- `variant="maplibre"` is the default: the vector map from the Map page beside a list that selects and flies to a vehicle.

```tsx
import FleetTracker, {
  type Vehicle,
} from "@/components/custom/blocks/Fleet-map";

const fleet: Vehicle[] = [
  {
    id: "VOL-342808",
    location: "Chelsea, NY",
    lat: 40.7465,
    lng: -74.0014,
    status: "active",
    speed: "45 mph",
  },
  {
    id: "VOL-954784",
    location: "Lincoln Harbor, NJ",
    lat: 40.7621,
    lng: -74.0205,
    status: "maintenance",
    speed: "0 mph",
  },
  {
    id: "VOL-342809",
    location: "Midtown East, NY",
    lat: 40.758,
    lng: -73.973,
    status: "active",
    speed: "22 mph",
  },
  {
    id: "VOL-343908",
    location: "Hoboken, NJ",
    lat: 40.744,
    lng: -74.0324,
    status: "idle",
    speed: "0 mph",
  },
];

export default function Example() {
  // The Map page's vector map, with a list that follows it.
  return <FleetTracker variant="maplibre" fleetData={fleet} />;
}
```

## Fleet Tracker, Leaflet

- Set `variant="default"` for the same split layout on raster tiles through Leaflet.

```tsx
import FleetTracker, {
  type Vehicle,
} from "@/components/custom/blocks/Fleet-map";

const fleet: Vehicle[] = [
  {
    id: "VOL-342808",
    location: "Chelsea, NY",
    lat: 40.7465,
    lng: -74.0014,
    status: "active",
    speed: "45 mph",
  },
  {
    id: "VOL-954784",
    location: "Lincoln Harbor, NJ",
    lat: 40.7621,
    lng: -74.0205,
    status: "maintenance",
    speed: "0 mph",
  },
  {
    id: "VOL-342809",
    location: "Midtown East, NY",
    lat: 40.758,
    lng: -73.973,
    status: "active",
    speed: "22 mph",
  },
  {
    id: "VOL-343908",
    location: "Hoboken, NJ",
    lat: 40.744,
    lng: -74.0324,
    status: "idle",
    speed: "0 mph",
  },
];

export default function Example() {
  // Raster tiles through Leaflet, in the same split layout.
  return <FleetTracker variant="default" fleetData={fleet} />;
}
```

## Fleet Tracker, minimal

- Set `variant="minimal"` to float the vehicle list as a panel over a full-bleed Leaflet map.

```tsx
import FleetTracker, {
  type Vehicle,
} from "@/components/custom/blocks/Fleet-map";

const fleet: Vehicle[] = [
  {
    id: "VOL-342808",
    location: "Chelsea, NY",
    lat: 40.7465,
    lng: -74.0014,
    status: "active",
    speed: "45 mph",
  },
  {
    id: "VOL-954784",
    location: "Lincoln Harbor, NJ",
    lat: 40.7621,
    lng: -74.0205,
    status: "maintenance",
    speed: "0 mph",
  },
  {
    id: "VOL-342809",
    location: "Midtown East, NY",
    lat: 40.758,
    lng: -73.973,
    status: "active",
    speed: "22 mph",
  },
  {
    id: "VOL-343908",
    location: "Hoboken, NJ",
    lat: 40.744,
    lng: -74.0324,
    status: "idle",
    speed: "0 mph",
  },
];

export default function Example() {
  // A floating list over a full-bleed Leaflet map.
  return <FleetTracker variant="minimal" fleetData={fleet} />;
}
```

## About Shadcn Fleet Tracker

**What it is.** `FleetTracker` (the default export of `Fleet-map`, installed as `fleet-map`) is a searchable vehicle list beside a React-Leaflet map in `maplibre`, `default` and `minimal` looks. A status filter narrows the list and the selected vehicle gets a card on the map.

**How it is built.** Clicking a row flies the map to its `[lat, lng]`; clicking a pin selects the row. Pins are dots coloured by status, with a halo on the selected one, and a pill glides to the hovered and the selected row. `maplibre` shares the Map page's vector map and loads `maplibre-gl` after mount; `default` and `minimal` load Leaflet after mount. Neither needs `next/dynamic`. Surfaces use theme tokens; under `prefers-reduced-motion` the halo and entrances stop.

**When to use it.** Logistics dispatch consoles and delivery tracking portals where the list matters as much as the map. For stores, listings, routes, zones, heat or incidents, see [Map](https://avaraui.com/docs/reactjs/map).

## For AI agents

**When to use**

- Logistics dispatch consoles, delivery tracking portals
- A vehicle list with status and search beside the map

**When not to use**

- Stores, listings, routes, zones, heat or incidents: use [Map](https://avaraui.com/docs/reactjs/map)
- Country-level aggregates: use [Data Maps](https://avaraui.com/docs/reactjs/data-maps)
- Sortable records with no map: use [Table](https://avaraui.com/docs/reactjs/table)

**Agent notes**

- Install `fleet-map` (`import FleetTracker from "@/components/custom/blocks/Fleet-map"`). The agent must ask which of the three looks the user wants.
- It depends on `maplibre-gl` (through `ui-map-kit`), `leaflet` and `react-leaflet`. Each `Vehicle` needs `id`, `location`, `lat` and `lng`; `status` and `speed` are optional.
- Selection between the list and the pins is synchronised in both directions.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/fleet-tracker

**When to use it.** A vehicle list synchronised with a map (`fleet-map`), in three looks: vector (default) and two on Leaflet.

**Gotchas:**

- FleetTracker takes `fleetData` as `{ id, location, lat, lng }` with optional `status` and `speed`.
- For stores, listings, routes, zones, heat or incidents use the Map page (slug `map`).

### The 3 variants

1. **Vector map** (`maplibre`): The Map page's vector map beside a synchronised vehicle list. The default.
   - Live: https://avaraui.com/view/fleet-tracker/maplibre
   - Best for: a dispatch screen that should match the other map blocks; crisp zoom and light and dark styles
   - Avoid if: you need raster tiles from your own provider
   - Traits: vector map, status dots, sliding row pill
   - Install: `npx shadcn@latest add @avara-ui/fleet-map`
   - Set these props: `{"variant":"maplibre"}`
   - Docs: https://avaraui.com/docs/nextjs/fleet-tracker#fleet-tracker
2. **Leaflet split view** (`default`): The same split layout on raster tiles through Leaflet.
   - Live: https://avaraui.com/view/fleet-tracker/default
   - Best for: a custom raster tile provider through `tileUrl` or `tileApiKey`
   - Avoid if: you want the vector map used elsewhere on the site
   - Traits: raster tiles, sidebar beside the map
   - Install: `npx shadcn@latest add @avara-ui/fleet-map`
   - Set these props: `{"variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/fleet-tracker#fleet-tracker-leaflet
3. **Minimal** (`minimal`): The vehicle list floats as a panel over a full-bleed Leaflet map.
   - Live: https://avaraui.com/view/fleet-tracker/minimal
   - Best for: a map-first view with the list kept out of the way
   - Avoid if: you want a permanent sidebar
   - Traits: floating list panel, full-bleed map
   - Install: `npx shadcn@latest add @avara-ui/fleet-map`
   - Set these props: `{"variant":"minimal"}`
   - Docs: https://avaraui.com/docs/nextjs/fleet-tracker#fleet-tracker-minimal

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fleetData` | `Vehicle[]` | Required | `id`, `location`, `lat`, `lng`; optional `status` (`"active" \| "idle" \| "maintenance"`) and `speed` (a string such as `"45 mph"`). |
| `variant` | `"maplibre" \| "default" \| "minimal"` | `"maplibre"` | The vector map from the Map page, the same split layout on Leaflet tiles, or a floating list over a full-bleed Leaflet map. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| hex` | `"primary"` | Accent for the icon chip, the selected pin and focus rings. |
| `zoom` | `number` | `15` | Opening zoom and the zoom used when a vehicle is selected (one lower on the vector map, which counts zoom differently). |
| `tileApiKey` | `string` | `undefined` | Leaflet looks only. CARTO API key; without it OpenStreetMap tiles are used with no key. |
| `tileUrl` / `darkTileUrl` | `string` | OpenStreetMap | Leaflet looks only. Raster tile URL templates for light and dark mode. Without `darkTileUrl` the light tiles are inverted in dark mode. |
| `attribution` | `string` | OpenStreetMap credit | Attribution HTML passed to the tile layer. |

## Works with other components

- [Map](https://avaraui.com/docs/reactjs/map) for stores, listings, routes, zones, heat and incidents on MapLibre.
- [Data Maps](https://avaraui.com/docs/reactjs/data-maps) for country-level choropleth analytics.
- [Table](https://avaraui.com/docs/reactjs/table) for dispatch logs beside the tracker.
- [Live Pulse Pill](https://avaraui.com/docs/reactjs/live-pulse-pill) for live telemetry badges.

## How does sidebar-to-map synchronisation work?

Clicking a vehicle flies the map to its `lat` and `lng` at the `zoom` level over about 1.5 seconds. Clicking a pin selects the same vehicle in the list. The search box filters by `id` or `location`, and the status tabs filter by `status`. On narrow screens the list and map swap behind a button.

## How do I pass my own vehicles to FleetTracker?

Give `fleetData` an array of `Vehicle` objects: `id`, `location`, `lat` and `lng`, plus an optional `status` of `"active"`, `"idle"` or `"maintenance"` and a `speed` display string. Update the array from your telemetry source and the list and pins follow.

## Which map tiles does FleetTracker use, and can I change them?

The `maplibre` look uses OpenFreeMap vector tiles with no key. `default` and `minimal` use OpenStreetMap raster tiles with no API key. Pass `tileUrl` and `darkTileUrl` for another raster provider, or `tileApiKey` for CARTO basemaps. The built-in layouts hide Leaflet's attribution control, so credit your tile provider elsewhere.

## Does the Fleet Tracker work with server rendering and Vite?

Yes. `maplibre-gl`, `leaflet` and `react-leaflet` are imported in an effect after mount, so server rendering never touches the DOM and no `next/dynamic` is needed. The file has no `next/*` imports.

---

Live previews and every example: https://avaraui.com/docs/nextjs/fleet-tracker
