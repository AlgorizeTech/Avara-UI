---
title: "Shadcn Arc Process"
description: "Shadcn Arc Process. Three ways to show a process on a website: a scroll-driven `ArcProcess`, a vertical `ProcessTimeline` with a filling beam."
url: https://avaraui.com/docs/nextjs/arc-process
---

# Shadcn Arc Process

Three ways to show a process on a website: a scroll-driven `ArcProcess`, a vertical `ProcessTimeline` with a filling beam, and a tabbed `ProcessStepper` with a stage for screenshots. Each is its own install.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/process-stepper.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/process-stepper
```

## Process Stepper: progress bars and a stage

A bar per step fills while it plays, then the next step opens, and its text, checks and picture arrive one after another. Put a screenshot or a small mock in each step's visual.

- `visual` on a step fills the stage beside the text; without it the step icon is shown.
- `autoPlayInterval=6000` sets how long each step stays open, in milliseconds.

```tsx
"use client";

import React from "react";
import {
  LayersIcon,
  LockIcon,
  RocketIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ProcessStepper,
  type ProcessStepperStep,
} from "@/components/custom/blocks/ProcessStepperBlock";

const MOCK = "w-full max-w-xs rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

const STEPS: ProcessStepperStep[] = [
  {
    id: "project",
    stepNumber: "01",
    title: "Create a project",
    description: "Name it, pick a region and choose test or live mode. Everything else has a sensible default.",
    icon: LayersIcon,
    meta: "30 seconds",
    points: ["Test mode is free and unlimited", "Invite teammates by email"],
    visual: (
      <div className={MOCK}>
        <p className="text-[11px] font-medium text-muted-foreground">Project name</p>
        <div className="mt-1.5 rounded-xl bg-[#F7F7F6] px-3 py-2 text-sm text-foreground dark:bg-background/50">acme-checkout</div>
        <p className="mt-3 text-[11px] font-medium text-muted-foreground">Region</p>
        <div className="mt-1.5 flex gap-1.5">
          {["eu-west", "us-east", "ap-south"].map((region, i) => (
            <span
              key={region}
              className={`rounded-full px-2.5 py-1 text-[11px] ${i === 0 ? "bg-foreground text-background" : "bg-[#F7F7F6] text-muted-foreground dark:bg-background/50"}`}
            >
              {region}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "keys",
    stepNumber: "02",
    title: "Copy your API keys",
    description: "A publishable key for the browser and a secret key for your server. Rotate either one any time.",
    icon: LockIcon,
    meta: "1 minute",
    points: ["Keys are scoped per environment", "Secret keys are shown once"],
    visual: (
      <div className={`${MOCK} space-y-3 font-mono text-[11px]`}>
        <div>
          <p className="font-sans text-[11px] text-muted-foreground">Publishable key</p>
          <p className="mt-1 truncate rounded-lg bg-[#F7F7F6] px-2.5 py-1.5 text-foreground dark:bg-background/50">pk_test_51Nq8aXz0L3mV</p>
        </div>
        <div>
          <p className="font-sans text-[11px] text-muted-foreground">Secret key</p>
          <p className="mt-1 truncate rounded-lg bg-[#F7F7F6] px-2.5 py-1.5 text-foreground dark:bg-background/50">sk_test_••••••••••••••••</p>
        </div>
      </div>
    ),
  },
  {
    id: "request",
    stepNumber: "03",
    title: "Send your first request",
    description: "One call creates a payment. Use the SDK for your language or plain HTTP, the response is the same.",
    icon: TerminalIcon,
    meta: "5 minutes",
    points: ["SDKs for Node, Python and Go", "Idempotency keys built in"],
    visual: (
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-zinc-900 p-4 font-mono text-[11px] leading-relaxed text-zinc-300 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.4)] sm:text-xs">
        <p><span className="text-emerald-400">$</span> curl https://api.acme.dev/v1/payments \</p>
        <p className="pl-4">-u sk_test_••••: \</p>
        <p className="pl-4">-d amount=4900 -d currency=usd</p>
        <p className="mt-2 text-zinc-500">{"{ \"id\": \"pay_1Nq8\", \"status\": \"succeeded\" }"}</p>
      </div>
    ),
  },
  {
    id: "live",
    stepNumber: "04",
    title: "Go live",
    description: "Swap in your live keys. Webhooks, receipts and payouts switch on together, with nothing to redeploy.",
    icon: RocketIcon,
    meta: "Same day",
    points: ["Payouts to your bank in 2 days", "Live dashboard and alerts"],
    visual: (
      <div className={`${MOCK} space-y-2.5`}>
        {["Webhooks verified", "Receipts enabled", "Payouts connected"].map((label) => (
          <div key={label} className="flex items-center justify-between text-sm text-foreground">
            {label}
            <span className="size-2 rounded-full bg-emerald-500" />
          </div>
        ))}
        <p className="rounded-full bg-emerald-500/10 py-1.5 text-center text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
          Live in production
        </p>
      </div>
    ),
  },
];

export default function ProcessStepperExample() {
  return (
    <ProcessStepper
      badgeText="How it works"
      title="Take your first payment in under ten minutes"
      highlightWord="ten minutes"
      subtitle="Four steps from sign-up to production. No sales call, no contract."
      steps={STEPS}
    />
  );
}
```

## About Shadcn Arc Process

**What it is.** Three process sections, each a separate component with its own layout. `ArcProcess` places `steps` on a rotating ring and hangs the open step's card from the apex. `ProcessTimeline` is a vertical list with a beam that fills as you scroll, and each step lights up when the beam reaches it. `ProcessStepper` is a row of progress bars above one panel with the copy, a checklist and a stage for a picture (`visual`); each step's content blurs in piece by piece. All three take the same step shape: `id`, `stepNumber`, `title`, `description`, `icon`, plus optional `meta` and `points`.

**How it is built.** Plain React and CSS with theme tokens, the Tray surface and the animated icon set, and no animation library. The accent comes from `themeColor` and falls back to your theme's primary. Under `prefers-reduced-motion` the arc stops easing, the timeline shows its end state and the stepper stops its timer and shows each step finished. The three share the heading and surfaces from `ui-process-kit`, which installs with each of them.

**When to use it.** Use `ArcProcess` for a bold, scroll-led "how we work" band on a landing page, `ProcessTimeline` for a roadmap or onboarding story with more text per step, and `ProcessStepper` for a product "how it works" with pictures. For a multi-step form, use [Wizard](https://avaraui.com/docs/nextjs/wizard).

## For AI agents

**When to use**

- A scroll-led, visual "our process" section with five or fewer milestones (`arc-process`)
- A roadmap or onboarding story with a deliverables checklist per stage (`process-timeline`)
- A product "how it works" with a screenshot or mock per step (`process-stepper`)

**When not to use**

- A form with steps and validation: use [Wizard](https://avaraui.com/docs/nextjs/wizard)
- A dated changelog or event history: use [Animated Timeline](https://avaraui.com/docs/nextjs/animated-timeline)

**Agent notes**

- Ask the user which look they want, then install only that item: `arc-process`, `process-timeline` or `process-stepper`. Each also installs `ui-process-kit` and `ui-animated-icons`.
- Import `ArcProcess` from `@/components/custom/blocks/ArcProcessBlock`, `ProcessTimeline` from `.../ProcessTimelineBlock`, `ProcessStepper` from `.../ProcessStepperBlock`. `steps` is required for the last two.
- Step icons must be animated icons from `@/components/custom/ui/animated-icons` (a Lucide icon also works). Keep titles under about 40 characters so they fit on a phone.
- `ArcProcess` is edge to edge and keeps only the upper half of its ring visible; give it the full width of the page. The other two centre themselves in a `max-w-3xl` or `max-w-5xl` column.

## Props Reference

### ArcProcess

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badgeText` | `string` | None | Small pill above the heading. |
| `title` | `string` | None | The heading. |
| `highlightWord` | `string` | None | A word inside `title` that gets the animated underline. |
| `highlightShape` | `"ribbon" \| "wave" \| "double" \| "curve"` | `"ribbon"` | Shape of the underline. |
| `subtitle` | `string` | None | Muted line under the heading. |
| `themeColor` | `string` | `theme primary` | Accent for strokes, nodes and checks. Accepts any CSS colour or a swatch name such as `indigo`. |
| `steps` | `ArcProcessStep[]` | `DEFAULT_ARC_STEPS` | Milestones around the ring. |
| `showControls` | `boolean` | `true` | Show the previous and next buttons and the step dots under the ring. Set `false` to hide them. |
| `autoPlay` | `boolean` | `false` | Advance on a timer while on screen. |
| `autoPlayInterval` | `number` | `5000` | Milliseconds per step. |

### ProcessTimeline

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badgeText` | `string` | None | Small pill above the heading. |
| `title` | `string` | None | The heading. |
| `highlightWord` | `string` | None | A word inside `title` that gets the animated underline. |
| `highlightShape` | `"ribbon" \| "wave" \| "double" \| "curve"` | `"ribbon"` | Shape of the underline. |
| `subtitle` | `string` | None | Muted line under the heading. |
| `themeColor` | `string` | `theme primary` | Accent for strokes, nodes and checks. Accepts any CSS colour or a swatch name such as `indigo`. |
| `steps` | `ProcessTimelineStep[]` | None | Required. Steps from top to bottom. |

### ProcessStepper

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badgeText` | `string` | None | Small pill above the heading. |
| `title` | `string` | None | The heading. |
| `highlightWord` | `string` | None | A word inside `title` that gets the animated underline. |
| `highlightShape` | `"ribbon" \| "wave" \| "double" \| "curve"` | `"ribbon"` | Shape of the underline. |
| `subtitle` | `string` | None | Muted line under the heading. |
| `themeColor` | `string` | `theme primary` | Accent for strokes, nodes and checks. Accepts any CSS colour or a swatch name such as `indigo`. |
| `steps` | `ProcessStepperStep[]` | None | Required. |
| `defaultStep` | `number` | `0` | Index of the step shown first. |
| `showNext` | `boolean` | `true` | Show the Next step button under the checklist. |
| `autoPlay` | `boolean` | `true` | Open the next step when the bar is full. |
| `autoPlayInterval` | `number` | `6000` | Milliseconds each step stays open. |

### Step

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | None | Stable key. |
| `stepNumber` | `string` | None | Label such as `"01"`. |
| `title` | `string` | None | Step heading. |
| `description` | `string` | None | One or two sentences. |
| `icon` | `ProcessIcon` | None | An animated icon from `ui-animated-icons` or any Lucide icon. |
| `meta` | `string` | None | Timing or owner chip, such as `"Week 1"`. |
| `points` | `string[]` | None | Checklist (Process Timeline and Process Stepper). |
| `visual` | `ReactNode` | None | Picture for the stage beside the text (Process Stepper). Without it the step icon is shown. |

## Works with other components

- Put a [Accordion](https://avaraui.com/docs/nextjs/accordion) FAQ under any of these three to answer the questions the process raises.
- Pair `ProcessStepper` with [Pricing](https://avaraui.com/docs/nextjs/pricing) so "how it works" leads straight into the plans.
- For a step-by-step form rather than a marketing section, use [Wizard](https://avaraui.com/docs/nextjs/wizard).

## Which process section do I install?

Install `arc-process` for a bold scroll-led band, `process-timeline` for a vertical story with checklists, and `process-stepper` when each step has a picture. Each is its own registry item and adds `ui-process-kit`.

## How do I move the arc without a mouse?

Focus the ring and press the arrow keys, Home or End, or use the previous and next buttons and the dots under it. The current step is announced to screen readers through a polite live region.

## Does the Process Timeline need scrolling to work?

It follows the page scroll. When the whole list is on screen at once, such as a short list or a preview frame, the steps light up one after another instead.

## How do I stop the Process Stepper from auto-playing?

Pass `autoPlay={false}`. It also stops by itself under `prefers-reduced-motion`, and pauses on hover, on focus and while the section is off screen.

## Can I use my own icons and pictures?

Yes. `icon` takes any component that accepts `className`, so Lucide icons work, and `visual` on a Process Stepper step takes any React node, such as an image or a small mock.

---

Live previews and every example: https://avaraui.com/docs/nextjs/arc-process
