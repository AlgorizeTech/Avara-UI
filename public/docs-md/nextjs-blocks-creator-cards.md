---
title: "Shadcn Creator Cards"
description: "Shadcn Creator Cards. An adaptive light and dark creator profile card with a gradient banner, overlapping avatar, frosted tool badge, bookmark toggle."
url: https://avaraui.com/docs/nextjs/blocks/creator-cards
---

# Shadcn Creator Cards

An adaptive light and dark creator profile card with a gradient banner, overlapping avatar, frosted tool badge, bookmark toggle, and 3-column rating/rate/tenure metrics.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/creator-cards.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/creator-cards
```

## Creator Card: adaptive light & dark profile

A squircle profile card that adapts between crisp white (light mode) and matte black (dark mode), featuring aurora/cosmic header banners, an overlapping Cloudinary avatar, tool badge, and interactive bookmark and contact buttons.

- `card` accepts a CreatorCardData object with avatar URL, tool badge, banner kind, and stats.
- `themeColor` tints the primary Get In Touch button in dark mode.

```tsx
"use client";

import React from "react";
import { CreatorCards } from "@/components/custom/blocks/CreatorCardsBlock";

export default function CreatorCardsExample() {
  return <CreatorCards />;
}
```

## About Shadcn Creator Cards

**What it is.** **Shadcn Creator Cards** (`CreatorCards`) presents a squircle creator profile card that automatically switches between a crisp white surface with an outlined CTA in light mode and a matte-black surface with a cosmic banner and blue CTA in dark mode.

**How it is built.** The card renders an upper rounded banner, an overlapping circular avatar, a floating tool pill (`Things` or `Sketch`), an interactive bookmark button, a 3-column metric row (`Rating`, `hours`, `Month`), and a stateful `Get In Touch` button.

**When to use it.** Use it for creative marketplaces, freelancer directories, agency talent rosters, or pricing/booking showcases.

## For AI agents

**When to use**

- Adaptive light and dark creator/freelancer profile card with hourly rates and ratings
- A talent showcase block with overlapping avatar and tool badge

**When not to use**

- Large searchable staff directories or tabular rosters
- Single full-page user bio dashboards

**Agent notes**

- Import `CreatorCards`, `DEFAULT_CREATOR_CARD`, and `CreatorCardData` from `@/components/custom/blocks/CreatorCardsBlock`.
- Works zero-config with `<CreatorCards />` using a verified Cloudinary avatar.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `card` | `CreatorCardData` | `DEFAULT_CREATOR_CARD` | Creator profile card data (name, role, avatar, tool badge, stats). |
| `themeColor` | `string` | `undefined` | Optional fill override for the dark mode CTA button. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/creator-cards
