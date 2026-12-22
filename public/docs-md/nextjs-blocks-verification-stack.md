---
title: "Shadcn Verification Stack"
description: "Shadcn Verification Stack. A tactile 3D perspective checklist stack with cylindrical scale & opacity falloff, color-coded icon badges."
url: https://avaraui.com/docs/nextjs/blocks/verification-stack
---

# Shadcn Verification Stack

A tactile 3D perspective checklist stack with cylindrical scale & opacity falloff, color-coded icon badges, and smooth spring focus transitions on click, wheel, or keyboard navigation.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/verification-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/verification-stack
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/verification-stack-motion.json
```

## Verification Stack: perspective KYC & onboarding steps

Seven layered compliance and onboarding cards that smoothly scale, fade, and re-center with spring physics when clicked, scrolled, or navigated with arrow keys.

- `steps` accepts an array of VerificationStepItem objects.
- `defaultIndex` sets the initially centered step (defaults to 3 — Identity verification).
- `themeColor` tints the centered step's icon badge.

```tsx
"use client";

import React from "react";
import { VerificationStack } from "@/components/custom/blocks/VerificationStackBlock";

export default function VerificationStackExample() {
  return <VerificationStack />;
}
```

## About Shadcn Verification Stack

**What it is.** **Shadcn Verification Stack** (`VerificationStack`) presents a 7-step KYC/onboarding checklist (`Bank account`, `Ownership`, `Source of Funds`, `Identity verification`, `Representatives`, `UBO`, `AML Screening`) arranged in a tactile cylindrical stack.

**How it is built.** Each row computes its distance from the active center index to derive scale, vertical offset, opacity, and z-index, animated via `motion` spring physics on click, wheel scroll, or `ArrowUp`/`ArrowDown` keys.

**When to use it.** Use it for fintech onboarding flows, KYC/AML compliance showcases, or multi-step verification summaries.

## For AI agents

**When to use**

- Tactile perspective stack of onboarding or KYC verification steps
- Interactive focus-centered vertical card stack with spring physics

**When not to use**

- Dense multi-column tables or long scrollable forms

**Agent notes**

- Import `VerificationStack`, `DEFAULT_VERIFICATION_STEPS`, `VerificationStepItem`, and `VerificationStackProps` from `@/components/custom/blocks/VerificationStackBlock`.
- Works zero-config with `<VerificationStack />`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `VerificationStepItem[]` | `DEFAULT_VERIFICATION_STEPS` | Array of verification step items. |
| `defaultIndex` | `number` | `3` | Initially centered step index. |
| `themeColor` | `string` | `undefined` | Optional accent color for the active center icon badge. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/verification-stack
