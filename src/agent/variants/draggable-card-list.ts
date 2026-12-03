import type { PageVariants } from "./types";

/**
 * Draggable card list: 2 designs of one registry item (`draggable-card-list`),
 * chosen with the `variant` prop. The page also ships a Motion build
 * (`draggable-card-list-motion`) that moves identically to the GSAP one. Claims
 * come from src/app/docs/[framework]/draggable-card-list/page.mdx.
 */
export const draggableCardList: PageVariants = {
  slug: "draggable-card-list",
  intro: "Spring-dragged cards with a keyboard-friendly grip, in two designs: rows in one tray, or separate cards with an icon. For columns, use `kanban-board`.",
  gotchas: [
    "Both are looks of the one `draggable-card-list` item: install it once and set `variant` from the index. A board with columns is a separate item, `kanban-board`.",
    "A Motion build (`draggable-card-list-motion`) is also published and behaves the same; use it only if the project already uses Motion rather than GSAP.",
  ],
  variants: [
    {
      id: "list",
      label: "List",
      summary: "Rows in one tray; the held row lifts out of the tray.",
      bestFor: ["a task list or backlog where rows are compact"],
      avoidIf: ["each item needs an icon and its own card"],
      traits: ["rows in a tray", "lift on drag", "arrow-key reorder"],
      item: "draggable-card-list",
      demo: "draggable-card-list",
      example: "List",
      props: {"variant": "list", "title": "This week", "subtitle": "Drag a row, or use the arrow keys on its grip."},
      setProps: {"variant": "list"},
    },
    {
      id: "cards",
      label: "Cards",
      summary: "Separate shadowed cards, each with a tinted icon chip, a badge and a grip.",
      bestFor: ["a roadmap or priority list where each item is a distinct card"],
      avoidIf: ["you want dense rows"],
      traits: ["separate cards", "icon chip", "tinted badge", "arrow-key reorder"],
      item: "draggable-card-list",
      demo: "draggable-card-list",
      example: "Cards",
      props: {"variant": "cards", "dragHandlePosition": "right"},
      setProps: {"variant": "cards"},
    },
  ],
};
