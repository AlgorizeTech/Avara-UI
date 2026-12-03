import type { PageVariants } from "./types";

/**
 * Drawer: 3 compositions of one registry item (`drawer`). The edge is the
 * `side` prop; the rest is what goes inside. Claims come from
 * src/app/docs/[framework]/drawer/page.mdx.
 */
export const drawer: PageVariants = {
  slug: "drawer",
  intro: "A panel that floats in from an edge of the screen. Three compositions: a side panel, a bottom sheet with a drag handle and a navigation menu.",
  gotchas: [
    "All three are one `drawer` item: install it once and set `side` on `Drawer`; the variants differ in the edge and in what is inside.",
    "Render `DrawerTitle` and `DrawerDescription` so the dialog is labelled.",
  ],
  variants: [
    {
      id: "side-panel",
      label: "Side panel",
      summary: "A floating panel from the right edge with a grouped list that arrives item by item.",
      bestFor: ["notifications, filters or detail panels"],
      avoidIf: ["you need a full-width sheet on phones"],
      traits: ["right edge", "grouped items", "sliding highlight"],
      item: "drawer",
      demo: "drawer",
      example: "Side panel",
      props: {"variant": "notifications"},
      setProps: {"side": "right"},
    },
    {
      id: "bottom-sheet",
      label: "Bottom sheet",
      summary: "A sheet from the bottom with a handle: pull it down or flick it to dismiss.",
      bestFor: ["share sheets and action menus on mobile"],
      avoidIf: ["you need a wide side panel"],
      traits: ["bottom edge", "drag handle", "pull to dismiss"],
      item: "drawer",
      demo: "drawer",
      example: "Bottom sheet",
      props: {"variant": "share"},
      setProps: {"side": "bottom"},
    },
    {
      id: "navigation",
      label: "Navigation menu",
      summary: "A profile header, grouped links and a sign-out action from the left edge.",
      bestFor: ["a mobile or app navigation menu"],
      avoidIf: ["you need a bottom sheet"],
      traits: ["left edge", "profile header", "grouped links"],
      item: "drawer",
      demo: "drawer",
      example: "Navigation menu",
      props: {"variant": "navigation"},
      setProps: {"side": "left"},
    },
  ],
};
