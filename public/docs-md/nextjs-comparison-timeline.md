---
title: "Shadcn Comparison Timeline"
description: "Shadcn Comparison Timeline. A scroll-driven comparison of launch times: a playhead crosses a ruler of weeks while each competitor's lane fills block by block…"
url: https://avaraui.com/docs/nextjs/comparison-timeline
---

# Shadcn Comparison Timeline

A scroll-driven comparison of launch times: a playhead crosses a ruler of weeks while each competitor's lane fills block by block with the work it leaves out, and your own lane launches on day one.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/comparison-timeline.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/comparison-timeline
```

## Comparison Timeline: where the weeks go

Scroll inside the frame. The playhead moves across the weeks, each lane fills with the work it leaves out, and hovering a block explains it. On a phone the same facts become a table.

- `runway=28rem` sets how far the reader scrolls while the section is pinned. The default is 180svh, which suits a full page.

```tsx
"use client";

import {
  ComparisonTimeline,
  type ComparisonLane,
  type ComparisonOurs,
} from "@/components/custom/blocks/ComparisonTimelineBlock";
import Button from "@/components/custom/blocks/Button";
import {
  CreditCard,
  LayoutDashboard,
  Mail,
  ShieldCheck,
  Timer,
  Users,
  Zap,
} from "lucide-react";

const LANES: ComparisonLane[] = [
  {
    id: "boltkit",
    name: "BoltKit",
    mark: <Zap className="size-full" />,
    steps: [
      {
        id: "admin",
        label: "Admin dashboard",
        description: "One screen to manage your users, content and site settings.",
        note: "Not included",
        icon: LayoutDashboard,
        duration: 50,
      },
      {
        id: "roles",
        label: "Roles and permissions",
        short: "Roles",
        description: "Decide who can see and change what, per team member.",
        note: "Only user and admin, no custom roles",
        icon: ShieldCheck,
        duration: 40,
        coverage: "partial",
      },
      {
        id: "invites",
        label: "Team invites",
        short: "Invites",
        description: "Invite people by email and let them join a workspace.",
        note: "Not included",
        icon: Users,
        duration: 30,
      },
      {
        id: "emails",
        label: "Email editor",
        short: "Emails",
        description: "Edit the emails your product sends without a deploy.",
        note: "Templates live in code",
        icon: Mail,
        duration: 50,
        coverage: "partial",
      },
    ],
  },
  {
    id: "stackly",
    name: "Stackly",
    mark: <CreditCard className="size-full" />,
    steps: [
      {
        id: "roles",
        label: "Roles and permissions",
        short: "Roles",
        description: "Decide who can see and change what, per team member.",
        note: "Only user and admin, no custom roles",
        icon: ShieldCheck,
        duration: 40,
        coverage: "partial",
      },
      {
        id: "invites",
        label: "Team invites",
        short: "Invites",
        description: "Invite people by email and let them join a workspace.",
        note: "Not included",
        icon: Users,
        duration: 30,
      },
      {
        id: "emails",
        label: "Email editor",
        short: "Emails",
        description: "Edit the emails your product sends without a deploy.",
        note: "Templates live in code",
        icon: Mail,
        duration: 50,
        coverage: "partial",
      },
    ],
  },
];

const OURS: ComparisonOurs = {
  name: "Your starter",
  mark: <Timer className="size-full" />,
  label: "Your own product",
  milestones: [
    { at: 0.16, label: "First sign-ups" },
    { at: 0.42, label: "First feedback" },
    { at: 0.72, label: "Features they asked for" },
  ],
};

export default function ComparisonTimelineDemo() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="h-[760px] overflow-y-auto overflow-x-hidden rounded-[1.75rem] border border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ComparisonTimeline
          lanes={LANES}
          ours={OURS}
          eyebrow="Why choose us"
          title="Same idea, three launch dates."
          highlight="Yours can be this week."
          description="Every block is something you would still build yourself before launch. Scroll to watch where the weeks go, and hover a block to see what it is."
          runway="28rem"
          stageHeight="760px"
          footer={
            <>
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                Hours are rough estimates for one experienced developer at 8 hours a day.
              </p>
              <Button variant="default">Start building</Button>
            </>
          }
        />
      </div>
    </div>
  );
}
```

## About Shadcn Comparison Timeline

**What it is.** A "why choose us" section that shows time instead of a feature grid. Each competitor is a lane of `steps` (the work it leaves for you to build, with a `duration` in hours); your own lane launches on day zero and fills with the product you ship. A big day counter and one line per lane say what each is doing right now.

**How it is built.** `position: sticky` pins the chart and GSAP ScrollTrigger maps scroll to the playhead on the nearest scrolling ancestor, or the window. Fills are clipped with `clip-path`, so hatching and tints keep their shape. Colours come from theme tokens; each lane's tint is its `color`, or a chart colour. Under `prefers-reduced-motion` it shows the finished timeline without pinning. Below the `md` breakpoint it renders a table (one row per step, one column per option) instead of the chart.

**When to use it.** Use it where you compare yourself with alternatives on speed or effort. For a feature checklist, use [Pricing](https://avaraui.com/docs/nextjs/pricing); for a dated history, use [Animated Timeline](https://avaraui.com/docs/nextjs/animated-timeline).

## For AI agents

**When to use**

- A scroll-driven "time to launch" or "effort" comparison against two or three alternatives

**When not to use**

- A dated changelog or event history: use [Animated Timeline](https://avaraui.com/docs/nextjs/animated-timeline)

**Agent notes**

- Import `ComparisonTimeline` from `@/components/custom/blocks/ComparisonTimelineBlock`. `lanes` and `ours` are required; step `duration` is in hours.
- Give it page height: it needs `runway` of scroll distance. Do not put it inside an `overflow: hidden` ancestor or the pinning stops.
- Use steps with the same `id` across lanes for the same piece of work, so the phone table lines the rows up.
- Put a footnote and a call-to-action in `footer`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lanes` | `ComparisonLane[]` | Required | The competitors: `{ id, name, mark?, color?, steps }`. Steps run one after another. |
| `ours` | `ComparisonOurs` | Required | Your lane: `{ name, mark?, label?, milestones? }`. Milestone `at` is a share (0 to 1) of the timeline. |
| `eyebrow`, `title`, `highlight`, `description` | `ReactNode` | None | The heading block. `highlight` is a second line in the brand colour. |
| `footer` | `ReactNode` | None | Under the chart: a footnote, a button. |
| `weekHours` | `number` | `40` | Hours per ruler division. |
| `dayHours` | `number` | `8` | Hours per counted day. |
| `runway` | `string` | `"180svh"` | Scroll distance while pinned, any CSS length. |
| `stageHeight` | `string` | `"100svh"` | Height of the pinned stage. Match the height of the scrolling viewport. |
| `labels` | `Partial<ComparisonTimelineLabels>` | English defaults | Every printed word, for translation or rewording. |

### ComparisonStep

| Field | Type | Description |
| --- | --- | --- |
| `id`, `label`, `duration` | `string`, `string`, `number` | Required. `duration` is in hours. |
| `short` | `string` | A name that fits a small block. Defaults to `label`. |
| `description`, `note` | `string` | Shown on the hover card: what it is, and what this lane gives you of it. |
| `icon` | `ComponentType` | A Lucide or animated icon. |
| `coverage` | `"missing" \| "partial"` | The mark in the phone table. Default `"missing"`. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/comparison-timeline
