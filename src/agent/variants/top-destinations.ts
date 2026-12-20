import type { PageVariants } from "./types";

/**
 * Top Destinations: two separate registry items (`top-destinations`, `destination-bento`).
 * Claims come from src/app/docs/[framework]/top-destinations/page.mdx.
 */
export const topDestinations: PageVariants = {
  slug: "top-destinations",
  intro: "A travel destinations section, as scroll-driven rows of photo cards or a filterable bento of glass cards.",
  gotchas: ["`top-destinations` and `destination-bento` are separate items; install only the one the user picks."],
  variants: [
    {
      id: "scroll-rows",
      label: "Scroll-driven rows",
      summary: "Top and bottom rows of destination cards travel in opposite directions as the page scrolls.",
      bestFor: ["a travel landing page that wants motion tied to scrolling"],
      avoidIf: ["you want the visitor to filter or save destinations"],
      traits: ["scroll-driven", "two opposing rows", "needs photos"],
      item: "top-destinations",
      demo: "top-destinations",
      example: "Top Destinations: scroll-driven rows",
    },
    {
      id: "bento",
      label: "Glass bento",
      summary: "Glass cards with a stat banner, a category filter, a save heart and a rating on hover.",
      bestFor: ["a destinations browser where visitors filter and save trips"],
      avoidIf: ["you want a purely decorative, scroll-led strip"],
      traits: ["category filter", "save heart", "hover details", "stat banner"],
      item: "destination-bento",
      demo: "destination-bento",
      example: "Destination Bento: glass cards and stat banner",
    },
  ],
};
