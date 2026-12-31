---
title: "Shadcn Range Slider"
description: "A slider in five skins (pill, classic, dotted, tile and flight) plus a circular dial. Free shadcn/ui Range Slider component for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/range-slider
---

# Shadcn Range Slider

A slider in five skins (pill, classic, dotted, tile and flight) plus a circular dial. One thumb or two. Headings and readouts are yours to place around it.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/histogram-range-slider.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/histogram-range-slider
```

## Histogram range

Standalone price-range histogram card (`HistogramRangeSlider`) with its own file and install command. Bars inside the selected range highlight in rose, and a filtered-count action button appears when the range is narrowed.

```tsx
"use client";

import { useState } from "react";

import {
  HistogramRangeSlider,
  type HistogramRangeValue,
} from "@/components/custom/blocks/HistogramRangeSliderBlock";

export default function HistogramPriceRange() {
  const [range, setRange] = useState<HistogramRangeValue>([20, 250]);

  return (
    <HistogramRangeSlider
      title="See what's in your price range"
      subtitle="Trip price, includes all fees"
      min={20}
      max={250}
      step={1}
      value={range}
      onValueChange={setRange}
      totalPlaces={72}
    />
  );
}
```

## About Shadcn Range Slider

**What it is.** Two exports, `RangeSlider` (straight) and `CircularRangeSlider` (a dial). Pass a number for a single thumb or `[from, to]` for a range. Neither draws a heading or readout: build that beside them.

**How it is built.** React and Tailwind, no dependencies. Pointer capture drives the drag, so it works with mouse, touch and pen. Colours come from the theme tokens, so every preset and dark mode restyle it.

**When to use it.** Price and date filters, volume and brightness, seat or quantity pickers.

## For AI agents

**When to use**

- Picking a number or a range from a bounded scale, with live feedback
- Price and quantity filters with a min and a max

**When not to use**

- A few exact choices: use [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group)
- A big figure picked by scrolling: use Scale Picker

**Agent notes**

- Named exports: `RangeSlider` and `CircularRangeSlider` from `@/components/custom/blocks/RangeSliderBlock`
- The slider draws no label or readout. Render those yourself and read the value from `onValueChange`; `label` is only the accessible name
- `CircularRangeSlider` takes `children` for the middle of the ring
- The value shape follows the input: `number` gives a number back, `[number, number]` gives a pair back
- Controlled when `value` is set; hold it in state and update it in `onValueChange`
- Thumbs never cross. Each is `role="slider"`; arrows step, PageUp/PageDown move a tenth, Home/End jump to the ends

**Ask before you pick.** This page has 7 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 7 options as live previews: https://avaraui.com/view/range-slider

**When to use it.** A slider for picking a number or a range from a bounded scale. Pass a number for one thumb or `[from, to]` for two. It draws no heading or readout: build those beside it.

**When to use something else:**

- [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group): a few exact choices rather than a scale.

**Gotchas:**

- Six of them (`pill`, `dotted`, `classic`, `tile`, `flight` on `RangeSlider`, plus `CircularRangeSlider`) live in the `range-slider` item; `histogram` is a separate `histogram-range-slider` item (`HistogramRangeSlider`) with its own file and install command.
- `flight` takes a single thumb; `tile` draws `label` and the value inside the tile.
- One thumb or two is just the shape of `value` (number or `[from, to]`), not a separate design.

### The 7 variants

1. **Pill** (`pill`): The default bar with a pill thumb; one value or a range.
   - Live: https://avaraui.com/view/range-slider/pill
   - Best for: price filters and volume or brightness controls
   - Avoid if: you want visible steps or a bold, branded control
   - Traits: plain bar, one or two thumbs, default skin
   - Install: `npx shadcn@latest add @avara-ui/range-slider`
   - Set these props: `{"variant":"pill"}`
   - Docs: https://avaraui.com/docs/nextjs/range-slider#price-range
2. **Dotted steps** (`dotted`): A dot per step and a slim thumb that stays inside the range.
   - Live: https://avaraui.com/view/range-slider/dotted
   - Best for: a few discrete quantities such as seats or guests
   - Avoid if: the scale is continuous with many values
   - Traits: dot per step, slim thumb, discrete
   - Install: `npx shadcn@latest add @avara-ui/range-slider`
   - Set these props: `{"variant":"dotted"}`
   - Docs: https://avaraui.com/docs/nextjs/range-slider#stepped
3. **Classic** (`classic`): Round thumbs, a tick per step and a value bubble on hover.
   - Live: https://avaraui.com/view/range-slider/classic
   - Best for: time or date range pickers that need readable ticks
   - Avoid if: you want a minimal bar with no ticks
   - Traits: round thumbs, step ticks, hover value bubble
   - Install: `npx shadcn@latest add @avara-ui/range-slider`
   - Set these props: `{"variant":"classic"}`
   - Docs: https://avaraui.com/docs/nextjs/range-slider#classic
4. **Histogram range** (`histogram`): Standalone price-range histogram card with dual thumbs and a filtered-count action button.
   - Live: https://avaraui.com/view/range-slider/histogram
   - Best for: stay, booking and marketplace price filters with distribution context
   - Avoid if: you only want a bare track without a card or histogram
   - Traits: histogram bars, standalone card, separate histogram-range-slider item
   - Install: `npx shadcn@latest add @avara-ui/histogram-range-slider`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/range-slider#histogram-range
5. **Tile** (`tile`): A button-like tile that draws its label and value inside and slides as you drag.
   - Live: https://avaraui.com/view/range-slider/tile
   - Best for: settings panels with several labelled controls, such as colour channels
   - Avoid if: you need a range with two thumbs
   - Traits: label inside, value inside, compact tile
   - Install: `npx shadcn@latest add @avara-ui/range-slider`
   - Set these props: `{"variant":"tile"}`
   - Docs: https://avaraui.com/docs/nextjs/range-slider#tile
6. **Flight** (`flight`): A glowing bar with a plane at its tip and a readout on the right.
   - Live: https://avaraui.com/view/range-slider/flight
   - Best for: travel and booking pages, or a playful progress-like picker
   - Avoid if: you need two thumbs or a sober admin look
   - Traits: glow from theme colour, plane thumb, single thumb
   - Install: `npx shadcn@latest add @avara-ui/range-slider`
   - Set these props: `{"variant":"flight"}`
   - Docs: https://avaraui.com/docs/nextjs/range-slider#flight
7. **Circular dial** (`circular`): A ring dial with a gap between fill and track; children sit in the middle.
   - Live: https://avaraui.com/view/range-slider/circular
   - Best for: thermostat, volume or timer style controls with a central readout
   - Avoid if: space is a thin strip
   - Traits: ring, centre content slot, separate CircularRangeSlider export
   - Install: `npx shadcn@latest add @avara-ui/range-slider`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/range-slider#circular

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value`, `defaultValue` | `number \| [number, number]` | the midpoint | One thumb or two. Set `value` to control it. |
| `onValueChange` | `(value) => void` | - | Fires on every move, in the same shape as `value`. |
| `min`, `max`, `step` | `number` | `0`, `100`, `1` | The scale and its snap size. |
| `format` | `(value: number) => string` | `String` | Text for the readout and screen readers. |
| `label` | `string` | - | Accessible name for the thumbs. Not drawn. |
| `marks` | `number[]` | - | Values labelled under the track. `RangeSlider` only. |
| `formatMark` | `(value: number) => string` | `format` | Text for each mark, such as `String` for bare numbers. `RangeSlider` only. |
| `children` | `ReactNode` | - | Drawn in the middle of the ring. `CircularRangeSlider` only. |
| `variant` | `"pill" \| "classic" \| "dotted" \| "tile" \| "flight"` | `"pill"` | The skin. `RangeSlider` only. `classic` adds step ticks and a value bubble. `tile` draws `label` and the value inside; `flight` takes one thumb. |
| `disabled` | `boolean` | `false` | Fades the slider and ignores input. |

## Works with other components

- Put it in a [Card](https://avaraui.com/docs/nextjs/card) or a filter sidebar filter sidebar.
- For a plain shadcn input slider, use `ui/slider`.

## How do I make a price range slider?

Pass a two-number `defaultValue`, such as `[240, 720]`, and a `format` that adds the currency. `onValueChange` returns `[from, to]`.

## How do I control the value?

Set `value` and update it in `onValueChange`. With only `defaultValue` the slider keeps its own state.

## Is it keyboard accessible?

Yes. Each thumb is focusable. Arrow keys move one `step`, PageUp and PageDown move a tenth of the scale, and Home and End jump to the ends. `aria-valuetext` uses your `format`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/range-slider
