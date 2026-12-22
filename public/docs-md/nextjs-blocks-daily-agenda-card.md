---
title: "Shadcn Daily Agenda Card"
description: "Shadcn Daily Agenda Card. A tactile daily schedule and appointment widget with an interactive 7-day calendar strip, event cards with action menus."
url: https://avaraui.com/docs/nextjs/blocks/daily-agenda-card
---

# Shadcn Daily Agenda Card

A tactile daily schedule and appointment widget with an interactive 7-day calendar strip, event cards with action menus, a pill navigation dock, and a `+` quick-add event drawer with smooth height transitions.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/daily-agenda-card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/daily-agenda-card
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/daily-agenda-card-motion.json
```

## Daily Agenda Card: weekly strip & interactive schedule

A rounded schedule card with interactive day selection, appointment cards with complete/remove actions, multi-tab pill dock, and smooth height transitions.

- `greeting` sets the header greeting above the weekly calendar strip.
- `themeColor` tints the active day pill, event dots, and quick-add CTA.

```tsx
"use client";

import React from "react";
import { DailyAgendaCard } from "@/components/custom/blocks/DailyAgendaCardBlock";

export default function DailyAgendaCardExample() {
  return <DailyAgendaCard />;
}
```

## About Shadcn Daily Agenda Card

**What it is.** **Shadcn Daily Agenda Card** (`DailyAgendaCard`) is a compact personal planner widget combining a weekly date strip, event cards with contextual `⋮` menus, a 4-tab pill dock, and a `+` action button.

**How it is built.** The body container measures height changes with `ResizeObserver` and animates smoothly (`duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`) whenever switching days, opening event menus, changing tabs, or adding new events.

**When to use it.** Use it for healthcare/clinic portals, personal productivity widgets, booking companions, or mobile-first dashboard previews.

## For AI agents

**When to use**

- Interactive daily schedule widget with weekly strip, event cards, and quick-add form
- Compact mobile-web agenda card with smooth height transitions

**When not to use**

- Full-screen multi-month Gantt charts or enterprise resource calendars

**Agent notes**

- Import `DailyAgendaCard`, `AgendaEventItem`, and `DailyAgendaCardProps` from `@/components/custom/blocks/DailyAgendaCardBlock`.
- Works zero-config with `<DailyAgendaCard />` using verified Cloudinary avatars.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `greeting` | `string` | `"Good morning"` | Primary greeting heading. |
| `avatar` | `string` | Cloudinary URL | Circular user avatar image URL. |
| `themeColor` | `string` | `undefined` | Optional accent color for active day badge and dots. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/daily-agenda-card
