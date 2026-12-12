---
title: "Shadcn Designs Toolkit"
description: "A pinned toolkit board with 3D pushpins, in a corkboard grid or a winding roadmap. Free shadcn/ui Designs Toolkit component for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/designs-toolkit
---

# Shadcn Designs Toolkit

A pinned toolkit board with 3D pushpins, in a corkboard grid or a winding roadmap.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/designs-toolkit.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/designs-toolkit
```

## Winding Roadmap Pathway

Tilted pastel cards pinned along an alternating zigzag timeline with notebook ruled lines and a design partner note.

- Set `variant="roadmap"` switches to the alternating winding S-curve pathway layout.
- `showLines=true` overlays subtle notebook ruled lines across the board background.
- `showDashedLine=true` draws a continuous curved S-path connecting the pushpins to the footer partner note.

```tsx
"use client";

import DesignsToolkit, { type ToolkitItem } from "@/components/custom/blocks/DesignsToolkitBlock";
import {
  BookOpenIcon,
  MailIcon,
  MessageSquareQuoteIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
} from "@/components/custom/ui/animated-icons";

const roadmapSteps: ToolkitItem[] = [
  {
    id: "testimonials",
    number: "01",
    title: "Testimonials",
    description:
      "The only way to attract new clients, is to show your experience with the previous ones. Include: real photo, position at company, links their profiles",
    icon: <MessageSquareQuoteIcon className="size-5" />,
    accentColor: "orange",
    pinColor: "#ea580c",
    onClick: () => {},
  },
  {
    id: "trust-badges",
    number: "02",
    title: "Trust Badges",
    description:
      "Show all the achievements you have. Awards, certificates, payment protections, etc.",
    icon: <ShieldCheckIcon className="size-5" />,
    accentColor: "blue",
    pinColor: "#3b82f6",
    onClick: () => {},
  },
  {
    id: "add-contacts",
    number: "03",
    title: "Add Contacts",
    description:
      "People need to understand that if something will happen, they can always reach out to you. Leave links to your social media, your email and the phone",
    icon: <MailIcon className="size-5" />,
    accentColor: "purple",
    pinColor: "#8b5cf6",
    onClick: () => {},
  },
  {
    id: "case-studies",
    number: "04",
    title: "Case Studies",
    description:
      "Share detailed examples of how your product or service solved real problems. This helps visitors imagine their own success.",
    icon: <BookOpenIcon className="size-5" />,
    accentColor: "orange",
    pinColor: "#ea580c",
    onClick: () => {},
  },
  {
    id: "refund-policy",
    number: "05",
    title: "Clear Refund Policy",
    description:
      "Offer a transparent money-back guarantee or easy return process",
    icon: <RotateCcwIcon className="size-5" />,
    accentColor: "blue",
    pinColor: "#3b82f6",
    onClick: () => {},
  },
];

export default function RoadmapPathwaySection() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8 max-w-5xl">
        <DesignsToolkit
          variant="roadmap"
          items={roadmapSteps}
          showDashedLine={true}
          showGrid={true}
          showLines={true}
          interactive={true}
          animated={true}
        />
      </div>
    </div>
  );
}
```

## Pinned toolkit corkboard

Staggered 3-column pinned resource cards with 3D pushpins, custom icons, and connected dashed paths.

- `items=creativeTools` passes custom toolkit items with titles, descriptions, icons, and empty onClick handlers.
- `showDashedLine=true` renders decorative dashed path lines connecting the cards across columns.
- `showGrid=true` overlays a subtle blueprint grid texture with soft radial fade mask.
- `interactive=true` enables hover lift, a raised shadow, and pushpin bounce micro-interactions.

```tsx
"use client";

