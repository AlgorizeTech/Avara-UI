import type { PageVariants } from "./types";

/**
 * Card Stack: two decks, each its own registry item (`card-stack`, `card-fan`), each with a
 * GSAP and a Motion build. Claims come from src/app/docs/[framework]/card-stack/page.mdx.
 */
export const cardStack: PageVariants = {
  slug: "card-stack",
  intro: "A deck of cards the user steps through: a layered swipe deck, or a looping fan of three that moves on by itself.",
  whenNot: [
    {
      use: "Memories Card",
      slug: "memories-card",
      reason: "for a photo deck with 3D pointer tilt",
    },
    {
      use: "Scroll Stack",
      slug: "scroll-stack",
      reason: "for cards that stack as the page scrolls",
    },
  ],
  gotchas: [
    "Each deck is its own item: install only the one the user picks. `layout=\"fan\"` on `CardStack` still works but is deprecated and installs the fan too.",
    "The GSAP and Motion builds install to the same path, so add only one build of each deck.",
    "Cards are about 210px tall and clip overflow, so keep custom `renderCard` content short.",
  ],
  variants: [
    {
      id: "swipe-deck",
      label: "Swipe deck",
      summary: "Cards pile up behind the front one; drag it away or step with the arrows, optionally looping.",
      bestFor: ["onboarding decks, notification stacks and card reviews"],
      avoidIf: ["you want a looping showcase that advances by itself"],
      traits: ["swipe to discard", "arrow buttons", "finite or looping"],
      item: "card-stack",
      demo: "card-stack",
      example: "Swipe to Discard",
    },
    {
      id: "card-fan",
      label: "Card fan",
      summary: "Three cards at once, the front one large between two tilted ones; it loops and advances by itself.",
      bestFor: ["a looping showcase of a few products, apps or features"],
      avoidIf: ["people must discard cards one by one"],
      traits: ["three visible cards", "autoplay, pauses on hover", "always loops"],
      item: "card-fan",
      demo: "card-stack",
      example: "Fan Loop",
      props: { example: "fan" },
    },
  ],
};
