---
title: "Shadcn Member Analytics Card"
description: "Shadcn Member Analytics Card. A tactile team & course-member analytics widget with gliding segmented filter pills (`All`, `Active`, `Enrolled`)."
url: https://avaraui.com/docs/nextjs/blocks/member-analytics-card
---

# Shadcn Member Analytics Card

A tactile team & course-member analytics widget with gliding segmented filter pills (`All`, `Active`, `Enrolled`), an interactive multi-stop gradient area chart with floating month badge, and a 5-slot bottom dock with smooth height transitions.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/member-analytics-card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/member-analytics-card
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/member-analytics-card-motion.json
```

## Member Analytics Card: segmented growth & team dock

An interactive analytics card featuring gliding filter pills, animated member counters, clickable Jan–Jul chart scrubbing, and a 5-slot bottom dock.

- `dateLabel` sets the date label above the greeting.
- `themeColor` tints the growth curve, area gradient, and notification dot.

```tsx
"use client";

import React from "react";
import { MemberAnalyticsCard } from "@/components/custom/blocks/MemberAnalyticsCardBlock";

export default function MemberAnalyticsCardExample() {
  return <MemberAnalyticsCard />;
}
```

## About Shadcn Member Analytics Card

**What it is.** **Shadcn Member Analytics Card** (`MemberAnalyticsCard`) combines a clean greeting header, a segmented member-filter card (`All`, `Active`, `Enrolled`), an interactive gradient area chart (`Jan`–`Jul`), and a functional 5-slot dock (`Home`, `Chat`, `Team`, `Tasks`, `+`).

**How it is built.** Gliding `layoutId` spring pills animate both the segment switcher and the active month selector, while `ResizeObserver` and `AnimatePresence` deliver smooth height and bottom-to-top panel transitions.

**When to use it.** Use it for course platforms, SaaS team summaries, community dashboards, or mobile-first admin widgets.

## For AI agents

**When to use**

- Compact member growth card with segmented filters and interactive monthly scrubbing
- Mobile-web team widget with smooth height transitions and inline member invite

**When not to use**

- Full-screen BI dashboards or wide multi-column data grids

**Agent notes**

- Import `MemberAnalyticsCard` and `MemberAnalyticsCardProps` from `@/components/custom/blocks/MemberAnalyticsCardBlock`.
- Works zero-config with `<MemberAnalyticsCard />` using a verified Cloudinary avatar.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dateLabel` | `string` | `"December 10, 2025"` | Date label above the greeting. |
| `greeting` | `string` | `"Good morning"` | Primary greeting heading. |
| `avatar` | `string` | Cloudinary URL | Circular user avatar image URL. |
| `themeColor` | `string` | `undefined` | Optional accent color for chart gradient and highlights. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/member-analytics-card
