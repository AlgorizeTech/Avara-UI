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
npx shadcn@latest add https://avaraui.com/r/card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/card
```

## Teaser card

Three to a row: an image, a meta line, a title with a corner arrow, and a tag beside the date.

```tsx
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/custom/blocks/CardBlock";
import { ArrowUpRightIcon as ArrowUpRight } from "@/components/custom/ui/animated-icons";

const TEASERS = [
  {
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    coverAlt: "Abstract flowing ink in blue and violet",
    author: "William Ashford",
    read: "5 min read",
    title: "Optimizing Business decisions with Advanced data Analytics",
    dek: "Discover how web solutions are reshaping the business landscape.",
    tag: "Data Science",
    date: "Mar 09, 2024",
  },
  {
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg",
    coverAlt: "Glowing circuit board traces",
    author: "Priya Nair",
    read: "7 min read",
    title: "Designing interfaces that stay readable at any size",
    dek: "Practical rules for type, spacing and contrast that hold up on every screen.",
    tag: "Design",
    date: "Mar 02, 2024",
  },
  {
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158809/photo-1618005198919-d3d4b5a92ead-1790158812198.jpg",
    coverAlt: "Abstract render of intersecting shapes",
    author: "Marcus Bell",
    read: "4 min read",
    title: "Shipping faster with smaller, safer releases",
    dek: "How small batches cut risk and keep the whole team moving.",
    tag: "Engineering",
    date: "Feb 26, 2024",
  },
];