import DesignsToolkit, { DribbbleLogo, type ToolkitItem } from "@/components/custom/blocks/DesignsToolkitBlock";
import {
  ImageIcon,
  LayersIcon,
  PaletteIcon,
  ShapesIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";

const creativeTools: ToolkitItem[] = [
  {
    id: "freepik",
    number: "01",
    title: "Freepik",
    description:
      "Freepik offers free and premium vectors, photos, PSDs, and mockups for graphic designers.",
    icon: <PaletteIcon className="size-5" />,
    logoBg: "bg-blue-600 text-white",
    accentColor: "blue",
    pinColor: "#2563eb",
    onClick: () => {},
  },
  {
    id: "pinterest",
    number: "02",
    title: "Pinterest",
    description:
      "Pinterest is a visual platform for discovering, saving, and sharing creative ideas.",
    icon: <SparklesIcon className="size-5" />,
    logoBg: "bg-red-600 text-white",
    accentColor: "red",
    pinColor: "#dc2626",
    onClick: () => {},
  },
  {
    id: "envato",
    number: "03",
    title: "Envato",
    description:
      "Envato is a marketplace for premium design assets like templates, graphics, videos, and more.",
    icon: <LayersIcon className="size-5" />,
    logoBg: "bg-[#7cb342] text-zinc-950",
    accentColor: "green",
    pinColor: "#65a30d",
    onClick: () => {},
  },
  {
    id: "dribbble",
    number: "04",
    title: "Dribbble",
    description:
      "Dribbble is a platform for showcasing, discovering, and connecting with creative design work.",
    icon: <DribbbleLogo />,
    logoBg: "bg-pink-500 text-white",
    accentColor: "pink",
    pinColor: "#db2777",
    onClick: () => {},
  },
  {
    id: "flaticon",
    number: "05",
    title: "Flaticon",
    description:
      "Flaticon offers millions of free and premium vector icons, stickers, and UI interface graphics.",
    icon: <ShapesIcon className="size-5" />,
    logoBg: "bg-emerald-500 text-white",
    accentColor: "mint",
    pinColor: "#059669",
    onClick: () => {},
  },
  {
    id: "mockup-world",
    number: "06",
    title: "Mockup World",
    description:
      "Mockup World offers free, high-quality PSD mockups for showcasing designs in realistic settings.",
    icon: <ImageIcon className="size-5" />,
    logoBg: "bg-gradient-to-tr from-cyan-500 to-sky-400 text-white",
    accentColor: "cyan",
    pinColor: "#0891b2",
    onClick: () => {},
  },
];

export default function CreativeResourcesSection() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8 max-w-6xl">
        <DesignsToolkit
          variant="grid"
          items={creativeTools}
          showDashedLine={true}
          showGrid={true}
          showLines={false}
          interactive={true}
          animated={true}
        />
      </div>
    </div>
  );
}
```

## Clean Grid (Without Dashed Lines)

Minimal pinned card layout configured with custom developer stack tools and icons.

- `items=developerTools` passes developer stack items with custom icons, text, and empty onClick handlers.
- Set `showDashedLine=false` to hide the decorative connecting dashed lines.

```tsx
"use client";

