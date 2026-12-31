---
title: "Shadcn Hero"
description: "Shadcn Hero. Hero sections for landing pages: honeycomb, carousel, fashion, support, collage, bento cascade, word-bounce, plus studio, SaaS."
url: https://avaraui.com/docs/nextjs/hero
---

# Shadcn Hero

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/marvella-hero.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/marvella-hero
```

### Marvella Hero: editorial fashion

Oversized type behind a model, with a chamfered action and metadata in the corners.

- `models` are cut-outs on a transparent background; more than one dissolves from one to the next.
- `interval` is the seconds each model stays in front.

```tsx
import { MarvellaHero } from "@/components/custom/blocks/MarvellaHeroBlock";

export default function MarvellaHeroDemo() {
  return (
    <div className="w-full overflow-hidden rounded-2xl">
      <MarvellaHero />
    </div>
  );
}
```

## Honeycomb Hero

A travel hero on a dark ground that shifts colour: a huge white word on the left, and on the right a honeycomb of hexagonal photographs with a primary call-to-action hexagon among them. The large hexagon is the slide on screen, and its photograph tints the whole section. Every four seconds, or on the arrows at the foot, every hexagon moves one step along the honeycomb, and the loop never ends.

The word's letters over the photographs, the rule, the arrows and the call to action take your theme's `primary`, so switching themes repaints them.

### Features

The nine cells sit on a real hexagonal lattice, and the queue snakes around it so every step is a hop between neighbours. Each cell glides to its next place with a short stagger — the one heading for the feature spot leads, the one leaving it follows last.

Whatever photograph is in the large hexagon also fills the section behind everything, tinted with its own tone and darkened towards the copy. Photograph and colour crossfade together as the honeycomb turns — deep green behind the gorge, indigo behind the cabins, night blue behind the snow.

Every hexagon's position comes from the design in percentages of a fixed-aspect stage, so the composition is the same at 1024 and 1920 — including the cells cut by the right edge and the foot. Below the desktop breakpoint the honeycomb stacks under the copy.

Arrows at the foot and the keyboard's arrow keys step the queue either way; a live region names the featured photograph; under prefers-reduced-motion the cells swap places without travelling.

### Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title`, `titleAccent` | `string` | `"Wander the"`, `"Fjords"` | The light line and the huge accent word. |
| `titleOverlapColor` | `string` | theme primary | The letters of the accent word that cross the photographs. |
| `subtitle` | `string` | — | The paragraph under the headline. |
| `primaryActionLabel`, `primaryActionHref` | `string` | `"Plan\nyour trip"`, `"#"` | The call-to-action hexagon, in `primary` with a compass above the label; `\n` breaks the line. |
| `images` | `&#123; src: string; alt: string; tone?: string &#125;[]` | nine Lofoten photographs, each with a tone | The queue, first featured. `tone` is the colour behind everything while that photograph is featured; keep it deep, the copy is white. |
| `socialLinks` | `&#123; label: string; href: string &#125;[]` | four networks, all `#` | The links along the foot; `[]` hides them. |
| `interval` | `number` | `4000` | Milliseconds between steps; `0` turns autoplay off. |
| `onChange` | `(index: number) => void` | — | Called with the index of the photograph that just became the feature. |
| `accent` | `string` | theme primary | Sets `--primary` for the section: the word, the rule, the arrows and the call to action. |
| `background` | `string` | a deep shade of the primary | The tone for photographs without their own. |
| `linkComponent` | `ElementType` | `"a"` | What renders every link; pass `next/link` in Next.js. |

## Hero Carousel

A full-bleed photo hero for a place worth travelling to: an eyebrow pill, a large light headline, a glass panel with a call to action, and a queue of cards. The front card is the slide on screen. Every five seconds, or when a card is clicked, the queue slides forward and the photograph, headline and caption follow it.

