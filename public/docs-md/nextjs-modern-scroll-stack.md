---
title: "Shadcn Modern Scroll Stack"
description: "A scroll-driven card stack in four layouts (deck, ledger, fan, pile): cards pin one after another and the buried ones shrink and dim. Free shadcn/ui component."
url: https://avaraui.com/docs/nextjs/modern-scroll-stack
---

# Shadcn Modern Scroll Stack

A scroll-driven card stack in four layouts (`deck`, `ledger`, `fan`, `pile`) and two skins, on CSS `position: sticky` with no animation library.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/modern-scroll-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/modern-scroll-stack
```

## Deck

Every card locks at the same spot. The ones already there shrink, dim and blur a little as the next card settles over them, so the stack reads as depth.

- Deck layout `layout="deck"` pins every card at stickyTop and scales, lifts, dims and blurs the buried ones by how far the cards above have risen.
- Scroll distance `cardGap=48` sets the vertical scroll between one card and the next.

```tsx
"use client";

import { useRef } from "react";
import { ModernScrollStack } from "@/components/custom/blocks/ModernScrollStackBlock";

export default function DeckStack() {
  // The stack follows the scroll of the box you give it. On a full page,
  // drop the box and the ref and it follows the window instead.
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={scrollerRef} className="h-[560px] w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ModernScrollStack scrollerRef={scrollerRef} layout="deck" />
    </div>
  );
}
```

## Ledger

Each card pins a little lower than the last, so the label pill and icon of every buried card stay visible, like the tabs of a folder.

- Ledger layout `layout="ledger"` pins card n at stickyTop plus n times cardPeek, so each label stays readable.
- Visible strip `cardPeek=64` sets how many pixels of a buried card stay in view.

```tsx
"use client";

import { useRef } from "react";
import { ModernScrollStack } from "@/components/custom/blocks/ModernScrollStackBlock";

export default function LedgerStack() {
  // The stack follows the scroll of the box you give it. On a full page,
  // drop the box and the ref and it follows the window instead.
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={scrollerRef} className="h-[560px] w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ModernScrollStack scrollerRef={scrollerRef} layout="ledger" />
    </div>
  );
}
```

## Fan

Cards rise flat from the bottom and glide into a sideways cascade with a soft tilt, so every earlier card stays partly visible.

- Fan layout `layout="fan"` spreads the cards sideways and eases each one into its tilt as it locks.
- Cascade step `cardOffsetX=78` shifts each card 78 px from the previous one, reduced on narrow screens.

```tsx
"use client";

import { useRef } from "react";
import { ModernScrollStack } from "@/components/custom/blocks/ModernScrollStackBlock";

export default function FanStack() {
  // The stack follows the scroll of the box you give it. On a full page,
  // drop the box and the ref and it follows the window instead.
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={scrollerRef} className="h-[560px] w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ModernScrollStack scrollerRef={scrollerRef} layout="fan" />
    </div>
  );
}
```

## Pile

All cards lock in one spot and each tilts a different way, so the coloured layers peek out around the edges.

- Pile layout `layout="pile"` locks every card at the centre with its own resting tilt.

```tsx
"use client";

import { useRef } from "react";
import { ModernScrollStack } from "@/components/custom/blocks/ModernScrollStackBlock";

