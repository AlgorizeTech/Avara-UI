---
title: "Portfolio Showcase"
description: "An endless, draggable masonry canvas for portfolios, with a project modal. Free shadcn/ui Portfolio Showcase block for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/portfolio-showcase
---

# Portfolio Showcase

An endless, draggable masonry canvas for portfolios, with a project modal.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/portfolio-showcase.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/portfolio-showcase
```

## Masonry Portfolio — variant="masonry-portfolio"

Drag in any direction with momentum, or let the camera glide from card to card. Click a card to open its project details.

- `order="shuffle"` sends the camera along varied paths instead of one fixed axis.
- `itemModal=true` opens a project modal with media, client details, deliverables and links when a card is clicked.

```tsx
"use client";

import { PortfolioShowcase, type PortfolioItem } from "@/components/custom/blocks/PortfolioShowcaseBlock";

const PROJECTS: PortfolioItem[] = [
  {
    slug: "fintech-aura",
    title: "Aura Fintech Banking",
    category: "Mobile App & Design System",
    client: "Aura Global Financial",
    year: "2026",
    description: "An ultra-modern mobile banking experience and comprehensive design system with real-time liquidity visualization, biometric security flows, and seamless multi-currency settlements.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516057/bento-showcase-1790516064489.jpg",
    tags: ["Mobile", "Fintech", "Design System"],
  },
  {
    slug: "minimal-studio",
    title: "Studio Arch Minimal",
    category: "Architecture & Editorial",
    client: "Atelier Architekten",
    year: "2026",
    description: "Monolithic editorial portfolio website for an international architectural studio, combining high-resolution spatial photography with smooth inertial gallery physics.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516057/collage-hero-1790516064493.jpg",
    tags: ["Architecture", "Editorial", "Web Design"],
  },
  {
    slug: "lumina-health",
    title: "Lumina Telehealth AI",
    category: "Healthcare & AI Assistant",
    client: "Lumina Care Systems",
    year: "2025",
    description: "Intelligent diagnostic consultation and care booking workflow connecting patients to certified specialists with encrypted medical records and interactive appointment timeline.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516057/book-appointment-1790516064490.jpg",
    tags: ["AI", "Healthcare", "Web App"],
  },
  {
    slug: "atelier-fashion",
    title: "Maison Haute Couture",
    category: "Luxury Fashion & Ecommerce",
    client: "Maison Parisienne",
    year: "2026",
    description: "Sensory runway collection showcase and high-converting ecommerce storefront with fluid magnetic carousels, lookbook moodboards, and bespoke checkout ergonomics.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516058/fashion-hero-1790516064495.jpg",
    tags: ["Fashion", "Ecommerce", "Creative"],
  },
  {
    slug: "cloud-metrics",
    title: "Pulse Cloud Observability",
    category: "Developer Tools & SaaS",
    client: "Pulse Metrics Inc",
    year: "2025",
    description: "Zero-latency Kubernetes cluster monitoring dashboard with live metrics telemetry, interactive topological dependency graphs, and predictive incident management.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516056/data-flow-1790516064493.jpg",
    tags: ["SaaS", "Dashboard", "DevTools"],
  },
  {
    slug: "sound-craft",
    title: "Sonic Spatial Experience",
    category: "Interactive Audio & WebGL",
    client: "Sonic Labs Zurich",
    year: "2026",
    description: "Immersive three-dimensional audio-reactive web landscape transforming organic sound frequencies into dynamic procedural light wave sculptures in real-time.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516057/hero-1790516064495.jpg",
    tags: ["WebGL", "Audio", "Interactive"],
  },
  {
    slug: "strata-billing",
    title: "Strata Revenue Infrastructure",
    category: "Fintech & Invoicing",
    client: "Strata Global Pay",
    year: "2026",
    description: "Enterprise billing automation engine featuring dynamic pricing matrices, localized VAT compliance, automated reconciliation, and beautiful customer invoices.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516058/pricing-1790516064500.jpg",
    tags: ["Enterprise", "Billing", "Product"],
  },
  {
    slug: "honeycomb-grid",
    title: "Hive Neural Collaboration",
    category: "Productivity & Workspace",
    client: "Hive Technologies",
    year: "2025",
    description: "Hexagonal interconnected canvas for modern product teams, mapping user research insights, interface wireframes, and design components onto a shared spatial board.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516059/honeycomb-hero-1790516064497.jpg",
    tags: ["Collaboration", "Workspace", "Canvas"],
  },
  {
    slug: "chrono-schedule",
    title: "Chrono Calendar Intelligence",
    category: "Time Management & UI",
    client: "Chrono Labs",
    year: "2026",
    description: "Time-zone agnostic smart scheduling assistant with fluid calendar heatmaps, recurring event sync, and focus-time protection algorithms.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516057/calendar-1790516064491.jpg",
    tags: ["Productivity", "Calendar", "UI Design"],
  },
  {
    slug: "orbit-gallery",
    title: "Orbital Digital Museum",
    category: "Cultural Arts & Exhibition",
    client: "Modern Art Foundation",
    year: "2026",
    description: "Circular spatial gallery presenting curated contemporary digital artwork, sculpture archives, and generative generative art with gyroscopic navigation.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516058/orbit-gallery-1790516064499.jpg",
    tags: ["Museum", "Arts", "3D Gallery"],
  },
  {
    slug: "verve-commerce",
    title: "Verve Artisan Goods",
    category: "Brand & Direct-to-Consumer",
    client: "Verve Roasters",
    year: "2025",
    description: "Direct-to-consumer artisanal coffee subscription portal with roast date tracking, origin stories, and interactive tasting notes flavor profile matching.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516058/product-details-1790516064500.jpg",
    tags: ["Ecommerce", "Branding", "D2C"],
  },
  {
    slug: "nexus-analytics",
    title: "Nexus Global Ledger",
    category: "Big Data & Visualization",
    client: "Nexus Capital",
    year: "2026",
    description: "High-density data grid platform capable of streaming hundreds of thousands of ledger records per second with GPU-accelerated filtering and pivot charting.",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790516056/data-grid-1790516064494.jpg",
    tags: ["Big Data", "Fintech", "Analytics"],
  },
];

