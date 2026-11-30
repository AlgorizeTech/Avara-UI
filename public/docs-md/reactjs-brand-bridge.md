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
import { BrandBridge, DEFAULT_BRANDS } from "@/components/custom/blocks/BrandBridgeBlock";

const ECOSYSTEM_BRANDS = [
  ...DEFAULT_BRANDS,
  {
    id: "youtube",
    name: "YouTube",
    colors: ["#FF0000", "#ff7a7a"],
    logo: (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path
          fill="#FF0000"
          d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
        />
      </svg>
    ),
  },
  {
    id: "apple",
    name: "Apple",
    colors: ["#242423", "#a1a19b"],
    logo: (
      <svg viewBox="0 0 24 24" className="size-6 text-[#242423] dark:text-zinc-100" aria-hidden>
        <path
          fill="currentColor"
          d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
        />
      </svg>
    ),
  },
];

export default function BrandBridgeEightExample() {
  return (
    <div className="w-full py-8 flex items-center justify-center">
      <BrandBridge
        brands={ECOSYSTEM_BRANDS}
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
