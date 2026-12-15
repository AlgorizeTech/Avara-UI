---
title: "Shadcn Ribbon Drift"
description: "Shadcn Ribbon Drift. A hero showcase card with two floating marquee ribbons, an animated gradient backdrop, a 3D illustration and a frosted glass promo card."
url: https://avaraui.com/docs/nextjs/ribbon-drift
---

# Shadcn Ribbon Drift

A hero showcase card with two floating infinite marquee ribbons, a softly drifting gradient backdrop, a centre 3D illustration and a frosted glass promo card.

Originally the visual counterpart for authentication layouts, it works as a standalone card on landing pages, onboarding heroes and product showcases.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/ribbon-logos.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/ribbon-logos
```

### Cross Ribbon Logos

Two criss-crossing marquee ribbons of brand logos over a frosted, softly drifting gradient.

- Render `RibbonLogos` for the two intersecting brand ribbons, with `logosTop` and `logosBottom` as `{ name, logo }[]`.
- `speed` is the seconds one marquee takes to scroll (48 by default).

```tsx
import { RibbonLogos } from "@/components/custom/blocks/RibbonLogosBlock";

export default function CrossRibbonLogosExample() {
  return (
    <div className="w-full min-h-[460px] p-2 sm:p-6 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <RibbonLogos
          title="Trusted by leading brands worldwide"
          color="primary"
          speed={48}
          pauseOnHover={true}
          className="w-full rounded-2xl sm:rounded-3xl"
          // Optional custom background color override:
          // bgColor="#F8C83C"
        />
      </div>
    </div>
  );
}
```

## About Shadcn Ribbon Drift

**What it is.** **Shadcn Ribbon Drift** (`RibbonDriftBlock`) is a hero showcase card pairing two angled infinite marquee ribbons with a drifting ambient gradient backdrop, central 3D artwork, and a frosted glass promo overlay.

**How it is built.** The hero card (`ribbon-drift`) has a split promo card and dual tilted ribbons, with configurable `speed`, `ribbonsTop`, `ribbonsBottom`, and `color` accents. The intersecting brand logo ribbons are their own item, `RibbonLogos` (`ribbon-logos`).

**When to use it.** Use it for authentication side-panels, product launch heroes, onboarding cards, and partner ecosystem showcases.

## For AI agents

**When to use**

- Authentication side-panels, product launch heroes
- Onboarding cards, partner ecosystem showcases

**When not to use**

- A plain logo ticker: use [Marquee](https://avaraui.com/docs/reactjs/marquee)
- A single frosted panel: use [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel)

**Agent notes**

- Two items: ask the user which look they want, then install only that one. `RibbonDriftBlock` (`ribbon-drift`, from `@/components/custom/blocks/RibbonDriftBlock`) is the frosted promo card hero and takes `speed` (seconds per pass, default `48`), `ribbonsTop`, `ribbonsBottom`, and `color`. `RibbonLogos` (`ribbon-logos`, from `@/components/custom/blocks/RibbonLogosBlock`) is the intersecting brand logo ribbons and takes `logosTop`, `logosBottom`, `bgColor`, `speed` and `color`.
- `variant="cross-logos"` on `RibbonDriftBlock` still works and forwards to `RibbonLogos`, but it makes `ribbon-drift` install the logos item too. Do not use it in new code.
- Tunes glow, diamond separators, and hover accents automatically from `color`.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/ribbon-drift

**When to use it.** Two infinite marquee ribbons over an ambient, drifting gradient background, in two looks: a brand-logo strip with criss-crossing ribbons, or a hero card with a central 3D character and a frosted promo.

**Gotchas:**

- Each look is its own item (`ribbon-logos` renders `RibbonLogos`, `ribbon-drift` renders `RibbonDriftBlock`): install only the one the user picks. The old `variant="cross-logos"` on `RibbonDriftBlock` still works but installs both.
- `color` tunes the ambient glow for either look; `bgColor` overrides the background with a custom colour.

### The 2 variants

1. **Cross ribbon logos** (`cross-logos`): Two criss-crossing logo marquees with frosted glass blur over an ambient drift background.
   - Live: https://avaraui.com/view/ribbon-drift/cross-logos
   - Best for: a trusted-by or partner strip that should feel animated
   - Avoid if: you have no brand logos to show; you want a hero card with a central illustration
   - Traits: criss-crossing ribbons, brand logos, frosted glass, ambient background
   - Install: `npx shadcn@latest add @avara-ui/ribbon-logos`
   - Docs: https://avaraui.com/docs/nextjs/ribbon-drift#cross-ribbon-logos
2. **Hero card** (`default`): Two tilted marquee ribbons around a central 3D character, with a frosted promo card.
   - Live: https://avaraui.com/view/ribbon-drift/default
   - Best for: a hero or promotional banner with a focal illustration
   - Avoid if: you only need a quiet logo strip
   - Traits: tilted ribbons, 3D character, frosted promo card, ambient background
   - Install: `npx shadcn@latest add @avara-ui/ribbon-drift`
   - Docs: https://avaraui.com/docs/nextjs/ribbon-drift#ribbon-drift-hero-card

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `RibbonDriftBlock` / `RibbonLogos` | `variant` | `"default" \| "cross-logos"` | `"default"` | Display variant: `"default"` for the 3D illustration hero card with frosted promo, or `"cross-logos"` for dual criss-crossing infinite brand marquee ribbons. |
| `RibbonLogos` | `title` | `ReactNode` | `"Trusted by leading brands worldwide"` | Heading text displayed centered above the crossing ribbons. |
| `RibbonLogos` | `bgColor` | `string` | `undefined` | Optional custom background color override (e.g. `"#F8C83C"` for warm yellow). When omitted, uses the signature ambient drift background of the original variant. |
| `RibbonDriftBlock` | `image` | `string` | `defaultImage` | Central illustration URL positioned between the layered ribbons. |
| `RibbonDriftBlock` | `imageAlt` | `string` | `"Feature illustration"` | Accessible alt text for the central illustration. |
| `RibbonDriftBlock` | `ribbonsTop` | `string[]` | `defaultRibbonsTop` | Items scrolling in the upper ribbon (tilted at -7deg, drifting left). |
| `RibbonDriftBlock` | `ribbonsBottom` | `string[]` | `defaultRibbonsBottom` | Items scrolling in the lower ribbon (tilted at +5deg in reverse direction). |
| `RibbonDriftBlock` | `promo` | `RibbonDriftPromo \| null` | `defaultPromo` | Floating frosted badge at the bottom featuring an interactive AvatarStack (spring-shift on hover with tooltip) and arrow link (pass `null` to hide). |
| `RibbonDriftBlock` | `color` | `RibbonDriftColor` | `"primary"` | Color theme palette (`"primary"`, `"indigo"`, `"rose"`, `"emerald"`, `"lavender"`, `"amber"`, `"violet"`, `"zinc"`). |
| `RibbonDriftBlock` | `badge` | `ReactNode` | `undefined` | Custom badge or logo node rendered in the top-right frosted pill (overrides the entire pill content). |
| `RibbonDriftBlock` | `logo` | `ReactNode \| string` | `DefaultBrandIcon` | Brand logo image URL string or custom ReactNode / SVG. Defaults to the built-in self-contained vector Avara logo. |
| `RibbonDriftBlock` | `logoDark` | `string` | `undefined` | Optional dark mode brand logo image URL (swapped automatically in dark mode). |
| `RibbonDriftBlock` | `brandName` | `string` | `"Avara"` | Brand name text displayed next to the logo. |
| `RibbonDriftBlock` | `brandAccent` | `string` | `"UI"` | Accent word styled with the active theme color (e.g. `"UI"`). |
| `RibbonDriftBlock` | `logoHref` | `string` | `"#"` | Target link URL for the logo badge. |
| `RibbonDriftBlock` | `logoConfig` | `RibbonDriftLogo` | `&#123; brandName: "Avara", brandAccent: "UI" &#125;` | Optional grouped configuration object for the top-right logo badge. |
| `RibbonDriftBlock` | `rounded` | `string \| number` | `"rounded-3xl"` | Corner radius for the outer card and promo card (e.g. `24`, `"2rem"`, `"rounded-3xl"`). |
| `RibbonDriftBlock` | `marqueeDuration` | `number` | `48` | Loop duration in seconds for the marquee ribbons. |
| `RibbonDriftBlock` | `pauseOnHover` | `boolean` | `false` | Whether the marquee animation pauses when hovering over the card. |
| `RibbonDriftBlock` | `className` | `string` | `undefined` | Custom Tailwind CSS classes applied to the root card container. |

