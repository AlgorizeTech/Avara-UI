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

## Segmented

The house switch: one card pill glides to the pressed item, and a fainter pill follows the pointer. Logos stay grey until chosen.

- Default `variant="segmented"` is a well track with one sliding pill. Arrow keys move and choose.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useState } from "react";

export default function PlanSwitch() {
  const [plan, setPlan] = useState("pro");

  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <ToggleGroup type="single" value={plan} onValueChange={setPlan} aria-label="Plan">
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
    </div>
  );
}
```

## Solid

The same track with an accent-filled pill, for a primary choice such as billing period.

- Use `variant="solid"` for an accent pill. It follows `color`.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { useState } from "react";

export default function BillingSwitch() {
  const [billing, setBilling] = useState("yearly");

  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <ToggleGroup
        type="single"
        variant="solid"
        value={billing}
        onValueChange={setBilling}
        aria-label="Billing period"
      >
        <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
        <ToggleGroupItem value="yearly">Yearly · save 20%</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
```

## Chips

Separate soft chips that wrap on small screens. Pressed chips take a tint.

- Use `variant="chips"` with `type="multiple"` for pick-many sets.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useState } from "react";

export default function StackPicker() {
  const [stack, setStack] = useState<string[]>(["react", "typescript"]);

  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <ToggleGroup
        type="multiple"
        variant="chips"
        value={stack}
        onValueChange={setStack}
        aria-label="Tech stack"
        className="justify-center"
      >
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
    </div>
  );
}
```

## Payment

Chips with a single choice, one logo each.

- `type="single"` keeps one chip pressed; `value` is a string.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useState } from "react";

export default function PaymentMethod() {
  const [card, setCard] = useState("visa");

  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <ToggleGroup
        type="single"
        variant="chips"
        value={card}
        onValueChange={setCard}
        aria-label="Payment method"
        className="justify-center"
      >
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
import { useState } from "react";

export default function GroupSizes() {
  const [level, setLevel] = useState("md");

  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <div className="flex flex-col items-center gap-4">
        {(["sm", "md", "lg"] as const).map((s) => (
          <ToggleGroup key={s} size={s} value={level} onValueChange={setLevel} aria-label={`Size ${s}`}>
            <ToggleGroupItem value="sm">Small</ToggleGroupItem>
            <ToggleGroupItem value="md">Medium</ToggleGroupItem>
            <ToggleGroupItem value="lg">Large</ToggleGroupItem>
          </ToggleGroup>
        ))}
      </div>
    </div>
  );
}
```

## Multiple

A segmented track where every pressed item lifts on its own.

- Set `type="multiple"` and pass `value` as a string array.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { useState } from "react";

export default function PlanFilters() {
  const [tags, setTags] = useState<string[]>(["free"]);

  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <ToggleGroup type="multiple" value={tags} onValueChange={setTags} aria-label="Plan filters">
        <ToggleGroupItem value="free">Free</ToggleGroupItem>
        <ToggleGroupItem value="paid">Paid</ToggleGroupItem>
        <ToggleGroupItem value="beta">Beta</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
```

## Disabled

Lock the whole group at once.

- Set `disabled` on the group to lock every item.

```tsx
"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function LockedPlan() {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <ToggleGroup type="single" defaultValue="pro" disabled aria-label="Plan (locked)">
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
   - Docs: https://avaraui.com/docs/nextjs/toggle-group#segmented
2. **Solid** (`solid`): The same track with an accent-filled pill.
   - Live: https://avaraui.com/view/toggle-group/solid
   - Best for: a primary choice such as billing period
   - Avoid if: you want a neutral look
   - Traits: accent pill, follows color
   - Install: `npx shadcn@latest add @avara-ui/toggle-group`
   - Set these props: `{"variant":"solid"}`
   - Docs: https://avaraui.com/docs/nextjs/toggle-group#solid
3. **Chips** (`chips`): Separate soft chips that wrap on small screens; pressed chips take a tint.
   - Live: https://avaraui.com/view/toggle-group/chips
   - Best for: pick-many filters; logo pickers for stack or payment
   - Avoid if: you need one gliding highlight
   - Traits: no track, wraps, tinted when pressed
   - Install: `npx shadcn@latest add @avara-ui/toggle-group`
   - Set these props: `{"variant":"chips"}`
   - Docs: https://avaraui.com/docs/nextjs/toggle-group#chips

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
