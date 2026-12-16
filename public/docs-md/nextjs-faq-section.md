---
title: "Shadcn FAQ Section"
description: "An FAQ section with an expandable question list, in three layouts that each install on their own. Free shadcn/ui FAQ Section for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/faq-section
---

# Shadcn FAQ Section

An FAQ section with an expandable question list, in three layouts that each install on their own.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/faq-veloce.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/faq-veloce
```

### 3. Veloce FAQ

From the Veloce template: a centred headline, a flat list where several answers stay open, and a call-to-action card.

- Pass `defaultOpenIds` to choose which questions start open. Any number can be.
- `ctaEyebrow=""` drops the call-to-action card.

```tsx
"use client";

import { FAQVeloceSection } from "@/components/custom/blocks/FAQVeloceBlock";

export default function FAQVeloceExample() {
  return (
    <div className="w-full">
      <FAQVeloceSection
        title={"Frequently\nAsked Questions"}
        ctaTitle="Start building today!"
        ctaLabel="Get started"
      />
    </div>
  );
}
```

## About Shadcn FAQ Section

**What it is.** A full FAQ section for a landing page, in three layouts that install separately. The `canvas` layout (`faq-section`) pairs a centred header with a photography canvas that resizes and crossfades to match the open question. The two-column layout (`faq-two-column`) puts a sticky headline and a support team card beside the question list. The Veloce layout (`faq-veloce`), taken from the Veloce template, is a centred headline over a flat list where many answers can stay open.

**How it is built.** Plain React and CSS transitions with theme tokens and the shared animated icons, and no animation library. Each question is a button with `aria-expanded` and `aria-controls`, and a closed answer is `inert`. Motion stops under `prefers-reduced-motion`. Questions come from the `items` prop and fall back to a built-in set.

**When to use it.** Use `faq-section` on a marketing page where the FAQ should feel part of the design and you have photos for each answer. Use `faq-two-column` for a support or help page with many questions and a person to contact. Use `faq-veloce` for a short, calm list under a pricing or product section.

## For AI agents

**When to use**

- A landing-page FAQ with a header and an expandable question list (`faq-section`)
- A support or help page with many questions and a contact card (`faq-two-column`)
- A short, centred FAQ where readers open several answers at once (`faq-veloce`)

**When not to use**

- A bare list of disclosures with no section chrome: use [Accordion](https://avaraui.com/docs/nextjs/accordion)
- A single show/hide toggle: use [Collapsible](https://avaraui.com/docs/nextjs/collapsible)

**Agent notes**

- Three registry items. `faq-section`: import `{ FAQSection, type FAQItem }` from `@/components/custom/blocks/FAQSectionBlock`. `faq-two-column`: import `{ TwoColumnFAQSection }` from `@/components/custom/blocks/FAQTwoColumnBlock`. `faq-veloce`: import `{ FAQVeloceSection }` from `@/components/custom/blocks/FAQVeloceBlock`.
- Ask the user which layout they want, then install only that item. The canvas needs a photo for every item in `items`; the two-column takes text-only items plus `supportTeam` and `supportEmail`; `faq-veloce` takes `{ id, question, answer }` items.
- `FAQSection variant="two-column"` still works but is deprecated: use `TwoColumnFAQSection`.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/faq-section

**When to use it.** An FAQ section with an expandable question list, in three layouts that each install on their own.

**Gotchas:**

- Each layout is its own item: install `faq-section` for the homepage layout, `faq-two-column` for the support layout or `faq-veloce` for the centred list, never more than one. `variant="two-column"` on `faq-section` is a deprecated forward to `faq-two-column`.

### The 3 variants

1. **Homepage FAQ** (`homepage`): A section header with a pill badge, an expandable question accordion and an interactive nature photography canvas.
   - Live: https://avaraui.com/view/faq-section/homepage
   - Best for: a landing page FAQ that should feel like part of the page's design
   - Avoid if: you have no photography for the canvas
   - Traits: pill badge, accordion, photography canvas
   - Install: `npx shadcn@latest add @avara-ui/faq-section`
   - Docs: https://avaraui.com/docs/nextjs/faq-section#1-homepage-faq-section
2. **Two-column support FAQ** (`two-column`): A sticky left-hand headline with a support team contact card beside the question list.
   - Live: https://avaraui.com/view/faq-section/two-column
   - Best for: a support or help page with many questions and a person to contact
   - Avoid if: you have only a few questions; you have no support contact to show
   - Traits: sticky headline column, support contact card, accordion
   - Install: `npx shadcn@latest add @avara-ui/faq-two-column`
   - Docs: https://avaraui.com/docs/nextjs/faq-section#2-two-column-support-faq
3. **Veloce FAQ** (`veloce`): A centred headline over a flat list where several answers stay open, with a closing call-to-action card.
   - Live: https://avaraui.com/view/faq-section/veloce
   - Best for: a short FAQ under a pricing or product section; readers who compare several answers at once
   - Avoid if: you have photos for each answer; you need a support contact card
   - Traits: centred headline, many answers open, call-to-action card
   - Install: `npx shadcn@latest add @avara-ui/faq-veloce`
   - Docs: https://avaraui.com/docs/nextjs/faq-section#3-veloce-faq

## Props Reference

### FAQSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"canvas" \| "two-column"` | `"canvas"` | Deprecated. `"canvas"` is the nature canvas layout. `"two-column"` forwards to `TwoColumnFAQSection`, which is its own item now. |
| `eyebrow` | `string` | `"Common Queries"` | The pill badge text displayed above the title with a sparkles icon. Pass empty string or null to omit. |
| `title` | `string` | `"Frequently Asked Questions"` | The primary headline string rendered in editorial serif styling. |
| `description` | `string` | `"Everything you need to know..."` | The subtitle paragraph explaining the section context. |
| `items` | `FAQItem[]` | `FAQ_ITEMS` | Array of FAQ questions, answers, nature photography URLs, and coordinate metadata. |
| `showGlows` | `boolean` | `true` | Whether to render ambient background blur glow orbs behind the section. |
| `defaultActiveId` | `string` | `"installation"` | The ID of the question that opens expanded on initial render. |
| `id` | `string` | `"faq"` | HTML section element id for anchor linking (e.g. `#faq`). |
| `className` | `string` | `undefined` | Additional Tailwind CSS classes for the root `<section>` container. |