import DesignsToolkit, { type ToolkitItem } from "@/components/custom/blocks/DesignsToolkitBlock";
import {
  CodeIcon,
  DatabaseIcon,
  GitBranchIcon,
  GlobeIcon,
  WindIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const developerTools: ToolkitItem[] = [
  {
    id: "nextjs",
    number: "01",
    title: "Next.js",
    description:
      "The React framework for high-performance production web applications.",
    icon: <GlobeIcon className="size-5" />,
    logoBg: "bg-zinc-900 text-white dark:bg-zinc-800",
    accentColor: "blue",
    pinColor: "#2563eb",
    onClick: () => {},
  },
  {
    id: "typescript",
    number: "02",
    title: "TypeScript",
    description:
      "Strongly typed programming language that builds on JavaScript syntax.",
    icon: <CodeIcon className="size-5" />,
    logoBg: "bg-blue-600 text-white",
    accentColor: "red",
    pinColor: "#dc2626",
    onClick: () => {},
  },
  {
    id: "tailwind",
    number: "03",
    title: "Tailwind CSS",
    description:
      "Utility-first CSS framework for rapid and maintainable UI design.",
    icon: <WindIcon className="size-5" />,
    logoBg: "bg-sky-500 text-white",
    accentColor: "green",
    pinColor: "#65a30d",
    onClick: () => {},
  },
  {
    id: "supabase",
    number: "04",
    title: "Supabase",
    description:
      "Open source Firebase alternative with PostgreSQL database and realtime sync.",
    icon: <DatabaseIcon className="size-5" />,
    logoBg: "bg-emerald-600 text-white",
    accentColor: "pink",
    pinColor: "#db2777",
    onClick: () => {},
  },
  {
    id: "github",
    number: "05",
    title: "GitHub",
    description:
      "Cloud-based hosting service for version control, CI/CD, and collaboration.",
    icon: <GitBranchIcon className="size-5" />,
    logoBg: "bg-zinc-950 text-white",
    accentColor: "mint",
    pinColor: "#059669",
    onClick: () => {},
  },
  {
    id: "vercel",
    number: "06",
    title: "Vercel",
    description:
      "Frontend cloud platform for seamless continuous deployment and serverless.",
    icon: <ZapIcon className="size-5" />,
    logoBg: "bg-zinc-900 text-white",
    accentColor: "cyan",
    pinColor: "#0891b2",
    onClick: () => {},
  },
];

export default function DeveloperStackSection() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8 max-w-6xl">
        <DesignsToolkit
          variant="grid"
          items={developerTools}
          showDashedLine={false}
          showGrid={true}
          showLines={false}
          interactive={true}
          animated={true}
        />
      </div>
    </div>
  );
}
```

## About Shadcn Designs Toolkit

**What it is.** A pinned resource board for React: numbered cards with glossy 3D pushpins, brand icon badges and accent-tinted frames, in two layouts. `variant="grid"` is a staggered three-column corkboard, and `variant="roadmap"` is a winding S-curve pathway with an optional footer note. Pass your own `items`, and each card calls its own `onClick` instead of navigating.

**How it is built.** Pure React and Tailwind with no GSAP or Motion dependency. The pushpins, dashed paths and grid are inline SVG and CSS, the card emergence is a timed sequence that starts when the board scrolls into view, and the icons come from the `ui-animated-icons` item. Colours read your shadcn theme tokens, and `prefers-reduced-motion` shows the finished board at once.

**When to use it.** Reach for it for curated tool lists, resource directories, feature highlights and moodboard-style sections, or use `roadmap` for steps and milestones that should read as a journey. Give the grid six cards to fill its three staggered columns, and let the board take a full-width container (`max-w-6xl` for the grid, `max-w-4xl` for the roadmap).

## For AI agents

**When to use**

- Curated tool, resource or feature lists presented like a moodboard (`variant="grid"`)
- Steps, milestones or a process that should read as a path (`variant="roadmap"`)
- Cards that trigger an action through `onClick` rather than navigate

**When not to**

- A plain list of feature cards with no pinboard look: use [Card](https://avaraui.com/docs/nextjs/card)
- A dated sequence of events: use [Timeline](https://avaraui.com/docs/nextjs/timeline)

**Agent notes**

- Import the default export `DesignsToolkit` from `@/components/custom/blocks/DesignsToolkitBlock`. Logos such as `DribbbleLogo` are named exports of the same file.
- `items` expects `ToolkitItem[]` with `number`, `title`, `description`, `icon`, `accentColor`, `pinColor` and `onClick`. Omit `items` to render the built-in set for the chosen variant.
- Ask the user which layout they want: the grid corkboard or the roadmap pathway.
- Icons come from `@/components/custom/ui/animated-icons`, never from `lucide-react`.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/designs-toolkit

**When to use it.** A pinned resource toolkit in the style of a studio moodboard: cards with glossy 3D pushpins, brand badges and bold numbering, in two layouts: a pinned corkboard grid or a winding roadmap.

**Gotchas:**

- Both are looks of the one `designs-toolkit` item: install it once and set `variant` from the index.
- The grid look takes a `preset` (such as `creative` or `developer`) and `showDashedLine`; the dashed connecting lines can be turned off without choosing another design.

### The 2 variants

1. **Pinned corkboard grid** (`corkboard`): A staggered grid of pinned cards, with dashed paths joining them and an optional ruled grid behind.
   - Live: https://avaraui.com/view/designs-toolkit/corkboard
   - Best for: a curated list of tools, resources or features presented like a moodboard
   - Avoid if: the items form a sequence that should read as a journey
   - Traits: staggered columns, 3D pushpins, optional dashed connecting lines, default look
   - Install: `npx shadcn@latest add @avara-ui/designs-toolkit`
   - Docs: https://avaraui.com/docs/nextjs/designs-toolkit#pinned-toolkit-corkboard
2. **Winding roadmap pathway** (`roadmap`): The cards follow an alternating winding S-curve path, with optional ruled lines across the board.
   - Live: https://avaraui.com/view/designs-toolkit/roadmap
   - Best for: steps, milestones or a process that should read as a path
   - Avoid if: the items are an unordered collection
   - Traits: alternating S-curve path, optional ruled lines
   - Install: `npx shadcn@latest add @avara-ui/designs-toolkit`
   - Set these props: `{"variant":"roadmap"}`
   - Docs: https://avaraui.com/docs/nextjs/designs-toolkit#winding-roadmap-pathway

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"grid" \| "roadmap"` | `"grid"` | Layout variant: `"grid"` for the staggered 3-column corkboard, or `"roadmap"` for the winding S-curve pathway. |
| `items` | `ToolkitItem[]` | `DEFAULT_TOOLKIT_ITEMS` | Array of pinned toolkit cards with number, title, description, icon, colors, and onClick handler. |
| `title` | `string` | `undefined` | Optional title shown above the pinned toolkit board. |
| `description` | `string` | `undefined` | Optional subtitle description below the title. |
| `showDashedLine` | `boolean` | `true` | Whether to render the dashed corkboard or roadmap connecting path lines. |
| `showGrid` | `boolean` | `true` | Renders subtle blueprint grid pattern across the board background (for grid variant). |
| `showLines` | `boolean` | `false` | Renders subtle horizontal notebook ruled lines across the background (default true in roadmap). |
| `footerNote` | `FooterNote` | `undefined` | Custom avatar, text, and highlightText for the roadmap pathway end badge. |
| `interactive` | `boolean` | `true` | Enables card lift, pin zoom, and accent glow hover micro-interactions. |
| `animated` | `boolean` | `true` | Enables the graceful sequential card emergence choreography. |
| `autoStartOnView` | `boolean` | `true` | Triggers the animation when the component scrolls into viewport. |
| `animationDuration` | `number` | `1150` | Duration in milliseconds for each card's emergence transition and proportional step timing. |

