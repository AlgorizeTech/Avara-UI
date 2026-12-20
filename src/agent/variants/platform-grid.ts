import type { PageVariants } from "./types";

/**
 * Platform Grid: five separate registry items, each its own board.
 * Claims come from src/app/docs/[framework]/platform-grid/page.mdx.
 */
export const platformGrid: PageVariants = {
  slug: "platform-grid",
  intro: "A feature-board section on a grid of tiles: a tile field with four featured cards, or a finished board of product mocks.",
  gotchas: ["Each board is its own item with its own data; install only the one the user picks."],
  variants: [
    {
      id: "tile-field",
      group: "Boards",
      label: "Tile field",
      summary: "Fifty-six icon tiles with four tilting feature cards that stay 2x2 as the grid narrows.",
      bestFor: ["a platform page with many integrations and a few headline features"],
      avoidIf: ["you want finished product mocks rather than a blank frame"],
      traits: ["icon tile grid", "four tilting feature cards", "you supply the card content"],
      item: "platform-grid",
      demo: "platform-grid",
      example: "Fifty-six cells, four features",
    },
    {
      id: "segments",
      group: "Boards",
      label: "Segments board",
      summary: "A rollout board with a live count-up figure, a pulsing dot map, a tag workspace and a form.",
      bestFor: ["a product page about audience segments or rollout"],
      avoidIf: ["you have no figures to show"],
      traits: ["count-up figure", "dot map", "editable tags", "reach meter"],
      item: "platform-grid-segments",
      demo: "platform-grid-segments",
      example: "Platform Grid Segments: A rollout board: live figure, dot map, workspace and a form.",
    },
    {
      id: "compose",
      group: "Boards",
      label: "Compose board",
      summary: "An AI writing assistant beside a live preview with comments and a flipping view counter.",
      bestFor: ["an AI writing or content tool"],
      avoidIf: ["your product is not about authoring content"],
      traits: ["AI suggestion", "live preview", "comments", "flip counter"],
      item: "platform-grid-compose",
      demo: "platform-grid-compose",
      example: "Platform Grid Compose: An AI writing assistant beside a live preview with comments.",
    },
    {
      id: "growth",
      group: "Proof and plans",
      label: "Growth board",
      summary: "A three-column bento of proof points with a like counter and a bar chart.",
      bestFor: ["showing growth and social proof in one block"],
      avoidIf: ["you need to compare plans"],
      traits: ["three-column bento", "flip counter", "hover bar chart"],
      item: "platform-grid-growth",
      demo: "platform-grid-growth",
      example: "Platform Grid Growth: A three-column bento of proof points.",
    },
    {
      id: "plans",
      group: "Proof and plans",
      label: "Plans board",
      summary: "Four cards for workspaces, reach, analytics and delivery, with an option picker that steps on a timer.",
      bestFor: ["presenting product capabilities or tiers as four cards"],
      avoidIf: ["you want no auto-advancing motion"],
      traits: ["four cards", "auto-stepping option picker", "click to take over"],
      item: "platform-grid-plans",
      demo: "platform-grid-plans",
      example: "Platform Grid Plans: Four cards: workspaces, reach, analytics and delivery.",
    },
  ],
};
