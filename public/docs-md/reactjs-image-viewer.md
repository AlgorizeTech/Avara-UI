---
title: "Shadcn Image Viewer"
description: "Shadcn Image Viewer. Photo viewer in five layouts for product and gallery pages: hover-zoom gallery, magnifying lens, swipe carousel."
url: https://avaraui.com/docs/nextjs/image-viewer
---

# Shadcn Image Viewer

A photo viewer in the five layouts product and gallery pages actually ship: a main photo with hover zoom and a thumbnail rail, a magnifying lens, a swipe-first carousel, a mosaic that opens a full-screen lightbox, and an inline zoom-and-pan viewer.

`ImageViewer` takes a list of photos and a `variant`. Every layout opens the same lightbox, with wheel, pinch and double-click zoom, drag to pan, swipe and keyboard navigation.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/image-viewer.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/image-viewer
```

## Gallery

The product-page standard: a main photo that zooms under the cursor, with a thumbnail rail.

- Use `variant="gallery"` for a main photo with hover zoom, arrows, a counter and a thumbnail rail whose ring slides to the active photo.

```tsx
import { ImageViewer } from "@/components/custom/blocks/ImageViewerBlock";

const images = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg", alt: "Crimson red running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg", alt: "Vibrant purple running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg", alt: "Cobalt blue running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg", alt: "Baby pink running shoe" },
];

export default function Example() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageViewer variant="gallery" images={images} />
      </div>
    </div>
  );
}
```

## Lens zoom

A magnifying glass follows the cursor over a dimmed photo, showing the area under it at full size.

- Use `variant="lens"` for a glass that magnifies the photo in place while the rest dims. On touch, tapping opens the lightbox with pinch zoom.
- Shape `lensShape="square"` for a rounded-square glass instead of the default circle.
- Tune `zoomLevel={4}` to change the magnification, from 1.5 to 6.

```tsx
import { ImageViewer } from "@/components/custom/blocks/ImageViewerBlock";

const images = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg", alt: "Crimson red running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg", alt: "Vibrant purple running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg", alt: "Cobalt blue running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg", alt: "Baby pink running shoe" },
];

export default function Example() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageViewer variant="lens" images={images} />
      </div>
    </div>
  );
}
```

## Carousel

Swipe-first slides that snap into place, with dots, as on a mobile product page.

- Use `variant="carousel"` for native scroll-snap swiping, with arrows on hover and dots that stretch to mark the current photo.

```tsx
import { ImageViewer } from "@/components/custom/blocks/ImageViewerBlock";

const images = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg", alt: "Crimson red running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg", alt: "Vibrant purple running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg", alt: "Cobalt blue running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg", alt: "Baby pink running shoe" },
];

export default function Example() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageViewer variant="carousel" images={images} defaultImage={1} />
      </div>
    </div>
  );
}
```

## Mosaic

One large photo and up to four small ones; Show all photos opens the lightbox.

- Use `variant="mosaic"` to show several photos at once, as on a listing page. Any tile opens the lightbox at that photo.

```tsx
import { ImageViewer } from "@/components/custom/blocks/ImageViewerBlock";

const images = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg", alt: "Crimson red running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg", alt: "Vibrant purple running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg", alt: "Cobalt blue running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg", alt: "Baby pink running shoe" },
];

export default function Example() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageViewer variant="mosaic" images={images} />
      </div>
    </div>
  );
}
```

## Zoom viewer

An inline stage you can zoom and pan without leaving the page, over a filmstrip.

- Use `variant="viewer"` for detail inspection: drag to pan, double-click or use the toolbar to zoom, Ctrl+wheel to zoom without hijacking page scroll.

```tsx
import { ImageViewer } from "@/components/custom/blocks/ImageViewerBlock";

const images = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg", alt: "Crimson red running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg", alt: "Vibrant purple running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg", alt: "Cobalt blue running shoe" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg", alt: "Baby pink running shoe" },
];

