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
npx shadcn@latest add https://avaraui.com/r/faq-section.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/faq-section
```

## 1. Homepage FAQ Section

The complete homepage FAQ section. Features a centered header, ambient background glows, an architectural nature photography canvas that morphs dynamically with each open question, and an accessible accordion list.

- Pass `eyebrow="Common Queries"` to customize the pill badge text displayed above the title.
- Set `title="Frequently Asked Questions"` for the primary section headline.
- Provide `description="..."` to customize the section summary paragraph beneath the title.

```tsx
"use client";

import { FAQSection } from "@/components/custom/blocks/FAQSectionBlock";

export default function FAQExample() {
  return (
    <div className="w-full">
      <FAQSection
        eyebrow="Common Queries"
        title="Frequently Asked Questions"
        description="Everything you need to know about using Docs UI, component integration, licensing, and custom styling."
        showGlows
        className="py-10 md:py-16 border-0"
      />
    </div>
  );
}
```

## 2. Two-Column Support FAQ

A two-column section: sticky heading and a support team contact card on the left, the expandable questions accordion on the right.

- Set `variant="two-column"` to switch to a sticky two-column layout with support team contact card.
- `title="Questions people ask..."` for the sticky left-hand headline.
- `description` short introductory summary beneath the headline.

```tsx
"use client";

import { FAQSection } from "@/components/custom/blocks/FAQSectionBlock";

export default function TwoColumnFAQExample() {
  return (
    <FAQSection
      variant="two-column"
      eyebrow="Common Queries"
      title="Questions people ask before they install."
      description="Short answers on licensing, theming and where the components run. If yours isn't here, we read every message."
      showGlows
      className="border-0 shadow-none bg-transparent px-2 sm:px-6"
    />
  );
}
```

## About Shadcn FAQ Section

**What it is.** A full FAQ section for a landing page, in two layouts of one component. The default `canvas` layout pairs a centred header with a photography canvas that resizes and crossfades to match the open question. The `two-column` layout puts a sticky headline and a support team card beside the question list.

**How it is built.** Plain React and CSS transitions with theme tokens, plus `lucide-react` icons, and no animation library. Each question is a button with `aria-expanded`. Questions come from the `items` prop and fall back to a built-in set.

**When to use it.** Use `canvas` on a marketing page where the FAQ should feel part of the design and you have photos for each answer. Use `two-column` for a support or help page with many questions and a person to contact.

## For AI agents

**When to use**

- A landing-page FAQ with a header and an expandable question list (`canvas`)
- A support or help page with many questions and a contact card (`two-column`)

**When not to use**

- A bare list of disclosures with no section chrome: use [Accordion](https://avaraui.com/docs/nextjs/accordion)
- A single show/hide toggle: use [Collapsible](https://avaraui.com/docs/nextjs/collapsible)

**Agent notes**

- Import `{ FAQSection, type FAQItem }` from `@/components/custom/blocks/FAQSectionBlock`. It is one registry item; pick the layout with `variant`.
- Ask the user which layout they want before installing. `canvas` needs a photo for every item in `items`; `two-column` takes `supportTeam` and `supportEmail`.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/faq-section

**When to use it.** An animated FAQ section with an expandable question accordion, in two layouts.

**Gotchas:**

- Both are layouts of the one `faq-section` item: install it once and set `variant` from the index (the homepage layout needs none).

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
   - Install: `npx shadcn@latest add @avara-ui/faq-section`
   - Set these props: `{"variant":"two-column"}`
   - Docs: https://avaraui.com/docs/nextjs/faq-section#2-two-column-support-faq

## Props Reference

### FAQSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"canvas" \| "two-column"` | `"canvas"` | Layout presentation: `"canvas"` displays the centered nature canvas layout; `"two-column"` displays the sticky heading &amp; support card layout. |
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

## Works with other components

- Use [Accordion](https://avaraui.com/docs/nextjs/accordion) when you only need the disclosure list, without the header and canvas.
- Pair with [Newsletter](https://avaraui.com/docs/nextjs/newsletter) or [CTA Section](https://avaraui.com/docs/nextjs/cta-section) as the closing band under the questions.
- For a single independent toggle, use [Collapsible](https://avaraui.com/docs/nextjs/collapsible).

## Which FAQ layout should I use?

Use `canvas` (the default) when each answer has a photo to show, and `two-column` when you want a sticky headline and a support card beside a long list. Both come from the one `faq-section` item.

## How do I use my own questions?

Pass `items` as an array of `FAQItem`. The type is exported from the block. Without it the section shows its built-in questions.

## How do I show the support team in the two-column layout?

Pass `supportTeam` as `{ name, src }` entries for the avatars and `supportEmail` for the contact address.

## Can I use it without Next.js?

Yes. The block imports only React, `lucide-react` and local files, and uses a plain `<img>`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/faq-section
