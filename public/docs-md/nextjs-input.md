---
title: "Shadcn Input"
description: "A soft, borderless text field with floating labels, a clear button, live validation, autocomplete and a password strength meter. Free shadcn/ui Input component."
url: https://avaraui.com/docs/nextjs/input
---

# Shadcn Input

A soft, borderless text field with floating labels, a clear button, live validation, autocomplete and a password strength meter.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/input.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/input
```

## Soft

A gray well inside a white, shadowed pill. The well deepens on hover and focus.

- Use `variant="soft"` when the field sits on a busy or tinted surface and needs a calm edge.

```tsx
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { UserIcon } from "@/components/custom/ui/animated-icons";

export default function SoftInput() {
  return (
    <InputBlock
      variant="soft"
      label="Full name"
      placeholder="Jane Cooper"
      leftIcon={<UserIcon />}
      helperText="As it appears on your ID."
    />
  );
}
```

## Floating label

The label rests where the text goes, then glides up onto the top edge as a small chip when you focus or type.

- Use `variant="floating"` for compact sign-in and checkout forms where a label above every field costs too much height.

```tsx
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { MailIcon } from "@/components/custom/ui/animated-icons";

export default function FloatingInput() {
  return (
    <InputBlock
      variant="floating"
      type="email"
      label="Email address"
      leftIcon={<MailIcon />}
    />
  );
}
```

## Password strength

A segmented meter fills as you type, four rule chips tick off, and one button writes a strong password for you.

- Use `variant="password-strength"` for sign-up and reset forms. The show/hide toggle comes with it.

```tsx
import { InputBlock } from "@/components/custom/blocks/InputBlock";

export default function PasswordStrengthInput() {
  return (
    <InputBlock
      variant="password-strength"
      label="New password"
      placeholder="Create a password"
    />
  );
}
```

## Search

A clear button blurs in once there is text; a trailing hint sits in the right slot.

- `clearable` adds the clear button. It clears through `onChange`, so controlled fields stay in sync.

```tsx
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { SearchIcon } from "@/components/custom/ui/animated-icons";

export default function SearchInput() {
  return (
    <InputBlock
      type="search"
      placeholder="Search components…"
      aria-label="Search components"
      leftIcon={<SearchIcon />}
      rightIcon={
        <kbd className="hidden rounded-md bg-muted px-1.5 py-0.5 font-sans text-[11px] text-muted-foreground sm:inline">
          ⌘K
        </kbd>
      }
      clearable
    />
  );
}
```

## Validation and count

The message swaps with a blur, the ring turns red, and a live count tracks the limit.

- `error` replaces `helperText`, sets `aria-invalid` and is announced as an alert.
- `showCount` counts characters, as `n/max` when `maxLength` is set.

```tsx
"use client";

import { useState } from "react";
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { AtSignIcon } from "@/components/custom/ui/animated-icons";

export default function EmailValidation() {
  const [email, setEmail] = useState("sam@");
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <InputBlock
      type="email"
      label="Work email"
      placeholder="you@company.com"
      leftIcon={<AtSignIcon />}
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      error={invalid ? "Enter a full address, like sam@acme.com" : undefined}
      helperText="We only use it to send the invite."
      showCount
      maxLength={40}
    />
  );
}
```

## Autocomplete

Nothing shows until you type; then the five best matches open under the field, and one pill slides to the row under your pointer or the arrow keys.

- Pass `suggestions` as a `string[]`. Typing shows the best matches (prefix first, five by default), and ↑ ↓ Enter pick from the keyboard.
- `onSuggestionSelect` fires after a pick. Your `onChange` fires too, so controlled and uncontrolled both work.

```tsx
"use client";

import { useState } from "react";
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { MapPinIcon } from "@/components/custom/ui/animated-icons";

const CITIES = [
  "Amsterdam", "Athens", "Auckland", "Bangkok", "Barcelona", "Berlin",
  "Buenos Aires", "Cape Town", "Chicago", "Copenhagen", "Dhaka", "Dubai",
  "Dublin", "Hong Kong", "Istanbul", "Kuala Lumpur", "Lisbon", "London",
  "Los Angeles", "Madrid", "Melbourne", "Mexico City", "Mumbai", "New Delhi",
  "New York", "Oslo", "Paris", "Prague", "Rome", "San Francisco", "Santiago",
  "São Paulo", "Seoul", "Singapore", "Stockholm", "Sydney", "Tokyo", "Toronto",
  "Vancouver", "Vienna", "Zurich",
];

