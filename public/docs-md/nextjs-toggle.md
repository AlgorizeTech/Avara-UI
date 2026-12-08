---
title: "Shadcn Toggle"
description: "A two-state pressed button (`Toggle`) in soft and solid looks, with logo support and a blurred check. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/toggle
---

# Shadcn Toggle

A two-state pressed button (`Toggle`) in soft and solid looks, with logo support and a blurred check.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/toggle.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/toggle
```

## Soft

A quiet well that tints with the theme accent when pressed; a check blurs in beside the label.

- Default `variant="soft"` tints the pressed toggle. `indicator` adds the check.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function StackToggles() {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Toggle indicator defaultPressed>
          <BrandMark name="react" />
          React
        </Toggle>
        <Toggle indicator>
          <BrandMark name="nextjs" />
          Next.js
        </Toggle>
        <Toggle indicator>
          <BrandMark name="vue" />
          Vue
        </Toggle>
      </div>
    </div>
  );
}
```

## Solid

The accent fills the pressed toggle.

- Use `variant="solid"` for a stronger on state.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function SolidToggles() {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Toggle variant="solid" indicator defaultPressed>
          <BrandMark name="typescript" />
          TypeScript
        </Toggle>
        <Toggle variant="solid" indicator>
          <BrandMark name="tailwind" />
          Tailwind
        </Toggle>
      </div>
    </div>
  );
}
```

## Icon only

Square toggles for a single logo or icon.

- Set `iconOnly` and give each one an `aria-label`.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function LogoToggles() {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <Toggle iconOnly aria-label="React" defaultPressed>
          <BrandMark name="react" />
        </Toggle>
        <Toggle iconOnly aria-label="Vite">
          <BrandMark name="vite" />
        </Toggle>
        <Toggle iconOnly aria-label="Tailwind">
          <BrandMark name="tailwind" />
        </Toggle>
      </div>
    </div>
  );
}
```

## Sizes

Three heights; text shrinks on phones.

- Use `size` to set height and padding.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function ToggleSizes() {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Toggle size="sm" indicator defaultPressed>
          <BrandMark name="pro" />
          Small
        </Toggle>
        <Toggle size="md" indicator defaultPressed>
          <BrandMark name="pro" />
          Medium
        </Toggle>
        <Toggle size="lg" indicator defaultPressed>
          <BrandMark name="pro" />
          Large
        </Toggle>
      </div>
    </div>
  );
}
```

## Disabled

A disabled toggle keeps its state, faded.

- Set `disabled` to lock it.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function LockedToggles() {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Toggle indicator disabled defaultPressed>
          <BrandMark name="react" />
          React
        </Toggle>
        <Toggle indicator disabled>
          <BrandMark name="vue" />
          Vue
        </Toggle>
      </div>
    </div>
  );
}
```

## About Shadcn Toggle

**What it is.** A two-state button with `aria-pressed`, in a soft tinted look and a solid accent look, with an optional animated check.

**How it is built.** One button and a lookup table of skins. State changes run as CSS transitions on the Soft settle curve (500 ms), with a blur on the check. It imports the check from `ui-animated-icons`, uses theme tokens only, and honours `prefers-reduced-motion`.

**When to use it.** Stack and feature pickers, mute and pin controls, and any independent on/off option. Logos work better than icons when the option is a product or brand.

## For AI agents

**When to use**

- Independent on/off options: features, filters, pins
- Logo or brand pickers where each option is separate

**When not to use**

- Options that share one value: use [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group)
- A one-off action: use [Button](https://avaraui.com/docs/nextjs/button)

**Agent notes**

- Import `{ Toggle }` from `@/components/custom/blocks/ToggleBlock`.
- Icon-only toggles need `iconOnly` and an `aria-label`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Toggle` `pressed / defaultPressed` | `boolean` | `false` | Controlled or starting state. |
| `Toggle` `onPressedChange` | `(pressed: boolean) => void` | `undefined` | Called with the new state. |
| `Toggle` `variant` | `"soft" \| "solid"` | `"soft"` | Pressed look: an accent tint, or a full accent fill. |
| `Toggle` `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height and padding. Text is smaller on phones. |
| `Toggle` `indicator` | `boolean` | `false` | A check blurs in beside the label while pressed. |
| `Toggle` `iconOnly` | `boolean` | `false` | Squares the toggle for one logo or icon. Add an `aria-label`. |

## Works with other components

- Upgrade to [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group) when toggles need coordinated single or multiple selection.
- Pair icon-only `Toggle` controls with [Tooltip](https://avaraui.com/docs/nextjs/tooltip).
- Use [Button](https://avaraui.com/docs/nextjs/button) for one-off actions.

## How do I make a toggle button with pressed state in React?

Render `Toggle` and let it manage itself (`defaultPressed`) or control it with `pressed` and `onPressedChange`. It keeps `aria-pressed` and `data-state` in sync.

## What does the indicator do?

With `indicator`, a check draws in and the toggle widens over 500 ms with a blur, so the on state is clear without relying on colour alone.

## Which variants and sizes exist?

`variant` is `soft` (default) or `solid`, and `size` is `sm`, `md` or `lg`. The old `default`, `outline` and `ghost` variants were removed.

## How do I label an icon-only Toggle?

Set `iconOnly` and add an `aria-label`. A logo passed as a direct-child SVG is faded and grey until the toggle is pressed.

## Should I use Toggle or ToggleGroup?

Use `Toggle` for independent on/off states. Use [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group) when options share one value.

---

Live previews and every example: https://avaraui.com/docs/nextjs/toggle
