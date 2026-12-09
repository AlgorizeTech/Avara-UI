---
title: "Shadcn Toggle Group"
description: "Shadcn Toggle Group. A set of toggle buttons for one choice or many (`ToggleGroup`, `ToggleGroupItem`), in `segmented`."
url: https://avaraui.com/docs/nextjs/toggle-group
---

# Shadcn Toggle Group

A set of toggle buttons for one choice or many (`ToggleGroup`, `ToggleGroupItem`), in `segmented`, `solid` and `chips` looks with a gliding pill and logo support.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/toggle-group.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/toggle-group
```

## Alignment

Text alignment in an editor. A single group keeps exactly one choice and the paragraph follows it.

- Default `type="single"` keeps one item pressed. The pill glides to it and the arrow keys move and choose.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { AlignCenterIcon, AlignJustifyIcon, AlignLeftIcon, AlignRightIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const ALIGN_CLASS: Record<string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
};

export default function TextAlignment() {
  const [align, setAlign] = useState("left");

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-xs flex-col items-center gap-4">
        <ToggleGroup type="single" value={align} onValueChange={setAlign} aria-label="Text alignment">
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeftIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenterIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRightIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="justify" aria-label="Justify">
            <AlignJustifyIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <p className={`w-full text-sm leading-6 text-muted-foreground ${ALIGN_CLASS[align]}`}>
          Great interfaces feel calm. Every change eases in, settles slowly and never snaps, so the whole page reads as one soft surface.
        </p>
      </div>
    </div>
  );
}
```

## Formatting

Bold, italic and underline in an editor toolbar. Each pressed item lifts on its own.

- Set `type="multiple"` and pass `value` as a string array.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

export default function TextFormatting() {
  const [format, setFormat] = useState<string[]>(["bold"]);

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-xs flex-col items-center gap-4">
        <ToggleGroup type="multiple" value={format} onValueChange={setFormat} aria-label="Text formatting">
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <p
          className={[
            "text-base text-foreground",
            format.includes("bold") && "font-bold",
            format.includes("italic") && "italic",
            format.includes("underline") && "underline",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          Ship it on Friday.
        </p>
      </div>
    </div>
  );
}
```

## Reporting period

A Day, Week, Month switch on an analytics card. The numbers blur in when the period changes.

- Use `size="sm"` inside a card header, so the switch stays compact on phones.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { useSwapBlur } from "@/lib/animate";
import { useRef, useState } from "react";

const STATS = {
  day: { label: "Today", visitors: "1,284", change: "+4.2%" },
  week: { label: "This week", visitors: "9,310", change: "+11.8%" },
  month: { label: "This month", visitors: "38,904", change: "+23.5%" },
};

type Range = keyof typeof STATS;

export default function VisitorsCard() {
  const [range, setRange] = useState<Range>("week");
  const panel = useRef<HTMLDivElement>(null);
  useSwapBlur(panel, range);

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-sm flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-foreground">Visitors</p>
          <ToggleGroup
            size="sm"
            value={range}
            onValueChange={(next) => setRange(next as Range)}
            aria-label="Reporting period"
          >
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
            <ToggleGroupItem value="month">Month</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div ref={panel}>
          <p data-swap className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {STATS[range].visitors}
          </p>
          <p data-swap className="mt-1 text-xs text-muted-foreground">
            {STATS[range].label} ·{" "}
            <span className="text-emerald-600 dark:text-emerald-400">{STATS[range].change}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
```

## Billing

A pricing toggle with an accent pill. The price blurs to the new plan.

- Use `variant="solid"` for the one choice that drives the page. It follows `color`.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { useSwapBlur } from "@/lib/animate";
import { useRef, useState } from "react";

const PRICES = {
  monthly: { amount: "$24", note: "Billed monthly. Cancel any time." },
  yearly: { amount: "$19", note: "Billed $228 once a year." },
};

type Billing = keyof typeof PRICES;

export default function BillingSwitch() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const panel = useRef<HTMLDivElement>(null);
  useSwapBlur(panel, billing);

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-xs flex-col items-center gap-5">
        <ToggleGroup
          variant="solid"
          value={billing}
          onValueChange={(next) => setBilling(next as Billing)}
          aria-label="Billing period"
        >
          <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
          <ToggleGroupItem value="yearly">Yearly · save 20%</ToggleGroupItem>
        </ToggleGroup>
        <div ref={panel} className="text-center">
          <p data-swap className="text-4xl font-semibold tracking-tight text-foreground">
            {PRICES[billing].amount}
            <span className="text-sm font-normal text-muted-foreground"> /month</span>
          </p>
          <p data-swap className="mt-1 text-xs text-muted-foreground">
            {PRICES[billing].note}
          </p>
        </div>
      </div>
    </div>
  );
}
```

## Checkout

A payment method picker with a logo per chip. Chips wrap on small screens.

- Use `variant="chips"` for separate chips. Logos stay grey until chosen.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useState } from "react";

const NOTES: Record<string, string> = {
  visa: "Charged instantly to your Visa card.",
  mastercard: "Charged instantly to your Mastercard.",
  paypal: "You will confirm the payment in PayPal.",
  bank: "Bank transfers can take 1 to 2 business days.",
};

export default function PaymentMethod() {
  const [method, setMethod] = useState("visa");

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-md flex-col gap-3">
        <p className="text-sm font-medium text-foreground">Pay with</p>
        <ToggleGroup variant="chips" value={method} onValueChange={setMethod} aria-label="Payment method">
          <ToggleGroupItem value="visa">
            <BrandMark name="visa" />
            Visa
          </ToggleGroupItem>
          <ToggleGroupItem value="mastercard">
            <BrandMark name="mastercard" />
            Mastercard
          </ToggleGroupItem>
          <ToggleGroupItem value="paypal">
            <BrandMark name="paypal" />
            PayPal
          </ToggleGroupItem>
          <ToggleGroupItem value="bank">
            <BrandMark name="bank" />
            Bank
          </ToggleGroupItem>
        </ToggleGroup>
        <p className="text-xs text-muted-foreground">{NOTES[method]}</p>
      </div>
    </div>
  );
}
```

