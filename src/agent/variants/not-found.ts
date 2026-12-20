import type { PageVariants } from "./types";

/**
 * Not found (404): five designs, each its own registry item. Claims come from
 * src/app/docs/[framework]/not-found/page.mdx.
 */
export const notFound: PageVariants = {
  slug: "not-found",
  intro:
    "A full-page 404 in five animated designs: a hyperspace warp, an architectural blueprint, a search with suggestions, a broken link and a lost map.",
  whenNot: [
    {
      use: "Error",
      slug: "error",
      reason: "for a runtime error page rather than a missing page",
    },
  ],
  gotchas: [
    "Each design is its own item (`not-found-hyperspace`, `not-found-animated-beam`, `not-found-search`, `not-found-broken-link`, `not-found-map`): install only the one the user picks. Pass `linkComponent` to use a router link and `className=\"min-h-screen\"` to fill the page.",
  ],
  variants: [
    {
      id: "search",
      group: "Helpful",
      label: "Search",
      summary: "A search field and a suggestions card with category tabs, so visitors find the page they meant.",
      bestFor: ["docs, SaaS and content sites with many pages"],
      avoidIf: ["you have only a few pages to point to"],
      traits: ["search field", "sliding pill tabs", "filtering suggestions", "hover pill rows"],
      item: "not-found-search",
      demo: "not-found",
      example: "Search: find the page you meant",
      props: { variant: "search" },
    },
    {
      id: "map",
      group: "Helpful",
      label: "Map",
      summary: "Drifting topographic contours with a route that draws itself to a bobbing question-mark pin.",
      bestFor: ["shops, travel, delivery and store-locator sites"],
      avoidIf: ["your product has nothing to do with places or routes"],
      traits: ["topographic contours", "self-drawing route", "bobbing pin", "shortcuts"],
      item: "not-found-map",
      demo: "not-found",
      example: "Map: off the map, back on a route",
      props: { variant: "map" },
    },
    {
      id: "broken-link",
      group: "Atmospheric",
      label: "Broken link",
      summary: "A plug and socket that drift toward each other, with the failed address struck through.",
      bestFor: ["developer tools, APIs and connected products"],
      avoidIf: ["you want a calm, text-led page"],
      traits: ["plug and socket", "spark in the gap", "address chip", "shortcuts"],
      item: "not-found-broken-link",
      demo: "not-found",
      example: "Broken link: a plug that never quite connects",
      props: { variant: "broken-link" },
    },
    {
      id: "hyperspace",
      group: "Atmospheric",
      label: "Hyperspace",
      summary: "Light streaks fly out of a soft glow behind a focus-pulled 404.",
      bestFor: ["a classic, atmospheric 404 for tech and product sites"],
      avoidIf: ["your brand is flat and quiet"],
      traits: ["warp streaks", "soft glow", "blur-in 404", "shortcut pills"],
      item: "not-found-hyperspace",
      demo: "not-found",
      example: "Hyperspace: streaks out of a soft glow",
      props: { variant: "hyperspace" },
    },
    {
      id: "blueprint",
      group: "Atmospheric",
      label: "Blueprint",
      summary: "A CAD floor plan that draws itself, with a marked gap where the route is missing.",
      bestFor: ["architecture, engineering and design-tool sites"],
      avoidIf: ["you want a playful or cosmic 404"],
      traits: ["self-drawing plan", "dimension line", "scan beam", "sheet index"],
      item: "not-found-animated-beam",
      demo: "not-found",
      example: "Blueprint: a floor plan that sketches itself",
      props: { variant: "blueprint" },
    },
  ],
};
