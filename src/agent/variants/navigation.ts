import type { PageVariants } from "./types";

/**
 * Navigation Menu: the dropdown bar (`navigation-menu`) and the split flyout that goes inside one of
 * its panels (`navigation-menu-split`). Claims come from
 * src/app/docs/[framework]/navigation/page.mdx.
 */
export const navigation: PageVariants = {
  slug: "navigation",
  intro: "A floating pill nav with one dropdown panel that morphs between menus, and an optional split flyout for sub links inside a panel.",
  whenNot: [
    {
      use: "Navbar",
      slug: "navbar",
      reason: "for a complete header with a logo, actions and a mobile drawer",
    },
    {
      use: "Menubar",
      slug: "menubar",
      reason: "for File/Edit/View command menus in an app",
    },
  ],
  gotchas: [
    "The split flyout only works inside a `NavigationMenuContent`, so `navigation-menu-split` is added next to `navigation-menu`, never on its own.",
    "`navigation-menu` still re-exports the split parts for one release, so old imports keep working; new code imports them from `NavigationMenuSplit`.",
  ],
  variants: [
    {
      id: "panels",
      label: "Dropdown panels",
      summary: "A pill bar of links and triggers; one shared panel opens under it and morphs between menus.",
      bestFor: ["a marketing site header or a section switcher"],
      avoidIf: ["the menu needs a second column of sub links"],
      traits: ["sliding active pill", "hover pill", "one morphing panel"],
      item: "navigation-menu",
      demo: "navigation-menu",
      example: "With dropdown panels",
      props: { layout: "panels" },
    },
    {
      id: "sub-links",
      label: "Sub links flyout",
      summary: "Inside a panel, rows on the left swap a gray well on the right; on phones each row expands in place.",
      bestFor: ["a product menu where every entry has its own short list of links"],
      avoidIf: ["every menu is a flat list of links"],
      traits: ["row and pane share a value", "accordion on phones", "needs navigation-menu"],
      item: "navigation-menu-split",
      demo: "navigation-menu",
      example: "Sub links",
      props: { layout: "sub-links" },
    },
  ],
};
