---
title: "Shadcn Memories Card"
description: "Shadcn Memories Card. An interactive 3D-tilting photo card stack (`MemoriesCard`) with a fanned background deck, drag-to-cycle gestures."
url: https://avaraui.com/docs/nextjs/memories-card
---

# Shadcn Memories Card

An interactive 3D-tilting photo card stack (`MemoriesCard`) with a fanned background deck, drag-to-cycle gestures, and `onCardChange` index tracking.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/memories-card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/memories-card
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/memories-card-motion.json
```

## Tracking the active card

- `items` Array of MemoryItem objects. Each item can take: id (required), title (required), image (required), tag (optional badge), location (optional pin text), date (optional timestamp), and description (optional subtext).
- `onCardChange` fires with the new front index (number) on every swipe — wire it to a caption, counter or analytics call.

```tsx
"use client";

import { useState } from "react";
import { MemoriesCard, type MemoryItem } from "@/components/custom/blocks/MemoriesCardBlock";

const memories: MemoryItem[] = [
  {
    id: "m1",
    tag: "Highlight",
    title: "Alpine Forest Lake",
    location: "Swiss Alps",
    date: "Oct 2025",
    description:
      "Serene pine forests reflecting over calm turquoise mountain waters at sunrise.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
  },
  {
    id: "m2",
    tag: "Expedition",
    title: "Dolomites Alpine Ridge",
    location: "South Tyrol, Italy",
    date: "Aug 2025",
    description:
      "Reaching the summit just as the morning sun cast jagged shadows across the limestone peaks.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  },
  {
    id: "m3",
    tag: "Sanctuary",
    title: "Emerald Forest Stream",
    location: "Pacific Northwest",
    date: "Jul 2025",
    description:
      "A tranquil river winding through dense ancient rainforests and mossy rocks.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "m4",
    tag: "Wilderness",
    title: "Cascading Mountain Falls",
    location: "Alberta, Canada",
    date: "Jun 2025",
    description:
      "Fresh mountain spring water cascading through untouched wilderness slopes.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
  },
];

export default function TravelDeck() {
  const [active, setActive] = useState(0);

  // Fires every time a card is sent to the back of the deck.
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <MemoriesCard items={memories} onCardChange={setActive} />
        <p>Showing {memories[active].title}</p>
      </div>
    </div>
  );
}
```

## Text on the image

- `variant` "overlay" runs the photo edge to edge and sets the title, chips and description on it, over a soft blur and gradient that fade out upward.

```tsx
"use client";

import { MemoriesCard, type MemoryItem } from "@/components/custom/blocks/MemoriesCardBlock";

