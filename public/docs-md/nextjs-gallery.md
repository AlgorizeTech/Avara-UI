---
title: "Shadcn Gallery"
description: "Shadcn Gallery. Six interactive gallery layouts: a 3D photo orbit ring, a 3D video sphere, a self-rearranging bento grid, a reel dial."
url: https://avaraui.com/docs/nextjs/gallery
---

# Shadcn Gallery

A media gallery with five interactive layouts, from 3D orbit rings and video spheres to a circular reel dial.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/video-sphere-gallery.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/video-sphere-gallery
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/video-sphere-gallery-motion.json
```

## Video Sphere Gallery

Videos and images drift along a rotating sphere with drag navigation, depth-based blur and a popup preview.

- `items` are the items, as `{ id, type, src, poster, title, description, link }`, where `type` is `"image"` or `"video"`.
- `enablePopup=true` opens a video modal when a card is clicked.

```tsx
"use client";

import { VideoSphereSection, type VideoSphereItem } from "@/components/custom/blocks/VideoSphereGalleryBlock";

const SPHERE_ITEMS: VideoSphereItem[] = [
  {
    id: "sphere-1",
    type: "image", // Supports "image" or "video"
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
    title: "Alpine Horizons",
    description: "Granite monoliths rising above early morning valley fog",
  },
  {
    id: "sphere-2",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
    title: "Emerald Canopy",
    description: "Sunlit trails winding through ancient coastal redwood forests",
  },
  {
    id: "sphere-3",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    title: "Whispering Peaks",
    description: "Layers of mountain silhouettes veiled in twilight atmospheric mist",
  },
  {
    id: "sphere-4",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    title: "Sunbeam Sanctuary",
    description: "Golden rays breaking through tall evergreens after summer rain",
  },
  {
    id: "sphere-5",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg",
    title: "Verdant Valleys",
    description: "Rolling emerald highlands sweeping toward dramatic skies",
  },
  {
    id: "sphere-6",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
    title: "Glacial Reflections",
    description: "Mirror-still alpine lake echoing snow-dusted jagged ridge lines",
  },
  {
    id: "sphere-7",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
    title: "Untamed Wilds",
    description: "Untouched wilderness under vibrant open skies",
  },
  {
    id: "sphere-8",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
    title: "Golden Hour Ridge",
    description: "Sun setting behind sharp mountain contours",
  },
  {
    id: "sphere-9",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg",
    title: "Autumn Stream",
    description: "Gentle brook weaving through vibrant autumn woods",
  },
  {
    id: "sphere-10",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
    title: "Tropical Coast",
    description: "Crystal waters washing onto warm golden sands",
  },
  {
    id: "sphere-11",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158813/photo-1433086966358-54859d0ed716-1790158812209.jpg",
    title: "Cascading Falls",
    description: "Hidden waterfall plunging into clear mountain pools",
  },
  {
    id: "sphere-12",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    title: "Alpine Mist",
    description: "Snow-covered peaks shrouded in high-altitude clouds",
  },
  {
    id: "sphere-13",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145142/photo-1500530855697-b586d89ba3ee-1790145143493.jpg",
    title: "Golden Waters",
    description: "Sunset glow reflecting over tranquil lake waters",
  },
  {
    id: "sphere-14",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1473448912268-2022ce9509d8-1790148865110.jpg",
    title: "Pine Forest",
    description: "Lush green pine trees greeting early morning light",
  },
  {
    id: "sphere-15",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158814/photo-1518495973542-4542c06a5843-1790158812213.jpg",
    title: "Sunlit Trees",
    description: "Dappled sunlight filtering through summer leaves",
  },
];

