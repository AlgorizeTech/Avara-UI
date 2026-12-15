---
title: "Shadcn CTA Section"
description: "A closing call-to-action section in four layouts, chosen with the `variant` prop. Free shadcn/ui CTA Section for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/cta-section
---

# Shadcn CTA Section

A closing call-to-action section in four layouts, chosen with the `variant` prop.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/cta-section.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/cta-section
```

### Concentric Portal — variant="concentric-portal"

A circular lens that expands as you scroll, ringed by orbiting monospace text.

- `phrase="THE CONTENT ARCHITECTURE"` is the text repeated around the portal's rings.
- `autoRotate=true` keeps the rings spinning; `false` holds them still.

```tsx
import { CTASection } from "@/components/custom/blocks/CtaSectionBlock";

export default function ConcentricPortalExample() {
  return (
    <CTASection
      variant="concentric-portal"
      heading="The next 5 days are yours."
      subheading="Access Portal"
      phrase="THE CONTENT ARCHITECTURE"
      ctaText="GET ACCESS"
      ctaHref="#"
      autoRotate={true}
    />
  );
}
```

### Brand Pillars — variant="brand-pillars"

A scorecard synced to the pillar cards: pick a pillar and its scores and meters animate.

- `color="#f95716"` is the accent for the active card, meters and badges.

```tsx
import { CTASection } from "@/components/custom/blocks/CtaSectionBlock";

export default function BrandPillarsExample() {
  return (
    <CTASection
      variant="brand-pillars"
      color="#f95716"
      statement="A strong brand isn't built from a single element. Branding, website, social, and data reinforce each other — together creating a brand that's recognizable, consistent, and effective."
      summaryText='One complete, consistent brand" — 100%'
      ctaText="Boek a demo"
      ctaHref="#"
    />
  );
};
```

### Mobile App Showcase — variant="mobile-app"

Scrolling glides an iPhone from the centre to the left while the headline and app store badges appear on the right.

- `headingAccent="your partner"` sets that phrase of the headline in serif italic.
- `showAppStoreBadges=true` adds the App Store and Google Play download badges.

```tsx
import { CTASection } from "@/components/custom/blocks/CtaSectionBlock";

