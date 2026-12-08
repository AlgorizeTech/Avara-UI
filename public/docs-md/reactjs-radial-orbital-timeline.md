---
title: "Shadcn Orbital Timeline"
description: "A roadmap on an orbit: logo milestones circle a central hub, with a status filter, a detail card and a list that share one selection. Free shadcn/ui block."
url: https://avaraui.com/docs/nextjs/radial-orbital-timeline
---

# Shadcn Orbital Timeline

A roadmap on an orbit: logo milestones circle a central hub, with a status filter, a detail card and a list that share one selection.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/radial-orbital-timeline.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/radial-orbital-timeline
```

## Roadmap

Logo milestones on two rings, with a status filter, a detail card and a list that share one selection.

- Pass `items` as an array of `{ id, title, date, description, status, progress, logo, related }`.

```tsx
import RadialOrbitalTimeline, { type OrbitMilestone } from "@/components/custom/blocks/RadialOrbitalTimeline";

const milestones: OrbitMilestone[] = [
  {
    id: "billing",
    title: "Billing",
    date: "Mar 2026",
    description: "Subscriptions, usage metering and hosted invoices, live on every plan.",
    status: "shipped",
    progress: 100,
    logo: "https://svgl.app/library/stripe.svg",
    related: ["slack"],
  },
  {
    id: "slack",
    title: "Slack alerts",
    date: "Jun 2026",
    description: "Release and incident alerts posted to the channels your team already reads.",
    status: "shipped",
    progress: 100,
    logo: "https://svgl.app/library/slack.svg",
    related: ["billing", "linear"],
  },
  {
    id: "linear",
    title: "Issue sync",
    date: "Sep 2026",
    description: "Two-way sync with Linear, so a shipped change closes the issue behind it.",
    status: "shipped",
    progress: 100,
    logo: "https://svgl.app/library/linear.svg",
    related: ["slack", "notion"],
  },
  {
    id: "notion",
    title: "Docs sync",
    date: "Nov 2026",
    description: "Changelog pages generated from releases and kept in step inside Notion.",
    status: "building",
    progress: 72,
    logo: "https://svgl.app/library/notion.svg",
    related: ["linear", "figma"],
  },
  {
    id: "figma",
    title: "Design tokens",
    date: "Dec 2026",
    description: "Pull colour and spacing tokens from Figma and open a pull request on change.",
    status: "building",
    progress: 45,
    logo: "https://svgl.app/library/figma.svg",
    related: ["notion", "calendar"],
  },
  {
    id: "calendar",
    title: "Release calendar",
    date: "Q1 2027",
    description: "Every launch date on one calendar your whole company can subscribe to.",
    status: "planned",
    progress: 15,
    logo: "https://svgl.app/library/google-calendar.svg",
    related: ["figma", "gmail"],
  },
  {
    id: "gmail",
    title: "Email digests",
    date: "Q1 2027",
    description: "A weekly summary of what shipped, written for people outside the team.",
    status: "planned",
    progress: 5,
    logo: "https://svgl.app/library/gmail.svg",
    related: ["calendar", "drive"],
  },
  {
    id: "drive",
    title: "File attachments",
    date: "Q2 2027",
    description: "Attach Drive files to a milestone and keep their access in step with the team.",
    status: "planned",
    progress: 0,
    logo: "https://svgl.app/library/drive.svg",
    related: ["gmail"],
  },
];

