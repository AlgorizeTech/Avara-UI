---
title: "Shadcn Card"
description: "Shadcn Card. A composable card container (`Card`, `CardHeader`, `CardContent`, `CardFooter`, `ProductCard`, `ProjectCard`) for content tiles, ecommerce cards."
url: https://avaraui.com/docs/nextjs/card
---

# Shadcn Card

A composable card container (`Card`, `CardHeader`, `CardContent`, `CardFooter`, `ProductCard`, `ProjectCard`) for content tiles, ecommerce cards, and editorial grids.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/guest-favorite-card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/guest-favorite-card
```

### Guest favorite card

A compact horizontal trust banner card with a laurel-framed badge, tagline, animated rating score with stars, and review count.

- `rating` renders the average rating with count-up animation and fills up to five stars.

```tsx
import { GuestFavoriteCard } from "@/components/custom/blocks/GuestFavoriteCardBlock";

export default function GuestFavoriteBannerExample() {
  return (
    <GuestFavoriteCard
      badgeTitle="Travelers' pick"
      subtitle="Consistently ranked among the highest-rated stays by recent guests"
      rating={4.97}
      reviewCount={31}
      reviewLabel="Reviews"
    />
  );
}
```

## About Shadcn Card

**What it is.** A composable suite of card primitives (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) alongside specialized `ProductCard` and `ProjectCard` layouts for editorial, ecommerce, and dashboard tiles.

**How it is built.** `Card` (in `ui/card-parts`, re-exported by `CardBlock`) is a plain `div` styled with theme tokens (`bg-card`, `text-card-foreground`). It is lit by a soft shadow and a tonal step rather than a border, in three `variant` surfaces, with an optional `interactive` hover lift. Each card and its `CardHeader`, `CardContent` and `CardFooter` blur in once as the card scrolls into view, and stand still under `prefers-reduced-motion`. `ProductCard` lives in `ProductCardBlock` (`product-card`) and `ProjectCard` in `ProjectCardBlock` (`project-card`). Motion uses CSS transitions and the Web Animations API, nothing imports `next/*`, and the icons come from `ui-animated-icons`.

**When to use it.** Use `Card` whenever related metadata, media, and actions belong in a distinct surface. For stacked/draggable decks or 3D tilt cards, see [Card Stack](https://avaraui.com/docs/reactjs/card-stack) or [Tilted Card](https://avaraui.com/docs/reactjs/tilted-card).

## For AI agents

**When to use**

- Grouping headers, media, metrics, or actions into editorial, product, or stat cards
- Interactive clickable cards (`interactive` prop) or ecommerce product tiles (`ProductCard`)

**When not to use**

- Draggable or stacked card decks — use [Card Stack](https://avaraui.com/docs/reactjs/card-stack) or [Draggable Card List](https://avaraui.com/docs/reactjs/draggable-card-list)
- 3D pointer-tilting spotlight cards — use [Tilted Card](https://avaraui.com/docs/reactjs/tilted-card)

**Agent notes**

- Three items: ask the user which they want, then install only that one. `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` and `CardFooter` come from `@/components/custom/blocks/CardBlock` (`card`); `ProductCard` from `@/components/custom/blocks/ProductCardBlock` (`product-card`); `ProjectCard` from `@/components/custom/blocks/ProjectCardBlock` (`project-card`).
- `CardBlock` still re-exports `ProjectCard` and `ProductCard` for one release, which makes `card` install both. Do not use those re-exports in new code.
- `Card` variants are `"bordered"` (default), `"default"` and `"flat"`; add `"dark"` to `className` to pin an individual card to the dark tokens
- `Card` renders a `div` and `interactive` only changes its styling. Add `onClick`, `role` and `tabIndex` yourself, or wrap it in a link, for a real clickable card
- `ProductCard` shows its Add, Buy Now, Quick View and heart buttons only when you pass `onAddToCart`, `onBuyNow`, `onQuickView` and `onFavoriteToggle`
- `ProductCard` `variant="compact"` is in the type but renders the same as `"standard"`

**Ask before you pick.** This page has 16 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 16 options as live previews: https://avaraui.com/view/card

**When to use it.** A card surface and what people build from it: article, shaped and shop cards made from the Card primitives, a ready product card and a two-column project showcase card.

**When to use something else:**

- [Card Stack](https://avaraui.com/docs/reactjs/card-stack): for stacked or draggable decks of cards.
- [Tilted Card](https://avaraui.com/docs/reactjs/tilted-card): for a card that only needs the pointer tilt.

**Gotchas:**

- Three registry items: `card` (the primitives; every look except the two below is composed from them), `product-card` and `project-card`. Install only the one the user picks; the old `card` item also installs the other two because it still re-exports `ProductCard` and `ProjectCard`.
- The looks that are not `product-card` or `project-card` are example compositions of `Card`, `CardHeader`, `CardContent` and `CardFooter`: the Usage code on the docs page is the starting point.

### The 16 variants

1. **Teaser card** (`teaser`): Image, meta line, title with a corner arrow and a tag beside the date, three to a row.
   - Live: https://avaraui.com/view/card/teaser
   - Best for: a row of article or news teasers
   - Avoid if: you need long text on the card
   - Traits: three across, corner arrow, tag beside the date
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#teaser-card
2. **Blog post cards** (`blog-posts`): Bare cards with a cover, date, title and the author with a Read more link under a hairline.
   - Live: https://avaraui.com/view/card/blog-posts
   - Best for: a blog index with authors
   - Avoid if: you want boxed, raised cards
   - Traits: bare cards, author row, hairline
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#blog-post-cards
3. **Blog cards** (`blog-cards`): Three posts across with the topic on the image, so the body stays type-only.
   - Live: https://avaraui.com/view/card/blog-cards
   - Best for: a typographic blog grid
   - Avoid if: the cards carry no images
   - Traits: topic on the image, type-only body, interactive hover lift
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#blog-cards
4. **Author cards** (`author-cards`): Two to a row: a cover beside a title and intro, then the author and round actions.
   - Live: https://avaraui.com/view/card/author-cards
   - Best for: long-form posts with an intro and author
   - Avoid if: you want three or more across
   - Traits: cover beside text, author and round actions, stacks when narrow
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#author-cards
5. **Notched cards** (`notched`): A card with a tab cut into its top-right corner, joined by a concave fillet.
   - Live: https://avaraui.com/view/card/notched
   - Best for: feature or pricing tiles with a corner badge
   - Avoid if: you want a plain rectangle
   - Traits: cut corner tab, concave fillet, soft gray in light mode
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#notched-cards
6. **Folder cards** (`folder`): A thick frame around a photo and a folder-tab panel; the text opens on hover or focus.
   - Live: https://avaraui.com/view/card/folder
   - Best for: photo-led portfolios and galleries
   - Avoid if: the text must be readable at rest
   - Traits: thick photo frame, folder tab, text opens on hover
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#folder-cards
7. **Quote tiles** (`quote-tiles`): Pastel tiles with a small caps category, a bold quote and the photo dissolving into the tint.
   - Live: https://avaraui.com/view/card/quote-tiles
   - Best for: testimonials or pull quotes
   - Avoid if: you need buttons or metadata
   - Traits: pastel tint, photo fades into the tile, small caps category
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#quote-tiles
8. **Boarding pass** (`ticket`): One card, two panels, a dashed perforation between them with punched holes.
   - Live: https://avaraui.com/view/card/ticket
   - Best for: tickets, passes and receipts
   - Avoid if: the content is not two parts
   - Traits: two panels, dashed perforation, punched holes
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#boarding-pass
9. **E-commerce Product Cards** (`product-cards`): Four reusable product cards with colour swatches, ratings, badges and action buttons.
   - Live: https://avaraui.com/view/card/product-cards
   - Best for: store listings and flash deals
   - Avoid if: you are not selling a product
   - Traits: colour swatches, ratings, standard, compact and horizontal
   - Install: `npx shadcn@latest add @avara-ui/product-card`
   - Docs: https://avaraui.com/docs/nextjs/card#e-commerce-product-cards
10. **3D product card** (`product-tilt`): A store product card that tilts toward the pointer, with the photo on its own depth layers.
   - Live: https://avaraui.com/view/card/product-tilt
   - Best for: a hero product card with depth
   - Avoid if: the page has touch-only visitors
   - Traits: pointer tilt, depth layers, colour and size pickers
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#3d-product-card
11. **Shop tiles** (`shop-tiles`): Pastel product tiles with a tag, a two-line title, the product on the right and a frosted price bar.
   - Live: https://avaraui.com/view/card/shop-tiles
   - Best for: a shop grid of colourful products
   - Avoid if: you need swatches or ratings
   - Traits: pastel tiles, frosted price bar, interactive hover lift
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#shop-tiles
12. **Stay card** (`stay-card`): Standalone listing card with conditional multi-image carousel, optional badge, favorite heart and optional metadata.
   - Live: https://avaraui.com/view/card/stay-card
   - Best for: stay, rental and property listing grids
   - Avoid if: you need colour swatches or an add-to-cart button
   - Traits: conditional carousel, optional badge, graceful empty fields, separate stay-card item
   - Install: `npx shadcn@latest add @avara-ui/stay-card`
   - Docs: https://avaraui.com/docs/nextjs/card#stay-card
13. **Promo banner cards** (`promo-banner-card`): Horizontal promo strip cards with left illustration, concise copy and a scenic-secondary pill button.
   - Live: https://avaraui.com/view/card/promo-banner-card
   - Best for: featured offers, nearby getaways and curated collection banners
   - Avoid if: you need vertical image-top cards
   - Traits: horizontal strip, illustration, scenic-secondary button
   - Install: `npx shadcn@latest add @avara-ui/promo-banner-card`
   - Docs: https://avaraui.com/docs/nextjs/card#promo-banner-cards
14. **Standard Card** (`standard`): Header, content and footer stacked with the spacing handled for you.
   - Live: https://avaraui.com/view/card/standard
   - Best for: any general panel
   - Avoid if: you want a ready-made layout
   - Traits: header, content, footer, bordered tray
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#standard-card
15. **Stat grid** (`stats`): Cards with a title lined up against an icon above a figure.
   - Live: https://avaraui.com/view/card/stats
   - Best for: dashboard KPI tiles
   - Avoid if: the card holds prose
   - Traits: title and icon row, figure and trend
   - Install: `npx shadcn@latest add @avara-ui/card`
   - Docs: https://avaraui.com/docs/nextjs/card#stat-grid
16. **Platform grid** (`project`): A full-width two-column card: a preview on the left, specs, tags, actions and a copyable install command on the right.
   - Live: https://avaraui.com/view/card/project
   - Best for: a showcase of one package or project
   - Avoid if: you need a small tile
   - Traits: two columns, spec grid, copyable install command
   - Install: `npx shadcn@latest add @avara-ui/project-card`
   - Docs: https://avaraui.com/docs/nextjs/card#platform-grid

## Props Reference

### Card

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"bordered" \| "default" \| "flat"` | `"bordered"` | `"bordered"` is the tray (soft shadow and a faint ring), `"default"` a lighter lit surface, and `"flat"` a soft gray well with no shadow. None draws a border. |
| `interactive` | `boolean` | `false` | Adds a hover lift with a deeper shadow, a pointer cursor, and a slight press scale. It does not make the card focusable or a link. |
| `reveal` | `boolean` | `true` | Blurs the card and its parts in once, the first time it scrolls into view. Set `false` to render it at rest. |
| `className` | `string` | `undefined` | Additional CSS classes applied to the root element. |

### ProductCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `-` | Product title heading (required). |
| `price` | `string` | `-` | Displayed product price string (required). |
| `variant` | `"standard" \| "compact" \| "horizontal"` | `"standard"` | `"horizontal"` lays the card out as a row with a small thumbnail. `"compact"` is accepted but renders the same as `"standard"`. |
| `subtitle` | `string` | `undefined` | Brand name, category or secondary label. |
| `description` | `string` | `undefined` | Detailed product description text. |
| `originalPrice` | `string` | `undefined` | Strikethrough original price for discount display. |
| `rating` | `number` | `undefined` | Star rating score (e.g. 4.8). |
| `reviewsCount` | `number` | `undefined` | Total review count displayed beside rating. |
| `badge` | `string` | `undefined` | Tag label displayed on top corner (e.g. "Best Seller"). |
| `badgeVariant` | `"emerald" \| "rose" \| "indigo" \| "amber" \| "zinc"` | `"emerald"` | Color theme of the badge tag. |
| `inStock` | `boolean` | `true` | Shows availability indicator badge on image header. |
| `image` | `ReactNode` | `undefined` | Image or visual graphic node for the product preview. |
| `colors` | `ProductColorOption[]` | `undefined` | Array of color swatch options `&#123; name, value &#125;`, where `value` is a Tailwind background class such as `bg-indigo-600`. Standard layout only. |
| `onAddToCart` | `() => void` | `undefined` | Callback triggered when clicking the Add to Cart button. |
| `onBuyNow` | `() => void` | `undefined` | Callback triggered when clicking Buy Now button. |
| `onQuickView` | `() => void` | `undefined` | Callback triggered when clicking Quick View button. |
| `onFavoriteToggle` | `(isLiked: boolean) => void` | `undefined` | Callback when heart button is toggled. |

### ProjectCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Platform grid"` | The primary title of the component or showcase. |
| `image` | `string` | Built-in sample image | Image URL displayed in the left visual card presentation frame. |
| `slug` | `string` | `title`, lower-cased and hyphenated | Component slug used in the CLI install bar and package name. |
| `scope` | `string` | `"avara-ui"` | Registry namespace shown as `@scope/slug` and used in the install command. |
| `badge1` | `string` | `"Component Block"` | First category pill badge (rose outline style). |
| `badge2` | `string` | `"TypeScript & Tailwind"` | Second category pill badge (amber/neutral style). |
| `description` | `string` | Built-in sample text | Detailed editorial narrative of the component or block. |
| `specs` | `ProjectCardSpec[]` | Default 2x2 grid | Array of `&#123; label, value &#125;` specifications displayed in the 2x2 rounded grid. |
| `ctaLabel` | `string` | `"Full View"` | Label for the primary branded action button. |
| `ctaHref` | `string` | `"#"` | Target URL when clicking the primary action. |
| `contactLabel` | `string` | `"Contact"` | Label for the secondary outline contact button. |
| `installCommand` | `string` | `npx shadcn@latest add @scope/slug` | Custom CLI command string for the copyable bottom terminal bar. |

### StayCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"compact" \| "minimal"` | Auto | Layout style. Defaults to `"minimal"` when `subtitle`, `details`, `dates` and `reviewCount` are omitted, otherwise `"compact"`. |
| `image` | `string` | - | Single image URL (used when `images` is omitted). No slide controls are shown for a single image. |
| `images` | `string[]` | - | Array of image URLs. Carousel arrows and dot indicators appear only when 2 or more images are provided. |
| `imageAlt` | `string` | `title` | Alt text fallback for listing images. |
| `badge` | `string` | - | Optional pill badge at the top-left (e.g. `"Guest favorite"`). Hidden when omitted. |
| `title` | `string` | - | Primary listing title. Omitted when not provided. |
| `subtitle` | `string` | - | Secondary description line (shown in `"compact"` variant). |
| `details` | `string` | - | Property details line such as beds/baths (shown in `"compact"` variant). |
| `dates` | `string` | - | Date range line (shown in `"compact"` variant). |
| `price` | `string` | - | Formatted price string (e.g. `"$92"`). Omitted when not provided. |
| `priceSuffix` | `string` | - | Text rendered next to `price` (e.g. `"for 2 nights"`). |
| `rating` | `number` | - | Star rating value (e.g. `5.0` or `4.98`). |
| `reviewCount` | `number` | - | Optional review count shown in parentheses beside `rating`. |
| `ratingPosition` | `"header" \| "inline"` | Auto | Overrides where `rating` renders (`"header"` next to `title`, or `"inline"` beside `price`). |
| `showFavorite` | `boolean` | `true` | Shows or hides the top-right heart favorite button. |
| `favorite` | `boolean` | - | Controlled favorite state. |
| `defaultFavorite` | `boolean` | `false` | Initial uncontrolled favorite state. |
| `onFavoriteChange` | `(favorite: boolean) => void` | - | Callback fired when the heart button is toggled. |
| `imageComponent` | `React.ElementType` | `"img"` | Custom image component (e.g. `next/image`). |

### GuestFavoriteCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badgeTitle` | `string` | `"Guest favorite"` | Title framed between the left and right laurel branches. |
| `subtitle` | `string` | `"One of the most loved stays..."` | Supporting tagline beside the laurel badge. |
| `rating` | `number` | `4.97` | Average rating score with count-up animation and 5-star display. |
| `reviewCount` | `number` | `31` | Total review count with count-up animation. |
| `reviewLabel` | `string` | `"Reviews"` | Label displayed under `reviewCount`. |
| `showLaurel` | `boolean` | `true` | Shows or hides the laurel branches around `badgeTitle`. |
| `className` | `string` | `undefined` | Classes merged onto the card container. |

### PromoBannerCard & PromoBannerRow

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `PromoBannerCardProps[]` | Three promo cards | For `PromoBannerRow`: array of banner card configurations rendered in a 3-column strip. |
| `title` | `string` | required | Headline text inside `PromoBannerCard`. |
| `subtitle` | `string` | `undefined` | Optional secondary line rendered below `title`. |
| `actionLabel` | `string` | `"Browse"` | Label for the right-aligned `scenic-secondary` pill button. |
| `icon` | `"luggage-cart" \| "map-pin" \| "gold-laurel" \| ReactNode` | `undefined` | Built-in tinted icon badge or custom React node on the left. |
| `onAction` | `() => void` | `undefined` | Optional click handler for the action button. |
| `className` | `string` | `undefined` | Classes merged onto the card or row container. |

## Works with other components

- Place [Button](https://avaraui.com/docs/reactjs/button) or [Action Button](https://avaraui.com/docs/reactjs/action-buttons) inside `CardFooter` for primary card actions.
- Combine `ProductCard` with [Cart](https://avaraui.com/docs/reactjs/cart) and [Star Rating](https://avaraui.com/docs/reactjs/star-rating) for storefront listings.
- Display [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) or [Verify Badge](https://avaraui.com/docs/reactjs/verify-badge) inside author and profile cards.
- Use [Profile Card](https://avaraui.com/docs/reactjs/profile-card) for a person tile: it has an aurora and a dotted cover, skills, stats and a Follow button ready made.

## What is the difference between Card, ProductCard, and ProjectCard?

`Card` is the general-purpose container composed from `CardHeader`, `CardContent`, and `CardFooter`. `ProductCard` (`ProductCardBlock`) adds ecommerce slots for pricing, ratings, color swatches and add-to-cart actions, while `ProjectCard` provides a two-column showcase with specifications and a copyable install bar.

## How do I make a Card react to hover with the interactive prop?

`interactive` adds a small lift, a shadow, a stronger border, a pointer cursor and a press scale. It is styling only: `Card` stays a `div`, so add `onClick`, `role` and `tabIndex={0}`, or wrap the card in a link, to make it actually clickable and keyboard reachable.

## How can I pin a single Card to dark mode?

Add `"dark"` to that `Card`'s `className`. The `dark` class re-applies your dark theme tokens inside the card, so `bg-card` and `text-card-foreground` switch while the rest of the page keeps its theme. It needs the usual shadcn setup, with dark tokens defined under `.dark`.

## How do I add color swatches and buy buttons to ProductCard?

Pass `colors` as an array of `{ name, value }`, where `value` is a Tailwind background class such as `bg-indigo-600`. Buttons appear only for callbacks you provide: `onAddToCart`, `onBuyNow`, `onQuickView` and `onFavoriteToggle`. Swatches report picks through `onColorChange`, and `defaultColorIndex` sets the starting one.

## What do the ProductCard variants standard, compact and horizontal do?

`"standard"` is the vertical card with an image header, ratings, swatches and action buttons. `"horizontal"` is a row with a thumbnail, badge, rating, title, price and a single Add button. `"compact"` is declared in the type but has no layout of its own, so it renders as `"standard"`.

## How do I set the install command shown on ProjectCard?

`ProjectCard` builds `npx shadcn@latest add @scope/slug` from `scope` (default `"avara-ui"`) and `slug`, which defaults to the hyphenated `title`. Pass `installCommand` to replace the whole string. `ctaHref` opens in a new tab, and `onCtaClick` and `onContactClick` handle the two buttons.

---

Live previews and every example: https://avaraui.com/docs/nextjs/card
