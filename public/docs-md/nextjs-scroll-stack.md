---
title: "Shadcn Scroll Stack"
description: "Scroll-driven 3D card stacks built with GSAP ScrollTrigger: cards stick while the next one slides up over them. Shadcn/ui with GSAP and Motion builds."
url: https://avaraui.com/docs/nextjs/scroll-stack
---

# Shadcn Scroll Stack

Scroll-driven 3D card stacks built with GSAP ScrollTrigger: cards stick while the next one slides up over them.

Five independent scroll-driven layouts share this page, each with its own block file. **Scroll inside a preview box** to drive its ScrollTrigger timeline.

## Fan Stack Cascade

Overlapping cards in a tilted diagonal cascade, each with a photo hanging off its edge. As the stack scrolls into view the cards are dealt out of one pile into place, scrubbed by the scrollbar. It is built from small primitives, so a card holds whatever your data has.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/fan-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/fan-stack
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/fan-stack-motion.json
```

### Fan stack

Three numbered steps dealt from a pile into a cascade as you scroll. The stack holds still once dealt, so you can read it before it moves on.

- `scrollerRef` points the scroll trigger at the box it scrolls in. Leave it out on a normal page and the window drives the deal.
- `tone` on a card picks its surface — `muted`, `light` or `accent`, all tinted from your primary colour. By default the cards step through them in order.
- `side` on `FanStackThumb` hangs the photo off the card's `right`, `left` or `top` edge in the cascade.

```tsx
"use client";

import {
  FanStack,
  FanStackCard,
  FanStackDescription,
  FanStackPoint,
  FanStackPoints,
  FanStackStep,
  FanStackThumb,
  FanStackTitle,
} from "@/components/custom/blocks/FanStackBlock";
import { useRef } from "react";

const steps = [
  {
    id: "criteria",
    step: "01",
    name: "Criteria",
    body: "What a qualified candidate looks like for this role: the must-haves, the deal-breakers, and the details your client actually cares about.",
    points: [
      "Yes-or-no must-have questions",
      "A question set for each role",
      "Trigger questions decide who gets interviewed",
    ],
    photo: {
      src: "https://images.unsplash.com/photo-1768055105012-4c53791b2877?q=80&w=800&auto=format&fit=crop",
      alt: "A hand ticking off items on a handwritten checklist",
    },
  },
  {
    id: "screening",
    step: "02",
    name: "Screening",
    body: "Every applicant uploads a CV and answers the same yes-or-no questions. Anyone who misses a must-have stops here, with a polite reply.",
    points: [
      "The same questions for every applicant",
      "CVs collected up front",
      "A polite reply when a must-have is missed",
    ],
    photo: {
      src: "https://images.unsplash.com/photo-1698047681432-006d2449c631?q=80&w=800&auto=format&fit=crop",
      alt: "A recruiter reading a candidate's CV",
    },
  },
  {
    id: "interview",
    step: "03",
    name: "Interview",
    body: "Qualified candidates go straight into a structured interview, at any hour. You get the recording and every answer.",
    points: ["Starts right after screening", "Any device, any hour", "Recorded for your review"],
    photo: {
      src: "https://images.unsplash.com/photo-1758691463620-188ca7c1a04f?q=80&w=800&auto=format&fit=crop",
      alt: "A video call on a laptop screen",
    },
  },
];

export default function HiringFlowStack() {
  // The stack scrolls inside this box. On a full page, drop the box and
  // `scrollerRef` and the window drives it.
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={scrollerRef} className="h-[680px] w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <FanStack scrollerRef={scrollerRef}>
          {steps.map((step) => (
            <FanStackCard key={step.id}>
              <FanStackTitle>
                <FanStackStep>{step.step}</FanStackStep> {step.name}
              </FanStackTitle>
              <FanStackDescription>{step.body}</FanStackDescription>
              <FanStackPoints>
                {step.points.map((point) => (
                  <FanStackPoint key={point}>{point}</FanStackPoint>
                ))}
              </FanStackPoints>
              <FanStackThumb>
                <img src={step.photo.src} alt={step.photo.alt} width={800} height={618} loading="lazy" />
              </FanStackThumb>
            </FanStackCard>
          ))}
        </FanStack>

        <p className="mx-auto mt-10 max-w-xl text-center text-[1.0625rem] text-muted-foreground">
          One first round instead of three handoffs.
        </p>
      </section>
    </div>
  );
}
```

## Simple stack

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/scroll-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/scroll-stack
```

### Stack

Each card pins a little lower than the last, so every title stays readable as the next one slides over.

- `layout="stack"` is the default. Cards pin `cardGap` pixels apart and recede a little as the next one covers them.
- `content` on a `StackItem` fills the soft well on the right half of the card. It is hidden below `md`.

