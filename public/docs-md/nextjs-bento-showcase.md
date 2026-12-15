---
title: "Shadcn Bento Showcase"
description: "A six-card marketing bento grid: a hero with a live chat, case studies on a laptop, scrolling figures, plans on a phone and a team strip. Free shadcn/ui block."
url: https://avaraui.com/docs/nextjs/bento-showcase
---

# Shadcn Bento Showcase

A six-card marketing bento grid for agency and services landing pages.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/bento-showcase.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/bento-showcase
```

## Managed call centre

Three columns at desktop, two at tablet, one on phones. The figures scroll up and the team scrolls left; both pause under the pointer.

- `Hero` takes a `photo`, a `chat` and the headline as children. Wrap the display phrase in `<em>` for the serif italic.
- `Team` is a marquee going left. Keep the cell count even so the loop stays seamless.
- `Headline` puts the `<em>` phrase on its own line in the serif. Put a `<br />` where the sans lines should break.

```tsx
"use client";

import { BentoShowcase, type BentoPlan, type BentoStat } from "@/components/custom/blocks/BentoShowcaseBlock";

const CASE_STUDIES = [
  {
    quote: "More deals closed and more meetings booked for an IT services vendor",
    metrics: [{ value: "+64%", label: "Win rate" }, { value: "$230K", label: "New revenue" }],
  },
  {
    quote: "Hours back: triple the weekly demos on the calendar for a B2B startup",
    metrics: [{ value: "+80%", label: "Meetings" }, { value: "$150K", label: "New pipeline" }],
  },
  {
    quote: "Fully booked delivery windows and fewer late drop-offs for a courier",
    metrics: [{ value: "+40%", label: "Punctual" }, { value: "$95K", label: "Cost cut" }],
  },
];

const STATS: BentoStat[] = [
  { value: ">28,000", caption: "Average prospects sourced each month", tone: "cream", ornament: "spheres" },
  { value: "$165M", caption: "In revenue won for partners to date", tone: "lilac", ornament: "ring" },
  { value: "220+", caption: "Reps taking calls for clients today", tone: "ink", ornament: "drops" },
];

const PLANS: [BentoPlan, BentoPlan] = [
  {
    rank: "#2",
    name: "Growth",
    price: "$3,200",
    note: "A promised 8–12 vetted prospects every month",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790148864/photo-1618005182384-a83a8bd57fbe-1790148865111.jpg",
    benefits: ["Prospect vetting", "Account research", "Cold email sequences"],
    action: "Get started",
  },
  { rank: "#3", name: "Scale", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145140/photo-1550684848-fac1c5b4e853-1790145143489.jpg" },
];

// Four photos and two figure discs make six cells — an even count keeps the
// high/low rhythm intact across the loop.
const TEAM = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_500,c_limit/v1790166049/pexels-photo-7688336-1790166052227.jpg", alt: "Overhead view of a workspace with a laptop, notebook and mug" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_500,c_limit/v1790166049/pexels-photo-8867434-1790166052229.jpg", alt: "A pair of reps working side by side" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_500,c_limit/v1790166049/pexels-photo-7658387-1790166052226.jpg", alt: "A rep on the phone, grinning at a teammate" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_500,c_limit/v1790166049/pexels-photo-7709086-1790166052228.jpg", alt: "A rep typing away at a laptop" },
];

