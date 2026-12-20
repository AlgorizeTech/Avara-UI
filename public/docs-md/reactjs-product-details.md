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
npx shadcn@latest add https://avaraui.com/r/product-details-pro.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/product-details-pro
```

## Color Swatch Synced Gallery (Pro)

- Use `variant="color-sync-gallery"` a colour swatch swaps the photo, with a stock bar, sliding size pill and live delivery dates.
- Use `zoomMode="inner" | "side"` zoom inside the frame or in a window beside it.

```tsx
import { ProductDetailsPro } from "@/components/custom/blocks/ProductDetailsProBlock";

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
    { name: "Crimson Red", class: "bg-[#BC2433]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function ProColorSyncDemo() {
  return (
    <ProductDetailsPro
      variant="color-sync-gallery"
      zoomMode="inner"
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
      soldOutSizes={["US 12"]}
      stock={4}
      onAddToBag={(item) => console.log("Added to bag", item)}
    />
  );
}
```

## Modern Split Gallery Slider (Pro)

- Use `variant="modern-split-gallery"` a swipeable slider with arrows, dots and a counter, beside one buy tray, with a bought-together offer, specs, reviews, Q&A and related products below.

```tsx
import { ProductDetailsPro } from "@/components/custom/blocks/ProductDetailsProBlock";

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
    { name: "Crimson Red", class: "bg-[#BC2433]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function ProSplitGalleryDemo() {
  return (
    <ProductDetailsPro
      variant="modern-split-gallery"
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
      soldOutSizes={["US 12"]}
      stock={4}
      onAddToBag={(item) => console.log("Added to bag", item)}
    />
  );
}
```

## Floating Card (Pro)

- Use `variant="floating-card-glass"` gallery, thumbnails and buy options in one floating tray.

```tsx
import { ProductDetailsPro } from "@/components/custom/blocks/ProductDetailsProBlock";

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
    { name: "Crimson Red", class: "bg-[#BC2433]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function ProFloatingCardDemo() {
  return (
    <ProductDetailsPro
      variant="floating-card-glass"
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
      soldOutSizes={["US 12"]}
      stock={4}
      onAddToBag={(item) => console.log("Added to bag", item)}
    />
  );
}
```

## Bento Editorial Showcase (Pro)

- Use `variant="bento-editorial-showcase"` a full-bleed hero photo with the story over it, and a compact buy tray beside it.

```tsx
import { ProductDetailsPro } from "@/components/custom/blocks/ProductDetailsProBlock";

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
    { name: "Crimson Red", class: "bg-[#BC2433]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg" },
    { name: "Vibrant Purple", class: "bg-[#4A2C81]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg" },
    { name: "Cobalt Blue", class: "bg-[#0A53B8]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg" },
    { name: "Baby Pink", class: "bg-[#E4ADB2]", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg" },
  ],
  sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
};

