---
title: "Shadcn Data Flow"
description: "Shadcn Data Flow. A section showing data sources feeding one central node that fans out to results."
url: https://avaraui.com/docs/nextjs/data-flow
---

# Shadcn Data Flow

A section that draws sources, a core and results, joined by connectors measured from the cards.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/data-flow.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/data-flow
```

## Sources, core, outputs

Three columns on desktop with soft glowing curves between them; below that the columns stack. Reload the preview to watch the reveal again.

- `Source` is a group of platforms: a `title`, a `count` pill and `items` of `{ label, icon }` shown as chips.
- `Core` is the node in the middle. Every source line ends here and every output line starts here.
- `Output` is a result card: a `title`, a `badge` pill and whatever you put inside, built from `DataFlow.Row`, `DataFlow.Tag` and `DataFlow.Pill`.
- List phrases from the intro in `highlights` and they are selected iOS-style, each phrase matched once, in order.

```tsx
"use client";

import Button from "@/components/custom/blocks/Button";
import { DataFlow } from "@/components/custom/blocks/DataFlowBlock";
import { StarRating } from "@/components/custom/blocks/StarRatingBlock";
import {
  AppStoreIcon,
  CapterraIcon,
  G2Icon,
  GooglePlayIcon,
  RedditIcon,
  StripeIcon,
  UpworkIcon,
  YCombinatorIcon,
} from "@/components/custom/blocks/Icons";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  HandshakeIcon,
  TrendingUpIcon,
} from "@/components/custom/ui/animated-icons";

// The store marks sit white on black tiles, as store badges do; two platforms
// have no public mark and get a tinted tile with a glyph instead.
function Tile({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <span className="grid h-5 w-5 place-items-center rounded-[5px] text-white" style={{ backgroundColor: bg }}>
      {children}
    </span>
  );
}

const SOURCES = [
  {
    title: "App marketplaces",
    count: "2 sources",
    items: [
      { label: "App Store", icon: <Tile bg="#141414"><AppStoreIcon size={13} fill="currentColor" /></Tile> },
      { label: "Google Play", icon: <Tile bg="#141414"><GooglePlayIcon size={11} fill="currentColor" /></Tile> },
    ],
  },
  {
    title: "Review sites",
    count: "4 sources",
    items: [
      { label: "G2", icon: <G2Icon size={20} /> },
      { label: "Capterra", icon: <CapterraIcon size={20} /> },
      { label: "Reddit", icon: <RedditIcon size={20} /> },
      { label: "Upwork", icon: <UpworkIcon size={20} /> },
    ],
  },
  {
    title: "Revenue data",
    count: "4 sources",
    items: [
      { label: "Stripe", icon: <StripeIcon size={20} /> },
      { label: "TrustMRR", icon: <Tile bg="#2563eb"><TrendingUpIcon className="size-3" /></Tile> },
      { label: "Acquire.com", icon: <Tile bg="#1d4ed8"><HandshakeIcon className="size-3" /></Tile> },
      { label: "Y Combinator", icon: <YCombinatorIcon size={20} /> },
    ],
  },
];

