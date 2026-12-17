---
title: "Shadcn Footer"
description: "Nine responsive footer layouts for web apps, SaaS platforms, e-commerce stores and enterprise products. Free shadcn/ui Footer block for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/footer
---

# Shadcn Footer

A responsive footer in seven designs chosen with `variant`, plus eight more footers taken from the templates, each its own install.

<ExampleShowcase headingLevel={2}
name="footer"
columns={1}
installation={Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/footer.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/footer
```}
examples={[
{
title: "Architectural Blueprint & Liquid Ink Footer",
propNotes: [
{
lead: "Use",
prop: "variant",
value: '"architectural-liquid"',
effect:
"an architectural blueprint drafting grid footer featuring 3D isometric brand cube, technical metrics, and interactive liquid ink typography that organically fills and ripples with fluid physics strictly when hovering directly over the text.",
},
{
lead: "Wordmark",
prop: "blueprintWordmark",
value: '"Avara UI"',
effect:
"pass any custom wordmark text directly from usage props (defaults to 'Avara UI').",
},
],
props: {
variant: "architectural-liquid",
blueprintWordmark: "Avara UI",
},
usage: usageArchitecturalLiquid,
code: extractCode("src/components/custom/blocks/FooterBlock.tsx"),
},
{
title: "Editorial Tilted Card Footer",
propNotes: [{ lead: "Use", prop: "variant", value: '"editorial-card"', effect: "an architectural grid studio footer with interactive tabs (Newsletter, Colophon, Privacy Policy), live real-time clock, wireframe globe badge, and a shadow-free tilted CTA card that straightens and lifts on hover." }],
props: { variant: "editorial-card" },
usage: usageEditorial,
code: extractCode("src/components/custom/blocks/FooterBlock.tsx"),
},
{
title: "Snapshot Footer",
propNotes: [
{ lead: "Use", prop: "variant", value: '"snapshot"', effect: "a modern studio footer with sunken interactive cards and an animated say hi sticker that lifts out on hover." },
{ lead: "Logo", prop: "logo", value: '', effect: "replaces default brand mark with your full custom company logo (image string or JSX element)." },
],
props: { variant: "snapshot" },
usage: usageSnapshot,
code: extractCode("src/components/custom/blocks/FooterBlock.tsx"),
},
{
title: "Modern Stack Footer",
propNotes: [
{ lead: "Use", prop: "variant", value: '"modern-stack"', effect: "studio footer with multi-colored cards inspired by modern scroll stack and interactive spring hover physics." },
{ lead: "Logo", prop: "logo", value: '', effect: "replaces default brand mark with your full custom company logo (image string or JSX element)." },
],
props: { variant: "modern-stack" },
usage: usageModernStack,
code: extractCode("src/components/custom/blocks/FooterBlock.tsx"),
},
{
title: "Wordmark Glow Footer",
propNotes: [
{ lead: "Use", prop: "variant", value: '"wordmark-glow"', effect: "a brand footer with solutions columns, direct contact info, legal row, and a giant wordmark that animates in with a staggered spring bounce on scroll alongside a soft pointer glow." },
{ lead: "Logo", prop: "logo", value: '', effect: "full brand logo displayed in top header area; customize via logo or brandName." },
],
props: { variant: "wordmark-glow" },
usage: usageWordmark,
code: extractCode("src/components/custom/blocks/FooterBlock.tsx"),
},
]}
/>

<ExampleShowcase minHeight={390}
name="footer"
columns={1}
installation={Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/footer.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/footer
```}
examples={[
{
title: "Simple Centered Footer",
propNotes: [
{ lead: "Use", prop: "variant", value: '"simple-centered"', effect: "for clean, spacious centered brand logo and navigation pills." },
{ lead: "Logo", prop: "logo", value: '', effect: "replaces default brand icon & text with your full custom logo component or image string." },
],
props: { variant: "simple-centered" },
usage: usageSimple,
code: extractCode("src/components/custom/blocks/FooterBlock.tsx"),
},
{
title: "Quantum Particle Beam Lines Footer",
propNotes: [
{ lead: "Use", prop: "variant", value: '"quantum-particle-beam"', effect: "high-energy quantum particle beam lines with glowing neon nodes." },
{ lead: "Logo", prop: "logo", value: '', effect: "replaces default brand icon & text with your full custom logo component or image string." },
],
props: { variant: "quantum-particle-beam" },
ground: "stone",
usage: usageQuantumBeam,
code: extractCode("src/components/custom/blocks/FooterBlock.tsx"),
},
]}
/>

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/footer-orbique.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/footer-orbique
```

## Footer Orbique: arched footer

- Pass `columns=FooterColumn[]` to set the link columns; link columns and a start-a-conversation email under an arch, a facts card and the brand name filling the base.

```tsx
import { FooterOrbique } from "@/components/custom/blocks/FooterOrbiqueBlock";