```tsx
"use client";

import {
  ScrollStack,
  type ScrollStackLayout,
  type StackItem,
} from "@/components/custom/blocks/ScrollStackBlock";
import {
  ArrowDownIcon,
  CheckIcon,
  DatabaseIcon,
  GlobeIcon,
  LayersIcon,
  LayoutGridIcon,
  LockIcon,
  ServerIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const surface =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const chip =
  "rounded-full bg-[#F7F7F6] dark:bg-background/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground";

const items: StackItem[] = [
  {
    id: "sync",
    title: "Real-time synchronization",
    description:
      "State stays identical on every client. Conflicts are resolved on the server, so you never write WebSocket glue.",
    icon: ZapIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className={`${surface} rounded-[1.25rem] p-2`}>
          <p className="px-3 pb-1 pt-2 text-xs text-muted-foreground">Connected · 3</p>
          {[
            { name: "Web app", where: "Berlin", ms: "12 ms" },
            { name: "iOS app", where: "Austin", ms: "18 ms" },
            { name: "Edge worker", where: "Tokyo", ms: "9 ms" },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-tight">{row.name}</p>
                <p className="text-xs text-muted-foreground">{row.where}</p>
              </div>
              <span className={chip}>{row.ms}</span>
            </div>
          ))}
        </div>
        <div className={`${surface} flex items-center justify-between rounded-2xl px-4 py-3`}>
          <span className="text-xs text-muted-foreground">Streaming</span>
          <span className="text-sm font-medium tabular-nums">1.4k ops/sec</span>
        </div>
      </div>
    ),
  },
  {
    id: "layers",
    title: "Layered architecture",
    description:
      "Separate concerns, then swap the database or the auth provider without rewriting the core.",
    icon: LayersIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-2.5 p-5">
        {[
          { icon: GlobeIcon, name: "Presentation", note: "GraphQL and REST", tag: "200 OK", active: false },
          { icon: ServerIcon, name: "Business logic", note: "Decoupled domain engine", tag: "Core", active: true },
          { icon: DatabaseIcon, name: "Persistence", note: "Postgres and Redis", tag: "0.4 ms", active: false },
        ].map((layer) => (
          <div
            key={layer.name}
            className={`${surface} flex items-center gap-3 rounded-[1.25rem] px-4 py-3.5 ${layer.active ? "ring-2 ring-primary/25" : ""}`}
          >
            <span
              className={`flex size-9 items-center justify-center rounded-full ${layer.active ? "bg-primary text-primary-foreground" : "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground"}`}
            >
              <layer.icon className="size-4" animated={false} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-tight">{layer.name}</p>
              <p className="text-xs text-muted-foreground">{layer.note}</p>
            </div>
            <span className={chip}>{layer.tag}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "blocks",
    title: "Composable UI blocks",
    description:
      "Accessible, themed blocks that drop into any codebase. Install one, own the source, change what you need.",
    icon: LayoutGridIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className="grid grid-cols-2 gap-3">
          {["Card", "Tabs", "Dialog", "Table"].map((name) => (
            <div key={name} className={`${surface} flex flex-col gap-3 rounded-[1.25rem] p-4`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{name}</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckIcon className="size-3" animated={false} />
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-3/4 rounded-full bg-foreground/10" />
                <div className="h-1.5 w-1/2 rounded-full bg-foreground/[0.06]" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
          <span className="text-sm font-medium">42 blocks installed</span>
          <span className="text-xs opacity-80">100% Tailwind</span>
        </div>
      </div>
    ),
  },
  {
    id: "security",
    title: "Security built in",
    description:
      "Encryption, role-based access and an audit trail come on by default, not as a later add-on.",
    icon: ShieldCheckIcon,
    content: (
      <div className="flex w-full flex-col items-center justify-center gap-4 p-5">
        <span className="flex size-16 items-center justify-center rounded-full bg-card text-primary shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]">
          <ShieldCheckIcon className="size-7" animated={false} />
        </span>
        <div className={`${surface} w-full rounded-[1.25rem] p-2`}>
          {[
            { label: "Encryption at rest", value: "AES-256" },
            { label: "Role-based access", value: "Enforced" },
            { label: "Audit log", value: "400 days" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <LockIcon className="size-4 text-muted-foreground" animated={false} />
              <span className="flex-1 text-sm">{row.label}</span>
              <span className={chip}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function ScrollStackExample({
  layout = "stack",
}: {
  layout?: ScrollStackLayout;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        {/* The stack scrolls inside this box. On a full page, drop the box and the window drives it. */}
        <div className="h-[560px] w-full overflow-y-auto overflow-x-hidden rounded-[1.75rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex h-24 items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Scroll to stack the cards</span>
            <ArrowDownIcon className="size-4" />
          </div>
          <ScrollStack items={items} layout={layout} cardGap={52} />
        </div>
      </div>
    </div>
  );
}
```

### Deck

Every card pins at the same spot. Buried cards shrink, lift, dim and blur, so the stack reads as depth.

- `layout="deck"` pins every card at the top and scales, lifts and blurs the buried ones by how many cards sit above them.
- `depthScale` sets how much smaller each buried card gets. `cardGap` only applies to `stack`.

