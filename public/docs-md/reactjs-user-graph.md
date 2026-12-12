---
title: "Shadcn User Graph"
description: "Shadcn User Graph. Three graphs around a user, each installed on its own: an orbit of channels with agents, inputs flowing in and outputs flowing out."
url: https://avaraui.com/docs/nextjs/user-graph
---

# Shadcn User Graph

Three graphs around a user, each installed on its own: an orbit of channels with agents, inputs flowing in and outputs flowing out, and a reporting tree of people.

**User Graph** puts a user in an orbit of channels with an orchestrator and specialist agents beneath. **User Flow Graph** shows what feeds a user on one side and what they feed on the other. **User Org Graph** draws who reports to whom. They share a look (soft Tray surface, blurred entrances, a light that travels along each connector) and one small helper, `ui-graph-kit`, which installs with any of them.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/user-org-graph.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/user-org-graph
```

## User Org Graph

Click a person to light the reporting line above them. Use the chip under a manager to fold the team.

- `color` tints the reporting line to the selected person.

```tsx
import { UserOrgGraph } from "@/components/custom/blocks/UserOrgGraphBlock";

export default function Example() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <UserOrgGraph color="primary" />
      </div>
    </div>
  );
}
```

## About Shadcn User Graph

**What it is.** Three separate components on one page, so you install only the one you need: `UserGraph` (user, channels, orchestrator, agents), `UserFlowGraph` (sources, user, targets) and `UserOrgGraph` (a tree of `OrgPerson`).

**How it is built.** The surface is the house Tray with soft gray wells instead of borders. Connectors are SVG curves, and the travelling light is a dashed stroke, so there is no animation library. `UserFlowGraph` and `UserOrgGraph` measure their nodes from layout offsets, so any number of nodes works and the preview scale does not matter. Faces fall back to initials, icons come from `ui-animated-icons`, and `prefers-reduced-motion` stops the lights and the auto-play.

**When to use it.** Use `UserGraph` to explain an AI assistant or delegation map, `UserFlowGraph` for integrations and automation overviews, and `UserOrgGraph` for team pages and org charts.

## For AI agents

**When to use**

- `UserGraph`: an AI assistant, channel and agent architecture picture
- `UserFlowGraph`: inputs and outputs around one user, such as an integrations page
- `UserOrgGraph`: a reporting tree where selecting a person matters

**When not to**

- A free-form node map with neighbour highlighting: use [Network Graph](https://avaraui.com/docs/reactjs/network-graph)
- A hierarchy with status pills and token meters: use [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph)

**Agent notes**

- Three installs: `user-graph`, `user-flow-graph` and `user-org-graph`. Each pulls in `ui-graph-kit` and `ui-animated-icons`. Ask the user which graph they want.
- Imports: `UserGraph` from `@/components/custom/blocks/UserGraphBlock`, `UserFlowGraph` from `UserFlowGraphBlock`, `UserOrgGraph` from `UserOrgGraphBlock`.
- Data: `SubAgent.percentX` and `svgX` place a card and its connector (keep `svgX` equal to `percentX * 10`). A `FlowNode` is `{ id, name, icon, detail? }`. An `OrgPerson` nests its team in `children`, and every `id` must be unique.

## Props Reference

### UserGraph

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | "primary" | Accent of the selected node, the lit connector and the halo. Takes `"indigo"`, `"rose"`, `"emerald"`, `"violet"`, `"sky"`, `"amber"`, `"zinc"`, any hex string, or `"primary"` to follow your theme. |
| orbitTools | OrbitTool[] | 11 sample channels | The ring of channels. Each is `{ id, name, icon }`, where `icon` is any React component. They are spaced evenly, so the ring re-balances for any length. |
| subAgents | SubAgent[] | 5 sample agents | The bottom tier. Each carries `title`, `role`, `avatarUrl`, `status`, its `apps` chips, and two positions: `percentX` for the card and `svgX` for its connector in the 1000-wide viewBox. |
| orchestrator | {"{ name, role, avatarUrl }"} | sample lead | The middle-tier person linking the orbit to the agents. |
| defaultSelectedTool | string | "phone" | The `id` of the channel lit on first render. |
| defaultSelectedAgentId | string | first agent | The agent highlighted in the compact timeline on first render. |
| autoPlay | boolean | true | Moves the light to a random channel every `autoPlayInterval`. Off under reduced motion. |
| autoPlayInterval | number | 2500 | Milliseconds between auto-play moves. |
| className | string | undefined | Merged onto the outer container. Every other `div` prop is spread there too. |

### UserFlowGraph

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | "primary" | Accent of the selected node, the lit connector and the halo. Takes `"indigo"`, `"rose"`, `"emerald"`, `"violet"`, `"sky"`, `"amber"`, `"zinc"`, any hex string, or `"primary"` to follow your theme. |
| user | {"{ name, role, avatarUrl? }"} | sample user | The face in the middle. A missing or broken `avatarUrl` shows initials. |
| sources | FlowNode[] | 5 sample inputs | What flows in. Each is `{ id, name, icon, detail? }`. Listed on the left, or along the top below 560px. |
| targets | FlowNode[] | 4 sample outputs | What flows out, on the right or along the bottom. Same shape as `sources`. |
| autoPlay | boolean | true | Walks the light through every node while nobody is pointing at one. Off under reduced motion. |
| autoPlayInterval | number | 2400 | Milliseconds between auto-play steps. |
| className | string | undefined | Merged onto the outer container. Every other `div` prop is spread there too. |

### UserOrgGraph

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | "primary" | Accent of the selected node, the lit connector and the halo. Takes `"indigo"`, `"rose"`, `"emerald"`, `"violet"`, `"sky"`, `"amber"`, `"zinc"`, any hex string, or `"primary"` to follow your theme. |
| root | OrgPerson | sample team | The person at the top. Each person is `{ id, name, role, avatarUrl?, status?, badge?, children? }`, and `children` holds their team. |
| defaultSelectedId | string | first report of the root | The person selected on first render. Their reporting line is lit from the top. |
| defaultCollapsedIds | string[] | [] | Ids of people whose team starts folded away. |
| onSelect | (person: OrgPerson) =&gt; void | undefined | Called with the person when a card is clicked. |
| className | string | undefined | Merged onto the outer container. Every other `div` prop is spread there too. |

## Works with other components

- [Network Graph](https://avaraui.com/docs/reactjs/network-graph) for a free-form node map where nodes link to each other.
- [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph) for agent workflow trees with status and token meters.
- [Infrastructure Topology](https://avaraui.com/docs/reactjs/infrastructure-topology) for service pipelines.

## How do I build an AI assistant diagram in React?

Render `UserGraph`. It draws the user with a ring of `orbitTools`, an `orchestrator` and `subAgents`, joined by SVG connectors. With no props it shows built-in sample data.

## How does UserGraph adapt to a narrow column?

It watches its own container width with a `ResizeObserver` and becomes a vertical timeline below `640px`. `UserFlowGraph` stacks its sources over its targets below `560px`.

## Do I have to place the nodes or curves myself?

No for `UserFlowGraph` and `UserOrgGraph`: they measure the real layout and redraw the curves when it changes. Only `UserGraph` takes positions, `percentX` and `svgX`, for its agents.

## How do I react when someone is selected in the org graph?

Pass `onSelect` to `UserOrgGraph`. It receives the clicked `OrgPerson`. Use `defaultSelectedId` and `defaultCollapsedIds` to choose the starting state.

## Can I use a hex colour for the accent?

Yes, on all three. `color` accepts a named accent (`indigo`, `rose`, `emerald`, `violet`, `sky`, `amber`, `zinc`), any hex string, or `"primary"` to follow your theme tokens.

## What if a face image is missing or fails to load?

The face shows the person's initials on a colour derived from their name, so the same person keeps the same colour everywhere.

---

Live previews and every example: https://avaraui.com/docs/nextjs/user-graph
