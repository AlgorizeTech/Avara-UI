---
title: "Shadcn Top Destinations"
description: "Shadcn Top Destinations. Two travel destination showcases: scroll-driven rows of photo cards that drift in opposite directions."
url: https://avaraui.com/docs/nextjs/top-destinations
---

# Shadcn Top Destinations

Two destination showcases on one page: `TopDestinations`, scroll-driven rows of photo cards, and `DestinationBento`, a bento grid with glass price panels. Each is its own install.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/destination-bento.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/destination-bento
```

## Destination Bento: glass cards and stat banner

Filter by category, tap the heart to save a trip, hover a card for its rating and length.

- `items` takes id, title, location, image, category, price, rating and duration; the grid shows the first four of the chosen category.
- `defaultSaved` lists the ids that start with a filled heart.

```tsx
import { DestinationBento } from "@/components/custom/blocks/DestinationBentoBlock";

export default function TravelAgencyDestinations() {
  return (
    <DestinationBento
      eyebrow="Top Destinations"
      title="Where will you go next?"
      subtitle="Hand-picked places travellers book again and again, with real prices per person."
      defaultSaved={["kelingking"]}
      statValue="120+"
      statLabel="Top Destination In Global"
      actionLabel="Explore Destination"
      actionHref="/destinations"
      onItemClick={(item) => console.log("Selected:", item.title)}
      items={[
        {
          id: "kelingking",
          title: "Kelingking Beach",
          location: "Nusa Penida, Indonesia",
          category: "Beach",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158812/photo-1721335916916-37c319adce3a-1790158812206.jpg",
          price: "$224",
          priceNote: "/ Person",
          rating: 4.9,
          duration: "5 nights",
        },
        {
          id: "interlaken",
          title: "Interlaken Holu",
          location: "Gentrisch, Switzerland",
          category: "Mountain",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
          price: "$318",
          priceNote: "/ Person",
          rating: 4.8,
          duration: "4 nights",
        },
        {
          id: "banff",
          title: "Spruce Mountain",
          location: "Banff, Canada",
          category: "Mountain",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
          price: "$224",
          priceNote: "/ Person",
          rating: 4.7,
          duration: "6 nights",
        },
        {
          id: "reykjavik",
          title: "Northern Lights",
          location: "Reykjavik, Iceland",
          category: "Adventure",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158815/photo-1593378026483-2a1fd46a35bd-1790158812215.jpg",
          price: "$412",
          priceNote: "/ Person",
          rating: 5,
          duration: "5 nights",
        },
        {
          id: "amalfi",
          title: "Amalfi Coast",
          location: "Positano, Italy",
          category: "Beach",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158811/photo-1663428520845-056989f8a664-1790158812204.jpg",
          price: "$365",
          priceNote: "/ Person",
          rating: 4.9,
          duration: "7 nights",
        },
        {
          id: "santorini",
          title: "Santorini Caldera",
          location: "Oia, Greece",
          category: "Beach",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790166049/photo-1527004013197-933c4bb611b3-1790166052225.jpg",
          price: "$289",
          priceNote: "/ Person",
          rating: 4.8,
          duration: "5 nights",
        },
        {
          id: "kyoto",
          title: "Arashiyama Grove",
          location: "Kyoto, Japan",
          category: "City",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
          price: "$301",
          priceNote: "/ Person",
          rating: 4.9,
          duration: "6 nights",
        },
        {
          id: "tokyo",
          title: "Shibuya Nights",
          location: "Tokyo, Japan",
          category: "City",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
          price: "$342",
          priceNote: "/ Person",
          rating: 4.7,
          duration: "5 nights",
        },
        {
          id: "paris",
          title: "Left Bank",
          location: "Paris, France",
          category: "City",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
          price: "$276",
          priceNote: "/ Person",
          rating: 4.6,
          duration: "4 nights",
        },
        {
          id: "cape-town",
          title: "Table Mountain",
          location: "Cape Town, South Africa",
          category: "Adventure",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158812/photo-1695496896465-9e59091a8ed1-1790158812205.jpg",
          price: "$258",
          priceNote: "/ Person",
          rating: 4.8,
          duration: "6 nights",
        },
      ]}
    />
  );
}
```

## About Shadcn Top Destinations

**What it is.** A scroll-driven showcase of two rows of destination cards that travel in opposite directions while you scroll. Each card has full-bleed photography and a vertical title; on hover it frames itself and shows a place count, tags and an Explore action. Pass one `items` array to split across both rows, or `row1Items` and `row2Items` explicitly.

**Destination Bento.** A bento grid in the style of modern travel sites: full-bleed photos with frosted-glass panels for name, place and price per person, a sliding category filter, a save heart on each card and a primary-colour stat banner with an Explore button. It is CSS and the shared animation helpers only, with no animation library.

**How it is built.** The default `TopDestinations` build uses GSAP ScrollTrigger, and a Motion twin (`top-destinations-motion`) installs to the same path. An item may not use both. Under `prefers-reduced-motion` the scroll scrubbing is skipped and the rows stay where they are.

**When to use it.** Use it in a travel, tourism or portfolio page for a cinematic scroll moment. It needs enough page height to scrub, so place it in a normal scrolling page rather than a short frame.

## For AI agents

**When to use**

- A travel or tourism landing page that highlights places
- Any set of photo cards that should drift in opposite directions on scroll

**When not to use**

- A set of cards the visitor swipes: use [Carousel](https://avaraui.com/docs/reactjs/carousel)
- Static gallery content: use [Masonry Grid](https://avaraui.com/docs/reactjs/masonry-grid)

**Agent notes**

- Import `{ TopDestinations }` from `@/components/custom/blocks/TopDestinationsBlock`. The default build needs `gsap`; for the Motion library install `top-destinations-motion` instead, never both.
- `items` takes `DestinationItem[]`; the block falls back to `DEFAULT_DESTINATIONS`. Use `row1Items` and `row2Items` to control each row.
- Needs enough page scroll to scrub the rows.
- Two components live on this page. Ask the user which look they want, then install only that item: `top-destinations` (scroll rows, import `{ TopDestinations }` from `@/components/custom/blocks/TopDestinationsBlock`) or `destination-bento` (bento grid with prices, import `{ DestinationBento }` from `@/components/custom/blocks/DestinationBentoBlock`).
- `DestinationBento` takes `items` as `{ id, title, location, image, category?, price?, priceNote?, rating?, duration?, href? }[]` and shows the first four of the selected category. Links and images arrive through `linkComponent` and `imageComponent`.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/top-destinations

**When to use it.** A travel destinations section, as scroll-driven rows of photo cards or a filterable bento of glass cards.

**Gotchas:**

- `top-destinations` and `destination-bento` are separate items; install only the one the user picks.

### The 2 variants

1. **Scroll-driven rows** (`scroll-rows`): Top and bottom rows of destination cards travel in opposite directions as the page scrolls.
   - Live: https://avaraui.com/view/top-destinations/scroll-rows
   - Best for: a travel landing page that wants motion tied to scrolling
   - Avoid if: you want the visitor to filter or save destinations
   - Traits: scroll-driven, two opposing rows, needs photos
   - Install: `npx shadcn@latest add @avara-ui/top-destinations`
   - Docs: https://avaraui.com/docs/nextjs/top-destinations#top-destinations-scroll-driven-rows
2. **Glass bento** (`bento`): Glass cards with a stat banner, a category filter, a save heart and a rating on hover.
   - Live: https://avaraui.com/view/top-destinations/bento
   - Best for: a destinations browser where visitors filter and save trips
   - Avoid if: you want a purely decorative, scroll-led strip
   - Traits: category filter, save heart, hover details, stat banner
   - Install: `npx shadcn@latest add @avara-ui/destination-bento`
   - Docs: https://avaraui.com/docs/nextjs/top-destinations#destination-bento-glass-cards-and-stat-banner

## Props Reference

### TopDestinations

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Top Destinations"` | Section main heading displayed above the card rows. |
| `subtitle` | `string` | Lead description copy | Secondary descriptive paragraph beneath the title. |
| `badgeText` | `string` | `"Top Destinations"` | Text rendered in the circular map pin badge header. |
| `badgeIcon` | `ReactNode` | `<MapPin />` | Custom icon placed inside the badge pill. |
| `items` | `DestinationItem[]` | `DEFAULT_DESTINATIONS` | Complete list of destinations, automatically split 50/50 between the two rows. |
| `row1Items` | `DestinationItem[]` | First half | Explicit destination items for the top row (travels towards the left). |
| `row2Items` | `DestinationItem[]` | Second half | Explicit destination items for the bottom row (travels towards the right). |
| `scrollOffset` | `number` | `450` | Horizontal travel distance in pixels as the section traverses the viewport. |
| `scrollerRef` | `RefObject<HTMLElement>` | `undefined` | Custom scroll parent element driving the scrub (useful inside sandboxes and modals). |
| `onExplore` | `(item) => void` | `undefined` | Click handler triggered when a user explores a specific destination. |