export default function Intelligence() {
  return (
    <DataFlow
      reveal="immediate"
      eyebrow="Connected insight"
      heading="Turning Signals into Ideas"
      intro="We monitor 10 sources, comb through a mountain of complaints, reviews and revenue data, and surface startup ideas people already want."
      highlights={["10 sources", "a mountain of complaints", "startup ideas people already want"]}
    >
      {SOURCES.map((s) => (
        <DataFlow.Source key={s.title} title={s.title} count={s.count} items={s.items} />
      ))}

      <DataFlow.Core title="Signal Engine" subtitle="Machine-learning pipeline" />

      <DataFlow.Output title="Market Research Briefs" badge="3,432 niches">
        <div className="flex flex-wrap gap-1.5">
          <DataFlow.Tag>Stage: Emerging</DataFlow.Tag>
          <DataFlow.Tag>Saturation: High</DataFlow.Tag>
          <DataFlow.Tag>Theme: AI Reporting</DataFlow.Tag>
        </div>
        <Button variant="default" size="sm" iconLeft={<DownloadIcon className="size-3" />} className="h-8 rounded-full px-3 text-[11px] shadow-none">
          Download CSV
        </Button>
      </DataFlow.Output>

      <DataFlow.Output title="Top User Frustrations" badge="200K+ logged">
        <DataFlow.Row>
          HR software won’t connect cleanly
          <DataFlow.Pill>Need: 8.0</DataFlow.Pill>
        </DataFlow.Row>
        <DataFlow.Row>
          Flaky syncing derails everyday work
          <DataFlow.Pill>Need: 8.5</DataFlow.Pill>
        </DataFlow.Row>
      </DataFlow.Output>

      <DataFlow.Output title="Ranked Startup Ideas" badge="15,000+ rated">
        <DataFlow.Row className="bg-emerald-50 text-[11px] leading-snug text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
          <span>
            <strong className="font-semibold">Idea:</strong> Do-it-yourself reporting tool for agencies, with buyers already waiting
          </span>
        </DataFlow.Row>
        <div className="flex justify-end">
          <Button variant="default" size="sm" iconRight={<ArrowUpRightIcon className="size-3" />} className="h-8 rounded-full px-3 text-[11px] shadow-none">
            Build this
          </Button>
        </div>
      </DataFlow.Output>

      <DataFlow.Output title="Raw Customer Reviews" badge="1M+ read">
        <DataFlow.Row className="flex-col items-stretch gap-1.5">
          <span className="flex items-center justify-between">
            <StarRating rating={2} size={10} showText={false} activeColor="text-primary" inactiveColor="text-foreground/15" className="gap-0" role="img" aria-label="2 out of 5" />
            <a href="#" className="inline-flex items-center gap-0.5 text-[10px] font-medium text-foreground/60 transition-colors duration-500 hover:text-foreground">
              Open on G2 <ArrowUpRightIcon className="size-2.5" />
            </a>
          </span>
          <span className="text-[11px] italic text-foreground/70">
            &ldquo;Still can&rsquo;t sync with my calendar, so I&rsquo;m stuck juggling two apps&hellip;&rdquo;
          </span>
        </DataFlow.Row>
      </DataFlow.Output>
    </DataFlow>
  );
}
```

## About Shadcn Data Flow

**What it is.** `DataFlow` shows where data comes from and what comes out: source cards on the left feed one core node in the middle, which fans out to result cards on the right. Every card is a named part (`Source`, `Core`, `Output`), so the content is yours, and any number of sources and outputs works.

**How it is built.** It is built on [Flowchart](https://avaraui.com/docs/nextjs/flowchart) and [Apple Select](https://avaraui.com/docs/nextjs/apple-select), which install with it, and uses no animation library. One timeline plays when the section first appears: every part blurs in, top to bottom, left to right (heading, sources, lines, core, lines, outputs). Afterwards only a soft glow travels along each line. Chips and rows share one hover highlight that slides between them, and it all holds still under `prefers-reduced-motion`.

**When to use it.** Use it for an integrations, "how it works" or AI pipeline section on a landing page, where the point is the flow from inputs to results.

## For AI agents

**When to use**

- A "sources to result" diagram on a product or integrations page
- An AI or data-pipeline explainer with cards on both sides of a core

**When not to use**

- A canvas of draggable nodes: use [Flowchart](https://avaraui.com/docs/nextjs/flowchart)
- A linear set of steps: use [Arc Process](https://avaraui.com/docs/nextjs/arc-process)

**Agent notes**

- Import `{ DataFlow }` and its parts from `@/components/custom/blocks/DataFlowBlock`. It is one registry item that also installs Flowchart and Apple Select.
- Put `Source`, `Core` and `Output` as children. `heading` is required; `intro` plus `highlights` picks out phrases in it; `accent` pins the glow colour.
- Below `lg` the columns stack and the curves are replaced by short spines with a drifting dot.

## Props Reference

### DataFlow

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | — | The headline. |
| `eyebrow` | `ReactNode` | — | Small tracked line above the headline. |
| `intro` | `string` | — | Paragraph under the headline, rendered by `AppleSelect`. |
| `highlights` | `string[]` | `[]` | Phrases from `intro` to select, each matched once in order of appearance. |
| `accent` | `string` | theme primary | Colour of the travelling glow and of any `bg-primary` inside the cards. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the sequence plays. |
| `children` | `ReactNode` | — | Any number of `Source` and `Output` parts and one `Core`, in any order. |

### DataFlow.Source

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Group name, set small in caps. |
| `count` | `string` | — | Pill in the corner, e.g. `"4 sources"`. |
| `items` | `&#123; label: string; icon?: ReactNode &#125;[]` | — | The platforms, as chips. |

### DataFlow.Core

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The node's name. |
| `subtitle` | `string` | — | Small caps line under it. |

### DataFlow.Output

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card heading. |
| `badge` | `string` | — | Pill in the corner, e.g. `"200K+ logged"`. |
| `children` | `ReactNode` | — | The card body, stacked with a small gap. |

### DataFlow.Pill, DataFlow.Tag, DataFlow.Row

Plain styled elements that take `className` and children: a soft tinted pill, a grey chip, and a quiet grey row with its contents spaced apart. Rows join the card's sliding hover highlight. Use them inside `Output` so the cards share one vocabulary.

## Works with other components

- It is built on [Flowchart](https://avaraui.com/docs/nextjs/flowchart); use that directly for a fixed canvas with draggable nodes.
- Fill output cards with [Star Rating](https://avaraui.com/docs/nextjs/star-rating) or [Button](https://avaraui.com/docs/nextjs/button) as the example does.
- Follow it with [Platform Grid](https://avaraui.com/docs/nextjs/platform-grid) to list everything the product connects to.

## How the lines are drawn

The section measures its cards after layout and lays a cubic curve from each source's right edge to the core's left edge, and from the core's right edge to each output's left edge. A `ResizeObserver` re-measures whenever the board changes size, so the lines follow the layout instead of being drawn for one width. Below `lg` the columns stack and the curves would have to cross the cards, so they are hidden and short spines with a drifting dot mark the flow instead.

Each curve is a `FlowConnection` from [Flowchart](https://avaraui.com/docs/nextjs/flowchart), in the fluid layout this section added to it: a hairline that draws itself in on mount, a blurred halo under it, and a short bright dash (`flowDash`) travelling along it. The glow follows the theme's primary colour; pass `accent` to pin it.

```tsx
<DataFlow accent="#f26522" heading="Turning Signals into Ideas">
  …
</DataFlow>
```

## How many sources and outputs can I add?

Any number, in any order. Output cards take whatever you put inside, and the connectors move with them when you add a source or make an output taller.

## What happens on a phone?

Below the `lg` breakpoint the columns stack and the curves would have to cross the cards, so they are hidden and short spines with a drifting dot mark the flow instead.

## How do I stop the moving glow?

It stops by itself under `prefers-reduced-motion`, and the lines and cards show at once. Pass `accent` to pin its colour instead of following `--primary`.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/data-flow
