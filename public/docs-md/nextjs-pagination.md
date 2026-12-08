---
title: "Shadcn Pagination"
description: "Shadcn Pagination. A soft, animated page navigator: numbers on a gray track with one pill that glides to the active page, blurred entrances."
url: https://avaraui.com/docs/nextjs/pagination
---

# Shadcn Pagination

A soft, animated page navigator: numbers on a gray track with one pill that glides to the active page, blurred entrances, and optional rows-per-page and jump-to-page controls.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/pagination.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/pagination
```

## Pagination

Hold `currentPage` yourself and update it from `onPageChange`.

- `currentPage` and `totalPages` are required. The component holds no state of its own.

```tsx
"use client";

import { useState } from "react";
import { Pagination } from "@/components/custom/blocks/PaginationBlock";

export default function BasicPagination() {
  // You own the page state. The component only reports the new number.
  const [page, setPage] = useState(8);

  return (
    <Pagination
      currentPage={page}
      totalPages={20}
      onPageChange={setPage}
    />
  );
}
```

## Solid

The sliding pill takes the primary colour.

- `variant="solid"` slides a `bg-primary` pill under the active page.

```tsx
"use client";

import { useState } from "react";
import { Pagination } from "@/components/custom/blocks/PaginationBlock";

export default function SolidPagination() {
  // You own the page state. The component only reports the new number.
  const [page, setPage] = useState(4);

  return (
    <Pagination
      currentPage={page}
      totalPages={12}
      onPageChange={setPage}
      variant="solid"
      siblingCount={1}
    />
  );
}
```

## Compact

Previous, "Page 3 of 12" and Next in one track, for tight spaces.

- `layout="compact"` swaps the numbers for a live page label.

```tsx
"use client";

import { useState } from "react";
import { Pagination } from "@/components/custom/blocks/PaginationBlock";

export default function CompactPagination() {
  // You own the page state. The component only reports the new number.
  const [page, setPage] = useState(3);

  return (
    <Pagination
      currentPage={page}
      totalPages={12}
      onPageChange={setPage}
      layout="compact"
    />
  );
}
```

## Jump to page

A typed page number, clamped to the range.

- `showPageJump` adds a "Go to" field that commits on Enter or the arrow button.

```tsx
"use client";

import { useState } from "react";
import { Pagination } from "@/components/custom/blocks/PaginationBlock";

export default function JumpPagination() {
  // You own the page state. The component only reports the new number.
  const [page, setPage] = useState(1);

  return (
    <Pagination
      currentPage={page}
      totalPages={40}
      onPageChange={setPage}
      siblingCount={1}
      showPageJump
    />
  );
}
```

## Page select

Every page in a menu, best for a modest page count.

- `pageJumpVariant="select"` lists every page instead of taking typed input.

```tsx
"use client";

import { useState } from "react";
import { Pagination } from "@/components/custom/blocks/PaginationBlock";

export default function PageSelect() {
  // You own the page state. The component only reports the new number.
  const [page, setPage] = useState(7);

  return (
    <Pagination
      currentPage={page}
      totalPages={24}
      onPageChange={setPage}
      siblingCount={1}
      showPageJump
      pageJumpVariant="select"
    />
  );
}
```

## Studio directory

A results list with a summary, rows per page and generated logo marks.

- `showPageSize` adds a rows-per-page menu. Reset `currentPage` to 1 when it changes.

```tsx
"use client";

import { useRef, useState } from "react";
import {
  Pagination,
  PaginationSummary,
} from "@/components/custom/blocks/PaginationBlock";
import { useSwapBlur } from "@/lib/animate";

