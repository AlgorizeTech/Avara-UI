---
title: "Shadcn OTP Input"
description: "A one-time-code card with no confirm button: type the last digit and it checks, then glides into a confirmation. Free shadcn/ui OTP Input component."
url: https://avaraui.com/docs/nextjs/otp-input
---

# Shadcn OTP Input

A one-time-code card with no confirm button: type the last digit and it checks, then glides into a confirmation. One real input sits under the boxes, so paste and SMS autofill work.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/otp-input.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/otp-input
```

## Email

Type any six digits. The boxes ripple while it checks, then the card grows into the confirmation.

- `destination` is masked on screen (jo•••@lumen.app) and reused in the confirmation.
- `onContinue` runs from the confirmation's button. There is no confirm step before it.

```tsx
"use client";

import { OtpInput } from "@/components/custom/blocks/OtpInputBlock";

export default function VerifyEmail() {
  return (
    <OtpInput
      destination="jordan@lumen.app"
      onContinue={() => console.log("Signed in")}
    />
  );
}
```

## Underline

- Set `variant="underline"` to reduce each box to a baseline rule that darkens as it fills.

```tsx
"use client";

import { OtpInput } from "@/components/custom/blocks/OtpInputBlock";

export default function VerifyEmailUnderline() {
  return (
    <OtpInput
      variant="underline"
      destination="jordan@lumen.app"
      onContinue={() => console.log("Signed in")}
    />
  );
}
```

## Phone

- Use `channel="phone"` for a text message. The icon, copy and masking follow.

```tsx
"use client";

import { OtpInput } from "@/components/custom/blocks/OtpInputBlock";

export default function VerifyPhone() {
  return (
    <OtpInput
      channel="phone"
      destination="+1 415 555 0182"
      length={4}
      onContinue={() => console.log("Signed in")}
    />
  );
}
```

## Wrong code

Only 482913 passes. Any other code shakes red, then the digits drop away and the boxes refocus.

- `verify` returns true or false, or a promise of it. Call your API here.

```tsx
"use client";

import { OtpInput } from "@/components/custom/blocks/OtpInputBlock";

export default function CheckTheCode() {
  return (
    <OtpInput
      destination="jordan@lumen.app"
      verify={(code) => code === "482913"}
    />
  );
}
```

## Dots

- Set `mask` to show dots instead of digits, and turn off split for one group.

```tsx
"use client";

import { OtpInput } from "@/components/custom/blocks/OtpInputBlock";

