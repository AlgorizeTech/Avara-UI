---
title: "Shadcn Masonry Grid"
description: "Shadcn Masonry Grid. A filterable photo and note wall with a sliding category pill and blur-in tiles, plus the bare `MasonryGrid` layout for your own tiles."
url: https://avaraui.com/docs/nextjs/masonry-grid
---

# Shadcn Masonry Grid

A filterable photo and note wall with a sliding category pill and blur-in tiles, plus the bare `MasonryGrid` layout for your own tiles.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/masonry-grid.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/masonry-grid
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/masonry-grid-motion.json
```

## Filterable gallery

Photo tiles reserve their space from `ratio`, so nothing shifts while images load. Hover a photo for its caption.

- `items` are `MasonryItem`s: an `image` makes a photo tile, a `body` makes a note tile. The filter is built from their `category` values.

```tsx
"use client";

import { MasonryGallery, type MasonryItem } from "@/components/custom/blocks/MasonryGridBlock";

const items: MasonryItem[] = [
  { id: "1", category: "Water", title: "Alpine lake", subtitle: "Dolomites, Italy", ratio: 0.8, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg" },
  { id: "2", category: "Mountains", title: "First light on the ridge", subtitle: "Patagonia, Chile", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg" },
  { id: "3", category: "Forest", title: "Why we walk in the mist", subtitle: "Field notes", body: "Fog flattens a forest into layers. Slow down and the distance starts to read like depth.", href: "#" },
  { id: "4", category: "Water", title: "Emerald stream", subtitle: "Banff, Canada", ratio: 1, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg" },
  { id: "5", category: "Forest", title: "Misty forest", subtitle: "Oregon, USA", ratio: 0.75, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg" },
  { id: "6", category: "Mountains", title: "River valley", subtitle: "Alberta, Canada", ratio: 1.5, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg" },
  { id: "7", category: "Water", title: "Reading a river", subtitle: "Field notes", body: "Where the surface goes glassy, the channel is deep. Where it ripples, the bed is close.", href: "#" },
  { id: "8", category: "Forest", title: "Autumn path", subtitle: "Vermont, USA", ratio: 1, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg" },
  { id: "9", category: "Water", title: "Waterfall", subtitle: "Iceland", ratio: 0.8, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg" },
  { id: "10", category: "Mountains", title: "Packing for altitude", subtitle: "Field notes", body: "Layers, a spare battery and one more snack than you think you need.", href: "#" },
  { id: "11", category: "Water", title: "Beach at sunset", subtitle: "Algarve, Portugal", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg" },
];

export default function Gallery() {
  return <MasonryGallery items={items} columnsClassName="columns-2 lg:columns-3" gapClassName="gap-3 sm:gap-4" />;
}
```

## Compact wall

No filter, tighter gaps, four columns on wide screens.

- Set `filterable={false}` to drop the filter row.

```tsx
"use client";

import { MasonryGallery, type MasonryItem } from "@/components/custom/blocks/MasonryGridBlock";

const items: MasonryItem[] = [
  { id: "1", title: "Alpine lake", subtitle: "Dolomites, Italy", ratio: 0.8, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg" },
  { id: "2", title: "First light on the ridge", subtitle: "Patagonia, Chile", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg" },
  { id: "3", title: "Emerald stream", subtitle: "Banff, Canada", ratio: 1, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg" },
  { id: "4", title: "Misty forest", subtitle: "Oregon, USA", ratio: 0.75, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg" },
  { id: "5", title: "River valley", subtitle: "Alberta, Canada", ratio: 1.5, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg" },
  { id: "6", title: "Autumn path", subtitle: "Vermont, USA", ratio: 1, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg" },
  { id: "7", title: "Waterfall", subtitle: "Iceland", ratio: 0.8, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg" },
  { id: "8", title: "Beach at sunset", subtitle: "Algarve, Portugal", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg" },
];

export default function CompactWall() {
  return (
    <MasonryGallery
      items={items}
      filterable={false}
      columnsClassName="columns-2 md:columns-3 lg:columns-4"
      gapClassName="gap-2 sm:gap-3"
      staggerDelay={0.03}
    />
  );
}
```

## Your own tiles

`MasonryGrid` alone flows whatever `renderItem` returns, with the same entrance and reflow.

```tsx
"use client";

import { MasonryGrid } from "@/components/custom/blocks/MasonryGridBlock";

const quotes = [
  { id: "1", name: "Maya Chen", role: "Design lead", text: "We replaced three layout hacks with one grid and the page finally feels calm." },
  { id: "2", name: "Tom Alvarez", role: "Engineer", text: "Drop in your own tile, keep the entrance. That is the whole integration." },
  { id: "3", name: "Priya Nair", role: "Founder", text: "Our customers read every card now. The slow blur-in makes them look twice, and the longer quotes still sit nicely next to the short ones." },
  { id: "4", name: "Lena Fischer", role: "Product manager", text: "Looks designed even with placeholder copy." },
  { id: "5", name: "Sam Okafor", role: "Developer advocate", text: "Cards of any height, no measuring, no layout shift." },
];

export default function Testimonials() {
  return (
    <MasonryGrid
      items={quotes}
      columnsClassName="columns-1 sm:columns-2 lg:columns-3"
      gapClassName="gap-4"
      renderItem={(quote) => (
        <figure className="rounded-[1.25rem] bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:p-5">
          <blockquote className="text-sm leading-relaxed text-foreground sm:text-base">{quote.text}</blockquote>
          <figcaption className="mt-4 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{quote.name}</span>, {quote.role}
          </figcaption>
        </figure>
      )}
    />
  );
}
```

## About Shadcn Masonry Grid

**What it is.** `MasonryGallery` is a filterable wall of photo and note tiles. Under it, `MasonryGrid` is the plain layout that flows any tile you render, and `MasonryFilter` and `MasonryTile` are exported on their own.

**How it is built.** Native CSS columns (`columns-*`, `break-inside-avoid`) do the balancing, so nothing is measured. Tiles are borderless `bg-card` surfaces lit by shadow, photos reserve their space from `ratio`, and the category filter is one pill that slides to the active option with a fainter one following the pointer. Switching category blurs the wall out, then the new tiles blur in one by one. Icons come from `ui-animated-icons` and motion honours `prefers-reduced-motion`. The GSAP build (`masonry-grid`) and Motion build (`masonry-grid-motion`) install to the same file.

**When to use it.** Photo walls, portfolios, inspiration boards and mixed card feeds of uneven height. Keep three or four columns on wide screens and two on phones, since small photos with a caption read better than one huge column.

## For AI agents

**When to use**

- Uneven-height photo, note or testimonial walls, with or without a category filter

**When not to use**

- Fixed-row bento layouts: use [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel) or [Bento Showcase](https://avaraui.com/docs/nextjs/bento-showcase)

**Agent notes**

- Named exports from `@/components/custom/blocks/MasonryGridBlock`: `MasonryGallery`, `MasonryGrid`, `MasonryFilter`, `MasonryTile` and the `MasonryItem` type. Install `masonry-grid` (GSAP) or `masonry-grid-motion` (Motion), not both.
- Give photo items a `ratio` (width / height) and every item a unique `id`. Ask the user whether they want the filter (`filterable`) before adding it.
- `gapClassName` must be a plain `gap-N`. Tiles read down each column, not across.

## Props Reference

### MasonryGallery

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MasonryItem[]` | Required | Tiles to show. A tile with `image` is a photo (give it `ratio`), one without is a note (`title`, `body`). Each needs a unique `id`. |
| `categories` | `string[]` | `from items` | Order and names of the filter options, after the All option. |
| `allLabel` | `string` | `"All"` | Label of the option that shows everything. |
| `defaultCategory` | `string` | `All` | Category selected on first render. |
| `filterable` | `boolean` | `true` | Set `false` to hide the filter row. |
| `renderItem` | `(item, index) => ReactNode` | `MasonryTile` | Replace the default tile. |
| `imageComponent / linkComponent` | `ElementType` | `"img" / "a"` | Swap in your framework's image or link, such as `next/image`. |

`MasonryGallery` also takes every `MasonryGrid` prop below, except `items` and `renderItem`.

### MasonryGrid

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | Required | Your data. Each entry needs a unique `id`. |
| `renderItem` | `(item: T, index: number) => ReactNode` | Required | Returns the tile element. |
| `columnsClassName` | `string` | `"columns-1 sm:columns-2 md:columns-3 lg:columns-4"` | Tailwind `columns-*` utilities, one per breakpoint. |
| `gapClassName` | `string` | `"gap-6"` | A plain `gap-N`. Used as the column gap and rewritten to `mb-N` for the rows. |
| `animateIn` | `boolean` | `true` | Blur-in entrance, played once when the grid scrolls into view. `false` renders tiles in place. |
| `staggerDelay` | `number` | `0.04` | Seconds between tiles. |
| `className / ...props` | `HTMLAttributes` | - | Applied to the outer element. The Motion build takes `HTMLMotionProps`. |

## Works with other components

- Render [Card](https://avaraui.com/docs/nextjs/card) or [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card) tiles inside `MasonryGrid`'s `renderItem`.
- Compare with [Image Wall](https://avaraui.com/docs/nextjs/image-wall) for a self-panning wall of screenshots instead of a static column layout.
- Use [Bento Showcase](https://avaraui.com/docs/nextjs/bento-showcase) or [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel) when cards should keep fixed positions.

## How do I set the number of columns in MasonryGrid?

Pass Tailwind `columns-*` utilities, one per breakpoint, to `columnsClassName`, for example `"columns-2 lg:columns-4"`. It is a class string, not a number, so every breakpoint is yours to set. The default is `"columns-1 sm:columns-2 md:columns-3 lg:columns-4"`.

## How does the category filter work in MasonryGallery?

It builds one option per distinct `category` in `items`, after an All option (`allLabel`). Pick the order with `categories`, the starting option with `defaultCategory`, or hide the row with `filterable={false}`. Arrow keys move between options, and the tile area is a `role="tabpanel"`.

## Why do tiles read down each column instead of across?

CSS multi-column layout fills the first column before the next, so item 2 sits below item 1. That keeps columns balanced for mixed heights. If you need strict left-to-right order, a CSS grid with fixed row heights is a better fit.

## How do I stop photos shifting the layout while they load?

Set `ratio` (width / height) on each photo item. `MasonryTile` reserves that aspect ratio, shows a soft well, then blurs the image in once it has loaded.

## Should I install the GSAP or the Motion build of MasonryGrid?

Either. Both take the same props and install to the same file. `masonry-grid` uses `gsap` with its Flip plugin and `masonry-grid-motion` uses `motion`. Install one, not both. Both skip the entrance and the reflow animation under `prefers-reduced-motion`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/masonry-grid
