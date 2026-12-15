---
title: "Shadcn Platform Grid"
description: "Shadcn Platform Grid. A hairline feature grid of icon tiles and larger 2×2 feature cards, with a wave entrance on scroll."
url: https://avaraui.com/docs/nextjs/platform-grid
---

# Shadcn Platform Grid

A hairline grid of product tiles and 2×2 features, with a pointer spotlight.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/platform-grid.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/platform-grid
```

## Fifty-six cells, four features

Eight columns at desktop, narrowing to two; the features stay 2×2 throughout. Move the pointer across the grid and hover a feature.

- `Tile` is an `icon` and a `label`. Give it an `href` and it renders as a link; `linkComponent` swaps in your router's Link.
- `Feature` spans two columns and two rows. Its children sit on a `TiltedCard`, with the `icon` and `label` beneath.
- `Mock` is the small white card the example puts on every feature; `Pill` is the vocabulary inside it. Put anything you like there instead.

```tsx
"use client";

import {
  ArrowLeftRight,
  BadgeDollarSign,
  BarChart3,
  BookOpen,
  Bot,
  Box,
  Calculator,
  ChartLine,
  ClipboardList,
  Copy,
  Database,
  DollarSign,
  FileText,
  Flame,
  Globe,
  Grid2x2,
  HeartHandshake,
  Landmark,
  LayoutGrid,
  Lightbulb,
  MessageSquare,
  MessagesSquare,
  PackageOpen,
  Puzzle,
  Radio,
  Rocket,
  Scissors,
  Search,
  Sparkles,
  Star,
  Store,
  Tag,
  Trophy,
  Wrench,
  Zap,
} from "lucide-react";
import { PlatformGrid } from "@/components/custom/blocks/PlatformGridBlock";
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

// A small mark on a dark tile, the way store badges are drawn.
const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="grid h-4 w-4 place-items-center rounded-[4px] bg-foreground text-background">
    {children}
  </span>
);

const StoreBadges = () => (
  <span className="flex items-center gap-1">
    <Badge><AppStoreIcon size={10} fill="currentColor" /></Badge>
    <Badge><GooglePlayIcon size={9} fill="currentColor" /></Badge>
  </span>
);