export default function PileStack() {
  // The stack follows the scroll of the box you give it. On a full page,
  // drop the box and the ref and it follows the window instead.
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={scrollerRef} className="h-[560px] w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ModernScrollStack scrollerRef={scrollerRef} layout="pile" />
    </div>
  );
}
```

## About Shadcn Modern Scroll Stack

**What it is.** `ModernScrollStack` pins a list of cards one after another as the page scrolls. `layout` picks how they settle: `deck` (buried cards shrink and dim), `ledger` (each label stays visible), `fan` (sideways cascade with tilt) or `pile` (centred, each card tilted). The default cards come in four deep colours; a card with no colour of its own uses the theme's card surface, and `variant="vivid"` colours those too.

**How it is built.** One card layout (label pill, glowing icon chip, centred stat and title, divider, description) serves every arrangement. Native CSS `position: sticky` pins the cards, and one `requestAnimationFrame` loop damps a progress value per card that drives its slide, tilt, depth and a blur-in of its contents. Icons come from the shared animated icon set, colours from theme tokens, and `prefers-reduced-motion` shows the settled state at once. No GSAP or Motion.

**When to use it.** Use it for a services, features or results section that tells a short sequence of three to six cards. Pick `deck` for the most familiar look, `ledger` when the titles must stay readable, `fan` or `pile` for a looser, playful feel. For a stack scrubbed by GSAP, or copy pinned beside the cards, see [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack).

## For AI agents

**When to use**

- A scroll-driven section where three to six cards pin and pile up as the visitor scrolls (services, features, results)

**When not to use**

- GSAP ScrollTrigger scrubbed stacks, or copy pinned beside the cards: use [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack)
- A swipeable deck driven by drag or buttons: use [Card Stack](https://avaraui.com/docs/nextjs/card-stack)

**Agent notes**

- Named export: `import { ModernScrollStack } from "@/components/custom/blocks/ModernScrollStackBlock"`
- `layout` is `"deck"` (default), `"ledger"`, `"fan"` or `"pile"`. Ask the user which arrangement they want. `variant` is `"default"` or `"vivid"`; `vivid` colours cards that have no `bgColor`. The old `variant="fan"` and `variant="stacked"` still work but are deprecated.
- `cardOffsetX` only affects `fan`, and `cardPeek` only affects `ledger`.
- Default `items` depend on `layout`: `fan` and `ledger` get four service cards, `deck` and `pile` get four stat cards. Pass `items` of `ModernScrollStackItem` (`id`, `title`, `description` required) to replace them, and pass `icon` from `@/components/custom/ui/animated-icons`.
- Inside a fixed-height scrollable box, pass `scrollerRef` pointing at that element; without it the stack follows window scroll.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/modern-scroll-stack

**When to use it.** A scroll-driven section where cards pin one after another as the visitor scrolls, in four layouts and two skins.

**When to use something else:**

- [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack): for GSAP scrubbed stacks or copy pinned beside the cards.

**Gotchas:**

- All four are looks of the one `modern-scroll-stack` item: install it once and set `layout` from the index.
- `variant` only changes colour (`default` or `vivid`), not the arrangement. The old `variant="fan"` and `variant="stacked"` are deprecated.

### The 4 variants

1. **Deck** (`deck`): Every card locks at one spot; the ones already there shrink, dim and blur a little as the next settles over them.
   - Live: https://avaraui.com/view/modern-scroll-stack/deck
   - Best for: the familiar stacking-cards look; a short sequence of three to six cards
   - Avoid if: every buried card's title must stay readable
   - Traits: depth by scale and dim, centred, default layout
   - Install: `npx shadcn@latest add @avara-ui/modern-scroll-stack`
   - Set these props: `{"layout":"deck"}`
   - Docs: https://avaraui.com/docs/nextjs/modern-scroll-stack#deck
2. **Ledger** (`ledger`): Each card pins a little lower than the last, so the label pill and icon of every buried card stay visible.
   - Live: https://avaraui.com/view/modern-scroll-stack/ledger
   - Best for: a list where the titles must stay readable; steps or phases that build on each other
   - Avoid if: you want a compact pile
   - Traits: visible labels, cardPeek sets the visible strip
   - Install: `npx shadcn@latest add @avara-ui/modern-scroll-stack`
   - Set these props: `{"layout":"ledger"}`
   - Docs: https://avaraui.com/docs/nextjs/modern-scroll-stack#ledger
3. **Fan** (`fan`): Cards rise flat and glide into a sideways cascade with a soft tilt, so earlier cards stay partly visible.
   - Live: https://avaraui.com/view/modern-scroll-stack/fan
   - Best for: a services section where every card should stay partly visible
   - Avoid if: you want the cards piled in one spot
   - Traits: horizontal spread, 78px offset per card by default, tilted resting angles
   - Install: `npx shadcn@latest add @avara-ui/modern-scroll-stack`
   - Set these props: `{"layout":"fan"}`
   - Docs: https://avaraui.com/docs/nextjs/modern-scroll-stack#fan
4. **Pile** (`pile`): All cards lock at the centre on top of one another, each tilted so the layers peek out around the edges.
   - Live: https://avaraui.com/view/modern-scroll-stack/pile
   - Best for: a playful, colourful deck of cards
   - Avoid if: you want the cards to stay visible side by side
   - Traits: centred pile, distinct tilt per card, coloured cards
   - Install: `npx shadcn@latest add @avara-ui/modern-scroll-stack`
   - Set these props: `{"layout":"pile"}`
   - Docs: https://avaraui.com/docs/nextjs/modern-scroll-stack#pile

## Props Reference

### ModernScrollStack Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `"deck" \| "ledger" \| "fan" \| "pile"` | `"deck"` | How the cards settle once they lock: buried cards shrink and dim (`deck`), labels stay visible (`ledger`), sideways cascade (`fan`) or centred tilted pile (`pile`). |
| `variant` | `"default" \| "vivid"` | `"default"` | `default` keeps each card's own colours (theme card if it has none). `vivid` also colours cards that have none. `"fan"` and `"stacked"` are deprecated aliases for the old coloured look. |
| `items` | `ModernScrollStackItem[]` | `DEFAULT_MODERN_SCROLL_STACK_ITEMS` (fan, ledger) or `DEFAULT_STACKED_SCROLL_STACK_ITEMS` (deck, pile) | Cards to render. Service cards: AI Automation, Product Strategy, Cloud Architecture, Interactive Motion. Stat cards: 10x, 99.9%, 48h, 4.9★. |
| `heading` | `string` | `undefined` | Section heading above the stack. Shown only with `showHeader`. |
| `subheading` | `string` | `undefined` | Supporting text below the heading. Shown only with `showHeader`. |
| `showHeader` | `boolean` | `false` | Renders the heading block. |
| `cardOffsetX` | `number` | `78` | `fan` only: horizontal step in pixels between cards. Reduced on narrow screens. |
| `cardPeek` | `number` | `64` | `ledger` only: pixels of each buried card that stay in view. |
| `cardGap` | `number` | `48` | Vertical scroll distance in pixels between cards before they stack. |
| `stickyTop` | `number` | `72` | Top offset in pixels where the first card locks. |
| `cardWidth` | `number` | `340` fan, `460` pile, `600` deck, `640` ledger | Card width in pixels on desktop. Shrinks to fit narrow containers. |
| `cardHeight` | `number` | `380` fan, `320` pile, `330` deck and ledger | Card height in pixels on desktop. |
| `scrollerRef` | `React.RefObject<HTMLElement \| null>` | `undefined` | Scroll container when the stack sits inside a fixed-height box. Omit on full-window pages. |
| `className` | `string` | `undefined` | Extra classes on the outer section. |

### ModernScrollStackItem Properties

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Unique key for the card. |
| `title` | `string` | Required | Card title, centred in the card (under the stat when there is one). |
| `description` | `string` | Required | Short text in the footer, under a divider. Two lines at most. |
| `icon` | `React.ReactNode` | `undefined` | Icon in the glowing round chip at the top right. Use an icon from `animated-icons`. |
| `image` | `string` | `undefined` | Image URL shown in the chip instead of `icon`. |
| `badge` | `string` | `undefined` | Label pill at the top left, such as `01 · VELOCITY`. Not shown unless set. |
| `stat` | `string` | `undefined` | Large figure above the title. |
| `bgColor` | `string` | The four default colours; theme card for your own items, or a colour per position with `vivid` | Card background, any CSS colour. |
| `textColor` | `string` | Matches `bgColor`; theme text for your own items, or a colour per position with `vivid` | Card text colour. Secondary text and chips tint from it. |
| `rotation` | `number` | By position: `0, 3.5, -4.5, 3.5` (fan) or `0, -6.5, -2.5, 6.5` (pile) | Resting tilt in degrees. Only `fan` and `pile` tilt. |

## Works with other components

- [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack) covers the GSAP ScrollTrigger layouts, including copy pinned beside the cards.
- [Scroll Split Cards](https://avaraui.com/docs/nextjs/scroll-split-cards) is the scroll-driven panel that splits an image and flips into cards.
- [Card Stack](https://avaraui.com/docs/nextjs/card-stack) is a swipeable deck driven by drag and buttons rather than page scroll.

## Which layout should I pick for ModernScrollStack?

Use `deck` for the familiar look where earlier cards shrink and dim under the new one. Use `ledger` when the labels must stay readable as the stack grows. `fan` and `pile` tilt the cards, which suits a looser section. All four read the same `items`.

## How do I add my own cards to ModernScrollStack?

Pass `items` as an array of `ModernScrollStackItem`. Each needs an `id`, `title` and `description`. Add `icon`, `badge` and `stat` to fill the header and the figure, and `bgColor` and `textColor` to override the card colours. `rotation` only matters in `fan` and `pile`.

## Why is the heading on ModernScrollStack not showing?

`showHeader` defaults to `false`. Set it and pass `heading`, `subheading` or both. Each line renders only when you supply it.

## How do I use ModernScrollStack inside a scrollable box instead of the page?

Pass a ref to that element as `scrollerRef`. The stack then measures the box's height, listens to its scroll events and smooths mouse-wheel steps inside it. Without `scrollerRef` it tracks the window scroll, which suits full-page sections.

## Does ModernScrollStack adapt to narrow screens?

Yes. It measures its own container. Below 640px it caps `stickyTop` at 56 and `cardGap` at 40, and below 480px at 44 and 32. Card width shrinks to fit, and the fan's `cardOffsetX` is reduced so every card stays inside the container.

## Does ModernScrollStack respect reduced motion?

Yes. With `prefers-reduced-motion: reduce` the wheel smoothing, the damping, the blur and the content reveal are switched off, and each card shows its settled state as soon as the scroll position reaches it.

## Does ModernScrollStack require GSAP or Motion?

No. It uses native CSS `position: sticky`, `ResizeObserver` and `requestAnimationFrame`. The registry item pulls in the shared `utils` helper and the animated icon set, and the file has no `next/*` imports, so it works in Next.js and Vite.

---

Live previews and every example: https://avaraui.com/docs/nextjs/modern-scroll-stack