export default function VideoSphereGalleryExample() {
  return (
    <div className="w-full -my-2 overflow-hidden rounded-2xl">
      <VideoSphereSection
        items={SPHERE_ITEMS}
        radius={280}
        itemCount={35}
        autoRotateSpeed={0.0015}
        itemWidth={110}
        itemHeight={150}
        blurStrength={12}
        className="w-full"
      />
    </div>
  );
}
```

## About Shadcn Gallery

**What it is.** Five media galleries, each its own item: `OrbitGallery` (a 3D photo ring), `CircularReelSection` (a scroll-driven dial), `PillCarouselSection` (layered 3D pills), `ArcCarouselSection` (a curved arc) and `VideoSphereSection` (a drifting video sphere). Each takes its own typed `items`. The old `Gallery` with a `variant` prop still works and installs all five.

**How it is built.** Each gallery renders from its own item shape, with drag momentum, hover pause, optional `link` navigation on pill and arc cards, and a video popup modal on the sphere. The default build uses GSAP; every item has a Motion twin with the same API.

**When to use it.** Use it for creative agency portfolios, product lookbooks, interactive media walls, and editorial visual storytelling.

## For AI agents

**When to use**

- Creative agency portfolios, product lookbooks
- Interactive media walls, editorial visual storytelling

**When not to use**

- Only a curved 3D arc deck: use [Curved Carousel](https://avaraui.com/docs/nextjs/carousel)
- A continuously cascading image stream: use [Flow Gallery](https://avaraui.com/docs/nextjs/flow-gallery)

**Agent notes**

- Ask which gallery the user wants, then install only that item: `orbit-gallery` (`OrbitGallery`), `circular-reel` (`CircularReelSection`), `pill-carousel` (`PillCarouselSection`), `arc-carousel` (`ArcCarouselSection`) or `video-sphere-gallery` (`VideoSphereSection`).
- Each takes its own `items` (`images` for the orbit): the reel `{ id, name, category, description, image }`, the pill `{ id, image, tooltipText, link }`, the arc `{ id, image, title, subtitle, link }` and the sphere `{ id, type, src, poster, title, description, link }`.
- There is no `linkComponent` prop. Pill and arc items open their `link` string with `window.open` or `window.location`, so a router `Link` is not used.
- Install the GSAP item or its `-motion` twin (`orbit-gallery-motion`, and so on), not both.
- `gallery` is the deprecated all-in-one wrapper (`variant`, `reelItems`, `pillItems`, `arcItems`, `sphereItems`); do not use it in new code.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/gallery

**When to use it.** A visual showcase in five interactive layouts: a 3D photo orbit, a circular reel dial, a layered pill carousel, a curved arc carousel and a 3D video sphere.

**When to use something else:**

- [Image Viewer](https://avaraui.com/docs/nextjs/image-viewer): for one image at a time with zoom, a slider or a thumbnail strip rather than a showcase.

**Gotchas:**

- Each look is its own item: install only the one the user picks. The old `gallery` item with a `variant` prop still works but installs all five.
- Each look takes its own item shape: the reel `{ id, name, category, description, image }`, the pill carousel `{ id, image, tooltipText, link }`, the arc carousel `{ id, image, title, subtitle, link }` and the sphere `{ id, type, src, poster, title, description, link }`.

### The 5 variants

1. **Orbit gallery** (`orbit-gallery`): Photo cards revolve on a 3D circular ring; one full revolution takes `duration` seconds.
   - Live: https://avaraui.com/view/gallery/orbit-gallery
   - Best for: a travel, nature or portfolio photo showcase with a hero moment
   - Avoid if: you have only a few photos, since the ring spaces the cards evenly around
   - Traits: 3D ring, any number of cards, accent colour or theme, default look
   - Install: `npx shadcn@latest add @avara-ui/orbit-gallery`
   - Docs: https://avaraui.com/docs/nextjs/gallery#orbit-gallery
2. **Circular reel** (`circular-reel`): A scroll-driven circular dial of segmented items that idles in rotation and spins with the wheel or touch.
   - Live: https://avaraui.com/view/gallery/circular-reel
   - Best for: a set of named items with a category and description, such as projects or services
   - Avoid if: you want visitors to browse by clicking through rather than spinning
   - Traits: circular dial, wheel and touch scroll, idle rotation, name, category and description per item
   - Install: `npx shadcn@latest add @avara-ui/circular-reel`
   - Docs: https://avaraui.com/docs/nextjs/gallery#circular-reel
3. **Video sphere** (`video-sphere`): Cards of images or video spread over a drifting 3D sphere; far cards blur, and a click can open a video modal.
   - Live: https://avaraui.com/view/gallery/video-sphere
   - Best for: a showcase that mixes images and video clips
   - Avoid if: you have few items, since a sphere needs many cards to look full
   - Traits: 3D sphere, images or videos, depth blur, optional video modal
   - Install: `npx shadcn@latest add @avara-ui/video-sphere-gallery`
   - Docs: https://avaraui.com/docs/nextjs/gallery#video-sphere-gallery
4. **3D pill carousel** (`pill-carousel`): Layered pill-shaped cards in 3D; they slide automatically and a click focuses one, ringed in your accent colour.
   - Live: https://avaraui.com/view/gallery/pill-carousel
   - Best for: a compact image carousel with a tooltip and link per card
   - Avoid if: you need captions beyond a short tooltip
   - Traits: layered 3D pills, auto slide or click-to-focus, tooltip and link per card
   - Install: `npx shadcn@latest add @avara-ui/pill-carousel`
   - Docs: https://avaraui.com/docs/nextjs/gallery#3d-pill-carousel
5. **Arc carousel** (`arc-carousel`): Cards on a 3D curved arc that drifts on its own and can be dragged and spun with momentum.
   - Live: https://avaraui.com/view/gallery/arc-carousel
   - Best for: a product, collection or project row with a title and subtitle per card
   - Avoid if: it must stay still, or you want a plain grid
   - Traits: curved arc from concave to convex, drag with momentum, auto-drift (can be turned off), title, subtitle and link per card
   - Install: `npx shadcn@latest add @avara-ui/arc-carousel`
   - Docs: https://avaraui.com/docs/nextjs/gallery#arc-carousel-gallery

## Props Reference

Every gallery also takes the usual `<section>` attributes (`className`, `style`, event handlers). The deprecated `Gallery` takes all of these with a `variant` prop and the item lists under their old names (`reelItems`, `pillItems`, `arcItems`, `sphereItems`).

### OrbitGallery

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `string[]` | 15 landscapes | The cards on the ring. |
| `duration` | `number` | `36` | Seconds per revolution on the orbit ring. |
| `color` | `string` | theme primary | Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. |

### CircularReelSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `CircularReelItem[]` | 10 landscapes | The items positioned along the ring. |
| `idleRotationSpeed` | `number` | `5` | Degrees per second of passive idle rotation. |
| `scrollSensitivity` | `number` | `0.06` | Scroll and wheel sensitivity factor. |
| `ringThickness` | `number` | `37` | Percentage thickness of the circular reel segmented donut ring (10 to 60). |
| `grayscale` | `boolean` | `false` | Applies a grayscale filter to the reel images. |
| `autoPlay` | `boolean` | `true` | Controls the automatic preview swaps and idle rotation. |
| `color` | `string` | theme primary | Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. |

### PillCarouselSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `PillCarouselItem[]` | 5 landscapes | The items ({ id, image, tooltipText, link }). |
| `autoSlide` | `boolean` | `true` | Controls automatic sliding. When `true`, cards slide automatically and can also be clicked; set to `false` to disable auto-sliding and navigate by clicking only. |
| `cardBorderRadius` | `number` | `200` | Border radius in pixels for the pill-shaped cards. |
| `activeBorderWidth` | `number` | `6` | Border width in pixels around the active center pill card (uses theme/accent colour by default). |
| `autoPlayInterval` | `number` | `3000` | Milliseconds between automatic transitions when `autoSlide` is `true`. |
| `autoPlay` | `boolean` | `true` | Controls automatic card swaps. |
| `color` | `string` | theme primary | Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. |

### ArcCarouselSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ArcCarouselItem[]` | 10 scenes | The items ({ id, image, title, subtitle, link }). |
| `autoSlide` | `boolean` | `true` | Whether the arc drifts on its own. |
| `gap` | `number` | `12` | Gap in pixels between cards. |
| `curve` | `number` | `-200` | Curvature value from `-300` to `300`: negative for concave cylinder arc, `0` for flat row, and positive for convex barrel arc. |
| `cardSize` | `number` | `220` | Width in pixels of each card. |
| `cardHeight` | `number` | `cardSize * 1.32` | Height in pixels of each card. |
| `perspective` | `number` | `1200` | 3D CSS perspective depth in pixels for the cylindrical arc. |
| `autoScrollSpeed` | `number` | `0.22` | Continuous auto-drift velocity in cards per second. |
| `dragSpeed` | `number` | `1.2` | Pointer drag multiplier when grabbing and spinning the carousel. |
| `inertia` | `number` | `0.75` | Friction momentum coefficient (`0` to `1`) for smooth coasting after pointer release. |
| `color` | `string` | theme primary | Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. |

### VideoSphereSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `VideoSphereItem[]` | 15 default cards | The items ({ id, src, poster, title, description, link }). |
| `autoRotate` | `boolean` | `true` | Whether the sphere drifts on its own. |
| `radius` | `number` | `280` | Radius in pixels of the 3D sphere. |
| `itemCount` | `number` | `35` | Total count of cards distributed along the Fibonacci sphere surface. |
| `itemWidth` | `number` | `110` | Width in pixels of each video card. |
| `itemHeight` | `number` | `150` | Height in pixels of each video card. |
| `blurStrength` | `number` | `12` | Max blur in pixels applied to cards on the far side of the sphere. |
| `enablePopup` | `boolean` | `true` | Whether clicking a video card opens an animated lightbox preview modal. |
| `unmuteOnHover` | `boolean` | `false` | Whether to unmute audio while hovering over an individual video card. |
| `maxConcurrentVideos` | `number` | `12` | Max number of front-facing videos actively playing at once for performance optimization. |
| `onCardClick` | `(item: any, index: number) => void` | `undefined` | Called when a card is clicked. |
| `color` | `string` | theme primary | Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. |

## Works with other components

- [Curved Carousel](https://avaraui.com/docs/nextjs/carousel) is the standalone 3D arc deck when you only need that one layout.
- [Flow Gallery](https://avaraui.com/docs/nextjs/flow-gallery) streams images diagonally instead of orbiting them.
- [Carousel](https://avaraui.com/docs/nextjs/carousel) covers standard hero and thumbnail sliders.
- [Image Viewer](https://avaraui.com/docs/nextjs/image-viewer) is for product photos with hover zoom, thumbnails, a carousel and a zoom lightbox.

## Which Gallery should I use for my content?

Use `OrbitGallery` for a ring of photos, `CircularReelSection` for a scroll dial, `PillCarouselSection`, `ArcCarouselSection` or `VideoSphereSection`. Each reads its own `items` (`images` for the orbit).

## Can the Gallery video sphere mix images and videos?

Yes. Each `items` entry of `VideoSphereSection` has a `src` and an optional `type` of `"image"` or `"video"`. When `type` is omitted, anything without an image file extension is treated as video. Clicking a card opens a preview modal while `enablePopup` is true, and Escape closes it.

## How do I make a Gallery card open a link?

Add a `link` string to a `PillCarouselSection` or `ArcCarouselSection` item. Clicking the card opens it in a new tab with `window.open`. There is no `linkComponent` prop, so client-side routing is not available. For custom behaviour in the video sphere, use `onCardClick` instead.

## How do I stop the Gallery from moving on its own?

Set `autoPlay={false}` on the reel, pill or arc, or `autoRotate={false}` on the sphere. The pill carousel and arc also have `autoSlide`, and the pill carousel `autoPlayInterval`. The orbit ring is a CSS animation timed by `duration`, so it keeps turning, and it pauses on hover and under `prefers-reduced-motion`.

## Can I use the keyboard with Gallery, and does it need Next.js?

The pill carousel listens for the arrow keys on the window, and Escape closes the sphere's video preview; the other galleries are pointer-driven. None imports `next/*`, so they run in Vite. Install the GSAP item or its `-motion` twin, each with `lucide-react`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/gallery