// A plain navigation, so this runs in any app. In Next.js use useRouter() from
// next/navigation and router.push("/pricing"); with React Router, useNavigate().
export default function Showcase() {
  return (
    <BentoShowcase className="max-w-6xl rounded-[36px]">
      <BentoShowcase.Hero
        label="Managed call centre"
        photo={"https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790145139/pexels-photo-7709208-1790145143489.jpg"}
        photoAlt="A call centre rep in a headset, working at a laptop"
        chat={{
          from: "Lena",
          fromRole: "Account rep",
          message: "Hello! Could you drop the booking I made for Sam Ortega a few days ago, please?",
          as: "Callnest",
          reply: "Of course, it's cancelled for you right now!",
        }}
        avatars={["https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,c_limit/v1790166049/pexels-photo-7658387-1790166052226.jpg", "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,c_limit/v1790166049/pexels-photo-8867433-1790166052228.jpg", "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,c_limit/v1790166049/pexels-photo-8867434-1790166052229.jpg"]}
      >
        <em>Chosen by</em> thousands of sales teams
      </BentoShowcase.Hero>

      <BentoShowcase.CaseStudies rating={5} reviews={42} items={CASE_STUDIES} />

      <BentoShowcase.Headline label="Call handling" photo={"https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790166050/pexels-photo-8867482-1790166052229.jpg"} photoAlt="The call team at work, wearing headsets">
        We pick up the
        <br />
        phone while you <em>grow the company</em>
      </BentoShowcase.Headline>

      <BentoShowcase.Stats items={STATS} />

      <BentoShowcase.Phone plans={PLANS} onAction={() => window.location.assign("/pricing")} />

      <BentoShowcase.Team photos={TEAM} stat={{ value: "96%", caption: "Calls resolved inside target time" }} />
    </BentoShowcase>
  );
}
```

## About Shadcn Bento Showcase

**What it is.** A bento grid of six named parts: `Hero` with a live chat, `CaseStudies` on a laptop, a `Headline`, scrolling `Stats`, a `Phone` with plans and a `Team` strip. Leave a part out, reorder them or add your own with `BentoShowcase.Card`. Cards come in the tones `cream`, `ice`, `lilac`, `sky`, `butter` and `ink`.

**How it is built.** Composed from [Marquee](https://avaraui.com/docs/nextjs/marquee), [Chat Bubble](https://avaraui.com/docs/nextjs/chat-bubble), [Star Rating](https://avaraui.com/docs/nextjs/star-rating), [Mobile Mockup](https://avaraui.com/docs/nextjs/mobile-mockup) and [Button](https://avaraui.com/docs/nextjs/button), which install with it, and no animation library. It follows your theme with no prop: pastels on white in light mode and the same hues deepened on black in dark mode. Both marquees pause under the pointer and stay still under `prefers-reduced-motion`.

**When to use it.** Use it as the services or proof section of an agency or studio landing page. It is three columns at `lg`, two at `md` and one on phones.

## For AI agents

**When to use**

- An agency or services landing page that needs a visual overview in one block
- A marketing bento with a chat, case studies, figures, plans and a team strip

**When not to use**

- A grid of many equal tiles with icons: use [Platform Grid](https://avaraui.com/docs/nextjs/platform-grid)
- A list of product screenshots: use [Component Wall](https://avaraui.com/docs/nextjs/component-wall)

**Agent notes**

- Import `{ BentoShowcase }` and its parts from `@/components/custom/blocks/BentoShowcaseBlock`. It is one registry item that installs five other pieces with it.
- Children are the parts; headlines are children, so the serif phrase is an `<em>`, not a prop.
- Move a built-in part by passing `className` with your own `lg:col-start-*` or `lg:row-start-*`; later utilities win.

## Props Reference

### BentoShowcase

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The cards. Any mix of the named parts and `BentoShowcase.Card`. |
| `className` | `string` | — | Applied to the section (white in light mode, black in dark). Add `rounded-[36px]` inside a container. |

### BentoShowcase.Card

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"cream" \| "ice" \| "lilac" \| "sky" \| "butter" \| "ink"` | `"cream"` | The card's colour. Every pastel has a deep dark-mode counterpart; `ink` is the contrast card and flips (dark on light, light on dark); `butter` is the accent and stays yellow on both. Use `text-current/…` for secondary text so it follows the tone. |
| `label` | `ReactNode` | — | Small caption in the top-right corner. |
| `className` | `string` | — | Grid placement, padding, minimum height. |

