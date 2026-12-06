---
title: "Shadcn Glass Panel"
description: "Shadcn Glass Panel. A frosted-glass bento system (`GlassBackdrop`, `GlassPanel`, `useSurface`) with `liquid-glass` and soft `glass` surfaces."
url: https://avaraui.com/docs/nextjs/glass-panel
---

# Shadcn Glass Panel

A frosted-glass bento system (`GlassBackdrop`, `GlassPanel`, `useSurface`) with `liquid-glass` and soft `glass` surfaces, four panel shapes and a 12-column grid.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/glass-panel.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/glass-panel
```

## Liquid glass

A revenue dashboard on a refractive liquid-glass surface over a photo.

- `variant="liquid-glass"` on `GlassBackdrop` refracts the background image behind white glass panels. Pass `bgImage` for your own.

```tsx
import { GlassBackdrop, GlassPanel } from "@/components/custom/blocks/GlassPanelBlock";

export default function RevenueOverview() {
  return (
    <GlassBackdrop
      variant="liquid-glass"
      wrapperClassName="lg:w-full lg:max-w-full"
      className="rounded-[var(--radius-3xl,2rem)]"
    >
      <GlassPanel shape="slab" className="p-7 lg:col-span-8">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground/60">Revenue · last 12 weeks</p>
          <GlassPanel shape="capsule" className="px-3 py-1 text-xs font-medium">↑ 12.4%</GlassPanel>
        </div>
        <p className="mt-3 text-5xl font-semibold tracking-tight tabular-nums">$48,290</p>
        <p className="mt-1 text-sm text-foreground/60">vs $42,960 the previous period</p>
      </GlassPanel>

      <div className="grid place-items-center lg:col-span-4">
        <GlassPanel shape="disc" className="grid w-48 place-items-center text-center">
          <div>
            <p className="text-3xl font-semibold tabular-nums">82%</p>
            <p className="text-xs text-foreground/60">of $60k goal</p>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel shape="tile" interactive className="p-6 lg:col-span-12">
        <p className="text-sm font-medium text-foreground/60">Next payout</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">$12,480</p>
        <p className="mt-1 text-sm text-foreground/60">Friday, 14 Mar · to Chase ••4821</p>
      </GlassPanel>
    </GlassBackdrop>
  );
}
```

## Soft glass

The same dashboard as quiet frosted panels over a neutral, colourless ground.

- `aurora` on `GlassBackdrop` takes three CSS colours for the blobs the glass blurs. Neutral greys keep the ground colourless.

```tsx
import { GlassBackdrop, GlassPanel } from "@/components/custom/blocks/GlassPanelBlock";

