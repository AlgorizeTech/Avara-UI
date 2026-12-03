---
title: "Shadcn Falling Tags"
description: "A physics playground of falling tags in three looks: soft, tinted and solid pills you can grab and throw. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/falling-tags
---

# Shadcn Falling Tags

A physics playground of falling tags in three looks: soft, tinted and solid pills you can grab and throw.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/falling-tags.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/falling-tags
```

## Soft

White pills with a colour dot float into view, drop and pile up. Grab and throw any of them.

- `variant="soft"` is the default. `tinted` and `solid` are the other looks.
- `showControls` adds Drop again, Scatter and a gravity switch to the header.
- `hoverDuration` is how long the tags float before the drop.

```tsx
import FallingTagsBlock from "@/components/custom/blocks/FallingTagsBlock";

export default function SoftTags() {
  return (
    <FallingTagsBlock
      variant="soft"
      title="What we build with"
      description="Grab a tag and toss it."
      height={440}
      showControls
    />
  );
}
```

## Tinted

Each tag in a pastel of its own, held steady by its label.

- `hue` on a tag object (0 to 360) sets its colour; otherwise it comes from the label.

```tsx
import FallingTagsBlock from "@/components/custom/blocks/FallingTagsBlock";

export default function TintedTags() {
  return (
    <FallingTagsBlock
      variant="tinted"
      title="What we build with"
      description="Grab a tag and toss it."
      showControls
      height={440}
    />
  );
}
```

## Solid

Bold pills in your primary colour and the page foreground, taking turns.

- `variant="solid"` follows the theme, so it restyles with the colour picker.

```tsx
import FallingTagsBlock from "@/components/custom/blocks/FallingTagsBlock";