export default function MobileAppExample() {
  return (
    <div className="w-full max-w-full flex items-center justify-center transition-colors duration-300 relative rounded-2xl">
      <div className="relative z-10 w-full max-w-full min-w-0 flex justify-center">
        <CTASection
          variant="mobile-app"
          badge="Mobile App Available"
          heading={"Aura Clearmind..\nYour partner in wellness."}
          subheading="Find and book your favorite yoga classes, guided meditation, and daily mindful wellness sessions from anywhere with our all-in-one mobile app, designed to bring balance, clarity, and peace to your life."
          appleStoreHref="#"
          googlePlayHref="#"
          userName="Alicia Regis"
          featuredWorkoutTitle="Wellness Workshops"
          workoutDuration="10 Min"
          workoutCalories="300 Kcal"
        />
      </div>
    </div>
  );
};
```

## About Shadcn CTA Section

**What it is.** A call-to-action section with four layouts: `brand-pillars` (a feature list beside a live scorecard), `concentric-portal` (a scroll-driven portal), `mobile-app` (an app showcase with a phone) and `offer-showcase` (a promotional offer). In `brand-pillars`, picking a pillar updates the scorecard, whose scores and meters animate.

**How it is built.** Plain React and CSS with theme tokens and `lucide-react` icons, built with the library's Mobile Mockup, and no animation library. `color` sets the accent and falls back to your primary, and corner rounding follows `var(--radius)`. The layouts stack on small screens without horizontal overflow.

**When to use it.** Use it as the last section before the footer, where you want one clear ask. Pick `offer-showcase` for a promotion, `mobile-app` for an app download and `brand-pillars` for a services pitch.

## For AI agents

**When to use**

- The closing conversion block of a landing page
- A promotional offer, an app download prompt or a services scorecard

**When not to use**

- An email sign-up: use [Newsletter](https://avaraui.com/docs/reactjs/newsletter)
- A top-of-page headline: use [Hero](https://avaraui.com/docs/reactjs/hero)

**Agent notes**

- Import `{ CTASection }` from `@/components/custom/blocks/CtaSectionBlock`. It is one registry item; pick the layout with `variant` and ask the user which one first.
- `color` sets the accent. `brand-pillars` reads `PillarItem[]`; the others take their own copy and image props, listed in the props tables.
- No animation library is needed.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/cta-section

**When to use it.** A closing call-to-action block. Four designs, from a promotional offer card to a mobile app showcase, a scroll-driven portal and a brand scorecard.

**When to use something else:**

- [Pricing](https://avaraui.com/docs/reactjs/pricing): when the next step is choosing a plan and the prices need to be shown.
- [Newsletter](https://avaraui.com/docs/reactjs/newsletter): when the action is an email sign-up.

**Gotchas:**

- All four are looks of the one `cta-section` item: install it once and set `variant` from the index. The default, if you set none, is `brand-pillars`.

### The 4 variants

1. **Offer showcase** (`offer-showcase`): A central promotional offer card with an animated price count-up, flanked by moving image reels.
   - Live: https://avaraui.com/view/cta-section/offer-showcase
   - Best for: a launch offer, lifetime deal or limited-time promotion
   - Avoid if: you have no offer or price to promote; you have no images for the reels
   - Traits: animated price count-up, compare-at price and discount badge, four moving image reels
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"offer-showcase"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#offer-showcase-variant-offer-showcase
2. **Mobile app showcase** (`mobile-app`): An upright Android phone mockup showing your app, with a serif italic highlight in the headline and store buttons.
   - Live: https://avaraui.com/view/cta-section/mobile-app
   - Best for: driving downloads of a mobile app
   - Avoid if: you do not have a mobile app
   - Traits: Pixel 8 phone mockup, App Store and Google Play buttons, serif italic headline phrase
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"mobile-app"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#mobile-app-showcase-variant-mobile-app
3. **Concentric portal** (`concentric-portal`): A scroll-driven circular lens that expands, ringed by slowly rotating orbital text.
   - Live: https://avaraui.com/view/cta-section/concentric-portal
   - Best for: a memorable closing moment for a launch or event page
   - Avoid if: you want a plain, quick-to-read call to action
   - Traits: scroll-scrubbed expansion, rotating text orbits, monospace orbit text
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"concentric-portal"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#concentric-portal-variant-concentric-portal
4. **Brand pillars** (`brand-pillars`): An interactive scorecard of brand pillars with live progress meters that recalculate as you choose.
   - Live: https://avaraui.com/view/cta-section/brand-pillars
   - Best for: agencies and services that want to show what they offer before the ask
   - Avoid if: you want a single headline and button
   - Traits: interactive pillars, live score recalculation, accent colour, the default variant
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"brand-pillars"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#brand-pillars-variant-brand-pillars

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"brand-pillars" \| "minimal" \| "split" \| "concentric-portal" \| "orbital-lens"` | `"brand-pillars"` | Visual mode. `"concentric-portal"` renders the scroll-driven expanding circular lens with gyroscopic monospace orbital text and segmented actions; `"brand-pillars"` renders the interactive scorecard ecosystem. |
| `phrase` | `string` | `"THE CONTENT ARCHITECTURE"` | Monospace uppercase text string repeated around the concentric orbital rings in `concentric-portal` variant. |
| `autoRotate` | `boolean` | `true` | Controls continuous automatic ambient spinning of the concentric text rings. Set to `false` to keep them static. |
| `scrollProgress` | `number` | `undefined` | Optional manual scroll progress (`0` to `1`). When provided, locks the concentric portal expansion to a specific progression without requiring scroll track. |
| `color` | `string` | `"#f95716"` | Primary accent color. Accepts hex colors (e.g. `"#f95716"`), CSS variables (`"var(--primary)"`), or preset names (`"orange"`, `"primary"`, `"indigo"`, `"rose"`, `"emerald"`). |
| `heading` | `string` | `undefined` | Optional main section heading. |
| `subheading` | `string` | `undefined` | Optional eyebrow label above the heading. |
| `statement` | `string` | Standard statement | The primary bold philosophy statement rendered on the scorecard panel. |
| `pillars` | `PillarItem[]` | `DEFAULT_PILLARS` | Array of 4 pillar objects containing `id`, `eyebrow`, `title`, `description`, `score`, and optional `icon`. |
| `summaryText` | `string` | `'One complete, consistent brand" — 100%'` | Text displayed inside the bottom summary bar. |
| `summaryScore` | `string \| number` | `"50%"` | Metric or score shown on the summary bar. |
| `ctaText` | `string` | `"Get Started"` | Call-to-action button label. |
| `ctaHref` | `string` | `"#"` | Link destination for the CTA button. |
| `rounded` | `string \| number` | `"var(--radius, 16px)"` | Corner rounding radius for the cards, panels, and buttons. |
| `className` | `string` | `undefined` | Custom Tailwind CSS classes applied to the root section element. |

## Works with other components

- Place it above [Footer](https://avaraui.com/docs/reactjs/footer) as the last ask.
- Put [Review Section](https://avaraui.com/docs/reactjs/reviews) or [Counter Section](https://avaraui.com/docs/reactjs/counter-section) above it so proof leads into the ask.
- Use [Newsletter](https://avaraui.com/docs/reactjs/newsletter) instead when the ask is an email address.

## Which CTA layout should I pick?

Use `offer-showcase` for a promotion, `mobile-app` for an app download, `concentric-portal` for a bold scroll-led close and `brand-pillars` for a feature scorecard. All four are the one `cta-section` item.

## How do I change the accent colour?

Pass `color`. Without it the section uses your theme's primary through `var(--primary)`.

## Does it stack on phones?

Yes. The two-column layouts become a single column, and the section avoids horizontal overflow.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/cta-section