### DestinationBento

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DestinationBentoItem[]` | `DEFAULT_DESTINATION_BENTO_ITEMS` | Destinations. The grid shows the first four of the selected category. |
| `eyebrow`, `title`, `subtitle` | `string` | Travel copy | Header text. |
| `showFilters` | `boolean` | `true` | Shows the category pills built from each item's `category`. |
| `allLabel`, `defaultCategory` | `string` | `"All"` | Label of the unfiltered pill and the category selected at first. |
| `defaultSaved` | `string[]` | `[]` | Ids that start saved. |
| `statValue`, `statLabel` | `string` | `"120+"` | Number and caption in the banner. |
| `actionLabel`, `actionHref` | `string` | `"Explore Destination"` | Banner button text. With `actionHref` it renders a link. |
| `onAction`, `onItemClick`, `onSaveChange` | callbacks | `undefined` | Banner click, card click, and the saved ids after each heart tap. |
| `linkComponent`, `imageComponent` | `ElementType` | `"a"`, `"img"` | Swap in your router link or image component. |

## Works with other components

- Follow it with [CTA Section](https://avaraui.com/docs/reactjs/cta-section) to turn interest into a booking.
- Pair with [Hero](https://avaraui.com/docs/reactjs/hero) above for a travel landing page.
- Use [Carousel](https://avaraui.com/docs/reactjs/carousel) when visitors should swipe through the cards.

## Which destinations component do I install?

Install `top-destinations` for a cinematic scroll moment, or `destination-bento` when visitors should compare places by price and category. They share no code.

## Is there a Motion version instead of GSAP?

Yes, for the scroll rows. Install `top-destinations-motion`, which writes to the same path and uses the Motion library. The examples show both in tabs.

## How do I control which cards go in which row?

Pass `row1Items` and `row2Items`. With a single `items` array the block splits it across the two rows.

## What happens under reduced motion?

The scroll-scrubbed motion is skipped and the rows stay in place.

## How does Destination Bento keep the glass text readable?

Each card has a dark gradient under its frosted panel, so white text holds on bright photos. Under `prefers-reduced-motion` the entrance and filter blur are skipped.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/top-destinations
