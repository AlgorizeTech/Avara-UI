import type { PageVariants } from "./types";

/**
 * Toggle group: 3 looks of one registry item (`toggle-group`), chosen with the
 * `variant` prop. Single or multiple selection, sizes and disabling are props,
 * so those examples are not listed. Claims come from
 * src/app/docs/[framework]/toggle-group/page.mdx.
 */
export const toggleGroup: PageVariants = {
  slug: "toggle-group",
  intro: "A set of toggle buttons for one choice or many, in three looks: a well track with a gliding pill, the same track with an accent pill, and separate chips.",
  gotchas: [
    "All three are looks of the one `toggle-group` item: install it once and set `variant` from the index.",
    "Single or multiple selection is the `type` prop (`multiple` takes a string array as `value`), and `size` and `disabled` are props on any look.",
    "`color` only styles `solid` and `chips`; `segmented` follows the house tab look.",
  ],
  variants: [
    {
      id: "segmented",
      label: "Segmented",
      group: "Track",
      summary: "A well track with one card pill that glides to the pressed item and a fainter pill that follows the pointer.",
      bestFor: ["a view switch or plan picker with 2 to 5 options"],
      avoidIf: ["the options are many and need to wrap"],
      traits: ["default look", "sliding pill", "logos stay grey until chosen"],
      item: "toggle-group",
      demo: "toggle-group",
      example: "Alignment",
      props: { example: "alignment" },
    },
    {
      id: "solid",
      label: "Solid",
      group: "Track",
      summary: "The same track with an accent-filled pill.",
      bestFor: ["a primary choice such as billing period"],
      avoidIf: ["you want a neutral look"],
      traits: ["accent pill", "follows color"],
      item: "toggle-group",
      demo: "toggle-group",
      example: "Billing",
      props: { example: "billing" },
      setProps: { variant: "solid" },
    },
    {
      id: "chips",
      label: "Chips",
      group: "Chips",
      summary: "Separate soft chips that wrap on small screens; pressed chips take a tint.",
      bestFor: ["pick-many filters", "logo pickers for stack or payment"],
      avoidIf: ["you need one gliding highlight"],
      traits: ["no track", "wraps", "tinted when pressed"],
      item: "toggle-group",
      demo: "toggle-group",
      example: "Checkout",
      props: { example: "checkout" },
      setProps: { variant: "chips" },
    },
  ],
};
