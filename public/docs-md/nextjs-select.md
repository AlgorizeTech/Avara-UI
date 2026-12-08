---
title: "Shadcn Select"
description: "A soft, animated select with logo rows, search, groups and multi-select chips. Free shadcn/ui Select component for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/select
---

# Shadcn Select

A soft, animated select with logo rows, search, groups and multi-select chips.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/select.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/select
```

## Select

A lifted trigger with a logo and a muted line under each option.

- Give each option a `leading` logo and a `description`; the trigger shows the chosen one.

```tsx
"use client";

import { useState } from "react";
import { SelectBlock } from "@/components/custom/blocks/SelectBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function PaymentSelect() {
  const [method, setMethod] = useState("visa");

  return (
    <SelectBlock
      label="Payment method"
      helperText="You can change this any time."
      value={method}
      onChange={setMethod}
      options={[
        { label: "Visa", value: "visa", description: "•••• 4242 · Expires 08/27", leading: <BrandMark name="visa" /> },
        { label: "Mastercard", value: "mastercard", description: "•••• 5100 · Expires 11/26", leading: <BrandMark name="mastercard" /> },
        { label: "PayPal", value: "paypal", description: "alex@studio.co", leading: <BrandMark name="paypal" /> },
        { label: "Bank transfer", value: "bank", description: "ACH · 2 to 3 business days", leading: <BrandMark name="bank" /> },
      ]}
    />
  );
}
```

## Searchable

A filter box and group headings for long lists.

- Set `searchable` and add a `group` to options to get headings.

```tsx
"use client";

import { useState } from "react";
import { SelectBlock } from "@/components/custom/blocks/SelectBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function StackSelect() {
  const [tool, setTool] = useState("");

  return (
    <SelectBlock
      searchable
      label="Framework"
      placeholder="Search your stack"
      value={tool}
      onChange={setTool}
      options={[
        { label: "React", value: "react", group: "Frameworks", leading: <BrandMark name="react" /> },
        { label: "Next.js", value: "nextjs", group: "Frameworks", leading: <BrandMark name="nextjs" /> },
        { label: "Vue", value: "vue", group: "Frameworks", leading: <BrandMark name="vue" /> },
        { label: "Vite", value: "vite", group: "Tooling", leading: <BrandMark name="vite" /> },
        { label: "Tailwind CSS", value: "tailwind", group: "Tooling", leading: <BrandMark name="tailwind" /> },
        { label: "TypeScript", value: "typescript", group: "Tooling", leading: <BrandMark name="typescript" /> },
      ]}
    />
  );
}
```

## Multiple

Chips stay on one line; the rest fold into a +N with a hover card.

- Set `multiple` and hold a `string[]`. Chips that do not fit fold into a `+N`.

```tsx
"use client";

