---
title: "Shadcn Card Stack"
description: "Shadcn Card Stack. A layered card deck (`CardStack`) with drag-to-discard swipes, previous and next buttons and optional looping."
url: https://avaraui.com/docs/nextjs/card-stack
---

# Shadcn Card Stack

A layered card deck (`CardStack`) with drag-to-discard swipes, previous and next buttons and optional looping, plus a three-card looping fan (`CardFan`), each in a GSAP or Motion build.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/card-fan.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/card-fan
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/card-fan-motion.json
```

## Fan Loop

Three cards at once, the front one large between two tilted ones. It loops forever and moves on by itself.

- `autoPlay=true` advances every 3.2 s, and pauses on hover and focus.

```tsx
"use client";

import {
  CheckSquareIcon,
  FileTextIcon,
  HeadphonesIcon,
  PaletteIcon,
  RadioIcon,
  ShieldCheckIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";
import { CardFan, type CardStackItem } from "@/components/custom/blocks/CardFanBlock";

function MakerHuntLogo() {
  return (
    <div className="relative size-12 rounded-2xl bg-[#091642] overflow-hidden flex items-center justify-center shadow-xs">
      <svg viewBox="0 0 40 40" className="size-8 relative z-10" fill="none">
        <circle cx="20" cy="20" r="11" stroke="white" strokeWidth="2.8" strokeDasharray="3.2 2.2" strokeLinecap="round" />
        <circle cx="20" cy="20" r="6" fill="#091642" />
      </svg>
    </div>
  );
}

const ARRIVALS: CardStackItem[] = [
  {
    id: "maker-hunt",
    title: "MakerHunt",
    description: "Daily product launches for indie makers.",
    category: "Productivity",
    date: "1d ago",
    href: "https://makerhunt.example.com",
    icon: <MakerHuntLogo />,
  },
  {
    id: "design-forge",
    title: "DesignForge",
    description: "AI-powered vector generation and canvas tools for modern UI designers.",
    category: "Design",
    date: "2d ago",
    href: "https://designforge.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
        <PaletteIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "dev-pulse",
    title: "DevPulse",
    description: "Real-time deployment monitors and automated error triage alerts.",
    category: "Developer Tools",
    date: "3d ago",
    href: "https://devpulse.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
        <TerminalIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "draft-craft",
    title: "DraftCraft",
    description: "Collaborative markdown workspace with branch versioning and instant preview.",
    category: "Writing",
    date: "4d ago",
    href: "https://draftcraft.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-xs">
        <FileTextIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "echo-feed",
    title: "EchoFeed",
    description: "Minimalist social reader with smart RSS deduplication and topic filters.",
    category: "News",
    date: "5d ago",
    href: "https://echofeed.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
        <RadioIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "task-zen",
    title: "TaskZen",
    description: "Fluid Kanban boards and time-boxing timers engineered for deep work.",
    category: "Productivity",
    date: "6d ago",
    href: "https://taskzen.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-violet-600 text-white flex items-center justify-center shadow-xs">
        <CheckSquareIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "hyper-audio",
    title: "HyperAudio",
    description: "Studio-grade neural speech synthesis and automatic podcast noise removal.",
    category: "Audio",
    date: "1w ago",
    href: "https://hyperaudio.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shadow-xs">
        <HeadphonesIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "nova-vault",
    title: "NovaVault",
    description: "Zero-knowledge encrypted secret storage and API key manager.",
    category: "Security",
    date: "1w ago",
    href: "https://novavault.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-zinc-800 text-white flex items-center justify-center shadow-xs">
        <ShieldCheckIcon className="size-6" />
      </div>
    ),
  },
];

