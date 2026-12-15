import type { PageVariants } from "./types";

/**
 * Sidebar: 3 looks across 2 registry items (`sidebar`, `sidebar-curved-wave`).
 * Claims come from src/app/docs/[framework]/sidebar/page.mdx.
 */
export const sidebar: PageVariants = {
  slug: "sidebar",
  intro: "A collapsible app sidebar: a composable shell, a categorized dashboard layout and a curved wave rail.",
  gotchas: [
    "`sidebar` ships the composable shell and the categorized dashboard layout; `sidebar-curved-wave` is its own item for the curved rail. Install only the one the user picks.",
  ],
  variants: [
    {
      id: "categorized",
      label: "Categorized dashboard sidebar",
      summary: "A SaaS sidebar with a workspace switcher, collapsible category groups, counter badges and a user footer.",
      bestFor: ["a SaaS or admin dashboard with many sections"],
      avoidIf: ["you want a slim icon-only rail"],
      traits: ["workspace switcher", "collapsible groups", "counter badges", "profile footer"],
      item: "sidebar",
      demo: "sidebar",
      example: "Categorized Dashboard Sidebar",
      props: { variant: "categorized", defaultExpanded: true },
      setProps: { variant: "categorized" },
    },
    {
      id: "curved-wave",
      label: "Curved wave rail",
      summary: "A floating icon rail with smooth S-curve contours, an elevated active squircle and tooltip labels.",
      bestFor: ["a compact app that wants a distinctive, organic navigation rail"],
      avoidIf: ["you need text labels always visible"],
      traits: ["icon rail", "bezier S-curve", "elevated active item", "tooltips"],
      item: "sidebar-curved-wave",
      demo: "sidebar",
      example: "Curved",
      props: { variant: "curved", defaultExpanded: true },
    },
    {
      id: "attached",
      label: "Composable sidebar",
      summary: "A plain shell you compose from header, groups and items, with an icon-rail collapsed state.",
      bestFor: ["an app that wants its own sections inside a standard collapsible sidebar"],
      avoidIf: ["you want the ready-made categorized dashboard layout"],
      traits: ["SidebarProvider", "groups and items", "collapsible to a rail"],
      item: "sidebar",
      demo: "sidebar",
      example: "Sidebar",
      props: { variant: "attached", defaultExpanded: true },
      setProps: { variant: "attached" },
    },
  ],
};
