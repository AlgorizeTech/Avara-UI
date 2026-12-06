---
title: "Shadcn Loader"
description: "Soft, blurred loading indicators: spinner, orbit, dots, pulse, bar, shimmer text and a step-by-step status tray. Free shadcn/ui Loader component."
url: https://avaraui.com/docs/nextjs/loader
---

# Shadcn Loader

Soft, blurred loading indicators (`LoaderBlock`): spinner, orbit, dots, pulse, bar, a shimmering label and a step-by-step status tray.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/loader.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/loader
```

## Spinner

- `variant="spinner"` is the default: a ring whose arc breathes in length as it turns, with a soft blurred glow.
- `color` takes a theme key (`primary`, `indigo`, `rose`, `emerald`, `blue`, `amber`...) or any `#hex`. `primary` follows your theme.

```tsx
import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock";

export default function SpinnerLoader() {
  return <LoaderBlock variant="spinner" />;
}
```

## Orbit

- Use `variant="orbit"` for two concentric arcs around a breathing core. `"ring"` is an alias.
- `direction="dual"` turns the inner ring the other way. `secondaryColor` tints it.

```tsx
import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock";

export default function OrbitLoader() {
  return <LoaderBlock variant="orbit" size="lg" direction="dual" secondaryColor="emerald" />;
}
```

## Dots

- Use `variant="dots"` for three dots that rise and sharpen in turn. Reads well small, inline with text or in a button.

```tsx
import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock";

export default function DotsLoader() {
  return <LoaderBlock variant="dots" />;
}
```

## Pulse

- Use `variant="pulse"` for a soft gradient orb that breathes while three thin ripples spread out from it. No rotation, the calmest option.
- `text` adds a caption that blurs in beneath any shape.

```tsx
import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock";

export default function PulseLoader() {
  return <LoaderBlock variant="pulse" size="lg" text="Syncing your workspace" />;
}
```

## Bar

- Use `variant="bar"` for an indeterminate line. It fills its parent up to a cap set by `size`, so it fits narrow screens.

```tsx
import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock";

export default function BarLoader() {
  return <LoaderBlock variant="bar" size="md" text="Uploading" />;
}
```

## Shimmer

- Use `variant="shimmer"` for a label with a light sweeping through it, the pattern AI assistants use for "Thinking". `text` is the label.

```tsx
import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock";

export default function ShimmerLoader() {
  return <LoaderBlock variant="shimmer" text="Thinking" />;
}
```

## Steps

- Use `variant="steps"` for a status tray. One pill slides to the active step, finished steps get a check.
- `step` is the active index. Leave it out and the list plays on a loop while on screen.

```tsx
import { useState } from "react";
import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock";

export default function StepsLoader() {
  // Drive "step" from your real progress, or leave it out to play the list on a loop.
  const [step] = useState<number | undefined>(undefined);

  return (
    <LoaderBlock
      variant="steps"
      step={step}
      steps={[
        "Reading your files",
        "Planning the changes",
        "Writing the code",
        "Running checks",
      ]}
    />
  );
}
```

## About Shadcn Loader

**What it is.** `LoaderBlock` is one loading component with eight variants: `spinner`, `orbit` (alias `ring`), `dots`, `pulse`, `bar`, `shimmer` and `steps`, in four sizes (`sm` to `xl`) with an optional caption. It is the same thing other kits call a spinner or loading indicator.

**How it is built.** Plain CSS keyframes and SVG, with no animation library. It imports `useInView` from `@/lib/animate` and the check from `ui-animated-icons`, and the registry install adds both plus a small `loader-theme.ts` colour map. Every loader blurs in on mount. Under `prefers-reduced-motion` the loops stop and each variant shows its resting state.