import { useState } from "react";
import { SelectBlock } from "@/components/custom/blocks/SelectBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function ToolsSelect() {
  const [tools, setTools] = useState<string[]>(["react", "nextjs", "vue", "vite", "tailwind"]);

  return (
    <SelectBlock
      multiple
      label="Your stack"
      placeholder="Add tools"
      value={tools}
      onChange={setTools}
      options={[
        { label: "React", value: "react", leading: <BrandMark name="react" /> },
        { label: "Next.js", value: "nextjs", leading: <BrandMark name="nextjs" /> },
        { label: "Vue", value: "vue", leading: <BrandMark name="vue" /> },
        { label: "Vite", value: "vite", leading: <BrandMark name="vite" /> },
        { label: "Tailwind CSS", value: "tailwind", leading: <BrandMark name="tailwind" /> },
        { label: "TypeScript", value: "typescript", leading: <BrandMark name="typescript" /> },
      ]}
    />
  );
}
```

## In a card

A gray well for fields that sit inside a card or form.

- Use `variant="well"` inside a white card.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";
import { SelectBlock } from "@/components/custom/blocks/SelectBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { CheckIcon } from "@/components/custom/ui/animated-icons";
import { blurIn } from "@/lib/animate";
import { cn } from "@/lib/utils";

const plans = [
  { label: "Starter", value: "starter", description: "For side projects · Free", leading: <BrandMark name="starter" /> },
  { label: "Pro", value: "pro", description: "For growing teams · $12 per seat", leading: <BrandMark name="pro" /> },
  { label: "Team", value: "team", description: "SSO and audit logs · $24 per seat", leading: <BrandMark name="team" /> },
];

function Upgraded({ plan, onBack }: { plan: string; onBack: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) blurIn(Array.from(ref.current.querySelectorAll<HTMLElement>("[data-part]")), 70, 0, 1.7);
  }, []);

  return (
    <div ref={ref} className="flex flex-col items-center py-4 text-center">
      <span
        data-part
        className="relative mb-4 grid size-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-emerald-500/20 [animation-iteration-count:2] motion-reduce:animate-none"
        />
        <CheckIcon animateOnMount className="relative size-7" />
      </span>
      <p data-part className="text-base font-semibold">You are on {plan}</p>
      <p data-part className="mt-1 max-w-[16rem] text-sm text-muted-foreground">
        Your workspace has been upgraded. A receipt is on its way to your inbox.
      </p>
      <button
        data-part
        type="button"
        onClick={onBack}
        className="mt-5 h-10 cursor-pointer rounded-full bg-[#F7F7F6] px-5 text-sm font-medium transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70"
      >
        Back
      </button>
    </div>
  );
}

function PlanCard() {
  const [plan, setPlan] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="rounded-[1.75rem] bg-card p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60">
      {done ? (
        <Upgraded plan={plans.find((p) => p.value === plan)?.label ?? ""} onBack={() => { setDone(false); setPlan(""); }} />
      ) : (
        <>
          <p className="mb-4 text-sm font-medium">Upgrade your workspace</p>
          <SelectBlock
            variant="well"
            label="Plan"
            placeholder="Choose a plan"
            value={plan}
            onChange={setPlan}
            options={plans}
          />
          <div
            inert={!plan}
            className={cn(
              "grid transition-[grid-template-rows,opacity,filter,margin] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              plan ? "mt-4 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0 blur-[6px]",
            )}
          >
            <div className="-m-1 min-h-0 overflow-hidden p-1">
              <LiquidFillButton
                className="w-full"
                loadingText="Upgrading…"
                doneText="Upgraded"
                holdMs={700}
                action={() => new Promise((resolve) => setTimeout(resolve, 1400))}
                onDone={() => setDone(true)}
              >
                Proceed
              </LiquidFillButton>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function PlanCardExample() {
  return <PlanCard />;
}
```

## Error and disabled

The error clears once a method is chosen, and the plan field unlocks.

- Pass `error` while a value is missing, and `disabled` to hold a dependent field.

```tsx
"use client";

import { useState } from "react";
import { SelectBlock } from "@/components/custom/blocks/SelectBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

const plans = [
  { label: "Starter", value: "starter", description: "For side projects · Free", leading: <BrandMark name="starter" /> },
  { label: "Pro", value: "pro", description: "For growing teams · $12 per seat", leading: <BrandMark name="pro" /> },
  { label: "Team", value: "team", description: "SSO and audit logs · $24 per seat", leading: <BrandMark name="team" /> },
];

function SelectStates() {
  const [method, setMethod] = useState("");
  const [plan, setPlan] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <SelectBlock
        label="Payment method"
        value={method}
        onChange={setMethod}
        error={method ? undefined : "Choose a payment method to continue."}
        options={[
          { label: "Visa", value: "visa", leading: <BrandMark name="visa" /> },
          { label: "PayPal", value: "paypal", leading: <BrandMark name="paypal" /> },
        ]}
      />
      <SelectBlock
        label="Plan"
        placeholder={method ? "Choose a plan" : "Pick a payment method first"}
        disabled={!method}
        value={plan}
        onChange={setPlan}
        options={plans}
      />
    </div>
  );
}

export default function SelectStatesExample() {
  return <SelectStates />;
}
```

## About Shadcn Select

**What it is.** `SelectBlock` is a custom select that replaces the native `<select>`: one trigger, one popover of rich rows (logo, label, description, check), with optional search, group headings and multi-select chips.

**How it is built.** Plain React and Tailwind on theme tokens, with the Web Animations API for motion and the shared `useHoverPill` hook for the sliding highlight. The panel blurs in and its rows arrive one after another; reduced motion shows the end state. The logos in the examples come from the `brand-marks` item.

