---
title: "Shadcn Counter Section"
description: "Shadcn Counter Section. Stats sections whose figures roll, blur or count up when scrolled into view: growth cards, feature tiles, impact cards."
url: https://avaraui.com/docs/nextjs/counter-section
---

# Shadcn Counter Section

Stats sections whose figures roll, blur or count up when scrolled into view: growth cards, feature tiles, impact cards, a divider grid and two kinds of metric card.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/counter-scrub-cards.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/counter-scrub-cards
```

## Counter Scrub Cards: orders

Point at the curve, or focus it and use the arrow keys, to read any day.

- Pass `series` as { label, value }[] and pick the colour with tone.

```tsx
"use client";

import { CounterScrubCards } from "@/components/custom/blocks/CounterScrubCardsBlock";

const series = (values: number[]) =>
  values.map((value, i) => ({ label: `${String(i + 1).padStart(2, "0")} Apr, 2025`, value }));

// Point at a curve (or focus it and use the arrow keys) to read any day.
const stats = [
  {
    title: "Total orders", value: 1054, note: "+330 today", change: "56.4%", trend: "up" as const,
    period: "Past 30 days", tone: "positive" as const, defaultIndex: 3,
    series: series([12, 16, 18, 20, 24, 30, 38, 50, 66, 88, 114, 142, 170, 196, 218, 236, 250, 262, 270, 276, 281, 285, 288, 291, 293, 295, 296, 297, 298, 300]),
  },
  {
    title: "Unfulfilled", value: 233, note: "18 today", change: "21.8%", trend: "up" as const,
    period: "Past 30 days", tone: "negative" as const, defaultIndex: 19,
    series: series([2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 6, 6, 7, 7, 8, 9, 9, 10, 11, 12, 16, 22, 30, 42, 58, 76, 98, 124, 152, 180]),
  },
];