```tsx
"use client";

import {
  ScrollStack,
  type ScrollStackLayout,
  type StackItem,
} from "@/components/custom/blocks/ScrollStackBlock";
import {
  ArrowDownIcon,
  CheckIcon,
  DatabaseIcon,
  GlobeIcon,
  LayersIcon,
  LayoutGridIcon,
  LockIcon,
  ServerIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const surface =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const chip =
  "rounded-full bg-[#F7F7F6] dark:bg-background/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground";

const items: StackItem[] = [
  {
    id: "sync",
    title: "Real-time synchronization",
    description:
      "State stays identical on every client. Conflicts are resolved on the server, so you never write WebSocket glue.",
    icon: ZapIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className={`${surface} rounded-[1.25rem] p-2`}>
          <p className="px-3 pb-1 pt-2 text-xs text-muted-foreground">Connected · 3</p>
          {[
            { name: "Web app", where: "Berlin", ms: "12 ms" },
            { name: "iOS app", where: "Austin", ms: "18 ms" },
            { name: "Edge worker", where: "Tokyo", ms: "9 ms" },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-tight">{row.name}</p>
                <p className="text-xs text-muted-foreground">{row.where}</p>
              </div>
              <span className={chip}>{row.ms}</span>
            </div>
          ))}
        </div>
        <div className={`${surface} flex items-center justify-between rounded-2xl px-4 py-3`}>
          <span className="text-xs text-muted-foreground">Streaming</span>
          <span className="text-sm font-medium tabular-nums">1.4k ops/sec</span>
        </div>
      </div>
    ),
  },
  {
    id: "layers",
    title: "Layered architecture",
    description:
      "Separate concerns, then swap the database or the auth provider without rewriting the core.",
    icon: LayersIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-2.5 p-5">
        {[
          { icon: GlobeIcon, name: "Presentation", note: "GraphQL and REST", tag: "200 OK", active: false },
          { icon: ServerIcon, name: "Business logic", note: "Decoupled domain engine", tag: "Core", active: true },
          { icon: DatabaseIcon, name: "Persistence", note: "Postgres and Redis", tag: "0.4 ms", active: false },
        ].map((layer) => (
          <div
            key={layer.name}
            className={`${surface} flex items-center gap-3 rounded-[1.25rem] px-4 py-3.5 ${layer.active ? "ring-2 ring-primary/25" : ""}`}
          >
            <span
              className={`flex size-9 items-center justify-center rounded-full ${layer.active ? "bg-primary text-primary-foreground" : "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground"}`}
            >
              <layer.icon className="size-4" animated={false} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-tight">{layer.name}</p>
              <p className="text-xs text-muted-foreground">{layer.note}</p>
            </div>
            <span className={chip}>{layer.tag}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "blocks",
    title: "Composable UI blocks",
    description:
      "Accessible, themed blocks that drop into any codebase. Install one, own the source, change what you need.",
    icon: LayoutGridIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className="grid grid-cols-2 gap-3">
          {["Card", "Tabs", "Dialog", "Table"].map((name) => (
            <div key={name} className={`${surface} flex flex-col gap-3 rounded-[1.25rem] p-4`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{name}</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckIcon className="size-3" animated={false} />
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-3/4 rounded-full bg-foreground/10" />
                <div className="h-1.5 w-1/2 rounded-full bg-foreground/[0.06]" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
          <span className="text-sm font-medium">42 blocks installed</span>
          <span className="text-xs opacity-80">100% Tailwind</span>
        </div>
      </div>
    ),
  },
  {
    id: "security",
    title: "Security built in",
    description:
      "Encryption, role-based access and an audit trail come on by default, not as a later add-on.",
    icon: ShieldCheckIcon,
    content: (
      <div className="flex w-full flex-col items-center justify-center gap-4 p-5">
        <span className="flex size-16 items-center justify-center rounded-full bg-card text-primary shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]">
          <ShieldCheckIcon className="size-7" animated={false} />
        </span>
        <div className={`${surface} w-full rounded-[1.25rem] p-2`}>
          {[
            { label: "Encryption at rest", value: "AES-256" },
            { label: "Role-based access", value: "Enforced" },
            { label: "Audit log", value: "400 days" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <LockIcon className="size-4 text-muted-foreground" animated={false} />
              <span className="flex-1 text-sm">{row.label}</span>
              <span className={chip}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function ScrollStackExample({
  layout = "deck",
}: {
  layout?: ScrollStackLayout;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        {/* The stack scrolls inside this box. On a full page, drop the box and the window drives it. */}
        <div className="h-[560px] w-full overflow-y-auto overflow-x-hidden rounded-[1.75rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex h-24 items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Scroll to stack the cards</span>
            <ArrowDownIcon className="size-4" />
          </div>
          <ScrollStack items={items} layout={layout} cardGap={52} />
        </div>
      </div>
    </div>
  );
}
```

### Pile

Like the deck, but each buried card also tilts a few degrees, like papers dropped on a desk.

- `layout="pile"` tilts each card as the next one lands on it, alternating left and right.

```tsx
"use client";

import {
  ScrollStack,
  type ScrollStackLayout,
  type StackItem,
} from "@/components/custom/blocks/ScrollStackBlock";
import {
  ArrowDownIcon,
  CheckIcon,
  DatabaseIcon,
  GlobeIcon,
  LayersIcon,
  LayoutGridIcon,
  LockIcon,
  ServerIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const surface =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const chip =
  "rounded-full bg-[#F7F7F6] dark:bg-background/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground";

const items: StackItem[] = [
  {
    id: "sync",
    title: "Real-time synchronization",
    description:
      "State stays identical on every client. Conflicts are resolved on the server, so you never write WebSocket glue.",
    icon: ZapIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className={`${surface} rounded-[1.25rem] p-2`}>
          <p className="px-3 pb-1 pt-2 text-xs text-muted-foreground">Connected · 3</p>
          {[
            { name: "Web app", where: "Berlin", ms: "12 ms" },
            { name: "iOS app", where: "Austin", ms: "18 ms" },
            { name: "Edge worker", where: "Tokyo", ms: "9 ms" },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-tight">{row.name}</p>
                <p className="text-xs text-muted-foreground">{row.where}</p>
              </div>
              <span className={chip}>{row.ms}</span>
            </div>
          ))}
        </div>
        <div className={`${surface} flex items-center justify-between rounded-2xl px-4 py-3`}>
          <span className="text-xs text-muted-foreground">Streaming</span>
          <span className="text-sm font-medium tabular-nums">1.4k ops/sec</span>
        </div>
      </div>
    ),
  },
  {
    id: "layers",
    title: "Layered architecture",
    description:
      "Separate concerns, then swap the database or the auth provider without rewriting the core.",
    icon: LayersIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-2.5 p-5">
        {[
          { icon: GlobeIcon, name: "Presentation", note: "GraphQL and REST", tag: "200 OK", active: false },
          { icon: ServerIcon, name: "Business logic", note: "Decoupled domain engine", tag: "Core", active: true },
          { icon: DatabaseIcon, name: "Persistence", note: "Postgres and Redis", tag: "0.4 ms", active: false },
        ].map((layer) => (
          <div
            key={layer.name}
            className={`${surface} flex items-center gap-3 rounded-[1.25rem] px-4 py-3.5 ${layer.active ? "ring-2 ring-primary/25" : ""}`}
          >
            <span
              className={`flex size-9 items-center justify-center rounded-full ${layer.active ? "bg-primary text-primary-foreground" : "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground"}`}
            >
              <layer.icon className="size-4" animated={false} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-tight">{layer.name}</p>
              <p className="text-xs text-muted-foreground">{layer.note}</p>
            </div>
            <span className={chip}>{layer.tag}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "blocks",
    title: "Composable UI blocks",
    description:
      "Accessible, themed blocks that drop into any codebase. Install one, own the source, change what you need.",
    icon: LayoutGridIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className="grid grid-cols-2 gap-3">
          {["Card", "Tabs", "Dialog", "Table"].map((name) => (
            <div key={name} className={`${surface} flex flex-col gap-3 rounded-[1.25rem] p-4`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{name}</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckIcon className="size-3" animated={false} />
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-3/4 rounded-full bg-foreground/10" />
                <div className="h-1.5 w-1/2 rounded-full bg-foreground/[0.06]" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
          <span className="text-sm font-medium">42 blocks installed</span>
          <span className="text-xs opacity-80">100% Tailwind</span>
        </div>
      </div>
    ),
  },
  {
    id: "security",
    title: "Security built in",
    description:
      "Encryption, role-based access and an audit trail come on by default, not as a later add-on.",
    icon: ShieldCheckIcon,
    content: (
      <div className="flex w-full flex-col items-center justify-center gap-4 p-5">
        <span className="flex size-16 items-center justify-center rounded-full bg-card text-primary shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]">
          <ShieldCheckIcon className="size-7" animated={false} />
        </span>
        <div className={`${surface} w-full rounded-[1.25rem] p-2`}>
          {[
            { label: "Encryption at rest", value: "AES-256" },
            { label: "Role-based access", value: "Enforced" },
            { label: "Audit log", value: "400 days" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <LockIcon className="size-4 text-muted-foreground" animated={false} />
              <span className="flex-1 text-sm">{row.label}</span>
              <span className={chip}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function ScrollStackExample({
  layout = "pile",
}: {
  layout?: ScrollStackLayout;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        {/* The stack scrolls inside this box. On a full page, drop the box and the window drives it. */}
        <div className="h-[560px] w-full overflow-y-auto overflow-x-hidden rounded-[1.75rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex h-24 items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Scroll to stack the cards</span>
            <ArrowDownIcon className="size-4" />
          </div>
          <ScrollStack items={items} layout={layout} cardGap={52} />
        </div>
      </div>
    </div>
  );
}
```

