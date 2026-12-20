import type { PageVariants } from "./types";

/**
 * Navbar: four separate registry items (`navbar`, `navbar-pill`, `navbar-mega`, `navbar-simple`);
 * `navbar-simple` has a left and a centered glass look chosen with `layout` and `variant`.
 * Claims come from src/app/docs/[framework]/navbar/page.mdx.
 */
export const navbar: PageVariants = {
  slug: "navbar",
  intro: "A site header in four designs: a store header, a floating pill, a mega-menu bar and a simple everyday header.",
  gotchas: ["Each design is its own item; install only the one the user picks. For `navbar-simple`, set `layout` and `variant` from the index."],
  variants: [
    {
      id: "store",
      group: "Specialised bars",
      label: "Store navbar",
      summary: "An announcement strip, search, a live cart and product mega menus with promos.",
      bestFor: ["an online shop"],
      avoidIf: ["you have no products or cart"],
      traits: ["announcement strip", "command search", "live cart", "product mega menus"],
      item: "navbar",
      demo: "navbar",
      example: "Store navbar",
    },
    {
      id: "pill",
      group: "Specialised bars",
      label: "Floating pill",
      summary: "A floating pill with a sliding active indicator that narrows once the page scrolls.",
      bestFor: ["a landing page with up to six links"],
      avoidIf: ["you have many sections or dropdowns"],
      traits: ["floating", "sliding indicator", "shrinks on scroll"],
      item: "navbar-pill",
      demo: "navbar-pill",
      example: "Navbar Pill: floating bar with a sliding indicator",
    },
    {
      id: "mega",
      group: "Specialised bars",
      label: "Morphing mega menu",
      summary: "One panel that resizes and slides under each trigger instead of swapping.",
      bestFor: ["a product with sections worth browsing"],
      avoidIf: ["you have only a few plain links"],
      traits: ["mega menu", "morphing panel", "hover triggers"],
      item: "navbar-mega",
      demo: "navbar-mega",
      example: "Navbar Mega: one panel that morphs between sections",
    },
    {
      id: "simple",
      group: "Everyday headers",
      label: "Simple header",
      summary: "Logo, links after the logo and Popover dropdowns, with a slot at the right for extras.",
      bestFor: ["most sites that need a plain header"],
      avoidIf: ["you want a mega menu or a floating bar"],
      traits: ["left links", "dropdowns", "right-hand slot"],
      item: "navbar-simple",
      demo: "navbar-simple",
      example: "Navbar Simple: logo, links and dropdowns",
      props: { layout: "left", variant: "default" },
    },
    {
      id: "simple-glass",
      group: "Everyday headers",
      label: "Centered glass header",
      summary: "The simple header with centered links on a frosted bar that blurs the page scrolling under it.",
      bestFor: ["a header over imagery or a gradient"],
      avoidIf: ["your page background is a flat opaque colour"],
      traits: ["centered links", "frosted glass", "backdrop blur"],
      item: "navbar-simple",
      demo: "navbar-simple",
      example: "Centered and glass",
      props: { layout: "center", variant: "glass" },
      setProps: { layout: "center", variant: "glass" },
    },
  ],
};