export default function Roadmap() {
  return (
    <RadialOrbitalTimeline
      items={milestones}
      eyebrow="Roadmap"
      title="What we ship next"
      description="Pick a milestone on the orbit, or from the list."
      hub={{ label: "2027", caption: "Roadmap" }}
      rings={2}
      autoRotate
    />
  );
}
```

## About Shadcn Orbital Timeline

**What it is.** `RadialOrbitalTimeline` is a roadmap shown as an orbit: each milestone is a round logo on a slowly turning ring around a hub. A status filter, a detail card (status, date, progress, connected milestones) and a list sit beside the orbit and share one selection.

**How it is built.** The orbit itself is the [Radial Orbit](https://avaraui.com/docs/reactjs/radial-orbit) component, installed with it as a dependency; this one adds the filter, detail card and list around it. It needs no animation library. The entrance, filter and selection changes use the shared blur recipe from `@/lib/animate`. The filter is one sliding pill, the list has a sliding hover pill and a sliding active pill, and the status icons come from `ui-animated-icons`. Everything reads your shadcn theme tokens, and reduced motion shows the end state with the rings still.

**When to use it.** Use it for a product roadmap, an integrations launch plan or a release overview, with 4 to 10 milestones. The `logo` field takes an image URL or any node, and a milestone without one gets initials on a stable colour.

## For AI agents

**When to use**

- A product roadmap or integrations plan where each milestone has a logo
- A release overview that readers explore by status

**When not to use**

- Only the circle, with no filter, card or list: use [Radial Orbit](https://avaraui.com/docs/reactjs/radial-orbit)
- A plain dated list of events: use [Timeline](https://avaraui.com/docs/reactjs/timeline)
- Nodes and edges with real connections: use [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph)

**Agent notes**

- Import the default export and the type: `import RadialOrbitalTimeline, { type OrbitMilestone } from "@/components/custom/blocks/RadialOrbitalTimeline"`.
- `items` take `{ id, title, date, description, status: "shipped" | "building" | "planned", progress?, logo?, related? }`. `id` is a unique string and `related` lists other ids.
- Items alternate between the outer and inner ring in list order, so put the milestones to stress first. Use `rings={1}` below about six items.
- The old `orbitCount`, `outerOrbitItems`, `innerOrbitItems`, `timelineData` props and the Lucide `icon` field are gone: use `rings`, `items` and `logo`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `OrbitMilestone[]` | Eight sample milestones | The milestones. Each takes `id`, `title`, `date`, `description`, `status`, and optionally `progress` (0 to 100), `logo` and `related`. |
| `eyebrow`, `title`, `description` | `string` | Roadmap copy | The small label, heading and one-line intro above the orbit. |
| `hub` | `{ logo?, label?, caption? }` | `{'{ label: "2027", caption: "Roadmap" }'}` | The centre of the orbit. A `logo` replaces the label. |
| `rings` | `1 \| 2` | `2` | One ring, or two that alternate by list position and turn in opposite directions. |
| `autoRotate` | `boolean` | `true` | Turns the rings. They stop while the pointer or focus is in the orbit and when it is off screen. |
| `defaultActiveId` | `string` | First item | The milestone selected on load. |
| `onActiveChange` | `(id: string) => void` | `undefined` | Called when the selection changes from the orbit, the list or a connected chip. |
| `className` | `string` | `undefined` | Extra classes on the outer tray. |

## Works with other components

- [Radial Orbit](https://avaraui.com/docs/reactjs/radial-orbit) for just the circle of logos, to build your own panel around.
- [Timeline](https://avaraui.com/docs/reactjs/timeline) for a plain dated list when the orbit is more than the content needs.
- [Animated Timeline](https://avaraui.com/docs/reactjs/animated-timeline) for a scroll-driven vertical story.
- [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) to show the owners of a milestone beside the orbit.

## Why does a milestone show initials instead of a logo?

`logo` is optional. When it is missing, the plate shows the title's initials on a colour derived from the title, so it stays the same everywhere.

## Can I put my own logo in the hub?

Yes. `hub.logo` takes an image URL or any node, and it replaces the label.

## Do the rings keep turning while I read a milestone?

They stop while the pointer or keyboard focus is inside the orbit, and they pause when it scrolls off screen. With `prefers-reduced-motion` they never turn.

## How are milestones split between the two rings?

By list position: even positions go to the outer ring and odd ones to the inner ring. Pass `rings={1}` to put all of them on one.

## Does the filter remove milestones?

No. The status filter dims the other nodes and shows only matching rows in the list. The selection moves to the first match if the current one no longer fits.

---

Live previews and every example: https://avaraui.com/docs/nextjs/radial-orbital-timeline
