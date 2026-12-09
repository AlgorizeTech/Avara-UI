---
title: "Shadcn Timeline"
description: "Shadcn Timeline. A vertical timeline for order tracking, release notes and roadmaps, with status nodes, a line that fills as work completes."
url: https://avaraui.com/docs/nextjs/timeline
---

# Shadcn Timeline

A vertical timeline for order tracking, release notes and roadmaps, with status nodes, a line that fills as work completes, expandable detail and a status filter.

Each entry sits on one calm rail. `completed` nodes fill with the accent and the line fills down to the next entry, `current` pulses softly, and `upcoming` fades back. Entries blur in top to bottom, a pill follows the pointer across them, and the optional filter switch glides one pill between All, Completed, Current and Upcoming.

## Examples

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/timeline.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/timeline
```

## Order tracking

Pass `items`: each takes a `status`, an `icon`, an inline `action` and expandable `content`.

- Set `items={orderEvents}` as the event array. Open the current entry to read its detail.

```tsx
import {
  TimelineBlock,
  type TimelineItemType,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  DownloadIcon,
  MapPinIcon,
  PackageIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";

const orderEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Order placed",
    date: "Oct 12, 10:24 AM",
    description: "We have received your order #ORD-4021.",
    icon: PackageIcon,
    status: "completed",
    action: (
      <button
        type="button"
        className="inline-flex h-8 items-center gap-2 rounded-full bg-[#F7F7F6] px-3.5 text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
      >
        <DownloadIcon className="size-3.5" />
        Receipt
      </button>
    ),
  },
  {
    id: "2",
    title: "Payment processed",
    date: "Oct 12, 10:25 AM",
    description: "Payment successful via Visa ending 4242.",
    icon: CheckCircle2Icon,
    status: "completed",
  },
  {
    id: "3",
    title: "Out for delivery",
    date: "Oct 14, 08:30 AM",
    description: "Your package is on the way.",
    icon: TruckIcon,
    status: "current",
    content: (
      <div className="flex flex-col gap-1.5">
        <p className="font-medium">
          The driver is 4 stops away. Expect it between 1:00 PM and 3:00 PM.
        </p>
        <p className="text-xs text-muted-foreground">
          Tracking FX-992184-US · FedEx Express
        </p>
      </div>
    ),
  },
  {
    id: "4",
    title: "Delivered",
    date: "Pending",
    description: "Left at the front porch, with a photo sent to you.",
    icon: MapPinIcon,
    status: "upcoming",
  },
];

export default function OrderTracker() {
  return <TimelineBlock items={orderEvents} />;
}
```

## Filter by status

A product roadmap that readers can narrow down.

- Set `filterable` to add the switch above the list. It only offers the statuses your items use.

```tsx
import {
  TimelineBlock,
  type TimelineItemType,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  RocketIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const releaseEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Public beta opens",
    date: "Jan 14",
    description: "Anyone can sign up and invite their team.",
    icon: RocketIcon,
    status: "completed",
  },
  {
    id: "2",
    title: "Realtime sync",
    date: "Mar 3",
    description: "Edits land on every device in under 100 ms.",
    icon: ZapIcon,
    status: "completed",
  },
  {
    id: "3",
    title: "SOC 2 Type II",
    date: "May 21",
    description: "Audit complete, report available on request.",
    icon: ShieldCheckIcon,
    status: "completed",
  },
  {
    id: "4",
    title: "AI summaries",
    date: "In progress",
    description: "Weekly digests written from your team's activity.",
    icon: SparklesIcon,
    status: "current",
    content: (
      <p className="font-medium">
        Rolling out to 20% of workspaces this week. Turn it on from Settings,
        then Labs.
      </p>
    ),
  },
  {
    id: "5",
    title: "Public API v2",
    date: "Q4",
    description: "Webhooks, scoped keys and a typed SDK.",
    icon: CheckCircle2Icon,
    status: "upcoming",
  },
];