export default function RevenueOverview() {
  // Neutral aurora: the glass still has something to blur, with no colour wash.
  return (
    <GlassBackdrop
      aurora={["#d4d4d8", "#f4f4f5", "#a1a1aa"]}
      className="rounded-[var(--radius-3xl,2rem)]"
    >
      <GlassPanel shape="slab" className="p-7 lg:col-span-8">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground/60">Revenue · last 12 weeks</p>
          <GlassPanel shape="capsule" className="px-3 py-1 text-xs font-medium">↑ 12.4%</GlassPanel>
        </div>
        <p className="mt-3 text-5xl font-semibold tracking-tight tabular-nums">$48,290</p>
        <p className="mt-1 text-sm text-foreground/60">vs $42,960 the previous period</p>
      </GlassPanel>

      <div className="grid place-items-center lg:col-span-4">
        <GlassPanel shape="disc" className="grid w-48 place-items-center text-center">
          <div>
            <p className="text-3xl font-semibold tabular-nums">82%</p>
            <p className="text-xs text-foreground/60">of $60k goal</p>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel shape="tile" interactive className="p-6 lg:col-span-12">
        <p className="text-sm font-medium text-foreground/60">Next payout</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">$12,480</p>
        <p className="mt-1 text-sm text-foreground/60">Friday, 14 Mar · to Chase ••4821</p>
      </GlassPanel>
    </GlassBackdrop>
  );
}
```

## About Shadcn Glass Panel

**What it is.** `GlassBackdrop` renders an aurora (or `solid` / `liquid-glass`) 12-column bento grid, while `GlassPanel` renders translucent surfaces in four `shape` sizes (`slab`, `tile`, `disc`, `capsule`). `useSurface` exposes the active backdrop variant to child components.

**How it is built.** Built with Tailwind CSS (no animation library or portal) and React Context, so switching `variant` on `GlassBackdrop` updates every nested `GlassPanel` automatically. The `liquid-glass` variant adds an SVG refraction filter from the `ui-liquid-glass` registry item.

**When to use it.** Use `GlassPanel` for bento dashboards, profile pages, and booking cards. For standard bordered cards, use [Card](https://avaraui.com/docs/reactjs/card).

## For AI agents

**When to use**

- Frosted-glass, solid, or liquid-glass 12-column bento layouts (`GlassBackdrop` + `GlassPanel`)

**When not to use**

- Standard bordered cards without a 12-column aurora backdrop — use [Card](https://avaraui.com/docs/reactjs/card)

**Agent notes**

- Named exports: `GlassBackdrop`, `GlassPanel` from `@/components/custom/blocks/GlassPanelBlock`; `useSurface` from `@/components/custom/blocks/glass-panel-context`
- Span panels with Tailwind grid utilities (e.g. `lg:col-span-8`); a single `GlassPanel` can override its parent's `variant`
- `GlassPanel` is a plain `div`: `interactive` only adds a pointer cursor and hover lift, so add your own `onClick`, `role` and `tabIndex` for a real control
- `aurora`, `bgImage`, `wrapperClassName` and `radius` on `GlassBackdrop` apply to specific variants only (see the prop notes)

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/glass-panel

**When to use it.** A frosted surface in four shapes plus the aurora backdrop it sits on, laid out on a 12-column bento grid. The backdrop's `variant` decides whether the panels are glass, plain solid cards or liquid glass.

**When to use something else:**

- [Profile Page](https://avaraui.com/docs/reactjs/profile-page): for a finished profile built on this glass surface rather than the raw panels.

**Gotchas:**

- These are looks of the one `glass-panel` item: install it once and set `variant` on `GlassBackdrop` from the index. Panels read it through context, and a single `GlassPanel` can override it.
- The panel shape (`radius`: 32px, 24px, a circle, a pill) is chosen per panel and is not a separate design.

### The 2 variants

1. **Soft glass** (`glass`): Quiet frosted panels over a neutral, colourless ground: the default.
   - Live: https://avaraui.com/view/glass-panel/glass
   - Best for: a restrained dashboard or profile that should not compete with its content
   - Avoid if: you want a vivid coloured backdrop or a photo behind the glass
   - Traits: blur and soft inset highlight, neutral aurora, no colour, default look
   - Install: `npx shadcn@latest add @avara-ui/glass-panel`
   - Docs: https://avaraui.com/docs/nextjs/glass-panel#soft-glass
2. **Liquid glass** (`liquid-glass`): Realistic fluid refraction with support for a background image and pure white glass panels.
   - Live: https://avaraui.com/view/glass-panel/liquid-glass
   - Best for: a showpiece layout over a rich background image
   - Avoid if: you want a restrained look or no image behind
   - Traits: fluid refraction, background image support, white glass panels
   - Install: `npx shadcn@latest add @avara-ui/glass-panel`
   - Set these props: `{"variant":"liquid-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/glass-panel#liquid-glass

## Props Reference

### GlassBackdrop

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"glass" \| "solid" \| "liquid-glass"` | `"glass"` | Frosted panels over an aurora, solid white cards with a shadow on a flat ground, or liquid-glass refraction with fluid background. Read by every `GlassPanel` inside. |
| `bgImage` | `string` | — | Background image URL for the `liquid-glass` variant. Other variants ignore it. |
| `wrapperClassName` | `string` | — | Classes for the inner `LiquidGlassWrapper` in the `liquid-glass` variant — controls ratio (defaults to 40% width centered on large screens). |
| `radius` | `string \| number` | — | Rounding radius for the `liquid-glass` image and wrapper (e.g. `"1.5rem"`, `"var(--radius-3xl)"`). A number means pixels. |
| `aurora` | `[string, string, string]` | violet, sky, peach | Colours of the three blobs behind the glass. Ignored by `solid` and `liquid-glass`. |
| `gridClassName` | `string` | — | Classes for the inner grid — row heights (`lg:auto-rows-[13rem]`), gaps, a max width. |
| `className` | `string` | — | Add `rounded-[36px]` inside a container, `min-h-dvh` when it is the page. |

### GlassPanel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `"slab" \| "tile" \| "disc" \| "capsule"` | `"tile"` | Corner treatment. `disc` also forces a square aspect. |
| `variant` | `"glass" \| "solid" \| "liquid-glass"` | from `GlassBackdrop` | Override the backdrop's surface for this one panel. |
| `radius` | `string \| number` | — | Overrides the corner radius set by `shape`. A number means pixels. |
| `interactive` | `boolean` | `false` | Pointer cursor and a small lift on hover. |
| `className` | `string` | — | Column span (`lg:col-span-8`), padding, and layout of the contents. |

### useSurface

Returns the enclosing backdrop's `variant` (`"glass"` by default) so your own components can draw differently on each surface. It installs with the component in `glass-panel-context.ts`, next to `GlassPanelBlock.tsx`: `import { useSurface } from "@/components/custom/blocks/glass-panel-context";`.

## Works with other components

- Powers [Booking Card](https://avaraui.com/docs/reactjs/booking-card), [Book Appointment](https://avaraui.com/docs/reactjs/book-appointment), and [Profile Page](https://avaraui.com/docs/reactjs/profile-page).
- Use [Card](https://avaraui.com/docs/reactjs/card) instead when you want an ordinary bordered card with no aurora.

## What is the difference between the slab, tile, disc and capsule shapes?

They set the corner treatment of a `GlassPanel`. `slab` is the largest radius for hero surfaces, `tile` (the default) suits everyday content, `disc` is a circle with a forced square aspect for a number or icon, and `capsule` is a fully rounded one-line chip.

## How do I change the aurora colours behind GlassPanel?

Pass `aurora` to `GlassBackdrop` as a tuple of three CSS colours for the top-left, top-right and bottom blobs. The defaults are violet, sky and peach. The glass panels blur whatever sits behind them, so they adapt. The `solid` and `liquid-glass` variants ignore `aurora`.

## How do I use the liquid-glass variant with my own image?

Set `variant="liquid-glass"` on `GlassBackdrop` and pass `bgImage` with your image URL. The panels sit in a refraction wrapper that is 40% wide and centred on large screens; change that with `wrapperClassName`, and the corners with `radius`. Text inside is white.

## Is GlassPanel clickable and keyboard accessible?

Not by itself. `GlassPanel` renders a `div`, and `interactive` only adds a pointer cursor and a small lift on hover, which is switched off under `prefers-reduced-motion`. For a real control, add `onClick`, `role="button"` and `tabIndex={0}` yourself, or put a button inside the panel.

## How do child components adapt to glass, solid and liquid-glass modes?

Call `useSurface()` from `@/components/custom/blocks/glass-panel-context` inside any child. It returns the enclosing `GlassBackdrop` `variant`, which is `"glass"`, `"solid"` or `"liquid-glass"`, and `"glass"` when there is no backdrop. Use it to draw your own elements differently on each surface.

---

Live previews and every example: https://avaraui.com/docs/nextjs/glass-panel
