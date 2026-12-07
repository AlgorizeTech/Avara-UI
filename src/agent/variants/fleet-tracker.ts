import type { PageVariants } from "./types";

/**
 * Fleet tracker (slug `fleet-tracker`): the 3 looks of `fleet-map`. Claims come from src/app/docs/[framework]/fleet-tracker/page.mdx.
 */
export const fleetTracker: PageVariants = {
  slug: "fleet-tracker",
  intro: "A vehicle list synchronised with a map (`fleet-map`), in three looks: vector (default) and two on Leaflet.",
  gotchas: [
    "FleetTracker takes `fleetData` as `{ id, location, lat, lng }` with optional `status` and `speed`.",
    "For stores, listings, routes, zones, heat or incidents use the Map page (slug `map`).",
  ],
  variants: [
    {
      id: "maplibre",
      group: "Fleet Tracker",
      label: "Vector map",
      summary: "The Map page's vector map beside a synchronised vehicle list. The default.",
      bestFor: ["a dispatch screen that should match the other map blocks", "crisp zoom and light and dark styles"],
      avoidIf: ["you need raster tiles from your own provider"],
      traits: ["vector map", "status dots", "sliding row pill"],
      item: "fleet-map",
      demo: "fleet",
      example: "Fleet Tracker",
      props: { variant: "maplibre" },
      setProps: { variant: "maplibre" },
    },
    {
      id: "default",
      group: "Fleet Tracker",
      label: "Leaflet split view",
      summary: "The same split layout on raster tiles through Leaflet.",
      bestFor: ["a custom raster tile provider through `tileUrl` or `tileApiKey`"],
      avoidIf: ["you want the vector map used elsewhere on the site"],
      traits: ["raster tiles", "sidebar beside the map"],
      item: "fleet-map",
      demo: "fleet",
      example: "Fleet Tracker, Leaflet",
      props: { variant: "default" },
      setProps: { variant: "default" },
    },
    {
      id: "minimal",
      group: "Fleet Tracker",
      label: "Minimal",
      summary: "The vehicle list floats as a panel over a full-bleed Leaflet map.",
      bestFor: ["a map-first view with the list kept out of the way"],
      avoidIf: ["you want a permanent sidebar"],
      traits: ["floating list panel", "full-bleed map"],
      item: "fleet-map",
      demo: "fleet",
      example: "Fleet Tracker, minimal",
      props: { variant: "minimal" },
      setProps: { variant: "minimal" },
    },
  ],
};