export default function Example() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageViewer variant="viewer" images={images} defaultImage={2} />
      </div>
    </div>
  );
}
```

## Features

Gallery, magnifying lens, carousel, mosaic and an inline zoom viewer, all opening the same full-screen viewer with zoom, pan and a filmstrip.

Hover zoom with a mouse, pinch and double-tap on touch, wheel and keyboard (+, -, 0) in the lightbox.

The carousel uses native scroll-snap, and the lightbox swipes between photos on touch.

Focus moves into the lightbox and back, Escape closes it, and every control has a label and a visible focus ring.

## About Shadcn Image Viewer

**What it is.** A photo viewer for React with five layouts of one component: a hover-zoom gallery with a thumbnail rail, a magnifying lens, a swipe carousel, a mosaic and an inline zoom-and-pan stage. Pass `images` and a `variant`, and every layout opens the same full-screen lightbox.

**How it is built.** It needs no animation library: motion is CSS transitions plus the shared `blurIn` helper, the carousel uses native scroll-snap, and the arrows and controls come from the `ui-animated-icons` item. It imports nothing from `next/*`, renders plain `<img>` tags, and reads your shadcn theme tokens. Transitions are skipped when `prefers-reduced-motion` is on.

**When to use it.** Reach for it on product pages and galleries where shoppers need to inspect detail. Use `gallery` or `lens` for desktop-first pages, `carousel` where most visitors are on phones, `mosaic` for a dense photo grid and `viewer` when zoom and pan should be on the page itself.

## For AI agents

**When to use**

- Product pages and galleries where visitors need to inspect photo detail
- Hover zoom, a magnifying lens, a swipe carousel, a mosaic or an inline zoom-and-pan stage, chosen with `variant`
- A full-screen lightbox with wheel, pinch and double-click zoom, drag to pan and keyboard navigation

**When not to use**

- A decorative showcase of many images rather than one item's photos: use [Gallery](https://avaraui.com/docs/reactjs/gallery)
- Slides that carry captions or calls to action, not only photos: use [Carousel](https://avaraui.com/docs/reactjs/carousel)

**Agent notes**

- Import named exports `{ ImageViewer, type ImageViewerImage }` from `@/components/custom/blocks/ImageViewerBlock`.
- `images` takes URLs or `{ src, alt }` objects; give each photo an `alt`.
- All five looks are one `image-viewer` item: install it once and set `variant`. Ask the user which look they want before choosing.
- `zoomLevel` (1.5 to 6) and `lensShape` apply to `variant="lens"` only. Serve photos large enough to stay sharp at that level.
- No GSAP or Motion dependency is needed; animation is CSS plus the shared `blurIn` helper.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/image-viewer

**When to use it.** A photo viewer for product and gallery pages in five layouts: a hover-zoom gallery with thumbnails, a magnifying lens, a swipe carousel, a mosaic, and an inline zoom-and-pan viewer. All open a full-screen lightbox.

**When to use something else:**

- [Gallery](https://avaraui.com/docs/reactjs/gallery): for a decorative showcase of many images rather than one product's photos.

**Gotchas:**

- All four are looks of the one `image-viewer` item: install it once and set `variant` from the index.

### The 5 variants

1. **Gallery with thumbnails** (`gallery`): A main photo that zooms under the cursor, with arrows, a counter and a sliding thumbnail rail.
   - Live: https://avaraui.com/view/image-viewer/gallery
   - Best for: a product page with several photos on desktop
   - Avoid if: most visitors are on phones, where hover zoom does not apply
   - Traits: hover zoom, thumbnail rail, lightbox
   - Install: `npx shadcn@latest add @avara-ui/image-viewer`
   - Set these props: `{"variant":"gallery"}`
   - Docs: https://avaraui.com/docs/nextjs/image-viewer#gallery
2. **Magnifying lens** (`lens`): A circle or square magnifier follows the cursor and shows the area under it at 2.5x; a tap opens the lightbox on touch.
   - Live: https://avaraui.com/view/image-viewer/lens
   - Best for: a product page where shoppers inspect texture and detail with the mouse
   - Avoid if: most visitors are on touch screens, where hover does not apply
   - Traits: in-place magnifier, circle or square, `zoomLevel` option
   - Install: `npx shadcn@latest add @avara-ui/image-viewer`
   - Set these props: `{"variant":"lens"}`
   - Docs: https://avaraui.com/docs/nextjs/image-viewer#lens-zoom
3. **Swipe carousel** (`carousel`): Native scroll-snap slides with dots and a counter, and arrows on hover.
   - Live: https://avaraui.com/view/image-viewer/carousel
   - Best for: a mobile-first product page where swiping is the main way to browse
   - Avoid if: you want every photo visible at once
   - Traits: scroll-snap swipe, dots, lightbox
   - Install: `npx shadcn@latest add @avara-ui/image-viewer`
   - Set these props: `{"variant":"carousel"}`
   - Docs: https://avaraui.com/docs/nextjs/image-viewer#carousel
4. **Mosaic** (`mosaic`): One large photo and up to four small ones, with a Show all photos button that opens the lightbox.
   - Live: https://avaraui.com/view/image-viewer/mosaic
   - Best for: a listing, venue or portfolio page that sells with several photos at a glance
   - Avoid if: you have a single photo
   - Traits: 1 + 4 grid, show all, lightbox
   - Install: `npx shadcn@latest add @avara-ui/image-viewer`
   - Set these props: `{"variant":"mosaic"}`
   - Docs: https://avaraui.com/docs/nextjs/image-viewer#mosaic
5. **Zoom viewer** (`viewer`): An inline stage you can zoom and pan with drag, double-click, Ctrl+wheel or the toolbar, over a filmstrip.
   - Live: https://avaraui.com/view/image-viewer/viewer
   - Best for: products or documents where detail matters, such as fabric, jewellery or plans
   - Avoid if: the page should keep scrolling freely over the photo
   - Traits: zoom and pan, toolbar, filmstrip
   - Install: `npx shadcn@latest add @avara-ui/image-viewer`
   - Set these props: `{"variant":"viewer"}`
   - Docs: https://avaraui.com/docs/nextjs/image-viewer#zoom-viewer

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"gallery" \| "lens" \| "carousel" \| "mosaic" \| "viewer"` | `"gallery"` | Layout of the viewer. |
| `images` | `(string \| {"{ src: string; alt?: string }"})[]` | four sample photos | The photos to show. Pass objects to give each an `alt`. |
| `defaultImage` | `number` | `0` | Index of the photo shown first. |
| `enableLightbox` | `boolean` | `true` | Whether a photo opens the full-screen lightbox. |
| `zoomLevel` | `number` | `2.5` | Magnification of the `lens` variant's glass, from 1.5 to 6. Serve photos large enough to stay sharp at it. |
| `lensShape` | `"circle" \| "square"` | `"circle"` | Shape of the `lens` variant's magnifying glass. |
| `onImageChange` | `(index: number) => void` | `undefined` | Called whenever the shown photo changes. |
| `className` | `string` | `undefined` | Classes for the root element, which is `max-w-2xl` and centred by default. |

## Works with other components

- Use [Product Details](https://avaraui.com/docs/reactjs/product-details) when the photos belong on a full product page with price, options and a buy button.
- Use [Gallery](https://avaraui.com/docs/reactjs/gallery) for a decorative showcase of many images instead of one item's photos.
- Use [Carousel](https://avaraui.com/docs/reactjs/carousel) when slides carry more than a photo, such as captions or calls to action.

## How do I turn off the full-screen lightbox?

Pass `enableLightbox={false}`. Photos stay on the page and no longer open the zoom viewer on click or tap.

## How do I change the lens magnification?

Set `zoomLevel` between `1.5` and `6` (default `2.5`) and `lensShape` to `"circle"` or `"square"`. Both apply to the `lens` variant only, and the photo must be large enough to stay sharp at the level you choose.

## How do I know which photo is showing?

`onImageChange` is called with the new index whenever the shown photo changes, and `defaultImage` sets the index shown first (0-indexed). Photos can be plain URLs or `{ src, alt }` objects; give each an `alt` so screen readers can describe it.

## How does zoom work on touch and keyboard?

In the lightbox, the wheel, pinch and double-click zoom, drag pans and the arrow keys move between photos. The zoom buttons and the `+`, `-` and `0` keys also work, so no gesture is required.

## Is the image viewer accessible?

Yes. The lightbox is a modal dialog that traps `Tab`, closes on `Escape` and returns focus to the photo that opened it. Every control has an `aria-label`, the active photo is marked with `aria-current`, and the transitions are disabled under `prefers-reduced-motion`.

## Can I use it without Next.js?

Yes. `ImageViewer` imports nothing from `next/*` and uses plain `<img>` elements, so it works in Vite and any other React setup. The lightbox mounts in a portal on `document.body`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/image-viewer
