---
title: "Shadcn Deck Cascade"
description: "A tilted Swiss-editorial slide deck cascade. Free shadcn/ui Deck Cascade component for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/blocks/deck-cascade
---

# Shadcn Deck Cascade

A tilted Swiss-editorial slide deck cascade. Drag vertically, scroll, or click any angled presentation card above or below to rotate it smoothly into the center stage.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/deck-cascade.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/deck-cascade
```

## Deck Cascade: tilted editorial slide stack

Five Swiss-grid presentation slides arranged along a tilted S-curve. Drag, scroll, or click any slide to bring it flat to center.

- `slides` accepts an array of DeckSlideData objects using the built-in layout presets (process, opportunity, metrics-dark, brand-cover, metrics-light).
- `themeColor` tints the brand-cover slide background and metric highlight bars.

```tsx
"use client";

import React from "react";
import { DeckCascade } from "@/components/custom/blocks/DeckCascadeBlock";

export default function DeckCascadeExample() {
  return <DeckCascade />;
}
```

## About Shadcn Deck Cascade

**What it is.** **Shadcn Deck Cascade** (`DeckCascade`) is a 16:10 presentation-slide cascade styled with high-contrast monochrome and vermilion Swiss typography. The active slide sits flat at `0deg` in the center while slides above and below fan out along an S-curve with opposing tilts.

**How it is built.** A `requestAnimationFrame` spring loop drives a wrapped `scrollPos` across all slides. Vertical dragging (`touch-none`), wheel scrolling, click-to-center, and `ArrowUp` / `ArrowDown` keyboard controls rotate slides smoothly along the arc. `ResizeObserver` scales the cascade spacing proportionally across mobile, tablet, and desktop viewports.

**When to use it.** Use it for agency case studies, design-system pitch decks, product milestone showcases, or editorial portfolio highlights.

## For AI agents

**When to use**

- A tilted vertical cascade of editorial presentation slides or case-study cards
- An interactive pitch deck preview where visitors scroll or drag through slides

**When not to use**

- Dense multi-column spreadsheets or standard tabular dashboards
- Full-screen modal slide viewers requiring keyboard-only presenter notes

**Agent notes**

- Import `DeckCascade`, `DEFAULT_DECK_SLIDES`, and `DeckSlideData` from `@/components/custom/blocks/DeckCascadeBlock`.
- Works zero-config with `<DeckCascade />` or pass custom `slides` and `themeColor`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slides` | `DeckSlideData[]` | `DEFAULT_DECK_SLIDES` | Array of presentation slides in the cascade. |
| `defaultIndex` | `number` | `2` | Initial centered slide index. |
| `themeColor` | `string` | `"#e65233"` | Accent colour for the brand-cover slide and metric bars. |
| `className` | `string` | `undefined` | Additional classes for the outer stage container. |

### DeckSlideData

| Property | Type | Description |
| --- | --- | --- |
| `id`, `kind` | `string`, `DeckSlideKind` | Required. Unique key and built-in slide template. |
| `indexLabel`, `title` | `string` | Required. Section index (e.g. `"4.1"`) and slide headline. |
| `image` | `string` | Optional photo URL for metrics slides. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/deck-cascade
