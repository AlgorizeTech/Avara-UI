import type { PageVariants } from "./types";

/**
 * Select: 2 skins of one registry item (`select`), chosen with the `variant`
 * prop. Search, groups and multi-select are props, so those examples are not
 * listed. Claims come from src/app/docs/[framework]/select/page.mdx.
 */
export const select: PageVariants = {
  slug: "select",
  intro: "A soft, animated select that replaces the native `<select>`: rich rows with logos and descriptions, optional search, groups and one-line multi-select chips, in two skins.",
  whenNot: [
    {
      use: "Input",
      slug: "input",
      reason: "for free-text entry rather than choosing from a list",
    },
  ],
  gotchas: [
    "Both are skins of the one `select` item: install it once and set `variant` from the index.",
    "Searchable, multiple and size (`sm`, `md`, `lg`) are props on every skin.",
  ],
  variants: [
    {
      id: "default",
      label: "Lifted",
      summary: "A white trigger lit by a soft shadow.",
      bestFor: ["a standalone field on a page or stage"],
      avoidIf: ["it sits inside a white card (use the well skin)"],
      traits: ["card surface", "soft shadow"],
      item: "select",
      demo: "select",
      example: "Select",
      props: { mode: "default" },
      generalItem: true,
    },
    {
      id: "well",
      label: "Well",
      summary: "A soft gray well for fields inside a card or form.",
      bestFor: ["forms, dialogs and toolbars on a white card"],
      avoidIf: ["it sits directly on the page ground"],
      traits: ["gray well", "no border"],
      item: "select",
      demo: "select",
      example: "In a card",
      props: { mode: "card" },
      setProps: { variant: "well" },
      generalItem: true,
    },
  ],
};