// Tiles and features are written in reading order; at eight columns dense
// packing tucks each 2×2 feature into the gap the tiles leave for it.
export default function Platform() {
  return (
    <PlatformGrid
      eyebrow="The complete toolkit"
      heading={<>All Your Research<br />Under One Roof</>}
      intro="Over 40 datasets, pipelines and utilities to spot, test and ship your next product."
      className="max-w-6xl pb-10 overflow-hidden rounded-[28px] border border-border"
    >
      <PlatformGrid.Tile icon={<Grid2x2 />} label="Maker Hub" href="#" />
      <PlatformGrid.Tile icon={<Rocket />} label="Launch Playbook" href="#" />
      <PlatformGrid.Tile icon={<Sparkles />} label="Ideas MCP Server" href="#" />
      <PlatformGrid.Tile icon={<Bot />} label="Reddit Connector" href="#" />
      <PlatformGrid.Tile icon={<MessageSquare />} label="Ask the Data" href="#" />
      <PlatformGrid.Tile icon={<Star />} label="Verified Revenue" href="#" />
      <PlatformGrid.Tile icon={<DollarSign />} label="Stripe Benchmarks" href="#" />
      <PlatformGrid.Tile icon={<StripeIcon fill="currentColor" />} label="Stripe Customers" href="#" />
      <PlatformGrid.Tile icon={<Store />} label="Deals for Sale" href="#" />
      <PlatformGrid.Tile icon={<HeartHandshake />} label="Acquire.com Listings" href="#" />

      <PlatformGrid.Feature icon={<G2Icon />} label="G2 Insights" href="#">
        <PlatformGrid.Mock>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] font-semibold">Inbox App</span>
            <PlatformGrid.Pill>Score: 8.4</PlatformGrid.Pill>
          </div>
          <p className="truncate text-[7px] text-foreground/50">Most of 1,380 low ratings blame sync errors</p>
          <div className="flex items-center justify-between pt-0.5">
            <PlatformGrid.Pill tone="soft">24 vendors</PlatformGrid.Pill>
            <PlatformGrid.Pill tone="accent">↓ Download</PlatformGrid.Pill>
          </div>
        </PlatformGrid.Mock>
      </PlatformGrid.Feature>

      <PlatformGrid.Feature icon={<CapterraIcon />} label="Capterra Insights" href="#">
        <PlatformGrid.Mock>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] font-semibold">Team Review Tool</span>
            <PlatformGrid.Pill>Score: 7.9</PlatformGrid.Pill>
          </div>
          <p className="truncate text-[7px] text-foreground/50">Calendar integrations keep breaking</p>
          <div className="flex items-center gap-1 pt-0.5">
            <PlatformGrid.Pill tone="soft">52 vendors</PlatformGrid.Pill>
            <PlatformGrid.Pill tone="soft">2,690 reviews</PlatformGrid.Pill>
          </div>
        </PlatformGrid.Mock>
      </PlatformGrid.Feature>

      <PlatformGrid.Tile icon={<Landmark />} label="Funding Rounds" href="#" />
      <PlatformGrid.Tile icon={<YCombinatorIcon fill="currentColor" />} label="YC Startups" href="#" />
      <PlatformGrid.Tile icon={<Puzzle />} label="AI Skill Packs" href="#" />
      <PlatformGrid.Tile icon={<Box />} label="Starter Kit" href="#" />
      <PlatformGrid.Tile icon={<Scissors />} label="Web Clipper" href="#" />
      <PlatformGrid.Tile icon={<Zap />} label="Launch Tracker" href="#" />
      <PlatformGrid.Tile icon={<Copy />} label="Clone Ideas" href="#" />
      <PlatformGrid.Tile icon={<FileText />} label="Weekly Brief" href="#" />

      <PlatformGrid.Feature icon={<RedditIcon />} label="Reddit Insights" href="#">
        <PlatformGrid.Mock>
          <p className="text-[8px] italic leading-snug text-foreground/70">
            &ldquo;Switching between three apps for every client is wearing me out&rdquo;
          </p>
          <div className="flex flex-wrap gap-1">
            <PlatformGrid.Pill tone="soft">urgent</PlatformGrid.Pill>
            <PlatformGrid.Pill tone="soft">founder</PlatformGrid.Pill>
            <PlatformGrid.Pill tone="soft">may cancel</PlatformGrid.Pill>
          </div>
          <div className="flex items-center justify-between pt-0.5">
            <PlatformGrid.Pill>Frustration</PlatformGrid.Pill>
            <PlatformGrid.Pill tone="accent">Open pipeline →</PlatformGrid.Pill>
          </div>
        </PlatformGrid.Mock>
      </PlatformGrid.Feature>

      <PlatformGrid.Feature icon={<StoreBadges />} label="App Store Insights" href="#">
        <PlatformGrid.Mock>
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-[4px] bg-primary text-primary-foreground">
              <ClipboardList size={9} />
            </span>
            <span className="text-[9px] font-semibold">Weekly Meal Planner</span>
          </div>
          <p className="text-[7px] text-foreground/50">
            <span className="text-primary">★</span> 4.1 · 18 reviews · Paid
          </p>
          <div className="flex items-center justify-between pt-0.5">
            <PlatformGrid.Pill>Usability gaps</PlatformGrid.Pill>
            <PlatformGrid.Pill tone="accent">Read report</PlatformGrid.Pill>
          </div>
        </PlatformGrid.Mock>
      </PlatformGrid.Feature>

      <PlatformGrid.Tile icon={<LayoutGrid />} label="Lookalike Apps" href="#" />
      <PlatformGrid.Tile icon={<Database />} label="Problem Library" href="#" />
      <PlatformGrid.Tile icon={<Lightbulb />} label="Solution Library" href="#" />
      <PlatformGrid.Tile icon={<Flame />} label="User Frustrations" href="#" />
      <PlatformGrid.Tile icon={<MessagesSquare />} label="Complaint Archive" href="#" />
      <PlatformGrid.Tile icon={<PackageOpen />} label="Product Hunt Launches" href="#" />
      <PlatformGrid.Tile icon={<StoreBadges />} label="App Store Library" href="#" />
      <PlatformGrid.Tile icon={<UpworkIcon />} label="Upwork Demand" href="#" />
      <PlatformGrid.Tile icon={<BadgeDollarSign />} label="Idea Scorer" href="#" />
      <PlatformGrid.Tile icon={<Radio />} label="Live Feed" href="#" />
      <PlatformGrid.Tile icon={<ClipboardList />} label="Request a Dataset" href="#" />
      <PlatformGrid.Tile icon={<Trophy />} label="Rankings" href="#" />
      <PlatformGrid.Tile icon={<Tag />} label="Feature Requests" href="#" />
      <PlatformGrid.Tile icon={<Calculator />} label="App Income Estimator" href="#" />
      <PlatformGrid.Tile icon={<ChartLine />} label="MRR Estimator" href="#" />
      <PlatformGrid.Tile icon={<Calculator />} label="Valuation Estimator" href="#" />
      <PlatformGrid.Tile icon={<BarChart3 />} label="Metrics Board" href="#" />
      <PlatformGrid.Tile icon={<ArrowLeftRight />} label="Idea Spark" href="#" />
      <PlatformGrid.Tile icon={<Search />} label="Keyword Finder" href="#" />
      <PlatformGrid.Tile icon={<Globe />} label="Domain Finder" href="#" />
      <PlatformGrid.Tile icon={<Wrench />} label="Free Utilities" href="#" />
      <PlatformGrid.Tile icon={<BookOpen />} label="Docs" href="#" />
    </PlatformGrid>
  );
}
```

## About Shadcn Platform Grid

**What it is.** Everything a product offers as one hairline grid: small tiles with an icon and a name, and a few 2×2 features that show a piece of the product on a tilting card. The tiles rise in as a wave from the centre when the section scrolls into view, then a soft spotlight follows the pointer.

**How it is built.** It is built on [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card) for the feature cards, and platform marks come from the library's `icons` item. Everything else is Tailwind with theme tokens and no animation library. The spotlight is two CSS variables written to the grid element, so moving the mouse never re-renders the tiles. Reduced motion skips the wave and the spotlight.

**When to use it.** Use it for an integrations or "works with" section, a feature catalogue or a tools directory. Cells are named parts (`Tile`, `Feature`, plus `Mock` and `Pill` for a feature's card). Tiles with an `href` are real links.

## For AI agents

**When to use**

- An integrations, platforms or tools catalogue on a landing page
- A feature grid that mixes small tiles with a few highlighted features

**When not to use**

- A bento layout of mixed marketing cards: use [Bento Showcase](https://avaraui.com/docs/nextjs/bento-showcase)
- A flow from sources to results: use [Data Flow](https://avaraui.com/docs/nextjs/data-flow)

**Agent notes**

- Import `{ PlatformGrid }` and its `Tile` and `Feature` parts from `@/components/custom/blocks/PlatformGridBlock`. `heading` is required.
- Order the children for the widest layout. The grid uses `grid-auto-flow: dense` and sorts narrower layouts itself.
- `accent` colours the spotlight and hovered icons; `reveal` and `fadeEdges` tune the entrance and edges.

## Props Reference

### PlatformGrid

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | — | The headline; use `<br />` for a deliberate break. |
| `eyebrow` | `ReactNode` | — | Small tracked line above the headline. |
| `intro` | `ReactNode` | — | Paragraph under the headline. |
| `accent` | `string` | theme primary | Colour of hovered icons, accent pills and the spotlight. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the wave plays. |
| `fadeEdges` | `boolean` | `true` | Mask the outer columns from `lg` up. |
| `children` | `ReactNode` | — | Any number of `Tile` and `Feature` parts, in the order you want at the widest layout. |

### PlatformGrid.Tile and PlatformGrid.Feature

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | — | Any icon; sized to 18px in a tile, 20px in a feature. |
| `label` | `string` | — | The name. |
| `href` | `string` | — | Render as a link. |
| `linkComponent` | `ElementType` | `"a"` | Your router's Link, used when `href` is set. |
| `children` | `ReactNode` | — | Feature only: what sits on the tilting card. |

### PlatformGrid.Mock and PlatformGrid.Pill

`Mock` is a small white card with a little padding and a vertical gap between its children. `Pill` takes a `tone` — `"ink"` (default, solid black), `"accent"` (the primary colour) or `"soft"` (a grey chip) — and both accept `className`.

## Works with other components

- Pair with [Data Flow](https://avaraui.com/docs/nextjs/data-flow) to show how the platforms connect.
- Use [Bento Showcase](https://avaraui.com/docs/nextjs/bento-showcase) for a looser marketing grid.
- Its feature cards are [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card).

## How the grid packs

The grid is `grid-auto-flow: dense`: cells are placed in source order into the first slot they fit, and a 2×2 feature that will not fit on the current row is held until it does while smaller tiles fill in behind it. At eight columns the example's features land in the middle because they are listed after the second tile of the second row; at four columns they simply pack where they fit. Order your children for the widest layout and let the narrower ones sort themselves out.

Every tile is `aspect-square`, so a feature spanning two columns is exactly two tiles tall and the rows stay even. Hairlines are drawn as each tile's right and bottom border, with the grid supplying the top and left edge, so there is one line between any two cells and never a double.

## Why is every tile square?

Every tile is `aspect-square`, so a feature spanning two columns is exactly two tiles tall and the rows stay even.

## Can tiles be links?

Yes. A tile with an `href` is a real link with a visible focus state, and hover and focus share one treatment.

## What does reduced motion change?

The entrance wave and the pointer spotlight are skipped.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/platform-grid