export default function ProductRoadmap() {
  return <TimelineBlock items={releaseEvents} filterable />;
}
```

## Center layout

Release history that alternates either side of the rail.

- Set `layout="center"` to alternate entries. It folds to one column below 576px, as a **container** query that tracks the column the timeline sits in, not the window.

```tsx
import {
  TimelineBlock,
  type TimelineItemType,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  RocketIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const releaseEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Public beta opens",
    date: "Jan 14",
    description: "Anyone can sign up and invite their team.",
    icon: RocketIcon,
    status: "completed",
  },
  {
    id: "2",
    title: "Realtime sync",
    date: "Mar 3",
    description: "Edits land on every device in under 100 ms.",
    icon: ZapIcon,
    status: "completed",
  },
  {
    id: "3",
    title: "SOC 2 Type II",
    date: "May 21",
    description: "Audit complete, report available on request.",
    icon: ShieldCheckIcon,
    status: "completed",
  },
  {
    id: "4",
    title: "AI summaries",
    date: "In progress",
    description: "Weekly digests written from your team's activity.",
    icon: SparklesIcon,
    status: "current",
    content: (
      <p className="font-medium">
        Rolling out to 20% of workspaces this week. Turn it on from Settings,
        then Labs.
      </p>
    ),
  },
  {
    id: "5",
    title: "Public API v2",
    date: "Q4",
    description: "Webhooks, scoped keys and a typed SDK.",
    icon: CheckCircle2Icon,
    status: "upcoming",
  },
];

export default function ReleaseHistory() {
  // Zig-zags once the timeline itself is 576px wide; below that it is one left rail.
  return <TimelineBlock items={releaseEvents} layout="center" />;
}
```

## Right layout

The rail on the right, text aligned to it.

- Set `layout="right"` to mirror the left rail. Narrow columns still use the left rail.

```tsx
import {
  TimelineBlock,
  type TimelineItemType,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  RocketIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const releaseEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Public beta opens",
    date: "Jan 14",
    description: "Anyone can sign up and invite their team.",
    icon: RocketIcon,
    status: "completed",
  },
  {
    id: "2",
    title: "Realtime sync",
    date: "Mar 3",
    description: "Edits land on every device in under 100 ms.",
    icon: ZapIcon,
    status: "completed",
  },
  {
    id: "3",
    title: "SOC 2 Type II",
    date: "May 21",
    description: "Audit complete, report available on request.",
    icon: ShieldCheckIcon,
    status: "completed",
  },
  {
    id: "4",
    title: "AI summaries",
    date: "In progress",
    description: "Weekly digests written from your team's activity.",
    icon: SparklesIcon,
    status: "current",
    content: (
      <p className="font-medium">
        Rolling out to 20% of workspaces this week. Turn it on from Settings,
        then Labs.
      </p>
    ),
  },
  {
    id: "5",
    title: "Public API v2",
    date: "Q4",
    description: "Webhooks, scoped keys and a typed SDK.",
    icon: CheckCircle2Icon,
    status: "upcoming",
  },
];

export default function RightTimeline() {
  return <TimelineBlock items={releaseEvents} layout="right" />;
}
```

## Minimal

No surface, for placing inside a card or page of your own.

- Set `variant="minimal"` to drop the tray. The rail and type carry the structure.

```tsx
import {
  TimelineBlock,
  type TimelineItemType,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  DownloadIcon,
  MapPinIcon,
  PackageIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";

const orderEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Order placed",
    date: "Oct 12, 10:24 AM",
    description: "We have received your order #ORD-4021.",
    icon: PackageIcon,
    status: "completed",
    action: (
      <button
        type="button"
        className="inline-flex h-8 items-center gap-2 rounded-full bg-[#F7F7F6] px-3.5 text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
      >
        <DownloadIcon className="size-3.5" />
        Receipt
      </button>
    ),
  },
  {
    id: "2",
    title: "Payment processed",
    date: "Oct 12, 10:25 AM",
    description: "Payment successful via Visa ending 4242.",
    icon: CheckCircle2Icon,
    status: "completed",
  },
  {
    id: "3",
    title: "Out for delivery",
    date: "Oct 14, 08:30 AM",
    description: "Your package is on the way.",
    icon: TruckIcon,
    status: "current",
    content: (
      <div className="flex flex-col gap-1.5">
        <p className="font-medium">
          The driver is 4 stops away. Expect it between 1:00 PM and 3:00 PM.
        </p>
        <p className="text-xs text-muted-foreground">
          Tracking FX-992184-US · FedEx Express
        </p>
      </div>
    ),
  },
  {
    id: "4",
    title: "Delivered",
    date: "Pending",
    description: "Left at the front porch, with a photo sent to you.",
    icon: MapPinIcon,
    status: "upcoming",
  },
];

