---
title: "Shadcn Map"
description: "Shadcn Map. Seven map blocks on MapLibre, each its own install: a store locator, property search, route tracker, dispatch overview, coverage zones."
url: https://avaraui.com/docs/nextjs/map
---

# Shadcn Map

Seven map blocks on MapLibre, each its own install: a store locator, property search, route tracker, dispatch overview, coverage zones, heat layer and incident map.

Every preview is live: click a pin, row, zone or bubble. For a vehicle list beside a map, see [Fleet Tracker](https://avaraui.com/docs/reactjs/fleet-tracker).

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/incident-map.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/incident-map
```

## Incident Map

- `incidents` as `{ id, title, severity, time, lngLat }[]` with `severity` one of `critical`, `warning` or `info`.

```tsx
import IncidentMap from "@/components/custom/blocks/IncidentMapBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <IncidentMap />
    </div>
  );
}
```

## About Shadcn Map

**What it is.** Seven separate registry items, each a complete map for one job: `store-locator`, `property-map`, `route-map`, `dispatch-map`, `coverage-map`, `heat-map` and `incident-map`. Install only the one you need.

**How it is built.** The MapLibre maps share `ui-map-kit` (canvas, markers, lines, camera hooks, pill tabs), which installs automatically. Markers are React elements that blur in; tiles are OpenFreeMap with no key and follow the `light`/`dark` class on `<html>`. Map layer colours must be hex. Under `prefers-reduced-motion` the camera jumps and the courier in `route-map` stays still.

**When to use it.** Stores and pickups, listings, a delivery trip, couriers, service areas, demand density or alerts. Each map takes its own data type (`stores`, `properties`, `stops` and `path`, `units`, `zones`, `layers`, `incidents`) and an optional `color`.

## For AI agents

**When to use**

- Any map where the user names stores, listings, a route, vehicles, zones, density or alerts

**When not to use**

- Country-level aggregates: use [Data Maps](https://avaraui.com/docs/reactjs/world-map)
- A searchable vehicle list beside the map: use [Fleet Tracker](https://avaraui.com/docs/reactjs/fleet-tracker)
- Sortable records with no map: use [Table](https://avaraui.com/docs/reactjs/table)

**Agent notes**

- The agent must ask which map the user wants, then install that one item. Do not install them all.
- Imports: `StoreLocatorBlock`, `PropertyMapBlock`, `RouteMapBlock`, `DispatchMapBlock`, `CoverageMapBlock`, `HeatMapBlock`, `IncidentMapBlock` from `@/components/custom/blocks/`, each a default export with its data type.
- Positions are `lngLat: [lng, lat]`. `maplibre-gl` is a dependency of every map here.
- `heat-map` and `coverage-map` need hex colours.

**Ask before you pick.** This page has 9 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 9 options as live previews: https://avaraui.com/view/map

**When to use it.** Seven separate MapLibre map items, each for one job. Install the one that matches the data.

**Gotchas:**

- Positions are `lngLat: [lng, lat]`.
- Map layer colours must be hex strings.

### The 9 variants

1. **Store Locator** (`store-locator`): A filterable store list beside a map; list and pins stay in sync.
   - Live: https://avaraui.com/view/map/store-locator
   - Best for: store, branch, locker or pickup finders
   - Avoid if: you need price-tagged listings
   - Traits: list beside map, category tabs, directions link
   - Install: `npx shadcn@latest add @avara-ui/store-locator`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#store-locator
2. **Property Map** (`property-map`): Price-pill markers, a type filter and a listing card with a save button.
   - Live: https://avaraui.com/view/map/property-map
   - Best for: real estate, rentals or hotel search
   - Avoid if: you need opening hours and a list
   - Traits: price pills, type tabs, save heart
   - Install: `npx shadcn@latest add @avara-ui/property-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#property-map
3. **Neighborhood Explorer Map** (`neighborhood-map`): Floating search pill, 6-category picker, scrollable nearby list, place detail card and dotted ETA route.
   - Live: https://avaraui.com/view/map/neighborhood-map
   - Best for: hospitality, listing location guides and neighborhood discovery
   - Avoid if: you only need simple static pins with no search or categories
   - Traits: search pill, category picker, place detail card, dotted ETA route
   - Install: `npx shadcn@latest add @avara-ui/neighborhood-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#neighborhood-explorer-map
4. **Route Map** (`route-map`): A route with stops and an ETA card.
   - Live: https://avaraui.com/view/map/route-map
   - Best for: trip, itinerary or delivery route previews
   - Avoid if: you track several vehicles
   - Traits: stops card, dashed path
   - Install: `npx shadcn@latest add @avara-ui/route-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#route-map
5. **Route Map, live** (`route-map-live`): The same route with a courier moving along it and a counting-down ETA.
   - Live: https://avaraui.com/view/map/route-map-live
   - Best for: order or courier tracking pages
   - Avoid if: you need real positions (it only animates the path)
   - Traits: moving courier, done and remaining line, ETA countdown
   - Install: `npx shadcn@latest add @avara-ui/route-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#route-map-live-courier
6. **Dispatch Map** (`dispatch-map`): Status-coloured unit chips with a status filter and a unit card.
   - Live: https://avaraui.com/view/map/dispatch-map
   - Best for: courier, crew or vehicle overviews
   - Avoid if: you need one trip with stops
   - Traits: status chips, status tabs, summary card
   - Install: `npx shadcn@latest add @avara-ui/dispatch-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#dispatch-map
