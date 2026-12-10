---
title: "Split-Stack Stepper"
description: "Shadcn Split-Stack Stepper. A split-screen narrative stepper (`SplitStepper`) pairing clickable step cards on one side with a sticky 3D-stacked card deck on…"
url: https://avaraui.com/docs/nextjs/split-stepper
---

# Split-Stack Stepper

A split-screen narrative stepper (`SplitStepper`) pairing clickable step cards on one side with a sticky 3D-stacked card deck on the other.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/split-stepper.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/split-stepper
```

## Split stepper

Scroll the steps or click one; its `cardContent` comes forward on the deck.

- Pass `steps` as `{ id, stepNumber, title, description, cardContent }[]`, plus optional `tags` and `meta` (a short note like a duration). `cardContent` is arbitrary JSX for the sticky card.
- `onStepChange` fires with the index whenever the active step changes, by scrolling or by clicking.

```tsx
import { SplitStepper, type SplitStep } from "@/components/custom/blocks/SplitStepperBlock";
import { BarChart3, Cpu, LayoutTemplate, Smartphone } from "lucide-react";

// Mini interface mockups for the deck cards. Wells are a lighter tone of the
// card, never outlined.
const MockLandingView = () => (
  <div className="flex h-full w-full flex-col justify-center gap-4">
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-amber-400/15">
        <LayoutTemplate className="size-4 text-amber-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        High-converting layouts
      </span>
    </div>
    <div className="flex flex-col gap-3 rounded-2xl bg-white/[0.06] p-4">
      <div className="h-3 w-2/3 rounded-full bg-white/25" />
      <div className="h-2 w-1/2 rounded-full bg-white/10" />
      <div className="mt-2 flex items-center gap-2">
        <span className="rounded-full bg-amber-400 px-3.5 py-1.5 text-[11px] font-semibold text-black">
          Start free
        </span>
        <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white/70">
          See demo
        </span>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-2">
      {[
        ["4.8%", "Conversion"],
        ["0.9s", "Load time"],
        ["98", "Lighthouse"],
      ].map(([value, label]) => (
        <div key={label} className="rounded-xl bg-white/[0.06] px-3 py-2.5">
          <div className="text-base font-semibold text-white">{value}</div>
          <div className="text-[10px] text-white/50">{label}</div>
        </div>
      ))}
    </div>
  </div>
);

const MockSaaSView = () => (
  <div className="flex h-full w-full flex-col justify-center gap-4">
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-indigo-400/15">
        <BarChart3 className="size-4 text-indigo-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        Dashboard architecture
      </span>
    </div>
    <div className="grid grid-cols-2 gap-2.5">
      <div className="flex flex-col gap-1 rounded-2xl bg-indigo-400/15 p-3.5">
        <span className="font-mono text-[10px] uppercase text-indigo-200/80">
          MRR growth
        </span>
        <span className="text-2xl font-semibold text-white">+148%</span>
      </div>
      <div className="flex flex-col gap-1 rounded-2xl bg-white/[0.06] p-3.5">
        <span className="font-mono text-[10px] uppercase text-white/50">
          Active users
        </span>
        <span className="text-2xl font-semibold text-white">24.9k</span>
      </div>
    </div>
    <div className="flex h-16 items-end gap-1.5 rounded-2xl bg-white/[0.06] px-3.5 pb-3 pt-4">
      {[28, 44, 36, 58, 50, 72, 64, 88, 80, 100].map((h, i) => (
        <span
          key={i}
          style={{ height: `${h}%` }}
          className={`flex-1 rounded-full ${i > 6 ? "bg-indigo-300" : "bg-white/20"}`}
        />
      ))}
    </div>
  </div>
);

const MockAIView = () => (
  <div className="flex h-full w-full flex-col justify-center gap-4">
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-emerald-400/15">
        <Cpu className="size-4 text-emerald-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        LLM and RAG pipelines
      </span>
    </div>
    <div className="flex flex-col gap-2 rounded-2xl bg-black/40 p-4 font-mono text-[11px] text-emerald-300/90">
      <div className="flex items-center justify-between text-[10px] text-emerald-300/50">
        <span>ai_engine</span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          live
        </span>
      </div>
      <p>&gt; Indexing 12,480 documents</p>
      <p>&gt; Embeddings synced in 1.2 ms</p>
      <p className="font-semibold text-white">&gt; Streaming tokens_</p>
    </div>
    <div className="flex flex-wrap gap-2">
      {["gpt-4o", "pgvector", "streaming"].map((chip) => (
        <span
          key={chip}
          className="rounded-full bg-white/[0.08] px-3 py-1 font-mono text-[10px] text-white/70"
        >
          {chip}
        </span>
      ))}
    </div>
  </div>
);