export default function PinEntry() {
  return (
    <OtpInput
      channel="phone"
      destination="+1 415 555 0182"
      length={4}
      split={false}
      mask
      resendAfter={10}
    />
  );
}
```

## About Shadcn OTP Input

**What it is.** `OtpInput` is a whole verification step as one card: an icon tile, a title, the masked address, a row of code boxes, a status line, a resend countdown and, once the code passes, a confirmation with a trust-this-device switch and a Continue button. `variant` picks soft boxes or a baseline rule under each digit.

**How it is built.** One invisible `<input autoComplete="one-time-code">` sits over the boxes, so typing, paste, backspace and SMS autofill all work and the status is announced politely. Motion is CSS keyframes plus the Web Animations API, with no animation library. The hover highlight in the confirmation uses `useHoverPill`, and icons come from `ui-animated-icons`. Colours come from theme tokens, and reduced motion shows every state without movement.

**When to use it.** Email or SMS verification, sign-in codes and two-step checks where the code is the whole page or a dialog. Pick `length` from 3 to 8. The card fills its parent up to 460 px (500 px for `underline`).

## For AI agents

**When to use**

- A verification step that checks a code the moment the last digit is typed and then shows a confirmation, sent by `channel` email or phone

**When not to use**

- A code that is not numeric: the input only accepts digits
- Standard text or password fields: use [Input](https://avaraui.com/docs/nextjs/input)

**Agent notes**

- Named export: `import { OtpInput } from "@/components/custom/blocks/OtpInputBlock"`. This replaces the old `OtpInputBlock` row of boxes (`value`, `onChange`, `onComplete`, `color`, `filled` and `underlined` are gone).
- `verify(code)` returns `boolean | Promise<boolean>`. Without it every code passes after a short wait, which is a demo, so always pass it in real use.
- A wrong code shows an error, then clears itself. A right one fires `onVerified(code)` and shows the confirmation, which has no way back to the boxes. Remount the component (change its `key`) to ask again.
- `variant` is `"default"` or `"underline"`: ask the user which look they want. `autoFocus` is off by default so it does not steal focus on a long page.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/otp-input

**When to use it.** A one-time-code card with no confirm button: the last digit starts the check, then it glides into a confirmation. Two looks for the boxes: soft boxes or a baseline rule.

**Gotchas:**

- Both are looks of the one `otp-input` item: install it once and set `variant` from the index.
- Always pass `verify`: without it every code passes after a short wait, which is only a demo.

### The 2 variants

1. **Boxed** (`default`): Soft rounded boxes, white once filled, with a ring on the next empty one. The default look.
   - Live: https://avaraui.com/view/otp-input/default
   - Best for: a verification step that should clearly read as a code entry
   - Avoid if: you want a lighter, line-only field
   - Traits: soft boxes, default look, `length` prop
   - Install: `npx shadcn@latest add @avara-ui/otp-input`
   - Docs: https://avaraui.com/docs/nextjs/otp-input#email
2. **Underline** (`underline`): Each box is reduced to a baseline rule that darkens as it fills.
   - Live: https://avaraui.com/view/otp-input/underline
   - Best for: a minimal, editorial verification screen
   - Avoid if: you want each digit in its own box
   - Traits: baseline rules
   - Install: `npx shadcn@latest add @avara-ui/otp-input`
   - Set these props: `{"variant":"underline"}`
   - Docs: https://avaraui.com/docs/nextjs/otp-input#underline

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "underline"` | `"default"` | Soft rounded boxes, or a baseline rule under each digit. |
| `length` | `number` | `6` | Digits, clamped to 3 to 8. Changing it starts over. |
| `channel` | `"email" \| "phone"` | `"email"` | Changes the icon, the title and how the address is masked. |
| `destination` | `string` | `"jordan@lumen.app"` | Where the code went. Shown masked unless `maskDestination` is off. The default is sample text for the preview, so pass your own. |
| `maskDestination` | `boolean` | `true` | Hide most of the address, like `jo•••@lumen.app`. |
| `split` | `boolean` | `true` | Two groups with a short bar between them. Needs 4 or more digits. |
| `mask` | `boolean` | `false` | Dots instead of digits. |
| `resendAfter` | `number` | `30` | Seconds before Send a new code appears. |
| `verify` | `(code: string) => boolean \| Promise<boolean>` | passes after 0.9 s | Checks a complete code. A throw counts as wrong. |
| `onVerified` | `(code: string) => void` | `undefined` | Called once a code passes. |
| `onResend` | `() => void \| Promise<void>` | `undefined` | Called when a new code is asked for. The button spins until it resolves. |
| `onContinue` | `() => void` | `undefined` | Called by the confirmation's button. |
| `continueLabel` | `string` | `"Continue"` | Label of that button. |
| `copy` | `Partial<OtpCopy>` | built-in text | Replaces any line of text (titles, status, resend, confirmation). Missing keys keep their default. |
| `onRememberDevice` | `(remember: boolean) => void` | `undefined` | Called when the Trust this device switch changes. It starts on. |
| `autoFocus` | `boolean` | `false` | Focus the boxes when the card scrolls into view. |
| `className` | `string` | `undefined` | Extra classes on the card. |

## Works with other components

- Put `OtpInput` inside a [Dialog](https://avaraui.com/docs/nextjs/dialog) for a two-step check that opens over the page.
- Pair `onResend` with [Sonner](https://avaraui.com/docs/nextjs/sonner) if you want a toast on top of the New code sent line.
- Use [Input](https://avaraui.com/docs/nextjs/input) for the email or password step that comes before the code.

## When does OtpInput check the code?

As soon as the last box is filled, by typing, paste or autofill. There is no confirm button. The boxes ripple for at least 0.7 s while `verify` runs, so a fast answer still reads as a check. Input is ignored while it checks.

## What happens when verify returns false?

The boxes and digits turn red and shake, the message "That code isn't right. Try again." slides in, and after about a second the digits drop away from the right, the boxes empty and the input refocuses. A `verify` that throws is treated the same way.

## How does the card change size after a correct code?

Both views share one grid cell. A `ResizeObserver` reads the height of the one showing and the card eases to it over 0.45 s while the code view blurs away, so the confirmation grows in rather than jumping.

## Does OtpInput work with SMS autofill and paste?

Yes. The one real input has `autoComplete="one-time-code"`, `inputMode="numeric"` and `maxLength={length}`, so the browser and phone keyboards offer the code. Non-digits are stripped, so a pasted `482-913` becomes `482913`.

## What variants does OtpInput offer?

Two `variant` values: `"default"` (soft boxes that turn white with a ring as they fill) and `"underline"` (a baseline rule under each digit that darkens as it fills). Both share the same card, motion and props, and the green and red result states follow the variant.

## Does OtpInput need an animation library?

No. It uses CSS keyframes and the Web Animations API, plus `ui-animated-icons` and the shared `useHoverPill` hook from the registry. The keyframes ship inside the component, and under `prefers-reduced-motion` every state shows without movement.

---

Live previews and every example: https://avaraui.com/docs/nextjs/otp-input
