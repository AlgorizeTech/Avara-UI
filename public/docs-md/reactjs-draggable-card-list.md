---
title: "Shadcn Draggable Card List"
description: "A drag-to-reorder list of rows or cards, with spring dragging and a keyboard-friendly grip, in a GSAP and a Motion build. Shadcn/ui with GSAP and Motion builds."
url: https://avaraui.com/docs/nextjs/draggable-card-list
---

# Shadcn Draggable Card List

A list of rows or cards you reorder by dragging, with spring dragging and a keyboard-friendly grip. For columns, see [Kanban Board](https://avaraui.com/docs/reactjs/kanban-board).

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/draggable-card-list.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/draggable-card-list
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/draggable-card-list-motion.json
```

## List

Rows in one tray. The row you hold lifts out of the tray while the others glide aside.

- `variant="list"` keeps the rows in one tray; `cards` gives each item its own card.

```tsx
import DraggableCardList, { type DraggableCardItem } from "@/components/custom/draggable-card-list";
import { DatabaseIcon, GaugeIcon, LayersIcon, ShieldCheckIcon } from "@/components/custom/ui/animated-icons";

const items: DraggableCardItem[] = [
  {
    id: "1",
    title: "System performance audit",
    description: "Split the bundle, bring LCP under 0.8 s and drop unused assets.",
    date: "Aug 30",
    badge: "Performance",
    hue: 70,
    icon: <GaugeIcon className="size-5" />,
  },
  {
    id: "2",
    title: "Security vulnerability patch",
    description: "Upgrade dependencies, sanitise input and rotate API tokens.",
    date: "Aug 31",
    badge: "Security",
    hue: 160,
    icon: <ShieldCheckIcon className="size-5" />,
  },
  {
    id: "3",
    title: "Component library release",
    description: "Publish 2.4 with dark mode tokens and accessible roles.",
    date: "Sep 2",
    badge: "Library",
    hue: 295,
    icon: <LayersIcon className="size-5" />,
  },
  {
    id: "4",
    title: "Database schema migration",
    description: "Run the zero-downtime index build and partition the events table.",
    date: "Sep 4",
    badge: "Database",
    hue: 250,
    icon: <DatabaseIcon className="size-5" />,
    linkText: "View migration plan",
    linkUrl: "#",
  },
];

export default function Backlog() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <DraggableCardList
        items={items}
        variant="list"
        title="This week"
        subtitle="Drag a row, or use the arrow keys on its grip."
        onReorder={(next) => console.log(next.map((i) => i.id))}
      />
    </div>
  );
}
```

## Cards

Separate shadowed cards, each with a tinted icon chip, a badge and a grip on the right.

- `icon` on an item fills the chip; `hue` tints it and its badge.
- `dragHandlePosition="right"` moves the grip to the other side.

```tsx
import DraggableCardList, { type DraggableCardItem } from "@/components/custom/draggable-card-list";
import { DatabaseIcon, GaugeIcon, LayersIcon, ShieldCheckIcon } from "@/components/custom/ui/animated-icons";

const items: DraggableCardItem[] = [
  {
    id: "1",
    title: "System performance audit",
    description: "Split the bundle, bring LCP under 0.8 s and drop unused assets.",
    date: "Aug 30",
    badge: "Performance",
    hue: 70,
    icon: <GaugeIcon className="size-5" />,
  },
  {
    id: "2",
    title: "Security vulnerability patch",
    description: "Upgrade dependencies, sanitise input and rotate API tokens.",
    date: "Aug 31",
    badge: "Security",
    hue: 160,
    icon: <ShieldCheckIcon className="size-5" />,
  },
  {
    id: "3",
    title: "Component library release",
    description: "Publish 2.4 with dark mode tokens and accessible roles.",
    date: "Sep 2",
    badge: "Library",
    hue: 295,
    icon: <LayersIcon className="size-5" />,
  },
  {
    id: "4",
    title: "Database schema migration",
    description: "Run the zero-downtime index build and partition the events table.",
    date: "Sep 4",
    badge: "Database",
    hue: 250,
    icon: <DatabaseIcon className="size-5" />,
    linkText: "View migration plan",
    linkUrl: "#",
  },
];

