---
title: "Shadcn Prism Metrics"
description: "A WebGL lens-wrap metric carousel with six borderless, shadowless analytics cards on a pale cool-gray stage. Free shadcn/ui Prism Metrics component."
url: https://avaraui.com/docs/nextjs/blocks/prism-metrics
---

# Shadcn Prism Metrics

A WebGL lens-wrap metric carousel with six borderless, shadowless analytics cards on a pale cool-gray stage. Cards stay crisp in the center and curve into a chromatic, optically smeared glass wrap along both side edges.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/prism-metrics.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/prism-metrics
```

## Prism Metrics: WebGL lens-wrap carousel

Six borderless analytics cards rendered via WebGL with hyperbolic edge flare, 16-tap dithered optical smear, and RGB chromatic aberration.

- `autoPlay=true` glides continuously across the six metric cards and pauses on hover.
- `speed=0.3` controls the continuous scroll velocity in cards per second.

```tsx
"use client";

import React from "react";
import { PrismMetrics } from "@/components/custom/blocks/PrismMetricsBlock";

export default function PrismMetricsExample() {
  return <PrismMetrics />;
}
```

## About Shadcn Prism Metrics

**What it is.** **Shadcn Prism Metrics** (`PrismMetrics`) renders a continuous WebGL lens-wrap carousel of six borderless SaaS metric cards (`Conversion`, `Success Rate`, `B2.Score`, `Measure`, `Growth Insights`, and `Operation Performance`).

**How it is built.** Each card is drawn onto a high-DPI offscreen `<canvas>` atlas and sampled in a custom GLSL fragment shader. The central 42% stays 1:1 flat and crisp while the outer edges undergo concave hyperbolic vertical flaring, 16-tap interleaved-noise optical smear, and RGB chromatic dispersion. Supports auto-play, damped momentum dragging, horizontal wheel/trackpad scrolling, and keyboard `← →`.

**When to use it.** Use it for SaaS hero showcases, analytics feature highlights, or tactile KPI carousels where cards enter and exit through curved glass edges.

## For AI agents

**When to use**

- A WebGL lens-wrap carousel of borderless analytics and KPI cards
- A SaaS product showcase with chromatic edge refraction and damped drag momentum

**When not to use**

- Static multi-column KPI grids or dense operational dashboards
- Interactive data tables requiring sorting, filtering, and CSV export

**Agent notes**

- Import `PrismMetrics`, `DEFAULT_PRISM_METRICS`, and `PrismMetricCardData` from `@/components/custom/blocks/PrismMetricsBlock`.
- Zero external dependencies — uses native WebGL + Canvas 2D.
- Automatically adapts to light and dark mode via `document.documentElement.classList.contains("dark")`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cards` | `PrismMetricCardData[]` | `DEFAULT_PRISM_METRICS` | Array of metric cards rendered in the WebGL atlas. |
| `autoPlay` | `boolean` | `true` | Continuously glides through cards; pauses on hover. |
| `speed` | `number` | `0.3` | Auto-scroll speed in cards per second. |
| `themeColor` | `string` | `undefined` | Optional accent CSS variable. |
| `className` | `string` | `undefined` | Additional classes for the outer stage container. |

### PrismMetricCardData

| Property | Type | Description |
| --- | --- | --- |
| `id`, `kind` | `string`, `PrismMetricCardKind` | Required. Unique key and visual template preset. |
| `title`, `period` | `string` | Required. Card header title and top-right pill label. |
| `value`, `caption` | `string` | Required. Primary metric value and bottom summary text. |
| `subValue`, `eyebrow`, `badge` | `string` | Optional secondary metric label, eyebrow, or pill badge. |
| `hasArrow` | `boolean` | Displays the diagonal up-right arrow next to the value. |

## How do I pause or control the rotation speed?

Set `autoPlay={false}` to let visitors drag or scroll through the cards manually, or adjust `speed` (for example `0.15` for slower gliding or `0.5` for faster motion). Hovering over the canvas pauses auto-play automatically.

## Can I customize the metric cards?

Yes. Pass a custom `cards` array of `PrismMetricCardData` objects, choosing any of the six visual `kind` presets (`"conversion"`, `"success-rate"`, `"b2-score"`, `"measure"`, `"growth-insights"`, `"operation-performance"`) with your own titles, values, and captions.

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/prism-metrics
