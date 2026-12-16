---
title: "Shadcn CTA Section"
description: "Shadcn CTA Section. A closing call-to-action section: a newsletter card with a liquid-fill subscribe button and a hanging sponsor tab, plus the scorecard."
url: https://avaraui.com/docs/nextjs/cta-section
---

# Shadcn CTA Section

A closing call-to-action section: a newsletter card with a liquid-fill subscribe button and a hanging sponsor tab, plus the scorecard, portal, offer and app layouts.

## CTA layouts

The `cta-section` item: five designs picked with `variant`.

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

## Sign-up CTA

The `cta-signup` item: an email field that confirms in place, with proof and a live product peek.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/cta-signup.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/cta-signup
```

## Developer tool beta waitlist

A closing sign-up for a product in beta: the form, proof beside the button and a trend line that draws itself in.

- `onSubmit` may be async. Resolve to show the confirmation, throw to stay on the form with your message. The wiring is below the examples.

```tsx
import { CtaSignup } from "@/components/custom/blocks/CtaSignupBlock";

export default function DeveloperToolBeta() {
  return (
    <CtaSignup
      badge="Private beta · 312 spots left"
      note="One email when your invite is ready. Nothing else."
      audiences={[
        {
          id: "developers",
          label: "Developers",
          heading: "Deploy in seconds, debug in minutes",
          accent: "debug in minutes",
          description:
            "Push to Git and get a preview URL, traces and rollbacks without writing a single pipeline file.",
          points: ["Preview every pull request", "Roll back with one click", "Logs and traces in one view"],
          action: "Request an invite",
          preview: {
            title: "Last 24 hours",
            metric: { label: "Deploys", value: 86, change: "-42% build time" },
            series: [8, 14, 11, 19, 16, 25, 22, 30],
            activity: [
              { name: "web · main", note: "Deployed in 14s", badge: "Live" },
              { name: "api · feat/billing", note: "Preview ready", badge: "Preview" },
              { name: "docs · fix/typo", note: "Build passed", badge: "Passed" },
            ],
          },
        },
      ]}
      proof={{
        avatars: [
          { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg", alt: "Tom" },
          { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg", alt: "Ana" },
          { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790166049/pexels-photo-7658387-1790166052226.jpg", alt: "Ivy" },
        ],
        label: "Used by 1,800 developers at 140 companies",
      }}
      ticker={[
        { name: "Kai", action: "deployed to production" },
        { name: "Noor", action: "rolled back in 3 s" },
      ]}
      successTitle="You're in the queue"
      successMessage="We'll send your invite to {email} as soon as a spot opens."
    />
  );
}
```

### Connect your endpoint

```tsx
import { CtaSignup } from "@/components/custom/blocks/CtaSignupBlock";

// Resolve to show the confirmation. Throw to keep the form and show the message.
export default function Signup() {
  return (
    <CtaSignup
      onSubmit={async ({ email, audience }) => {
        const res = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, audience }),
        });
        if (!res.ok) throw new Error("We couldn't save that address. Try again in a moment.");
      }}
    />
  );
}
```

## About Shadcn CTA Section

**What it is.** Two items on one page. `cta-section` is the set of layouts: `subscribe-folder`, `brand-pillars`, `concentric-portal`, `mobile-app` and `offer-showcase`. `cta-signup` is a sign-up closing section: an email field that turns into a confirmation, rating and avatar proof beside the button and a live product preview.

**How it is built.** Both are theme-token surfaces separated by soft shadows. Copy and controls rise out of a blur one after another, and `subscribe-folder` reuses the Liquid Fill Button from Action Buttons for its submit. `cta-signup` is plain React and CSS keyframes, composed from the Pill Tabs, Avatar Stack and animated icons items. Looping parts pause off screen and everything shows its end state under `prefers-reduced-motion`.

**When to use it.** Use `cta-signup` as the last section before the footer when the ask is an email address. It is a card, so give it a `max-w-6xl` column. Use `cta-section` for a promotion, an app download or a services pitch.

## For AI agents

**When to use**

- The closing conversion block of a landing page
- An email sign-up or waitlist with proof and a product peek (`cta-signup`)
- A promotional offer, an app download prompt or a services scorecard (`cta-section`)

**When not to use**

- A bare email box with no pitch: use [Newsletter](https://avaraui.com/docs/reactjs/newsletter)
- A top-of-page headline: use [Hero](https://avaraui.com/docs/reactjs/hero)

**Agent notes**

- Two items: `cta-signup` (import `{ CtaSignup }` from `@/components/custom/blocks/CtaSignupBlock`) and `cta-section` (import `{ CTASection }` from `@/components/custom/blocks/CtaSectionBlock`). Ask which one the user wants, then install only that item.
- `cta-signup` takes `audiences` (one is enough) with a `preview` each; pass `onSubmit` to post the email, or the form only simulates a request. Keep it in a column no wider than `max-w-6xl`.
- `cta-section` picks its layout with `variant`; ask the user which one first. `subscribe-folder` needs `onSubscribe(email)` wired to the user's endpoint.

**Ask before you pick.** This page has 6 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 6 options as live previews: https://avaraui.com/view/cta-section

**When to use it.** A closing call-to-action block. Five designs, from a newsletter card with a hanging sponsor tab to a promotional offer card to a mobile app showcase, a scroll-driven portal and a brand scorecard.

**When to use something else:**

- [Pricing](https://avaraui.com/docs/reactjs/pricing): when the next step is choosing a plan and the prices need to be shown.
- [Newsletter](https://avaraui.com/docs/reactjs/newsletter): when the action is an email sign-up.

**Gotchas:**

- Five looks share the `cta-section` item: install it once and set `variant` from the index. The developer waitlist is the separate `cta-signup` item. The default, if you set none, is `brand-pillars`.

### The 6 variants

1. **Developer beta waitlist** (`developer-waitlist`): A sign-up section for a developer tool beta, in its own `cta-signup` item with no `variant` prop.
   - Live: https://avaraui.com/view/cta-section/developer-waitlist
   - Best for: a beta or waitlist sign-up for a developer product
   - Avoid if: you want a promotional offer or an app download close
   - Traits: sign-up form, own item
   - Install: `npx shadcn@latest add @avara-ui/cta-signup`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#developer-tool-beta-waitlist
2. **Subscribe folder** (`subscribe-folder`): A newsletter card with an email field, a liquid-fill Subscribe button and a logo marquee, under a folder-tab step.
   - Live: https://avaraui.com/view/cta-section/subscribe-folder
   - Best for: a newsletter or waitlist close with a row of sponsors or customers beneath it
   - Avoid if: there is nothing to put on the tab and you only need a bare form
   - Traits: liquid-fill submit button, folder-tab step with a concave curve, blur-in copy
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"subscribe-folder"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#subscribe-folder-variant-subscribe-folder
3. **Offer showcase** (`offer-showcase`): A central promotional offer card with an animated price count-up, flanked by moving image reels.
   - Live: https://avaraui.com/view/cta-section/offer-showcase
   - Best for: a launch offer, lifetime deal or limited-time promotion
   - Avoid if: you have no offer or price to promote; you have no images for the reels
   - Traits: animated price count-up, compare-at price and discount badge, four moving image reels
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"offer-showcase"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#offer-showcase-variant-offer-showcase
4. **Mobile app showcase** (`mobile-app`): An upright Android phone mockup showing your app, with a serif italic highlight in the headline and store buttons.
   - Live: https://avaraui.com/view/cta-section/mobile-app
   - Best for: driving downloads of a mobile app
   - Avoid if: you do not have a mobile app
   - Traits: Pixel 8 phone mockup, App Store and Google Play buttons, serif italic headline phrase
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"mobile-app"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#mobile-app-showcase-variant-mobile-app
5. **Concentric portal** (`concentric-portal`): A scroll-driven circular lens that expands, ringed by slowly rotating orbital text.
   - Live: https://avaraui.com/view/cta-section/concentric-portal
   - Best for: a memorable closing moment for a launch or event page
   - Avoid if: you want a plain, quick-to-read call to action
   - Traits: scroll-scrubbed expansion, rotating text orbits, monospace orbit text
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"concentric-portal"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#concentric-portal-variant-concentric-portal
6. **Brand pillars** (`brand-pillars`): An interactive scorecard of brand pillars with live progress meters that recalculate as you choose.
   - Live: https://avaraui.com/view/cta-section/brand-pillars
   - Best for: agencies and services that want to show what they offer before the ask
   - Avoid if: you want a single headline and button
   - Traits: interactive pillars, live score recalculation, accent colour, the default variant
   - Install: `npx shadcn@latest add @avara-ui/cta-section`
   - Set these props: `{"variant":"brand-pillars"}`
   - Docs: https://avaraui.com/docs/nextjs/cta-section#brand-pillars-variant-brand-pillars

## Props Reference

### CtaSignup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `audiences` | `CtaSignupAudience[]` | Teams and Agencies | One pitch each: `id`, `label`, `icon`, `heading`, `accent`, `description`, `points`, `action` and `preview`. The switch shows from two. |
| `defaultAudience` | `string` | first audience | The `id` shown first. |
| `onAudienceChange` | `(id: string) => void` | `undefined` | Called when the switch moves. |
| `onSubmit` | `({"({ email, audience }) => void \| Promise<void>"})` | simulated request | Resolve to show the confirmation; throw to stay on the form and show the error message. |
| `badge` | `string` | "Early access · 2,400 teams already in" | The live pill above the heading. |
| `placeholder`, `note` | `string` | `"you@company.com"`, `"No credit card · Cancel anytime"` | The field hint and the fine print under the form. |
| `proof` | `{ avatars, rating?, label }` | five faces, 4.9 | Avatars, a star rating out of five and a caption. |
| `ticker` | `{ name, action, avatar? }[]` | three joins | Up to three names that drift over the preview. Pass `[]` to hide it. |
| `successTitle`, `successMessage` | `string` | "You're on the list" | The confirmation. `{email}` in the message becomes the address. |

### CTASection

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
| `onSubscribe` | `(email: string) => void \| Promise<void>` | `undefined` | `subscribe-folder`: runs with the email. Resolve to pour the confirmation, throw to stay on the form. |
| `sponsors` | `CtaSponsor[]` | ten sample logos | `subscribe-folder`: the logo marquee, each `{ name, logo?, href? }`. |
| `placeholder`, `successText`, `image` | `string` | sample copy | `subscribe-folder`: email placeholder, message over the button once it works, and a photo behind the cards (a drawn facade shows without it). |
| `ctaText` | `string` | `"Get Started"` | Call-to-action button label. |
| `ctaHref` | `string` | `"#"` | Link destination for the CTA button. |
| `rounded` | `string \| number` | `"var(--radius, 16px)"` | Corner rounding radius for the cards, panels, and buttons. |
| `className` | `string` | `undefined` | Custom Tailwind CSS classes applied to the root section element. |

## Works with other components

- Place it above [Footer](https://avaraui.com/docs/reactjs/footer) as the last ask.
- Put [Review Section](https://avaraui.com/docs/reactjs/reviews) or [Counter Section](https://avaraui.com/docs/reactjs/counter-section) above it so proof leads into the ask.
- Use [Newsletter](https://avaraui.com/docs/reactjs/newsletter) instead when the page only needs an email box.
- Pair `cta-signup` with [FAQ Section](https://avaraui.com/docs/reactjs/faq-section) above it to answer the last doubts before the form.

## Which CTA do I install?

Install `cta-section` with `variant="subscribe-folder"` for a newsletter card with sponsors, or `cta-signup` for a sign-up with a product peek and proof. Install `cta-section` for `offer-showcase` (a promotion), `mobile-app` (an app download), `concentric-portal` (a scroll-led close) or `brand-pillars` (a feature scorecard). They are separate items, so a project only receives the one it uses.

## How do I send the email to my backend?

Pass `onSubmit`. It receives `{ email, audience }`; resolve to show the confirmation or throw an `Error` to keep the form and show its message. Without it the form only waits 800 ms and confirms.

## How do I change the logos on the subscribe folder?

Pass `sponsors` as `{ name, logo?, href? }` entries. `logo` is any node, such as an `img` or an SVG, drawn in one colour. An empty list hides the marquee.

## How do I change the accent colour?

Both items follow your theme's `--primary`. Set it on a wrapper or pick a preset on the Themes page; `cta-signup` has no `color` prop.

## Does it respect reduced motion?

Yes. With `prefers-reduced-motion` the count-up, trend line, pulse and ticker stop, the first join stays visible and the form still confirms.

## Can I use it without Next.js?

Yes. Neither item imports from `next/*`, so they work in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/cta-section