export default function Roadmap() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <DraggableCardList items={items} variant="cards" dragHandlePosition="right" />
    </div>
  );
}
```

## About Shadcn Draggable Card List

**What it is.** `DraggableCardList` is a drag-to-reorder list in two designs: `list` (rows in one tray) and `cards` (separate cards with an icon chip). Cards carry a title, a note, a date, a badge and a link, and report the new order through `onReorder`.

**How it is built.** It ships as a GSAP build (the default) and a Motion build on `Reorder`. Both lift the held card, swap neighbours when it passes their middle and spring it home on release. A mouse or pen drags from anywhere on a card; a finger drags by the grip so the page still scrolls. The grip is a button: Arrow Up and Arrow Down move the item and a live region announces the new position.

**When to use it.** Task backlogs, priority queues and roadmaps where people order multi-line items. Use [Kanban Board](https://avaraui.com/docs/reactjs/kanban-board) when items also move between stages.

## For AI agents

**When to use**

- A list where people set the order of rich items: tasks, priorities, roadmap steps

**When not to use**

- Cards that move between columns: use [Kanban Board](https://avaraui.com/docs/reactjs/kanban-board)
- Sorting a table by column: use [Table](https://avaraui.com/docs/reactjs/table)
- A static ordered list: use [Animated List](https://avaraui.com/docs/reactjs/animated-list)

**Agent notes**

- Default export and named `DraggableCardList`, with types `DraggableCardItem` and `DraggableCardListProps`, from `@/components/custom/draggable-card-list`. The Motion build installs as `draggable-card-list-motion`; install one
- It holds its own order and reports it through `onReorder`. Pass a new `items` array to reset it. `variant` defaults to `"list"`
- Items: `{ id, title, description?, date?, badge?, hue?, icon?, linkText?, linkUrl? }`. `hue` is 0 to 360; without it the colour comes from the badge, so it stays the same
- Keyboard: focus the grip and press Arrow Up or Arrow Down
- Honours `prefers-reduced-motion`

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/draggable-card-list

**When to use it.** Spring-dragged cards with a keyboard-friendly grip, in two designs: rows in one tray, or separate cards with an icon. For columns, use `kanban-board`.

**Gotchas:**

- Both are looks of the one `draggable-card-list` item: install it once and set `variant` from the index. A board with columns is a separate item, `kanban-board`.
- A Motion build (`draggable-card-list-motion`) is also published and behaves the same; use it only if the project already uses Motion rather than GSAP.

### The 2 variants

1. **List** (`list`): Rows in one tray; the held row lifts out of the tray.
   - Live: https://avaraui.com/view/draggable-card-list/list
   - Best for: a task list or backlog where rows are compact
   - Avoid if: each item needs an icon and its own card
   - Traits: rows in a tray, lift on drag, arrow-key reorder
   - Install: `npx shadcn@latest add @avara-ui/draggable-card-list`
   - Set these props: `{"variant":"list"}`
   - Docs: https://avaraui.com/docs/nextjs/draggable-card-list#list
2. **Cards** (`cards`): Separate shadowed cards, each with a tinted icon chip, a badge and a grip.
   - Live: https://avaraui.com/view/draggable-card-list/cards
   - Best for: a roadmap or priority list where each item is a distinct card
   - Avoid if: you want dense rows
   - Traits: separate cards, icon chip, tinted badge, arrow-key reorder
   - Install: `npx shadcn@latest add @avara-ui/draggable-card-list`
   - Set these props: `{"variant":"cards"}`
   - Docs: https://avaraui.com/docs/nextjs/draggable-card-list#cards

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `DraggableCardList` | `items` | `DraggableCardItem[]` | four sample tasks | The items, in order. |
| `DraggableCardList` | `variant` | `<code>"list" \| "cards"` | `"list"` | Rows in one tray, or separate cards. |
| `DraggableCardList` | `onReorder` | `(items) => void` | - | Called with the new order after each move. |
| `DraggableCardList` | `title / subtitle` | `string` | - | Heading above the list. |
| `DraggableCardList` | `dragHandlePosition` | `<code>"left" \| "right"` | `"left"` | Side of the grip. |
| `DraggableCardList` | `enableBadges` | `boolean` | `true` | Show the badge chips. |
| `DraggableCardList` | `className / cardClassName` | `string` | - | Classes for the list and for each card. |

## Works with other components

- Put a `list` inside a [Card](https://avaraui.com/docs/reactjs/card) or a [Drawer](https://avaraui.com/docs/reactjs/drawer) for a settings panel.
- Show progress through the tasks with [Counter](https://avaraui.com/docs/reactjs/counter) (`circular`).
- Use [Animated List](https://avaraui.com/docs/reactjs/animated-list) when the order is fixed and items only arrive.

## How do I get the new order after a drag?

Pass `onReorder`. It receives the whole array in its new order after every move, so you can save it. The component keeps the order itself, so you do not have to feed it back.

## Can I reorder with the keyboard?

Yes. Tab to an item's grip and press Arrow Up or Arrow Down. The item glides into place and a screen reader hears its new position.

## Does dragging work on touch screens?

Yes, by the grip. A finger on the body of a card scrolls the page, and a finger on the grip drags the card. A mouse or a pen can drag from anywhere on the card.

## How do I change the colours of badges and icons?

Set `hue` (0 to 360) on an item. It tints the badge and the icon chip in light and dark mode. Without it the hue comes from the badge text, so a label keeps its colour.

## What is the difference between the GSAP and Motion builds?

They look and move the same. Install `draggable-card-list` for the GSAP build or `draggable-card-list-motion` for the Motion one, whichever your project already uses; one item never ships both.

---

Live previews and every example: https://avaraui.com/docs/nextjs/draggable-card-list