**When to use it.** Use it for waits of unknown length: a button, a card, a panel, or an AI response. Use `steps` when you know the stages. For a known percentage use [Progress](https://avaraui.com/docs/reactjs/progress); for content placeholders use [Skeleton](https://avaraui.com/docs/reactjs/skeleton).

## For AI agents

**When to use**

- Indeterminate waits: buttons, cards, panels, AI "thinking" labels, staged jobs (`steps`)

**When not to**

- Known percentage or step progress: use [Progress](https://avaraui.com/docs/reactjs/progress)
- Placeholders that match the layout: use [Skeleton](https://avaraui.com/docs/reactjs/skeleton)

**Agent notes**

- Named export: `import { LoaderBlock } from "@/components/custom/blocks/LoaderBlock"`. Ask the user which look they want; the variants list is above.
- The root has `role="status"`. Without `text`, an `sr-only` label ("Loading", or `label`) is rendered.
- `steps` takes `steps: string[]`. Control it with `step` (0-based; `steps.length` marks all done), or omit `step` and it loops.
- `color` takes a theme key or a `#hex`. Anything else falls back to `primary`.

**Ask before you pick.** This page has 7 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 7 options as live previews: https://avaraui.com/view/loader

**When to use it.** A soft, blurred loading indicator in seven designs: a spinner, a dual-ring orbit, rising dots, a pulse, an indeterminate bar, a shimmering label and a step-by-step status tray.

**Gotchas:**

- All seven are looks of the one `loader` item: install it once and set `variant` from the index.
- `bar` fills its parent up to a cap set by `size`; it does not go wider than that.
- `steps` is driven by `step` (0-based index) and loops on its own when `step` is omitted.

### The 7 variants

1. **Spinner** (`spinner`): A rotating arc over a faint circle: the neutral default when you have no reason to pick another.
   - Live: https://avaraui.com/view/loader/spinner
   - Best for: a general-purpose loading state, including a small `sm` size inside a button
   - Avoid if: you want something with more personality than a plain ring
   - Traits: rotating arc, default look, takes a colour name or any hex
   - Install: `npx shadcn@latest add @avara-ui/loader`
   - Set these props: `{"variant":"spinner"}`
   - Docs: https://avaraui.com/docs/nextjs/loader#spinner
2. **Orbit** (`orbit`): Two concentric arcs around a breathing core; also reachable as `ring`.
   - Live: https://avaraui.com/view/loader/orbit
   - Best for: a prominent async state that should feel like part of the brand
   - Avoid if: the loader sits inline with text, where two rings are busy
   - Traits: dual ring, breathing core, `direction` single or dual, inner ring defaults to emerald
   - Install: `npx shadcn@latest add @avara-ui/loader`
   - Set these props: `{"variant":"orbit"}`
   - Docs: https://avaraui.com/docs/nextjs/loader#orbit
3. **Dots** (`dots`): Three dots that rise and sharpen in turn; legible at small sizes.
   - Live: https://avaraui.com/view/loader/dots
   - Best for: a short wait inline with text or inside a button
   - Avoid if: you want a single centred loader for a whole page
   - Traits: three rising dots, reads well small
   - Install: `npx shadcn@latest add @avara-ui/loader`
   - Set these props: `{"variant":"dots"}`
   - Docs: https://avaraui.com/docs/nextjs/loader#dots
4. **Pulse** (`pulse`): A soft gradient orb breathing in a blurred aura, with three thin ripples spreading out: no rotation, no travel.
   - Live: https://avaraui.com/view/loader/pulse
   - Best for: a calm, low-motion loading state
   - Avoid if: you need to show progress along a line
   - Traits: breathing circle, no rotation, the calmest look
   - Install: `npx shadcn@latest add @avara-ui/loader`
   - Set these props: `{"variant":"pulse"}`
   - Docs: https://avaraui.com/docs/nextjs/loader#pulse
5. **Bar** (`bar`): An indeterminate progress line: a soft well track with a glowing fill sweeping across.
   - Live: https://avaraui.com/view/loader/bar
   - Best for: a full-page or section data fetch where a line along the top or bottom suits
   - Avoid if: you need it wider than the size cap
   - Traits: indeterminate line, fills the parent up to a cap, the only non-square glyph
   - Install: `npx shadcn@latest add @avara-ui/loader`
   - Set these props: `{"variant":"bar"}`
   - Docs: https://avaraui.com/docs/nextjs/loader#bar
6. **Shimmer** (`shimmer`): A label with a light sweeping through it, as AI assistants show "Thinking".
   - Live: https://avaraui.com/view/loader/shimmer
   - Best for: an AI reply or search that is pending and needs a word, not a glyph
   - Avoid if: there is no text to show
   - Traits: text only, `text` is the label, sweep takes the `color`
   - Install: `npx shadcn@latest add @avara-ui/loader`
   - Set these props: `{"variant":"shimmer"}`
   - Docs: https://avaraui.com/docs/nextjs/loader#shimmer
7. **Steps** (`steps`): A tray of named stages: one pill slides to the active row and finished rows get a check.
   - Live: https://avaraui.com/view/loader/steps
   - Best for: a deploy, import or agent run with named stages
   - Avoid if: you do not know the stages, or need a percentage
   - Traits: `steps` string[], `step` index or auto loop, sliding well pill, white tray on a stone stage
   - Install: `npx shadcn@latest add @avara-ui/loader`
   - Set these props: `{"variant":"steps"}`
   - Docs: https://avaraui.com/docs/nextjs/loader#steps

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"spinner" \| "orbit" \| "ring" \| "dots" \| "pulse" \| "bar" \| "shimmer" \| "steps"` | `"spinner"` | The look. `"ring"` is an alias of `"orbit"`. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Scales the glyph, the bar cap, the caption and the steps width. Text steps down one size on small screens. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "amber" \| "blue" \| "zinc" \| string` | `"primary"` | Accent for strokes, dots, the bar fill, the shimmer sweep and finished steps. Also lavender, violet, purple, cyan, teal, orange, red, pink, yellow, green, or a `#hex`. Unknown values fall back to `"primary"`. |
| `secondaryColor` | `string` | `"emerald"` | Inner ring of `orbit`. Defaults to indigo when `color` is `"emerald"`. |
| `direction` | `"single" \| "dual"` | `"single"` | `"dual"` turns the inner ring of `orbit` the opposite way. |
| `text` | `string` | `undefined` | Caption under the loader. For `shimmer` it is the label itself (default `"Thinking"`). |
| `steps` | `string[]` | four sample steps | Rows of the `steps` variant. |
| `step` | `number` | `undefined` | Active step, 0-based. Equal to `steps.length` marks all done. Omit to loop. |
| `label` | `string` | `"Loading"` | Screen reader text when there is no `text`. |
| `py` | `string \| number` | `"py-5"` | Vertical padding: a Tailwind class, a number of px, or a CSS length such as `"30px"`. |
| `className` | `string` | `undefined` | Classes for the outer wrapper. |

## Works with other components

- Put `dots` or a small `spinner` inside a [Button](https://avaraui.com/docs/reactjs/button) while an action runs.
- Use [Skeleton](https://avaraui.com/docs/reactjs/skeleton) instead when you want to keep the layout while data loads.
- Switch to [Progress](https://avaraui.com/docs/reactjs/progress) once you know how far along the task is.
- Show `steps` inside a [Dialog](https://avaraui.com/docs/reactjs/dialog) for a long job such as a deploy or an import.

## Which Loader variant fits where?

`dots` or `spinner` at `sm` for buttons and inline text, `shimmer` for a text status such as an AI reply, `pulse` for a quiet background sync, `bar` along a card or form for uploads, `orbit` for a centred hero state and `steps` when the work has named stages. None shows real progress.

## How do I drive the steps variant from real progress?

Pass `step` as a 0-based index and update it as each stage finishes. The pill slides to the new row and the previous one gets a check. Set it to `steps.length` for all done. Without `step`, the tray plays through the list on a loop, and only while it is on screen.

## How do I make the orbit rings spin opposite ways?

Set `variant="orbit"` with `direction="dual"`. The outer ring keeps its direction and the inner ring reverses. `secondaryColor` tints the inner ring; it is emerald unless `color` is `"emerald"`.

## Can I use my own brand colour on LoaderBlock?

Yes: `color="#e11d48"`. A string starting with `#` is used as is, and other strings are looked up in a fixed map. `rgb()` or `hsl()` values are not recognised and fall back to `primary`, which follows your theme's `--primary`.

## Does the bar variant stretch to full width?

It fills its parent up to a cap set by `size` (`8rem`, `12rem`, `16rem`, `22rem`), then centres. Raise the cap by editing the `SIZES` map in your copy of `LoaderBlock.tsx`.

## Is the Loader announced to screen readers and does it respect reduced motion?

The root has `role="status"` with `aria-live="polite"`. Without `text` it renders an `sr-only` label ("Loading", or `label`), and `steps` announces the active step. Under `prefers-reduced-motion` the keyframes do not run, so each variant shows its resting state.

---

Live previews and every example: https://avaraui.com/docs/nextjs/loader
