---
title: "Shadcn Network Graph"
description: "A linked node graph: a hub in the centre, people around it and soft lines between them. Free shadcn/ui Network Graph component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/network-graph
---

# Shadcn Network Graph

A linked node graph: a hub in the centre, people around it and soft lines between them. Hover a node to light up its connections and fade the rest, as a still map or as rings that turn.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/network-graph.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/network-graph
```

## Web

A still map. Hover or focus a node to trace its links, click to pin it.

- `hubId` puts one node in the centre. Leave it out for a map with no hub.
- `links` are `{ source, target }` pairs of node ids. Unknown ids are ignored.

```tsx
import {
  NetworkGraph,
  type NetworkNode,
  type NetworkLink,
} from "@/components/custom/blocks/NetworkGraphBlock";

const img = (path: string) => `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/${path}`;

const hub: NetworkNode = { id: "you", label: "You", role: "Founder", image: img("v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg") };

const members: NetworkNode[] = [
  { id: "sarah", label: "Sarah Johnson", role: "Design lead", image: img("v1790148865/80-1790148865113.jpg") },
  { id: "david", label: "David Brooks", role: "Brand designer", image: img("v1790148864/80-1-1790148865111.jpg") },
  { id: "lisa", label: "Lisa Moreno", role: "Illustrator", image: img("v1790148865/80-3-1790148865112.jpg") },
  { id: "james", label: "James Wu", role: "Staff engineer" },
  { id: "emma", label: "Emma Reyes", role: "Frontend", image: img("v1790148865/80-4-1790148865113.jpg") },
  { id: "noah", label: "Noah Patel", role: "Platform", image: img("v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg") },
  { id: "ava", label: "Ava Turner", role: "Support", image: img("v1790148864/80-2-1790148865112.jpg") },
  { id: "ethan", label: "Ethan Cole", role: "Backend", image: img("v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg") },
  { id: "olivia", label: "Olivia Stone", role: "Product manager", image: img("v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg") },
  { id: "liam", label: "Liam Hart", role: "Researcher", image: img("v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg") },
  { id: "priya", label: "Priya Lal", role: "Analyst" },
  { id: "chloe", label: "Chloe Dunn", role: "Motion designer", image: img("v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg") },
  { id: "marcus", label: "Marcus Vega", role: "Growth", image: img("v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg") },
  { id: "zoe", label: "Zoe Nakamura", role: "Community", image: img("v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg") },
  { id: "aaron", label: "Aaron Jones", role: "QA" },
  { id: "nina", label: "Nina Fox", role: "Content", image: img("v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg") },
  { id: "owen", label: "Owen Gray", role: "Sales", image: img("v1790150482/photo-1524504388940-b1c1722653e1-1790150482279.jpg") },
  { id: "tara", label: "Tara Ross", role: "Finance" },
  { id: "felix", label: "Felix Quinn", role: "Security", image: img("v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg") },
  { id: "mia", label: "Mia Clarke", role: "People", image: img("v1790082180/pexels-photo-1520760-1790082180553.jpg") },
  { id: "kai", label: "Kai Sato", role: "Data", image: img("v1790145139/pexels-photo-1036623-1790145143487.jpg") },
  { id: "rhea", label: "Rhea Dutta", role: "Legal", image: img("v1790145139/pexels-photo-1587009-1790145143488.jpg") },
  { id: "leo", label: "Leo Marsh", role: "Partnerships", image: img("v1790145139/pexels-photo-3775534-1790145143488.jpg") },
  { id: "isla", label: "Isla Burke", role: "Design ops", image: img("v1790145141/pexels-photo-6311475-1790145143489.jpg") },
  { id: "jude", label: "Jude Okafor", role: "Infra", image: img("v1790145142/pexels-photo-2043590-1790145143488.jpg") },
];

const nodes: NetworkNode[] = [hub, ...members];

// The founder reaches every fourth person; everyone else knows the next one along and a few across.
const links: NetworkLink[] = members.flatMap((m, i) => [
  ...(i % 4 === 0 ? [{ source: "you", target: m.id }] : []),
  { source: m.id, target: members[(i + 1) % members.length].id },
  ...(i % 2 === 0 ? [{ source: m.id, target: members[(i + 3) % members.length].id }] : []),
  ...(i % 3 === 0 ? [{ source: m.id, target: members[(i + 9) % members.length].id }] : []),
  ...(i % 4 === 1 ? [{ source: m.id, target: members[(i + 13) % members.length].id }] : []),
]);


