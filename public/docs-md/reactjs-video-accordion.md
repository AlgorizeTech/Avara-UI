---
title: "Shadcn Video Accordion"
description: "An expanding video gallery: one panel plays while the others compress into labelled rails. Free shadcn/ui Video Accordion component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/video-accordion
---

# Shadcn Video Accordion

An expanding video gallery: one panel plays while the others compress into labelled rails.

Hover, tap, or arrow-key to a rail and it opens with its caption. Turn on `autoPlay` for a stories-style reel with a progress bar, or switch to the `tray` variant for a soft white shell and a frosted caption card.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/video-accordion.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/video-accordion
```

## Opened on load

- Pass `defaultActiveId` to expand a panel immediately. Omit it and every panel starts as a labelled rail.

```tsx
import { VideoAccordion, type AccordionPanel } from "@/components/custom/blocks/VideoAccordionBlock";

const panels: AccordionPanel[] = [
  {
    id: "ocean",
    title: "Alpine Sanctuary",
    description:
      "Explore the tranquil turquoise waters of pristine high-altitude mountain lakes surrounded by majestic peaks.",
    videoSrc: "https://vjs.zencdn.net/v/oceans.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "wildlife",
    title: "Emerald Rainforest",
    description:
      "Venture deep into lush, ancient pine groves and mist-shrouded woodland valleys untouched by time.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1470058869958-2a77ade41c02-1790159970122.jpg",
  },
  {
    id: "soaring",
    title: "Highland Ridge",
    description:
      "Soar above golden sunset horizons, jagged rocky cliffs, and sweeping atmospheric cloudscapes.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
  {
    id: "nature",
    title: "Cascading Waterfalls",
    description:
      "Listen to the peaceful roar of crystal streams flowing through mossy granite boulders in deep wilderness.",
    videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1432405972618-c60b0225b8f9-1790159970121.jpg",
  },
];

export default function OpenedOnLoad() {
  // Land with one panel already open, so the first frame is not inert.
  return (
    <VideoAccordion panels={panels} defaultActiveId="wildlife" />
  );
}
```

## Tray

- `variant` set to tray puts the rail in a soft white shell and lifts the caption onto a frosted card.

```tsx
import { VideoAccordion, type AccordionPanel } from "@/components/custom/blocks/VideoAccordionBlock";

const panels: AccordionPanel[] = [
  {
    id: "ocean",
    title: "Alpine Sanctuary",
    description:
      "Explore the tranquil turquoise waters of pristine high-altitude mountain lakes surrounded by majestic peaks.",
    videoSrc: "https://vjs.zencdn.net/v/oceans.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "wildlife",
    title: "Emerald Rainforest",
    description:
      "Venture deep into lush, ancient pine groves and mist-shrouded woodland valleys untouched by time.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1470058869958-2a77ade41c02-1790159970122.jpg",
  },
  {
    id: "soaring",
    title: "Highland Ridge",
    description:
      "Soar above golden sunset horizons, jagged rocky cliffs, and sweeping atmospheric cloudscapes.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
  {
    id: "nature",
    title: "Cascading Waterfalls",
    description:
      "Listen to the peaceful roar of crystal streams flowing through mossy granite boulders in deep wilderness.",
    videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1432405972618-c60b0225b8f9-1790159970121.jpg",
  },
];

export default function TrayReel() {
  // A soft white tray with a frosted caption card, lit by shadow instead of an outline.
  return (
    <VideoAccordion panels={panels} variant="tray" defaultActiveId="ocean" />
  );
}
```

## Autoplay reel

- `autoPlay` cycles the panels with a progress bar. Hover pauses it, and the open panel's pause button stops it.

```tsx
import { VideoAccordion, type AccordionPanel } from "@/components/custom/blocks/VideoAccordionBlock";

const panels: AccordionPanel[] = [
  {
    id: "ocean",
    title: "Alpine Sanctuary",
    description:
      "Explore the tranquil turquoise waters of pristine high-altitude mountain lakes surrounded by majestic peaks.",
    videoSrc: "https://vjs.zencdn.net/v/oceans.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "wildlife",
    title: "Emerald Rainforest",
    description:
      "Venture deep into lush, ancient pine groves and mist-shrouded woodland valleys untouched by time.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1470058869958-2a77ade41c02-1790159970122.jpg",
  },
  {
    id: "soaring",
    title: "Highland Ridge",
    description:
      "Soar above golden sunset horizons, jagged rocky cliffs, and sweeping atmospheric cloudscapes.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
  {
    id: "nature",
    title: "Cascading Waterfalls",
    description:
      "Listen to the peaceful roar of crystal streams flowing through mossy granite boulders in deep wilderness.",
    videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1432405972618-c60b0225b8f9-1790159970121.jpg",
  },
];

export default function AutoPlayReel() {
  // Cycles every 6 s with a progress bar. Hover pauses it; the pause button stops it.
  return (
    <VideoAccordion panels={panels} variant="tray" autoPlay />
  );
}
```

## Fewer panels

- `panels` sets the rail's divisions. Space redistributes automatically, so a two-panel reel works as well as a five-panel one.

```tsx
import { VideoAccordion, type AccordionPanel } from "@/components/custom/blocks/VideoAccordionBlock";

const panels: AccordionPanel[] = [
  {
    id: "ocean",
    title: "Alpine Sanctuary",
    description:
      "Explore the tranquil turquoise waters of pristine high-altitude mountain lakes surrounded by majestic peaks.",
    videoSrc: "https://vjs.zencdn.net/v/oceans.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "wildlife",
    title: "Emerald Rainforest",
    description:
      "Venture deep into lush, ancient pine groves and mist-shrouded woodland valleys untouched by time.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1470058869958-2a77ade41c02-1790159970122.jpg",
  },
  {
    id: "soaring",
    title: "Highland Ridge",
    description:
      "Soar above golden sunset horizons, jagged rocky cliffs, and sweeping atmospheric cloudscapes.",
    videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
  {
    id: "nature",
    title: "Cascading Waterfalls",
    description:
      "Listen to the peaceful roar of crystal streams flowing through mossy granite boulders in deep wilderness.",
    videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1432405972618-c60b0225b8f9-1790159970121.jpg",
  },
];

export default function ShortReel() {
  // Fewer, wider panels. Each keeps a labelled rail, so two or three read as well as five.
  return (
    <VideoAccordion panels={panels.slice(0, 2)} />
  );
}
```

## About Shadcn Video Accordion

**What it is.** **Shadcn Video Accordion** (`VideoAccordion`) is a multi-panel expanding video gallery. The hovered, tapped or focused panel widens and plays while its siblings compress into labelled rails and pause.

**How it is built.** Panel growth is a CSS `flex-grow` transition on the Soft settle curve, and captions enter with a staggered blur reveal. Autoplay is one Web Animations API animation that is both the progress bar and the timer. The only dependency is the animated icon set, so no GSAP or Motion is added. `prefers-reduced-motion` turns off transitions, the autoplay cycle and video playback until the user presses play. Playback also pauses while the rail is scrolled out of view.

**When to use it.** Use it for portfolio reels, feature storytelling strips, editorial landing heroes and media showcases. Give it a height (the default is 500 px, 600 px stacked on mobile) and 2 to 5 panels.

## For AI agents

**When to use**

- Portfolio reels, feature storytelling strips
- Editorial landing heroes, interactive media showcases

**When not to use**

- A single video with playback controls: use [Video Player](https://avaraui.com/docs/reactjs/video-player)
- Text-only expandable sections: use [Accordion](https://avaraui.com/docs/reactjs/accordion)

**Agent notes**

- `VideoAccordion` accepts `panels` (`AccordionPanel[]`), optional `defaultActiveId`, `variant` (`default | tray`), `autoPlay` and `autoPlayInterval` (ms, default 6000).
- Ask the user which look they want: `default` is full-bleed video, `tray` is a white shell with a frosted caption card, built for a light page.
- Omit `defaultActiveId` for a resting rail with every panel labelled; with `autoPlay` the first panel opens automatically.
- Videos are muted and start on interaction or autoplay; sound only after the user presses the mute toggle.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/video-accordion

**When to use it.** A row of video rails where the hovered or focused one opens with its caption: bare on the page, or in a soft white tray with a frosted caption card.

**Gotchas:**

- Both are looks of the one `video-accordion` item: install it once and set `variant` (`default` or `tray`).
- `autoPlay` (a stories-style reel with a progress bar) is a prop, not a separate look.
- Every panel needs a `posterUrl`.

### The 2 variants

1. **Rails** (`default`): Bare video rails on the page: the active one expands with its caption over the footage.
   - Live: https://avaraui.com/view/video-accordion/default
   - Best for: a full-bleed gallery or hero strip over a dark or photographic section
   - Avoid if: you want the reel framed in a card-like shell
   - Traits: bare rails, default look
   - Install: `npx shadcn@latest add @avara-ui/video-accordion`
   - Docs: https://avaraui.com/docs/nextjs/video-accordion#opened-on-load
2. **Tray** (`tray`): The rails sit in a soft white shell, and the caption lifts onto a frosted card.
   - Live: https://avaraui.com/view/video-accordion/tray
   - Best for: light pages and product tours that want a contained, polished reel
   - Avoid if: the page is dark and the white shell would clash
   - Traits: white shell, frosted caption card
   - Install: `npx shadcn@latest add @avara-ui/video-accordion`
   - Set these props: `{"variant":"tray"}`
   - Docs: https://avaraui.com/docs/nextjs/video-accordion#tray

## Props Reference

| Component / Interface | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `VideoAccordion` | `panels` | `AccordionPanel[]` | Required | An array of configuration objects defining the videos, text, and IDs for the gallery. |
| `VideoAccordion` | `defaultActiveId` | `string` | `undefined` | The unique `id` of the panel that should be expanded by default. If omitted, every panel starts as a labelled rail. |
| `VideoAccordion` | `variant` | `"default" \| "tray"` | `"default"` | Skin of the same rail. `tray` adds a soft white shell and a frosted caption card. |
| `VideoAccordion` | `autoPlay` | `boolean` | `false` | Cycles through the panels with a progress bar. Hover and the pause button stop it. |
| `VideoAccordion` | `autoPlayInterval` | `number` | `6000` | Milliseconds each panel stays open while `autoPlay` is on. |
| `VideoAccordion` | `className` | `string` | `undefined` | Custom Tailwind CSS classes to apply to the outermost responsive flex container wrapper. |
| `AccordionPanel` | `id` | `string` | Required | A unique identifier string required for safe React list rendering and active-panel tracking. |
| `AccordionPanel` | `title` | `string` | Required | Primary headline text displayed at the bottom of the panel. |
| `AccordionPanel` | `description` | `string` | Required | Paragraph shown in the caption of the open panel. It is hidden while the panel is a rail. |
| `AccordionPanel` | `videoSrc` | `string` | Required | The URL to the background `.mp4` or `.webm` file. |
| `AccordionPanel` | `posterUrl` | `string` | `undefined` | Optional (but highly recommended) URL to a fallback image. This displays immediately while the video is buffering to prevent black flashes. |

## Works with other components

Combine `VideoAccordion` with [Video Player](https://avaraui.com/docs/reactjs/video-player) for modal video heroes, [Accordion](https://avaraui.com/docs/reactjs/accordion) for text-based FAQs, and [Gallery](https://avaraui.com/docs/reactjs/gallery) for 3D media showcases.

## How do I build an expanding video gallery in React?

Pass a `panels` array to `VideoAccordion`. Each panel needs an `id`, `title`, `description` and `videoSrc`, which is an `.mp4` or `.webm` URL. Hovering or selecting a panel expands it and plays its video while the other panels compress and pause.

## Does VideoAccordion require Motion or GSAP?

No. Panel growth is a CSS `flex-grow` transition and the autoplay progress bar is a Web Animations API animation. The only extra file is the animated icon set that draws the play, pause and mute buttons.

## How does VideoAccordion handle mobile viewports?

Below the `md` breakpoint the rail stacks vertically. Touch has no hover, so a tap opens a panel, and a collapsed panel shows its index and title in a row. The same `panels` array drives both layouts.

## How do I make it cycle on its own?

Set `autoPlay`, optionally with `autoPlayInterval` in milliseconds. A progress bar fills across the top of the open panel and the next one opens when it ends. Hovering a panel pauses the cycle, the pause button stops it, and it also stops while the rail is off screen or when the user prefers reduced motion.

## Can I use it with the keyboard?

Each panel is a real button with `aria-expanded`. ArrowLeft and ArrowRight (or Up and Down) move focus and open the neighbouring panel, and Home and End jump to the first and last. The mute and pause buttons in the open panel are reachable with Tab.

## How do I choose which panel is open on load?

Set `defaultActiveId` to the `id` of a panel. If you leave it out, every panel starts as a labelled rail, unless `autoPlay` is on, which opens the first panel.

## Why do I need a posterUrl on each panel?

`posterUrl` is an optional fallback image that shows immediately while the video buffers, so the panel is never blank. It is optional but highly recommended, especially for large video files on slower connections.

---

Live previews and every example: https://avaraui.com/docs/nextjs/video-accordion
