---
title: "Shadcn Platform Grid"
description: "Shadcn Platform Grid. A hairline feature grid of icon tiles and larger 2×2 feature cards, with a wave entrance on scroll."
url: https://avaraui.com/docs/nextjs/platform-grid
---

# Shadcn Platform Grid

A hairline grid of product tiles and 2×2 features, with a pointer spotlight.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/platform-grid-plans.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/platform-grid-plans
```

## Platform Grid Plans: Four cards: workspaces, reach, analytics and delivery.

The option picker steps on a timer; click one to take over.

```tsx
"use client";

import { PlatformGridPlans } from "@/components/custom/blocks/PlatformGridPlansBlock";

export default function PlatformGridPlansDemo() {
  return <PlatformGridPlans />;
}
```

## About Shadcn Platform Grid

**What it is.** Everything a product offers as one hairline grid: small tiles with an icon and a name, and a few 2×2 features that show a piece of the product on a tilting card. The tiles rise in as a wave from the centre when the section scrolls into view, then a soft spotlight follows the pointer.

**How it is built.** It is built on [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card) for the feature cards, and platform marks come from the library's `icons` item. Everything else is Tailwind with theme tokens and no animation library. The spotlight is two CSS variables written to the grid element, so moving the mouse never re-renders the tiles. Reduced motion skips the wave and the spotlight.

**Showcase siblings.** Four more items share this page, each a bento of live-looking cards with its own layout: `platform-grid-segments`, `platform-grid-compose`, `platform-grid-growth` and `platform-grid-plans`. They are plain CSS and Web Animations with no animation library, follow light and dark through the nearest `.dark`, and take only `className` and the usual div props; their copy lives in the component, so edit it there.

**When to use it.** Use it for an integrations or "works with" section, a feature catalogue or a tools directory. Cells are named parts (`Tile`, `Feature`, plus `Mock` and `Pill` for a feature's card). Tiles with an `href` are real links.

## For AI agents

**When to use**

- An integrations, platforms or tools catalogue on a landing page
- A feature grid that mixes small tiles with a few highlighted features

**When not to use**

- A bento layout of mixed marketing cards: use [Bento Showcase](https://avaraui.com/docs/nextjs/bento-showcase)
- A flow from sources to results: use [Data Flow](https://avaraui.com/docs/nextjs/data-flow)

**Agent notes**

- Import `{ PlatformGrid }` and its `Tile` and `Feature` parts from `@/components/custom/blocks/PlatformGridBlock`. `heading` is required.
- Order the children for the widest layout. The grid uses `grid-auto-flow: dense` and sorts narrower layouts itself.
- `accent` colours the spotlight and hovered icons; `reveal` and `fadeEdges` tune the entrance and edges.
- Four showcase siblings live on this page: ask which look the user wants, then install only that item. `platform-grid-segments` (rollout board with a map), `platform-grid-compose` (AI assistant and live preview), `platform-grid-growth` (three-column proof points), `platform-grid-plans` (four-card feature bento). Each exports `PlatformGrid<Name>` from `@/components/custom/blocks/PlatformGrid<Name>Block` and takes only `className`.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/platform-grid

**When to use it.** A feature-board section on a grid of tiles: a tile field with four featured cards, or a finished board of product mocks.

**Gotchas:**

- Each board is its own item with its own data; install only the one the user picks.

### The 5 variants

1. **Tile field** (`tile-field`): Fifty-six icon tiles with four tilting feature cards that stay 2x2 as the grid narrows.
   - Live: https://avaraui.com/view/platform-grid/tile-field
   - Best for: a platform page with many integrations and a few headline features
   - Avoid if: you want finished product mocks rather than a blank frame
   - Traits: icon tile grid, four tilting feature cards, you supply the card content
   - Install: `npx shadcn@latest add @avara-ui/platform-grid`
   - Docs: https://avaraui.com/docs/nextjs/platform-grid#fifty-six-cells-four-features
2. **Segments board** (`segments`): A rollout board with a live count-up figure, a pulsing dot map, a tag workspace and a form.
   - Live: https://avaraui.com/view/platform-grid/segments
   - Best for: a product page about audience segments or rollout
   - Avoid if: you have no figures to show
   - Traits: count-up figure, dot map, editable tags, reach meter
   - Install: `npx shadcn@latest add @avara-ui/platform-grid-segments`
   - Docs: https://avaraui.com/docs/nextjs/platform-grid#platform-grid-segments-a-rollout-board-live-figure-dot-map-workspace-and-a-form
3. **Compose board** (`compose`): An AI writing assistant beside a live preview with comments and a flipping view counter.
   - Live: https://avaraui.com/view/platform-grid/compose
   - Best for: an AI writing or content tool
   - Avoid if: your product is not about authoring content
   - Traits: AI suggestion, live preview, comments, flip counter
   - Install: `npx shadcn@latest add @avara-ui/platform-grid-compose`
   - Docs: https://avaraui.com/docs/nextjs/platform-grid#platform-grid-compose-an-ai-writing-assistant-beside-a-live-preview-with-comments
4. **Growth board** (`growth`): A three-column bento of proof points with a like counter and a bar chart.
   - Live: https://avaraui.com/view/platform-grid/growth
   - Best for: showing growth and social proof in one block
   - Avoid if: you need to compare plans
   - Traits: three-column bento, flip counter, hover bar chart
   - Install: `npx shadcn@latest add @avara-ui/platform-grid-growth`
   - Docs: https://avaraui.com/docs/nextjs/platform-grid#platform-grid-growth-a-three-column-bento-of-proof-points
5. **Plans board** (`plans`): Four cards for workspaces, reach, analytics and delivery, with an option picker that steps on a timer.
   - Live: https://avaraui.com/view/platform-grid/plans
   - Best for: presenting product capabilities or tiers as four cards
   - Avoid if: you want no auto-advancing motion
   - Traits: four cards, auto-stepping option picker, click to take over
   - Install: `npx shadcn@latest add @avara-ui/platform-grid-plans`
   - Docs: https://avaraui.com/docs/nextjs/platform-grid#platform-grid-plans-four-cards-workspaces-reach-analytics-and-delivery

## Props Reference

### PlatformGrid

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | — | The headline; use `<br />` for a deliberate break. |
| `eyebrow` | `ReactNode` | — | Small tracked line above the headline. |
| `intro` | `ReactNode` | — | Paragraph under the headline. |
| `accent` | `string` | theme primary | Colour of hovered icons, accent pills and the spotlight. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the wave plays. |
| `fadeEdges` | `boolean` | `true` | Mask the outer columns from `lg` up. |
| `children` | `ReactNode` | — | Any number of `Tile` and `Feature` parts, in the order you want at the widest layout. |

### PlatformGrid.Tile and PlatformGrid.Feature

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | — | Any icon; sized to 18px in a tile, 20px in a feature. |
| `label` | `string` | — | The name. |
| `href` | `string` | — | Render as a link. |
| `linkComponent` | `ElementType` | `"a"` | Your router's Link, used when `href` is set. |
| `children` | `ReactNode` | — | Feature only: what sits on the tilting card. |

### PlatformGrid.Mock and PlatformGrid.Pill

`Mock` is a small white card with a little padding and a vertical gap between its children. `Pill` takes a `tone` — `"ink"` (default, solid black), `"accent"` (the primary colour) or `"soft"` (a grey chip) — and both accept `className`.

### PlatformGridSegments, PlatformGridCompose, PlatformGridGrowth and PlatformGridPlans

Each takes `className` and any other `div` attribute. The copy, figures and faces are written in the component file, so change them there.

## Works with other components

- Pair with [Data Flow](https://avaraui.com/docs/nextjs/data-flow) to show how the platforms connect.
- Use [Bento Showcase](https://avaraui.com/docs/nextjs/bento-showcase) for a looser marketing grid.
- Its feature cards are [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card).

## How the grid packs

The grid is `grid-auto-flow: dense`: cells are placed in source order into the first slot they fit, and a 2×2 feature that will not fit on the current row is held until it does while smaller tiles fill in behind it. At eight columns the example's features land in the middle because they are listed after the second tile of the second row; at four columns they simply pack where they fit. Order your children for the widest layout and let the narrower ones sort themselves out.

Every tile is `aspect-square`, so a feature spanning two columns is exactly two tiles tall and the rows stay even. Hairlines are drawn as each tile's right and bottom border, with the grid supplying the top and left edge, so there is one line between any two cells and never a double.

## Why is every tile square?

Every tile is `aspect-square`, so a feature spanning two columns is exactly two tiles tall and the rows stay even.

## Which Platform Grid do I install?

Install `platform-grid` for a hairline wall of tiles. Install `platform-grid-segments`, `-compose`, `-growth` or `-plans` for a bento of cards, matching the layout you want.

## How do the showcase items handle dark mode?

They read the nearest `.dark` ancestor, so the shadcn dark-mode switch restyles them.

## Can tiles be links?

Yes. A tile with an `href` is a real link with a visible focus state, and hover and focus share one treatment.

## What does reduced motion change?

The entrance wave and the pointer spotlight are skipped.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/platform-grid
