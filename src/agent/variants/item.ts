import type { PageVariants } from "./types";

/**
 * Item: 4 compositions of one registry item (`item`), built from the same
 * parts. Claims come from src/app/docs/[framework]/item/page.mdx.
 */
export const item: PageVariants = {
  slug: "item",
  intro: "A set of parts for list rows and tiles: media, title, description, a note and actions, with a gliding hover pill and a soft blur entrance.",
  gotchas: [
    "All four are compositions of the one `item` item: install it once and arrange the parts.",
    "`onClick` or `href` makes the whole row the target. Keep buttons inside `ItemActions` only.",
  ],
  variants: [
    {
      id: "list",
      group: "Rows",
      label: "List",
      summary: "People or activity rows on one soft white tray, with a face, a presence dot, a note and a round action.",
      bestFor: ["member lists", "activity and notification feeds"],
      avoidIf: ["you want stacked tiles in a grid"],
      traits: ["tray surface", "gliding hover pill", "avatar with initials fallback"],
      item: "item",
      demo: "item",
      example: "List",
      props: { example: "team" },
      setProps: { example: "team" },
    },
    {
      id: "settings",
      group: "Rows",
      label: "Settings",
      summary: "Icon rows that act as links, with a trailing value and a chevron.",
      bestFor: ["settings pages", "menus that lead to sub-pages"],
      avoidIf: ["rows carry their own buttons and nothing else"],
      traits: ["whole row clickable", "icon wells", "trailing value"],
      item: "item",
      demo: "item",
      example: "Settings",
      props: { example: "settings" },
      setProps: { example: "settings" },
    },
    {
      id: "cards",
      group: "Tiles and pickers",
      label: "Cards",
      summary: "Vertical lit tiles with the action pinned to the bottom, ready for a grid.",
      bestFor: ["integrations", "feature tiles"],
      avoidIf: ["you want a compact list row"],
      traits: ["orientation vertical", "card surface", "pinned action"],
      item: "item",
      demo: "item",
      example: "Cards",
      props: { example: "integrations" },
      setProps: { example: "integrations" },
    },
    {
      id: "choices",
      group: "Tiles and pickers",
      label: "Choices",
      summary: "Selectable soft gray rows that mark the current choice.",
      bestFor: ["plan pickers", "single choice lists"],
      avoidIf: ["you need a native radio group"],
      traits: ["well variant", "selected state", "check on select"],
      item: "item",
      demo: "item",
      example: "Choices",
      props: { example: "plans" },
      setProps: { example: "plans" },
    },
  ],
};
