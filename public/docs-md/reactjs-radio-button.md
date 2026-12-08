---
title: "Radio Button"
description: "Shadcn Radio Button. A calm, animated radio button group in list, grid and inline layouts, with logo marks."
url: https://avaraui.com/docs/nextjs/radio-button
---

# Radio Button

A calm, soft radio group (`RadioButtonGroup`) in three layouts, where one selection shape slides to the chosen option.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/radio-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/radio-button
```

## Plans

A tray of rows with a mark, price and a round check. One soft well slides to the chosen row.

- Use `layout="list"` for rows in one tray, with a well that slides to the selection.

```tsx
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";

const PLANS = [
  { value: "starter", label: "Starter", logo: "starter", description: "For side projects and quick experiments.", meta: "$0", metaNote: "forever" },
  { value: "pro", label: "Pro", logo: "pro", badge: "Popular", description: "For teams shipping every week.", meta: "$24", metaNote: "per month" },
  { value: "team", label: "Team", logo: "team", description: "Roles, audit log and priority support.", meta: "$59", metaNote: "per month" },
];

export default function RadioPlansExample() {
  return (
    <RadioButtonGroup
      label="Choose a plan"
      description="You can change it at any time."
      options={PLANS}
      defaultValue="pro"
    />
  );
}
```

## Payment methods

Card and wallet logos on white chips, with the description under each name.

```tsx
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";

const PAYMENT = [
  { value: "visa", label: "Visa ending 4242", logo: "visa", description: "Expires 08/28" },
  { value: "mastercard", label: "Mastercard ending 8304", logo: "mastercard", description: "Expires 11/27" },
  { value: "paypal", label: "PayPal", logo: "paypal", description: "Pay with your balance" },
  { value: "bank", label: "Bank transfer", logo: "bank", description: "Arrives in 2 to 3 business days" },
];

export default function RadioPaymentExample() {
  return <RadioButtonGroup label="Payment method" options={PAYMENT} defaultValue="visa" />;
}
```

## Grid

Separate tiles that keep their own surface. A soft ring slides from tile to tile.

- Use `layout="grid"` for tiles in two or three columns, with a ring that slides to the selection.

```tsx
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";

const STACK = [
  { value: "react", label: "React", logo: "react", description: "Component-driven UI." },
  { value: "nextjs", label: "Next.js", logo: "nextjs", description: "Server components and routing." },
  { value: "vite", label: "Vite", logo: "vite", description: "An instant dev server." },
  { value: "vue", label: "Vue", logo: "vue", description: "The progressive framework." },
];

export default function RadioGridExample() {
  return (
    <RadioButtonGroup
      layout="grid"
      columns={2}
      label="Pick your stack"
      options={STACK}
      defaultValue="nextjs"
    />
  );
}
```

## Inline

A compact switch on a well track with one pill that glides to the chosen logo.

- Use `layout="inline"` for a compact switch with labels and small marks only.

```tsx
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";

const CARDS = [
  { value: "visa", label: "Visa", logo: "visa" },
  { value: "mastercard", label: "Mastercard", logo: "mastercard" },
  { value: "paypal", label: "PayPal", logo: "paypal" },
];

export default function RadioInlineExample() {
  return <RadioButtonGroup layout="inline" label="Pay with" options={CARDS} defaultValue="mastercard" />;
}
```

## Controlled

Pass value and onValueChange to own the selection, here with a live readout.

```tsx
import { useState } from "react";
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";

const PLANS = [
  { value: "starter", label: "Starter", logo: "starter", description: "For side projects and quick experiments.", meta: "$0", metaNote: "forever" },
  { value: "pro", label: "Pro", logo: "pro", badge: "Popular", description: "For teams shipping every week.", meta: "$24", metaNote: "per month" },
  { value: "team", label: "Team", logo: "team", description: "Roles, audit log and priority support.", meta: "$59", metaNote: "per month" },
];

