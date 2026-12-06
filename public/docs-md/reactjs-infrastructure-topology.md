---
title: "Shadcn Infrastructure Topology"
description: "A service map showing traffic flowing between services and a central gateway, with animated beams, status and a metric switch. Free shadcn/ui component."
url: https://avaraui.com/docs/nextjs/infrastructure-topology
---

# Shadcn Infrastructure Topology

A service map: sources and destinations joined to a central gateway by soft beams, with a metric switch and per-service status.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/infrastructure-topology.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/infrastructure-topology
```

## Service map

Three sources, a gateway and three destinations. Switch the metric, hover a service to light its route, click to pin it.

- Pass `nodes=[…]` to replace the sample services with your own.

```tsx
import InfrastructureTopology from "@/components/custom/infrastructure-topology";

export default function InfrastructureTopologyDemo() {
  return <InfrastructureTopology />;
}
```

## Your own services

Your services, hub and metric tabs. A service with `status` of `down` gets a dashed route and no traffic.

- Set `status="down"` on a node to dash its route and stop its packets. `degraded` slows them.

```tsx
import InfrastructureTopology from "@/components/custom/infrastructure-topology";

export default function InfrastructureTopologyDemo() {
  return (
    <InfrastructureTopology
      title="Inference stack"
      description="Requests routed through the model gateway."
      hub={{ name: "Model gateway", detail: "us-east-1 · 4 routes" }}
      defaultMetric="cost"
      metrics={[
        { id: "requests", label: "Requests" },
        { id: "latency", label: "Latency" },
        { id: "cost", label: "Cost" },
      ]}
      nodes={[
        { id: "chat", name: "Chat", detail: "Web and mobile", side: "in", values: { requests: "820 rps", latency: "310 ms", cost: "$41/h" } },
        { id: "batch", name: "Batch jobs", detail: "Nightly", side: "in", values: { requests: "64 rps", latency: "1.2 s", cost: "$9/h" } },
        { id: "primary", name: "Primary model", detail: "GPU pool A", side: "out", values: { requests: "790 rps", latency: "280 ms", cost: "$38/h" } },
        { id: "fallback", name: "Fallback model", detail: "GPU pool B", side: "out", status: "down", values: { requests: "0 rps", latency: "n/a", cost: "$0/h" } },
      ]}
    />
  );
}
```

## About Shadcn Infrastructure Topology

**What it is.** **Shadcn Infrastructure Topology** (`InfrastructureTopology`) shows how traffic moves between services and a central gateway. Every name, status and figure is a prop; nothing is fetched.

**How it is built.** It measures each service and the hub, then draws one curve per route with soft packets travelling along it. On narrow screens the services become compact tiles and the routes run vertically. It needs no animation library.

**When to use it.** Use it for architecture overviews, status pages, integration hubs and AI infrastructure showcases.

## For AI agents

**When to use**

- Architecture overviews, service maps, status pages, integration hubs
- A product page that shows what connects to what

**When not to use**

- A diagram you position yourself: use [Flowchart](https://avaraui.com/docs/reactjs/flowchart)
- An agent or crew hierarchy: use [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph)

**Agent notes**

- Default export from `@/components/custom/infrastructure-topology`. Props: `title`, `description`, `hub`, `nodes`, `metrics`, `defaultMetric`, `animated`, `interactive`, `className`.
- A node is `{ id, name, detail?, icon?, side: "in" | "out", status?, values }`. `values` is keyed by each metric's `id`.
- `side: "in"` services send traffic to the hub, `"out"` services receive it. Keep three or four per side.
- `icon` takes an animated icon from `@/components/custom/ui/animated-icons`, or any icon component.
- The old `variant`, `centerColor`, `headerTitle`, `headerSubtitle`, `statusBadge`, `bandwidthBadge`, `centerTitle` and `centerSubtitle` props no longer exist.

**Ask before you pick.** This page has 1 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 1 options as live previews: https://avaraui.com/view/infrastructure-topology

**When to use it.** A service map: sources and destinations joined to a central gateway by soft animated beams, with a metric switch and per-service status.

**Gotchas:**

- There is no `variant` prop. Change the services with `nodes`, the tabs with `metrics` and the centre with `hub`.

### The 1 variants

1. **Service map** (`service-map`): Sources on the left, destinations on the right, one gateway between them, with a Traffic, Latency and Errors switch.
   - Live: https://avaraui.com/view/infrastructure-topology/service-map
   - Best for: an architecture overview; a status page; an integration hub
   - Avoid if: you need a diagram you position yourself
   - Traits: animated beams, metric tabs, status per service, route highlight
   - Install: `npx shadcn@latest add @avara-ui/infrastructure-topology`
   - Set these props: `{}`
   - Docs: https://avaraui.com/docs/nextjs/infrastructure-topology#service-map

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Service map"` | Heading of the card. |
| `description` | `string` | `"Live traffic between your services and the gateway."` | Line under the heading. |
| `hub` | `{ name, detail?, icon? }` | API Gateway | The central service. Its detail line shows the hovered route. |
| `nodes` | `TopologyNode[]` | Six sample services | `{ id, name, detail?, icon?, side, status?, values }`. `status` is `healthy`, `degraded` or `down`. |
| `metrics` | `TopologyMetric[]` | Traffic, Latency, Errors | `{ id, label }` tabs. Each node's `values` holds one figure per `id`. |
| `defaultMetric` | `string` | First metric | The tab selected on first render. |
| `animated` | `boolean` | `true` | Travelling packets and the hub glow. Off under reduced motion. |
| `interactive` | `boolean` | `true` | Hover, focus or click a service to light its route. |
| `className` | `string` | `undefined` | Classes merged onto the card. |

## Works with other components

- [Flowchart / Node Builder](https://avaraui.com/docs/reactjs/flowchart) is for custom node-and-edge diagrams you position yourself.
- [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph) shows multi-agent hierarchies with status and token meters.
- [Live Pulse Pill](https://avaraui.com/docs/reactjs/live-pulse-pill) suits a status header near the diagram.
- [Chart](https://avaraui.com/docs/reactjs/chart) covers the real time-series data that this diagram only illustrates.

## How do I use my own services in InfrastructureTopology?

Pass `nodes`. Each needs an `id`, a `name`, a `side` (`"in"` or `"out"`) and `values`, one figure per metric `id`. Pass `metrics` to rename the tabs, and `hub` to name the central service.

## How do I highlight a route in InfrastructureTopology?

Hover or focus a service to light its route and fade the rest. Click to pin it, and click again to release. Set `interactive={false}` to turn this off.

## Can I turn off the InfrastructureTopology animation?

Set `animated={false}` to stop the packets and glow. Under `prefers-reduced-motion` they stop on their own and the end state shows.

## Is InfrastructureTopology keyboard accessible?

Yes. Each service is a button that reports its status and figure, and Enter or Space pins its route. The metric tabs move with the arrow keys. The beams are decorative.

## How do I change the InfrastructureTopology colours?

Routes and the hub follow your theme's `--primary`. Degraded services use amber and down services use `--destructive`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/infrastructure-topology