## Sticky Card Stack

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/sticky-scroll-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/sticky-scroll-stack
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/sticky-scroll-stack-motion.json
```

### Sticky stack

A headed section where each card sticks and the next overlaps it.

- `contentType` on an item picks its body: `list`, `image`, `split` or `custom`.

```tsx
import {
  StickyScrollStack,
  type ScrollStackItem,
} from "@/components/custom/blocks/StickyScrollStackBlock";

import { PaletteIcon, SmartphoneIcon, SparklesIcon } from "@/components/custom/ui/animated-icons";

const items: ScrollStackItem[] = [
  {
    id: "ui-design",
    title: "UI Design",
    badge: "Visual Identity",
    icon: <PaletteIcon className="size-5" />,
    contentType: "list",
    description:
      "Crafting intuitive, pixel-perfect interfaces designed to engage and convert real users.",
    listItems: [
      "Website / Landing Pages",
      "Mobile Apps (iOS & Android)",
      "Web App / SaaS Dashboards",
      "Comprehensive Design Systems",
    ],
    buttonText: "View UI Showcase",
  },
  {
    id: "branding",
    title: "Branding & Identity",
    badge: "Brand Strategy",
    icon: <SparklesIcon className="size-5" />,
    contentType: "split",
    description:
      "Building memorable, iconic brand identities that stand out in crowded markets.",
    listItems: [
      "Logo & Visual Assets",
      "Color Palettes & Typography",
      "Brand Guidelines & Tone",
    ],
    imageUrl: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    imageAlt: "Misty mountain forest nature landscape",
    buttonText: "Explore Branding",
  },
  {
    id: "fullstack-dev",
    title: "Full-Stack Development",
    badge: "Engineering",
    icon: <SmartphoneIcon className="size-5" />,
    contentType: "image",
    description:
      "High-performance, scalable web applications built with Next.js, React, and Tailwind CSS.",
    imageUrl: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
    imageAlt: "Golden mountain valley sunset nature landscape",
    buttonText: "Tech Stack Specs",
  },
  {
    id: "fullstack-dev-2",
    title: "Backend Architecture",
    badge: "Infrastructure",
    icon: <SmartphoneIcon className="size-5" />,
    contentType: "image",
    description:
      "Resilient cloud architectures, serverless deployments, and real-time database indexing.",
    imageUrl: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg",
    imageAlt: "Lush green forest nature landscape",
    buttonText: "View Cloud Specs",
  },
];

export default function ServicesSection() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <div className="max-h-[600px] overflow-y-auto overflow-x-hidden rounded-[1.75rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <StickyScrollStack
            items={items}
            enableGlow={false}
            scaleStep={0.04}
            stackOffsetStep={16}
            headerContentType="text-button"
            headerTitle="Our Core Capabilities"
            headerSubtitle="We emphasize user-centric design, ensuring that every project we undertake prioritizes the needs and goals of your real audience."
            headerButtonText="Request free audit"
            className="py-10 sm:py-14"
          />
        </div>
      </div>
    </div>
  );
}
```

### More examples

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/sticky-scroll-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/sticky-scroll-stack
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/sticky-scroll-stack-motion.json
```

### Stack geometry

- `scaleStep={0.08}` is how far each covered card recedes.
- `stackOffsetStep={28}` is the pixel offset that keeps earlier headers peeking out.