const STUDIOS = [
  { name: "Northwind", kind: "Fintech", city: "Berlin" },
  { name: "Lumen Labs", kind: "Climate", city: "Lisbon" },
  { name: "Orbit & Co", kind: "Logistics", city: "Austin" },
  { name: "Fable Works", kind: "Gaming", city: "Seoul" },
  { name: "Tidepool", kind: "Health", city: "Oslo" },
  { name: "Kindred", kind: "Social", city: "Toronto" },
  { name: "Mosaic", kind: "Design", city: "Milan" },
  { name: "Paperplane", kind: "Travel", city: "Dublin" },
  { name: "Quarry", kind: "Data", city: "Denver" },
  { name: "Saffron", kind: "Food", city: "Mumbai" },
  { name: "Vesper", kind: "Music", city: "Nashville" },
  { name: "Halcyon", kind: "Wellness", city: "Sydney" },
  { name: "Ironwood", kind: "Hardware", city: "Munich" },
  { name: "Juniper", kind: "Education", city: "Boston" },
  { name: "Cobalt", kind: "Security", city: "Tel Aviv" },
  { name: "Driftwood", kind: "Outdoors", city: "Vancouver" },
  { name: "Ember", kind: "Energy", city: "Reykjavik" },
  { name: "Foxglove", kind: "Biotech", city: "Cambridge" },
  { name: "Glasshouse", kind: "Proptech", city: "Madrid" },
  { name: "Harbor", kind: "Payments", city: "Singapore" },
  { name: "Inkwell", kind: "Media", city: "Paris" },
  { name: "Lattice", kind: "Dev tools", city: "Seattle" },
  { name: "Meridian", kind: "Mapping", city: "Cape Town" },
  { name: "Nimbus", kind: "Cloud", city: "Amsterdam" },
];

// A generated logo: a gradient tile and one of five simple marks.
function LogoMark({ index }: { index: number }) {
  const hue = (index * 47 + 20) % 360;
  const shape = index % 5;
  return (
    <span
      className="grid size-10 shrink-0 place-items-center rounded-[0.9rem]"
      style={{
        background: `linear-gradient(135deg, oklch(0.74 0.14 ${hue}), oklch(0.55 0.17 ${(hue + 40) % 360}))`,
      }}
    >
      <svg viewBox="0 0 24 24" className="size-5 text-white" fill="currentColor" aria-hidden>
        {shape === 0 && <circle cx="12" cy="12" r="6" />}
        {shape === 1 && <path d="M12 4 20 19H4Z" />}
        {shape === 2 && <path d="M12 3 21 12 12 21 3 12Z" />}
        {shape === 3 && (
          <>
            <circle cx="9" cy="12" r="5" opacity="0.9" />
            <circle cx="15" cy="12" r="5" opacity="0.6" />
          </>
        )}
        {shape === 4 && <path d="M5 5h6v6H5ZM13 5h6v6h-6ZM13 13h6v6h-6Z" />}
      </svg>
    </span>
  );
}