export default function ProBentoDemo() {
  return (
    <ProductDetailsPro
      variant="bento-editorial-showcase"
      title={product.title}
      price={product.price}
      originalPrice={product.originalPrice}
      description={product.description}
      badge={product.badge}
      images={product.images}
      colors={product.colors}
      sizes={product.sizes}
      soldOutSizes={["US 12"]}
      stock={4}
      onAddToBag={(item) => console.log("Added to bag", item)}
    />
  );
}
```

## About Shadcn Product Details

**What it is.** A product details section with four layouts chosen by `variant`: `color-sync-gallery`, `modern-split-gallery`, `floating-card-glass` and `bento-editorial-showcase`. Each shows a title, price, rating, description, colour and size pickers and a gallery that follows the chosen colourway. `zoomMode` switches the image zoom between `inner` and `side`.

**How it is built.** Plain React and CSS with theme tokens and `lucide-react` icons, and no animation library. Content comes from props such as `images`, `colors`, `sizes`, `price` and `originalPrice`, and it ships placeholder shoes so the first render is complete.

**The Pro item.** `product-details-pro` is the same four layouts rebuilt as a separate registry item: soft shadows instead of borders, photos that blur between each other, a swipe gallery, a sliding size pill, savings and delivery dates worked out for you, a stock bar, a sticky buy bar on phones, and on `modern-split-gallery` the store sections under the product: bought together, specs, reviews with a rating breakdown, Q&A and related products. It adds `soldOutSizes`, `stock`, `specs`, `reviews`, `breakdown`, `bundle`, `related`, `questions` and `onAddToBag`, and installs with `ui-animated-icons`.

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
- For the richer page install `product-details-pro` and import `{ ProductDetailsPro }` from `@/components/custom/blocks/ProductDetailsProBlock`; it takes the same `variant` values and props, plus `stock`, `soldOutSizes`, `specs`, `reviews` and `onAddToBag`. Ask the user which item they want.
- The block renders plain `<img>` elements. The Add to cart button feeds a built-in cart (the bag at the top right); listen with `onAddToCart` and send the order to your own checkout.

**Ask before you pick.** This page has 8 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 8 options as live previews: https://avaraui.com/view/product-details

**When to use it.** An e-commerce product page section. Four layouts in two items (classic and Pro), each with its own structure: two gallery-led layouts, a floating glass card and a full-bleed editorial showcase.

**Gotchas:**

- The first four are layouts of the one `product-details` item; the four `pro-` ones are layouts of `product-details-pro`, a separate item with the same `variant` values. Install only the item the user picks, and set `variant` from the index.

### The 8 variants

1. **Colour swatch synced gallery** (`color-sync-gallery`): Choosing a colour swatch updates the main product image, with no sliders or thumbnails; inner or side HD zoom.
   - Live: https://avaraui.com/view/product-details/color-sync-gallery
   - Best for: products sold in several colourways, where each colour has its own photo
   - Avoid if: your product comes in one colour
   - Traits: colour swatches, image follows the swatch, inner or side-portal zoom
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"color-sync-gallery"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#color-swatch-synced-image-gallery-details
2. **Modern split gallery slider** (`modern-split-gallery`): A thumbnail rail beside a big photo with arrows and a counter, and a sticky buy column with delivery notes.
   - Live: https://avaraui.com/view/product-details/modern-split-gallery
   - Best for: a conventional product page with several photos, stock urgency and a specs section
   - Avoid if: you have a single product photo
   - Traits: thumbnail rail, slider arrows and counter, sticky buy column, delivery notes
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"modern-split-gallery"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#modern-split-gallery-slider-details
3. **Floating glassmorphism card** (`floating-card-glass`): One compact card with the photo and the buy options side by side, and thumbnails floating over the photo.
   - Live: https://avaraui.com/view/product-details/floating-card-glass
   - Best for: footwear and apparel, where picking a size is the main action
   - Avoid if: your product has no sizes; you need a gallery of many photos
   - Traits: single card, floating thumbnails, size pills
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"floating-card-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#floating-glassmorphism-card-details
4. **Bento editorial showcase** (`bento-editorial-showcase`): A full-bleed hero photo with the story over it, a column of buy tiles beside it and a thumbnail strip below.
   - Live: https://avaraui.com/view/product-details/bento-editorial-showcase
   - Best for: a hero product with one standout photograph
   - Avoid if: you only have small or low-resolution product images
   - Traits: full-bleed hero, buy tiles, thumbnail strip
   - Install: `npx shadcn@latest add @avara-ui/product-details`
   - Set these props: `{"variant":"bento-editorial-showcase"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#bento-editorial-showcase-details
5. **Pro colour swatch gallery** (`pro-color-sync-gallery`): The colour-synced gallery rebuilt as a calm, shadow-lit page with live savings, stock bar and a reviews breakdown.
   - Live: https://avaraui.com/view/product-details/pro-color-sync-gallery
   - Best for: a store that wants the most complete, conversion-first product page
   - Avoid if: your product comes in one colour
   - Traits: image follows the swatch, sliding size pill, stock bar, sticky buy bar on phones
   - Install: `npx shadcn@latest add @avara-ui/product-details-pro`
   - Set these props: `{"variant":"color-sync-gallery","zoomMode":"inner"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#color-swatch-synced-gallery-pro
6. **Pro split gallery slider** (`pro-modern-split-gallery`): The split gallery with a swipeable, blur-crossfading slider and a full buy panel in one soft tray.
   - Live: https://avaraui.com/view/product-details/pro-modern-split-gallery
   - Best for: a conventional product page with several photos
   - Avoid if: you have a single product photo
   - Traits: swipe and arrow slider, dots and counter, spec, shipping and review tabs
   - Install: `npx shadcn@latest add @avara-ui/product-details-pro`
   - Set these props: `{"variant":"modern-split-gallery"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#modern-split-gallery-slider-pro
7. **Pro floating card** (`pro-floating-card-glass`): One floating tray with the gallery, thumbnails and buy options side by side.
   - Live: https://avaraui.com/view/product-details/pro-floating-card-glass
   - Best for: footwear and apparel, where picking a size is the main action
   - Avoid if: you need a long page with tabs
   - Traits: single tray, thumbnail rail, delivery estimate
   - Install: `npx shadcn@latest add @avara-ui/product-details-pro`
   - Set these props: `{"variant":"floating-card-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#floating-card-pro
8. **Pro bento editorial** (`pro-bento-editorial-showcase`): A full-bleed hero photo with the story over it, a buy tray beside it and a thumbnail strip below.
   - Live: https://avaraui.com/view/product-details/pro-bento-editorial-showcase
   - Best for: a launch page with one standout photograph
   - Avoid if: your photos are small or low resolution
   - Traits: full-bleed hero, compact buy tray, thumbnail strip
   - Install: `npx shadcn@latest add @avara-ui/product-details-pro`
   - Set these props: `{"variant":"bento-editorial-showcase"}`
   - Docs: https://avaraui.com/docs/nextjs/product-details#bento-editorial-showcase-pro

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
| `stock` | `number` | `4` | Units left, shown in the stock bar. |
| `highlights` | `string[]` | Four shoe points | Bullets in the Description tab. |
| `specs` | `ProductSpec[]` | Eight shoe specs | Rows of the Specification tab: `label` and `value`. |
| `reviews` | `ProductReview[]` | Six sample reviews | Cards of the Reviews tab: `author`, `title`, `body`, `rating`, `date`, optional `verified`. They filter by star, sort and verified buyers. |
| `breakdown` | `number[]` | `[88, 9, 2, 1, 0]` | Percent of 5, 4, 3, 2 and 1 star reviews. Each bar filters the list when clicked. |
| `onAddToCart` | `(item) => void` | none | Called with `color`, `size`, `quantity` and `total` each time the cart quantity goes up. |
| `className` | `string` | `""` | Custom Tailwind CSS class overrides applied to wrapper container section. |

### Product Details Pro

`ProductDetailsPro` takes every prop above except `colors[].bgClass`, and adds these.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `soldOutSizes` | `string[]` | `["US 12"]` | Sizes shown crossed out and not selectable. |
| `stock` | `number` | `4` | Units left. Ten or fewer shows the high-demand bar. |
| `specs` | `ProductSpec[]` | Four shoe specs | Cards in the Specs tab: `label`, `value`, optional `hint`. |
| `reviews` | `ProductReview[]` | Two sample reviews | Cards in the Reviews tab: `author`, `title`, `body`, `date`, optional `rating`. |
| `breakdown` | `number[]` | `[88, 9, 2, 1, 0]` | Percent of 5, 4, 3, 2 and 1 star reviews, for the rating bars. |
| `onAddToBag` | `(item) => void` | none | Called with `color`, `size`, `quantity`, `paymentMethod` and `total` from either buy button. |

## Works with other components

- It already includes the [Cart](https://avaraui.com/docs/reactjs/cart) and the [Add to cart button](https://avaraui.com/docs/reactjs/action-buttons); add the [Star Rating](https://avaraui.com/docs/reactjs/star-rating) elsewhere for the same stars.
- Add the [Review Section](https://avaraui.com/docs/reactjs/reviews) underneath for social proof.
- Use [Navbar](https://avaraui.com/docs/reactjs/navbar) above it for a full store.

## Which product layout should I pick?

Use `modern-split-gallery` for a plain image slider beside the details, `color-sync-gallery` when each colour has its own photo, `floating-card-glass` for a glass card over imagery and `bento-editorial-showcase` for a bento launch page. All four are the one `product-details` item.

## How do colours and images stay in sync?

Pass `colors` and `images` together. Choosing a colour in the picker selects the matching photo in the gallery.

## What does zoomMode do?

`zoomMode="inner"` zooms inside the image; `"side"` shows the zoomed view beside it.

## What does the Pro item work out for me?

From `price` and `originalPrice` it shows the saving and the percentage off, and it multiplies `price` by the quantity for the total on the button. The delivery dates are three to five days from today.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*` and uses plain `<img>` elements, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/product-details