export default function DestinationInput() {
  const [city, setCity] = useState("");

  return (
    <InputBlock
      label="Destination"
      placeholder="Type a city…"
      leftIcon={<MapPinIcon />}
      value={city}
      onChange={(e) => setCity(e.target.value)}
      suggestions={CITIES}
      onSuggestionSelect={(value) => console.log("Picked", value)}
    />
  );
}
```

## Default

A flat #F6F7F6 field with no border and a light, translucent focus ring.

- Use `variant="default"` on white surfaces and inside modals. It is what you get when you pass no variant.

```tsx
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { MailIcon } from "@/components/custom/ui/animated-icons";

export default function DefaultInput() {
  return (
    <InputBlock
      type="email"
      label="Email address"
      placeholder="you@company.com"
      leftIcon={<MailIcon />}
      helperText="We'll never share it."
    />
  );
}
```

## About Shadcn Input

**What it is.** `InputBlock` is the text field for forms: a soft #F6F7F6 field in five looks (`default`, `soft`, `floating`, `password-strength` and an embeddable `bare`), with a clear button, character count, validation message, autocomplete and a show/hide password toggle.

**How it is built.** It extends the native `<input>`, so every standard prop and the ref pass through. It depends on `@/lib/animate` (the sliding hover pill and blur helpers) and the animated icon set, with no animation library. Focus colour follows `--primary` or `color`; the label, error, strength meter and clear button blur in and out with CSS transitions, which end at their resting state under `prefers-reduced-motion`.

**When to use it.** Use it for any single-line text, email, search, password or autocomplete field. The field is `w-full`, so give it a column: `max-w-sm` to `max-w-md` suits most forms. For verification codes use [OTP Input](https://avaraui.com/docs/nextjs/otp-input), and for files use [File Upload](https://avaraui.com/docs/nextjs/file-upload).

## For AI agents

**When to use**

- Text, email, search, number or URL fields with a label, helper text and validation errors
- Password fields with a show/hide toggle, or a live strength meter and generator (`variant="password-strength"`)
- Free-text fields with filterable `suggestions` autocomplete

**When not to**

- Drag-and-drop or file selection — use [File Upload](https://avaraui.com/docs/nextjs/file-upload)
- Multi-digit verification codes — use [OTP Input](https://avaraui.com/docs/nextjs/otp-input)
- Fixed-option dropdowns — use [Select](https://avaraui.com/docs/nextjs/select)

**Agent notes**

- Named export: `import { InputBlock } from "@/components/custom/blocks/InputBlock"`. Pass icons from `@/components/custom/ui/animated-icons`
- On a white background or inside a modal or dialog, use the default (`<InputBlock />`, no `variant`): a flat #F6F7F6 field with no border and a light focus ring
- Looks: `default`, `soft`, `floating` or `password-strength`. `bare` has no surface and is only for embedding inside a surface you already have, such as a newsletter pill
- `label` is linked to the input, and `error` sets `aria-invalid` and `aria-describedby` for you
- `variant="password-strength"` always renders a password field with its own toggle, whatever `type` is

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/input

**When to use it.** A soft, shadow-lit text field in three looks: a gray well in a white pill, a floating label, and a password field with a live strength meter.

**When to use something else:**

- [File Upload](https://avaraui.com/docs/nextjs/file-upload): for drag-and-drop or file selection fields.
- [OTP Input](https://avaraui.com/docs/nextjs/otp-input): for one-time and verification codes.

**Gotchas:**

- All three are looks of the one `input` item: install it once and set `variant` from the index.
- A clear button is `clearable`, a character count is `showCount` and autocomplete is the `suggestions` prop: none of them is a different design.

### The 3 variants

1. **Soft** (`soft`): A gray well inside a white, shadowed pill that deepens on hover and focus.
   - Live: https://avaraui.com/view/input/soft
   - Best for: a calm field on a busy or tinted surface
   - Avoid if: the form must be as compact as possible
   - Traits: gray well, white margin, soft shadow
   - Install: `npx shadcn@latest add @avara-ui/input`
   - Set these props: `{"variant":"soft"}`
   - Docs: https://avaraui.com/docs/nextjs/input#soft
2. **Floating label** (`floating`): A taller field whose label glides from the placeholder spot to the top on focus.
   - Live: https://avaraui.com/view/input/floating
   - Best for: compact sign-in and checkout forms
   - Avoid if: fields need a long visible instruction above them
   - Traits: label inside, glides up on focus
   - Install: `npx shadcn@latest add @avara-ui/input`
   - Set these props: `{"variant":"floating"}`
   - Docs: https://avaraui.com/docs/nextjs/input#floating
3. **Password strength** (`password-strength`): A password field with a 4-segment meter, rule chips and a strong-password generator.
   - Live: https://avaraui.com/view/input/password-strength
   - Best for: sign-up or password-reset forms that need immediate feedback
   - Avoid if: you only need a plain masked password input
   - Traits: 4-segment meter, rule chips, generate button
   - Install: `npx shadcn@latest add @avara-ui/input`
   - Set these props: `{"variant":"password-strength"}`
   - Docs: https://avaraui.com/docs/nextjs/input#password-strength

## Props Reference

This component extends `React.InputHTMLAttributes<HTMLInputElement>`, so any standard input prop (`onChange`, `value`, `name`, `disabled`, `maxLength`) passes through, and the ref reaches the `input`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "soft" \| "floating" \| "password-strength" \| "bare"` | `"default"` | The look. `bare` draws no surface, for composing into your own. |
| `type` | `"text" \| "password" \| "email" \| "number" \| "search" \| "tel" \| "url"` | `"text"` | `"password"` adds the show/hide toggle. |
| `inputSize` | `"sm" \| "md" \| "lg"` | `"md"` | Height, padding and text size. Each size steps down on small screens. |
| `color` | `"primary" \| "lavender" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | The focus ring and label colour. Accepts any CSS colour. |
| `label` | `string` | `undefined` | A linked label above the field, or inside it for `floating`. |
| `helperText` | `string` | `undefined` | Quiet text under the field. |
| `error` | `string` | `undefined` | Turns the ring red and replaces the helper text. Sets `aria-invalid`. |
| `leftIcon / rightIcon` | `ReactNode` | `undefined` | A node in either slot, sized to 16 px. |
| `clearable` | `boolean` | `false` | Shows a clear button while the field has text. |
| `showCount` | `boolean` | `false` | Live character count, as `n/max` when `maxLength` is set. |
| `suggestions` | `string[]` | `undefined` | Autocomplete list. Ignored for password fields. |
| `onSuggestionSelect` | `(value: string) => void` | `undefined` | Fired after a suggestion is written into the field. `onChange` fires too. |
| `maxSuggestions` | `number` | `5` | Best matches shown once the user has typed. |

## Works with other components

- Compose `InputBlock` inside [Form](https://avaraui.com/docs/nextjs/form) or [Auth Forms](https://avaraui.com/docs/nextjs/auth-forms) with [Button](https://avaraui.com/docs/nextjs/button).
- Pair with [Select](https://avaraui.com/docs/nextjs/select) and [Date Picker](https://avaraui.com/docs/nextjs/date-picker) for fields that share the same soft look.
- Embed inside [Dialog](https://avaraui.com/docs/nextjs/dialog) for edit-profile and modal forms.
- Use [OTP Input](https://avaraui.com/docs/nextjs/otp-input) for one-time codes instead.

## How do I enable the show/hide password toggle in InputBlock?

Pass `type="password"`. The toggle is built in, labelled "Show password" or "Hide password", and its two eye icons cross-fade with a blur. With `variant="password-strength"` it is always present.

## How does InputBlock autocomplete work?

Pass a string array to `suggestions`. Typing opens the list with the best matches, prefix matches first (case-insensitive, match in bold), up to `maxSuggestions`, and one pill slides to the row under the pointer or the arrow keys. Enter picks, Escape closes, and the list opens upward when there is no room below. `onSuggestionSelect` fires alongside `onChange`.

## How does the InputBlock password strength meter score a password?

Four rules count: 12 or more characters, upper and lower case, a number and a symbol. The meter fills one segment per rule met, labelled Weak, Fair, Good or Strong. Common patterns such as "password" or "1234" cap it at Weak and show "Too common". The Generate button writes a 16-character password with `crypto.getRandomValues` and reveals it.

## How do I show a validation error on InputBlock?

Pass the message as `error`. The ring turns red, the message blurs in as an alert and `aria-invalid` is set. It works with react-hook-form: `{...register("email")}` plus `error={errors.email?.message}`.

## How do I change the InputBlock size and colour?

`inputSize` takes `sm`, `md` or `lg` and scales height, padding and text, which also shrinks on small screens. `color` takes a theme name or any CSS colour and tints the focus ring and the label.

## Is InputBlock accessible to screen readers?

Yes. The label is linked with `htmlFor`, `error` and `helperText` are tied in through `aria-describedby`, and errors use `role="alert"`. Autocomplete uses the `combobox`, `listbox` and `option` roles with `aria-activedescendant`, and the strength meter is a `role="meter"` with its label as the value text.

---

Live previews and every example: https://avaraui.com/docs/nextjs/input