export default function Page() {
  return (
    <div className="mx-auto flex w-full max-w-4xl justify-center">
      <CardFan
        items={ARRIVALS}
        showHeader={true}
        showNavigation={true}
      />
    </div>
  );
}
```

## About Shadcn Card Stack

**What it is.** `CardStack` shows a deck of `CardStackItem` cards, each offset and tilted slightly behind the one in front. Drag the top card away with `swipeToDismiss`, step with the header arrows (`showNavigation`), wrap around with `loop`, and set the depth with `visibleCards`.

**How it is built.** The deck blurs in and deals out on load, cards settle into place with a spring, the top card tilts as you drag it, and a card leaving the deck blurs away into the stack's soft edge instead of being cut off. Arrow keys step the deck while the stack has focus. The GSAP build (`card-stack`) installs `gsap` and skips the motion under `prefers-reduced-motion`; the Motion build (`card-stack-motion`) installs `motion`. Neither imports `next/*`.

**Two items.** `CardStack` is the swipe and step deck. `CardFan` (the `card-fan` item) shows three cards at once, the front one large between two tilted ones, loops forever and advances on a timer with `autoPlay`. In the GSAP build both share one card shell in `ui/card-stack-kit`.

**When to use it.** Use `CardStack` for swipeable onboarding decks, notification stacks, and card reviews, and `CardFan` for a looping showcase of a few items. For a photo deck with 3D pointer tilt, use [Memories Card](https://avaraui.com/docs/nextjs/memories-card); for scroll-driven card stacks, use [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack).

## For AI agents

**When to use**

- Swipe-to-discard or button-driven layered card decks (`swipeToDismiss`, `loop`, `showNavigation`)
- A looping three-card fan that moves on by itself (`CardFan`, with `autoPlay`)

**When not to use**

- Scroll-driven sticky card stacks — use [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack)
- Reorderable drag-and-drop lists — use [Draggable Card List](https://avaraui.com/docs/nextjs/draggable-card-list)

**Agent notes**

- Ask which one the user wants, then install only that item: `card-stack` for the swipe deck, `card-fan` for the looping fan.
- Named exports: `CardStack`, `type CardStackItem` from `@/components/custom/blocks/CardStackBlock`; `CardFan` from `@/components/custom/blocks/CardFanBlock`. The GSAP build (`card-stack`, `card-fan`) and the Motion twin (`card-stack-motion`, `card-fan-motion`) install to the same path, so add only one build of each
- Every `CardStackItem` needs a unique `id` and a `title`; `description`, `category`, `date`, `meta`, `icon` (a node or an image URL string) and `href` are optional
- Set `loop={true}` for infinite cycling; without `loop`, the final card stays pinned unless `canDismissLastCard` is true
- `CardFan` takes the same `items` and `renderCard` as `CardStack`, loops always, and has no swipe or dismiss props. `CardStack layout="fan"` still works but is deprecated and installs the fan too
- `renderCard` receives `(item, offset, isTop)`, where `offset` is 0 for the front card and grows toward the back
- Cards have a fixed height (about 210px) and clip overflow, so keep custom content short
- `swipeToDismiss` is off by default, so the deck only moves from the header buttons until you enable it

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/card-stack

**When to use it.** A deck of cards the user steps through: a layered swipe deck, or a looping fan of three that moves on by itself.

**When to use something else:**

- [Memories Card](https://avaraui.com/docs/nextjs/memories-card): for a photo deck with 3D pointer tilt.
- [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack): for cards that stack as the page scrolls.

**Gotchas:**

- Each deck is its own item: install only the one the user picks. `layout="fan"` on `CardStack` still works but is deprecated and installs the fan too.
- The GSAP and Motion builds install to the same path, so add only one build of each deck.
- Cards are about 210px tall and clip overflow, so keep custom `renderCard` content short.

### The 2 variants

1. **Swipe deck** (`swipe-deck`): Cards pile up behind the front one; drag it away or step with the arrows, optionally looping.
   - Live: https://avaraui.com/view/card-stack/swipe-deck
   - Best for: onboarding decks, notification stacks and card reviews
   - Avoid if: you want a looping showcase that advances by itself
   - Traits: swipe to discard, arrow buttons, finite or looping
   - Install: `npx shadcn@latest add @avara-ui/card-stack`
   - Docs: https://avaraui.com/docs/nextjs/card-stack#swipe-to-discard
2. **Card fan** (`card-fan`): Three cards at once, the front one large between two tilted ones; it loops and advances by itself.
   - Live: https://avaraui.com/view/card-stack/card-fan
   - Best for: a looping showcase of a few products, apps or features
   - Avoid if: people must discard cards one by one
   - Traits: three visible cards, autoplay, pauses on hover, always loops
   - Install: `npx shadcn@latest add @avara-ui/card-fan`
   - Docs: https://avaraui.com/docs/nextjs/card-stack#fan-loop

## Props Reference

### CardStack

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `CardStackItem[]` | Required | Array of card items to display in the stack. |
| `title` | `string` | — | Optional heading text. If omitted, the counter (e.g. `1 of 8`) is placed on the left with navigation buttons on the right. |
| `swipeToDismiss` | `boolean` | `false` | Whether to enable dragging and swiping the top card left or right to discard. |
| `canDismissLastCard` | `boolean` | `false` | Whether the last card can be swiped away, which shows a "Replay deck" panel. Defaults to `false` so the final card stays in place. Not needed when `loop` is set. |
| `showHeader` | `boolean` | `true` | Whether to render the header bar (title, counter, and navigation). Set to `false` for a pure card stack. |
| `showNavigation` | `boolean` | `true` | Whether to show header navigation arrow buttons. They sit inside the header, so turning `showHeader` off hides them too. |
| `visibleCards` | `number` | `3` | Maximum number of cards visually stacked (front card + cards behind). |
| `slideDirection` | `"right" \| "left"` | `"right"` | Direction the front card slides out when advancing forward via buttons. |
| `loop` | `boolean` | `false` | Whether buttons and swipes wrap around continuously or stop at the ends. |
| `layout` | `"stack" \| "fan"` | `"stack"` | Deprecated. `"fan"` renders `CardFan`; use that directly. `autoPlay` and `autoPlayInterval` are deprecated the same way. |
| `defaultIndex` | `number` | `0` | Initial active index of the stack on mount. |
| `onCardChange` | `(index: number) => void` | — | Callback fired whenever the active card changes. |
| `onDismiss` | `(item, direction) => void` | — | Callback fired when a card is swiped/dismissed with the item and direction (`"left" \| "right"`). |
| `renderCard` | `(item, offset, isTop) => ReactNode` | — | Custom render function to replace the default card body. The second argument is the card's depth, 0 for the front card. |
| `cardClassName` | `string` | — | Optional custom className applied to each individual card container. |

### CardFan

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `CardStackItem[]` | Required | Cards to fan. The fan loops, so it never runs out. |
| `autoPlay` | `boolean` | `true` | Advances on a timer. It pauses on hover and focus, while off screen, and under `prefers-reduced-motion`. |
| `autoPlayInterval` | `number` | `3200` | Milliseconds between automatic advances. |
| `title`, `showHeader`, `showNavigation` | `string`, `boolean` | `true` | The header, its counter and the arrow buttons, as on `CardStack`. |
| `defaultIndex`, `onCardChange`, `renderCard`, `cardClassName` |  |  | Same as `CardStack`. |

## Works with other components

- Compare with [Memories Card](https://avaraui.com/docs/nextjs/memories-card) for 3D-tilting photo decks and [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack) for scroll-linked decks.
- Use [Draggable Card List](https://avaraui.com/docs/nextjs/draggable-card-list) when users should reorder a list rather than discard cards one by one.

## How do I make CardStack cycle infinitely when swiping?

Pass `loop={true}` to `CardStack`. Swiping or pressing the arrows past the last card then wraps back to the first item, and the previous and next buttons are never disabled. Without `loop`, the deck stops at the ends, and `canDismissLastCard` decides whether the final card can be swiped away.

## How do I enable swipe to dismiss on CardStack?

Set `swipeToDismiss` to `true`, and add `showHeader={false}` if you want a pure swipe deck. The front card then drags left or right and is discarded when released past 80px or faster than 280px per second; otherwise it springs back. `onDismiss(item, direction)` reports each discard.

## How do I track which card is on top in CardStack?

Pass `onCardChange`, which receives the new active index each time the front card changes, from the arrow buttons or a swipe. `defaultIndex` sets the starting card and is clamped to the item range. `onDismiss` adds the discarded item and its direction, `"left"` or `"right"`, for swipes only.

## How do I render my own card content in CardStack?

Pass `renderCard`, called as `renderCard(item, offset, isTop)`, to replace the default body. The wrapper still supplies the rounded, raised surface and the drag behaviour, and `cardClassName` adds classes to it. `item` keeps any extra fields you add, since `CardStackItem` accepts arbitrary keys. Cards are about 210px tall and clip overflow.

## Should I use CardStack or CardFan?

Use `CardStack` when people swipe or step through cards and discard them, and `CardFan` for a looping row of three that moves on by itself. Each is its own item, so install only the one you need. `layout="fan"` on `CardStack` still works for one release.

## Should I use the GSAP or the Motion build?

Pick the library your project already ships. `card-stack` and `card-fan` use `gsap`; `card-stack-motion` and `card-fan-motion` use `motion`. Both place cards without animating when `prefers-reduced-motion` is set, take the same props and install to the same path, so add only one build of each.

---

Live previews and every example: https://avaraui.com/docs/nextjs/card-stack