export default function ArticleTeaserCards() {
  return (
    <div className="grid w-full max-w-5xl gap-5 sm:grid-cols-3">
      {TEASERS.map((post) => (
        <Card key={post.title} variant="bordered" className="gap-0 p-3.5">
          <img
            src={post.cover}
            alt={post.coverAlt}
            loading="lazy"
            className="h-44 w-full rounded-[1.25rem] object-cover"
          />

          <p className="mt-3.5 flex items-center gap-2 text-xs text-muted-foreground">
            {post.author}
            <span className="size-[3px] rounded-full bg-muted-foreground" />
            {post.read}
          </p>

          <div className="mt-2 flex items-start gap-3">
            <CardTitle className="line-clamp-2 flex-1 text-[15px] font-medium leading-snug tracking-normal">
              {post.title}
            </CardTitle>
            <ArrowUpRight className="mt-0.5 size-[18px] shrink-0 text-muted-foreground" />
          </div>

          <CardDescription className="mt-2 text-[13px] leading-relaxed">{post.dek}</CardDescription>

          <CardFooter className="mt-auto items-center gap-3 p-0 pt-4">
            <span className="rounded-full px-3 py-1 text-xs text-foreground bg-[#F7F7F6] dark:bg-background/50">
              {post.tag}
            </span>
            <span className="text-xs text-muted-foreground">{post.date}</span>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
```

## Blog post cards

Three bare cards: a cover, the date, a title, and the author with a Read more link under a hairline.

```tsx
import { Card } from "@/components/custom/blocks/CardBlock";
import { ArrowRightIcon as ArrowRight } from "@/components/custom/ui/animated-icons";

const POST_CARDS = [
  {
    date: "October 1, 2024",
    title: "Mindful Moments: Simple Practices to Boost Your Mental Well-Being",
    author: "Sarah Thompson",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    coverAlt: "Abstract flowing ink in blue and violet",
  },
  {
    date: "September 29, 2024",
    title: "The Connection Between Nutrition and Mental Health: What You Need to Know",
    author: "David Kim",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg",
    coverAlt: "Glowing circuit board traces",
  },
  {
    date: "September 25, 2024",
    title: "The Power of Journaling: How Writing Can Transform Your Mind and Persona",
    author: "Emily Carter",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158809/photo-1618005198919-d3d4b5a92ead-1790158812198.jpg",
    coverAlt: "Abstract render of intersecting shapes",
  },
];

export default function BlogPostCards() {
  return (
    <div className="grid w-full max-w-5xl gap-6 sm:grid-cols-3">
      {POST_CARDS.map((post) => (
        <Card
          key={post.title}
          variant="flat"
          className="group rounded-none border-0 bg-transparent shadow-none"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-2xl">
            <img
              src={post.cover}
              alt={post.coverAlt}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{post.date}</p>
          <h3 className="mt-2 line-clamp-2 text-lg font-medium leading-snug">{post.title}</h3>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs">
            <span className="text-muted-foreground">{post.author}</span>
            <a href="#" className="inline-flex items-center gap-1.5 font-medium">
              Read more <ArrowRight className="size-3.5" />
            </a>
          </div>
        </Card>
      ))}
    </div>
  );
}
```

## Notched cards

A card with a tab cut into its top-right corner, in soft gray (light) or the card colour (dark). A concave fillet joins the tab to the body.

```tsx
import { Card } from "@/components/custom/blocks/CardBlock";

const CARDS = [
  {
    brand: "Archive Studio®",
    lead: "It’s high time to discuss the details.",
    headline: "Let’s Talk.",
    art: "bg-[linear-gradient(135deg,#02021f_0%,#0b1c7a_50%,#2a74ff_100%)]",
    dot: "bg-[#2f7bff]",
    active: 1,
  },
  {
    brand: "Level Up®",
    lead: "A new level of quality for your brand.",
    headline: "+190%",
    art: "bg-[linear-gradient(135deg,#1d0402_0%,#8a1a07_50%,#ff5a36_100%)]",
    dot: "bg-[#ff4a24]",
    active: 2,
  },
  {
    brand: "Spider’s Lair®",
    lead: "The spiders are ready to work.",
    headline: "One Call.",
    art: "bg-[linear-gradient(135deg,#0d0220_0%,#4b138f_50%,#b04bff_100%)]",
    dot: "bg-[#b44cff]",
    active: 3,
  },
];

export default function NotchedCards() {
  return (
    <div className="grid w-full max-w-[922px] gap-5 sm:grid-cols-3">
      {CARDS.map((card) => (
        <Card
          key={card.brand}
          variant="flat"
          className="relative rounded-none border-0 bg-transparent pt-[34px] shadow-none drop-shadow-sm [--shell:var(--muted)] dark:[--shell:var(--card)] dark:drop-shadow-none"
        >
          {/* The tab: rounded on top, with a concave fillet that eases it into the body. The shadow and the 1px overhang on the fillet overlap the body, so no seam shows at fractional widths. --shell is soft gray (muted) in light mode and the card colour in dark mode */}
          <div className="absolute right-0 top-0 flex h-[34px] w-[58%] items-center justify-end rounded-tl-[17px] rounded-tr-[28px] bg-(--shell) px-4 shadow-[0_1px_0_var(--shell)] before:absolute before:-bottom-px before:-left-[17px] before:h-[18px] before:w-[18px] before:[background:radial-gradient(circle_at_0_0,transparent_16.5px,var(--shell)_17.5px)]">
            <span className="text-[11px] font-medium">— {card.brand}</span>
          </div>

          <div className="rounded-[28px] rounded-tr-none bg-(--shell) p-4">
            <div className={"relative flex h-[150px] items-end overflow-hidden rounded-xl p-3.5 text-white " + card.art}>
              {/* Ribs give the flat gradient a 3D, folded-ribbon feel */}
              <div className="absolute inset-0 [mask-image:linear-gradient(100deg,transparent_25%,black)] bg-[repeating-linear-gradient(100deg,rgba(255,255,255,0.22)_0_2px,transparent_2px_9px)]" />
              <p className="relative text-[15px] font-medium leading-snug">{card.lead}</p>
            </div>

            <p className="mt-8 bg-gradient-to-b from-foreground to-foreground/40 bg-clip-text text-[44px] font-light leading-none tracking-tight text-transparent">
              {card.headline}
            </p>

            <div className="mt-6 flex gap-1.5" aria-hidden>
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className={"size-2.5 rounded-full " + (n <= card.active ? card.dot : "bg-foreground/15")}
                />
              ))}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
```

## Blog cards

Three posts across. The topic rides on the image, so the card body stays type-only.

- Set `interactive` to make the whole card clickable — the cover then scales gently on hover, and holds still under `prefers-reduced-motion`.

```tsx
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/custom/blocks/CardBlock";

const POSTS = [
  {
    topic: "Layout",
    title: "Grids that survive translation",
    dek: "German compound nouns broke our pricing table in four places. What we changed.",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    coverAlt: "Abstract flowing ink in blue and violet",
    author: "Maya Lin",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg",
    read: "7 min",
  },
  {
    topic: "Accessibility",
    title: "The accessibility tree is not a mirror",
    dek: "Two components that looked identical read as completely different things aloud.",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg",
    coverAlt: "Glowing circuit board traces",
    author: "Daniel Kim",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
    read: "5 min",
  },
  {
    topic: "Machine learning",
    title: "Ship the model, keep the seams",
    dek: "Every inference call our app makes can fail. The UI has to say so plainly.",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158809/photo-1618005198919-d3d4b5a92ead-1790158812198.jpg",
    coverAlt: "Abstract render of intersecting shapes",
    author: "Ethan Wright",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg",
    read: "9 min",
  },
];

export default function BlogCardGrid() {
  return (
    <div className="grid w-full max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {POSTS.map((post) => (
        <Card
          key={post.title}
          variant="bordered"
          interactive
          className="group overflow-hidden rounded-xl"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={post.cover}
              alt={post.coverAlt}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            />
            {/* The topic rides on the image, so the card body stays type-only */}
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-zinc-900 backdrop-blur">
              {post.topic}
            </span>
          </div>

          <CardHeader className="gap-2 px-5 pb-3 pt-5">
            <CardTitle className="line-clamp-2 font-serif text-[17px] font-normal leading-snug tracking-normal">
              {post.title}
            </CardTitle>
            <CardDescription className="line-clamp-2 leading-relaxed">
              {post.dek}
            </CardDescription>
          </CardHeader>

          <CardFooter className="items-center gap-2.5 px-5 pb-5 pt-0">
            <img src={post.avatar} alt="" loading="lazy" className="size-7 shrink-0 rounded-full object-cover" />
            <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
              {post.author}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground">{post.read}</span>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
```

## Author cards

Two to a row: a cover beside a title and intro, then the author and round actions. Each card stacks when it gets narrow.

- Add `dark="className"` to a single card to pin it to the dark tokens, whatever the page theme. Without it the card follows light and dark.

```tsx
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/custom/blocks/CardBlock";
import { ForwardIcon as Forward, MoreHorizontalIcon as MoreHorizontal } from "@/components/custom/ui/animated-icons";

const ARTICLES = [
  {
    tag: "#art",
    title: "Art, Creativity and Genius: A Journey Through Masterpieces",
    dek: "Discover the beauty, diversity and impact of art on society, from classical masterpieces to modern-day geniuses.",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    coverAlt: "Abstract flowing ink in blue and violet",
    author: "Samantha Smith",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    date: "March 11, 2024",
  },
  {
    tag: "#tech",
    title: "Circuits and Code: How Hardware Shapes the Software We Write",
    dek: "A look at the physical limits behind everyday software, and the craft of working well inside them.",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg",
    coverAlt: "Glowing circuit board traces",
    author: "Daniel Kim",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
    date: "March 4, 2024",
  },
];

export default function ArticleCards() {
  return (
    <div className="grid w-full max-w-5xl gap-5 md:grid-cols-2">
      {ARTICLES.map((article) => (
        // @container lets each card pick its own layout from its width, not the page's
        <div key={article.title} className="@container min-w-0">
          {/* Colours come from the theme tokens, so the card follows light and dark */}
          <Card variant="bordered" className="h-full gap-5 p-3 @sm:flex-row">
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[1.25rem] bg-muted @sm:aspect-auto @sm:w-[38%]">
              <img
                src={article.cover}
                alt={article.coverAlt}
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute left-3.5 top-3 text-sm font-medium text-white drop-shadow">
                {article.tag}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col py-1 pr-2">
              <CardTitle className="line-clamp-2 text-base font-medium leading-snug tracking-normal @lg:text-xl">
                {article.title}
              </CardTitle>
              <CardDescription className="mt-2 line-clamp-2 text-xs leading-relaxed">
                {article.dek}
              </CardDescription>

              <CardFooter className="mt-auto items-center gap-3 p-0 pt-4">
                <img
                  src={article.avatar}
                  alt=""
                  loading="lazy"
                  className="size-9 shrink-0 rounded-full object-cover @lg:size-11"
                />
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-xs font-medium"><span className="hidden @lg:inline">By </span>{article.author}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{article.date}</p>
                </div>
                <button
                  type="button"
                  aria-label="Share"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground cursor-pointer @lg:size-10 transition-[opacity,transform] duration-[600ms] hover:opacity-90 active:scale-[0.98] active:duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <Forward className="size-[17px]" />
                </button>
                <button
                  type="button"
                  aria-label="More options"
                  className="hidden size-9 shrink-0 place-items-center rounded-full text-foreground cursor-pointer @lg:grid transition-colors duration-[600ms] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70"
                >
                  <MoreHorizontal className="size-4" />
                </button>
              </CardFooter>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
```

## E-commerce Product Cards

Four reusable product cards for online stores and flash deal showcases.

- `variant="standard" | "compact" | "horizontal"` controls layout orientation and sizing across ProductCard variations.

```tsx
"use client";

import { useState } from "react";
import { ProductCard, type ProductColorOption } from "@/components/custom/blocks/ProductCardBlock";

export default function EcommerceProductCardsDemo() {
  const [sneakerBg, setSneakerBg] = useState(
    "bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-amber-500/5 dark:from-amber-500/20 dark:to-card border-amber-500/30"
  );
  const [watchBg, setWatchBg] = useState(
    "bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-indigo-500/5 dark:from-indigo-500/20 dark:to-card border-indigo-500/30"
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl my-4">
      {/* Product Card 1: Headphones (Full Width Soft Light Gradient Background) */}
      <ProductCard
        title="Wireless Noise-Cancelling Headphones"
        subtitle="AudioTech Pro"
        description="Pure bass acoustics, 40h battery life & dual microphone noise suppression."
        price="$249.00"
        originalPrice="$299.00"
        rating={4.9}
        reviewsCount={128}
        badge="Best Seller"
        badgeVariant="emerald"
        image={
          <div className="w-full h-full bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 dark:from-primary/20 dark:to-card flex items-center justify-center">
            <span className="text-5xl drop-shadow-md group-hover:scale-110 transition-transform duration-300">🎧</span>
          </div>
        }
        onAddToCart={() => {}}
        onFavoriteToggle={(liked) => console.log("Liked Headphones:", liked)}
      />

      {/* Product Card 2: Sneakers with Soft Light Tint Color Swatches */}
      <ProductCard
        title="Urban Runner Sneakers X"
        subtitle="Footwear Co"
        description="Ultra-lightweight mesh knit with responsive cushion soles for daily runs."
        price="$89.00"
        originalPrice="$129.00"
        badge="-30% OFF"
        badgeVariant="rose"
        image={
          <div className={"w-full h-full flex items-center justify-center transition-all duration-300 " + sneakerBg}>
            <span className="text-5xl drop-shadow-md group-hover:scale-110 transition-transform duration-300">👟</span>
          </div>
        }
        colors={[
          {
            name: "Amber",
            value:
              "bg-amber-600 border-amber-500|bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-amber-500/5 dark:from-amber-500/20 dark:to-card border-amber-500/30",
          },
          {
            name: "Rose",
            value:
              "bg-rose-600 border-rose-500|bg-gradient-to-br from-rose-500/15 via-pink-500/10 to-rose-500/5 dark:from-rose-500/20 dark:to-card border-rose-500/30",
          },
          {
            name: "Emerald",
            value:
              "bg-emerald-600 border-emerald-500|bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-emerald-500/5 dark:from-emerald-500/20 dark:to-card border-emerald-500/30",
          },
          {
            name: "Dark",
            value:
              "bg-zinc-900 border-zinc-700|bg-gradient-to-br from-zinc-500/15 via-zinc-400/10 to-zinc-500/5 dark:from-zinc-800/30 dark:to-card border-zinc-500/30",
          },
        ]}
        onColorChange={(col: ProductColorOption) => setSneakerBg(col.value.split("|")[1])}
        onQuickView={() => {}}
        onFavoriteToggle={(liked) => console.log("Liked Sneakers:", liked)}
      />

      {/* Product Card 3: Smartwatch Tech Gadget with Soft Light Tint Color Swatches */}
      <ProductCard
        title="Smart Watch Ultra Series"
        subtitle="Tech Wearables"
        description="24/7 heart rate monitor, sleep tracking, and 50m water resistance."
        price="$199.00"
        badge="New Arrival"
        badgeVariant="indigo"
        inStock={true}
        image={
          <div className={"w-full h-full flex items-center justify-center transition-all duration-300 " + watchBg}>
            <span className="text-5xl drop-shadow-md group-hover:scale-110 transition-transform duration-300">⌚</span>
          </div>
        }
        colors={[
          {
            name: "Indigo",
            value:
              "bg-indigo-600 border-indigo-500|bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-indigo-500/5 dark:from-indigo-500/20 dark:to-card border-indigo-500/30",
          },
          {
            name: "Emerald",
            value:
              "bg-emerald-600 border-emerald-500|bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-emerald-500/5 dark:from-emerald-500/20 dark:to-card border-emerald-500/30",
          },
          {
            name: "Rose",
            value:
              "bg-rose-600 border-rose-500|bg-gradient-to-br from-rose-500/15 via-pink-500/10 to-rose-500/5 dark:from-rose-500/20 dark:to-card border-rose-500/30",
          },
          {
            name: "Amber",
            value:
              "bg-amber-600 border-amber-500|bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-amber-500/5 dark:from-amber-500/20 dark:to-card border-amber-500/30",
          },
        ]}
        onColorChange={(col: ProductColorOption) => setWatchBg(col.value.split("|")[1])}
        onBuyNow={() => {}}
      />

      {/* Product Card 4: Compact Horizontal Deal Card */}
      <div className="sm:col-span-2 lg:col-span-3">
        <ProductCard
          variant="horizontal"
          title="Ergonomic Wireless Optical Mouse"
          description="Dual Bluetooth & 2.4GHz wireless connection with silent tactile clicks."
          price="$49.00"
          originalPrice="$69.00"
          badge="Flash Deal"
          badgeVariant="rose"
          rating={4.9}
          image={
            <div className="w-full h-full bg-gradient-to-br from-primary/20 via-primary/10 to-transparent flex items-center justify-center">
              <span className="text-4xl drop-shadow-md">🖱️</span>
            </div>
          }
          onAddToCart={() => {}}
        />
      </div>
    </div>
  );
}
```

## 3D product card

An online-store product card that tilts toward the pointer. The product photo sits on its own depth layers above the card, with colour and size pickers, a price with its discount and an add-to-bag action.

- `TiltedCard` wraps the face and tilts it. Anything inside can be lifted off the card with `translateZ`.

```tsx
"use client";

import { useState } from "react";
import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import { HeartIcon, ShoppingBagIcon, StarIcon } from "@/components/custom/ui/animated-icons";

export default function ProductTiltCard() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-[340px]">
          <TiltedCard tiltIntensity={12} glareOpacity={0.08} scaleOnHover={1.03} innerClassName="rounded-[1.75rem]">
            {/* No overflow-hidden on the face: layers lifted with translateZ must stay in 3D. */}
            <div data-icon-host className="relative w-full rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] dark:ring-border/60" style={{ transformStyle: "preserve-3d" }}>
              {/* Stage: the product floats on its own layers above the well. */}
              <div className="relative h-64" style={{ transformStyle: "preserve-3d" }}>
                <div className="absolute inset-0 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50" style={{ transform: "translateZ(10px)" }} />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-[22%] size-40 rounded-full bg-red-500/15"
                  style={{ transform: "translateX(-50%) translateZ(30px)" }}
                />
                <div
                  aria-hidden
                  className="absolute bottom-6 left-1/2 h-5 w-32 rounded-full bg-foreground/25 blur-xl"
                  style={{ transform: "translateX(-50%) translateZ(40px)" }}
                />
                <img
                  src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796911959/image-removebg-1-1796912053239.png"
                  alt="Red knit road running shoe"
                  className="pointer-events-none absolute left-1/2 top-[15%] w-[64%] drop-shadow-[0_28px_28px_rgb(0_0_0/0.28)]"
                  style={{ transform: "translateX(-50%) translateZ(100px)" }}
                />
                <span
                  className="absolute left-4 top-4 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                  style={{ transform: "translateZ(70px)" }}
                >
                  Bestseller
                </span>
              </div>

              {/* Details */}
              <div className="px-2 pb-2 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium uppercase tracking-[0.14em] text-muted-foreground">Road running</span>
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    <StarIcon className="size-3.5 text-amber-500" /> 4.9
                    <span className="font-normal text-muted-foreground">(3,872)</span>
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">Flyknit Runner</h3>

                <div className="mt-4 flex items-end justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold tracking-tight text-foreground">$129</span>
                    <span className="text-sm text-muted-foreground line-through">$159</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">-19%</span>
                </div>

                <div className="mt-4 flex gap-2" style={{ transform: "translateZ(24px)" }}>
                  <button
                    type="button"
                    aria-label="Save to wishlist"
                    aria-pressed={liked}
                    onClick={() => setLiked((v) => !v)}
                    className={"flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F7F7F6] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70 " + (liked ? "text-rose-500" : "text-foreground")}
                  >
                    <HeartIcon className={"size-5 " + (liked ? "fill-current" : "")} />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <ShoppingBagIcon className="size-4" /> Add to bag
                  </button>
                </div>
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>
    </div>
  );
}
```

## Shop tiles

Pastel product tiles with a tag, a two-line title, the product on the right and a frosted price bar. The photo's backdrop and the tile share a colour, so the edge between them disappears.

- Set `interactive` to lift the tile and zoom the photo on hover. The basket button stops propagation, so it never triggers the tile's own click.

```tsx
"use client";

import type { CSSProperties } from "react";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/custom/blocks/CardBlock";
import { ShoppingBasketIcon as ShoppingBasket } from "@/components/custom/ui/animated-icons";

const ITEMS = [
  {
    tag: "Women",
    title: "Pink Fashion",
    price: "$42.00",
    tint: "#efb6c4",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146211/photo-1769708638693-60abd4bdfa9e-1790146212211.jpg",
    imageAlt: "Woman in a pink coat adjusting her sunglasses against a pink wall",
    // She stands mid-frame; showing the left of the photo keeps her clear of the mask
    focus: "object-left",
  },
  {
    tag: "Kids",
    title: "Party Frock",
    price: "$56.00",
    tint: "#fdd24f",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1759313560255-0458c8f4e615-1790146212211.jpg",
    imageAlt: "Young girl in a blue star dress against a yellow backdrop",
    focus: "object-center",
  },
  {
    tag: "Shoes",
    title: "Pastel Sneakers",
    price: "$80.00",
    tint: "#dcd6f4",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146211/photo-1595950653106-6c9ebd614d3a-1790146212210.jpg",
    imageAlt: "Pastel sneakers on a pink and periwinkle surface",
    focus: "object-center",
  },
];

export default function ShopCards() {
  return (
    <div className="grid w-full max-w-4xl gap-5 sm:grid-cols-3">
      {ITEMS.map((item) => (
        <Card
          key={item.title}
          variant="default"
          interactive
          style={{ backgroundColor: item.tint, "--tint": item.tint } as CSSProperties}
          className="group relative aspect-[3/4] overflow-hidden rounded-[28px] text-zinc-900 shadow-none"
        >
          {/* The photo sits bottom-right at 80% height, leaving the top clear
              for the tag and title. Two masks, intersected, fade its left and
              top edges so it dissolves into the tile instead of ending in a
              hard line */}
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            className={`absolute bottom-0 right-0 h-[90%] w-[58%] object-cover [mask-image:linear-gradient(to_right,transparent,black_35%),linear-gradient(to_bottom,transparent,black_30%)] [mask-composite:intersect] ${item.focus} transition-transform duration-500 motion-safe:group-hover:scale-105`}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-(--tint) to-transparent"
          />

          <CardHeader className="relative items-start space-y-3 p-5">
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium">
              {item.tag}
            </span>
            <CardTitle className="max-w-[7ch] text-[28px] font-normal leading-[1.05] tracking-tight">
              {item.title}
            </CardTitle>
          </CardHeader>

          <CardFooter className="absolute inset-x-3 bottom-3 justify-between rounded-[20px] bg-white/70 p-1.5 pl-4 backdrop-blur-md">
            <span className="text-sm font-semibold tabular-nums">{item.price}</span>
            <button
              type="button"
              aria-label={`Add ${item.title} to basket`}
              onClick={(e) => e.stopPropagation()}
              className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <ShoppingBasket className="size-[18px]" />
            </button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
```

## Folder cards

A thick frame around a photograph and a folder-tab panel. Only the number and title show at first; hover or focus a card to open the text.

```tsx
import { Card } from "@/components/custom/blocks/CardBlock";
import { ArrowUpRightIcon as ArrowUpRight } from "@/components/custom/ui/animated-icons";

const CARDS = [
  {
    number: "01",
    title: "A castle above the mist",
    text: "Cobbled lanes, stone towers and a quiet start. Arrive early, before the day trippers do.",
    theme:
      "[--frame:#dde2e5] [--panel:#f0f2f3] [--ink:#1b2227] dark:[--frame:#1b2227] dark:[--panel:#242d33] dark:[--ink:#ffffff]",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg",
    alt: "A stone castle on a hill, wrapped in morning mist",
  },
  {
    number: "02",
    title: "The red lighthouse walk",
    text: "A short coastal path under a wide open sky. Climb at golden hour for the best light.",
    theme:
      "[--frame:#c6e2e7] [--panel:#e5f3f5] [--ink:#0a2f37] dark:[--frame:#0a2f37] dark:[--panel:#0d3d47] dark:[--ink:#ffffff]",
    image: "https://images.unsplash.com/photo-1718807384827-bf59c4935ee1?auto=format&fit=crop&w=800&q=80",
    alt: "A red and white striped lighthouse against a teal sky",
  },
  {
    number: "03",
    title: "Peonies by the window",
    text: "One stem, soft light and a blush wall. A slow flower morning that asks nothing of you.",
    theme:
      "[--frame:#ebd2d3] [--panel:#f8eceb] [--ink:#3b2227] dark:[--frame:#3a2428] dark:[--panel:#4a2e33] dark:[--ink:#f8eceb]",
    image: "https://images.unsplash.com/photo-1684752840287-13f1546fce93?auto=format&fit=crop&w=800&q=80",
    alt: "A single pink peony in a metal bottle against a blush wall",
  },
];

export default function FolderCards() {
  return (
    <div className="grid w-full max-w-[922px] gap-5 sm:grid-cols-3">
      {CARDS.map((card) => (
        <Card
          key={card.number}
          variant="flat"
          interactive
          tabIndex={0}
          className={
            "group aspect-[3/4] rounded-[26px] border-0 bg-(--frame) p-[5px] text-(--ink) shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring " +
            card.theme
          }
        >
          <div className="relative size-full overflow-hidden rounded-[21px]">
            <img
              src={card.image}
              alt={card.alt}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-105 group-focus-visible:scale-105"
            />

            {/* Anchored to the bottom: at rest only the number and title show, and the panel grows upward when the text row opens */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col rounded-tr-[18px] bg-(--panel) p-4">
              {/* The folder tab: a raised step on the left, with a concave fillet at its foot. Its height is the convex radius (14px) plus the fillet radius (14px), so the two curves meet in one smooth S. The shadow and the 1px overhang on the fillet overlap the panel, so no seam shows */}
              <div className="absolute -top-7 left-0 h-7 w-[46%] rounded-tl-[16px] rounded-tr-[14px] bg-(--panel) shadow-[0_1px_0_var(--panel)] after:absolute after:-bottom-px after:left-full after:-ml-px after:size-[15px] after:[background:radial-gradient(circle_at_100%_0,transparent_13.5px,var(--panel)_14.5px)]" />

              <div className="flex items-start justify-between">
                <span className="text-[44px] font-light leading-none tracking-tight">
                  {card.number}
                </span>
                <ArrowUpRight className="mt-3 size-5 transition-transform duration-300 motion-reduce:transition-none group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5" />
              </div>

              <p className="mt-4 text-[15px] font-semibold leading-snug">{card.title}</p>

              {/* grid-rows 0fr to 1fr animates the height of text of any length */}
              <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
                <div className="min-h-0 overflow-hidden">
                  <p className="pt-2 text-xs leading-relaxed opacity-70">{card.text}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
```

## Quote tiles

Pastel tiles with a small caps category, a bold quote and the photo dissolving into the tint from below.

```tsx
import type { CSSProperties } from "react";
import { Card } from "@/components/custom/blocks/CardBlock";

const TILES = [
  {
    category: "Branding",
    title: "A Brand Is A Voice And A Product Is A Souvenir.",
    tint: "#e1c2ce",
    color: "#18181b",
    image: "https://images.unsplash.com/photo-1759332691549-fb0863bbb92c?auto=format&fit=crop&w=600&q=80",
    imageAlt: "A single pale flower balanced on a paper triangle against a pink wall",
    position: "50% 50%",
  },
  {
    category: "Typography",
    title: "The Purpose Of Our Lives Is To Be Happy.",
    tint: "#1f636d",
    color: "#ffffff",
    image: "https://images.unsplash.com/photo-1718807384827-bf59c4935ee1?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Red and white lighthouse against a deep teal sky",
    position: "50% 38%",
  },
  {
    category: "Copy Writing",
    title: "Love Is The Flower You’ve Got To Let Grow.",
    tint: "#b5a08d",
    color: "#18181b",
    image: "https://images.unsplash.com/photo-1684752840287-13f1546fce93?auto=format&fit=crop&w=600&q=80",
    imageAlt: "A coral peony in a steel bottle against a dusty rose wall",
    position: "50% 15%",
  },
];

export default function QuoteTiles() {
  return (
    <div className="w-full max-w-3xl">
      <h2 className="max-w-md text-2xl font-bold leading-snug tracking-tight">
        You Only Live Once, But If You Do It Right, Once Is Enough.
      </h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {TILES.map((tile) => (
          <Card
            key={tile.category}
            variant="default"
            style={{ backgroundColor: tile.tint, color: tile.color, "--tint": tile.tint } as CSSProperties}
            className="group relative aspect-[3/4] overflow-hidden rounded-lg border-0 shadow-none"
          >
            {/* The photo fills the lower half; a mask dissolves its top edge into the tint */}
            <img
              src={tile.image}
              alt={tile.imageAlt}
              loading="lazy"
              style={{ objectPosition: tile.position }}
              className="absolute inset-x-0 bottom-0 h-[68%] w-full object-cover [mask-image:linear-gradient(to_bottom,transparent,black_30%)] transition-transform duration-500 motion-safe:group-hover:scale-105"
            />

            <div className="relative p-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em]">
                {tile.category}
              </p>
              <h3 className="mt-3 text-[17px] font-bold leading-snug">{tile.title}</h3>
            </div>

            <button
              type="button"
              className="absolute bottom-3 right-3 rounded-md bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-900 shadow-sm transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
            >
              Explore
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

## Platform grid

A full-width two-column card: a visual preview on the left, and on the right the specifications, tags, action buttons and a copyable install command.

- Two-column grid `layout="project-showcase"` splits the card into an image preview on the left and full project details, specifications, actions, and install bar on the right.

```tsx
"use client";

import { ProjectCard } from "@/components/custom/blocks/CardBlock";

export default function ProjectShowcaseCardDemo() {
  return (
    <div className="relative z-10 w-full">
      <div className="mx-auto flex w-full items-center justify-center p-4 sm:p-6 md:p-8">
        <ProjectCard
      title="Platform grid"
      image="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/platform-grid-1790516064500.jpg"
      slug="platform-grid"
      scope="avara-ui"
      badge1="Component Block"
      badge2="TypeScript & Tailwind"
      description="A meticulously crafted, responsive interactive block built with modern animations, responsive layouts, and accessible standards. Ready to drop into your Next.js and React applications."
      ctaLabel="Full View"
      contactLabel="Contact"
        />
      </div>
    </div>
  );
}
```

## Stat grid

`CardHeader` stacks its children by default; override that to line a title up against an icon.

- `variant="bordered"` lifts each tile off the page with a shadow, so a dense grid needs no dividers.

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/custom/blocks/CardBlock";
import { BellIcon, CreditCardIcon, SettingsIcon } from "@/components/custom/ui/animated-icons";

function Stat({ label, value, note, icon: Icon }) {
  return (
    <Card data-icon-host>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <span className="grid size-9 place-items-center rounded-full text-muted-foreground bg-[#F7F7F6] dark:bg-background/50">
          <Icon className="size-4" />
        </span>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold tabular-nums">{value}</div>
        <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">{note}</p>
      </CardContent>
    </Card>
  );
}

export default function StatGrid() {
  return (
    <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
      <Stat label="Total Revenue" value="$45,231.89" note="+20.1% from last month" icon={CreditCardIcon} />
      <Stat label="Subscriptions" value="+2350" note="+180.1% from last month" icon={BellIcon} />
      <Stat label="Active Now" value="+573" note="+201 since last hour" icon={SettingsIcon} />
    </div>
  );
}
```

## Standard Card

Stack `CardHeader`, `CardContent` and `CardFooter` — spacing is handled for you.

- `variant="bordered"` is the default: a soft tray shadow with a near-invisible ring, no stroke.

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/custom/blocks/CardBlock";
import { BellIcon, CheckIcon, SettingsIcon } from "@/components/custom/ui/animated-icons";

// A row inside a card is a soft gray well with a round icon chip: no border.
function Row({ icon: Icon, title, note }) {
  return (
    <div
      data-icon-host
      className="flex items-center gap-4 rounded-[1.25rem] p-3 transition-colors duration-[600ms] motion-reduce:transition-none ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
        <Icon className="size-5" />
      </span>
      <div className="flex-1 space-y-1">
        <p className="text-sm font-medium leading-none">{title}</p>
        <p className="text-xs text-muted-foreground">{note}</p>
      </div>
    </div>
  );
}

export default function NotificationCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>

      <CardContent className="grid gap-3">
        <Row icon={BellIcon} title="System Update" note="A new version is available." />
        <Row icon={SettingsIcon} title="Account Notice" note="Please verify your email address." />
      </CardContent>

      <CardFooter>
        <button type="button" className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground cursor-pointer transition-[opacity,transform] duration-[600ms] hover:opacity-90 active:scale-[0.98] active:duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ease-[cubic-bezier(0.22,1,0.36,1)]">
          <CheckIcon className="size-4" />
          Mark all as read
        </button>
      </CardFooter>
    </Card>
  );
}
```

## Boarding pass

One card, two panels, a dashed perforation between them — the holes are circles filled with the page colour.

- Set `className="sm:flex-row"` to turn the card's column into side-by-side panels; below `sm` the perforation becomes a horizontal tear.

```tsx
import { Card } from "@/components/custom/blocks/CardBlock";
import { PlaneIcon as Plane } from "@/components/custom/ui/animated-icons";

export default function BoardingPassCard() {
  return (
    <div className="w-full max-w-3xl">
      <Card variant="bordered" className="rounded-2xl sm:flex-row">
        <div className="flex-1 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Meridian Air</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Flight MR 214, Saturday 12 April
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Boards 09:05
            </span>
          </div>

          <div className="mt-7 flex items-start gap-4">
            <div>
              <p className="font-mono text-3xl font-semibold tracking-tight">
                DAC
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Dhaka</p>
              <p className="mt-2 font-mono text-sm tabular-nums">09:40</p>
            </div>
            <div className="flex-1 pt-3">
              <div className="flex items-center">
                <span className="flex-1 border-t border-dashed border-primary/50" />
                <span className="mx-2 grid size-7 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                  <Plane className="size-3.5 rotate-90" />
                </span>
                <span className="flex-1 border-t border-dashed border-primary/50" />
              </div>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                5 h 25 m, nonstop
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-3xl font-semibold tracking-tight">
                SIN
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Singapore</p>
              <p className="mt-2 font-mono text-sm tabular-nums">15:05</p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-4 border-t border-primary/20 pt-5">
            {[
              ["Passenger", "R. Chowdhury"],
              ["Gate", "C4"],
              ["Zone", "2"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 truncate font-mono text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative border-t border-dashed border-primary/30 p-6 sm:w-48 sm:border-l sm:border-t-0">
          {/* Punched holes where the stub tears off: half outside the card,
              filled with the page colour, so they read as bites. */}
          <span className="absolute -left-2.5 -top-2.5 size-5 rounded-full border border-primary/30 bg-background" />
          <span className="absolute -bottom-2.5 -left-2.5 hidden size-5 rounded-full border border-primary/30 bg-background sm:block" />
          <span className="absolute -right-2.5 -top-2.5 size-5 rounded-full border border-primary/30 bg-background sm:hidden" />

          <p className="text-xs text-muted-foreground">Seat</p>
          <p className="font-mono text-4xl font-semibold tracking-tight">14A</p>
          <div className="mt-5 h-14 w-full bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_5px,transparent_5px_9px)] text-foreground/75" />
          <p className="mt-2 font-mono text-[11px] tracking-widest text-muted-foreground">
            MR214 12APR
          </p>
        </div>
      </Card>
    </div>
  );
}
```

## About Shadcn Card

**What it is.** A composable suite of card primitives (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) alongside specialized `ProductCard` and `ProjectCard` layouts for editorial, ecommerce, and dashboard tiles.

**How it is built.** `Card` is a plain `div` styled with theme tokens (`bg-card`, `text-card-foreground`). It is lit by a soft shadow and a tonal step rather than a border, in three `variant` surfaces, with an optional `interactive` hover lift. Each card and its `CardHeader`, `CardContent` and `CardFooter` blur in once as the card scrolls into view, and stand still under `prefers-reduced-motion`. `ProductCard` lives in `ProductCardBlock`, and `ProjectCard` is exported from `CardBlock`. Motion uses CSS transitions and the Web Animations API, nothing imports `next/*`, and the icons come from `ui-animated-icons`.

**When to use it.** Use `Card` whenever related metadata, media, and actions belong in a distinct surface. For stacked/draggable decks or 3D tilt cards, see [Card Stack](https://avaraui.com/docs/nextjs/card-stack) or [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card).

## For AI agents

**When to use**

- Grouping headers, media, metrics, or actions into editorial, product, or stat cards
- Interactive clickable cards (`interactive` prop) or ecommerce product tiles (`ProductCard`)

**When not to use**

- Draggable or stacked card decks — use [Card Stack](https://avaraui.com/docs/nextjs/card-stack) or [Draggable Card List](https://avaraui.com/docs/nextjs/draggable-card-list)
- 3D pointer-tilting spotlight cards — use [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card)

**Agent notes**

- Named exports: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` and `ProjectCard` from `@/components/custom/blocks/CardBlock`; `ProductCard` from `@/components/custom/blocks/ProductCardBlock`
- `Card` variants are `"bordered"` (default), `"default"` and `"flat"`; add `"dark"` to `className` to pin an individual card to the dark tokens
- `Card` renders a `div` and `interactive` only changes its styling. Add `onClick`, `role` and `tabIndex` yourself, or wrap it in a link, for a real clickable card
- `ProductCard` shows its Add, Buy Now, Quick View and heart buttons only when you pass `onAddToCart`, `onBuyNow`, `onQuickView` and `onFavoriteToggle`
- `ProductCard` `variant="compact"` is in the type but renders the same as `"standard"`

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

## Works with other components

- Place [Button](https://avaraui.com/docs/nextjs/button) or [Action Button](https://avaraui.com/docs/nextjs/action-buttons) inside `CardFooter` for primary card actions.
- Combine `ProductCard` with [Cart](https://avaraui.com/docs/nextjs/cart) and [Star Rating](https://avaraui.com/docs/nextjs/star-rating) for storefront listings.
- Display [Avatar Stack](https://avaraui.com/docs/nextjs/avatar-stack) or [Verify Badge](https://avaraui.com/docs/nextjs/verify-badge) inside author and profile cards.
- Use [Profile Card](https://avaraui.com/docs/nextjs/profile-card) for a person tile: it has an aurora and a dotted cover, skills, stats and a Follow button ready made.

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
