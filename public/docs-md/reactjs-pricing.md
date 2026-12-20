---
title: "Shadcn Pricing Section"
description: "Pricing sections: tiered, dot-matrix, scale, elegant and bordered plan cards, a quote builder, a comparison table and a usage slider. Free shadcn/ui block."
url: https://avaraui.com/docs/nextjs/pricing
---

# Shadcn Pricing Section

Responsive pricing sections in twelve layouts, from a spotlight plan grid to a comparison table and a quote builder, in light and dark.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/pricing-slider.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/pricing-slider
```

### Usage slider

- Set `variant="slider"` for a volume-based range slider pricing tier.
- `data` on `PricingSlider` defines the volume tiers — dragging updates the tier, price and included limits together.

```tsx
import { PricingSlider } from "@/components/custom/blocks/PricingSliderBlock";

export default function UsagePricing() {
  return (
    <PricingSlider
      title="Usage Based Pricing"
      subtitle="Scale your pricing as your traffic grows."
      basePrice={29}
      pricePerStep={10}
      minViews="10k Views"
      maxViews="1M+ Views"
      buttonText="Start 14-Day Free Trial"
      color="primary"
      counting={true}
    />
  );
}
```

## About Shadcn Pricing Section

**What it is.** Twelve independent layouts, each its own item: `pricing-spotlight`, `pricing-engagement`, `pricing-retainer`, `pricing-cards`, `pricing-scale`, `pricing-dot-pattern`, `pricing-plans-pro`, `pricing-builder`, `pricing-table`, `pricing-slider`, `pricing-typographic` and `pricing-plans`. `PricingCards` also has `elegant` and `bordered` looks through its `variant` prop. They share one accent colour engine, so the theme colour reaches badges, gradients, glows and buttons.

**How it is built.** Plain React and CSS with theme tokens and `lucide-react` icons, and no animation library. It installs with the library's Button, Tilted Card and Toggle Group. Links render through `linkComponent`, which defaults to `<a>`, and the accent is set in `ui/pricing-theme.ts`, which installs alongside.

**When to use it.** Use `PricingSpotlight` for a modern SaaS plan grid, `PricingEngagement` or `PricingRetainer` for agency and studio retainers, `PricingCards` for classic tiers, `PricingTable` when plans differ by many features, `PricingSlider` for usage-based pricing and `PricingBuilder` or `PricingPlans` when buyers assemble a quote from modules or services. Pick `PricingTypographic` for an editorial price menu.

## For AI agents

**When to use**

- A landing-page pricing section with two to four plans (`PricingCards`, `PricingScale`, `PricingDotPattern`, `PricingPlansPro`)
- A feature-by-feature comparison (`PricingTable`) or usage-based pricing (`PricingSlider`)
- A quote builder or a service checklist (`PricingBuilder`, `PricingPlans`)

**When not to use**

- A checkout or payment form: use [Form](https://avaraui.com/docs/reactjs/form)
- A short list of benefits with no prices: use [Platform Grid](https://avaraui.com/docs/reactjs/platform-grid)

**Agent notes**

- Nine registry items, one per layout: ask the user which look they want, then install only that item. Import it from its own file, for example `{ PricingCards }` from `@/components/custom/blocks/PricingCardsBlock` (the others are `PricingScaleBlock`, `PricingDotPatternBlock`, `PricingPlansProBlock`, `PricingBuilderBlock`, `PricingTableBlock`, `PricingSliderBlock`, `PricingTypographicBlock`, `PricingPlansBlock`).
- `PricingCards` takes `data` (`PricingData`, tabs that each hold `plans`) and a `variant` of `default | elegant | bordered`; the other layouts take their own `data` shape, listed in the props tables below.
- The old `Pricing` file still re-exports every layout (and the old `variant` values) for one release. Do not use it in new code.
- Pass `linkComponent={Link}` in Next.js to keep client-side navigation.

**Ask before you pick.** This page has 14 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 14 options as live previews: https://avaraui.com/view/pricing

**When to use it.** A pricing section. Fifteen designs: card grids, distinctive card layouts, interactive calculators and builders, and comparison or editorial formats.

**When to use something else:**

- [CTA Section](https://avaraui.com/docs/reactjs/cta-section): for a closing call to action rather than a price list.

**Gotchas:**

- Each look installs as its own item (`pricing-cards` for the four card skins, then `pricing-spotlight`, `pricing-engagement`, `pricing-retainer`, `pricing-scale`, `pricing-dot-pattern`, `pricing-plans-pro`, `pricing-builder`, `pricing-plans`, `pricing-slider`, `pricing-table`, `pricing-typographic`). Install only the one the user picks.
- Each look takes its plans in its own shape (`plans`, `tabs`, a `{ monthly, annually }` pair, modules for the builder). Read the page's Markdown for the data shape of the chosen look.

### The 14 variants

1. **Tiered cards** (`tiered-cards`): The classic three-column subscription layout: one card per plan with a billing-cycle tab strip above.
   - Live: https://avaraui.com/view/pricing/tiered-cards
   - Best for: a standard subscription pricing page
   - Avoid if: you want an interactive calculator or a feature-by-feature comparison
   - Traits: one card per plan, billing-cycle tabs, popular plan scales up with a tilt on hover
   - Install: `npx shadcn@latest add @avara-ui/pricing-cards`
   - Docs: https://avaraui.com/docs/nextjs/pricing#tiered-cards
2. **Elegant cards** (`elegant-cards`): Tiered cards with a lighter type scale and a top-border accent that lifts on hover.
   - Live: https://avaraui.com/view/pricing/elegant-cards
   - Best for: refined brands that want a quieter pricing section
   - Avoid if: you want a bold, high-contrast pricing section
   - Traits: light type, top-border accent, static numbers (no price counting)
   - Install: `npx shadcn@latest add @avara-ui/pricing-cards`
   - Set these props: `{"variant":"elegant"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#elegant-cards
3. **Bordered cards** (`bordered-cards`): A neo-brutalist take: square corners, thick borders and offset shadows.
   - Live: https://avaraui.com/view/pricing/bordered-cards
   - Best for: bold, playful or developer-leaning brands
   - Avoid if: your brand is soft, formal or luxury
   - Traits: square corners, thick borders, offset shadows
   - Install: `npx shadcn@latest add @avara-ui/pricing-cards`
   - Set these props: `{"variant":"bordered"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#bordered-cards
4. **Spotlight plans** (`spotlight-plans`): Three plans with a sliding billing switch, a pointer-following glow and a highlighted recommended plan.
   - Live: https://avaraui.com/view/pricing/spotlight-plans
   - Best for: a SaaS pricing page that wants a recommended plan to stand out
   - Avoid if: you want a static, quiet layout
   - Traits: billing switch, pointer-following glow, recommended plan
   - Install: `npx shadcn@latest add @avara-ui/pricing-spotlight`
   - Docs: https://avaraui.com/docs/nextjs/pricing#spotlight-plans
5. **Dot matrix cards** (`dot-matrix-cards`): Minimalist cards with a dot-matrix header pattern, corner angle brackets and a glow on the featured plan.
   - Live: https://avaraui.com/view/pricing/dot-matrix-cards
   - Best for: technical and developer products that want a crafted, minimalist look
   - Avoid if: you want conventional, friendly cards
   - Traits: dot-matrix pattern, corner frame accents, featured glow
   - Install: `npx shadcn@latest add @avara-ui/pricing-dot-pattern`
   - Docs: https://avaraui.com/docs/nextjs/pricing#dot-matrix-cards
6. **Scale cards** (`scale-cards`): Two-plan launch and scale cards with a monthly or annual toggle and a strategy-call banner below.
   - Live: https://avaraui.com/view/pricing/scale-cards
   - Best for: services or products with two clear plans and a sales call as the next step
   - Avoid if: you have three or more plans
   - Traits: two plans, monthly and annual toggle, bottom call-to-action banner
   - Install: `npx shadcn@latest add @avara-ui/pricing-scale`
   - Docs: https://avaraui.com/docs/nextjs/pricing#scale-cards
7. **Selectable workspace plans** (`selectable-plans`): Selectable plans with a monthly or annual switch, a team-seat stepper and an orbiting border on the chosen plan.
   - Live: https://avaraui.com/view/pricing/selectable-plans
   - Best for: team products priced per seat, where the visitor picks a plan and a team size
   - Avoid if: your pricing is not per seat
   - Traits: selectable plans, monthly and annual switch, seat stepper, mobile accordion view
   - Install: `npx shadcn@latest add @avara-ui/pricing-plans-pro`
   - Docs: https://avaraui.com/docs/nextjs/pricing#selectable-workspace-plans
8. **Engagement tiers** (`engagement-tiers`): Agency and studio tiers in square cards, with a social-proof row and a monthly or annual switch.
   - Live: https://avaraui.com/view/pricing/engagement-tiers
   - Best for: agencies and studios selling engagement tiers
   - Avoid if: you sell a self-serve subscription
   - Traits: square cards, social-proof row, monthly and annual switch, fixed-title custom plan
   - Install: `npx shadcn@latest add @avara-ui/pricing-engagement`
   - Docs: https://avaraui.com/docs/nextjs/pricing#engagement-tiers
9. **Quote builder** (`quote-builder`): A modular quote calculator: pick modules and an animated total recalculates.
   - Live: https://avaraui.com/view/pricing/quote-builder
   - Best for: custom-priced services where the visitor assembles the scope
   - Avoid if: you have fixed plans with set prices
   - Traits: modules, animated total, interactive
   - Install: `npx shadcn@latest add @avara-ui/pricing-builder`
   - Docs: https://avaraui.com/docs/nextjs/pricing#quote-builder
10. **Interactive service checklist** (`service-checklist`): A checklist of services the visitor toggles, with a live quote card that estimates the cost.
   - Live: https://avaraui.com/view/pricing/service-checklist
   - Best for: agencies and studios that price by selected services
   - Avoid if: you have fixed subscription plans
   - Traits: service toggles, live quote card, estimated cost
   - Install: `npx shadcn@latest add @avara-ui/pricing-plans`
   - Docs: https://avaraui.com/docs/nextjs/pricing#interactive-service-checklist
11. **Usage slider** (`usage-slider`): A volume range slider: dragging updates the tier, the price and the included limits together.
   - Live: https://avaraui.com/view/pricing/usage-slider
   - Best for: usage-based products priced by volume tiers
   - Avoid if: you charge a flat price per plan
   - Traits: range slider, volume tiers, live price and limits
   - Install: `npx shadcn@latest add @avara-ui/pricing-slider`
   - Docs: https://avaraui.com/docs/nextjs/pricing#usage-slider
12. **Comparison table** (`comparison-table`): A multi-column feature matrix: plans as columns, features as grouped rows with ticks, crosses or text.
   - Live: https://avaraui.com/view/pricing/comparison-table
   - Best for: products with many features where buyers compare plans line by line
   - Avoid if: you have only a few features per plan
   - Traits: plans as columns, grouped feature rows, true, false or text values
   - Install: `npx shadcn@latest add @avara-ui/pricing-table`
   - Docs: https://avaraui.com/docs/nextjs/pricing#comparison-table
13. **Typographic menu** (`typographic-menu`): An editorial horizontal list of plans, with a monthly or yearly toggle.
   - Live: https://avaraui.com/view/pricing/typographic-menu
   - Best for: design-led or editorial sites that want pricing set like a menu
   - Avoid if: you want boxed cards that stand out visually
   - Traits: editorial list, billing-cycle toggle, type-led
   - Install: `npx shadcn@latest add @avara-ui/pricing-typographic`
   - Docs: https://avaraui.com/docs/nextjs/pricing#typographic-menu
14. **Retainer tiers** (`retainer-tiers`): Three monthly retainers that slide in one after another, with a proposal-only third tier.
   - Live: https://avaraui.com/view/pricing/retainer-tiers
   - Best for: service businesses selling monthly retainers with a quoted top tier
   - Avoid if: every plan has a public price
   - Traits: staggered slide-in, proposal-only tier, light and dark mode
   - Install: `npx shadcn@latest add @avara-ui/pricing-retainer`
   - Docs: https://avaraui.com/docs/nextjs/pricing#retainer-tiers

## Props Reference: PricingCards

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `PricingData` | Required | The core data object containing an array of `tabs` (e.g. Monthly vs Annually), which in turn contain an array of `plans`. |
| `variant` | `"default" \| "elegant" \| "bordered"` | `"default"` | The card skin. `bordered` uses neo-brutalist edges, and `elegant` uses a soft accent border on the popular plan. The old `dot-pattern`, `scale` and `plans-pro` values still work through the deprecated `Pricing` file; use `PricingDotPattern`, `PricingScale` or `PricingPlansPro` instead. |
| `title` | `string` | `undefined` | Optional section header title text displayed above the pricing cards. |
| `subtitle` | `string` | `undefined` | Optional subheader text displayed underneath the main title. |
| `badgeText` | `string` | `undefined` | Optional top badge tag text rendered above the section title. |
| `color` | `"indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"indigo"` | Applies global color themes to the "Most Popular" badges, checkmark icons, primary buttons, and gradients. Any custom hex string is resolved through CSS variables. |
| `counting` | `boolean` | `true` | Toggles animated number count-up for price values across all plans. When set to `true`, prices count up smoothly on mount or tab change; when `false`, prices display statically without animation. |

## Props Reference: Other Layouts

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `PricingBuilder` | `counting` | `boolean` | `true` | Controls animated count-up for the calculated total price. |
| `PricingBuilder` | `color` | `PricingColor` | `"indigo"` | Accent for the module toggles, animated total and call to action. |
| `PricingTable` | `data` | `PricingTableData` | Required | `plans` become the columns (one may set `featured`) and `sections` group the feature rows. |
| `PricingTable` | `counting` | `boolean` | `true` | Toggles animated count-up for plan prices in column headers. |
| `PricingTable` | `color` | `PricingColor` | `"indigo"` | Accent for the featured column, checkmarks and buttons. |
| `PricingSlider` | `counting` | `boolean` | `true` | Controls animated count-up when dragging the usage volume slider. |
| `PricingSlider` | `color` | `PricingColor` | `"indigo"` | Accent for the range track, thumb and computed price. |
| `PricingTypographic` | `packages` | `PricingTypographicPlan[]` | Required | A flat list of plans split by `billingCycle`. |
| `PricingTypographic` | `counting` | `boolean` | `true` | Toggles animated count-up for active plan prices. |
| `PricingTypographic` | `color` | `PricingColor` | `"indigo"` | Accent for the active row, price and underline treatment. |
| `PricingPlans` | `services` | `PricingServiceOption[]` | List of selectable service items with pricing, icons and feature bullet points. |
| `PricingPlans` | `color` | `PricingColor` | Accent theme color for selected checkboxes, total calculation and CTA button. |
| `PricingScale` | `plans` | `{ monthly: ScalePlanItem[]; annually: ScalePlanItem[] }` | Object containing `monthly` and `annually` arrays of pricing plan cards with titles, prices, icons and features. |
| `PricingScale` | `badgeText / title / subtitle` | `string` | Custom text props for top pill badge, section heading, and description paragraph. |
| `PricingScale` | `footerTitle / footerSubtitle / footerCtaText / footerCtaHref` | `string` | Configuration props for the bottom strategy call CTA banner. |
| `PricingScale` | `color` | `PricingColor` | Applies accent color to popular plan ring/badge, checkmarks, active toggle, and CTA buttons. |
| `PricingPlansPro` | `plans` | `PlansProItem[]` | `defaultPlansProItems` | Array of selectable plan tiers (`Starter`, `Growth`, `Scale`) with `monthlyPrice`, `yearlyPrice`, `subtitle`, and `features`. |
| `PricingPlansPro` | `layoutMode` | `"responsive" \| "horizontal" \| "vertical"` | `"responsive"` | Renders a 3-column horizontal grid on desktop and automatically switches to a vertical expandable radio stack on mobile screens. |
| `PricingPlansPro` | `scalePriceWithUsers` | `boolean` | `true` | Multiplies each plan's displayed price dynamically as the user adjusts the seat counter stepper. |

## Works with other components

- Follow it with an [Accordion](https://avaraui.com/docs/reactjs/accordion) FAQ that answers billing questions.
- Put a [CTA Section](https://avaraui.com/docs/reactjs/cta-section) or [Review Section](https://avaraui.com/docs/reactjs/reviews) beneath it to close on trust.
- Open the page with a [Hero](https://avaraui.com/docs/reactjs/hero) that links down to the plans.

## Which pricing layout do I install?

Each layout is its own item (`pricing-spotlight`, `pricing-engagement`, `pricing-retainer`, `pricing-cards`, `pricing-scale`, `pricing-dot-pattern`, `pricing-plans-pro`, `pricing-builder`, `pricing-table`, `pricing-slider`, `pricing-typographic`, `pricing-plans`), so you install only the one you use. The old `pricing` item still installs all nine for now. Use the examples above to compare them.

## How do I change the accent colour?

The layouts share one colour engine, so the `color` prop (default `"primary"`) reaches badges, gradients, glows and buttons. Without it they use your theme's primary.

## How do I link the plan buttons?

Pass `linkComponent={Link}` with `Link` from `next/link` for client-side navigation; the default is a plain `<a>`. `PricingPlans` also takes `ctaText` and `ctaHref` for its booking button.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/pricing