export default function StudioDirectory() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(4);
  const listRef = useRef<HTMLUListElement>(null);
  const totalPages = Math.ceil(STUDIOS.length / pageSize);
  const start = (page - 1) * pageSize;

  // The rows blur in each time the page changes.
  useSwapBlur(listRef, page, 0, 1.7);

  return (
    <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
      <ul ref={listRef} className="m-0 grid list-none gap-1 p-0">
        {STUDIOS.slice(start, start + pageSize).map((studio, i) => (
          <li
            key={studio.name}
            data-swap
            className="flex items-center gap-3 rounded-[1.25rem] px-2 py-1.5 transition-colors duration-500 hover:bg-muted/50"
          >
            <LogoMark index={start + i} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{studio.name}</p>
              <p className="truncate text-xs text-muted-foreground">{studio.kind}</p>
            </div>
            <span className="hidden text-xs text-muted-foreground sm:block">{studio.city}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-col items-center gap-3 px-1 sm:flex-row sm:justify-between">
        <PaginationSummary page={page} pageSize={pageSize} totalItems={STUDIOS.length} noun="studios" />
        <Pagination
          className="sm:w-auto"
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          siblingCount={1}
          showPageSize
          pageSize={pageSize}
          pageSizeOptions={[4, 6, 8]}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      </div>
    </div>
  );
}
```

## About Shadcn Pagination

**What it is.** `Pagination` is a controlled page navigator. It turns `currentPage` and `totalPages` into a fixed-width run of page numbers with a gap on either side of the current page, and reports the page the user picks. `PaginationSummary`, `PaginationPageSize`, `PaginationPageJump` and `PaginationMenu` are exported parts you can place anywhere.

**How it is built.** Plain React and Tailwind with theme tokens, no animation library: the sliding pill, the hover pill (`useHoverPill`) and the blur entrances run on CSS transitions and the Web Animations API from `@/lib/animate`. Icons come from the animated icon set. Under `prefers-reduced-motion` the end state shows at once.

**When to use it.** Tables, result lists, galleries and search pages where the user needs to know where they are. Keep the default for desktop lists, `layout="compact"` for mobile or dense toolbars. On screens under 640 px the cells shrink and the sibling count caps at one.

## For AI agents

**When to use**

- Page navigation for a table, search results or a gallery (`currentPage`, `totalPages`, `onPageChange`)

**When not to use**

- A carousel with a few slides, use [Carousel](https://avaraui.com/docs/nextjs/carousel)
- Client-side paging wired to rows, search and sorting, use [Table](https://avaraui.com/docs/nextjs/table)

**Agent notes**

- Import: `import { Pagination } from "@/components/custom/blocks/PaginationBlock"`. Both `currentPage` (1-based) and `totalPages` are required.
- When `onPageSizeChange` fires, recompute `totalPages` and reset `currentPage` to 1. The `color` prop of the earlier version was removed: the accent follows the theme tokens.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `currentPage` | `number` | `required` | The active page, starting at 1. Clamped to the range. |
| `totalPages` | `number` | `required` | How many pages there are. |
| `onPageChange` | `(page: number) => void` | `undefined` | Called with the target page from a number, Previous, Next or the jump controls. |
| `siblingCount` | `number` | `2` | Numbers either side of the current page. Screens under 640 px use at most 1. |
| `showEdges` | `boolean` | `true` | Shows the Previous and Next buttons. |
| `variant` | `"default" \| "solid"` | `"default"` | Colour of the sliding pill: card white or primary. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size of each cell. Small screens always use the smallest step. |
| `layout` | `"pages" \| "compact"` | `"pages"` | Page numbers, or Previous, "Page 3 of 12" and Next. |
| `showPageJump` | `boolean` | `false` | Adds a "Go to" field. |
| `pageJumpVariant` | `"input" \| "select"` | `"input"` | Typed number, or a menu of every page. |
| `showPageSize` | `boolean` | `false` | Adds a rows-per-page menu. Needs pageSize and onPageSizeChange. |
| `pageSize` | `number` | `10` | The selected rows per page. |
| `pageSizeOptions` | `number[]` | `[10, 20, 50, 100]` | Choices in the rows-per-page menu. |
| `onPageSizeChange` | `(pageSize: number) => void` | `undefined` | Called when a new size is picked. |

## Works with other components

- Put `Pagination` under a [Table](https://avaraui.com/docs/nextjs/table) or [Data Grid](https://avaraui.com/docs/nextjs/data-grid) that you page on the server.
- Use [Table](https://avaraui.com/docs/nextjs/table) when you want paging wired to rows, search and sorting for you.
- Place it at the foot of a [Card](https://avaraui.com/docs/nextjs/card) holding a results list or a gallery.

## How does siblingCount decide which page numbers Pagination shows?

`siblingCount` is how many numbers sit either side of `currentPage`. The first and last page always show, with an ellipsis for each gap, and the count of cells stays at `2 * siblingCount + 5` so the track never changes width. When `totalPages` fits in that count, every page shows.

## How do I connect Pagination to the Next.js router or a URL?

Read the page from your route (a `page` search param), pass it as `currentPage`, and call `router.push` or `setSearchParams` inside `onPageChange`. The numbers are buttons, not links, so crawlers will not follow them.

## How does the sliding pill work in Pagination?

The active cell is measured with `offsetLeft` and `offsetWidth`, and one pill transitions `left` and `width` over 700 ms. A `ResizeObserver` re-measures it when the track resizes. A second, fainter pill follows the pointer and keyboard focus through `useHoverPill`.

## How does the jump-to-page field behave?

`showPageJump` adds a number field that commits on Enter or the arrow button. Values outside 1 to `totalPages` are clamped, and only digits are accepted. With `pageJumpVariant="select"` it becomes a menu of every page.

## How do I add a rows-per-page menu to Pagination?

Set `showPageSize` with `pageSize`, `pageSizeOptions` and `onPageSizeChange`. Store the number, recompute `totalPages` with `Math.ceil(totalItems / pageSize)` and reset `currentPage` to 1.

## Is Pagination keyboard and screen reader friendly?

The root is a `nav` labelled "Pagination", the active page has `aria-current="page"`, and every button has a label. The menus open with ArrowDown, move with the arrow keys, Home and End, and close on Escape with focus returned to the trigger.

---

Live previews and every example: https://avaraui.com/docs/nextjs/pagination
