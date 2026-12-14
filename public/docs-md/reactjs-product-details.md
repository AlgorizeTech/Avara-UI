---
title: "Shadcn Product Details"
description: "Shadcn Product Details. Four responsive product details sections for online stores, with bento hero layouts."
url: https://avaraui.com/docs/nextjs/product-details
---

# Shadcn Product Details

An e-commerce product page section in four layouts, with a synced image gallery.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/product-details.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/product-details
```

## Color Swatch Synced Image Gallery Details

- Use `variant="color-sync-gallery"` selecting a colorway swatch dynamically updates the main product image without sliders or thumbnails.
- Use `zoomMode="inner" | "side"` switch between inside-frame image zoom ('inner') or right-side HD portal zoom ('side').

```tsx
import { ProductDetails } from "@/components/custom/blocks/ProductDetailsBlock";

const product = {
  title: "Nike Air Max Pulse 2026",
  price: "$189.99",
  originalPrice: "$240.00",
  description: "Engineered with reactive Air Cushioning and breathable Flyknit upper for high-performance city workouts and daily street style.",
  badge: "Special Edition",
  images: [
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
  ],
  colors: [
    { name: "Crimson Red", class: "bg-[#BC2433]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function ColorSyncDemo() {
  return (
    <ProductDetails
      variant="color-sync-gallery"
      zoomMode="inner" // Options: "inner" (default image frame zoom) | "side" (right side HD portal zoom)
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
    />
  );
}
```

## Modern Split Gallery Slider Details

- Use `variant="modern-split-gallery"` features floating left/right slider arrows over main image, colorways, stock urgency bar, and specs tabs.

```tsx
import { ProductDetails } from "@/components/custom/blocks/ProductDetailsBlock";

const product = {
  title: "Nike Air Max Pulse 2026",
  price: "$189.99",
  originalPrice: "$240.00",
  description: "Engineered with reactive Air Cushioning and breathable Flyknit upper for high-performance city workouts and daily street style.",
  badge: "Special Edition",
  images: [
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
  ],
  colors: [
    { name: "Crimson Red", class: "bg-[#BC2433]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function SplitGalleryDemo() {
  return (
    <ProductDetails
      variant="modern-split-gallery"
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
    />
  );
}
```

## Floating Glassmorphism Card Details

- Use `variant="floating-card-glass"` clean floating card layout with US shoe size pills and express shipping.

```tsx
import { ProductDetails } from "@/components/custom/blocks/ProductDetailsBlock";

const product = {
  title: "Nike Air Max Pulse 2026",
  price: "$189.99",
  originalPrice: "$240.00",
  description: "Engineered with reactive Air Cushioning and breathable Flyknit upper for high-performance city workouts and daily street style.",
  badge: "Special Edition",
  images: [
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
  ],
  colors: [
    { name: "Crimson Red", class: "bg-[#BC2433]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function FloatingGlassCardDemo() {
  return (
    <ProductDetails
      variant="floating-card-glass"
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
    />
  );
}
```

## Bento Editorial Showcase Details

- Use `variant="bento-editorial-showcase"` features a full-bleed dark hero image backdrop with compact buy panel.

```tsx
import { ProductDetails } from "@/components/custom/blocks/ProductDetailsBlock";

const product = {
  title: "Nike Air Max Pulse 2026",
  price: "$189.99",
  originalPrice: "$240.00",
  description: "Engineered with reactive Air Cushioning and breathable Flyknit upper for high-performance city workouts and daily street style.",
  badge: "Special Edition",
  images: [
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
  ],
  colors: [
    { name: "Crimson Red", class: "bg-[#BC2433]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", bgClass: "bg-primary/10 border-primary/20", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function BentoShowcaseDemo() {
  return (
    <ProductDetails
      variant="bento-editorial-showcase"
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
    />
  );
}
```

## About Shadcn Product Details

**What it is.** A product details section with four layouts chosen by `variant`: `color-sync-gallery`, `modern-split-gallery`, `floating-card-glass` and `bento-editorial-showcase`. Each shows a title, price, rating, description, colour and size pickers and a gallery that follows the chosen colourway. `zoomMode` switches the image zoom between `inner` and `side`.

**How it is built.** Plain React and CSS with theme tokens and `lucide-react` icons, and no animation library. Content comes from props such as `images`, `colors`, `sizes`, `price` and `originalPrice`, and it ships placeholder shoes so the first render is complete.

**When to use it.** Use it as the main block of a product page in a store. Pick `modern-split-gallery` for a classic image-and-details page, `floating-card-glass` over a photo, and `bento-editorial-showcase` for a fashion or sneaker launch.

## For AI agents

**When to use**

- The product page of an online store with a gallery, colours and sizes
- A product launch page with a bold editorial layout

**When not to use**

- A grid of many products: use [Platform Grid](https://avaraui.com/docs/reactjs/platform-grid) or [Card](https://avaraui.com/docs/reactjs/card)
- A shopping cart: use [Cart](https://avaraui.com/docs/reactjs/cart)

**Agent notes**

- Import `{ ProductDetails }` from `@/components/custom/blocks/ProductDetailsBlock`. It is one registry item; pick the layout with `variant` and ask the user which one first.
- Pass `images` as URLs and `colors` as `ProductColor[]` so the gallery can follow the colourway; `sizes` is a string array.
- The block renders plain `<img>` elements. It has no checkout logic, so wire the button yourself.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/product-details

**When to use it.** An e-commerce product page section. Four layouts, each with its own structure: two gallery-led layouts, a floating glass card and a full-bleed editorial showcase.

**Gotchas:**

- All four are layouts of the one `product-details` item: install it once and set `variant` from the index.

### The 4 variants

1. **Colour swatch synced gallery** (`color-sync-gallery`): Choosing a colour swatch updates the main product image, with no sliders or thumbnails; inner or side HD zoom.
   - Live: https://avaraui.com/view/product-details/color-sync-gallery
   - Best for: products sold in several colourways, where each colour has its own photo
   - Avoid if: your product comes in one colour
   - Traits: colour swatches, image follows the swatch, inner or side-portal zoom
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"color-sync-gallery"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#color-swatch-synced-image-gallery-details
2. **Modern split gallery slider** (`modern-split-gallery`): A split layout with arrows floating over the main image, colourways, a stock-urgency bar and spec tabs.
   - Live: https://avaraui.com/view/product-details/modern-split-gallery
   - Best for: a conventional product page with several photos, stock urgency and a specs section
   - Avoid if: you have a single product photo
   - Traits: floating slider arrows, colourways, stock urgency bar, spec tabs
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"modern-split-gallery"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#modern-split-gallery-slider-details
3. **Floating glassmorphism card** (`floating-card-glass`): A clean floating glass card with shoe-size pills and express shipping.
   - Live: https://avaraui.com/view/product-details/floating-card-glass
   - Best for: footwear and apparel, where picking a size is the main action
   - Avoid if: your product has no sizes; you need a gallery of many photos
   - Traits: floating glass card, US shoe-size pills, express shipping
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"floating-card-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#floating-glassmorphism-card-details
4. **Bento editorial showcase** (`bento-editorial-showcase`): A full-bleed dark hero image behind a compact buy panel, laid out as an editorial bento.
   - Live: https://avaraui.com/view/product-details/bento-editorial-showcase
   - Best for: a hero product with one standout photograph
   - Avoid if: you only have small or low-resolution product images
   - Traits: full-bleed dark hero image, compact buy panel, editorial bento
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"bento-editorial-showcase"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#bento-editorial-showcase-details

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"color-sync-gallery" \| "modern-split-gallery" \| "floating-card-glass" \| "bento-editorial-showcase"` | `"color-sync-gallery"` | Selects layout architecture from the 4 available variants: `"color-sync-gallery"`, `"modern-split-gallery"`, `"floating-card-glass"`, or `"bento-editorial-showcase"`. |
| `zoomMode` | `"inner" \| "side"` | `"inner"` | Controls HD image zoom mode for 1st variant (`color-sync-gallery`). `"inner"` magnifies directly within the hero frame; `"side"` projects a 2.8x HD lens window to the right of the image on hover. |
| `title` | `string` | `"Nike Air Max Pulse 2026"` | Main product title heading displayed across all variants. |
| `price` | `string` | `"$189.99"` | Current product retail or discounted selling price string. |
| `originalPrice` | `string` | `"$240.00"` | Original list price string displayed with line-through styling to show savings. |
| `description` | `string` | `"Engineered with reactive Air Cushioning..."` | Short description or marketing bio summary text. |
| `badge` | `string` | `"Special Edition"` | Promotional badge label text (e.g. `"Special Edition"`, `"20% OFF"`, `"Best Seller"`). |
| `rating` | `number` | `4.9` | Product review score out of 5 stars (renders filled yellow star icons). |
| `reviewsCount` | `number` | `284` | Total count of verified customer reviews. |
| `images` | `string[]` | `DEFAULT_IMAGES` | Array of high-resolution product image URLs for image slider arrows, thumbnail galleries, and colorway syncing. |
| `colors` | `ProductColor[]` | `DEFAULT_COLORS` | Array of colorway objects (containing `name`, `class`, `bgClass`, `image`). Selecting a color swatch dynamically updates active state and swaps main preview image in `"color-sync-gallery"`. |
| `sizes` | `string[]` | `DEFAULT_SIZES` | Array of shoe or apparel size strings (e.g. `["US 8", "US 9", "US 10", "US 11", "US 12"]`) for size picker grids. |
| `className` | `string` | `""` | Custom Tailwind CSS class overrides applied to wrapper container section. |

## Works with other components

- Pair with [Cart](https://avaraui.com/docs/reactjs/cart) so the add-to-cart button leads somewhere.
- Add the [Review Section](https://avaraui.com/docs/reactjs/reviews) underneath for social proof.
- Use [Navbar](https://avaraui.com/docs/reactjs/navbar) with its `ecommerce-mega-nav` design above it for a full store.

## Which product layout should I pick?

Use `modern-split-gallery` for a plain image slider beside the details, `color-sync-gallery` when each colour has its own photo, `floating-card-glass` for a glass card over imagery and `bento-editorial-showcase` for a bento launch page. All four are the one `product-details` item.

## How do colours and images stay in sync?

Pass `colors` and `images` together. Choosing a colour in the picker selects the matching photo in the gallery.

## What does zoomMode do?

`zoomMode="inner"` zooms inside the image; `"side"` shows the zoomed view beside it.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*` and uses plain `<img>` elements, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/product-details