export default function MinimalTimeline() {
  // No surface: drop it into a card or page of your own.
  return <TimelineBlock items={orderEvents} variant="minimal" />;
}
```

## Glass

Frosted entries over a photo.

- Set `variant="glass"` to frost the surface. Put something behind it.

```tsx
import {
  TimelineBlock,
  type TimelineItemType,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  DownloadIcon,
  MapPinIcon,
  PackageIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";

const orderEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Order placed",
    date: "Oct 12, 10:24 AM",
    description: "We have received your order #ORD-4021.",
    icon: PackageIcon,
    status: "completed",
    action: (
      <button
        type="button"
        className="inline-flex h-8 items-center gap-2 rounded-full bg-[#F7F7F6] px-3.5 text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
      >
        <DownloadIcon className="size-3.5" />
        Receipt
      </button>
    ),
  },
  {
    id: "2",
    title: "Payment processed",
    date: "Oct 12, 10:25 AM",
    description: "Payment successful via Visa ending 4242.",
    icon: CheckCircle2Icon,
    status: "completed",
  },
  {
    id: "3",
    title: "Out for delivery",
    date: "Oct 14, 08:30 AM",
    description: "Your package is on the way.",
    icon: TruckIcon,
    status: "current",
    content: (
      <div className="flex flex-col gap-1.5">
        <p className="font-medium">
          The driver is 4 stops away. Expect it between 1:00 PM and 3:00 PM.
        </p>
        <p className="text-xs text-muted-foreground">
          Tracking FX-992184-US · FedEx Express
        </p>
      </div>
    ),
  },
  {
    id: "4",
    title: "Delivered",
    date: "Pending",
    description: "Left at the front porch, with a photo sent to you.",
    icon: MapPinIcon,
    status: "upcoming",
  },
];

export default function GlassTimeline() {
  return (
    <div
      className="relative flex flex-col items-center justify-center rounded-2xl bg-cover bg-center p-6 sm:p-12 min-h-[500px]"
      style={{
        backgroundImage:
          'url("https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg")',
      }}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-black/20" />
      <div className="relative w-full max-w-2xl p-4 sm:p-6 md:p-8">
        <TimelineBlock items={orderEvents} variant="glass" />
      </div>
    </div>
  );
}
```

## Without the entrance

For content that is already on screen.

- Set `animate={false}` to skip the blur-in and the line fill.

```tsx
import {
  TimelineBlock,
  type TimelineItemType,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  DownloadIcon,
  MapPinIcon,
  PackageIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";

const orderEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Order placed",
    date: "Oct 12, 10:24 AM",
    description: "We have received your order #ORD-4021.",
    icon: PackageIcon,
    status: "completed",
    action: (
      <button
        type="button"
        className="inline-flex h-8 items-center gap-2 rounded-full bg-[#F7F7F6] px-3.5 text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
      >
        <DownloadIcon className="size-3.5" />
        Receipt
      </button>
    ),
  },
  {
    id: "2",
    title: "Payment processed",
    date: "Oct 12, 10:25 AM",
    description: "Payment successful via Visa ending 4242.",
    icon: CheckCircle2Icon,
    status: "completed",
  },
  {
    id: "3",
    title: "Out for delivery",
    date: "Oct 14, 08:30 AM",
    description: "Your package is on the way.",
    icon: TruckIcon,
    status: "current",
    content: (
      <div className="flex flex-col gap-1.5">
        <p className="font-medium">
          The driver is 4 stops away. Expect it between 1:00 PM and 3:00 PM.
        </p>
        <p className="text-xs text-muted-foreground">
          Tracking FX-992184-US · FedEx Express
        </p>
      </div>
    ),
  },
  {
    id: "4",
    title: "Delivered",
    date: "Pending",
    description: "Left at the front porch, with a photo sent to you.",
    icon: MapPinIcon,
    status: "upcoming",
  },
];

