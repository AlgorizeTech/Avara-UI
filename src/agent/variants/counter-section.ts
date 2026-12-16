import type { PageVariants } from "./types";

/**
 * Counter section: growth cards (`counter-section`) and five other designs, each
 * its own item. Claims come from src/app/docs/[framework]/counter-section/page.mdx.
 */
export const counterSection: PageVariants = {
  slug: "counter-section",
  intro:
    "Stats sections for a landing page or a dashboard: big numbers that roll, blur or count up as they scroll into view. Six designs, each its own item.",
  whenNot: [
    {
      use: "Animated Number",
      slug: "animated-number",
      reason: "for one counting figure rather than a whole stats section",
    },
    {
      use: "Chart",
      slug: "chart",
      reason: "when the story is a trend with axes and several series",
    },
  ],
  gotchas: [
    "Every design is its own registry item: install only the one the user picks.",
    "`counter-impact-cards` takes its pictures as `media` nodes; the user supplies the artwork.",
    "`counter-trend-cards` installs the Select item for its period dropdown.",
  ],
  variants: [
    {
      id: "growth-cards",
      group: "Card stats",
      label: "Growth cards",
      summary: "A card per stat, each lifting on hover, with the digits blurring in.",
      bestFor: ["growth and traction numbers", "fintech and marketplaces"],
      avoidIf: ["you have more than six stats", "you want one calm tray"],
      traits: ["card per stat", "blur effect", "hover lift"],
      item: "counter-section",
      demo: "counter-section",
      example: "Counter Section: growth cards",
    },
    {
      id: "feature-tiles",
      group: "Tiles and grids",
      label: "Feature tiles",
      summary: "Three tiles: a wide solid-primary feature tile with a huge figure and two frosted ones.",
      bestFor: ["three headline results", "wellness, education and consumer apps"],
      avoidIf: ["you have more than four stats"],
      traits: ["solid primary feature tile", "huge figure", "icon per tile", "stacks on a phone"],
      item: "counter-feature-tiles",
      demo: "counter-feature-tiles",
      example: "Counter Feature Tiles: feature tile",
    },
    {
      id: "impact-cards",
      group: "Card stats",
      label: "Impact cards",
      summary: "A figure beside an illustration on a warm card, with a note along the bottom edge.",
      bestFor: ["impact and community numbers", "brands with a mascot or illustration style"],
      avoidIf: ["you have no artwork to put in the cards"],
      traits: ["illustration slot", "tint rising from the bottom", "alternating sides"],
      item: "counter-impact-cards",
      demo: "counter-impact-cards",
      example: "Counter Impact Cards: with illustrations",
    },
    {
      id: "divider-grid",
      group: "Tiles and grids",
      label: "Divider grid",
      summary: "Six figures on a grid of fading hairlines under a centred header, with a sliding hover highlight.",
      bestFor: ["a platform statistics section", "five to nine short numbers with labels"],
      avoidIf: ["each stat needs its own card", "you need icons or change chips"],
      traits: ["fading hairlines", "small coloured suffix", "sliding hover highlight"],
      item: "counter-divider-grid",
      demo: "counter-divider-grid",
      example: "Counter Divider Grid: platform statistics",
    },
    {
      id: "trend-cards",
      group: "Card stats",
      label: "Trend cards",
      summary: "Three insight cards with a period dropdown, a big figure and a curve that draws itself in.",
      bestFor: ["marketing and sales insights", "the same figure for day, week and month"],
      avoidIf: ["you have real chart data with axes"],
      traits: ["period dropdown", "three curve shapes", "round action button"],
      item: "counter-trend-cards",
      demo: "counter-trend-cards",
      example: "Counter Trend Cards: insights",
    },
    {
      id: "scrub-cards",
      group: "Card stats",
      label: "Scrub cards",
      summary: "Two metric cards with a tall figure and a curve you can read point by point.",
      bestFor: ["orders, signups or any daily series", "a dashboard header row"],
      avoidIf: ["you have no per-day series to read"],
      traits: ["tooltip follows the pointer", "arrow keys work", "positive and negative tones"],
      item: "counter-scrub-cards",
      demo: "counter-scrub-cards",
      example: "Counter Scrub Cards: orders",
    },
  ],
};
