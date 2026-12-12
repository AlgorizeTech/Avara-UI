---
title: "Shadcn Brand Bridge"
description: "An integrations hub card: brand tiles wired to a central hub with gradient wires and comets. Free shadcn/ui Brand Bridge component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/brand-bridge
---

# Shadcn Brand Bridge

An integrations hub card: brand tiles wired to a central hub with gradient wires and comets.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/brand-bridge.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/brand-bridge
```

## Core Stack Hub

Six integrations that wire themselves in one by one, then respond to the pointer.

- Pass `onToggle` to hear when a visitor connects or disconnects a tile.

```tsx
import { BrandBridge } from "@/components/custom/blocks/BrandBridgeBlock";

export default function BrandBridgeExample() {
  return (
    <div className="w-full py-8 flex items-center justify-center">
      <BrandBridge
        title="Unified Workspace"
        description="Link your daily stack into a single live pipeline. Click any app to wire it in, or click again to disconnect."
        onToggle={(id, on) => {
          console.log(id, on ? "connected" : "disconnected");
        }}
      />
    </div>
  );
}
```

## Full Ecosystem Bridge

Eight integrations, four tiles on each side of the hub.

- Pass `brands` as `BridgeBrand[]`: `DEFAULT_BRANDS` plus your own, up to eight.

```tsx
import { BrandBridge, BRANDS } from "@/components/custom/blocks/BrandBridgeBlock";