export default function RadioControlledExample() {
  const [picked, setPicked] = useState("pro");

  return (
    <div className="flex flex-col gap-3">
      <RadioButtonGroup
        label="Choose a plan"
        options={PLANS}
        value={picked}
        onValueChange={setPicked}
      />
      <p className="px-1 text-xs text-muted-foreground">Selected: {picked}</p>
    </div>
  );
}
```

## Disabled

The whole group dims and ignores the pointer and arrow keys.

```tsx
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";

const PLANS = [
  { value: "starter", label: "Starter", logo: "starter", description: "For side projects and quick experiments.", meta: "$0", metaNote: "forever" },
  { value: "pro", label: "Pro", logo: "pro", badge: "Popular", description: "For teams shipping every week.", meta: "$24", metaNote: "per month" },
  { value: "team", label: "Team", logo: "team", description: "Roles, audit log and priority support.", meta: "$59", metaNote: "per month" },
];

export default function RadioDisabledExample() {
  return (
    <RadioButtonGroup
      label="Choose a plan"
      description="Plan changes are paused while your invoice is processed."
      options={PLANS}
      defaultValue="pro"
      disabled
    />
  );
}
```

## About Radio Button

**What it is.** `RadioButtonGroup` is a single-choice selector in three layouts: a tray of rows, a grid of tiles and a compact inline switch. Options carry a logo mark, label, description, price and badge, and the chosen one is marked by one shape that slides between options instead of each option lighting up on its own.

**How it is built.** It renders `role="radiogroup"` with `role="radio"` buttons, arrow keys, Home and End, and one tab stop. The slide is measured from the options' boxes and eased in 700 ms. Entrances use the Web Animations API, so it needs no animation library. Colours are theme tokens, the check is an animated icon from `ui-animated-icons`, and the logos come from `ui/brand-marks`. Reduced motion shows the end state.

**When to use it.** Use it when someone picks one thing from two to five options and seeing them all helps: plans, payment methods, regions, frameworks. For a long list, use [Select](https://avaraui.com/docs/reactjs/select).

## For AI agents

**When to use**

- A single choice from two to five visible options: plan, payment method, shipping, stack
- A compact billing or payment switch (`layout="inline"`)

**When not to**

- Many options, or options that need search: use [Select](https://avaraui.com/docs/reactjs/select)
- Several choices at once or filter chips: use [Toggle Group](https://avaraui.com/docs/reactjs/toggle-group)

**Agent notes**

- Import `RadioButtonGroup` from `@/components/custom/blocks/RadioButtonBlock`. Ask the user which layout they want: `list`, `grid` or `inline`.
- `options` need unique `value`s. `logo` is a built-in mark name or any element. The built-in marks are `visa`, `mastercard`, `paypal`, `bank`, `starter`, `pro`, `team`, `react`, `nextjs`, `vite` and `vue`.
- The group is controlled when `value` is set. Pass `label` or `ariaLabel` so the group has a name.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/radio-button

**When to use it.** A single-choice radio group in three layouts, with logo marks and one selection shape that slides to the chosen option.

**When to use something else:**

- [Select](https://avaraui.com/docs/reactjs/select): there are many options or they need search.
- [Toggle Group](https://avaraui.com/docs/reactjs/toggle-group): several options can be on at once, or it is a toolbar.

**Gotchas:**

- One `radio-button` item. Pass `layout` (`list`, `grid` or `inline`) to switch the arrangement.
- `logo` is a built-in mark name (visa, mastercard, paypal, bank, starter, pro, team, react, nextjs, vite, vue) or any element.
- The `inline` layout shows the label and logo only; `description`, `meta` and `badge` are ignored there.

### The 4 variants

1. **Plans** (`plans`): Rows in one tray with a mark, price and check; a soft well slides to the choice.
   - Live: https://avaraui.com/view/radio-button/plans
   - Best for: pricing plans and billing tiers
   - Avoid if: you need a compact horizontal switch
   - Traits: tray, sliding well, logo marks, price
   - Install: `npx shadcn@latest add @avara-ui/radio-button`
   - Set these props: `{"layout":"list"}`
   - Docs: https://avaraui.com/docs/nextjs/radio-button#plans
2. **Payment methods** (`payment`): Card and wallet logos on white chips with descriptions.
   - Live: https://avaraui.com/view/radio-button/payment
   - Best for: checkout payment and saved-card pickers
   - Avoid if: you have no payment logos to show
   - Traits: tray, payment logos, descriptions
   - Install: `npx shadcn@latest add @avara-ui/radio-button`
   - Set these props: `{"layout":"list"}`
   - Docs: https://avaraui.com/docs/nextjs/radio-button#payment-methods
3. **Grid** (`grid`): Separate tiles with a logo on top and a ring that slides between them.
   - Live: https://avaraui.com/view/radio-button/grid
   - Best for: frameworks, regions and templates
   - Avoid if: options are long sentences
   - Traits: tiles, sliding ring, 2 or 3 columns
   - Install: `npx shadcn@latest add @avara-ui/radio-button`
   - Set these props: `{"layout":"grid","columns":2}`
   - Docs: https://avaraui.com/docs/nextjs/radio-button#grid
4. **Inline switch** (`inline`): A compact pill switch on a well track with a gliding pill.
   - Live: https://avaraui.com/view/radio-button/inline
   - Best for: billing period or payment switches in tight spaces
   - Avoid if: options need descriptions or prices
   - Traits: pill track, compact, scrolls on small screens
   - Install: `npx shadcn@latest add @avara-ui/radio-button`
   - Set these props: `{"layout":"inline"}`
   - Docs: https://avaraui.com/docs/nextjs/radio-button#inline

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `RadioButtonOption[]` | — | Each option takes `value`, `label`, `description`, `meta`, `metaNote`, `badge`, `logo` and `disabled`. |
| `layout` | `"list" \| "grid" \| "inline"` | `"list"` | Rows in a tray, tiles in a grid, or a compact switch. |
| `columns` | `2 \| 3` | `3` | Tiles per row on wider screens in the `grid` layout. |
| `label` | `string` | `undefined` | Heading above the options. It also names the group. |
| `description` | `string` | `undefined` | Helper text under the heading. |
| `value` | `string` | `undefined` | Controlled selected value. |
| `defaultValue` | `string` | First enabled option | Initial value when uncontrolled. |
| `onValueChange` | `(value: string) => void` | `undefined` | Called when the selection changes. |
| `disabled` | `boolean` | `false` | Disables every option. |
| `ariaLabel` | `string` | `"Options"` | Accessible name when there is no visible `label`. |
| `className` | `string` | `undefined` | Extra classes for the outer wrapper. |

## Works with other components

- Put it inside [Form](https://avaraui.com/docs/reactjs/form) or [Wizard](https://avaraui.com/docs/reactjs/wizard) steps for structured choices.
- Pair a plan group with [Action Buttons](https://avaraui.com/docs/reactjs/action-buttons) for the checkout confirm.
- For a single choice from a long list, use [Select](https://avaraui.com/docs/reactjs/select) instead.

## What do the three layouts of RadioButtonGroup change?

`layout` only changes the arrangement of the same options. `list` puts rows in one tray with a well that slides to the selection, `grid` draws separate tiles with a sliding ring, and `inline` is a compact pill switch that shows the label and logo only.

## How do I use my own logo in RadioButtonGroup?

Set `logo` on an option to any element, such as an `<img>` or an SVG, and it is drawn on a white chip in `list` and `grid`. A string is read as a built-in mark name from `ui/brand-marks`.

## Which keys work in RadioButtonGroup?

Arrow keys move and select, wrapping at the ends and skipping disabled options, and Home and End jump to the first and last. Only the selected option is in the tab order, so Tab enters and leaves in one stop.

## How do I make RadioButtonGroup controlled?

Pass `value` with `onValueChange`. The group is controlled whenever `value` is not `undefined`, and `onValueChange` receives the option's `value` on each click or arrow key.

## Does RadioButtonGroup need an animation library?

No. The slide is a CSS transition on measured boxes and the entrance uses the Web Animations API. The only dependencies are `ui-animated-icons` for the check, `ui/brand-marks` for logos and the `useHoverPill` hook from `@/lib/animate`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/radio-button
