---
title: "Shadcn FAQ Section"
description: "An animated FAQ section with an expandable question accordion, in two layouts. Free shadcn/ui FAQ Section for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/faq-section
---

# Shadcn FAQ Section

An animated FAQ section with an expandable question accordion, in two layouts.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/faq-two-column.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/faq-two-column
```

### 2. Two-Column Support FAQ

A two-column section: sticky heading and a support team contact card on the left, the expandable questions accordion on the right.

- Use `TwoColumnFAQSection` for a sticky two-column layout with a support team contact card.
- `title="Questions people ask..."` for the sticky left-hand headline.
- `description` short introductory summary beneath the headline.

```tsx
"use client";

import { TwoColumnFAQSection } from "@/components/custom/blocks/FAQTwoColumnBlock";

export default function TwoColumnFAQExample() {
  return (
    <TwoColumnFAQSection
      title="Questions people ask before they install."
      description="Short answers on licensing, theming and where the components run. If yours isn't here, we read every message."
      className="border-0 shadow-none bg-transparent px-2 sm:px-6"
    />
  );
}
```

## About Shadcn FAQ Section

**What it is.** A full FAQ section for a landing page, in two layouts that install separately. The `canvas` layout (`faq-section`) pairs a centred header with a photography canvas that resizes and crossfades to match the open question. The two-column layout (`faq-two-column`) puts a sticky headline and a support team card beside the question list.

**How it is built.** Plain React and CSS transitions with theme tokens, plus `lucide-react` icons, and no animation library. Each question is a button with `aria-expanded`. Questions come from the `items` prop and fall back to a built-in set.

**When to use it.** Use `faq-section` on a marketing page where the FAQ should feel part of the design and you have photos for each answer. Use `faq-two-column` for a support or help page with many questions and a person to contact.

## For AI agents

**When to use**

- A landing-page FAQ with a header and an expandable question list (`faq-section`)
- A support or help page with many questions and a contact card (`faq-two-column`)

**When not to use**

- A bare list of disclosures with no section chrome: use [Accordion](https://avaraui.com/docs/nextjs/accordion)
- A single show/hide toggle: use [Collapsible](https://avaraui.com/docs/nextjs/collapsible)

**Agent notes**

- Two registry items. `faq-section`: import `{ FAQSection, type FAQItem }` from `@/components/custom/blocks/FAQSectionBlock`. `faq-two-column`: import `{ TwoColumnFAQSection }` from `@/components/custom/blocks/FAQTwoColumnBlock`.
- Ask the user which layout they want, then install only that item. The canvas needs a photo for every item in `items`; the two-column takes text-only items plus `supportTeam` and `supportEmail`.
- `FAQSection variant="two-column"` still works but is deprecated: use `TwoColumnFAQSection`.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/faq-section

**When to use it.** An animated FAQ section with an expandable question accordion, in two layouts.

**Gotchas:**

- Each layout is its own item: install `faq-section` for the homepage layout or `faq-two-column` for the support layout, never both. `variant="two-column"` on `faq-section` is a deprecated forward to `faq-two-column`.

### The 2 variants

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

## Works with other components

- Use [Accordion](https://avaraui.com/docs/nextjs/accordion) when you only need the disclosure list, without the header and canvas.
- Pair with [Newsletter](https://avaraui.com/docs/nextjs/newsletter) or [CTA Section](https://avaraui.com/docs/nextjs/cta-section) as the closing band under the questions.
- For a single independent toggle, use [Collapsible](https://avaraui.com/docs/nextjs/collapsible).

## Which FAQ layout should I use?

Install `faq-section` when each answer has a photo to show, and `faq-two-column` when you want a sticky headline and a support card beside a long list. Install only the one you use.

## How do I use my own questions?

Pass `items` as an array of `FAQItem` (with photo fields) to `FAQSection`, or `TwoColumnFAQItem` (text only) to `TwoColumnFAQSection`. Both types are exported from their block. Without `items` each shows its built-in questions.

## How do I show the support team in the two-column layout?

On `TwoColumnFAQSection`, pass `supportTeam` as `{ name, src }` entries for the avatars and `supportEmail` for the contact address.

## Can I use it without Next.js?

Yes. The block imports only React, `lucide-react` and local files, and uses a plain `<img>`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/faq-section