const MockMobileView = () => (
  <div className="flex h-full w-full items-center justify-between gap-4">
    <div className="flex flex-col gap-3">
      <span className="flex size-9 items-center justify-center rounded-full bg-rose-400/15">
        <Smartphone className="size-4 text-rose-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        One codebase, two stores
      </span>
      <p className="max-w-[190px] text-xs leading-relaxed text-white/60">
        Native 60fps performance on iOS and Android, shipped from a single
        React Native project.
      </p>
      <div className="flex gap-2">
        {["iOS", "Android"].map((os) => (
          <span
            key={os}
            className="rounded-full bg-white/[0.08] px-3 py-1 text-[10px] font-medium text-white/70"
          >
            {os}
          </span>
        ))}
      </div>
    </div>
    <div className="flex h-44 w-28 shrink-0 flex-col gap-2 rounded-[1.5rem] bg-black/60 p-2.5 shadow-2xl">
      <div className="mx-auto h-1 w-8 rounded-full bg-white/20" />
      <div className="h-14 rounded-xl bg-rose-400/20" />
      <div className="h-2 w-3/4 rounded-full bg-white/20" />
      <div className="h-2 w-1/2 rounded-full bg-white/10" />
      <div className="mt-auto h-7 rounded-full bg-rose-400" />
    </div>
  </div>
);

const steps: SplitStep[] = [
  {
    id: "landing",
    stepNumber: "01",
    title: "Landing Page Design",
    meta: "1 to 2 weeks",
    description:
      "Most landing pages fail quietly. Traffic comes in, nothing happens. We engineer high-converting layouts with strategic hierarchy and motion that guides the eye to one action.",
    tags: ["Conversion Focused", "Figma To Code", "Mobile First"],
    color: "bg-[#0c0c10]",
    cardContent: <MockLandingView />,
  },
  {
    id: "saas",
    stepNumber: "02",
    title: "SaaS Product Development",
    meta: "6 to 10 weeks",
    description:
      "Every successful SaaS product starts with a hard problem. We build modular, multi-tenant web applications that scale from your first thousand users to millions of requests.",
    tags: [
      "Multi-Tenant Architecture",
      "Stripe Integration",
      "Real-Time Sync",
    ],
    color: "bg-[#090a14]",
    cardContent: <MockSaaSView />,
  },
  {
    id: "ai",
    stepNumber: "03",
    title: "AI Product Development",
    meta: "4 to 8 weeks",
    description:
      "Building an AI product is not about plugging in an API. We fine-tune models, engineer retrieval pipelines and build streaming chat interfaces that feel instant.",
    tags: ["LLM API Integration", "Vector RAG Setup", "Custom Model Training"],
    color: "bg-[#06100c]",
    cardContent: <MockAIView />,
  },
  {
    id: "mobile",
    stepNumber: "04",
    title: "Mobile App Development",
    meta: "8 to 12 weeks",
    description:
      "A mobile app should not mean two separate codebases. We ship unified React Native apps with native device capabilities and handle store submission end to end.",
    tags: ["iOS & Android", "Single Codebase Build", "App Store Submission"],
    color: "bg-[#12080a]",
    cardContent: <MockMobileView />,
  },
];

export default function ServicesSection() {
  return (
    <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
      {/* Padding leaves room for the card shadows, and the top and bottom fade out instead of cutting off. */}
      <div className="h-[600px] overflow-y-auto px-6 py-12 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_40px,black_calc(100%-40px),transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_40px,black_calc(100%-40px),transparent)]">
        <SplitStepper steps={steps} stickySide="right" cardDepthScale={0.06} cardOffset={20} />
      </div>
    </div>
  );
}
```

## Sticky on the left

- Set `stickySide="left"` to mirror the layout, moving the card deck opposite the narrative. Defaults to `right`.

```tsx
import { SplitStepper, type SplitStep } from "@/components/custom/blocks/SplitStepperBlock";
import { BarChart3, Cpu, LayoutTemplate, Smartphone } from "lucide-react";