## Works with other components

- Use [Card](https://avaraui.com/docs/nextjs/card) when you need plain content cards without pushpins, paths or a board background.
- Choose [Timeline](https://avaraui.com/docs/nextjs/timeline) for dated events, and `variant="roadmap"` here for undated steps.
- Pair with [Animated Timeline](https://avaraui.com/docs/nextjs/animated-timeline) when a page needs both a milestone history and a resource board.

## How do I switch between the corkboard and the roadmap?

Set `variant` to `"grid"` (the default) or `"roadmap"`. Both are one install, so you do not add another component. `roadmap` also turns on `showLines` by default and accepts a `footerNote` for the closing badge.

## Can I remove the dashed connecting lines?

Yes. Pass `showDashedLine={false}`. The pushpins, cards and grid stay, and only the decorative paths between the cards are hidden.

## What does a card do when it is clicked?

It calls the `onClick` on that item and nothing else, so the component never navigates. Wire it to your router, a modal or an external link yourself.

## Does it respect reduced motion?

Yes. When `prefers-reduced-motion` is set, the board skips the card emergence and renders every card at rest. `animated={false}` does the same on demand, and `autoStartOnView` controls whether the sequence waits for the board to scroll into view.

## Can I use it without Next.js?

Yes. `DesignsToolkit` imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/designs-toolkit
