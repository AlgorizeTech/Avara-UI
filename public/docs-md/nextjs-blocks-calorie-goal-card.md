---
title: "Shadcn Calorie Goal Card"
description: "Shadcn Calorie Goal Card. A tactile wellness and calorie-goal widget featuring a greeting header, animated kcal goal counter."
url: https://avaraui.com/docs/nextjs/blocks/calorie-goal-card
---

# Shadcn Calorie Goal Card

A tactile wellness and calorie-goal widget featuring a greeting header, animated kcal goal counter, stepped trend-band chart with ruler ticks, and a 5-item bottom action dock.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/calorie-goal-card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/calorie-goal-card
```

## Calorie Goal Card: daily burn & navigation dock

A soft squircle fitness goal card with animated kcal readouts, orange trend-band line chart, interactive +50 kcal burn logger, and 5-tab bottom dock.

- `goalKcal` sets the daily calorie target (defaults to 413).
- `burnedKcal` sets the initial burned calorie readout (defaults to 163).
- `themeColor` tints the trend chart, calorie readout, and active dock tab.

```tsx
"use client";

import React from "react";
import { CalorieGoalCard } from "@/components/custom/blocks/CalorieGoalCardBlock";

export default function CalorieGoalCardExample() {
  return <CalorieGoalCard />;
}
```

## About Shadcn Calorie Goal Card

**What it is.** **Shadcn Calorie Goal Card** (`CalorieGoalCard`) is a compact health and fitness summary card with a greeting header, inner goal container, stepped trend-band SVG chart, and a 5-slot navigation dock with a central `+` quick-log button.

**How it is built.** The inner goal panel renders an animated numeric counter, a banded SVG trend line ending at an active dot above a tick ruler, and interactive controls (`+` and `>`) that log burned calories and update remaining kcal in real time.

**When to use it.** Use it for fitness trackers, nutrition dashboards, wearable companion apps, or wellness mobile-web showcases.

## For AI agents

**When to use**

- Daily calorie/fitness goal tracker card with trend-band chart and bottom dock
- Interactive health widget with quick-log `+` action button

**When not to use**

- Multi-series analytics tables or full-screen workout calendars
- Clinical medical records

**Agent notes**

- Import `CalorieGoalCard` and `CalorieGoalCardProps` from `@/components/custom/blocks/CalorieGoalCardBlock`.
- Works zero-config with `<CalorieGoalCard />` using a verified Cloudinary avatar.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dateLabel` | `string` | `"October 20, 2025"` | Date label above the greeting. |
| `greeting` | `string` | `"Welcome Back, Chloe"` | Primary greeting heading. |
| `avatar` | `string` | Cloudinary URL | Circular user avatar image URL. |
| `goalKcal` | `number` | `413` | Daily calorie burn target. |
| `burnedKcal` | `number` | `163` | Initial calories burned. |
| `themeColor` | `string` | `undefined` | Optional accent color for chart, burned readout, and active dock tab. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/calorie-goal-card
