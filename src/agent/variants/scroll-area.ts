import type { PageVariants } from "./types";

/**
 * Scroll area: 2 scrollbar skins of one registry item (`scroll-area`), chosen
 * with the `variant` prop. Direction (`orientation`), `autoHide`, `fade`,
 * `hoverPill` and `snap` are props, so the list, rail and table examples are
 * not listed. Claims come from src/app/docs/[framework]/scroll-area/page.mdx.
 */
export const scrollArea: PageVariants = {
  slug: "scroll-area",
  intro: "A scroll container with a soft overlay scrollbar and edge fades, in two skins: a bare thumb, or a groove with a lifted thumb.",
  gotchas: [
    "Both are looks of the one `scroll-area` item: install it once and set `variant`.",
    "The container needs a height or width, or there is nothing to scroll.",
    "Direction is `orientation`; the sliding hover pill is `hoverPill`; `ScrollAreaTabs` is a scrolling tab rail from the same file.",
  ],
  variants: [
    {
      id: "default",
      label: "Default",
      summary: "A bare thumb that fades in with a blur while you hover or scroll.",
      bestFor: ["lists and feeds inside a card or tray", "chat threads and menus"],
      avoidIf: ["the bar must always be visible against a busy background"],
      traits: ["thumb only", "auto-hides", "edge fades"],
      item: "scroll-area",
      demo: "scroll-area",
      example: "Hover pill list",
      props: { scene: "list" },
      setProps: { variant: "default" },
    },
    {
      id: "well",
      label: "Well",
      summary: "A soft groove with a lifted thumb, matching the sliding pill look.",
      bestFor: ["card rails and tables", "areas where the bar should read as a control"],
      avoidIf: ["the area is narrow and the groove would crowd the content"],
      traits: ["groove behind the thumb", "lifted pill thumb"],
      item: "scroll-area",
      demo: "scroll-area",
      example: "Snap rail",
      props: { scene: "snap", variant: "well" },
      setProps: { variant: "well" },
    },
  ],
};
