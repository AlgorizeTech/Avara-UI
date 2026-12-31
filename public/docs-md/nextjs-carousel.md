---
title: "Shadcn Carousel"
description: "Shadcn Carousel. Carousel components for React and Tailwind: image slider, hero, 3D deck, radial wheel, curved arc, squircle, photo ring."
url: https://avaraui.com/docs/nextjs/carousel
---

# Shadcn Carousel

## Carousels

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/stay-carousel.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/stay-carousel
```

### Stay card carousel

Horizontal scrollable row of `StayCard` (`variant="minimal"`) cards with a section title, arrow link, and previous/next scroll controls.

- `slideBy=number` sets how many cards to scroll per arrow click (defaults to `1`).

```tsx
"use client";

import {
  StayCarousel,
  type StayCarouselItem,
} from "@/components/custom/blocks/StayCarouselBlock";

const STAYS: StayCarouselItem[] = [
  {
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    ],
    badge: "Guest favorite",
    title: "Apartment in Lalitpur",
    price: "$92",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    badge: "Guest favorite",
    title: "Apartment in Lalitpur",
    price: "$85",
    priceSuffix: "for 2 nights",
    rating: 4.97,
  },
  {
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    ],
    title: "Apartment in Kathmandu",
    price: "$106",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    badge: "Guest favorite",
    title: "Apartment in Kathmandu",
    price: "$66",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
    title: "Apartment in Lalitpur",
    price: "$126",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    badge: "Guest favorite",
    title: "Room in Lalitpur",
    price: "$80",
    priceSuffix: "for 2 nights",
    rating: 4.98,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    badge: "Guest favorite",
    title: "Home in Lalitpur",
    price: "$76",
    priceSuffix: "for 2 nights",
    rating: 4.93,
  },
];

