---
title: "Shadcn Top Destinations"
description: "Shadcn Top Destinations. A travel destination showcase whose two rows of cards move in opposite directions as you scroll."
url: https://avaraui.com/docs/nextjs/top-destinations
---

# Shadcn Top Destinations

A dual-row scroll-driven destination showcase. As the user scrolls down the page, two parallel rows of destination cards travel in opposite directions in a scroll-scrubbed animation, built with GSAP ScrollTrigger or Motion.

Each card features full-bleed photography, subtle vertical typography by default, smooth hover scaling, and an interactive bordered overlay revealing place counts, tags, and an "Explore" action.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/top-destinations.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/top-destinations
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/top-destinations-motion.json
```

## Dual-row parallax travel

Scroll down to watch top and bottom rows travel in opposite directions across the screen.

- `scrollOffset=450` controls the horizontal travel distance in pixels scrubbed by the scrollbar.
- `items` accepts an array of destination objects with title, country, image, placesCount, and tag.
- `onExplore` callback fired when a card's Explore action button is activated.

```tsx
"use client";

import {
  TopDestinations,
  type DestinationItem,
} from "@/components/custom/blocks/TopDestinationsBlock";
import { useEffect, useRef, useState } from "react";

const customDestinations: DestinationItem[] = [
  {
    id: "bali",
    title: "Bali",
    country: "Indonesia",
    placesCount: 38,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158812/photo-1721335916916-37c319adce3a-1790158812206.jpg",
    tag: "Tropical",
  },
  {
    id: "kyoto",
    title: "Kyoto",
    country: "Japan",
    placesCount: 42,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    tag: "Historic",
  },
  {
    id: "santorini",
    title: "Santorini",
    country: "Greece",
    placesCount: 26,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790166049/photo-1527004013197-933c4bb611b3-1790166052225.jpg",
    tag: "Islands",
  },
  {
    id: "amalfi",
    title: "Amalfi Coast",
    country: "Italy",
    placesCount: 31,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158811/photo-1663428520845-056989f8a664-1790158812204.jpg",
    tag: "Coastal",
  },
  {
    id: "paris",
    title: "Paris",
    country: "France",
    placesCount: 54,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
    tag: "Romantic",
  },
  {
    id: "new-york",
    title: "New York",
    country: "USA",
    placesCount: 68,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145142/photo-1500530855697-b586d89ba3ee-1790145143493.jpg",
    tag: "Metropolis",
  },
  {
    id: "cape-town",
    title: "Cape Town",
    country: "South Africa",
    placesCount: 29,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158812/photo-1695496896465-9e59091a8ed1-1790158812205.jpg",
    tag: "Adventure",
  },
  {
    id: "maui",
    title: "Maui",
    country: "Hawaii, USA",
    placesCount: 22,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
    tag: "Nature",
  },
  {
    id: "swiss-alps",
    title: "Swiss Alps",
    country: "Switzerland",
    placesCount: 35,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
    tag: "Alpine",
  },
  {
    id: "dubai",
    title: "Dubai",
    country: "UAE",
    placesCount: 47,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1519681393784-d120267933ba-1790146212210.jpg",
    tag: "Luxury",
  },
  {
    id: "banff",
    title: "Banff",
    country: "Canada",
    placesCount: 28,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
    tag: "Wilderness",
  },
  {
    id: "reykjavik",
    title: "Reykjavik",
    country: "Iceland",
    placesCount: 25,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158815/photo-1593378026483-2a1fd46a35bd-1790158812215.jpg",
    tag: "Aurora",
  },
  {
    id: "barcelona",
    title: "Barcelona",
    country: "Spain",
    placesCount: 44,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158812/photo-1710762634126-4c0e8fba44d8-1790158812206.jpg",
    tag: "Culture",
  },
  {
    id: "tokyo",
    title: "Tokyo",
    country: "Japan",
    placesCount: 72,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    tag: "Futuristic",
  },
  {
    id: "sydney",
    title: "Sydney",
    country: "Australia",
    placesCount: 39,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158811/photo-1682952986992-de7082fb213d-1790158812205.jpg",
    tag: "Harbour",
  },
  {
    id: "cairo",
    title: "Cairo",
    country: "Egypt",
    placesCount: 33,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158809/photo-1628344253777-f73a64d8f983-1790158812202.jpg",
    tag: "Ancient",
  },
];

export default function DestinationsShowcase() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-full pl-[15px] pt-[15px] pb-[15px] pr-0">
      <div className="w-full rounded-l-2xl border-y border-l border-border bg-background/80 relative overflow-hidden shadow-sm">
        {/* Internal scroll viewport */}
        <div
          ref={viewportRef}
          className="w-full h-[560px] sm:h-[750px] overflow-y-auto overflow-x-hidden custom-scrollbar relative"
        >
          <TopDestinations
            title="Top Destinations"
            subtitle="Experience our Instagram moments, where we share team activities, product stories, and memorable events that showcase our brand's journey and community connections."
            items={customDestinations}
            scrollOffset={450}
            scrollerRef={mounted ? viewportRef : undefined}
            onExplore={(item) => console.log("Exploring:", item.title)}
          />
        </div>
      </div>
    </div>
  );
}
```

## Features

Row 1 and Row 2 glide in opposite directions as the viewport scrolls, creating an immersive cinematic depth effect.

Hovering over any card dims the background, smoothly frames the destination with a frosted border, and displays place count and explore CTA.

Pass a single unified `items` array to automatically split across rows, or supply `row1Items` and `row2Items` explicitly.

Automatically respects user motion preferences, gracefully falling back to a clean horizontal carousel without jarring animations.

## Props Reference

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

---

Live previews and every example: https://avaraui.com/docs/nextjs/top-destinations
