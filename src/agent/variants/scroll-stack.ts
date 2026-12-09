import type { PageVariants } from "./types";

/**
 * Scroll stack: 4 stacks, each its own registry item (the horizontal items are no longer on the page). Claims come from
 * src/app/docs/[framework]/scroll-stack/page.mdx and the registry
 * descriptions. The two "Pinned left / right" examples are one design (a
 * `stickySide` prop), so only one is listed.
 */
export const scrollStack: PageVariants = {
  slug: "scroll-stack",
  intro:
    "Scroll-driven card layouts built on GSAP ScrollTrigger: cards that stack, fan out or pin beside a column as the visitor scrolls. Four stacks, each a different structure.",
  whenNot: [
    {
      use: "Modern Scroll Stack",
      slug: "modern-scroll-stack",
      reason: "for a service-card stack with a different look",
    },
  ],
  gotchas: [
    "Each layout is its own registry item: install only the chosen one, not the whole page.",
    "Install the GSAP build. A Motion build exists for some layouts; never install both builds of one layout.",
  ],
  variants: [
    {
      id: "fan-stack",
      group: "Cards that stack",
      label: "Fan stack",
      summary: "Three numbered steps dealt from one pile into a tilted cascade as the stack scrolls into view.",
      bestFor: ["a short numbered sequence: steps, phases, a three-part system"],
      avoidIf: ["you have many steps or long copy per step (it suits a short sequence)"],
      traits: ["GSAP", "numbered cards", "tilted cascade", "photo can hang off a card edge"],
      item: "fan-stack",
      demo: "fan-stack",
      example: "Fan stack",
    },
    {
      id: "scroll-stack",
      group: "Cards that stack",
      label: "Scroll stack: stack",
      summary: "Cards stick to the viewport and the next slides up over them, offset by a pixel gap so titles stay readable.",
      bestFor: ["step-by-step feature walkthroughs with a product mock beside each card"],
      avoidIf: ["each step needs a different kind of content (the sticky stack takes lists, images and splits)"],
      traits: ["scroll-scrubbed", "adjustable card gap", "content well on the right"],
      item: "scroll-stack",
      demo: "scroll-stack",
      example: "Stack",
      props: { layout: "stack" },
    },
    {
      id: "scroll-stack-deck",
      group: "Cards that stack",
      label: "Scroll stack: deck",
      summary: "Every card pins at the same spot; buried cards shrink, lift, dim and blur so the stack reads as depth.",
      bestFor: ["a few strong cards where depth matters more than seeing every title"],
      avoidIf: ["earlier titles must stay visible (use the stack layout)"],
      traits: ["scroll-scrubbed", "blur and depth", "same pin point"],
      item: "scroll-stack",
      demo: "scroll-stack",
      example: "Deck",
      props: { layout: "deck" },
    },
    {
      id: "scroll-stack-pile",
      group: "Cards that stack",
      label: "Scroll stack: pile",
      summary: "Like the deck, but each buried card also tilts a few degrees, like papers dropped on a desk.",
      bestFor: ["a relaxed, tactile feel for case studies or notes"],
      avoidIf: ["the page needs a strict, aligned look"],
      traits: ["scroll-scrubbed", "alternating tilt", "same pin point"],
      item: "scroll-stack",
      demo: "scroll-stack",
      example: "Pile",
      props: { layout: "pile" },
    },
    {
      id: "sticky-stack",
      group: "Pinned and sliding",
      label: "Sticky scroll stack",
      summary: "A headed section where each card sticks and the next overlaps it; a card body can be a list, image, split or custom.",
      bestFor: ["feature sections with varied content per step"],
      avoidIf: ["every step looks the same (the plain scroll stack is simpler)"],
      traits: ["GSAP", "headed section", "list, image, split or custom bodies", "tunable scale and offset"],
      item: "sticky-scroll-stack",
      demo: "sticky-scroll-stack",
      example: "Sticky stack",
      props: { headerMode: "text-button" },
    },
    {
      id: "split-stack",
      group: "Pinned and sliding",
      label: "Split scroll stack",
      summary: "Two columns: one column pins while the cards stack and advance in the other; it pins left or right.",
      bestFor: ["feature tours that pair narrative with visuals"],
      avoidIf: ["you want a single full-width column"],
      traits: ["GSAP", "two columns", "pinned side (left or right)"],
      item: "split-scroll-stack",
      demo: "split-scroll-stack",
      example: "Pinned right",
      props: { stickySide: "right" },
    },
  ],
};