// Mini interface mockups for the deck cards. Wells are a lighter tone of the
// card, never outlined.
const MockLandingView = () => (
  <div className="flex h-full w-full flex-col justify-center gap-4">
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-amber-400/15">
        <LayoutTemplate className="size-4 text-amber-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        High-converting layouts
      </span>
    </div>
    <div className="flex flex-col gap-3 rounded-2xl bg-white/[0.06] p-4">
      <div className="h-3 w-2/3 rounded-full bg-white/25" />
      <div className="h-2 w-1/2 rounded-full bg-white/10" />
      <div className="mt-2 flex items-center gap-2">
        <span className="rounded-full bg-amber-400 px-3.5 py-1.5 text-[11px] font-semibold text-black">
          Start free
        </span>
        <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white/70">
          See demo
        </span>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-2">
      {[
        ["4.8%", "Conversion"],
        ["0.9s", "Load time"],
        ["98", "Lighthouse"],
      ].map(([value, label]) => (
        <div key={label} className="rounded-xl bg-white/[0.06] px-3 py-2.5">
          <div className="text-base font-semibold text-white">{value}</div>
          <div className="text-[10px] text-white/50">{label}</div>
        </div>
      ))}
    </div>
  </div>
);

const MockSaaSView = () => (
  <div className="flex h-full w-full flex-col justify-center gap-4">
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-indigo-400/15">
        <BarChart3 className="size-4 text-indigo-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        Dashboard architecture
      </span>
    </div>
    <div className="grid grid-cols-2 gap-2.5">
      <div className="flex flex-col gap-1 rounded-2xl bg-indigo-400/15 p-3.5">
        <span className="font-mono text-[10px] uppercase text-indigo-200/80">
          MRR growth
        </span>
        <span className="text-2xl font-semibold text-white">+148%</span>
      </div>
      <div className="flex flex-col gap-1 rounded-2xl bg-white/[0.06] p-3.5">
        <span className="font-mono text-[10px] uppercase text-white/50">
          Active users
        </span>
        <span className="text-2xl font-semibold text-white">24.9k</span>
      </div>
    </div>
    <div className="flex h-16 items-end gap-1.5 rounded-2xl bg-white/[0.06] px-3.5 pb-3 pt-4">
      {[28, 44, 36, 58, 50, 72, 64, 88, 80, 100].map((h, i) => (
        <span
          key={i}
          style={{ height: `${h}%` }}
          className={`flex-1 rounded-full ${i > 6 ? "bg-indigo-300" : "bg-white/20"}`}
        />
      ))}
    </div>
  </div>
);

const MockAIView = () => (
  <div className="flex h-full w-full flex-col justify-center gap-4">
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-emerald-400/15">
        <Cpu className="size-4 text-emerald-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        LLM and RAG pipelines
      </span>
    </div>
    <div className="flex flex-col gap-2 rounded-2xl bg-black/40 p-4 font-mono text-[11px] text-emerald-300/90">
      <div className="flex items-center justify-between text-[10px] text-emerald-300/50">
        <span>ai_engine</span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          live
        </span>
      </div>
      <p>&gt; Indexing 12,480 documents</p>
      <p>&gt; Embeddings synced in 1.2 ms</p>
      <p className="font-semibold text-white">&gt; Streaming tokens_</p>
    </div>
    <div className="flex flex-wrap gap-2">
      {["gpt-4o", "pgvector", "streaming"].map((chip) => (
        <span
          key={chip}
          className="rounded-full bg-white/[0.08] px-3 py-1 font-mono text-[10px] text-white/70"
        >
          {chip}
        </span>
      ))}
    </div>
  </div>
);