const memories: MemoryItem[] = [
  {
    id: "m1",
    tag: "Highlight",
    title: "Alpine Forest Lake",
    location: "Swiss Alps",
    date: "Oct 2025",
    description:
      "Serene pine forests reflecting over calm turquoise mountain waters at sunrise.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
  },
  {
    id: "m2",
    tag: "Expedition",
    title: "Dolomites Alpine Ridge",
    location: "South Tyrol, Italy",
    date: "Aug 2025",
    description:
      "Reaching the summit just as the morning sun cast jagged shadows across the limestone peaks.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  },
  {
    id: "m3",
    tag: "Sanctuary",
    title: "Emerald Forest Stream",
    location: "Pacific Northwest",
    date: "Jul 2025",
    description:
      "A tranquil river winding through dense ancient rainforests and mossy rocks.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "m4",
    tag: "Wilderness",
    title: "Cascading Mountain Falls",
    location: "Alberta, Canada",
    date: "Jun 2025",
    description:
      "Fresh mountain spring water cascading through untouched wilderness slopes.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
  },
];

export default function TravelDeck() {
  // The caption sits on the photo, over a soft blur that keeps the text legible.
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <MemoriesCard variant="overlay" items={memories} />
      </div>
    </div>
  );
}
```

## About Shadcn Memories Card

**What it is.** `MemoriesCard` renders a fanned photo deck (`items: MemoryItem[]`) with 3D pointer tilt on the front card, drag-to-back cycling, optional metadata (`tag`, `location`, `date`, `description`), and `onCardChange(index)`. The cards are white trays lit by a soft shadow. `variant="default"` puts the title and chips under the photo; `variant="overlay"` sets them on the photo over a soft blur layer. A "n / total" counter, previous and next buttons, a dot per memory (click to jump) and a Reset button are built in, and the arrow keys cycle the deck when it has focus.

**How it is built.** It ships matching GSAP and Motion builds with the same props: spring-based tilt of up to 14 degrees, a fan of at most four visible cards, and a front card the user drags sideways. Dragging past 80px sends it to the back of the deck. The text and chips of the front card blur in on first load and on every swap. Install `memories-card` or `memories-card-motion`; icons come from the shared animated icon set, which is installed with it.

**When to use it.** Use `MemoriesCard` for travel/photo stories, curated highlights, and interactive galleries. For generic swipe-to-discard text cards, use [Card Stack](https://avaraui.com/docs/nextjs/card-stack).

## For AI agents

**When to use**

- Photo-first fanned card decks with 3D tilt, drag-to-cycle, and `onCardChange` index callbacks

**When not to use**

- Non-photo swipe-to-discard decks: use [Card Stack](https://avaraui.com/docs/nextjs/card-stack)
- Horizontal photo sliders: use [Carousel](https://avaraui.com/docs/nextjs/carousel)

**Agent notes**

- Named exports: `MemoriesCard` and the `MemoryItem` type from `@/components/custom/blocks/MemoriesCardBlock`. Required item fields are `id`, `title` and `image`; omit `tag`, `location`, `date` and `description` for image-only cards.
- `onCardChange` receives the index of the new front card within your `items` array, and also fires with `0` when the built-in Reset button is pressed.
- Pass `variant="overlay"` when the user wants the text on the photo; the default keeps it under the photo.
- `items` seeds the deck once on mount. Changing the prop later does not update the cards, so remount with a `key` when the list changes.
- Cycling also works without a pointer: focus the deck and press the left or right arrow key, or use the previous, next and dot buttons. Under `prefers-reduced-motion` the cards jump to their slots and the text appears without the blur.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/memories-card

**When to use it.** A fanned photo deck with pointer tilt and drag-to-cycle, for galleries, trips and keepsakes, with the caption either under the photo or on it.

**Gotchas:**

- Both are looks of the one `memories-card` item: install it once and set `variant`.
- Each item needs `id`, `title` and `image`; `tag`, `location`, `date` and `description` are optional.

### The 2 variants

1. **Caption below** (`default`): White trays with the title and chips under the photo.
   - Live: https://avaraui.com/view/memories-card/default
   - Best for: photos that should stay fully visible; captions with a longer description
   - Avoid if: you want the photo edge to edge with text on it
   - Traits: caption under photo, white tray
   - Install: `npx shadcn@latest add @avara-ui/memories-card`
   - Docs: https://avaraui.com/docs/nextjs/memories-card#tracking-the-active-card
2. **Text on the image** (`overlay`): Photo runs edge to edge, with title and chips set on it over a soft blur.
   - Live: https://avaraui.com/view/memories-card/overlay
   - Best for: bold, photo-led galleries
   - Avoid if: the photos are busy or low contrast at the bottom
   - Traits: edge-to-edge photo, text overlay
   - Install: `npx shadcn@latest add @avara-ui/memories-card`
   - Set these props: `{"variant":"overlay"}`
   - Docs: https://avaraui.com/docs/nextjs/memories-card#text-on-the-image

## Props Reference

| Component / Interface | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `MemoriesCard` | `items` | `MemoryItem[]` | Required | An array of data objects defining the images, titles, locations, and badges for the card stack. |
| `MemoriesCard` | `onCardChange` | `(index: number) => void` | `undefined` | Called when a swipe sends a card to the back, and with 0 when Reset is pressed. It receives the index of the new front card in your items array, so you can sync captions, counters or analytics. |
| `MemoriesCard` | `variant` | `"default" \| "overlay"` | `"default"` | Where the caption sits: under the photo, or on it over a soft blur. |
| `MemoriesCard` | `className` | `string` | `undefined` | Custom Tailwind CSS classes to apply to the outermost perspective wrapper container. |
| `MemoryItem` | `id` | `string` | Required | A unique identifier string required for safe React list rendering and for tracking each card as the deck reorders. |
| `MemoryItem` | `title` | `string` | Required | Headline shown under the photo on the front card. |
| `MemoryItem` | `image` | `string` | Required | The URL of the photo shown at the top of the card. |
| `MemoryItem` | `tag` | `string` | `undefined` | Optional chip over the photo's top-left corner (e.g., "Highlight", "Expedition"). |
| `MemoryItem` | `location` | `string` | `undefined` | Optional geographical string shown as a chip with a map pin above the headline. |
| `MemoryItem` | `date` | `string` | `undefined` | Optional date or timestamp string displayed with a calendar icon above the headline. |
| `MemoryItem` | `description` | `string` | `undefined` | Optional supporting paragraph text explaining the memory. Automatically clamped to 2 lines. |

## Works with other components

- Sync `onCardChange` with [Counter](https://avaraui.com/docs/nextjs/counter) or caption panels, or pair with [Gallery](https://avaraui.com/docs/nextjs/gallery) for full-grid photo browsing.
- Use [Card Stack](https://avaraui.com/docs/nextjs/card-stack) when the deck holds text or UI cards rather than photos.
- Use [Carousel](https://avaraui.com/docs/nextjs/carousel) when users should step through photos in a row with arrows.

## How do I track which card is currently in front?

Pass `onCardChange={(index) => ...}` to `MemoriesCard`. It fires with the 0-based index of the new front card, counted in your original `items` array, whenever a swipe sends a card to the back. Pressing the built-in Reset button fires it with `0`. Store the number in state to drive a caption.

## How do users swipe through the Memories Card deck?

They drag the front card sideways with a mouse or finger. Past 80px of travel the card flies off in that direction and lands at the back of the deck. A shorter drag springs back. Only the front card is draggable, and Reset restores the original order.

## Can I cycle the Memories Card with the keyboard?

Not currently. Cycling is pointer-only, with no arrow-key handler, and the cards are not focusable. The Reset button is a real button, and each photo has `alt` text from its `title`. If keyboard users need access, add your own previous and next buttons that remount the deck, or use [Carousel](https://avaraui.com/docs/nextjs/carousel).

## What happens if I change the items prop of MemoriesCard?

Nothing visible. `MemoriesCard` copies `items` into state on first render and reorders that copy as people swipe. A later change to the prop is only used when Reset is pressed. To show a new list, give the component a new `key` so it remounts with the fresh `items`.

## Should I install the GSAP or the Motion build of MemoriesCard?

Either one. The `memories-card` build uses `gsap` and `memories-card-motion` uses `motion`. Both use `lucide-react` for icons, take the same props and install to the same file, so pick the animation library your project already ships. Install one, not both. Neither imports from `next/*`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/memories-card
