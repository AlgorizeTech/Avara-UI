import type { PageVariants } from "./types";

/**
 * Buttons: the `button` item (every surface and animated look, chosen with `variant`) and the
 * `shards-control` tile, which is a control and not a button. Claims come from
 * src/app/docs/[framework]/button/page.mdx.
 */
export const button: PageVariants = {
  slug: "button",
  intro: "Pill buttons for triggers and calls to action, and a parameter tile for settings panels.",
  whenNot: [
    {
      use: "Action Button",
      slug: "action-buttons",
      reason: "for an async action with pending, done and failed states, or a confirm gesture",
    },
    {
      use: "Copy Button",
      slug: "copy-button",
      reason: "for one-click clipboard copy with a copied confirmation",
    },
  ],
  gotchas: [
    "The `shards-control` tile is its own item (`ShardsControl`). `<Button variant=\"shards-control\">` still works but is deprecated.",
    "Every button is a pill and is black and white by default; pass `color` for an accent.",
  ],
  variants: [
    {
      id: "button",
      label: "Button",
      group: "Buttons",
      summary: "A pill button with surfaces and animated looks picked by `variant`, a loading state and icon slots.",
      bestFor: ["triggers, calls to action, social sign-in and icon-only toolbar actions"],
      avoidIf: ["you need a settings tile with a slider, select, toggle or colour picker"],
      traits: ["variant prop", "loading state", "icon slots", "click ripple"],
      item: "button",
      demo: "button",
      example: "4-Side Spinning Glowing Line Animated Button",
      props: { layout: "basic" },
    },
    {
      id: "shards-control",
      label: "Control tile",
      group: "Controls",
      summary: "A white, shadowed tile for a colour picker, select, slider or toggle, with a sparkle, orbit, beacon or shimmer effect.",
      bestFor: ["settings and configurator panels"],
      avoidIf: ["you want a plain clickable button"],
      traits: ["four control types", "landing effects", "own state"],
      item: "shards-control",
      demo: "button",
      example: "Parameter Control Panel Tiles",
      props: { layout: "shards-panel" },
    },
  ],
};