const MockMobileView = () => (
  <div className="flex h-full w-full items-center justify-between gap-4">
    <div className="flex flex-col gap-3">
      <span className="flex size-9 items-center justify-center rounded-full bg-rose-400/15">
        <Smartphone className="size-4 text-rose-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        One codebase, two stores
      </span>
      <p className="max-w-[190px] text-xs leading-relaxed text-white/60">
        Native 60fps performance on iOS and Android, shipped from a single
        React Native project.
      </p>
      <div className="flex gap-2">
        {["iOS", "Android"].map((os) => (
          <span
            key={os}
            className="rounded-full bg-white/[0.08] px-3 py-1 text-[10px] font-medium text-white/70"
          >
            {os}
          </span>
        ))}
      </div>
    </div>
    <div className="flex h-44 w-28 shrink-0 flex-col gap-2 rounded-[1.5rem] bg-black/60 p-2.5 shadow-2xl">
      <div className="mx-auto h-1 w-8 rounded-full bg-white/20" />
      <div className="h-14 rounded-xl bg-rose-400/20" />
      <div className="h-2 w-3/4 rounded-full bg-white/20" />
      <div className="h-2 w-1/2 rounded-full bg-white/10" />
      <div className="mt-auto h-7 rounded-full bg-rose-400" />
    </div>
  </div>
);

const steps: SplitStep[] = [
  {
    id: "landing",
    stepNumber: "01",
    title: "Landing Page Design",
    meta: "1 to 2 weeks",
    description:
      "Most landing pages fail quietly. Traffic comes in, nothing happens. We engineer high-converting layouts with strategic hierarchy and motion that guides the eye to one action.",
    tags: ["Conversion Focused", "Figma To Code", "Mobile First"],
    color: "bg-[#0c0c10]",
    cardContent: <MockLandingView />,
  },
  {
    id: "saas",
    stepNumber: "02",
    title: "SaaS Product Development",
    meta: "6 to 10 weeks",
    description:
      "Every successful SaaS product starts with a hard problem. We build modular, multi-tenant web applications that scale from your first thousand users to millions of requests.",
    tags: [
      "Multi-Tenant Architecture",
      "Stripe Integration",
      "Real-Time Sync",
    ],
    color: "bg-[#090a14]",
    cardContent: <MockSaaSView />,
  },
  {
    id: "ai",
    stepNumber: "03",
    title: "AI Product Development",
    meta: "4 to 8 weeks",
    description:
      "Building an AI product is not about plugging in an API. We fine-tune models, engineer retrieval pipelines and build streaming chat interfaces that feel instant.",
    tags: ["LLM API Integration", "Vector RAG Setup", "Custom Model Training"],
    color: "bg-[#06100c]",
    cardContent: <MockAIView />,
  },
  {
    id: "mobile",
    stepNumber: "04",
    title: "Mobile App Development",
    meta: "8 to 12 weeks",
    description:
      "A mobile app should not mean two separate codebases. We ship unified React Native apps with native device capabilities and handle store submission end to end.",
    tags: ["iOS & Android", "Single Codebase Build", "App Store Submission"],
    color: "bg-[#12080a]",
    cardContent: <MockMobileView />,
  },
];