### BentoShowcase.Hero

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `photo`, `photoAlt` | `string` | — | The portrait, shown in an arch. Use a picture with the subject in the upper middle. |
| `chat` | `&#123; from, fromRole?, message, as, reply, avatar? &#125;` | — | The customer's message and the reply. `as` is the name the reply is sent under. |
| `chip` | `string` | `"Virtual agent"` | The yellow chip under the chat. |
| `avatars` | `string[]` | `[]` | Small overlapping faces under the headline. |
| `label` | `ReactNode` | `"Managed call centre"` | Top-right caption. |
| `children` | `ReactNode` | — | The headline. An `<em>` inside it is set in the serif italic. |

### BentoShowcase.CaseStudies

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `&#123; quote, metrics: &#123; value, label? &#125;[] &#125;[]` | — | Up to three results on the laptop screen, each a quote over two figures. |
| `rating`, `reviews` | `number` | `5`, — | Stars in the corner and the count under them. |
| `logo` | `ReactNode` | a black disc | Mark shown before the stars — your own logo, or `null` for none. |
| `title` | `string` | `"Client wins"` | Heading on the screen; wraps to two lines. |

### BentoShowcase.Headline

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `photo`, `photoAlt` | `string` | — | Small picture in the top-left, clipped to a pill. |
| `label` | `ReactNode` | `"Call handling"` | Top-right caption. |
| `children` | `ReactNode` | — | The line. The `<em>` phrase takes its own line in the serif italic with a scribble under it; add `<br />` where the sans lines should break. |

### BentoShowcase.Stats

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `&#123; value, caption, tone?, ornament? &#125;[]` | — | Figures that scroll up. `ornament` is `"spheres"`, `"ring"` or `"drops"`, drawn in CSS. |
| `speed` | `number` | `16` | Seconds per loop. |

### BentoShowcase.Phone

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `plans` | `[BentoPlan, BentoPlan?]` | — | The first plan is shown in full (`rank`, `name`, `price`, `note`, `image`, `benefits`, `action`); the second only needs `rank`, `name` and `image`. |
| `onAction` | `() => void` | — | Click handler for the button on the screen. |

### BentoShowcase.Team

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `photos` | `&#123; src, alt? &#125;[]` | — | Portraits that scroll left as ellipses, alternating high and low. |
| `stat` | `&#123; value, caption &#125;` | — | A figure repeated in a disc after every other photo. |
| `speed` | `number` | `36` | Seconds per loop. |

## Works with other components

- Follow it with [Pricing](https://avaraui.com/docs/nextjs/pricing) or [CTA Section](https://avaraui.com/docs/nextjs/cta-section).
- Use [Platform Grid](https://avaraui.com/docs/nextjs/platform-grid) for a denser catalogue of tools.
- Several parts are [Marquee](https://avaraui.com/docs/nextjs/marquee) and [Chat Bubble](https://avaraui.com/docs/nextjs/chat-bubble) that you can also use alone.

## Your own card

Every part renders through `BentoShowcase.Card`, and so can yours. It takes a `tone`, an optional top-right `label`, and the grid placement as ordinary Tailwind — the grid is `3fr 2fr 3fr` across, rows of `15rem`, at `lg`; two columns at `md`.

```tsx
<BentoShowcase>
  <BentoShowcase.Card tone="butter" label="Office hours" className="min-h-[15rem] p-6 lg:col-start-2 lg:row-start-1">
    <p className="text-[1.6rem] font-semibold tracking-tight">24/7</p>
    <p className="mt-1 text-sm text-current/60">Someone always picks up.</p>
  </BentoShowcase.Card>
  {/* …the rest */}
</BentoShowcase>
```

The built-in parts carry their own placement (`Hero` is column 1, rows 1–2; `Phone` is column 3, rows 2–3, and so on). Pass `className` with your own `lg:col-start-*` / `lg:row-start-*` to move one — later utilities win.

## How do I add my own card?

Render `BentoShowcase.Card` with a `tone`, an optional top-right `label` and your own grid placement as Tailwind classes. It uses `3fr 2fr 3fr` columns and `15rem` rows at `lg`.

## Can I drop or reorder cards?

Yes. Each part is a child, so leave one out, change the order or move it with `className`.

## What does reduced motion change?

The figures and the team strip stay put and the content is still readable. The chat appears without its pop-in.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/bento-showcase
