---
title: "Shadcn Radial Orbit"
description: "Logos on one or two slowly turning rings around a central hub, with a selectable node and soft blurred motion. Free shadcn/ui Radial Orbit component."
url: https://avaraui.com/docs/nextjs/radial-orbit
---

# Shadcn Radial Orbit

Logos on one or two slowly turning rings around a central hub, with a selectable node and soft blurred motion.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/radial-orbit.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/radial-orbit
```

## Two rings

Nodes alternate between an outer and an inner ring that turn in opposite directions.

- Pass `nodes` as an array of `{ id, title, logo, meta, live }`.

```tsx
import RadialOrbit, { type OrbitNode } from "@/components/custom/blocks/RadialOrbit";

const nodes: OrbitNode[] = [
  { id: "stripe", title: "Stripe", logo: "https://svgl.app/library/stripe.svg" },
  { id: "slack", title: "Slack", logo: "https://svgl.app/library/slack.svg" },
  { id: "linear", title: "Linear", logo: "https://svgl.app/library/linear.svg" },
  { id: "notion", title: "Notion", logo: "https://svgl.app/library/notion.svg", live: true },
  { id: "figma", title: "Figma", logo: "https://svgl.app/library/figma.svg" },
  { id: "calendar", title: "Calendar", logo: "https://svgl.app/library/google-calendar.svg" },
  { id: "gmail", title: "Gmail", logo: "https://svgl.app/library/gmail.svg" },
  { id: "drive", title: "Drive", logo: "https://svgl.app/library/drive.svg" },
];

export default function TwoRings() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <RadialOrbit
        nodes={nodes}
        rings={2}
        hub={{ label: "Hub", caption: "8 apps" }}
        autoRotate
      />
    </div>
  );
}
```

## Single ring

One ring for a short list of up to about six logos.

- Set `rings={1}` to put every node on one ring.

```tsx
import RadialOrbit, { type OrbitNode } from "@/components/custom/blocks/RadialOrbit";

const nodes: OrbitNode[] = [
  { id: "stripe", title: "Stripe", logo: "https://svgl.app/library/stripe.svg" },
  { id: "slack", title: "Slack", logo: "https://svgl.app/library/slack.svg" },
  { id: "linear", title: "Linear", logo: "https://svgl.app/library/linear.svg" },
  { id: "notion", title: "Notion", logo: "https://svgl.app/library/notion.svg", live: true },
  { id: "figma", title: "Figma", logo: "https://svgl.app/library/figma.svg" },
  { id: "calendar", title: "Calendar", logo: "https://svgl.app/library/google-calendar.svg" },
  { id: "gmail", title: "Gmail", logo: "https://svgl.app/library/gmail.svg" },
  { id: "drive", title: "Drive", logo: "https://svgl.app/library/drive.svg" },
];

export default function SingleRing() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <RadialOrbit
        nodes={nodes}
        rings={1}
        hub={{ label: "Hub", caption: "8 apps" }}
        autoRotate
      />
    </div>
  );
}
```

## About Shadcn Radial Orbit

**What it is.** `RadialOrbit` is just the circle: round logo nodes on one or two dotted rings around a hub. It has no card, list or copy of its own, so you can put it in a hero, beside an integrations list or inside your own panel. The [Orbital Timeline](https://avaraui.com/docs/reactjs/radial-orbital-timeline) is built on it.

**How it is built.** The rings turn with the Web Animations API and each node turns back so logos stay upright. The hub and nodes scale and blur in one by one on first load. It uses no animation library, only `@/lib/animate` and the `logo-plate` helper, and every colour is a theme token. The rings stop while the pointer or focus is inside, and when the orbit is off screen. Reduced motion shows it still.

**When to use it.** Use it for integration or partner logos, a tech-stack section or the visual in a roadmap, with 3 to 10 nodes. It fills its parent up to 30rem and stays square.

## For AI agents

**When to use**

- Integration, partner or tech-stack logos around a central product mark
- The circle of a roadmap or explorer, with your own panel beside it

**When not to use**

- A roadmap that needs a status filter, detail card and list: use [Orbital Timeline](https://avaraui.com/docs/reactjs/radial-orbital-timeline)
- A network of linked nodes: use [Network Graph](https://avaraui.com/docs/reactjs/network-graph)

**Agent notes**

- Import the default export and the type: `import RadialOrbit, { type OrbitNode } from "@/components/custom/blocks/RadialOrbit"`.
- `nodes` take `{ id, title, logo?, meta?, live? }`. `logo` is an image URL or any node; a missing one shows initials. Nodes alternate between the rings in list order.
- It keeps its own selection unless you pass `activeId`. Pair `activeId` with `onActiveChange` to drive a panel from it.
- It is square and sizes itself to its parent (up to 30rem), so give the parent a width.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `OrbitNode[]` | Eight sample logos | The nodes. Each takes `id`, `title`, and optionally `logo`, `meta` (extra screen-reader words) and `live` (a pulsing dot). |
| `rings` | `1 \| 2` | `2` | One ring, or two that alternate by list position and turn in opposite directions. |
| `hub` | `{ logo?, label?, caption? }` | `{'{ label: "Hub" }'}` | The centre. A `logo` replaces the label. |
| `activeId`, `defaultActiveId` | `string` | First node | The selected node, controlled or as the starting one. |
| `onActiveChange` | `(id: string) => void` | `undefined` | Called when a node is selected. |
| `relatedIds` | `string[]` | `undefined` | Nodes drawn with a soft ring, for ones connected to the active node. |
| `mutedIds` | `string[]` | `undefined` | Nodes dimmed and skipped by the keyboard, for a filter that excludes them. |
| `autoRotate` | `boolean` | `true` | Turns the rings. They stop while the pointer or focus is inside. |
| `className` | `string` | `undefined` | Extra classes on the square stage. |

## Works with other components

- [Orbital Timeline](https://avaraui.com/docs/reactjs/radial-orbital-timeline) when the orbit should come with a filter, detail card and list.
- [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) for a compact row of faces instead of a circle.
- [Network Graph](https://avaraui.com/docs/reactjs/network-graph) when nodes need links between them.

## How do I put my own logo in the hub?

Pass `hub={{ logo: "/logo.svg", caption: "Acme" }}`. `hub.logo` takes an image URL or any node and replaces the label.

## How are nodes split between the two rings?

By list position: even positions go to the outer ring and odd ones to the inner ring. Pass `rings={1}` to put all of them on one.

## Why does a node show initials instead of a logo?

`logo` is optional. Without it the plate shows the title's initials on a colour derived from the title, so it stays the same everywhere.

## Do the rings keep turning while I hover?

No. They stop while the pointer or keyboard focus is inside the orbit and when it scrolls off screen. With `prefers-reduced-motion` they never turn.

## How do I drive a panel from the selected node?

Pass `activeId` and `onActiveChange`. The node you click calls `onActiveChange(id)`; set that id back as `activeId`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/radial-orbit
