import type { PageVariants } from "./types";

/**
 * Designs toolkit: 2 boards, each its own registry item (`designs-toolkit-grid`,
 * `roadmap-board`). The old `designs-toolkit` item with `variant` still works but installs
 * both. The "Clean Grid" example is the same grid with another preset and the dashed
 * lines turned off, so it is not listed. Claims come from
 * src/app/docs/[framework]/designs-toolkit/page.mdx.
 */
export const designsToolkit: PageVariants = {
  slug: "designs-toolkit",
  intro: "A pinned resource toolkit in the style of a studio moodboard: cards with glossy 3D pushpins, brand badges and bold numbering, in two layouts: a pinned corkboard grid or a winding roadmap.",
  gotchas: [
    "Each board is its own item (`designs-toolkit-grid` renders `DesignsToolkitGrid`, `roadmap-board` renders `RoadmapBoard`): install only the one the user picks.",
    "The grid takes `showDashedLine` and `showGrid`; the dashed connecting lines can be turned off without choosing another design. The roadmap takes `footerNote` and fits five cards.",
  ],
  variants: [
    {
      id: "corkboard",
      label: "Pinned corkboard grid",
      summary: "A staggered grid of pinned cards, with dashed paths joining them and an optional ruled grid behind.",
      bestFor: ["a curated list of tools, resources or features presented like a moodboard"],
      avoidIf: ["the items form a sequence that should read as a journey"],
      traits: ["staggered columns", "3D pushpins", "optional dashed connecting lines", "default look"],
      item: "designs-toolkit-grid",
      demo: "designs-toolkit",
      example: "Pinned toolkit corkboard",
      props: { preset: "creative", showDashedLine: true, showGrid: true, interactive: true },
    },
    {
      id: "roadmap",
      label: "Winding roadmap pathway",
      summary: "The cards follow an alternating winding S-curve path, with optional ruled lines across the board.",
      bestFor: ["steps, milestones or a process that should read as a path"],
      avoidIf: ["the items are an unordered collection"],
      traits: ["alternating S-curve path", "optional ruled lines"],
      item: "roadmap-board",
      demo: "designs-toolkit",
      example: "Winding Roadmap Pathway",
      props: { variant: "roadmap", showDashedLine: true, showLines: true, interactive: true },
    },
  ],
};