## Stack picker

An onboarding question where people pick everything that applies.

- `type="multiple"` with `variant="chips"` suits pick-many questions.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useState } from "react";

export default function StackPicker() {
  const [stack, setStack] = useState<string[]>(["react", "typescript"]);

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-md flex-col gap-3">
        <p className="text-sm font-medium text-foreground">What are you building with?</p>
        <ToggleGroup type="multiple" variant="chips" value={stack} onValueChange={setStack} aria-label="Tech stack">
          <ToggleGroupItem value="react">
            <BrandMark name="react" />
            React
          </ToggleGroupItem>
          <ToggleGroupItem value="nextjs">
            <BrandMark name="nextjs" />
            Next.js
          </ToggleGroupItem>
          <ToggleGroupItem value="vite">
            <BrandMark name="vite" />
            Vite
          </ToggleGroupItem>
          <ToggleGroupItem value="vue">
            <BrandMark name="vue" />
            Vue
          </ToggleGroupItem>
          <ToggleGroupItem value="typescript">
            <BrandMark name="typescript" />
            TypeScript
          </ToggleGroupItem>
          <ToggleGroupItem value="tailwind">
            <BrandMark name="tailwind" />
            Tailwind
          </ToggleGroupItem>
        </ToggleGroup>
        <p className="text-xs text-muted-foreground">{stack.length} selected</p>
      </div>
    </div>
  );
}
```

## Sizes

Three heights, with smaller text on phones.

- Use `size` to set the track height.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";

export default function GroupSizes() {

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex flex-col items-center gap-4">
        <ToggleGroup size="sm" defaultValue="week" aria-label="Small">
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup size="md" defaultValue="week" aria-label="Medium">
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup size="lg" defaultValue="week" aria-label="Large">
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
}
```

## Disabled

A locked group, such as a plan set by an admin.