export default function BrandBridgeEightExample() {
  return (
    <div className="w-full py-8 flex items-center justify-center">
      <BrandBridge
        brands={BRANDS}
        title="Entire EcoSystem"
        description="Orchestrate up to eight connected services simultaneously with live data comets and magnetic wire routing."
      />
    </div>
  );
}
```

## About Shadcn Brand Bridge

**What it is.** A React integrations card: two columns of brand tiles flank a central hub, joined by gradient wires that bend toward the pointer. Comets run along connected wires over a reactive particle field, and the hub ring takes on the colours of whatever is connected.

**How it is built.** Wires and comets are SVG, and the particle field is a single 2D canvas that pauses when the card is off screen. It needs no animation library and no npm packages, only the shared `utils` helper. The card reads your shadcn theme tokens (`--card`, `--muted-foreground`, `--ring`), while each brand keeps its own colours. Autoplay and the particles stop under `prefers-reduced-motion`.

**When to use it.** Reach for it in an integrations section, a feature card on a landing page, or the hero of an app directory. Six brands is the sweet spot; the eight-brand layout suits denser directories.

## For AI agents

**When to use**

- Integration showcases, "works with your stack" sections, and feature cards
- Hero art for app directories and connector pages

**When not to use**

- A plain row of partner logos: use [Marquee](https://avaraui.com/docs/reactjs/marquee)
- A diagram of real data sources and outputs: use [Data Flow](https://avaraui.com/docs/reactjs/data-flow)

**Agent notes**

- Import `{ BrandBridge, DEFAULT_BRANDS, BRANDS, type BridgeBrand }` from `@/components/custom/blocks/BrandBridgeBlock`.
- A brand is `{ id, name, colors, logo }`, where `colors` is the wire's gradient (first colour is the brand's main one) and `logo` is any ReactNode of about 28px.
- It renders at most eight brands; the first half stand on the left. `DEFAULT_BRANDS` is six of the eight in `BRANDS`.
- `autoplay` connects brands once in random order, pauses on hover and stops for good after the first tile click.
- No GSAP or Motion dependency; the item installs only `utils`.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/brand-bridge

**When to use it.** An interactive integrations card where brand tiles flank a central hub with a rotating colour ring, magnetic gradient wires, glowing comets, and a reactive 2D particle field.

**Gotchas:**

- Autoplay connects each brand one by one in random order, pauses on hover, and hands control to the user on click.
- Supports up to 8 brands (`BRANDS` exports 8 built-in marks; `DEFAULT_BRANDS` uses 6).

### The 2 variants

1. **Core Stack Hub** (`default`): Six-integration card with autoplay wiring, magnetic gradient curves, glowing comets, and a reactive particle field.
   - Live: https://avaraui.com/view/brand-bridge/default
   - Best for: integration showcases and feature cards; tool-ecosystem hero sections
   - Avoid if: you only need a static logo strip
   - Traits: magnetic wires, glowing comets, rotating hub ring, 2D particle field
   - Install: `npx shadcn@latest add @avara-ui/brand-bridge`
   - Set these props: `{"variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/brand-bridge#core-stack-hub
2. **Full Ecosystem Bridge** (`eight-brands`): Eight-integration layout with four brand tiles per column, simultaneous comet pulses, and interactive toggle state.
   - Live: https://avaraui.com/view/brand-bridge/eight-brands
   - Best for: dense integration directories
   - Avoid if: you have fewer than 7 integrations to highlight
   - Traits: 8 brand tiles, magnetic wires, glowing comets, 2D particle field
   - Install: `npx shadcn@latest add @avara-ui/brand-bridge`
   - Set these props: `{"variant":"eight-brands"}`
   - Docs: https://avaraui.com/docs/nextjs/brand-bridge#full-ecosystem-bridge

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brands` | `BridgeBrand[]` | `DEFAULT_BRANDS` | Up to eight brands; the first half stand on the left. Default six (Google, Facebook, Slack, GitHub, Stripe, Spotify). |
| `defaultConnected` | `string[]` | `[]` | Brand IDs connected initially. |
| `autoplay` | `boolean` | `true` | Connects brands one at a time in random order; pauses on hover and stops permanently on tile click. |
| `onToggle` | `(id: string, connected: boolean) => void` | `undefined` | Callback fired when a user clicks a brand tile. |
| `title` | `ReactNode` | `"Unified Workspace"` | Heading displayed beneath the graphic. |
| `description` | `ReactNode` | `"Link your daily stack..."` | Subheading copy beneath the title. |
| `hub` | `ReactNode` | `<BridgeMark />` | Custom icon/element rendered inside the central hub. |
| `particles` | `number` | `48` | Number of ambient particles in the background field (0 to 240). |
| `speed` | `number` | `1` | Comet animation speed multiplier. |
| `className` | `string` | `undefined` | Additional CSS classes for the outer card container. |

## Works with other components

- Pair with [Marquee](https://avaraui.com/docs/reactjs/marquee) to follow the hub with a scrolling strip of every supported logo.
- Use [Data Flow](https://avaraui.com/docs/reactjs/data-flow) when the diagram should show real sources feeding real outputs.
- Place it beside [Agent Graph](https://avaraui.com/docs/reactjs/agent-graph) in an AI product's "how it connects" section.
- Wrap it in a [Card](https://avaraui.com/docs/reactjs/card) layout to sit next to pricing or feature copy.

## How do I add my own brands?

Pass `brands` as an array of `{ id, name, colors, logo }`. Spread `DEFAULT_BRANDS` or `BRANDS` to keep the built-in marks, then append yours. `colors` is the wire's gradient, from the tile toward the hub, and `logo` is any ReactNode, usually an inline SVG sized to about 28px.

## How many brands can it show?

Up to eight, four on each side; anything past the eighth is ignored. `DEFAULT_BRANDS` shows six. A seventh and eighth read better on dense directories than on a short feature card.

## How do I start with some brands already connected?

Pass their ids in `defaultConnected`, for example `defaultConnected={["github", "slack"]}`. Autoplay then wires in the rest, or set `autoplay={false}` to keep the card exactly as you left it.

## Does it respect reduced motion?

Yes. Under `prefers-reduced-motion` autoplay is off, the comets and particle field stand still, and the transitions are skipped. Tiles are real buttons with `aria-pressed`, and a live region announces each connect and disconnect.

## Can I use it without Next.js?

Yes. `BrandBridge` imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/brand-bridge
