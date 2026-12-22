---
title: "Shadcn Editorial Reel"
description: "A 3D horizontal cylindrical photo reel on a matte charcoal editorial canvas. Free shadcn/ui Editorial Reel component for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/blocks/editorial-reel
---

# Shadcn Editorial Reel

A 3D horizontal cylindrical photo reel on a matte charcoal editorial canvas. Drag horizontally, scroll, or click left and right cards to roll them sequentially into the center stage.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/editorial-reel.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/editorial-reel
```

## Editorial Reel: 3D horizontal photo drum

Drag left or right, scroll with the wheel, or click any angled card to the left or right to pull it into focus while the index and title update live.

- `items` accepts an array of EditorialReelItem objects with number, title, subtitleLines, and image URL.
- `themeColor` tints the active index number and editorial divider rules.

```tsx
"use client";

import React from "react";
import { EditorialReel } from "@/components/custom/blocks/EditorialReelBlock";

export default function EditorialReelExample() {
  return <EditorialReel />;
}
```

## About Shadcn Editorial Reel

**What it is.** **Shadcn Editorial Reel** (`EditorialReel`) is a horizontal 3D photo stack arranged along a cylindrical arc. The centered card sits flat and sharp, while cards to the left and right angle backward in 3D perspective with progressive depth blur and shading.

**How it is built.** Continuous horizontal pointer dragging (`touch-none`), wheel scrolling, click-to-focus, and `ArrowLeft` / `ArrowRight` keyboard controls drive a spring-damped `scrollPos` loop. Each card computes its wrapped offset from center to apply `rotateY`, `translateX`, `scale`, and depth blur.

**When to use it.** Use it for editorial lookbooks, photography portfolios, fashion campaigns, or visual storytelling sections.

## For AI agents

**When to use**

- A horizontal 3D cylindrical photo carousel with editorial corner annotations
- A lookbook or photography showcase where users drag left/right to roll cards through center

**When not to use**

- Multi-column masonry galleries where every image must be visible at once
- Standard horizontal sliders or data-heavy product grids

**Agent notes**

- Import `EditorialReel`, `DEFAULT_EDITORIAL_REEL_ITEMS`, and `EditorialReelItem` from `@/components/custom/blocks/EditorialReelBlock`.
- Works zero-config with `<EditorialReel />` or pass custom `items` and corner micro-copy props.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EditorialReelItem[]` | `DEFAULT_EDITORIAL_REEL_ITEMS` | Array of editorial cards rendered in the 3D horizontal reel. |
| `defaultIndex` | `number` | `2` | Initial centered card index. |
| `topLeftLines` | `string[]` | `["EARTH", "HORIZON", "SILENCE", "LIGHT"]` | Top-left stacked micro-copy. |
| `topRightLines` | `string[]` | `["VOLUME", "NO. 04"]` | Top-right stacked micro-copy. |
| `rightMiddleLines` | `string[]` | `["STILL", "FRAMES", "PURE", "FORM"]` | Right-middle stacked micro-copy. |
| `bottomRightLines` | `string[]` | `["NATURE", "SPEAKS", "THROUGH", "LIGHT"]` | Bottom-right stacked micro-copy. |
| `themeColor` | `string` | `undefined` | Accent colour for the active index number and divider rules. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

### EditorialReelItem

| Property | Type | Description |
| --- | --- | --- |
| `id`, `number` | `string` | Required. Unique key and two-digit index label (e.g. `"03"`). |
| `title`, `image` | `string` | Required. Bold uppercase headline and image URL. |
| `subtitleLines` | `string[]` | Required. Stacked uppercase lines below the headline. |
| `alt` | `string` | Optional image alt text. |

## How do visitors interact with the reel?

Visitors can drag vertically anywhere on the photo stack, scroll with a mouse wheel or trackpad, click any angled card above or below the center to bring it forward, or press `ArrowUp` / `ArrowDown` when focused.

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/editorial-reel