export default function FooterOrbiqueExample() {
  return <FooterOrbique />;
}
```

## About Shadcn Footer

**What it is.** One `Footer` component that renders seven different footers: a simple centred one, a quantum particle beam, a snapshot card pile, a modern stack of cards, a giant glowing wordmark, an editorial tilted CTA card and an architectural blueprint with liquid ink type. Pass `sections` for the link columns, `socialLinks` for the social row and per-design objects such as `snapshot` or `editorialCta` for the extra copy.

**How it is built.** Plain React and CSS with theme tokens, `lucide-react` icons and the library's Button and Social Links, and no animation library. Motion comes from the CSS and helpers shipped in the block, and `prefers-reduced-motion` is honoured. The accent follows `color`, which takes a preset name or a hex value.

**Template footers.** Veloce, Mailora, Animora, Artora, Avara, Marvella, Offgrid and Orbique are the footers of the Avara UI templates, each its own item (`footer-veloce`, `footer-mailora` and so on) with its own props. They share one small kit (`ui-footer-kit`) and one data shape, `FooterColumn[]`, so you can swap one for another without changing your links. They follow the theme, so each one has a light and a dark look.

**When to use it.** Use it as the last section of a marketing site, a product site or a store. Pick `simple-centered` or `quantum-particle-beam` for a quiet footer, `wordmark-glow` or `architectural-liquid` for a brand-led finish, and `snapshot`, `modern-stack` or `editorial-card` when the footer should carry a call to action.

## For AI agents

**When to use**

- The closing footer of a landing page, SaaS site, store or portfolio
- A footer that carries a call to action or a large brand wordmark

**When not to use**

- A top bar or menu: use [Navbar](https://avaraui.com/docs/reactjs/navbar)
- A sign-up band above the footer: use [Newsletter](https://avaraui.com/docs/reactjs/newsletter) or [CTA Section](https://avaraui.com/docs/reactjs/cta-section)

**Agent notes**

- Import `{ Footer }` from `@/components/custom/blocks/FooterBlock`. It is one registry item; pick the design with `variant`. Ask the user which design they want first.
- The template footers are separate items: `footer-veloce`, `footer-mailora`, `footer-animora`, `footer-artora`, `footer-avara`, `footer-marvella`, `footer-offgrid`, `footer-orbique`. Import `{ FooterVeloce }` (and so on) from `@/components/custom/blocks/Footer<Name>Block`, install only the one the user picks, and pass `columns` as `FooterColumn[]` (`{ title, links: { label, href }[] }`).
- `sections` takes `FooterLinkSection[]` and `socialLinks` takes `SocialLink[]`; both have defaults, so a first render needs neither.
- Some designs read an extra object: `snapshot`, `wordmarkFooter`, `editorialCta` or `architecturalLiquid`. `wordmark` and `blueprintWordmark` set the giant text.

**Ask before you pick.** This page has 14 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 14 options as live previews: https://avaraui.com/view/footer

**When to use it.** The closing section of a page or app. Nine designs of one component, from a plain centred footer to a blueprint grid with liquid-ink type; each is a different layout, not a restyle.

**When to use something else:**

- [Newsletter](https://avaraui.com/docs/reactjs/newsletter): for a stand-alone sign-up section above the footer.
- [CTA Section](https://avaraui.com/docs/reactjs/cta-section): for a closing call to action that is its own section rather than part of the footer.
- [Navbar](https://avaraui.com/docs/reactjs/navbar): for the site header; the footer only carries links at the bottom of the page.

**Gotchas:**

- The component's own default is `simple-centered`, but the docs preview defaults to `snapshot`. Always pass `variant` explicitly; the chosen look's `props` in the index are the values to set.
- All seven are looks of the one `footer` item: install it once, then set `variant`. Do not install it again per look.
- Each look takes its content through its own prop: `sections` for the link columns of most looks, `editorialCta` for `editorial-card`, `architecturalLiquid` for `architectural-liquid`, `wordmarkFooter` for `wordmark-glow`, `snapshot` for `snapshot` and `modern-stack`. A `sections` array does not reach `editorial-card` or `architectural-liquid`.
- Several names are aliases of a look: `tilted-cta` is `editorial-card`, `heron-blueprint` and `blueprint-liquid` are `architectural-liquid`, `snapshot-stack` is `modern-stack`.

### The 14 variants

1. **Editorial tilted card footer** (`editorial-card`): Grid studio footer with Newsletter, Colophon and Privacy tabs, a live clock, a globe badge and a tilted call-to-action.
   - Live: https://avaraui.com/view/footer/editorial-card
   - Best for: studios, agencies and portfolios that want a strong closing call to action; a footer that carries a newsletter sign-up without a separate section
   - Avoid if: you need several columns of grouped links (it takes a flat menu list, not columns); you want a quiet footer that stays out of the way
   - Traits: tabs, live clock, tilted card, newsletter field, interactive, uses the `footer` item
   - Install: `npx shadcn@latest add @avara-ui/footer`
   - Set these props: `{"variant":"editorial-card"}`
   - Docs: https://avaraui.com/docs/nextjs/footer#editorial-tilted-card-footer
2. **Snapshot footer** (`snapshot`): Modern studio footer with sunken interactive cards, address and hours, and a say-hi sticker that lifts out on hover.
   - Live: https://avaraui.com/view/footer/snapshot
   - Best for: small studios and agencies that want a warm, personal footer with an address and opening hours; a footer that shows a few cards of news or notes
   - Avoid if: you want a plain list of links and nothing else; you want no hover effects
   - Traits: interactive cards, sticker, address and hours, custom logo, uses the `footer` item
   - Install: `npx shadcn@latest add @avara-ui/footer`
   - Set these props: `{"variant":"snapshot"}`
   - Docs: https://avaraui.com/docs/nextjs/footer#snapshot-footer
3. **Modern stack footer** (`modern-stack`): Studio footer made of multi-coloured cards with spring hover physics, in the style of a scroll stack.
   - Live: https://avaraui.com/view/footer/modern-stack
   - Best for: playful, colourful brands, creative studios and consumer products; a footer that feels like part of the page's design rather than an afterthought
   - Avoid if: your brand is sober or single-colour, unless you set each card's `bgColor` and `textColor`; you want a quiet footer
   - Traits: multi-coloured cards, spring hover, interactive, custom logo, uses the `footer` item
   - Install: `npx shadcn@latest add @avara-ui/footer`
   - Set these props: `{"variant":"modern-stack"}`
   - Docs: https://avaraui.com/docs/nextjs/footer#modern-stack-footer
4. **Wordmark glow footer** (`wordmark-glow`): Brand footer with solution columns, contact details and a legal row, under a giant wordmark that bounces in on scroll.
   - Live: https://avaraui.com/view/footer/wordmark-glow
   - Best for: product and SaaS brands with a short name worth showing off; a footer that needs full link columns, direct contact info and a legal row
   - Avoid if: you want a compact footer (the wordmark takes a lot of height); you have no brand name or logo to feature
   - Traits: giant wordmark, scroll reveal, pointer glow, link columns, contact info, legal row, uses the `footer` item
   - Install: `npx shadcn@latest add @avara-ui/footer`
   - Set these props: `{"variant":"wordmark-glow"}`
   - Docs: https://avaraui.com/docs/nextjs/footer#wordmark-glow-footer
5. **Architectural blueprint and liquid ink footer** (`architectural-liquid`): Blueprint grid with a 3D isometric brand cube, technical metrics and a wordmark that fills like liquid ink on hover.
   - Live: https://avaraui.com/view/footer/architectural-liquid
   - Best for: developer tools, AI and technical products that want a statement footer; a footer with an email sign-up, address and directions link built in
   - Avoid if: you want a quiet footer that stays out of the way; you need only a row of links and social icons
   - Traits: blueprint grid, 3D cube, liquid-ink wordmark, email sign-up, address, interactive, uses the `footer` item
   - Install: `npx shadcn@latest add @avara-ui/footer`
   - Set these props: `{"variant":"architectural-liquid"}`
   - Docs: https://avaraui.com/docs/nextjs/footer#architectural-blueprint-liquid-ink-footer
6. **Simple centred footer** (`simple-centered`): Clean, spacious footer: a centred brand logo, navigation pills and a social row.
   - Live: https://avaraui.com/view/footer/simple-centered
   - Best for: most sites that need a standard, low-key footer; portfolios, docs sites and small products
   - Avoid if: you want a footer that makes a statement or carries a sign-up form; you need rich contact details in the footer
   - Traits: centred, navigation pills, social row, minimal, custom logo, uses the `footer` item
   - Install: `npx shadcn@latest add @avara-ui/footer`
   - Set these props: `{"variant":"simple-centered"}`
   - Docs: https://avaraui.com/docs/nextjs/footer#simple-centered-footer
7. **Veloce footer** (`veloce`): Light footer with brand and email, link columns, socials and one soft legal bar.
   - Live: https://avaraui.com/view/footer/veloce
   - Best for: SaaS and agency sites that want a calm, light close; a footer you can swap for another with the same link data
   - Avoid if: you want a bolder, brand-led finish; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: light, email link, three groups, back to top, its own item `footer-veloce`
   - Install: `npx shadcn@latest add @avara-ui/footer-veloce`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-veloce-light-product-footer
8. **Mailora footer** (`mailora`): Product footer with a soft inner panel of quick links and badges beside four link columns.
   - Live: https://avaraui.com/view/footer/mailora
   - Best for: software with a deep site map and a changelog; a footer you can swap for another with the same link data
   - Avoid if: the site has only a handful of links; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: inner panel, quick links, badge, four columns, its own item `footer-mailora`
   - Install: `npx shadcn@latest add @avara-ui/footer-mailora`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-mailora-product-footer-with-an-inner-panel
9. **Animora footer** (`animora`): Studio footer: headline with email field, contact facts, link columns and a drifting wordmark.
   - Live: https://avaraui.com/view/footer/animora
   - Best for: studios and agencies that invite contact; a footer you can swap for another with the same link data
   - Avoid if: you want a light page to end light; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: light and dark, email field, marquee, contact facts, its own item `footer-animora`
   - Install: `npx shadcn@latest add @avara-ui/footer-animora`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-animora-studio-footer
10. **Artora footer** (`artora`): Editorial footer: columns beside a large email, a mono note and a wordmark card.
   - Live: https://avaraui.com/view/footer/artora
   - Best for: architecture and design studios; a footer you can swap for another with the same link data
   - Avoid if: you need a newsletter field; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: light and dark, editorial, large email, address and hours, its own item `footer-artora`
   - Install: `npx shadcn@latest add @avara-ui/footer-artora`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-artora-editorial-footer
11. **Avara footer** (`avara`): Brand-led footer: a huge wordmark rising letter by letter, statement, socials and keywords.
   - Live: https://avaraui.com/view/footer/avara
   - Best for: craft, furniture and lifestyle brands; a footer you can swap for another with the same link data
   - Avoid if: you need many link columns; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: light and dark, giant wordmark, statement, keyword list, its own item `footer-avara`
   - Install: `npx shadcn@latest add @avara-ui/footer-avara`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-avara-brand-led-wordmark-footer
12. **Marvella footer** (`marvella`): Fashion footer: address, socials, three shop columns, one call to action and a drifting name.
   - Live: https://avaraui.com/view/footer/marvella
   - Best for: clothing, jewellery and boutique stores; a footer you can swap for another with the same link data
   - Avoid if: you want a quiet, small footer; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: light and dark, call to action, marquee, shop columns, its own item `footer-marvella`
   - Install: `npx shadcn@latest add @avara-ui/footer-marvella`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-marvella-fashion-footer
13. **Offgrid footer** (`offgrid`): Community footer: a headline with a pill email field, four columns and a giant rising name.
   - Live: https://avaraui.com/view/footer/offgrid
   - Best for: outdoor, apparel and community brands; a footer you can swap for another with the same link data
   - Avoid if: you want no sign-up field; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: light and dark, pill email field, four columns, giant wordmark, its own item `footer-offgrid`
   - Install: `npx shadcn@latest add @avara-ui/footer-offgrid`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-offgrid-community-footer-with-a-pill-email-field
14. **Orbique footer** (`orbique`): Arched footer: link columns, a start-a-conversation email, a facts card and a base wordmark.
   - Live: https://avaraui.com/view/footer/orbique
   - Best for: studios, galleries and luxury goods; a footer you can swap for another with the same link data
   - Avoid if: you want a flat, square footer; you want to switch designs with a `variant` prop (this is its own item)
   - Traits: light and dark, arch, facts card, giant wordmark, its own item `footer-orbique`
   - Install: `npx shadcn@latest add @avara-ui/footer-orbique`
   - Docs: https://avaraui.com/docs/nextjs/footer#footer-orbique-arched-footer

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `FooterVariant` | `"snapshot"` | Selects from the 7 footer variants (`"architectural-liquid"`, `"editorial-card"`, `"snapshot"`, `"modern-stack"`, `"wordmark-glow"`, `"simple-centered"`, `"quantum-particle-beam"`). |
| `blueprintWordmark` | `string` | `"AVARA UI"` | Custom text for the architectural blueprint wordmark with interactive liquid ink hover physics in `variant="architectural-liquid"`. Supports all alphanumeric characters and symbols. |
| `heroTitle` | `string` | `"CRAFTED FOR EXTRAORDINARY INTERFACES"` | Top headline statement for `variant="architectural-liquid"`. |
| `architecturalLiquid` | `ArchitecturalLiquidFooterProps` | Architectural layout copy | Customization options for the `"architectural-liquid"` variant: `headline`, `brandWordmark`, `subscribeText`, `addressLines`, `directionHref`, `businessEmail`, `inquiryEmail`, `navColumns`, `socials`, and `legalLinks`. |
| `color` | `string` | `"primary"` | Accent theme color (e.g. `"indigo"`, `"rose"`, `"emerald"`, `"lavender"`, or hex). Bridges with the active color picker to style interactive stickers, badges, and glows. |
| `snapshot` | `SnapshotFooterContent` | Marlo Studio demo copy | Content for `variant="snapshot"`: `headingLines`, `description`, `taglineLines`, five `photos` (`&#123; src, caption &#125;`), note card `address`, `hours`, `stickerText` and `legalLinks`. Every field is optional. |
| `editorialCta` | `EditorialFooterProps` | Husham Sam inspired editorial defaults | Content for `variant="editorial-card"`: `headline`, `buttonText`, `buttonHref`, `menuLinks`, `copyright`, and `rightsText`. |
| `sections` | `FooterLinkSection[]` | Per-variant columns | Link columns. A link may carry a `badge` (e.g. `3`), shown as a count pill by `snapshot`. |
| `brandName` | `string` | `"Avara UI"` | Brand name string displayed in the logo header. |
| `tagline` | `string` | `"Elevate your web..."` | Brand vision tagline text. |
| `logo` | `React.ReactNode \| string` | Built-in Vector Logo | Custom logo component or image URL string. When provided, replaces the default brand logo area completely across all variants without requiring local icon assets. |
| `socialLinks` | `SocialLink[]` | X, GitHub, LinkedIn, YouTube, Instagram | The social row, rendered by [Social Links](https://avaraui.com/docs/reactjs/social-links). Each entry is `&#123; network, href, label? &#125;`; pass only the networks you have. |
| `className` | `string` | `""` | Custom Tailwind CSS class overrides. |

### Template footers

Every template footer takes `className` and its own copy props (headline, email, address, legal and so on, all optional). They share these:

| Prop | Type | Used by | Description |
| --- | --- | --- | --- |
| `columns` | `FooterColumn[]` | All seven | Link columns: `&#123; title, links: &#123; label, href, badge? &#125;[] &#125;`. |
| `socials` | `FooterSocial[]` | Veloce, Mailora, Animora, Avara, Marvella | Social marks: `&#123; network, href, label? &#125;`, using the same networks as Social Links. |
| `onSubscribe` | `(email: string) => void` | Animora, Offgrid | Called with the address when the email field is sent. |
| `wordmark` / `marquee` | `string` | Avara, Offgrid, Orbique / Animora, Marvella | The giant name that rises into place, or the line that drifts across the base. |

## Works with other components

- Put a [Newsletter](https://avaraui.com/docs/reactjs/newsletter) or [CTA Section](https://avaraui.com/docs/reactjs/cta-section) directly above it to end the page on a sign-up.
- Pair with [Navbar](https://avaraui.com/docs/reactjs/navbar) so the page opens and closes in one visual language.
- The social row is [Social Links](https://avaraui.com/docs/reactjs/social-links), installed with the footer.

## Which footer variant do I install?

There is one `footer` item, and `variant` picks the design: `simple-centered`, `quantum-particle-beam`, `snapshot`, `modern-stack`, `wordmark-glow`, `editorial-card` or `architectural-liquid`. You install the component once and switch designs with the prop.

## How do I change the accent colour?

Pass `color` with a preset name such as `"indigo"` or `"rose"`, or a hex value. Without it the footer uses your theme's primary.

## How do I set the link columns and social icons?

Pass `sections` as an array of `FooterLinkSection` and `socialLinks` as `SocialLink[]`. The social row defaults to X, GitHub, LinkedIn, YouTube and Instagram pointing at `#`.

## Which template footer do I install?

Install only the one you want, for example `footer-veloce` for a product site or `footer-animora` for a studio. All of them have a light and a dark look. They do not need the `footer` item and it does not need them.

## Do the template footers support light and dark mode?

Yes. Veloce, Mailora, Animora, Artora, Avara, Marvella, Offgrid and Orbique use theme tokens only, so they switch with your light or dark mode and follow your theme preset.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/footer