- Set `disabled` on the group to lock every item.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function LockedPlan() {

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-sm flex-col items-center gap-3">
        <ToggleGroup defaultValue="pro" disabled aria-label="Plan">
          <ToggleGroupItem value="starter">
            <BrandMark name="starter" />
            Starter
          </ToggleGroupItem>
          <ToggleGroupItem value="pro">
            <BrandMark name="pro" />
            Pro
          </ToggleGroupItem>
          <ToggleGroupItem value="team">
            <BrandMark name="team" />
            Team
          </ToggleGroupItem>
        </ToggleGroup>
        <p className="text-center text-xs text-muted-foreground">Your plan is managed by your workspace admin.</p>
      </div>
    </div>
  );
}
```

## About Shadcn Toggle Group

**What it is.** A set of toggle buttons for one choice or many, with three skins: a well track with a gliding pill, the same track with an accent pill, and separate chips.

**How it is built.** One DOM structure with a lookup table per skin. The pressed pill is measured from the item and slides with a Soft settle transition, blurring slightly in flight. A second, fainter pill follows the pointer through `useHoverPill`. No animation library, theme tokens only, and `prefers-reduced-motion` shows the end state.

**When to use it.** Billing periods, plan pickers, view switches and filter bars where every option should stay visible. Logos in the items make pickers (payment, stack, plan) read at a glance. For switching between panels of content, use [Vertical Tabs](https://avaraui.com/docs/nextjs/vertical-tabs).

## For AI agents

**When to use**

- View switches, billing periods and plan pickers with 2 to 6 options
- Pick-many filter bars and logo pickers (`type="multiple"`, `variant="chips"`)

**When not to use**

- Panels of content under the control: use [Vertical Tabs](https://avaraui.com/docs/nextjs/vertical-tabs)
- One independent on/off control: use [Toggle](https://avaraui.com/docs/nextjs/toggle)

**Agent notes**

- Import `{ ToggleGroup, ToggleGroupItem }` from `@/components/custom/blocks/ToggleGroupBlock`; logos come from `@/components/custom/ui/brand-marks`.
- The old `default`, `outline` and `ghost` variants are gone. Use `segmented` (default), `solid` or `chips`; ask the user which look they want.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/toggle-group

**When to use it.** A set of toggle buttons for one choice or many, in three looks: a well track with a gliding pill, the same track with an accent pill, and separate chips.

**Gotchas:**

- All three are looks of the one `toggle-group` item: install it once and set `variant` from the index.
- Single or multiple selection is the `type` prop (`multiple` takes a string array as `value`), and `size` and `disabled` are props on any look.
- `color` only styles `solid` and `chips`; `segmented` follows the house tab look.

### The 3 variants

1. **Segmented** (`segmented`): A well track with one card pill that glides to the pressed item and a fainter pill that follows the pointer.
   - Live: https://avaraui.com/view/toggle-group/segmented
   - Best for: a view switch or plan picker with 2 to 5 options
   - Avoid if: the options are many and need to wrap
   - Traits: default look, sliding pill, logos stay grey until chosen
   - Install: `npx shadcn@latest add @avara-ui/toggle-group`
   - Docs: https://avaraui.com/docs/nextjs/toggle-group#alignment
2. **Solid** (`solid`): The same track with an accent-filled pill.
   - Live: https://avaraui.com/view/toggle-group/solid
   - Best for: a primary choice such as billing period
   - Avoid if: you want a neutral look
   - Traits: accent pill, follows color
   - Install: `npx shadcn@latest add @avara-ui/toggle-group`
   - Set these props: `{"variant":"solid"}`
   - Docs: https://avaraui.com/docs/nextjs/toggle-group#billing
3. **Chips** (`chips`): Separate soft chips that wrap on small screens; pressed chips take a tint.
   - Live: https://avaraui.com/view/toggle-group/chips
   - Best for: pick-many filters; logo pickers for stack or payment
   - Avoid if: you need one gliding highlight
   - Traits: no track, wraps, tinted when pressed
   - Install: `npx shadcn@latest add @avara-ui/toggle-group`
   - Set these props: `{"variant":"chips"}`
   - Docs: https://avaraui.com/docs/nextjs/toggle-group#checkout

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ToggleGroup` `type` | `"single" \| "multiple"` | `"single"` | Radio behaviour or checkbox behaviour. Sets the type of `value`. |
| `ToggleGroup` `value / defaultValue` | `string \| string[]` | `undefined` | Controlled or starting choice. A string for single, an array for multiple. |
| `ToggleGroup` `onValueChange` | `(value) => void` | `undefined` | Called with the new string or array. |
| `ToggleGroup` `variant` | `"segmented" \| "solid" \| "chips"` | `"segmented"` | Skin of the same group: sliding card pill, sliding accent pill, or separate chips. |
| `ToggleGroup` `size` | `"sm" \| "md" \| "lg"` | `"md"` | Track height. Item text is smaller on phones. |
| `ToggleGroup` `color` | `string` | `"primary"` | Accent for `solid` and `chips`: primary, indigo, rose, emerald, zinc or a hex. `segmented` ignores it. |
| `ToggleGroup` `disabled` | `boolean` | `false` | Locks every item. |
| `ToggleGroup` `deselectable` | `boolean` | `false` | Single only: a click on the pressed item clears the choice (`""`). |
| `ToggleGroup` `intro` | `boolean` | `true` | Blurs the items in one by one on first mount. |
| `ToggleGroupItem` `value` | `string` | `required` | Identifier. Also the key in `value`. |
| `ToggleGroupItem` `disabled` | `boolean` | `false` | Locks one item. |

## Works with other components

- Use [Toggle](https://avaraui.com/docs/nextjs/toggle) when a control is independent rather than part of a set.
- Pick [Vertical Tabs](https://avaraui.com/docs/nextjs/vertical-tabs) when the choice swaps a panel of content.
- Pair `chips` with [Popover](https://avaraui.com/docs/nextjs/popover) for compact filter menus.

## How do I build a single-select segmented control in React?

Render `ToggleGroup` with `type="single"`, pass `value` and `onValueChange`, and add `ToggleGroupItem` children. One pill glides to the pressed item over 700 ms, and a clicked item stays chosen unless you set `deselectable`.

## Why does type="multiple" take a string array?

Each pressed item is one entry in `value`, and `onValueChange` receives the new array. In this mode every pressed item draws its own background instead of sharing one sliding pill.

## Which variant should I pick?

`segmented` is the house tab look and ignores `color`. `solid` fills the pill with the accent. `chips` drops the track and wraps onto new lines on narrow screens, so it suits logo pickers.

## How do I add a logo to an item?

Put a `BrandMark` (or any SVG) as the first child of `ToggleGroupItem`. Direct-child SVGs are sized `size-4` and stay grey and faded until their item is pressed.

## Does it work with the keyboard?

Yes. A single group is a `radiogroup`: the arrow keys, Home and End move focus and choose, and only the chosen item is in the tab order. A multiple group is a `group` of `aria-pressed` buttons, and the arrows move focus only.

---

Live previews and every example: https://avaraui.com/docs/nextjs/toggle-group
