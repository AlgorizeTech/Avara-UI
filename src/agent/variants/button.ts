import type { PageVariants } from "./types";

/**
 * Buttons: the `button` item (every surface and the animated looks not split out yet, chosen with `variant`),
 * `slide-button` (nine slides, chosen with `effect`) and the `shards-control` tile, which is a control and not a button. Claims come from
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
    "`slide-button` is its own item with an `effect` prop. `<Button variant=\"slide-icon\">` and the other `slide-*` values still work but are deprecated.",
    "`icon-button` is its own item with an `effect` prop. `<Button variant=\"expand-icon\">` and the other icon values still work but are deprecated.",
    "The `shards-control` tile is its own item (`ShardsControl`). `<Button variant=\"shards-control\">` still works but is deprecated.",
    "Every button is a pill and is black and white by default; pass `color` for an accent.",
  ],
  variants: [
    {
      id: "button",
      label: "Button",
      group: "Surfaces and controls",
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
      id: "slide-button",
      label: "Slide button",
      group: "Hover motion",
      summary: "A pill that slides its icon, a background wipe from any side, or its label on hover.",
      bestFor: ["calls to action that should move when pointed at"],
      avoidIf: ["you want a still button or an animated border"],
      traits: ["nine slides", "effect prop", "loading state", "icon slots"],
      item: "slide-button",
      demo: "button",
      example: "Slide Button: icon, background and text",
      props: { layout: "slide-button" },
    },
    {
      id: "icon-button",
      label: "Icon button",
      group: "Hover motion",
      summary: "A pill whose icon grows to fill the button, rotates, bounces or spins on hover.",
      bestFor: ["actions where the icon carries the meaning"],
      avoidIf: ["the button has no icon, or you want the label to move"],
      traits: ["four icon motions","effect prop","loading state"],
      item: "icon-button",
      demo: "button",
      example: "Icon Button: expand, rotate, bounce and spin",
      props: { layout: "icon-button" },
    },
    {
      id: "shards-control",
      label: "Control tile",
      group: "Surfaces and controls",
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