export default function StaticTimeline() {
  // Renders in place, with no entrance.
  return <TimelineBlock items={orderEvents} animate={false} />;
}
```

### Requires Tailwind CSS v4

The breakpoints are **container queries** (`@container/timeline`, `@container/tlcard`) rather than media queries, so the rail reacts to the width of the column it is dropped into instead of the width of the window — a timeline in a 600px sidebar behaves the same whether the browser is 800px or 2560px wide. Container queries are built into Tailwind v4; on v3 the rail will not respond.

## About Shadcn Timeline

**What it is.** **Shadcn Timeline** (`TimelineBlock`) is a vertical timeline with status-driven nodes (`completed`, `current`, `upcoming`), a rail that fills as work completes, inline actions, expandable detail and an optional status filter.

**How it is built.** It uses no animation library: entrances are Web Animations API blur-ins and the rail fill is a CSS transition, both skipped under `prefers-reduced-motion`. Tailwind v4 container queries (`@container/timeline`, `@container/tlcard`) make `"center"`, `"left"` and `"right"` adapt to the column width, and colours come from theme tokens. Icons come from `ui-animated-icons`.

**When to use it.** Use it for order tracking feeds, project milestones, company changelogs, and onboarding checklists.

## For AI agents

**When to use**

- Order tracking feeds, project milestones
- Company changelogs, onboarding checklists

**When not to use**

- A scroll-driven, animated milestone story: use [Animated Timeline](https://avaraui.com/docs/reactjs/animated-timeline)
- Stages arranged around a circle: use [Radial Orbital Timeline](https://avaraui.com/docs/reactjs/radial-orbital-timeline)

**Agent notes**

- `TimelineBlock` supports `layout` (`"left" | "center" | "right"`), `variant` (`"default" | "minimal" | "glass"`, the surface), `animate`, `filterable` and `color`. Ask the user which `variant` they want.
- `icon` is a component, such as one from `@/components/custom/ui/animated-icons`, sized by the node.
- Each item in `items` uses `status` (`"completed" | "current" | "upcoming"`) to style the node, pulse state, and connecting rail.
- Requires Tailwind CSS v4 container queries so `layout="center"` folds to single-column below 576px of container width.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/timeline

**When to use it.** A vertical timeline for order statuses, company histories and event feeds, with action buttons and expandable detail, in five looks: three rail positions and two card surfaces.

**Gotchas:**

- All five are looks of the one `timeline` item: install it once and set `layout` or `variant` from the index.
- The center layout folds back to one column below 576px, as a container query that tracks the column the timeline sits in.
- `glass` needs something behind the cards to frost.

### The 5 variants

1. **Left rail** (`left`): The default rail on the left with the cards to its right.
   - Live: https://avaraui.com/view/timeline/left
   - Best for: an order tracker or activity feed in a normal content column
   - Avoid if: you want cards alternating on both sides
   - Traits: left rail, default look
   - Install: `npx shadcn@latest add @avara-ui/timeline`
   - Set these props: `{"layout":"left"}`
   - Docs: https://avaraui.com/docs/nextjs/timeline
2. **Center rail** (`center`): Cards alternate either side of a central rail.
   - Live: https://avaraui.com/view/timeline/center
   - Best for: a company history or roadmap with room to spread out
   - Avoid if: it must stay a single compact column
   - Traits: alternating cards, folds to one column when narrow
   - Install: `npx shadcn@latest add @avara-ui/timeline`
   - Set these props: `{"layout":"center"}`
   - Docs: https://avaraui.com/docs/nextjs/timeline#center-layout
3. **Right rail** (`right`): The mirror of the left rail, with the rail on the right.
   - Live: https://avaraui.com/view/timeline/right
   - Best for: a timeline beside content that already sits on the left, or right-to-left layouts
   - Avoid if: you want the standard left rail
   - Traits: right rail
   - Install: `npx shadcn@latest add @avara-ui/timeline`
   - Set these props: `{"layout":"right"}`
   - Docs: https://avaraui.com/docs/nextjs/timeline#right-layout
4. **Minimal** (`minimal`): The card chrome is removed for a lighter feed, so the rail and type carry the structure.
   - Live: https://avaraui.com/view/timeline/minimal
   - Best for: a quiet changelog or activity feed
   - Avoid if: you want each event to sit in its own card
   - Traits: no card chrome
   - Install: `npx shadcn@latest add @avara-ui/timeline`
   - Set these props: `{"variant":"minimal"}`
   - Docs: https://avaraui.com/docs/nextjs/timeline#minimal
5. **Glass** (`glass`): The cards are frosted, so put something behind them.
   - Live: https://avaraui.com/view/timeline/glass
   - Best for: a timeline over a photo or gradient
   - Avoid if: the background is plain
   - Traits: frosted cards
   - Install: `npx shadcn@latest add @avara-ui/timeline`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/timeline#glass

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `TimelineBlock` | `items` | `TimelineItemType[]` | Required | An array of configuration objects representing each event on the timeline. See the TimelineItemType reference below. |
| `TimelineBlock` | `layout` | `"left" \| "center" \| "right"` | `"left"` | Determines the structural alignment of the timeline. Using `center` creates an alternating zig-zag layout on desktop and elegantly falls back to left-aligned on mobile. |
| `TimelineBlock` | `variant` | `"default" \| "minimal" \| "glass"` | `"default"` | Determines the architectural style of the event cards, backgrounds, and the vertical tracking line. |
| `TimelineBlock` | `color` | `"indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | The dynamic accent color applied to completed/current tracking lines, glowing nodes, and hover states. Fully supports custom hex codes. |
| `TimelineBlock` | `animate` | `boolean` | `true` | If true, the timeline nodes will execute a staggered fade-and-slide entry animation (Web Animations API, no library) when the component mounts. |
| `TimelineBlock` | `filterable` | `boolean` | `false` | Shows an All, Completed, Current and Upcoming switch above the list. Only statuses your items use are offered. |