export default function SolidTags() {
  return (
    <FallingTagsBlock
      variant="solid"
      title="What we build with"
      description="Grab a tag and toss it."
      showControls
      height={440}
    />
  );
}
```

## About Shadcn Falling Tags

**What it is.** `FallingTagsBlock` is a 2D physics arena where labels float into view, drop under gravity, collide and pile up, and can be grabbed and thrown with a mouse or a finger. It comes in three looks: `soft`, `tinted` and `solid`.

**How it is built.** An oriented-box collision solver written in TypeScript runs in a `requestAnimationFrame` loop with no physics library. Tags are pills on a soft gray arena inside a tray; the header blurs in, and the fall starts when the arena scrolls into view. It follows your theme tokens, so the Themes page restyles it.

**When to use it.** Skill sections on a portfolio, capability tags, playful about pages and feature showcases.

## For AI agents

**When to use**

- A playful skills, topics or capabilities section where visitors can play with the labels

**When not to use**

- Real, selectable filters: use [Tabs](https://avaraui.com/docs/reactjs/tabs) or a chip group
- Long lists that must be read in order: use [Animated List](https://avaraui.com/docs/reactjs/animated-list)

**Agent notes**

- Default export: `import FallingTagsBlock from "@/components/custom/blocks/FallingTagsBlock"`; types `FallingTagItem` and `FallingTagVariant`
- `tags` takes strings or `{ id, label, icon?, hue?, bg?, text?, className? }`. The physics resets when ids or labels change, not on a new array identity
- Give it a `height` (default 520); the width follows its container, down to 280 px
- Tags are not focusable: it is decorative, so put real content next to it
- Honours `prefers-reduced-motion`

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/falling-tags

**When to use it.** A physics arena where tags float in, drop under gravity, collide and pile up, and can be grabbed and thrown. The look is a variant: soft, tinted or solid.

**When to use something else:**

- [Tech Stack](https://avaraui.com/docs/reactjs/tech-stack): you want a static strip of tool logos, not a physics toy.
- [Particle Canvas](https://avaraui.com/docs/reactjs/particle-canvas): you want decorative particles with no collision physics.

**Gotchas:**

- All of them are looks of the one `falling-tags` item: install it once and set `variant` from the index.
- `gravity`, `bounce` and `hoverDuration` tune the physics, not the design.

### The 3 variants

1. **Soft** (`soft`): White pills with a colour dot on a soft gray arena, with optional Drop again, Scatter and Float controls.
   - Live: https://avaraui.com/view/falling-tags/soft
   - Best for: a portfolio skills section; a calm, premium look
   - Avoid if: the brand needs bold colour blocks
   - Traits: white pills, colour dot, optional controls, drag and throw
   - Install: `npx shadcn@latest add @avara-ui/falling-tags`
   - Set these props: `{"variant":"soft"}`
   - Docs: https://avaraui.com/docs/nextjs/falling-tags#soft
2. **Tinted** (`tinted`): Each tag in a pastel of its own, held steady by its label.
   - Live: https://avaraui.com/view/falling-tags/tinted
   - Best for: a varied, friendly topic cloud
   - Avoid if: you want one consistent colour
   - Traits: pastel per tag, stable hue per label
   - Install: `npx shadcn@latest add @avara-ui/falling-tags`
   - Set these props: `{"variant":"tinted"}`
   - Docs: https://avaraui.com/docs/nextjs/falling-tags#tinted
3. **Solid** (`solid`): Bold pills in the theme's primary colour and the page foreground, taking turns.
   - Live: https://avaraui.com/view/falling-tags/solid
   - Best for: a brand-coloured capability section
   - Avoid if: you want a quiet look
   - Traits: primary and foreground pills, raised shadow, follows the theme
   - Install: `npx shadcn@latest add @avara-ui/falling-tags`
   - Set these props: `{"variant":"solid"}`
   - Docs: https://avaraui.com/docs/nextjs/falling-tags#solid

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `FallingTagsBlock` | `tags` | `(string \| FallingTagItem)[]` | 22 skills | The labels. |
| `FallingTagsBlock` | `variant` | `<code>"soft" \| "tinted" \| "solid"` | `"soft"` | The look of the tags. |
| `FallingTagsBlock` | `height` | `number \| string` | `520` | Height of the arena. |
| `FallingTagsBlock` | `gravity` | `number` | `0.55` | Downward acceleration. |
| `FallingTagsBlock` | `bounce` | `number` | `0.48` | Restitution between 0 and 1. |
| `FallingTagsBlock` | `friction` | `number` | `0.985` | Air and wall friction. |
| `FallingTagsBlock` | `hoverDuration` | `number` | `1.4` | Seconds the tags float before the drop. |
| `FallingTagsBlock` | `autoStartOnView` | `boolean` | `true` | Start the drop when the arena scrolls into view. |
| `FallingTagsBlock` | `interactive` | `boolean` | `true` | Allow dragging and throwing. |
| `FallingTagsBlock` | `showControls` | `boolean` | `false` | Header buttons: Drop again, Scatter, Float. |
| `FallingTagsBlock` | `title / description` | `string` | - | Header text. |

## Works with other components

- Put `FallingTagsBlock` in a [Hero](https://avaraui.com/docs/reactjs/hero) or about section beside a short intro.
- Use [Marquee](https://avaraui.com/docs/reactjs/marquee) for a calm, read-only row of the same labels.
- Pair it with [Counter](https://avaraui.com/docs/reactjs/counter) stats to back the skills up with numbers.

## How do the tags fall?

They float for `hoverDuration` seconds, then drop under `gravity`, collide as rotated boxes and settle into a pile. The drop starts when the arena scrolls into view unless `autoStartOnView` is off.

## Can visitors move the tags?

Yes. Press on a tag and drag; releasing throws it with the speed of the pointer. Set `interactive={false}` to make the arena watch-only.

## How do I change the tag colours?

Pick a `variant`. `soft` uses a colour dot per tag, `tinted` a pastel per tag (set `hue` to choose it) and `solid` your theme's primary and foreground. Pass `bg` and `text` on a tag object to override one.

## Does it work on touch screens?

Yes. Tags take touch and pen input, the arena does not scroll while you drag a tag, and below 520 px wide the tags sit in three columns before they drop.

## Does Falling Tags respect reduced motion?

The simulation reads `prefers-reduced-motion` and skips the float, so the tags settle straight away; the header and hint show without the blur sequence.

---

Live previews and every example: https://avaraui.com/docs/nextjs/falling-tags