export default function ServicesSectionMirrored() {
  return (
    <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
      {/* Padding leaves room for the card shadows, and the top and bottom fade out instead of cutting off. */}
      <div className="h-[600px] overflow-y-auto px-6 py-12 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_40px,black_calc(100%-40px),transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_40px,black_calc(100%-40px),transparent)]">
        <SplitStepper steps={steps} stickySide="left" cardDepthScale={0.06} cardOffset={20} />
      </div>
    </div>
  );
}
```

## About Split-Stack Stepper

**What it is.** `SplitStepper` pairs a narrative list of step cards with a sticky 3D-stacked visual deck (`cardContent`), configurable `stickySide` (`"left"` or `"right"`), `cardOffset`, `cardDepthScale`, and theme `color`.

**How it is built.** Animated with plain CSS transitions (no animation-library dependency) so clicking any narrative step restacks the sticky visual deck smoothly.

**When to use it.** Use `SplitStepper` for product walkthroughs, onboarding feature tours, and workflow explainers. For scroll-triggered accordion rows, use [Scroll Accordion Showcase](https://avaraui.com/docs/reactjs/split-scroll-stepper).

## For AI agents

**When to use**

- Split-screen product walkthroughs where clicking narrative steps restacks a sticky 3D card deck (`stickySide="left" | "right"`)

**When not to use**

- Scroll-activated accordion rows — use [Scroll Accordion Showcase](https://avaraui.com/docs/reactjs/split-scroll-stepper)
- Linear form steppers — use [Stepper](https://avaraui.com/docs/reactjs/stepper)

**Agent notes**

- Named export: `import { SplitStepper } from "@/components/custom/blocks/SplitStepperBlock"`
- Tune `cardOffset` (px Y-shift) and `cardDepthScale` (scale step) to control how stacked cards peek behind the active card

## Props Reference

| Component / Interface | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `SplitStepper` | `steps` | `SplitStep[]` | Required | An array defining the narrative step sequence and paired visual showcase cards. |
| `SplitStepper` | `stickySide` | `"left" \| "right"` | `"right"` | Determines which grid column remains sticky as a 3D visual card stack versus which column flows as a clickable narrative list. |
| `SplitStepper` | `cardDepthScale` | `number` | `0.05` | Controls the scaling mathematics. A value of `0.05` means each stacked background card shrinks by an additional 5% as it is pushed deeper into the 3D deck. |
| `SplitStepper` | `cardOffset` | `number` | `16` | The absolute pixel distance applied to the vertical Y-axis translation of stacked background cards, creating the staggered deck effect. |
| `SplitStepper` | `color` | `string` | `theme primary` | The global theme color applied to active card borders, step index badges, glowing pill tags, and indicator arrows. Accepts hex codes or Tailwind utility classes. |
| `SplitStepper` | `onStepChange` | `(index: number) => void` | `undefined` | Optional callback fired whenever the user clicks on a new narrative step in the sequence. |
| `SplitStepper` | `className` | `string` | `undefined` | Custom Tailwind CSS classes to apply to the outermost responsive grid wrapper. |
| `SplitStep` | `id` | `string` | Required | A unique identifier string required for safe React list rendering. |
| `SplitStep` | `stepNumber` | `string` | Required | Formatted numerical string (e.g., `"01"`, `"02"` ) rendered inside the step index badge. |
| `SplitStep` | `title` | `string` | Required | Primary headline text displayed prominently on the narrative sequence card. |
| `SplitStep` | `description` | `string` | Required | Detailed paragraph text explaining the specific feature or step in the workflow. |
| `SplitStep` | `tags` | `string[]` | `undefined` | An optional array of keyword strings rendered as interactive pill badges underneath the description. Glows with the active theme color when selected. |
| `SplitStep` | `cardContent` | `React.ReactNode` | Required | The custom JSX/UI payload (e.g., analytics charts, terminals, mockups) rendered inside the sticky 3D card for this specific step. |
| `SplitStep` | `color` | `string` | `"bg-zinc-900 text-white"` | Optional Tailwind background and text classes applied to the specific deck card (e.g., `"bg-[#090a14]"`). The card is lit by shadow, so it needs no border. |

## Works with other components

- Render [Card](https://avaraui.com/docs/reactjs/card) or [Chart](https://avaraui.com/docs/reactjs/chart) mockups inside each step's `cardContent`.
- Compare with [Scroll Accordion Showcase](https://avaraui.com/docs/reactjs/split-scroll-stepper) for scroll-driven expansion instead of click-driven restacking.

## How do I build a split-screen stepper with a sticky card deck in React?

Pass a `steps` array to `SplitStepper`. Each step needs `id`, `stepNumber`, `title`, `description` and `cardContent`. The step cards form a clickable list on one side, and each step's `cardContent` appears in a sticky 3D-stacked deck on the other.

## How do I flip the sticky deck to the left side?

Set `stickySide="left"`. The default is `"right"`, which keeps the card deck sticky on the right and lets the clickable step list flow on the left. On narrow screens the layout is a responsive grid, so check both widths after you change it.

## How do I put my own UI inside the stacked cards?

Give each step a `cardContent` node, such as a chart, terminal or app mockup, and use the optional per-step `color` Tailwind classes to style the card surface. It defaults to `"bg-zinc-900 text-white"`. The deck's stacking is handled for you.

## How do I react when the user changes step?

Pass `onStepChange`. It receives the new step index whenever the active step changes, whether the reader scrolls or clicks a step. Use it to sync analytics or other UI, and see [Scroll Accordion Showcase](https://avaraui.com/docs/reactjs/split-scroll-stepper) for the scroll-driven version.

## How do I adjust the depth of the stacked cards?

Use `cardOffset` and `cardDepthScale`. `cardOffset` is the Y-axis shift in pixels for each background card and defaults to `16`. `cardDepthScale` defaults to `0.05`, so each card further back shrinks by an extra 5%. The motion is plain CSS transitions, with no animation library.

---

Live previews and every example: https://avaraui.com/docs/nextjs/split-stepper