### TimelineItemType Object

| Object | Property | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `TimelineItemType` | `id` | `string \| number` | Required | A unique identifier for the event. Used internally for React keys and handling the expansion state safely. |
| `TimelineItemType` | `title` | `string` | Required | The primary headline for the specific timeline event. |
| `TimelineItemType` | `date` | `string` | Required | The timestamp, date string, or status badge displayed inside the event header. |
| `TimelineItemType` | `status` | `"completed" \| "current" \| "upcoming"` | `"completed"` | Drives the visual styling. `completed` fills the vertical line, `current` adds a pulsing glow, and `upcoming` fades the node out. |
| `TimelineItemType` | `description` | `string` | `undefined` | An optional secondary text string displayed directly beneath the title. |
| `TimelineItemType` | `icon` | `React.ElementType` | `undefined` | An optional Lucide (or custom SVG) icon to render inside the circular indicator node. If omitted, a clean solid dot is used. |
| `TimelineItemType` | `content` | `ReactNode` | `undefined` | If provided, the entire event header becomes a clickable trigger that smoothly expands to reveal this detailed content. |
| `TimelineItemType` | `action` | `ReactNode` | `undefined` | An optional slot for rendering buttons, links, or specific badges immediately below the header area. |

## Works with other components

Pair `TimelineBlock` with [Animated Timeline](https://avaraui.com/docs/reactjs/animated-timeline) for scroll-triggered sequences, [Radial Orbital Timeline](https://avaraui.com/docs/reactjs/radial-orbital-timeline) for circular roadmaps, and [Conversation Timeline](https://avaraui.com/docs/reactjs/conversation-timeline) for threaded activity logs.

## How do I build a vertical timeline in React?

Pass an `items` array to `TimelineBlock`. Each item needs an `id`, `title` and `date`, with optional `description`, `icon`, `status`, `content` and `action`. Choose the alignment with `layout`, which defaults to `"left"`, and the card style with `variant`.

## Why does Timeline require Tailwind CSS v4?

`TimelineBlock` relies on Tailwind CSS v4 container queries (`@container/timeline` and `@container/tlcard`) so the rail responds to the width of its parent column instead of the browser window. That keeps the timeline readable inside narrow cards, drawers and sidebars.

## How do I mark events as completed, current or upcoming?

Set `status` on each item. `completed` fills the node and the line down to the next entry, `current` adds a soft pulsing halo, and `upcoming` fades the entry back. It defaults to `completed`, so set `current` and `upcoming` explicitly for order-tracking timelines.

## Can I disable the staggered entrance animation?

Yes. Pass `animate={false}` for timelines that are already visible above the fold or updated dynamically. By default `animate` is `true`, and entries blur in top to bottom and the line fills, using the Web Animations API with no library.

## How do I add expandable details or buttons to a timeline event?

Give an item `content` and its whole header becomes a trigger that expands to reveal that node. Use `action` for buttons, links or badges placed under the header. A `layout="center"` timeline alternates entries on both sides of the line.

---

Live previews and every example: https://avaraui.com/docs/nextjs/timeline
