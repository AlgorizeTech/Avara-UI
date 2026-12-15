import type { PageVariants } from "./types";

/**
 * Ribbon drift: 2 looks, each its own registry item (`ribbon-logos` for the
 * criss-crossing brand ribbons, `ribbon-drift` for the hero card). The old
 * `variant="cross-logos"` still works but installs both. Claims come from
 * src/app/docs/[framework]/ribbon-drift/page.mdx.
 */
export const ribbonDrift: PageVariants = {
  slug: "ribbon-drift",
  intro: "Two infinite marquee ribbons over an ambient, drifting gradient background, in two looks: a brand-logo strip with criss-crossing ribbons, or a hero card with a central 3D character and a frosted promo.",
  gotchas: [
    "Each look is its own item (`ribbon-logos` renders `RibbonLogos`, `ribbon-drift` renders `RibbonDriftBlock`): install only the one the user picks. The old `variant=\"cross-logos\"` on `RibbonDriftBlock` still works but installs both.",
    "`color` tunes the ambient glow for either look; `bgColor` overrides the background with a custom colour.",
  ],
  variants: [
    {
      id: "cross-logos",
      label: "Cross ribbon logos",
      summary: "Two criss-crossing logo marquees with frosted glass blur over an ambient drift background.",
      bestFor: ["a trusted-by or partner strip that should feel animated"],
      avoidIf: ["you have no brand logos to show", "you want a hero card with a central illustration"],
      traits: ["criss-crossing ribbons", "brand logos", "frosted glass", "ambient background"],
      item: "ribbon-logos",
      demo: "ribbon-drift",
      example: "Cross Ribbon Logos",
      props: { variant: "cross-logos", color: "primary" },
    },
    {
      id: "default",
      label: "Hero card",
      summary: "Two tilted marquee ribbons around a central 3D character, with a frosted promo card.",
      bestFor: ["a hero or promotional banner with a focal illustration"],
      avoidIf: ["you only need a quiet logo strip"],
      traits: ["tilted ribbons", "3D character", "frosted promo card", "ambient background"],
      item: "ribbon-drift",
      demo: "ribbon-drift",
      example: "Ribbon Drift Hero Card",
      props: { variant: "default", color: "primary" },
    },
  ],
};