7. **Coverage Map** (`coverage-map`): Service-area polygons with capacity badges and a tile per zone.
   - Live: https://avaraui.com/view/map/coverage-map
   - Best for: delivery or service-area boundaries; regional capacity
   - Avoid if: you only have points
   - Traits: filled zones, capacity badges, zone tiles
   - Install: `npx shadcn@latest add @avara-ui/coverage-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#coverage-map
8. **Heat Map** (`heat-map`): A density heat layer with time-period tabs and a legend.
   - Live: https://avaraui.com/view/map/heat-map
   - Best for: demand, pickup or footfall density
   - Avoid if: you need clickable individual events
   - Traits: heat layer, period tabs, legend
   - Install: `npx shadcn@latest add @avara-ui/heat-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#heat-map
9. **Incident Map** (`incident-map`): Incidents merge into numbered bubbles, with severity filters.
   - Live: https://avaraui.com/view/map/incident-map
   - Best for: alert, outage or incident dashboards
   - Avoid if: you want smooth density instead of clicks
   - Traits: clustered bubbles, severity tabs, incident card
   - Install: `npx shadcn@latest add @avara-ui/incident-map`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/map#incident-map

## Props Reference

Shared by all seven maps, then the data prop of each.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| hex` | `"primary"` | Accent for markers, routes and highlights. |
| `center` | `[number, number]` | per map | Opening centre as `[lng, lat]`. |
| `zoom` | `number` | per map | Opening zoom level. |
| `height` | `number \| string` | `520` | Map height from the `md` breakpoint up; below it the layout stacks. |
| `lightStyleUrl / darkStyleUrl` | `string` | OpenFreeMap | MapLibre style URLs for light and dark mode. No API key needed. |
| `className` | `string` | None | Extra classes on the outer tray. |
| `stores` | `Store[]` | sample data | `store-locator`: `id, name, category, address, lngLat`; `distance, hours, open` optional. |
| `properties` | `Property[]` | sample data | `property-map`: `id, price, title, neighborhood, specs, kind, lngLat`. |
| `stops`, `path` | `RouteStop[]`, `[number, number][]` | sample data | `route-map`: origin first, destination last; `path` is the line drawn. |
| `live`, `durationMin` | `boolean`, `number` | `false`, `14` | `route-map`: animate a courier along `path`; trip time for the ETA. |
| `units`, `route` | `DispatchUnit[]`, `[number, number][]` | sample data | `dispatch-map`: `status` is `en-route`, `delivering`, `loading` or `idle`; `route` draws a faint corridor. |
| `zones` | `CoverageZone[]` | sample data | `coverage-map`: `id, name, capacity` (0 to 100), `color` (hex), `polygon` (closed ring). |
| `layers` | `HeatLayer[]` | sample data | `heat-map`: `id, label, points` with `points` as `{ lngLat, intensity }`, intensity 0 to 1. One tab per layer. |
| `incidents` | `Incident[]` | sample data | `incident-map`: `id, title, severity, time, lngLat`; severity is `critical`, `warning` or `info`. |
| `anchor`, `address`, `places` | `LngLat`, `string`, `NeighborhoodPlace[]` | sample data | `neighborhood-map`: home pin, address caption, and nearby places with category picker, results list, detail card, and dotted ETA route. |
| `onSelect` | `(item) => void` | None | Called when a store, listing, zone or incident is picked. |

## Works with other components

- [Fleet Tracker](https://avaraui.com/docs/reactjs/fleet-tracker) for a vehicle list beside a Leaflet map.
- [Data Maps](https://avaraui.com/docs/reactjs/world-map) for country-level choropleths.
- [Table](https://avaraui.com/docs/reactjs/table) for dispatch logs or store lists beside a map.
- [Live Pulse Pill](https://avaraui.com/docs/reactjs/live-pulse-pill) for live telemetry badges.
- [Stepper](https://avaraui.com/docs/reactjs/stepper) to pair route stops with an order-status flow.

## Which map should I install?

Match the data: points with hours use `store-locator`, priced points `property-map`, an ordered path `route-map`, moving units `dispatch-map`, polygons `coverage-map`, weighted points `heat-map`, clickable alerts `incident-map`. They install separately, so you only ship the one you use.

## Do the maps need an API key?

No. The maps use OpenFreeMap styles. Pass `lightStyleUrl` and `darkStyleUrl` to use your own provider.

## Why must layer colours be hex?

Colours go straight into MapLibre paint properties, which cannot read `oklch`. `color` accepts the named accents or a hex string; zone `color` in `coverage-map` must be hex.

## Does `live` on Route Map use real positions?

No. It moves a marker along `path` for display, about 40 seconds a loop, and stays still under `prefers-reduced-motion`. For a real courier, render a `MapMarker` from `ui-map-kit` at your own position.

## Do the maps work with server rendering and Vite?

Yes. `maplibre-gl` loads in an effect after mount, so there is no `next/dynamic` and no `next/*` import. The map area is blank until the library and tiles arrive.

---

Live previews and every example: https://avaraui.com/docs/nextjs/map