export default function TeamMap() {
  return <NetworkGraph nodes={nodes} links={links} hubId="you" />;
}
```

## Orbit

The rings turn on their own and stop while the pointer is over the graph. Lines appear only for the node you hover.

- `layout="orbit"` turns the rings. Alternate rings run in opposite directions.
- `orbitSpeed` multiplies the turning speed. Reduced motion keeps the rings still.

```tsx
import {
  NetworkGraph,
  type NetworkNode,
  type NetworkLink,
} from "@/components/custom/blocks/NetworkGraphBlock";

const img = (path: string) => `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/${path}`;

const hub: NetworkNode = { id: "you", label: "You", role: "Founder", image: img("v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg") };

const members: NetworkNode[] = [
  { id: "sarah", label: "Sarah Johnson", role: "Design lead", image: img("v1790148865/80-1790148865113.jpg") },
  { id: "david", label: "David Brooks", role: "Brand designer", image: img("v1790148864/80-1-1790148865111.jpg") },
  { id: "lisa", label: "Lisa Moreno", role: "Illustrator", image: img("v1790148865/80-3-1790148865112.jpg") },
  { id: "james", label: "James Wu", role: "Staff engineer" },
  { id: "emma", label: "Emma Reyes", role: "Frontend", image: img("v1790148865/80-4-1790148865113.jpg") },
  { id: "noah", label: "Noah Patel", role: "Platform", image: img("v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg") },
  { id: "ava", label: "Ava Turner", role: "Support", image: img("v1790148864/80-2-1790148865112.jpg") },
  { id: "ethan", label: "Ethan Cole", role: "Backend", image: img("v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg") },
  { id: "olivia", label: "Olivia Stone", role: "Product manager", image: img("v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg") },
  { id: "liam", label: "Liam Hart", role: "Researcher", image: img("v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg") },
  { id: "priya", label: "Priya Lal", role: "Analyst" },
  { id: "chloe", label: "Chloe Dunn", role: "Motion designer", image: img("v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg") },
  { id: "marcus", label: "Marcus Vega", role: "Growth", image: img("v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg") },
  { id: "zoe", label: "Zoe Nakamura", role: "Community", image: img("v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg") },
  { id: "aaron", label: "Aaron Jones", role: "QA" },
  { id: "nina", label: "Nina Fox", role: "Content", image: img("v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg") },
  { id: "owen", label: "Owen Gray", role: "Sales", image: img("v1790150482/photo-1524504388940-b1c1722653e1-1790150482279.jpg") },
  { id: "tara", label: "Tara Ross", role: "Finance" },
  { id: "felix", label: "Felix Quinn", role: "Security", image: img("v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg") },
  { id: "mia", label: "Mia Clarke", role: "People", image: img("v1790082180/pexels-photo-1520760-1790082180553.jpg") },
  { id: "kai", label: "Kai Sato", role: "Data", image: img("v1790145139/pexels-photo-1036623-1790145143487.jpg") },
  { id: "rhea", label: "Rhea Dutta", role: "Legal", image: img("v1790145139/pexels-photo-1587009-1790145143488.jpg") },
  { id: "leo", label: "Leo Marsh", role: "Partnerships", image: img("v1790145139/pexels-photo-3775534-1790145143488.jpg") },
  { id: "isla", label: "Isla Burke", role: "Design ops", image: img("v1790145141/pexels-photo-6311475-1790145143489.jpg") },
  { id: "jude", label: "Jude Okafor", role: "Infra", image: img("v1790145142/pexels-photo-2043590-1790145143488.jpg") },
];

const nodes: NetworkNode[] = [hub, ...members];

// The founder reaches every fourth person; everyone else knows the next one along and a few across.
const links: NetworkLink[] = members.flatMap((m, i) => [
  ...(i % 4 === 0 ? [{ source: "you", target: m.id }] : []),
  { source: m.id, target: members[(i + 1) % members.length].id },
  ...(i % 2 === 0 ? [{ source: m.id, target: members[(i + 3) % members.length].id }] : []),
  ...(i % 3 === 0 ? [{ source: m.id, target: members[(i + 9) % members.length].id }] : []),
  ...(i % 4 === 1 ? [{ source: m.id, target: members[(i + 13) % members.length].id }] : []),
]);