### FAQItem Data Structure

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier for the item used for active state tracking. |
| `question` | `string` | The question headline displayed in the accordion button. |
| `category` | `string` | Category badge string (e.g. `"CLI & Setup"`, `"Tailwind & Theming"`). |
| `answer` | `string` | The detailed answer body revealed inside the accordion panel. |
| `image` | `string` | High-resolution photo URL rendered on the interactive nature canvas. |
| `location` | `string` | Geographic location label displayed in the bottom caption badge. |
| `coordinates` | `string` | Latitude/longitude coordinates displayed in the top-right watermark badge. |
| `height` | `number` | Target canvas height in pixels for dynamic morphing transitions. |
| `maxWidth` | `number` | Target canvas maximum width in pixels for dynamic morphing transitions. |
| `clipCut` | `string` | Chamfer corner cut size (e.g. `"2.5rem"`) for the polygon clip-path. |

### TwoColumnFAQSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TwoColumnFAQItem[]` | built-in questions | Text-only questions: `id`, `question`, `answer` and an optional `category`. No photo fields. |
| `supportTeam` | `{ name: string; src: string }[]` | three sample people | Avatars in the contact card. Pass an empty array to hide the card. |
| `supportEmail` | `string` | `"hello@example.com"` | Address the contact link opens. |
| `title`, `description` | `string` | sample copy | The sticky headline and the text under it. |
| `defaultActiveId`, `id`, `className` | `string` |  | The question open on first render, the section id, and extra classes for the root. |

### FAQVeloceSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `VeloceFAQItem[]` | built-in questions | `id`, `question` and `answer`, which can be any node. |
| `defaultOpenIds` | `string[]` | two sample questions | Questions open on first render. Any number can be open at once. |
| `title` | `string` | `"Frequently\nAsked Questions"` | The headline. `\n` breaks the line. |
| `ctaEyebrow`, `ctaTitle`, `ctaLabel` | `string` | sample copy | Text of the closing card. An empty `ctaEyebrow` removes the card. |
| `ctaHref`, `onCtaClick`, `ctaAction` | `string`, `() => void`, `ReactNode` |  | Make the button a link, run a handler, or replace the button with your own node. |
| `id`, `className` | `string` | `"faq"` | The section id and extra classes for the root. |

## Works with other components

- Use [Accordion](https://avaraui.com/docs/nextjs/accordion) when you only need the disclosure list, without the header and canvas.
- Pair with [Newsletter](https://avaraui.com/docs/nextjs/newsletter) or [CTA Section](https://avaraui.com/docs/nextjs/cta-section) as the closing band under the questions.
- For a single independent toggle, use [Collapsible](https://avaraui.com/docs/nextjs/collapsible).

## Which FAQ layout should I use?

Install `faq-section` when each answer has a photo to show, `faq-two-column` when you want a sticky headline and a support card beside a long list, and `faq-veloce` for a short centred list with a closing call to action. Install only the one you use.

## How do I use my own questions?

Pass `items` as an array of `FAQItem` (with photo fields) to `FAQSection`, or `TwoColumnFAQItem` (text only) to `TwoColumnFAQSection`. Each type is exported from its block, and `faq-veloce` takes `VeloceFAQItem` with any node as the answer. Without `items` each shows its built-in questions.

## How do I show the support team in the two-column layout?

On `TwoColumnFAQSection`, pass `supportTeam` as `{ name, src }` entries for the avatars and `supportEmail` for the contact address.

## Can several answers stay open?

Only in `faq-veloce`: it keeps a list of open ids, so `defaultOpenIds` can hold any number. The other two keep one question open, because the canvas or the support card sits beside it.

## Can I use it without Next.js?

Yes. The blocks import only React and local files, and use a plain `<img>`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/faq-section
