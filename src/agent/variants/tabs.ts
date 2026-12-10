import type { PageVariants } from "./types";

/**
 * Tabs (slug `tabs`): 4 skins of one registry item (`tabs`), chosen with the
 * `variant` prop. Each works in both orientations, which is a prop
 * (`orientation`), so vertical rails are not listed again. Claims come from
 * src/app/docs/[framework]/tabs/page.mdx.
 */
export const tabs: PageVariants = {
  slug: "tabs",
  intro: "Animated tabs with one indicator that glides between options: a raised pill, an underline bar, a single card or frosted glass. The rail runs across the top, or beside the panel with `orientation=\"vertical\"`.",
  gotchas: [
    "These are skins of the one `tabs` item: install it once and set `variant` from the index.",
    "Every skin works horizontally and vertically: set `orientation=\"vertical\"` for a settings-style rail instead of asking for another design.",
    "`pill`, `card` and `glass` ignore `color`; `underline` takes it, and so do `solid` and `soft`, which the page does not show (a theme name or any hex).",
    "`glass` needs something behind it to blur, such as a photo.",
    "Pass `bare` when the panel holds a component that draws its own surface.",
  ],
  variants: [
    {
      id: "pill",
      label: "Pill",
      group: "Rail",
      summary: "The house tab: a soft gray well with one raised white pill that glides to the active tab.",
      bestFor: ["project pages, settings and dashboards that should stay calm in any theme"],
      avoidIf: ["you want the selected tab to carry an accent colour"],
      traits: ["sliding pill", "soft well", "ignores color", "default look"],
      item: "tabs",
      demo: "tabs",
      example: "Pill",
      props: { scene: "project" },
      setProps: { variant: "pill" },
    },
    {
      id: "underline",
      label: "Underline",
      group: "Rail",
      summary: "No track and no panel surface: a thin bar glides under the active label.",
      bestFor: ["analytics, reports and docs where the content should own the page"],
      avoidIf: ["the tabs sit in a crowded toolbar and need a visible container"],
      traits: ["sliding bar", "no panel surface", "editor style"],
      item: "tabs",
      demo: "tabs",
      example: "Underline",
      props: { scene: "analytics" },
      setProps: { variant: "underline" },
    },
    {
      id: "card",
      label: "Card",
      group: "Surface",
      summary: "One self-contained card: the tabs sit on top and the panel is an inset well directly under them.",
      bestFor: ["settings and detail panels that should read as a single object"],
      avoidIf: ["the content should own the page with no surrounding surface"],
      traits: ["single card", "inset panel", "ignores color"],
      item: "tabs",
      demo: "tabs",
      example: "Single card",
      props: { scene: "card" },
      setProps: { variant: "card" },
    },
    {
      id: "glass",
      label: "Glass",
      group: "Surface",
      summary: "A frosted track and panel that blur whatever sits behind them.",
      bestFor: ["travel, media and hero sections with a photo behind the tabs"],
      avoidIf: ["the background is flat, so there is nothing to frost"],
      traits: ["backdrop blur", "needs a photo", "ignores color"],
      item: "tabs",
      demo: "tabs",
      example: "Glass over a photo",
      props: { scene: "explore" },
      setProps: { variant: "glass" },
    },
  ],
};
