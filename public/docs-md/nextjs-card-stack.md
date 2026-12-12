---
title: "Shadcn Card Stack"
description: "Shadcn Card Stack. A layered card deck (`CardStack`) with drag-to-discard swipes, previous and next buttons, optional looping, a three-card looping fan."
url: https://avaraui.com/docs/nextjs/card-stack
---

# Shadcn Card Stack

A layered card deck (`CardStack`) with drag-to-discard swipes, previous and next buttons, optional looping, a three-card looping fan, and a choice of GSAP or Motion builds.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/card-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/card-stack
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/card-stack-motion.json
```

## Swipe to Discard

Swipe or drag cards left or right to discard them. Cards behind smoothly step forward without back navigation, and the last card remains pinned in place.

- `swipeToDismiss=true` enables drag and swipe gestures on the top card to discard it to the left or right.
- `showHeader=false` hides the header bar for a clean, pure swipe card deck experience.
- `visibleCards=3` keeps at most 3 cards visible in the stack at all times (front card + 2 cards behind).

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
import { CardStack, type CardStackItem } from "@/components/custom/blocks/CardStackBlock";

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
    <div className="mx-auto flex w-full max-w-xl justify-center">
      <CardStack
        items={ARRIVALS}
        defaultIndex={0}
        swipeToDismiss={true}
        showHeader={false}
        loop={false}
      />
    </div>
  );
}
```

## Infinite Loop

Continuous cyclical navigation where swiping cards seamlessly wraps around to the beginning with no header.

- `loop=true` keeps the stack cycling forever, repeating the cards cyclically.
- `showHeader=false` hides the header bar for a clean, uninterrupted swipe deck loop.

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
import { CardStack, type CardStackItem } from "@/components/custom/blocks/CardStackBlock";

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
    <div className="mx-auto flex w-full max-w-xl justify-center">
      <CardStack
        items={ARRIVALS.slice(0, 5)}
        slideDirection="right"
        loop={true}
        swipeToDismiss={true}
        showNavigation={false}
        showHeader={false}
      />
    </div>
  );
}
```

## With navigation buttons

Arrow button controls to slide cards forwards and backwards with disabled bounds at the ends.

- `showNavigation=true` displays previous and next arrow buttons in the header.
- `slideDirection=right` controls which direction the top card slides away when clicking next.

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
import { CardStack, type CardStackItem } from "@/components/custom/blocks/CardStackBlock";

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
    <div className="mx-auto flex w-full max-w-xl justify-center">
      <CardStack
        items={ARRIVALS}
        swipeToDismiss={false}
        showNavigation={true}
        showHeader={true}
        defaultIndex={0}
        slideDirection="right"
        loop={false}
      />
    </div>
  );
}
```

## Left Slide Direction

Slide the top card out toward the left when progressing forward with button controls.

- `slideDirection=left` animates the card exit towards the left side.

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
import { CardStack, type CardStackItem } from "@/components/custom/blocks/CardStackBlock";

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
    <div className="mx-auto flex w-full max-w-xl justify-center">
      <CardStack
        items={ARRIVALS}
        slideDirection="left"
        swipeToDismiss={false}
        showNavigation={true}
        showHeader={true}
        loop={false}
      />
    </div>
  );
}
```

## Fan Loop

Three cards at once, the front one large between two tilted ones. It loops forever and moves on by itself.

- `layout="fan"` shows the front card between two smaller tilted cards and loops without end.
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
import { CardStack, type CardStackItem } from "@/components/custom/blocks/CardStackBlock";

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
      <CardStack
        items={ARRIVALS}
        layout="fan"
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

**When to use it.** Use `CardStack` for swipeable onboarding decks, notification stacks, and card reviews. For a photo deck with 3D pointer tilt, use [Memories Card](https://avaraui.com/docs/nextjs/memories-card); for scroll-driven card stacks, use [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack).

## For AI agents

**When to use**

- Swipe-to-discard or button-driven layered card decks (`swipeToDismiss`, `loop`, `showNavigation`)

**When not to use**

- Scroll-driven sticky card stacks — use [Scroll Stack](https://avaraui.com/docs/nextjs/scroll-stack)
- Reorderable drag-and-drop lists — use [Draggable Card List](https://avaraui.com/docs/nextjs/draggable-card-list)

**Agent notes**

- Named exports: `CardStack`, `type CardStackItem` from `@/components/custom/blocks/CardStackBlock`; there is also a default export. The GSAP build (`card-stack`) and the Motion twin (`card-stack-motion`) install to the same path, so add only one
- Every `CardStackItem` needs a unique `id` and a `title`; `description`, `category`, `date`, `meta`, `icon` (a node or an image URL string) and `href` are optional
- Set `loop={true}` for infinite cycling; without `loop`, the final card stays pinned unless `canDismissLastCard` is true
- `layout="fan"` is a looping three-card variant with `autoPlay`; its cards are the same size and carry the same content as stack cards
- `renderCard` receives `(item, offset, isTop)`, where `offset` is 0 for the front card and grows toward the back
- Cards have a fixed height (about 210px) and clip overflow, so keep custom content short
- `swipeToDismiss` is off by default, so the deck only moves from the header buttons until you enable it

## Props Reference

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
| `layout` | `"stack" \| "fan"` | `"stack"` | `"fan"` shows three cards at once, the front one large between two tilted ones, and always loops. `swipeToDismiss` is ignored. Cards are the same size as in the stack; clicking a side card brings it forward. |
| `autoPlay` | `boolean` | `true` | Fan layout only. Advances to the next card on a timer. It pauses while the pointer or focus is on the stack, while it is off screen, and under `prefers-reduced-motion`. |
| `autoPlayInterval` | `number` | `3200` | Fan layout only. Milliseconds between automatic advances. |
| `defaultIndex` | `number` | `0` | Initial active index of the stack on mount. |
| `onCardChange` | `(index: number) => void` | — | Callback fired whenever the active card changes. |
| `onDismiss` | `(item, direction) => void` | — | Callback fired when a card is swiped/dismissed with the item and direction (`"left" \| "right"`). |
| `renderCard` | `(item, offset, isTop) => ReactNode` | — | Custom render function to replace the default card body. The second argument is the card's depth, 0 for the front card. |
| `cardClassName` | `string` | — | Optional custom className applied to each individual card container. |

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

## Should I use the GSAP or the Motion build of CardStack?

Pick the library your project already ships. `card-stack` uses `gsap` and `card-stack-motion` uses `motion`; both place cards without animating when `prefers-reduced-motion` is set. Both take the same props and install to the same path, so add only one.

---

Live previews and every example: https://avaraui.com/docs/nextjs/card-stack