`HeroCarousel` composes the library: the faces are an [AvatarStack](https://avaraui.com/docs/reactjs/avatar-stack). Accents use the theme's `--primary`, which `accent` pins.

### Height

The section takes the height its content needs — about 44rem on a desktop — and never uses viewport units of its own, so it behaves inside any container. For a screen-tall hero, size it from outside:

```tsx
<HeroCarousel className="lg:h-svh" {...props} />
```

### Features

Cards glide between their places in the queue; the one sent to the back appears where it belongs instead of flying across the others. The background crossfades, settles and then drifts slowly until the next slide.

One CSS animation fills the line under the front card and moves the queue when it completes. Pausing the line pauses the clock, so a hover never throws away the time already spent.

The rail measures itself and picks card sizes from its own width, not the viewport. Desktop puts the panel beside the rail; tablets stack them; phones give the front card most of the row and keep the rest of the queue peeking in.

Every card is a button with a visible focus ring; arrow keys walk the queue, a swipe moves it on touch, and a live region announces the slide. Reduced motion swaps slides without the crossfade or drift.

### Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slides` | `&#123; image: string; alt: string; title: string; description?: string; heading?: ReactNode; position?: string &#125;[]` | — | The slides, in queue order. |
| `eyebrow` | `string` | — | The pill above the headline. |
| `heading` | `ReactNode` | — | The headline, used whenever the front slide has none of its own. |
| `intro` | `string` | — | The paragraph in the glass panel. |
| `avatars`, `avatarsLabel` | `&#123; src: string; alt?: string &#125;[]`, `string` | — | The faces at the top of the panel and the words beside them. |
| `cta` | `&#123; label: string; href: string &#125;` | — | The pill at the foot of the panel. |
| `interval` | `number` | `5000` | Milliseconds between slides; `0` turns autoplay off. |
| `defaultIndex` | `number` | `0` | The slide in front at first. |
| `onChange` | `(index: number) => void` | — | Called with the index of the slide that just came to the front. |
| `accent` | `string` | theme primary | Sets `--primary` for the section. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the entrance plays. |
| `linkComponent` | `ElementType` | `"a"` | What renders the CTA; pass `next/link` in Next.js. |

## Fashion Hero

A fashion hero: a bold two-line headline between a turning video badge and a stack of faces, five staggered columns of looks — each a person on a flat colour that tilts under the pointer — and a call to action on the middle look.

`FashionHero` is built from library pieces: the badge is [Circular Text](https://avaraui.com/docs/reactjs/circular-text), the faces are [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack), the headline is [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography), every look is a [Tilted Card](https://avaraui.com/docs/reactjs/tilted-card), and the badge opens a [Dialog](https://avaraui.com/docs/reactjs/dialog).

### Photos on colour

The reference look is a person cut out on a flat colour. Cut-outs are expensive; a studio shot on a plain background is not. With `blend` on, the photo is drawn with `mix-blend-mode: multiply` over its `tone`, so white becomes the tone and the person keeps their colours — and the effect is strongest with lighter tones and darker clothes. A shot that already has a coloured background is better left unblended: pass `blend: false` and pick a `tone` that matches its edges.

### Features

Circular Text for the badge, Avatar Stack for the faces, Text Animation for the headline, Tilted Card for every look, Dialog for the video. Install this one item and all five come with it.

A single timeline plays on first view: badge and faces, looks from the middle outward, the button, the footer. After that only the badge turns; tilt, zoom, fan-out and arrows all answer the pointer.

Five staggered columns at lg, three at sm, two on phones with the middle look — and its button — full width. The header folds the badge and faces above the headline.

The call to action, the plus beside the faces and the teaser are anchors — pass your router's Link as linkComponent — and the video badge is a real button with a label for screen readers.

### Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `string` | Required | The headline, revealed word by word. |
| `looks` | `Look[]` | Required | Up to seven `&#123; src, alt, tone, blend?, position? &#125;`, in slot order. |
| `video` | `&#123; badge: string; url: string; title?: string &#125;` | — | Words on the turning badge and the embed it opens. |
| `avatars`, `avatarsHref`, `avatarsLabel` | `&#123; src, alt? &#125;[]`, `string`, `string` | —, —, `"Become a member"` | Faces in the top-right stack; the href adds a "+" link after them with that label. |
| `cta` | `&#123; label: string; href: string &#125;` | — | The pill sitting on the middle look. |
| `quote` | `&#123; text: string; author: string &#125;` | — | A customer's words and their name, set in the serif italic with a highlighter stroke. |
| `teaser` | `&#123; index, label, title, href &#125;` | — | The next story, as one link. |
| `accent` | `string` | theme primary | Sets `--primary` for the section: the highlighter stroke, focus rings and the mark above the middle look. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the sequence plays. |
| `linkComponent` | `ElementType` | `"a"` | Your router's link for every href. |

## Support Hero

A product hero on a soft grey ground: a headline that rises in word by word, one call to action, then a bento of frosted cards — integrations, counting figures, portraits and a team card. The cards land in one staggered pass; after that only the pointer moves anything.

`SupportHero` is built from library pieces: the cards are [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel), the headline is [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography), the figures are [Counter](https://avaraui.com/docs/reactjs/counter) and the call to action is [Button](https://avaraui.com/docs/reactjs/button). Every card is a named part — `Integrations`, `Stat`, `Photo`, `Team` — plus a plain `Card` for anything else.

### Layout

The bento is the `GlassBackdrop` grid — one column on phones, six at `md`, twelve at `lg` — and every part carries a default span (`Integrations`, `Stat` and `Photo` take three columns, `Team` takes six). Cards are a fixed `13rem` tall at `lg`, so a part given `lg:row-span-2 lg:h-auto` is exactly two cards tall. Pass any other span through `className`; the built-in parts are `GlassPanel`s, so `variant="solid"` on a card also works.

The call to action is a `Button`. Give `cta` an `onClick`, or an `href` to navigate to on click — pass a router `push` in `onClick` when you want client-side navigation.

### Features

Glass Panel for the ground and the cards, Text Animation for the headline, Counter for the figures, Button for the call to action. Install this one item and all four come with it.

Words, line, button, cards, faces — one timeline the first time the section appears. After that nothing moves unless you hover it. Reduced motion renders the finished state.

Each Stat waits until its card is on screen before counting, so a hero below the fold does not run its numbers while nobody is looking.

Cards and faces render opaque in the HTML and only animate once the page is live; nothing depends on JavaScript to be visible.

### Props Reference

#### SupportHero

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `string` | — | The headline, animated word by word. |
| `subtitle` | `ReactNode` | — | The line under it. |
| `cta` | `&#123; label: string; href?: string; onClick?: () => void &#125;` | — | The button. `href` is navigated to on click. |
| `aurora` | `[string, string, string]` | three greys | Colours washed behind the glass. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the sequence plays. |
| `children` | `ReactNode` | — | The cards, in the order they should fill the grid. |

#### SupportHero.Integrations

| Prop | Type | Description |
| --- | --- | --- |
| `icons` | `ReactNode[]` | Marks shown on white tiles, e.g. from the `icons` item. |
| `title`, `text` | `string` | Heading and the line under it. |

#### SupportHero.Stat

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | The figure counted up to. |
| `decimals` | `number` | `0` | Decimal places, e.g. `1` for 5.5. |
| `prefix`, `suffix` | `string` | — | Text either side of the figure, e.g. `"%"`, `"B"`. |
| `caption` | `string` | — | What the figure means. |
| `tone` | `"glass" \| "accent"` | `"glass"` | Frosted, or the accent card in the theme's primary colour with its foreground for text. |
| `image`, `imageAlt` | `string` | — | A picture behind the whole card. Only the bottom-left corner, under the figure, is washed with the card colour; the rest stays clear. Zooms a touch on hover. |
| `imagePosition` | `string` | `"center"` | CSS `object-position` for the crop — e.g. `"70% center"` to favour a subject on the right. |

#### SupportHero.Photo

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src`, `alt` | `string` | — | The portrait. |
| `label` | `string` | — | A word in the top-left corner. |
| `position` | `string` | `"center"` | CSS `object-position` for the crop. |

#### SupportHero.Team

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | The heading; use `<br />` for deliberate breaks. |
| `avatars` | `&#123; src: string; alt?: string &#125;[]` | Up to six faces, scattered over the right half. |

#### SupportHero.Card

A `GlassPanel` that takes part in the reveal: `shape="tile"`, `interactive`, three columns wide and `13rem` tall at `lg`. All `GlassPanel` props apply.

## SaaS Hero

A product hero for a SaaS starter or platform site: a dismissible announcement, a laurel badge, a headline that blurs in word by word with a gradient last line, two pill calls to action, and a stage where provider tiles feed a checklist card through dotted connectors with a dot travelling along each line.

`SaasHero` is built from library pieces: the card is a [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel), the faces are an [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack), the count is an [Animated Number](https://avaraui.com/docs/reactjs/animated-number), and the calls to action are one gradient pill, `ui-saas-cta-button`, shared with the [SaaS navbar](https://avaraui.com/docs/reactjs/navbar). Everything is painted from `--primary`, so presets and dark mode recolour it.

### The stage

From `lg` up the stage is a fixed 1028 by 330 drawing that scales with its width, so lines, arrowheads and tiles keep their proportions: three tiles each side, joined to the card by dotted brackets. Below `lg` the same tiles sit in one row under the card. The card is whatever you pass as `children`; `SaasHero.Card` is the launch-checklist card. Under `prefers-reduced-motion` the lines stay and the travelling dots and the count-up stop.

### Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `headline` | `string[]` |  | One string per line. The last line takes the gradient when there is more than one. |
| `description` | `string` |  | The line under the headline. |
| `announcement` | `{ text, linkLabel?, href? }` |  | A dark bar above the hero that the visitor can dismiss. |
| `badge` | `{ title, byline, href? }` |  | The laurel mark above the headline. |
| `primaryCta`, `secondaryCta` | `{ label, href?, onClick? }` |  | A link when there is an `href`, a button otherwise. |
| `tiles` | `{ left?, right? }` |  | Up to three `{ name, logo }` per side. |
| `children` | `ReactNode` |  | The card in the middle of the stage. |
| `linkComponent` | `ElementType` | `"a"` | In Next.js pass `next/link`. |

#### SaasHero.Card

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge`, `title`, `description` | `string` |  | The status chip, the card's title and its line of text. |
| `author` | `{ avatar, name, time }` |  | The row under the text. |
| `count`, `countLabel` | `number`, `string` | `"steps"` | The figure that counts up beside the chevron. |
| `prompt` | `ReactNode` |  | The line in the prompt bar. Wrap words in a `text-primary` span to accent them. |
| `avatars` | `StackAvatar[]` |  | Faces at the end of the prompt bar; three show. |

## Collage Hero

A hero for a place that is warm and busy — a kindergarten here, but any studio, school or workshop: a badge whose name turns around a mark, a serif headline with two words in colour, hashtag pills, a collage of photographs in five staggered columns, and a footer with a quote and a watch-video trigger.

`CollageHero` is built from library pieces: the scroll pill is [Button](https://avaraui.com/docs/reactjs/button) and the video opens in a [Dialog](https://avaraui.com/docs/reactjs/dialog). The accent is `--primary` (pin it with `accent`) and the second colour is `highlight`.

### The badge

`CollageHero.Badge` is exported on its own: the `brand` text set on an SVG circle with `textPath`, turning once every 22 seconds, around a `logo` — three dots in the accent and highlight by default, or anything you pass. Under `prefers-reduced-motion` it does not turn.

```tsx
import { Sparkles } from "lucide-react";

<CollageHero.Badge text="PlayMeadow" logo={<Sparkles className="size-10 text-primary" />} />
```

### Features

Button for the scroll pill, Dialog for the video. Both install with this item; the rest is Tailwind and one SVG.

Headline, pills, photographs, footer — one timeline the first time the section appears. The turning badge is the only ambient motion, and it stops under reduced motion.

The accent is your primary colour unless you pin it; the second colour is one prop. Pills, badge, coloured words, play button and scroll pill all follow.

The video trigger is keyboard-operable and opens a proper dialog with focus handling; every photograph carries its alt text; nothing depends on JavaScript to be visible.

### Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `string` | — | The words that run around the badge. |
| `logo` | `ReactNode` | three dots | What sits in the middle of the badge. |
| `heading` | `ReactNode` | — | The headline. `<em>` words take the accent, then the highlight. |
| `tags` | `&#123; label: string; tone?: "accent" \| "highlight" \| "soft" &#125;[]` | `[]` | Up to three pills. |
| `caption` | `string` | — | Tracked caps over the first photograph. |
| `photos` | `&#123; src: string; alt: string; position?: string &#125;[]` | — | Up to seven photographs, in layout order. |
| `quote` | `string` | — | Footer quote, with a large opening mark in the accent. |
| `scrollLabel`, `scrollTo` | `string` | `"Keep scrolling"`, next section | The scroll pill and the selector it scrolls to. |
| `video` | `&#123; eyebrow?: string; text: string; url: string; title?: string &#125;` | — | The play trigger and the embed it opens. |
| `accent` | `string` | theme primary | Sets `--primary` for the section. |
| `highlight` | `string` | `"#f5c542"` | The second colour. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the sequence plays. |

## Template Heroes

The six heroes above that carry a template's name are each their own registry item. All take `className`, the props of a `section`, and `linkComponent`; every string and image is a prop with a working default. Their entrance is the shared blur-and-rise from `ui-hero-reveal`, in CSS alone, and it is off under reduced motion.

| Component | Props |
| :-------- | :---- |
| `VeloceHero` | `headingStart`, `headingEnd`, `headingLine`, `description`, `primaryAction`, `secondaryAction`, `guide`, `portrait`, `floating`, `proof`, `avatars` |
| `OrbiqueHero` | `backdrop`, `heading`, `headingAccent`, `description`, `proof`, `avatars`, `cards`, `cta` |
| `AnimoraHero` | `video`, `poster`, `heading`, `description`, `cta`, `offer`, `scrollLabel`, `copyright`, `socials` |
| `ArtoraHero` | `badge`, `heading`, `year`, `studio`, `proof`, `statement`, `tiles`, `cta` |
| `WordmarkHero` | `wordmark`, `heading`, `words`, `pills`, `portrait`, `caption`, `accent`, `cta` |
| `MarvellaHero` | `word`, `models`, `interval`, `description`, `category`, `stat`, `avatars`, `cta`, `scrollLabel`, `year` |

## Hero Block

Several hero layouts in one component, chosen with `variant`. Built with Tailwind CSS and plain CSS animations, with no animation library.

## Bento Cascade Hero

An infinite vertical bento marquee hero that loops seamlessly, with staggered cards, soft edge fades and no visible reset jump.

## Solar Snapshot Hero

A lightweight hero with a pointer-following sun orb, typographic curtain buttons, an avatar group and a click-to-capture Polaroid stack of section screenshots. Fonts load from Google Fonts at runtime; if that request is blocked (strict CSP), it falls back to your sans font.

### Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"bounce" \| "glow-arc" \| "pet-shop" \| "facility" \| "vortex" \| "orbit" \| "bento-cascade"` | `"bounce"` | The layout & animation style. `"bento-cascade"` renders an infinite vertical bento marquee with staggered columns, rich media tiles, and soft edge fade masks; `"orbit"` / `"orbit-gallery"` renders revolving 3D circular photo ring with upright cards & smooth hover pause; `"bounce"` uses spring word motion; `"glow-arc"` / `"pet-shop"` renders pet care hero; `"facility"` renders architectural CAD blueprint grid hero with interactive morphing shape; `"vortex"` renders atmospheric cyclone radar simulation with animated rotating canvas and telemetry HUD. |
| `typingWords` | `string[]` | `["Interfaces", "Components", …]` | The rotating words between `titlePrefix` and `titleSuffix`. |
| `prefixPosition` | `"fixed" \| "fluid"` | `"fixed"` | Whether the title before the rotating word holds still (`"fixed"`, keeping the longest word's width) or re-centres as the word types, deletes or swaps (`"fluid"`). The word itself is an `AnimatedTypographyBlock`. |
| `petImage` · `secondaryPetImage` | `string` | `Unsplash URLs` | Custom image URLs for the main featured pet photo and secondary avatar badge photo (used when `variant="pet-shop"`). |
| `badgeText` · `badgeHref` · `titlePrefix` · `titleSuffix` · `subtitle` · `cliCommand` | `string` | `—` | Every string in the section is a prop, each with a sensible default. `cliCommand` feeds the one-click copy button. |
| `primaryActionLabel` · `primaryActionHref` · `secondaryActionLabel` · `secondaryActionHref` | `string` | `—` | Label and destination for each of the two call-to-action buttons. |
| `eyebrow` | `string` | `"CLIMATE RISK, PER PARCEL"` | Monospace uppercase eyebrow text shown above the main title (used in `variant="vortex"`). |
| `metrics` | `Array<{ value: string; label: string }>` | `134M / 412K / 180ms` | Array of 3 summary metrics shown at the bottom of the left column (used in `variant="vortex"`). |
| `hudTitle` · `hudTime` · `hudMetrics` | `string` / `Array` | `"GUST FIELD" / "T+36:30" / […]` | Telemetry HUD card header and data points displayed in the bottom-right corner of the radar panel (used in `variant="vortex"`). |
| `rotationSpeed` | `number` | `0.0025` | Angular rotation speed in radians per frame for the animated cyclone vortex canvas (used in `variant="vortex"`). |
| `color` | `string` | `undefined` | Accent color — a preset name or any CSS color. Left unset it inherits your theme. |

## About Shadcn Hero

**What it is.** The library's hero sections on one page: Honeycomb Hero, Hero Carousel, Fashion Hero, Support Hero, Collage Hero, Bento Cascade Hero and Solar Snapshot Hero, the six template heroes (Veloce, Orbique, Animora, Artora, Wordmark and Marvella), plus `HeroBlock`, a general component whose `variant` prop switches between its own looks (`bounce`, `pet-shop`, `facility`, `cyclone`, `orbit` and more). Each is a separate registry item with its own install command and props.

**How it is built.** Plain React and CSS with theme tokens and animated icons, composed from library pieces such as Animated Typography, Avatar Stack, Button and Glass Panel, which install with the item you pick. None needs an animation library. Most of them honour `prefers-reduced-motion`. Links default to `<a>`, and in Next.js you pass `next/link` as `linkComponent`.

**When to use it.** Use it as the first screen of a landing page. Pick by content: photography for travel or nature (Honeycomb, Hero Carousel), looks for fashion (Fashion Hero), figures for SaaS and AI products (Support, Bento Cascade), and a general-purpose block when you want one component with several looks (`HeroBlock`).

## For AI agents

**When to use**

- The above-the-fold section of a landing page, product page or store
- A headline, a call to action and a visual that carries the brand

**When not to use**

- A closing call to action lower on the page: use [CTA Section](https://avaraui.com/docs/reactjs/cta-section)
- A top bar with links: use [Navbar](https://avaraui.com/docs/reactjs/navbar)

**Agent notes**

- Ask the user which hero they want, then install only that item: `honeycomb-hero`, `hero-carousel`, `fashion-hero`, `support-hero`, `saas-hero`, `collage-hero`, `bento-cascade-hero`, `solar-snapshot-hero`, `veloce-hero`, `orbique-hero`, `animora-hero`, `artora-hero`, `wordmark-hero`, `marvella-hero` or `hero`. Installing `hero` also installs the Bento Cascade and Solar Snapshot heroes.
- Import from `@/components/custom/blocks/<Name>Block`, for example `{ HoneycombHero }` from `HoneycombHeroBlock` or `{ HeroBlock }` from `HeroBlock`. Use the Props Reference under each section for the data shape; most heroes need photos you supply.
- Pass `linkComponent={Link}` from `next/link` in Next.js; the blocks never import it.

**Ask before you pick.** This page has 16 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 16 options as live previews: https://avaraui.com/view/hero

**When to use it.** The first screen of a landing page. Sixteen designs, from photo-led travel and lookbook heroes to SaaS bentos, app launches and studio pages; each is a different layout, not a restyle.

**When to use something else:**

- [CTA Section](https://avaraui.com/docs/reactjs/cta-section): for a closing call to action lower down the page rather than the first screen.
- [Navbar](https://avaraui.com/docs/reactjs/navbar): for the site header; every hero here assumes the navigation is separate.

**Gotchas:**

- The `hero` item is one component with five looks (bounce, pet-shop, facility, vortex, orbit). Install it once and pick the look with the `variant` prop.
- HeroBlock's `bento-cascade` and `solar-snapshot` values only hand off to the standalone Bento Cascade and Solar Snapshot heroes. Install those through their own items, not through `hero`.
- Hero Carousel takes the height its content needs (about 44rem) and uses no viewport units. For a screen-tall hero, size it from outside, for example `className="lg:h-svh"`.
- Fashion Hero expects a person on a flat colour. A photo that already has a coloured background should be passed with `blend: false` and a `tone` that matches its edges.
- Honeycomb Hero tints the whole section with each photograph's `tone`, so give every photograph a deep tone.

### The 16 variants

1. **Honeycomb hero** (`honeycomb`): Dark travel hero: a huge word on the left, a turning honeycomb of hexagonal photographs on the right.
   - Live: https://avaraui.com/view/hero/honeycomb
   - Best for: travel, outdoor and expedition brands with strong photography; a hero whose colour changes with each photograph
   - Avoid if: you have fewer than a handful of good photographs; you want a light, minimal first screen
   - Traits: image-heavy, autoplay carousel, dark background, arrows and keyboard, tone-tinted background
   - Install: `npx shadcn@latest add @avara-ui/honeycomb-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#wander-the-fjords
2. **Hero carousel** (`carousel`): Full-bleed photo hero with a queue of cards and a glass panel; the front card is the slide on screen.
   - Live: https://avaraui.com/view/hero/carousel
   - Best for: destinations, hotels and experiences sold by place; showing several offers in one hero that visitors can click through
   - Avoid if: you have no photographs; you need a hero that fills the screen height without any extra styling
   - Traits: image-heavy, autoplay carousel, card queue, avatar stack, swipe and keyboard
   - Install: `npx shadcn@latest add @avara-ui/hero-carousel`
   - Docs: https://avaraui.com/docs/nextjs/hero#watch-the-dawn-from-the-summit
3. **Fashion hero** (`fashion`): Staggered columns of looks on flat colour, with a video badge, a tilt-on-hover effect and a story teaser.
   - Live: https://avaraui.com/view/hero/fashion
   - Best for: fashion, lookbook and store landing pages; editorial brands with people photographed on a plain background
   - Avoid if: your images are not people or products on a plain background; you need a text-only or product-UI hero
   - Traits: image-heavy, five staggered columns, pointer tilt, video dialog
   - Install: `npx shadcn@latest add @avara-ui/fashion-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#daring-designs
4. **Support hero** (`support`): Soft grey product hero: animated headline, one call to action, then a frosted bento of stats and integrations.
   - Live: https://avaraui.com/view/hero/support
   - Best for: SaaS and AI products that want to show integrations, figures and a team in the first screen; products that can name a few integrations and two headline figures
   - Avoid if: you have no figures or integrations to show; you want a photo-led hero
   - Traits: bento cards, glass panels, counting stats, one call to action, light background
   - Install: `npx shadcn@latest add @avara-ui/support-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#headline-call-to-action-six-cards
5. **Collage hero** (`collage`): Warm, busy hero: a turning badge, a serif headline, hashtag pills and a collage of seven photographs.
   - Live: https://avaraui.com/view/hero/collage
   - Best for: schools, kindergartens, studios and workshops; friendly local businesses with plenty of candid photographs
   - Avoid if: you have fewer than seven photographs; the brand is serious or corporate
   - Traits: image-heavy, photo collage, turning badge, video dialog, two theme colours
   - Install: `npx shadcn@latest add @avara-ui/collage-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#a-bright-place
6. **Bento cascade hero** (`bento-cascade`): Copy and calls to action on the left, an infinite vertical bento marquee of image cards on the right.
   - Live: https://avaraui.com/view/hero/bento-cascade
   - Best for: products and travel brands that want a lot of visual motion beside the pitch; heroes that show a review score and avatar stack next to the headline
   - Avoid if: you prefer little motion; you have only a few images to fill the cards
   - Traits: image-heavy, infinite marquee, pauses on hover, avatar stack, two buttons
   - Install: `npx shadcn@latest add @avara-ui/bento-cascade-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#bento-cascade-infinite-motion-hero
7. **Veloce hero** (`veloce`): Loud upper-case headline with icon chips, two actions and a three-column bento of guide, portrait and proof cards.
   - Live: https://avaraui.com/view/hero/veloce
   - Best for: SaaS, growth and marketing products; pages that want a product-style bento under the pitch
   - Avoid if: you want a photo-led hero; you have no portrait or illustration for the middle card
   - Traits: bento cards, icon chips, light background, uses the `ui-hero-reveal` item
   - Install: `npx shadcn@latest add @avara-ui/veloce-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#veloce-hero-growth-bento
8. **Orbique hero** (`orbique`): Near-black studio hero: a photograph fading into the page, an avatar proof row, a large headline and two preview cards.
   - Live: https://avaraui.com/view/hero/orbique
   - Best for: design, branding and product studios; dark, premium first screens
   - Avoid if: you want a light first screen; you have no atmospheric photograph
   - Traits: dark background, image-led, avatar proof row, two preview cards
   - Install: `npx shadcn@latest add @avara-ui/orbique-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#orbique-hero-studio-on-near-black
9. **Animora hero** (`animora`): A rounded frame around a looping video, with a display headline, a connected pill action and a frosted offer badge.
   - Live: https://avaraui.com/view/hero/animora
   - Best for: creative studios and portfolios; brands with a short looping video
   - Avoid if: you have no video; the page must load with no media weight
   - Traits: video background, frosted badge, social links, poster under reduced motion
   - Install: `npx shadcn@latest add @avara-ui/animora-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#animora-hero-framed-video
10. **Artora hero** (`artora`): Monochrome agency hero on a Swiss grid: a studio card, a huge tight headline and a three-card strip with crosshairs.
   - Live: https://avaraui.com/view/hero/artora
   - Best for: agencies and studios that want an editorial, typographic look; brands with strong greyscale or print imagery
   - Avoid if: the brand is warm or playful; you want colour photography to lead
   - Traits: monochrome, grid, crosshair corners, accent call to action
   - Install: `npx shadcn@latest add @avara-ui/artora-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#artora-hero-swiss-grid
11. **Wordmark hero** (`wordmark`): Interiors hero on a warm dark ground: a giant wordmark, a portrait card that lifts on hover and a vivid accent tile.
   - Live: https://avaraui.com/view/hero/wordmark
   - Best for: interiors, furniture and lifestyle brands; a brand name short enough to set huge
   - Avoid if: the brand name is long; you want a light first screen
   - Traits: giant wordmark, portrait card, dark background, accent tile
   - Install: `npx shadcn@latest add @avara-ui/wordmark-hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#wordmark-hero-calm-interiors
12. **Word bounce hero** (`bounce`): Centred headline whose key word is swapped with a spring bounce loop; text only, no images required.
   - Live: https://avaraui.com/view/hero/bounce
   - Best for: SaaS and startup pages that lead with a short pitch; any site with no photography yet
   - Avoid if: you want an image or product shot in the hero; you want the headline to stay still
   - Traits: text-only, rotating words, CSS animation, no photographs needed, uses the `hero` item
   - Install: `npx shadcn@latest add @avara-ui/hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#word-bounce-hero
13. **Pet shop hero** (`pet-shop`): Clean, minimal e-commerce hero with a circular image showcase and feature badges.
   - Live: https://avaraui.com/view/hero/pet-shop
   - Best for: small shops and e-commerce, such as pet care; friendly consumer brands with a few product or portrait images
   - Avoid if: you want a dark or technical look; you have no images for the circular showcase
   - Traits: minimal, circular image showcase, feature badges, uses the `hero` item
   - Install: `npx shadcn@latest add @avara-ui/hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#pet-shop-animal-care-hero
14. **Facility CAD grid hero** (`facility`): Architectural blueprint grid with a shape that morphs as the pointer moves over the left and right grid zones.
   - Live: https://avaraui.com/view/hero/facility
   - Best for: architecture, engineering, construction and facilities businesses; technical brands that want a drafting-table look
   - Avoid if: the brand is warm or playful; most visitors are on touch devices and the hover morph would be lost
   - Traits: blueprint grid, pointer-reactive shape, technical, uses the `hero` item
   - Install: `npx shadcn@latest add @avara-ui/hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#precision-facility-cad-grid-hero
15. **Cyclone radar hero** (`vortex`): High-tech radar hero: an animated rotating cyclone vortex with a HUD telemetry overlay and parcel metrics.
   - Live: https://avaraui.com/view/hero/vortex
   - Best for: climate-risk, weather, geospatial and data-platform products; data-heavy landing pages that lead with a few headline figures
   - Avoid if: the product has no data or monitoring story; you want a friendly, image-led hero
   - Traits: animated vortex, telemetry overlay, metrics, colour from the `color` prop, uses the `hero` item
   - Install: `npx shadcn@latest add @avara-ui/hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#atmospheric-cyclone-radar-hero
16. **Orbit ring hero** (`orbit`): Copy and actions on the left, a revolving 3D circular photo orbit ring on the right that pauses on hover.
   - Live: https://avaraui.com/view/hero/orbit
   - Best for: products, travel and portfolios with a set of photographs to show in one motion; a general-purpose hero with a strong visual on the right
   - Avoid if: you have no images for the ring; you want little motion
   - Traits: image-heavy, 3D orbit, pauses on hover, dotted highlights, uses the `hero` item
   - Install: `npx shadcn@latest add @avara-ui/hero`
   - Docs: https://avaraui.com/docs/nextjs/hero#orbit-ring-hero

## Works with other components

- Put a [Navbar](https://avaraui.com/docs/reactjs/navbar) above any hero for a complete top of page.
- Follow it with [Counter Section](https://avaraui.com/docs/reactjs/counter-section) or [Review Section](https://avaraui.com/docs/reactjs/reviews) for proof.
- Close the page with a [CTA Section](https://avaraui.com/docs/reactjs/cta-section) and a [Footer](https://avaraui.com/docs/reactjs/footer).

## Which hero do I install?

Match the hero to your content: Veloce for SaaS and app launches, Orbique, Animora or Artora for studios and agencies, Marvella or Wordmark for fashion and lifestyle brands, Honeycomb or Hero Carousel for travel and nature photography, Fashion Hero for lookbooks, Support Hero or Bento Cascade Hero for SaaS and AI, Collage Hero for schools and studios, Solar Snapshot Hero for product screenshots. Use `HeroBlock` when you want one component with many looks.

## Can I install more than one hero?

Yes. Each hero is its own registry item, so you can install several side by side. Installing `hero` also pulls in the Bento Cascade and Solar Snapshot heroes.

## Does the hero need photos?

Most do. Honeycomb, Hero Carousel, Fashion, Collage and Solar Snapshot are built around images you pass in. Support Hero and Bento Cascade Hero lean on cards and figures instead.

## Can I use it without Next.js?

Yes. The blocks import nothing from `next/*`. Links render through `linkComponent`, which defaults to `<a>`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/hero