export default function StayCarouselDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <StayCarousel
        title="Curated stays for your trip"
        showTitleArrow={false}
        slideBy={1}
        items={STAYS}
      />
    </div>
  );
}
```

## About Shadcn Carousel

**What it is.** **Shadcn Carousel** is a family of carousels, one install each. Five are interactive sliders: `ImageCarousel` (`image-carousel`), `CarouselHero` (`carousel-hero`), `ThumbnailCarousel` (`thumbnail-carousel`), `RadialCarousel` (`radial-carousel`, with the `FanCarousel` deck) and `FluidGlassSlider` (`fluid-glass-slider`). Six more are standalone: the fanned `ThreeDCarousel` (`carousel-3d`), the `CurvedCarousel` arc (`curved-carousel`), the `SquircleCarousel` (`squircle-carousel`), and three lifted from the hero sections with their copy trimmed to a caption: the `OrbitCarousel` (`orbit-carousel`), `HoneycombCarousel` (`honeycomb-carousel`) and `CascadeCarousel` (`cascade-carousel`).

**How it is built.** Import the carousel you installed by name; the old default `Carousel` with a `variant` prop still works for one release (deprecated). Surfaces are lit by a soft shadow rather than a border, controls use animated icons, and content blurs in as slides change. The five sliders are CSS and React state only and share one small file, `ui/carousel-kit`, which installs with them along with `ui-animated-icons`. `ThreeDCarousel` ships a GSAP build (`carousel-3d`, `gsap`) and a Motion build (`carousel-3d-motion`, `motion`). `CurvedCarousel` updates CSS transforms from a timer and `SquircleCarousel` draws on a canvas. The orbit, honeycomb and cascade carousels use CSS transitions and the Web Animations API. None of those five needs an animation library. Nothing imports `next/*`; images render through a plain `img` unless you pass `imageComponent`.

**When to use it.** Use it for hero sliders, product image galleries with thumbnails, 360-degree radial wheels, fanned 3D card decks, curved arc strips and tactile photography showcases. Reach for `ImageCarousel` when you only need images with arrows and dots.

## For AI agents

**When to use**

- Hero sliders, product image galleries with thumbnails
- 360-degree radial wheels, interactive fanned 3D card decks

**When not to use**

- A continuous logo or testimonial ticker: use [Marquee](https://avaraui.com/docs/nextjs/marquee)
- A mixed media wall rather than a slider: use [Gallery](https://avaraui.com/docs/nextjs/gallery)

**Agent notes**

- Ask which look the user wants, then install only that item: `image-carousel`, `carousel-hero`, `thumbnail-carousel`, `radial-carousel` or `fluid-glass-slider` (the old `carousel` item installs all five and is deprecated). Also `carousel-3d` for `ThreeDCarousel`, `curved-carousel` for `CurvedCarousel`, or `squircle-carousel` for `SquircleCarousel`, `orbit-carousel`, `honeycomb-carousel` or `cascade-carousel` for the matching component.
- On `ThumbnailCarousel`, set `imageButtonPosition` to `"bottom"`, `"left"`, or `"right"` and pass `items` (not `images`). Its autoplay is on by default, and the interval prop is `interval`, not `autoPlayInterval`.
- `ImageCarousel`, `CarouselHero`, `ThumbnailCarousel` and `RadialCarousel` take `imageComponent`; pass `next/image` there in Next.js. `StaticImageData` objects only work with it, and `CarouselHero` and `ThumbnailCarousel` paint the main image as a CSS background, so give them URL strings.
- `ImageCarousel` and `ThreeDCarousel` wrap around at the ends; `FluidGlassSlider` disables its buttons at the first and last slide.
- `FluidGlassSlider` autoplays every 5 seconds with no prop to change that, and always shows a "Fluid Glass" heading.
- `ThreeDCarousel` listens for the left and right arrow keys on the whole window, so avoid mounting two on one page.
- `ImageCarousel` and `CarouselHero` size from their own default classes; override them with `rootClassName`, not `className`.
- `CurvedCarousel` takes `items` as `{ id, title, code, image }` and `layout` as `"arc-sweep"` (sway, the default) or `"infinite-marquee"` (`variant` still works, deprecated). `color` tints the card shadow, not a border. It is display-only: no drag, click or hover, and it holds still under reduced motion.
- `OrbitCarousel` and `HoneycombCarousel` take `items` as `{ image, title, subtitle?, alt? }`, `interval` in ms (`0` turns autoplay off) and `onChange`. `CascadeCarousel` takes `items` as `{ image, title? }`, `columns` (2, 3 or 4) and `speed`. All three pause on hover and stay still under reduced motion.
- `SquircleCarousel` takes `items` as `{ id, title, imageUrl }` plus `rows`, `gridGap` and `fadeWidthPercent`. Prefer landscape images (`1200x800` or larger) so tiles stay crisp.

**Ask before you pick.** This page has 13 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 13 options as live previews: https://avaraui.com/view/carousel

**When to use it.** Image and content carousels. Five sliders (radial wheel, fluid glass, image, hero, thumbnails) are one item each; the 3D coverflow deck, the curved arc, the squircle tiles and the orbit, honeycomb and cascade photo carousels are their own items.

**When to use something else:**

- [Marquee](https://avaraui.com/docs/nextjs/marquee): for a flat, continuously scrolling logo or card ticker.

**Gotchas:**

- Each slider is its own item (`radial-carousel`, `fluid-glass-slider`, `image-carousel`, `carousel-hero`, `thumbnail-carousel`): install only the one the user picks. The old all-in-one `carousel` item is deprecated.
- The slide data differs by item: `items` for radial and thumbnails, `slides` for glass and hero, `images` for image.
- The 3D deck is a separate `carousel-3d` item with its own `ThreeDCarousel` API.
- The curved arc is a separate `curved-carousel` item: install it once and set `layout` to `arc-sweep` or `infinite-marquee` (`variant` is the deprecated old name). It is display-only.
- The orbit, honeycomb and cascade carousels are separate items (`orbit-carousel`, `honeycomb-carousel`, `cascade-carousel`) that take photographs with a short caption; they pause on hover and stay still under reduced motion.
- The squircle tiles are a separate `squircle-carousel` item with its own `SquircleCarousel` API.

### The 13 variants

1. **Radial carousel** (`radial`): Cards on a 360-degree 3D wheel around a central hub, with drag momentum and an autoplay toggle.
   - Live: https://avaraui.com/view/carousel/radial
   - Best for: a featured-items showcase that should feel dimensional
   - Avoid if: you need a simple strip of images or a text-over-image banner
   - Traits: 360-degree wheel, drag momentum, hub play/pause
   - Install: `npx shadcn@latest add @avara-ui/radial-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#radial-carousel
2. **3D carousel deck** (`three-d-deck`): A 3D coverflow deck of cards with arrows, dots, drag and keyboard navigation.
   - Live: https://avaraui.com/view/carousel/three-d-deck
   - Best for: a hero gallery of photos or cards with depth
   - Avoid if: you want a wheel around a hub or a flat strip
   - Traits: coverflow depth, arrows and dots, drag and keyboard
   - Install: `npx shadcn@latest add @avara-ui/carousel-3d`
   - Docs: https://avaraui.com/docs/nextjs/carousel#3d-carousel
3. **Arc sway deck** (`arc-sweep`): Cards lie along a full-width 3D curved arc with a continuous left-to-right sway. The default curved look.
   - Live: https://avaraui.com/view/carousel/arc-sweep
   - Best for: a calm, immersive image deck that drifts back and forth
   - Avoid if: you need visitors to drag or click through slides
   - Traits: curved arc, left-to-right oscillating sway, display-only
   - Install: `npx shadcn@latest add @avara-ui/curved-carousel`
   - Set these props: `{"layout":"arc-sweep"}`
   - Docs: https://avaraui.com/docs/nextjs/carousel#arc-sway-deck
4. **Concave arc marquee** (`infinite-marquee`): A continuous right-to-left marquee arranged on a 3D concave curved arc.
   - Live: https://avaraui.com/view/carousel/infinite-marquee
   - Best for: a logo, product or photo strip that should keep moving
   - Avoid if: you want the motion to turn back on itself
   - Traits: continuous right-to-left movement, concave arc, infinite loop
   - Install: `npx shadcn@latest add @avara-ui/curved-carousel`
   - Set these props: `{"layout":"infinite-marquee"}`
   - Docs: https://avaraui.com/docs/nextjs/carousel#concave-arc-marquee
5. **Squircle grid carousel** (`squircle`): Images drawn on a canvas behind a grid of rounded squircle tiles, with drag inertia and snapping.
   - Live: https://avaraui.com/view/carousel/squircle
   - Best for: a tactile photography strip or studio hero banner
   - Avoid if: you need arrows, dots or captions per slide
   - Traits: squircle tile mask, drag inertia, edge fade
   - Install: `npx shadcn@latest add @avara-ui/squircle-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#squircle-grid-carousel
6. **Orbit photo ring** (`orbit`): A ring of photographs standing in a circle in 3D that turns one card per step.
   - Live: https://avaraui.com/view/carousel/orbit
   - Best for: a gallery that should feel dimensional
   - Avoid if: you need a flat strip or many photographs at once
   - Traits: 3D ring, arrows and autoplay, click to bring forward
   - Install: `npx shadcn@latest add @avara-ui/orbit-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#3d-photograph-ring
7. **Honeycomb mosaic** (`honeycomb`): Photographs in hexagons: a feature cell with six around it, moving one place along the ring each step.
   - Live: https://avaraui.com/view/carousel/honeycomb
   - Best for: a distinctive photo showcase
   - Avoid if: you want a conventional slider
   - Traits: hexagonal lattice, feature cell, autoplay
   - Install: `npx shadcn@latest add @avara-ui/honeycomb-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#hexagon-photograph-mosaic
8. **Infinite photo wall** (`cascade`): Columns of bento-height photograph cards that scroll forever, each against its neighbour.
   - Live: https://avaraui.com/view/carousel/cascade
   - Best for: an ambient photo wall behind or beside copy
   - Avoid if: visitors must pick a specific slide
   - Traits: infinite scroll, opposing columns, pause button
   - Install: `npx shadcn@latest add @avara-ui/cascade-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#infinite-photograph-wall
9. **Fluid glass slider** (`glass`): A liquid-glass distortion slider with cursor tracking, glass overlays and progress tracking.
   - Live: https://avaraui.com/view/carousel/glass
   - Best for: a premium landing-page banner with big imagery
   - Avoid if: you want a plain, low-effect image rotator
   - Traits: liquid glass distortion, cursor tracking, progress bar
   - Install: `npx shadcn@latest add @avara-ui/fluid-glass-slider`
   - Docs: https://avaraui.com/docs/nextjs/carousel#fluid-glass-slider
10. **Image carousel** (`image`): A straightforward image carousel with arrows, dots, swipe and autoplay built in.
   - Live: https://avaraui.com/view/carousel/image
   - Best for: a product or photo gallery that should just work
   - Avoid if: you want copy over the image or a thumbnail rail
   - Traits: arrows and dots, swipe, autoplay
   - Install: `npx shadcn@latest add @avara-ui/image-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#image-carousel
11. **Stay card carousel** (`stay-carousel`): Horizontal scrollable row of minimal StayCard listings with a section title and prev/next buttons.
   - Live: https://avaraui.com/view/carousel/stay-carousel
   - Best for: Airbnb-style stay, rental or listing rows
   - Avoid if: you want a single full-width photo or autoplay hero banner
   - Traits: StayCard minimal, prev/next scroll buttons, horizontal snap rail
   - Install: `npx shadcn@latest add @avara-ui/stay-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#stay-card-carousel
12. **Hero carousel** (`hero`): Copy overlaid on a full-bleed image; click an image card to make it the background.
   - Live: https://avaraui.com/view/carousel/hero
   - Best for: a landing-page hero with headline copy per slide
   - Avoid if: you only have images with no text
   - Traits: full-bleed background, copy overlay, clickable cards
   - Install: `npx shadcn@latest add @avara-ui/carousel-hero`
   - Docs: https://avaraui.com/docs/nextjs/carousel#hero-carousel
13. **Thumbnail carousel** (`thumbnails`): One large image with copy over it and a rail of thumbnails that slides to the active one.
   - Live: https://avaraui.com/view/carousel/thumbnails
   - Best for: a product or destination gallery where people jump to a slide
   - Avoid if: you have no captions or want arrows and dots only
   - Traits: thumbnail rail, copy overlay, rail left, right or bottom
   - Install: `npx shadcn@latest add @avara-ui/thumbnail-carousel`
   - Docs: https://avaraui.com/docs/nextjs/carousel#thumbnail-carousel

## Props Reference

### Carousel (deprecated default export)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"image" \| "hero" \| "thumbnails" \| "radial" \| "glass" \| "fluid"` | `"image"` | The layout variant to render. `"fluid"` is an alias for `"glass"`. Each variant takes the props of the carousel below it. |
| `images` | `ImgSrc[]` | `[]` | Array of image URLs or StaticImageData objects (for `"image"` variant). |
| `slides` | `CarouselHeroSlide[] \| FluidGlassSlide[]` | `[]` | Array of slide objects (for `"hero"` or `"glass"` variants). |
| `items` | `RadialCarouselItem[] \| ThumbnailCarouselItem[]` | `[]` | Array of item objects (for `"radial"` or `"thumbnails"` variants). |
| `className` | `string` | `-` | Classes for the outer wrapper on the `"image"`, `"radial"` and `"glass"` variants. On `"image"` it replaces the default root classes, height included. The `"hero"` and `"thumbnails"` variants ignore it. |

### RadialCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `RadialCarouselItem[]` | Built-in sample cards | Array of cards with `{ title, img, category?, rating?, price?, des? }` radiating in 360 degrees. Fewer than 10 items are repeated to fill the wheel. |
| `autoPlay` | `boolean` | `false` | If true, the wheel starts rotating. The hub button then pauses and resumes it. |
| `autoPlayInterval` | `number` | `3500` | Interval (in ms) between auto rotations. |
| `stepAngle` | `number` | `360 / cards shown` | Rotation angle step per card in degrees. The default divides the circle by the number of cards on the wheel, after short lists are repeated. |
| `showArrows` | `boolean` | `false` | Shows previous and next buttons. |
| `showDots` | `boolean` | `false` | Shows pagination dots. |
| `imageComponent` | `React.ElementType` | `"img"` | Element used for card images. Pass `Image` from `next/image` in Next.js. |
| `className` | `string` | `-` | Outer container styling. |

### FluidGlassSlider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slides` | `FluidGlassSlide[]` | Three built-in slides | Array of glass slides with `{ id, image, title, subtitle }`, where `id` is a number and `image` a URL string. Autoplay advances every 5 seconds and cannot be changed. |
| `className` | `string` | `-` | Container dimensions, borders, and shadows. |

### ImageCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `ImgSrc[]` | `[]` | Array of string URLs, or Next.js StaticImageData objects when `imageComponent` is `Image` from `next/image`. |
| `autoPlay` | `boolean` | `false` | If true, automatically cycles through images. |
| `autoPlayInterval` | `number` | `3000` | Time (in ms) before automatically switching slides. |
| `showArrows` | `boolean` | `true` | Whether to show previous/next navigation buttons. |
| `showDots` | `boolean` | `true` | Whether to show bottom navigation dot indicators. |
| `transitionDuration` | `number` | `500` | Transition animation duration in milliseconds. |
| `imageWidth` | `number` | `1200` | Default image width in pixels. |
| `imageHeight` | `number` | `540` | Default image height in pixels. |
| `imageComponent` | `React.ElementType` | `"img"` | Element used for the slides. Pass `Image` from `next/image` in Next.js to keep image optimisation. |

### CarouselHero

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slides` | `CarouselHeroSlide[]` | `[]` | Array of full-bleed hero slides with `{ img, title, des }`. |
| `autoPlay` | `boolean` | `false` | If true, auto-advances the background hero slides. |
| `autoPlayInterval` | `number` | `3000` | Time (in ms) before advancing to the next hero slide. |

### ThumbnailCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ThumbnailCarouselItem[]` | `[]` | Array of thumbnail slides with `{ img, title, des }`. |
| `imageButtonPosition` | `"bottom" \| "left" \| "right"` | `"bottom"` | Placement of the thumbnail selector strip. |
| `autoPlay` | `boolean` | `true` | Auto-advances through the items. Set to `false` to turn it off. |
| `interval` | `number` | `5000` | Time (in ms) between slide changes. |

### ThreeDCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `CarouselItem[]` | Required | An array of data objects defining each slide's category, title, description, and image URL. |
| `autoPlay` | `boolean` | `true` | Enables or disables automatic slide advancement. Automatically pauses when a user hovers over the carousel. |
| `autoPlayInterval` | `number` | `4000` | The time duration in milliseconds between automatic slide transitions. |
| `showArrows` | `boolean` | `true` | Shows the control bar: the previous / next slide buttons and the autoplay pause toggle. Drag, keyboard arrows and clicking a side card keep working when this is `false`, and autoplay still pauses on hover. |
| `showDots` | `boolean` | `true` | Shows the pagination dots under the deck, which mark the active slide and jump to a slide on click. |
| `className` | `string` | `undefined` | Custom Tailwind CSS classes to apply to the outermost responsive flex container. |

### CarouselItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | A unique identifier string required for safe React list rendering and for tracking each card as the fan turns. |
| `title` | `string` | Required | Primary headline text displayed prominently on the card overlay. |
| `category` | `string` | Required | A short descriptive pill/badge label rendered above the title (e.g., "Architecture", "Design"). |
| `image` | `string` | Required | The URL to the high-resolution background image for the card. |
| `description` | `string` | `undefined` | Optional supporting paragraph text displayed below the headline. Automatically clamped to 2 lines. |

### CurvedCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `"arc-sweep" \| "infinite-marquee"` | `"arc-sweep"` | Selects the 3D layout and motion: a left-to-right sway, or a continuous right-to-left marquee on a concave arc. |
| `variant` | `"arc-sweep" \| "infinite-marquee"` | `undefined` | Deprecated. The old name of `layout`; `layout` wins when both are set. |
| `items` | `CurvedCarouselCard[]` | Preset array | Cards with `id`, `title` (used as the image `alt`), `code` (typed as required, not rendered) and `image` (URL). Short lists repeat to fill the arc. |
| `autoPlay` | `boolean` | `true` | Turns the motion on or off for both variants. When `false`, and under reduced motion, the cards stay still. |
| `speed` | `number` | `1` | Speed multiplier for the sway and the marquee. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Accent that tints the shadow under each card: a preset name (`"primary"` uses `var(--primary)`) or any CSS colour string. |
| `className` | `string` | `""` | Classes applied to the root container. |

### SquircleCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `SquircleCarouselItem[]` | Built-in nature images | Images as `{ id, title, imageUrl }`. |
| `rows` | `number` | `4` | Number of horizontal rows in the tile matrix. |
| `gridGap` | `number` | `8` | Gap in pixels between tiles. |
| `fadeWidthPercent` | `number` | `36` | Width of the edge fade into the card, as a percentage of the stage (0 to 50). |
| `showHeaderShell` | `boolean` | `false` | Shows the title, tags, buttons and footer caption around the stage. |
| `className` | `string` | - | Classes for the stage container. |

### OrbitCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `OrbitCarouselItem[]` | Built-in photographs | Photographs as `{ image, title, subtitle?, alt? }`. Fewer than eight are repeated so the ring closes. |
| `interval` | `number` | `4000` | Milliseconds between steps. `0` turns autoplay off. It also pauses while the pointer is over the carousel and stays still under reduced motion. |
| `onChange` | `(index: number) => void` | - | Called with the index of the front item. |
| `className` | `string` | - | Classes for the root surface. |

### HoneycombCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `HoneycombCarouselItem[]` | Built-in photographs | Photographs as `{ image, title, subtitle?, alt? }`. Fewer than seven are repeated so every cell is filled. |
| `interval` | `number` | `4000` | Milliseconds between steps. `0` turns autoplay off. It also pauses while the pointer is over the carousel and stays still under reduced motion. |
| `onChange` | `(index: number) => void` | - | Called with the index of the front item. |
| `className` | `string` | - | Classes for the root surface. |

### CascadeCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `CascadeCarouselItem[]` | Built-in photographs | Cards as `{ image, title? }`. Cards without a title show the photograph alone. |
| `columns` | `2 \| 3 \| 4` | `3` | Columns on a wide screen; a narrow one shows two. |
| `speed` | `number` | `40` | Seconds one column takes to scroll through its cards once. Each column is a little slower than the one before. |
| `pauseOnHover` | `boolean` | `true` | Stops the wall while the pointer is over it. It also stops off screen and under reduced motion. |
| `className` | `string` | - | Classes for the root surface. |

### StayCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | Required | Array of listing items (defaults to `StayCarouselItem[]` rendered via `StayCard` `minimal` variant). |
| `title` | `string` | `"Featured stays"` | Section heading shown at the top-left of the carousel. |
| `showTitleArrow` | `boolean` | `false` | Shows the circular right-arrow icon beside `title` when set to `true`. |
| `onTitleClick` | `() => void` | - | Click handler fired when the title (and optional arrow icon) is clicked. |
| `titleHref` | `string` | - | Optional link URL for the title; renders the heading as an anchor when provided. |
| `slideBy` | `number` | `1` | Number of cards to scroll per previous/next arrow click. |
| `showArrows` | `boolean` | `true` | Shows or hides the top-right previous/next scroll buttons. |
| `renderItem` | `(item: T, index: number) => ReactNode` | - | Optional custom renderer for each item instead of the default `StayCard`. |
| `rootClassName` | `string` | - | Classes applied to the outer `<section>` wrapper. |
| `trackClassName` | `string` | - | Classes applied to the horizontal scroll track. |
| `cardClassName` | `string` | - | Extra classes applied to each default card wrapper. |
| `className` | `string` | - | Additional classes merged onto the root `<section>`. |

## Works with other components

- Combine `Carousel` with [Gallery](https://avaraui.com/docs/nextjs/gallery) for multi-mode 3D media showcases, [Flow Gallery](https://avaraui.com/docs/nextjs/flow-gallery) for diagonal photo streams, and [Marquee](https://avaraui.com/docs/nextjs/marquee) for flat infinite strips.

## Which carousel do I install?

Install `image-carousel` for arrows, dots and swipe over plain images, `carousel-hero` for copy over a full-bleed image, `thumbnail-carousel` for one image with a thumbnail rail, `radial-carousel` for the 3D wheel (and the `FanCarousel` deck) and `fluid-glass-slider` for the glass banner; each adds only `ui/carousel-kit` and `ui-animated-icons`, and the old all-in-one `carousel` item still installs all five. Install `carousel-3d` for the fanned `ThreeDCarousel` deck, which adds `gsap` (`carousel-3d-motion` is the same deck on `motion`; add one build, not both). Install `curved-carousel` for the curved arc and `squircle-carousel` for the masked tile carousel; neither needs an animation library.

## How do I position the thumbnail strip on `ThumbnailCarousel`?

Set `imageButtonPosition` to `"bottom"` (the default), `"left"` or `"right"`, and pass your slides through `items` rather than `images`. Each item is `{ img, title, des }`. The carousel autoplays every 5 seconds by default; change that with `interval`, or pass `autoPlay={false}`.

## How do I use next/image with ImageCarousel?

Pass `imageComponent={Image}` with `Image` from `next/image`. Without it, `ImageCarousel` renders a plain `img`, so the file also runs in Vite. `StaticImageData` imports only work with `imageComponent`. `CarouselHero` and `ThumbnailCarousel` use their image as a CSS background, so give them URL strings.

## Which carousels autoplay by default?

`ThumbnailCarousel` (5000 ms `interval`), `ThreeDCarousel` (`autoPlay`, 4000 ms) and `FluidGlassSlider` (fixed 5000 ms) start playing. `ImageCarousel` (3000 ms), `CarouselHero` (3000 ms) and `RadialCarousel` (3500 ms) stay still until you set `autoPlay`. `ThreeDCarousel` pauses while the pointer is over it.

## How do the ThreeDCarousel drag and keyboard controls work?

Drag the centre card more than 50px to move one slide, click a side card to bring it forward, or press the left and right arrow keys. The keys are caught on the whole window, not only when the deck is focused. Arrows, pause button and dots are labelled; `showArrows` and `showDots` hide them.

## What is the difference between arc-sweep and infinite-marquee?

`arc-sweep` lays the cards around a giant wheel (padded to 24 when you pass fewer) and rocks it between -10 and +10 degrees, so the arc sways left and right. `infinite-marquee` scrolls a row of cards continuously right to left, bending them into a concave 3D curve.

## Can users drag or swipe CurvedCarousel?

No. `CurvedCarousel` has no pointer, touch or click handlers, and in the marquee variant the cards carry `pointer-events-none`. It is an auto-playing display that holds still under `prefers-reduced-motion`; use `ImageCarousel` when visitors must navigate between slides.

## How do I stop or slow down the CurvedCarousel motion?

Set `autoPlay={false}` to freeze both variants, or lower `speed` below its default of `1`; values above `1` speed them up. There is no pause on hover, so wire `autoPlay` to your own state if you want one.

## Does CurvedCarousel adapt to my site's theme color?

Yes. The surface and edge fades follow the light or dark theme, and `color="primary"` tints the card shadow with `var(--primary)`. `"indigo"`, `"rose"`, `"emerald"` and `"zinc"` pick fixed colors, and any other string is used as is.

## How do I build an image carousel with rounded squircle tiles?

Pass an `items` array of `{ id, title, imageUrl }` objects to `SquircleCarousel`. The images are drawn on a canvas behind a grid of rounded tiles and the visitor drags the stage left or right. Use `rows` (4) and `gridGap` (8) for the tile matrix and `fadeWidthPercent` (36) for the edge fade. Without `items`, built-in nature images are used.

## Does SquircleCarousel need any extra packages?

No. The component has no `next/*` imports and draws on a canvas, so no carousel or animation library is added. The edge fade is a CSS gradient in your card colour, so it follows the theme without `next-themes`.

## Why are the orbit, honeycomb and cascade carousels separate installs?

They started as the image stage inside three hero sections. Here they are lifted out as carousels in their own right, with the headline, buttons and badges cut down to a caption, so you can drop one into any layout. The full hero sections stay on the [Hero](https://avaraui.com/docs/nextjs/hero) page.

## Do the new carousels need a motion library?

No. They move with CSS transitions and the Web Animations API, render a plain `img`, and import nothing from `next/*`. Each installs `ui-animated-icons` for its arrows.

## Can I stop the carousels from moving on their own?

Yes. `interval={0}` turns autoplay off for the orbit and honeycomb carousels, and the cascade wall has a pause button and `speed`. All of them stop while the pointer is over them and stay still under `prefers-reduced-motion`.

## Are the carousels accessible?

`RadialCarousel` is a `region` with `aria-roledescription="carousel"`, a screen-reader-only title announced while autoplay is paused, and a labelled Play and Pause hub button. `ImageCarousel` arrows are labelled "Previous slide" and "Next slide" and its dots "Go to slide N"; pass `prevIcon` and `nextIcon` to swap the icons. Every control keeps a visible focus ring, hover and slide transitions switch off under `motion-reduce`, and entrance blurs are skipped under `prefers-reduced-motion`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/carousel
