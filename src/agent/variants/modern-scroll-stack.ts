import type { PageVariants } from "./types";

/**
 * Modern scroll stack: 4 layouts of one registry item (`modern-scroll-stack`),
 * chosen with the `layout` prop. Claims come from
 * src/app/docs/[framework]/modern-scroll-stack/page.mdx.
 */
export const modernScrollStack: PageVariants = {
  slug: "modern-scroll-stack",
  intro: "A scroll-driven section where cards pin one after another as the visitor scrolls, in four layouts and two skins.",
  whenNot: [
    {
      use: "Scroll Stack",
      slug: "scroll-stack",
      reason: "for GSAP scrubbed stacks or copy pinned beside the cards",
    },
  ],
  gotchas: [
    "All four are looks of the one `modern-scroll-stack` item: install it once and set `layout` from the index.",
    "`variant` only changes colour (`default` or `vivid`), not the arrangement. The old `variant=\"fan\"` and `variant=\"stacked\"` are deprecated.",
  ],
  variants: [
    {
      id: "deck",
      group: "Layouts",
      label: "Deck",
      summary: "Every card locks at one spot; the ones already there shrink, dim and blur a little as the next settles over them.",
      bestFor: ["the familiar stacking-cards look", "a short sequence of three to six cards"],
      avoidIf: ["every buried card's title must stay readable"],
      traits: ["depth by scale and dim", "centred", "default layout"],
      item: "modern-scroll-stack",
      demo: "modern-scroll-stack",
      example: "Deck",
      props: { layout: "deck" },
      setProps: { layout: "deck" },
    },
    {
      id: "ledger",
      group: "Layouts",
      label: "Ledger",
      summary: "Each card pins a little lower than the last, so the label pill and icon of every buried card stay visible.",
      bestFor: ["a list where the titles must stay readable", "steps or phases that build on each other"],
      avoidIf: ["you want a compact pile"],
      traits: ["visible labels", "cardPeek sets the visible strip"],
      item: "modern-scroll-stack",
      demo: "modern-scroll-stack",
      example: "Ledger",
      props: { layout: "ledger" },
      setProps: { layout: "ledger" },
    },
    {
      id: "fan",
      group: "Layouts",
      label: "Fan",
      summary: "Cards rise flat and glide into a sideways cascade with a soft tilt, so earlier cards stay partly visible.",
      bestFor: ["a services section where every card should stay partly visible"],
      avoidIf: ["you want the cards piled in one spot"],
      traits: ["horizontal spread", "78px offset per card by default", "tilted resting angles"],
      item: "modern-scroll-stack",
      demo: "modern-scroll-stack",
      example: "Fan",
      props: { layout: "fan" },
      setProps: { layout: "fan" },
    },
    {
      id: "pile",
      group: "Layouts",
      label: "Pile",
      summary: "All cards lock at the centre on top of one another, each tilted so the layers peek out around the edges.",
      bestFor: ["a playful, colourful deck of cards"],
      avoidIf: ["you want the cards to stay visible side by side"],
      traits: ["centred pile", "distinct tilt per card", "coloured cards"],
      item: "modern-scroll-stack",
      demo: "modern-scroll-stack",
      example: "Pile",
      props: { layout: "pile" },
      setProps: { layout: "pile" },
    },
  ],
};
