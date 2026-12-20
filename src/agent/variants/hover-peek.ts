import type { PageVariants } from "./types";

/**
 * Hover Peek: four separate registry items (`hover-peek`, `hover-peek-newsletter`, `hover-peek-contact`, `hover-peek-chat`).
 * Claims come from src/app/docs/[framework]/hover-peek/page.mdx.
 */
export const hoverPeek: PageVariants = {
  slug: "hover-peek",
  intro: "An editorial statement where hovering a bold phrase reveals something: a deck of photos or a small panel.",
  gotchas: [
    "Each design is its own item (`hover-peek`, `hover-peek-newsletter`, `hover-peek-contact`, `hover-peek-chat`); install only the one the user picks.",
    "Each popup item ships its own panel, and a panel can still be swapped for any node in `popups[].content`.",
  ],
  variants: [
    {
      id: "photo-deck",
      group: "Photos or sign-up",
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
      id: "newsletter",
      group: "Photos or sign-up",
      label: "Newsletter popup",
      summary: "Hovering, tapping or tabbing to a phrase blurs open a newsletter sign-up panel.",
      bestFor: ["a quiet sign-up inside a sentence"],
      avoidIf: ["you want photography to carry the section"],
      traits: ["keyboard and touch friendly", "built on the Popover", "email field"],
      item: "hover-peek-newsletter",
      demo: "hover-peek",
      example: "Hover Peek Popup: newsletter",
      props: { example: "newsletter" },
    },
    {
      id: "contact",
      group: "Talk to us",
      label: "Contact popup",
      summary: "Hovering, tapping or tabbing to a phrase blurs open a message form with channel logos.",
      bestFor: ["a low-key way to start a conversation"],
      avoidIf: ["you want photography to carry the section"],
      traits: ["keyboard and touch friendly", "built on the Popover", "message form"],
      item: "hover-peek-contact",
      demo: "hover-peek",
      example: "Hover Peek Popup: contact",
      props: { example: "contact" },
    },
    {
      id: "chat",
      group: "Talk to us",
      label: "Chat popup",
      summary: "Hovering, tapping or tabbing to a phrase blurs open a small chatbot with starter questions.",
      bestFor: ["an assistant prompt inside a sentence"],
      avoidIf: ["you want photography to carry the section"],
      traits: ["keyboard and touch friendly", "built on the Popover", "typing state"],
      item: "hover-peek-chat",
      demo: "hover-peek",
      example: "Hover Peek Popup: chatbot",
      props: { example: "chat" },
    },
  ],
};