**When to use it.** Use it when a user picks one or more values from a known list. A `size` of `sm` suits toolbars and dense forms. For free text with suggestions, use [Input](https://avaraui.com/docs/nextjs/input).

## For AI agents

**When to use**

- A form field that picks one or several values from a list, with logos, descriptions, groups or search.
- A pill-style picker inside a card, dialog or toolbar.

**When not to use**

- Free-text entry with suggestions: use [Input](https://avaraui.com/docs/nextjs/input).
- A command-style menu: use [Command Palette](https://avaraui.com/docs/nextjs/command-palette).

**Agent notes**

- Named export: `import { SelectBlock, type SelectOption } from "@/components/custom/blocks/SelectBlock"`. `options` is `{ label, value, description?, leading?, group?, disabled? }[]`. Pass a `BrandMark` or any node as `leading`.
- Controlled with `value` and `onChange`, or uncontrolled with `defaultValue`. Ask the user which skin they need: `default` on a page or `well` inside a card.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/select

**When to use it.** A soft, animated select that replaces the native `<select>`: rich rows with logos and descriptions, optional search, groups and one-line multi-select chips, in two skins.

**When to use something else:**

- [Input](https://avaraui.com/docs/nextjs/input): for free-text entry rather than choosing from a list.

**Gotchas:**

- Both are skins of the one `select` item: install it once and set `variant` from the index.
- Searchable, multiple and size (`sm`, `md`, `lg`) are props on every skin.

### The 2 variants

1. **Lifted** (`default`): A white trigger lit by a soft shadow.
   - Live: https://avaraui.com/view/select/default
   - Best for: a standalone field on a page or stage
   - Avoid if: it sits inside a white card (use the well skin)
   - Traits: card surface, soft shadow
   - Install: `npx shadcn@latest add @avara-ui/select`
   - Docs: https://avaraui.com/docs/nextjs/select#select
2. **Well** (`well`): A soft gray well for fields inside a card or form.
   - Live: https://avaraui.com/view/select/well
   - Best for: forms, dialogs and toolbars on a white card
   - Avoid if: it sits directly on the page ground
   - Traits: gray well, no border
   - Install: `npx shadcn@latest add @avara-ui/select`
   - Set these props: `{"variant":"well"}`
   - Docs: https://avaraui.com/docs/nextjs/select#in-a-card

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SelectOption[]` | Required | `{ label, value, description?, leading?, group?, disabled? }`. `leading` is any node, drawn on a small tile. |
| `value` / `defaultValue` | `string \| string[]` | `undefined` | Controlled or initial value. An array when `multiple` is set. |
| `onChange` | `(value) => void` | `undefined` | Gets a `string`, or a `string[]` with `multiple`. |
| `multiple` | `boolean` | `false` | Picks several options and shows them as removable chips. |
| `searchable` | `boolean` | `false` | Adds a filter box. Enter picks the first match. |
| `variant` | `"default" \| "well"` | `"default"` | The skin of the trigger and panel. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height, text and logo size. |
| `label`, `helperText`, `error` | `string` | `undefined` | Text around the field. `error` replaces the helper text. |
| `placeholder` | `string` | `"Select an option"` | Shown while nothing is chosen. |
| `disabled` | `boolean` | `false` | Fades the field and blocks input. |
| `name` | `string` | `undefined` | Renders hidden inputs so a native form posts the value. |

## Works with other components

- Pair it with [Input](https://avaraui.com/docs/nextjs/input) and [Form](https://avaraui.com/docs/nextjs/form) so fields share heights; use `variant="well"` inside a form card.
- Place it inside [Dialog](https://avaraui.com/docs/nextjs/dialog) filter panels.
- Use [Tabs](https://avaraui.com/docs/nextjs/vertical-tabs) when the choices swap a panel instead of setting a value.

## How do I add logos to the options?

Pass any node as `leading` on an option, such as `<BrandMark name="visa" />` from `@/components/custom/ui/brand-marks` or your own `<img>`. It is drawn on a small tile in the trigger, the rows and the chips.

## How do I select several values?

Set `multiple`, hold a `string[]` and handle it in `onChange`. Chosen options appear as chips on one line, each with a remove button. Chips that do not fit fold into a `+N` whose hover card lists them. The panel stays open until you close it.

## How does keyboard use work?

The trigger opens with Enter, Space or the arrow keys. Arrows, Home and End move between rows, typing jumps to a match, Enter or Space picks, and Escape closes and returns focus to the trigger.

## Which way does the menu open?

It opens below the field and flips above when there is no room, measuring the nearest clipping ancestor such as a dialog, not only the viewport.

## What replaced `color` and the old variants?

The select reads your theme tokens, so `color` is gone. `variant` is now `default` or `well`, and `inputSize` is `size`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/select