```tsx
import {
  StickyScrollStack,
  type ScrollStackItem,
} from "@/components/custom/blocks/StickyScrollStackBlock";

import { PaletteIcon, SmartphoneIcon, SparklesIcon } from "@/components/custom/ui/animated-icons";

const items: ScrollStackItem[] = [
  {
    id: "ui-design",
    title: "UI Design",
    badge: "Visual Identity",
    icon: <PaletteIcon className="size-5" />,
    contentType: "list",
    description:
      "Crafting intuitive, pixel-perfect interfaces designed to engage and convert real users.",
    listItems: [
      "Website / Landing Pages",
      "Mobile Apps (iOS & Android)",
      "Web App / SaaS Dashboards",
      "Comprehensive Design Systems",
    ],
    buttonText: "View UI Showcase",
  },
  {
    id: "branding",
    title: "Branding & Identity",
    badge: "Brand Strategy",
    icon: <SparklesIcon className="size-5" />,
    contentType: "split",
    description:
      "Building memorable, iconic brand identities that stand out in crowded markets.",
    listItems: [
      "Logo & Visual Assets",
      "Color Palettes & Typography",
      "Brand Guidelines & Tone",
    ],
    imageUrl: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    imageAlt: "Misty mountain forest nature landscape",
    buttonText: "Explore Branding",
  },
  {
    id: "fullstack-dev",
    title: "Full-Stack Development",
    badge: "Engineering",
    icon: <SmartphoneIcon className="size-5" />,
    contentType: "image",
    description:
      "High-performance, scalable web applications built with Next.js, React, and Tailwind CSS.",
    imageUrl: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
    imageAlt: "Golden mountain valley sunset nature landscape",
    buttonText: "Tech Stack Specs",
  },
  {
    id: "fullstack-dev-2",
    title: "Backend Architecture",
    badge: "Infrastructure",
    icon: <SmartphoneIcon className="size-5" />,
    contentType: "image",
    description:
      "Resilient cloud architectures, serverless deployments, and real-time database indexing.",
    imageUrl: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg",
    imageAlt: "Lush green forest nature landscape",
    buttonText: "View Cloud Specs",
  },
];

export default function TunedStickyStack() {
  // `scaleStep` shrinks each covered card; `stackOffsetStep` is the pixel
  // offset that keeps the earlier headers peeking out.
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <div className="max-h-[600px] overflow-y-auto overflow-x-hidden rounded-[1.75rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <StickyScrollStack
            items={items}
            enableGlow={false}
            scaleStep={0.08}
            stackOffsetStep={28}
            headerContentType="image-button"
            headerImageUrl="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg"
            headerTitle="Our Core Capabilities"
            headerSubtitle="We emphasize user-centric design, ensuring that every project we undertake prioritizes the needs and goals of your real audience."
            headerButtonText="Request free audit"
            className="py-10 sm:py-14"
          />
        </div>
      </div>
    </div>
  );
}
```

## Split stack

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/split-scroll-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/split-scroll-stack
```

### Pinned right

A two-column layout: the right column pins while the left scrolls its deck past it.

- `stickySide="right"` pins the right-hand column so cards stack on the right.

```tsx
"use client";

import {
  type ScrollStackItem,
  SplitScrollStack,
} from "@/components/custom/blocks/SplitScrollStackBlock";
import {
  ChartNoAxesColumnIcon,
  CpuIcon,
  LayoutGridIcon,
  SmartphoneIcon,
} from "@/components/custom/ui/animated-icons";
import { useRef } from "react";

const surface =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const well = "bg-[#F7F7F6] dark:bg-background/50";
const chip = `rounded-full ${well} px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground`;

// Card bodies: one well with a few lit surfaces inside it.
const LandingView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <LayoutGridIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">High-converting layouts</span>
    </div>
    <div className={`${surface} flex flex-col gap-3 rounded-[1.25rem] p-4`}>
      <div className="h-2.5 w-2/3 rounded-full bg-foreground/15" />
      <div className="h-2 w-1/2 rounded-full bg-foreground/[0.08]" />
      <div className="mt-1 flex gap-2">
        <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground">
          Start free
        </span>
        <span className={`${chip} px-3.5 py-1.5 text-xs`}>See demo</span>
      </div>
    </div>
  </div>
);

const SaaSView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <ChartNoAxesColumnIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Dashboard architecture</span>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div className={`${surface} flex flex-col gap-2 rounded-[1.25rem] p-4`}>
        <span className="text-xs text-muted-foreground">MRR growth</span>
        <span className="text-xl font-semibold tabular-nums tracking-tight">+148.2%</span>
      </div>
      <div className={`${surface} flex flex-col gap-2 rounded-[1.25rem] p-4`}>
        <span className="text-xs text-muted-foreground">Active users</span>
        <span className="text-xl font-semibold tabular-nums tracking-tight">24,892</span>
      </div>
    </div>
  </div>
);