export default function PortfolioShowcaseExample() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border">
      <PortfolioShowcase
        variant="masonry-portfolio"
        items={PROJECTS}
        interval={true}
        intervalTime={5500}
        order="shuffle"
        zoom={0.55}
        mobileZoom={0.42}
        gap={16}
        stagger={72}
        draggable={true}
        cardDim={1}
        highlightFocus={false}
        cardShadow={true}
        itemModal={true}
      />
    </div>
  );
}
```

## About Shadcn Portfolio Showcase

**What it is.** An infinite masonry canvas for design studios, agencies and freelancers. Cards wrap around in every direction, it drifts on its own as a camera glides from card to card, and clicking a card opens a project modal with client, year, tags and specs. `variant` chooses `masonry-portfolio` or `fullscreen`.

**How it is built.** Plain React and CSS with theme tokens, built with the library's Button and Modal, and no animation library. Dragging has momentum, so mouse flings and touch swipes decelerate like a physical surface. Self-driven drift is skipped under `prefers-reduced-motion`.

**When to use it.** Use it as the work section of a portfolio, where browsing should feel like exploring a wall. Pass `items` as `PortfolioItem[]` and tune `columns`, `gap` and `zoom`.

## For AI agents

**When to use**

- A creative portfolio or agency work section with many projects
- A browsable image canvas that opens a detail dialog per project

**When not to use**

- A simple image grid: use [Masonry Grid](https://avaraui.com/docs/nextjs/masonry-grid)
- A single gallery lightbox: use [Image Viewer](https://avaraui.com/docs/nextjs/image-viewer)

**Agent notes**

- Import `{ PortfolioShowcase }` from `@/components/custom/blocks/PortfolioShowcaseBlock`. It is one registry item; pick the look with `variant`.
- `items` takes `PortfolioItem[]` (`title` and `image` required). Without it the block uses `DEFAULT_PORTFOLIO_ITEMS`, so replace them.
- `drift` and `draggable` turn the camera and dragging on or off; `order` is `"serial"` or `"shuffle"`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"masonry-portfolio" \| "fullscreen"` | `"masonry-portfolio"` | Reserved. Currently has no effect. |
| `items` | `PortfolioItem[]` | `DEFAULT_PORTFOLIO_ITEMS` | Array of project objects containing `title`, `image`, `category`, `client`, `year`, and `description`. |
| `draggable` | `boolean` | `true` | Enables 4-way mouse, trackpad, and touch panning across the entire canvas with kinetic inertia. |
| `interval` | `boolean \| number` | `true` | Controls automatic canvas animation. When true (or duration in ms), triggers smooth continuous auto-scrolling glide across the infinite 2D canvas. Set to `false` to keep the canvas stationary. |
| `drift` | `boolean \| &#123; x?: number; y?: number &#125;` | `&#123; x: -0.35, y: -0.18 &#125;` | Custom continuous ambient auto-scroll velocity vector. Defaults to `&#123; x: -0.35, y: -0.18 &#125;` when `interval=true`. Pass `false` to disable auto-drift or specify custom velocity. |
| `intervalTime` | `number` | `5500` | Reserved. Currently has no effect; use `interval` and `drift`. |
| `order` | `"serial" \| "shuffle"` | `"shuffle"` | Reserved. Currently has no effect. |
| `stagger` | `number` | `72` | Vertical masonry displacement in pixels between alternating column tracks. |
| `gap` | `number` | `16` | Spacing in pixels between adjacent cards horizontally and vertically. |
| `zoom` | `number` | `0.55` | Scale multiplier for resting cards on desktop viewports (compact & refined view). |
| `mobileZoom` | `number` | `0.42` | Scale multiplier for cards rendered on compact mobile displays. |
| `itemModal` | `boolean` | `true` | When true, clicking any card launches the comprehensive project details dialog. |
| `cardShadow` | `boolean` | `true` | Renders subtle realistic drop shadows beneath each project card. |
| `highlightFocus` | `boolean` | `false` | Reserved. Currently has no effect. |

## Works with other components

- Pair with [Masonry Grid](https://avaraui.com/docs/nextjs/masonry-grid) when you want a static grid instead of an endless canvas.
- The project dialog is [Modal](https://avaraui.com/docs/nextjs/modal).
- Follow it with [CTA Section](https://avaraui.com/docs/nextjs/cta-section) to turn browsing into an enquiry.

## Can I turn off the automatic drift?

Yes. Set `drift={false}`. It is also skipped under `prefers-reduced-motion`.

## Can visitors drag the canvas?

Yes. `draggable` is on by default, and the motion keeps a little momentum after a mouse fling or a touch swipe.

## What does the project dialog show?

The item's `title`, `category`, `client`, `year`, `description`, `tags`, `specs` and an `href` link, when you provide them.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/portfolio-showcase