## Works with other components

Combine `RibbonDriftBlock` with [Marquee](https://avaraui.com/docs/reactjs/marquee) for flat infinite logo strips, [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel) for frosted overlays, and [Card](https://avaraui.com/docs/reactjs/card) for companion authentication or onboarding containers.

## How do I change the items in the two ribbons?

Pass string arrays to `ribbonsTop` and `ribbonsBottom` on `RibbonDriftBlock`. The top ribbon is tilted -7deg and drifts left, while the bottom one is tilted +5deg and runs in reverse. Leave them out and the built-in default items are used.

## What is the difference between `default` and `cross-logos`?

`default` is the hero card with a centre 3D illustration, two drifting ribbons and a frosted promo card. `cross-logos` shows two crossing brand-logo ribbons under a centred `title`, with an optional `bgColor` that replaces the ambient drift background.

## How do I change the colour theme of Ribbon Drift?

Set `color` to one of `"primary"`, `"indigo"`, `"rose"`, `"emerald"`, `"lavender"`, `"amber"`, `"violet"` or `"zinc"`. The default is `"primary"`. For the `cross-logos` variant you can instead pass any CSS colour string as `bgColor`, such as `"#F8C83C"`.

## How do I speed up, slow down or pause the ribbon animation?

`marqueeDuration` is the loop length in seconds and defaults to `48`, so a smaller number runs the ribbons faster. Set `pauseOnHover` to `true` to stop the marquee while the pointer is over the card. It is `false` by default.

## How do I replace the logo badge and the promo card?

Use `logo` for a URL string or custom node, `logoDark` for a dark-mode image, and `brandName` with `brandAccent` for the text beside it. `badge` replaces the whole top-right pill, and `promo` takes a `RibbonDriftPromo` object for the frosted card.

---

Live previews and every example: https://avaraui.com/docs/nextjs/ribbon-drift