const AIView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <CpuIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Retrieval pipeline</span>
    </div>
    <div className={`${surface} flex flex-col gap-1 rounded-[1.25rem] p-2`}>
      {[
        { label: "Documents chunked", value: "1,284" },
        { label: "Embeddings synced", value: "1.2 ms" },
        { label: "Streaming tokens", value: "Ready" },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span className="flex-1 text-sm">{row.label}</span>
          <span className={chip}>{row.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const MobileView = () => (
  <div className={`${well} flex h-full items-center justify-between gap-4 rounded-[1.25rem] p-4`}>
    <div className="flex flex-col gap-2">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <SmartphoneIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Mobile first</span>
      <p className="max-w-[180px] text-xs leading-relaxed text-muted-foreground">
        Smooth 60 fps on iOS and Android from one codebase.
      </p>
    </div>
    <div className={`${surface} flex h-36 w-24 shrink-0 flex-col gap-2 rounded-[1.25rem] p-2.5`}>
      <div className="mx-auto h-1.5 w-8 rounded-full bg-foreground/15" />
      <div className="h-12 rounded-xl bg-primary/10" />
      <div className="mt-auto h-2 w-3/4 rounded-full bg-foreground/15" />
      <div className="h-2 w-1/2 rounded-full bg-foreground/[0.08]" />
    </div>
  </div>
);

const items: ScrollStackItem[] = [
  {
    id: "landing",
    stepNumber: "01",
    title: "Landing pages",
    description:
      "Most landing pages fail quietly: traffic comes in and nothing happens. We build layouts that earn the click, with scroll motion that holds attention.",
    tags: ["Conversion focused", "Figma to code", "Mobile first"],
    cardContent: <LandingView />,
  },
  {
    id: "saas",
    stepNumber: "02",
    title: "SaaS products",
    description:
      "Every good SaaS starts with a hard problem. We build modular, multi-tenant apps that scale cleanly to millions of requests.",
    tags: ["Multi-tenant", "Stripe billing", "Real-time sync"],
    cardContent: <SaaSView />,
  },
  {
    id: "ai",
    stepNumber: "03",
    title: "AI products",
    description:
      "An AI product is more than an API key. We wire retrieval pipelines, evaluate models and build streaming chat that feels instant.",
    tags: ["LLM integration", "Vector search", "Streaming UI"],
    cardContent: <AIView />,
  },
  {
    id: "mobile",
    stepNumber: "04",
    title: "Mobile apps",
    description:
      "Shipping mobile should not mean two codebases. One architecture, native-feeling performance, store submission included.",
    tags: ["iOS and Android", "Single codebase", "Store submission"],
    cardContent: <MobileView />,
  },
];

export default function SplitScrollStackExample({
  stickySide = "right",
  cardDepthScale = 0.06,
  cardOffset = 20,
}: {
  stickySide?: "left" | "right";
  cardDepthScale?: number;
  cardOffset?: number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        {/* The deck scrolls inside this box. On a full page, drop the box and `scrollerRef`. */}
        <div
          ref={viewportRef}
          className="h-[560px] w-full overflow-y-auto overflow-x-hidden rounded-[1.75rem] px-1 sm:px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <SplitScrollStack
            items={items}
            stickySide={stickySide}
            cardDepthScale={cardDepthScale}
            cardOffset={cardOffset}
            scrollerRef={viewportRef}
          />
        </div>
      </div>
    </div>
  );
}
```

### More examples

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/split-scroll-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/split-scroll-stack
```

### Pinned left

- Flip `stickySide="left"` and the deck moves to the left side.
- `cardDepthScale` and `cardOffset` tune that deck's shrink and spacing.

```tsx
"use client";

import {
  type ScrollStackItem,
  SplitScrollStack,
} from "@/components/custom/blocks/SplitScrollStackBlock";
import {
  ChartNoAxesColumnIcon,
  CpuIcon,
  LayoutGridIcon,
  SmartphoneIcon,
} from "@/components/custom/ui/animated-icons";
import { useRef } from "react";

const surface =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const well = "bg-[#F7F7F6] dark:bg-background/50";
const chip = `rounded-full ${well} px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground`;

// Card bodies: one well with a few lit surfaces inside it.
const LandingView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <LayoutGridIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">High-converting layouts</span>
    </div>
    <div className={`${surface} flex flex-col gap-3 rounded-[1.25rem] p-4`}>
      <div className="h-2.5 w-2/3 rounded-full bg-foreground/15" />
      <div className="h-2 w-1/2 rounded-full bg-foreground/[0.08]" />
      <div className="mt-1 flex gap-2">
        <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground">
          Start free
        </span>
        <span className={`${chip} px-3.5 py-1.5 text-xs`}>See demo</span>
      </div>
    </div>
  </div>
);

const SaaSView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <ChartNoAxesColumnIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Dashboard architecture</span>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div className={`${surface} flex flex-col gap-2 rounded-[1.25rem] p-4`}>
        <span className="text-xs text-muted-foreground">MRR growth</span>
        <span className="text-xl font-semibold tabular-nums tracking-tight">+148.2%</span>
      </div>
      <div className={`${surface} flex flex-col gap-2 rounded-[1.25rem] p-4`}>
        <span className="text-xs text-muted-foreground">Active users</span>
        <span className="text-xl font-semibold tabular-nums tracking-tight">24,892</span>
      </div>
    </div>
  </div>
);

const AIView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <CpuIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Retrieval pipeline</span>
    </div>
    <div className={`${surface} flex flex-col gap-1 rounded-[1.25rem] p-2`}>
      {[
        { label: "Documents chunked", value: "1,284" },
        { label: "Embeddings synced", value: "1.2 ms" },
        { label: "Streaming tokens", value: "Ready" },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span className="flex-1 text-sm">{row.label}</span>
          <span className={chip}>{row.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const MobileView = () => (
  <div className={`${well} flex h-full items-center justify-between gap-4 rounded-[1.25rem] p-4`}>
    <div className="flex flex-col gap-2">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <SmartphoneIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Mobile first</span>
      <p className="max-w-[180px] text-xs leading-relaxed text-muted-foreground">
        Smooth 60 fps on iOS and Android from one codebase.
      </p>
    </div>
    <div className={`${surface} flex h-36 w-24 shrink-0 flex-col gap-2 rounded-[1.25rem] p-2.5`}>
      <div className="mx-auto h-1.5 w-8 rounded-full bg-foreground/15" />
      <div className="h-12 rounded-xl bg-primary/10" />
      <div className="mt-auto h-2 w-3/4 rounded-full bg-foreground/15" />
      <div className="h-2 w-1/2 rounded-full bg-foreground/[0.08]" />
    </div>
  </div>
);

const items: ScrollStackItem[] = [
  {
    id: "landing",
    stepNumber: "01",
    title: "Landing pages",
    description:
      "Most landing pages fail quietly: traffic comes in and nothing happens. We build layouts that earn the click, with scroll motion that holds attention.",
    tags: ["Conversion focused", "Figma to code", "Mobile first"],
    cardContent: <LandingView />,
  },
  {
    id: "saas",
    stepNumber: "02",
    title: "SaaS products",
    description:
      "Every good SaaS starts with a hard problem. We build modular, multi-tenant apps that scale cleanly to millions of requests.",
    tags: ["Multi-tenant", "Stripe billing", "Real-time sync"],
    cardContent: <SaaSView />,
  },
  {
    id: "ai",
    stepNumber: "03",
    title: "AI products",
    description:
      "An AI product is more than an API key. We wire retrieval pipelines, evaluate models and build streaming chat that feels instant.",
    tags: ["LLM integration", "Vector search", "Streaming UI"],
    cardContent: <AIView />,
  },
  {
    id: "mobile",
    stepNumber: "04",
    title: "Mobile apps",
    description:
      "Shipping mobile should not mean two codebases. One architecture, native-feeling performance, store submission included.",
    tags: ["iOS and Android", "Single codebase", "Store submission"],
    cardContent: <MobileView />,
  },
];

export default function SplitScrollStackExample({
  stickySide = "left",
  cardDepthScale = 0.1,
  cardOffset = 32,
}: {
  stickySide?: "left" | "right";
  cardDepthScale?: number;
  cardOffset?: number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        {/* The deck scrolls inside this box. On a full page, drop the box and `scrollerRef`. */}
        <div
          ref={viewportRef}
          className="h-[560px] w-full overflow-y-auto overflow-x-hidden rounded-[1.75rem] px-1 sm:px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <SplitScrollStack
            items={items}
            stickySide={stickySide}
            cardDepthScale={cardDepthScale}
            cardOffset={cardOffset}
            scrollerRef={viewportRef}
          />
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Scroll Stack

**What it is.** **Shadcn Scroll Stack** is a family of four independently installable scroll-driven card stacks: `FanStack`, `ScrollStack` (with `stack`, `deck` and `pile` layouts), `StickyScrollStack` and `SplitScrollStack`.

**How it is built.** Each block is tailored to its motion pattern — from container-query responsive tilted fan cascades to cards that pin and recede, sticky overlap decks and two-column pinned split sections — with automatic light and dark theme adaptation and `prefers-reduced-motion` support.

**When to use it.** Use it for landing page feature tours, multi-step onboarding sequences, capability showcases, and narrative case-study sections.

## For AI agents

**When to use**

- Landing page feature tours, multi-step onboarding sequences
- Capability showcases, narrative case-study sections

**When not to use**

- A different scroll-stack style or a scroll-split layout: use [Modern Scroll Stack](https://avaraui.com/docs/nextjs/modern-scroll-stack)
- A static bento grid with no scroll choreography: use [Magic Bento](https://avaraui.com/docs/nextjs/magic-bento)

**Agent notes**

- Install only the specific block needed (`fan-stack`, `scroll-stack`, `sticky-scroll-stack` or `split-scroll-stack`).
- Use `FanStack` for a tilted scroll-scrubbed cascade that collapses into a sticky stack below 768px container width.
- Use `ScrollStack` with `layout="stack" | "deck" | "pile"` for a plain stack of feature cards with a content well on the right.
- Use `StickyScrollStack` with `headerMode` and `contentType` (`"list" | "image" | "split" | "custom"`) for headed vertical overlap sections, or `SplitScrollStack` with `stickySide="left" | "right"` for two-column layouts.

**Ask before you pick.** This page has 6 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 6 options as live previews: https://avaraui.com/view/scroll-stack

**When to use it.** Scroll-driven card layouts built on GSAP ScrollTrigger: cards that stack, fan out or pin beside a column as the visitor scrolls. Four stacks, each a different structure.

**When to use something else:**

- [Modern Scroll Stack](https://avaraui.com/docs/nextjs/modern-scroll-stack): for a service-card stack with a different look.

**Gotchas:**

- Each layout is its own registry item: install only the chosen one, not the whole page.
- Install the GSAP build. A Motion build exists for some layouts; never install both builds of one layout.

### The 6 variants

1. **Fan stack** (`fan-stack`): Three numbered steps dealt from one pile into a tilted cascade as the stack scrolls into view.
   - Live: https://avaraui.com/view/scroll-stack/fan-stack
   - Best for: a short numbered sequence: steps, phases, a three-part system
   - Avoid if: you have many steps or long copy per step (it suits a short sequence)
   - Traits: GSAP, numbered cards, tilted cascade, photo can hang off a card edge
   - Install: `npx shadcn@latest add @avara-ui/fan-stack`
   - Docs: https://avaraui.com/docs/nextjs/scroll-stack#fan-stack
2. **Scroll stack: stack** (`scroll-stack`): Cards stick to the viewport and the next slides up over them, offset by a pixel gap so titles stay readable.
   - Live: https://avaraui.com/view/scroll-stack/scroll-stack
   - Best for: step-by-step feature walkthroughs with a product mock beside each card
   - Avoid if: each step needs a different kind of content (the sticky stack takes lists, images and splits)
   - Traits: scroll-scrubbed, adjustable card gap, content well on the right
   - Install: `npx shadcn@latest add @avara-ui/scroll-stack`
   - Docs: https://avaraui.com/docs/nextjs/scroll-stack#stack
3. **Scroll stack: deck** (`scroll-stack-deck`): Every card pins at the same spot; buried cards shrink, lift, dim and blur so the stack reads as depth.
   - Live: https://avaraui.com/view/scroll-stack/scroll-stack-deck
   - Best for: a few strong cards where depth matters more than seeing every title
   - Avoid if: earlier titles must stay visible (use the stack layout)
   - Traits: scroll-scrubbed, blur and depth, same pin point
   - Install: `npx shadcn@latest add @avara-ui/scroll-stack`
   - Docs: https://avaraui.com/docs/nextjs/scroll-stack#deck
4. **Scroll stack: pile** (`scroll-stack-pile`): Like the deck, but each buried card also tilts a few degrees, like papers dropped on a desk.
   - Live: https://avaraui.com/view/scroll-stack/scroll-stack-pile
   - Best for: a relaxed, tactile feel for case studies or notes
   - Avoid if: the page needs a strict, aligned look
   - Traits: scroll-scrubbed, alternating tilt, same pin point
   - Install: `npx shadcn@latest add @avara-ui/scroll-stack`
   - Docs: https://avaraui.com/docs/nextjs/scroll-stack#pile
5. **Sticky scroll stack** (`sticky-stack`): A headed section where each card sticks and the next overlaps it; a card body can be a list, image, split or custom.
   - Live: https://avaraui.com/view/scroll-stack/sticky-stack
   - Best for: feature sections with varied content per step
   - Avoid if: every step looks the same (the plain scroll stack is simpler)
   - Traits: GSAP, headed section, list, image, split or custom bodies, tunable scale and offset
   - Install: `npx shadcn@latest add @avara-ui/sticky-scroll-stack`
   - Docs: https://avaraui.com/docs/nextjs/scroll-stack#sticky-stack
6. **Split scroll stack** (`split-stack`): Two columns: one column pins while the cards stack and advance in the other; it pins left or right.
   - Live: https://avaraui.com/view/scroll-stack/split-stack
   - Best for: feature tours that pair narrative with visuals
   - Avoid if: you want a single full-width column
   - Traits: GSAP, two columns, pinned side (left or right)
   - Install: `npx shadcn@latest add @avara-ui/split-scroll-stack`
   - Docs: https://avaraui.com/docs/nextjs/scroll-stack#pinned-right

## Props Reference

| Component / Interface | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `FanStack` | `children` | `ReactNode` | Required | The `FanStackCard`s, in order. Any number works; the cascade spreads them across the width. |
| `FanStack` | `scrollerRef` | `RefObject<HTMLElement \| null>` | `window` | The element that scrolls, when the stack sits inside a scroll container rather than the page. |
| `FanStack` | `scrub` | `number` | `0.6` | Seconds the cards take to catch up with the scrollbar. `0` locks them to it. |
| `FanStack` | `stickyTop` | `number` | `16` | Below 768px of width, the gap in px above the first stuck card. Raise it to clear a fixed header. |
| `FanStackCard` | `tone` | `"muted" \| "light" \| "accent"` | By position | The card's surface, tinted from `--primary`. Cards step through the three in order when left unset. |
| `FanStackThumb` | `side` | `"right" \| "left" \| "top"` | By position | Which edge the photo hangs off in the cascade. Below 768px of width it is a small photo in the card's top corner. |
| `FanStackPoint` | `icon` | `ReactNode` | Check mark | Replaces the check mark ahead of the point. |
| `ScrollStack` | `items` | `StackItem[]` | Required | An array of feature card objects defining the sequential stack sequence. |
| `StackItem` | `color` | `string` | `undefined` | Custom background color for this specific card. Accepts hex color codes (e.g. `#1e3a8a`), CSS colors (rgb, hsl), or Tailwind utility classes. |
| `ScrollStack` | `layout` | `"stack" \| "deck" \| "pile"` | `"stack"` | How buried cards settle: pinned apart (`stack`), pinned together and blurred (`deck`), or pinned together and tilted (`pile`). |
| `ScrollStack` | `depthScale` | `number` | `0.05` | Controls the scaling mathematics. A value of `0.05` means each background card shrinks by 5% as the next card stacks over it via GSAP. |
| `ScrollStack` | `cardGap` | `number` | `24` | The vertical pixel distance applied to the sticky top offset of each subsequent card, creating a staggered folder/deck appearance at the top of the viewport. |
| `ScrollStack` | `scroller` | `string \| Element \| null` | `window` | Optional scrolling viewport target passed directly to GSAP's `ScrollTrigger`. Essential when rendering the stack inside custom overflow containers, modals, or preview boxes instead of the native window root. |
| `ScrollStack` | `className` | `string` | `undefined` | Custom Tailwind CSS classes to apply to the outermost scrolling container wrapper. |
| `StackItem` | `id` | `string` | Required | A unique identifier string required for safe React list rendering and GSAP key mapping. |
| `StackItem` | `title` | `string` | Required | Primary headline text displayed prominently on the left or top side of the card. |
| `StackItem` | `description` | `string` | Required | Detailed paragraph text explaining the feature, displayed beneath the headline. |
| `StackItem` | `icon` | `React.ElementType` | `undefined` | Optional Lucide React icon rendered inside an adaptive badge box above the title. |
| `StackItem` | `content` | `React.ReactNode` | `undefined` | Optional custom JSX/UI payload (e.g., code blocks, interactive graphs, mockups) rendered on the right half of the card on desktop viewports. |
| `StackItem` | `color` | `string` | `"bg-card border-border..."` | Optional Tailwind background, text, and border classes applied to the card surface (e.g., `"bg-indigo-600 text-white"`). Omitting this allows the card to adapt automatically to light and dark modes. |

## Works with other components

Combine `ScrollStack` blocks with [Modern Scroll Stack](https://avaraui.com/docs/nextjs/modern-scroll-stack) for alternating color cards, [Scroll Split Cards](https://avaraui.com/docs/nextjs/scroll-split-cards) for split-panel reveals, and [Magic Bento](https://avaraui.com/docs/nextjs/magic-bento) for grid highlights.

## Do I have to install all the Scroll Stack blocks?

No. Each layout is its own registry item, for example `fan-stack`, `scroll-stack`, `sticky-scroll-stack` and `split-scroll-stack`, so you install only the one you use. Each has its own block file and its own props, and you can mix different layouts on one page.

## How does FanStack behave on smaller screens?

`FanStack` uses a CSS container query rather than a viewport breakpoint. Below `768px` of container width it switches from the tilted cascade to a sticky vertical stack. Under `prefers-reduced-motion` it renders without the scroll-scrubbed deal animation.

## How do I run a scroll stack inside a scrollable container instead of the page?

Pass the scrolling element to `scrollerRef` on `FanStack`. It defaults to `window`, so you only need it when the stack sits inside a container that scrolls on its own, such as a modal body or a fixed-height panel.

## How do I change the colour of FanStack cards?

Set `tone` on `FanStackCard` to `"muted"`, `"light"` or `"accent"`. The card surface is tinted from `--primary`, so your theme drives it. If you leave `tone` unset, the cards step through the three tones in order.

## How do I stop FanStack cards sliding under a fixed header?

Raise `stickyTop`. Below `768px` it is the gap in px above the first stuck card, and it defaults to `16`. Use `scrub`, default `0.6`, to control how many seconds the cards take to catch up with the scrollbar. `0` locks them to it.

---

Live previews and every example: https://avaraui.com/docs/nextjs/scroll-stack
