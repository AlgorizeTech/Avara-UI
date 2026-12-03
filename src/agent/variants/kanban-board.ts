import type { PageVariants } from "./types";

/**
 * Kanban board: one design (`kanban-board`). The page also ships a Motion build
 * (`kanban-board-motion`) that moves identically to the GSAP one. Claims come
 * from src/app/docs/[framework]/kanban-board/page.mdx.
 */
export const kanbanBoard: PageVariants = {
  slug: "kanban-board",
  intro: "A Kanban board: columns of cards you drag within a column or onto another one, with a keyboard-friendly grip.",
  gotchas: [
    "A Motion build (`kanban-board-motion`) is also published and behaves the same; use it only if the project already uses Motion rather than GSAP.",
  ],
  variants: [
    {
      id: "board",
      label: "Board",
      summary: "Columns of cards; drag a card within a column or onto another one.",
      bestFor: ["a kanban or status board where items move between stages"],
      avoidIf: ["there is one flat list with no stages: use `draggable-card-list`"],
      traits: ["columns", "move between columns", "lifted copy while held", "arrow-key move"],
      item: "kanban-board",
      demo: "kanban-board",
      example: "Board",
      props: {"title": "Sprint board", "subtitle": "Drag a card to another column, or use the arrow keys on its grip."},
      setProps: {},
    },
  ],
};
