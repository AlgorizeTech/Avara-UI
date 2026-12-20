import type { PageVariants } from "./types";

/**
 * Hover Peek: two separate registry items (`hover-peek`, `hover-peek-popup`).
 * Claims come from src/app/docs/[framework]/hover-peek/page.mdx.
 */
export const hoverPeek: PageVariants = {
  slug: "hover-peek",
  intro: "An editorial statement where hovering a bold phrase reveals something: a deck of photos or a small panel.",
  gotchas: [
    "`hover-peek` and `hover-peek-popup` are separate items; install only the one the user picks.",
    "The popup's panel content (newsletter form, contact form, chatbot) is a child you pick, not a variant of the item.",
  ],
  variants: [
    {
      id: "photo-deck",
      label: "Photo deck",
      summary: "Hovering a bold phrase piles a tilted deck of photos in under the cursor.",
      bestFor: ["a brand philosophy or case study intro with strong photography"],
      avoidIf: ["you have no images for each phrase"],
      traits: ["statement typography", "tilted photo deck", "needs images"],
      item: "hover-peek",
      demo: "hover-peek",
      example: "Hover Peek Section",
      props: { example: "deck" },
    },
    {
      id: "popup",
      label: "Popup panel",
      summary: "Hovering, tapping or tabbing to a phrase blurs open a panel: a sign-up, a contact form or a small chatbot.",
      bestFor: ["a quiet call to action inside a sentence"],
      avoidIf: ["you want photography to carry the section"],
      traits: ["newsletter, contact or chat panel", "keyboard and touch friendly", "built on the Popover"],
      item: "hover-peek-popup",
      demo: "hover-peek",
      example: "Hover Peek Popup: newsletter",
      props: { example: "newsletter" },
    },
  ],
};