export default function OrdersCounter() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CounterScrubCards stats={stats} />
      </div>
    </div>
  );
}
```

## About Shadcn Counter Section

**What it is.** Six items for the proof section of a landing page or a dashboard: `CounterSection` (growth cards), `CounterFeatureTiles`, `CounterImpactCards`, `CounterDividerGrid`, `CounterTrendCards` and `CounterScrubCards`. Each is its own item with its own data, so you install only the design you use.

**How it is built.** Every figure is the [Animated Number](https://avaraui.com/docs/nextjs/animated-number), so GSAP is the only animation library. `effect` is `roll`, `blur` or `count`. The divider grid uses the sliding hover highlight, the trend cards use the [Select](https://avaraui.com/docs/nextjs/select) for their period dropdown, and the scrub cards read a curve with the pointer or the arrow keys. Everything reads theme tokens, so a theme preset recolours the dark panel, the curves and the tints, and `prefers-reduced-motion` shows the final state at once.

**When to use it.** Place one under a hero or a feature section as proof. Use growth cards or the divider grid for plain numbers, feature tiles for three headline results, impact cards when you have illustrations, and the trend or scrub cards when each number comes with a curve. The figures sit side by side from `md` and stack on a phone.

## For AI agents

**When to use**

- A row of headline numbers (customers, uptime, revenue) on a landing page
- Metric cards with a curve for a dashboard header

**When not to**

- A single number that updates live: use [Animated Number](https://avaraui.com/docs/nextjs/animated-number)
- A trend with axes and several series: use [Chart](https://avaraui.com/docs/nextjs/chart)

**Agent notes**

- Six registry items: `counter-section` (`CounterSection`), `counter-feature-tiles`, `counter-impact-cards`, `counter-divider-grid`, `counter-trend-cards` and `counter-scrub-cards`, each imported from `@/components/custom/blocks/<Name>Block`. Ask which look the user wants, then install only that item.
- `counter-section` and the tiles take `CounterStat[]` (`icon` is an animated icon component, not an element). Set `decimals` for fractional values.
- `counter-impact-cards` needs artwork passed as `media`. `counter-trend-cards` needs `periods` for the dropdown. `counter-scrub-cards` needs a `series` of at least two points per card.
- Wrap it in your own max width and padding. The sections have none.

**Ask before you pick.** This page has 6 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 6 options as live previews: https://avaraui.com/view/counter-section

**When to use it.** Stats sections for a landing page or a dashboard: big numbers that roll, blur or count up as they scroll into view. Six designs, each its own item.

**When to use something else:**

- [Animated Number](https://avaraui.com/docs/nextjs/animated-number): for one counting figure rather than a whole stats section.
- [Chart](https://avaraui.com/docs/nextjs/chart): when the story is a trend with axes and several series.

**Gotchas:**

- Every design is its own registry item: install only the one the user picks.
- `counter-impact-cards` takes its pictures as `media` nodes; the user supplies the artwork.
- `counter-trend-cards` installs the Select item for its period dropdown.

### The 6 variants

1. **Growth cards** (`growth-cards`): A card per stat, each lifting on hover, with the digits blurring in.
   - Live: https://avaraui.com/view/counter-section/growth-cards
   - Best for: growth and traction numbers; fintech and marketplaces
   - Avoid if: you have more than six stats; you want one calm tray
   - Traits: card per stat, blur effect, hover lift
   - Install: `npx shadcn@latest add @avara-ui/counter-section`
   - Docs: https://avaraui.com/docs/nextjs/counter-section#counter-section-growth-cards
2. **Feature tiles** (`feature-tiles`): Three tiles: a wide solid-primary feature tile with a huge figure and two frosted ones.
   - Live: https://avaraui.com/view/counter-section/feature-tiles
   - Best for: three headline results; wellness, education and consumer apps
   - Avoid if: you have more than four stats
   - Traits: solid primary feature tile, huge figure, icon per tile, stacks on a phone
   - Install: `npx shadcn@latest add @avara-ui/counter-feature-tiles`
   - Docs: https://avaraui.com/docs/nextjs/counter-section#counter-feature-tiles-feature-tile
3. **Impact cards** (`impact-cards`): A figure beside an illustration on a warm card, with a note along the bottom edge.
   - Live: https://avaraui.com/view/counter-section/impact-cards
   - Best for: impact and community numbers; brands with a mascot or illustration style
   - Avoid if: you have no artwork to put in the cards
   - Traits: illustration slot, tint rising from the bottom, alternating sides
   - Install: `npx shadcn@latest add @avara-ui/counter-impact-cards`
   - Docs: https://avaraui.com/docs/nextjs/counter-section#counter-impact-cards-with-illustrations
4. **Divider grid** (`divider-grid`): Six figures on a grid of fading hairlines under a centred header, with a sliding hover highlight.
   - Live: https://avaraui.com/view/counter-section/divider-grid
   - Best for: a platform statistics section; five to nine short numbers with labels
   - Avoid if: each stat needs its own card; you need icons or change chips
   - Traits: fading hairlines, small coloured suffix, sliding hover highlight
   - Install: `npx shadcn@latest add @avara-ui/counter-divider-grid`
   - Docs: https://avaraui.com/docs/nextjs/counter-section#counter-divider-grid-platform-statistics
5. **Trend cards** (`trend-cards`): Three insight cards with a period dropdown, a big figure and a curve that draws itself in.
   - Live: https://avaraui.com/view/counter-section/trend-cards
   - Best for: marketing and sales insights; the same figure for day, week and month
   - Avoid if: you have real chart data with axes
   - Traits: period dropdown, three curve shapes, round action button
   - Install: `npx shadcn@latest add @avara-ui/counter-trend-cards`
   - Docs: https://avaraui.com/docs/nextjs/counter-section#counter-trend-cards-insights
6. **Scrub cards** (`scrub-cards`): Two metric cards with a tall figure and a curve you can read point by point.
   - Live: https://avaraui.com/view/counter-section/scrub-cards
   - Best for: orders, signups or any daily series; a dashboard header row
   - Avoid if: you have no per-day series to read
   - Traits: tooltip follows the pointer, arrow keys work, positive and negative tones
   - Install: `npx shadcn@latest add @avara-ui/counter-scrub-cards`
   - Docs: https://avaraui.com/docs/nextjs/counter-section#counter-scrub-cards-orders

## Props Reference

### CounterSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `CounterStat[]` | Required | One card per stat. |
| `effect` | `"roll" \| "blur" \| "count"` | `"blur"` | How the figures arrive. |
| `eyebrow`, `heading`, `description` | `string` | None | The header copy. Each is optional. |
| `children` | `ReactNode` | None | Buttons or links under the description. |

### CounterStat

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | Required | The number the figure settles on. |
| `label` | `string` | Required | The title above the figure (the caption in feature tiles). |
| `prefix`, `suffix` | `string` | None | Text around the number, such as `$` or `%`. |
| `decimals` | `number` | `0` | Decimal places shown. |
| `sublabel` | `string` | None | A short note under the figure. |
| `change`, `trend` | `string`, `"up" \| "down"` | None, `"up"` | A chip such as `+38%`. Up is green, down is red. |
| `icon` | `IconComponent` | None | An animated icon shown before the label. |

### CounterFeatureTiles

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `CounterStat[]` | Required | One tile per stat. With three, the first is twice as wide. |
| `effect` | `"roll" \| "blur" \| "count"` | `"blur"` | How the figures arrive. |

### CounterImpactCards

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `CounterImpactStat[]` | Required | `value`, `label`, `prefix`, `suffix`, `decimals`, `note` and `media`. |
| `heading`, `description` | `string` | None | The centred header. |
| `effect` | `"roll" \| "blur" \| "count"` | `"blur"` | How the figures arrive. |

### CounterDividerGrid

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `CounterGridStat[]` | Required | `value`, `label`, `prefix`, `suffix`, `decimals`. Three columns from `md`. |
| `badge`, `heading`, `description` | `string` | None | The centred header. |
| `effect` | `"roll" \| "blur" \| "count"` | `"roll"` | How the figures arrive. |

### CounterTrendCards

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `CounterTrendStat[]` | Required | `title`, `label`, `caption`, `value` or `periods`, `defaultPeriod`, `shape`, `color`, `href`. |
| `ctaLabel` | `string` | `"View details"` | The round button's accessible name. |
| `effect` | `"roll" \| "blur" \| "count"` | `"blur"` | How the figures arrive and change. |

### CounterScrubCards

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `CounterScrubStat[]` | Required | `title`, `value`, `series`, `note`, `change`, `trend`, `period`, `tone`, `defaultIndex`, `unit`. |
| `effect` | `"roll" \| "blur" \| "count"` | `"roll"` | How the figures arrive. |

## Works with other components

- Put it under a [Hero](https://avaraui.com/docs/nextjs/hero) as proof, then follow with [Review Section](https://avaraui.com/docs/nextjs/reviews) or [CTA Section](https://avaraui.com/docs/nextjs/cta-section) to turn proof into action.
- Use [Animated Number](https://avaraui.com/docs/nextjs/animated-number) alone when you need one counting figure, not a section.
- Use [Chart](https://avaraui.com/docs/nextjs/chart) when the story is a full trend with axes, not a total with a curve.

## Which counter section do I install?

Install `counter-section` for growth cards, `counter-feature-tiles` for three headline results, `counter-impact-cards` when you have illustrations, `counter-divider-grid` for a grid of short statistics, `counter-trend-cards` for cards with a period dropdown, and `counter-scrub-cards` for cards with a readable daily curve.

## What is the difference between roll, blur and count?

`roll` slides each changing digit in like an odometer, `blur` fades each digit in out of a blur, and `count` ticks the whole number up. They are values of `effect`.

## How do I read a point on the scrub cards?

Point at the curve, or focus it and press the arrow, Home or End keys. The curve is a `role="slider"`, and the dashed rule and tooltip move to the nearest point of `series`.

## Why does my decimal number show as a whole number?

Set `decimals` on the stat. Without it, `2.4` is formatted with no decimal places.

## Do the numbers animate for people who prefer reduced motion?

No. With `prefers-reduced-motion`, the figures and the entrance show their final state at once, and the sliding highlight fades without moving.

## Does the sliding highlight work on touch screens?

The divider grid's sliding hover highlight ignores touch input, so a phone shows the grid without it. The numbers animate the same on every device.

---

Live previews and every example: https://avaraui.com/docs/nextjs/counter-section