export default function TeamOrbit() {
  return <NetworkGraph nodes={nodes} links={links} hubId="you" layout="orbit" />;
}
```

## About Shadcn Network Graph

**What it is.** **Shadcn Network Graph** (`NetworkGraph`) draws people, tools or accounts as nodes with links between them. Hovering or focusing a node traces its connections and blurs everything else.

**How it is built.** `nodes` and `links` are plain data. The nodes you do not name as `hubId` are placed on one, two or three rings, more on the longer outer rings. `layout="web"` scatters them slightly on a wide stage and can pin any node with `x` and `y`; `layout="orbit"` turns the rings with a frame loop that eases to a stop on hover and pauses off screen. Links are an SVG layer under HTML buttons, so every node is focusable. Entrances are blur-and-scale keyframes, and the only dependency is the shared animate helpers. Reduced motion shows the end state.

**When to use it.** Use it for team and community maps, integration hubs and relationship views of roughly 6 to 40 nodes. For a hierarchy use Agent Graph, and for a short member row use Avatar Stack.

## For AI agents

**When to use**

- A hub with connected people, tools or integrations
- A relationship map that visitors explore by hovering

**When not to use**

- A parent and child tree: use [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph)
- A compact row of faces: use [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack)
- Hundreds of nodes or a draggable, force-directed canvas: use a graph library

**Agent notes**

- Import `NetworkGraph` from `@/components/custom/blocks/NetworkGraphBlock`. Required: `nodes` (`{ id, label, role?, image?, fallback?, icon?, x?, y?, size? }`) and `links` (`{ source, target }`).
- Every node needs a unique `id`. A node with no `image` or `icon` shows initials on a hue taken from its label.
- Ask whether the user wants a still map (`layout="web"`, default) or turning rings (`layout="orbit"`), and the card (`variant="tray"`, default) or no surface (`variant="bare"`).

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `NetworkNode[]` | Required | The nodes to draw. |
| `links` | `NetworkLink[]` | Required | Pairs of node ids to connect. |
| `hubId` | `string` | `undefined` | Node placed in the centre, drawn larger with a soft pulse. |
| `layout` | `"web" \| "orbit"` | `"web"` | A still map, or rings that turn and stop on hover. |
| `variant` | `"tray" \| "bare"` | `"tray"` | Lit card, or no surface. |
| `flow` | `boolean` | `true` | Light travelling along the links. |
| `orbitSpeed` | `number` | `1` | Turning speed multiplier for `orbit`. |

### NetworkNode

| Property | Type | Description |
| --- | --- | --- |
| `id`, `label` | `string` | Required. The label shows on hover. |
| `role` | `string` | Second line on the label, shown from small screens up. |
| `image`, `icon`, `fallback` | `string`, `ReactNode`, `string` | Face, in that order. Initials when none is given. |
| `x`, `y` | `number` | `web` only. Position in percent; omit both to auto-place. |
| `size` | `"sm" \| "md" \| "lg"` | Face size. Outer rings default to `"sm"` in a three-ring graph. |

## Works with other components

- [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph) when the nodes form a lead-and-worker tree rather than a hub.
- [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) for a compact member row next to the graph.
- [User Graph](https://avaraui.com/docs/reactjs/user-graph) for a user with tools and sub-agents orbiting it.

## How do I place nodes myself instead of using the rings?

In `layout="web"`, set `x` and `y` (percent of the stage, 0 to 100) on a node. A node with both set is never moved. In `orbit` they are ignored, because the rings decide.

## When does the orbit stop?

While the pointer is over the graph, while a node is focused or pinned, off screen, and always under `prefers-reduced-motion`. The speed eases to zero and back, so nothing jumps.

## How do I use logos instead of faces?

Pass an `icon` node (an inline SVG) on each `NetworkNode`. It inherits `currentColor` and fills half of the face.

## Is the graph keyboard accessible?

Every node is a button. Focusing one traces its links like hovering, Enter or Space pins it and Escape clears the pin.

## How many nodes can it hold?

It is tuned for about 6 to 40. One ring below 7 nodes, two up to 14 and three above that. For more, filter the data before passing it in.

---

Live previews and every example: https://avaraui.com/docs/nextjs/network-graph
