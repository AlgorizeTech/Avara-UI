---
title: "Shadcn Shopping Cart"
description: "A shopping cart for online stores in three layouts: a slide-out drawer, a modal and a full cart page. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/cart
---

# Shadcn Shopping Cart

A shopping cart with soft item cards, quantity steppers, checkbox selection and drawer, modal and page layouts.

The preview below is a small shop: press **Add to cart** on a product and it lands in the cart as a new row, or bumps the quantity if it is already there. The buttons use the theme primary by default, and the colour picker recolours them the same way it does on Action Buttons.

One `type` prop switches the whole presentation — the cart state, quantity steppers and subtotal math are identical in all three. Leave the first two previews alone for a moment and the bag trigger tilts and rings to invite the click; press it and it squashes, springs back and pushes a ripple out as the panel arrives. Every one of those tweens is skipped under `prefers-reduced-motion: reduce`.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/cart.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/cart
```

## Drawer

Wait a beat and the bag nudges itself; click it to play the press and the slide-in.

- `type="drawer"` is the default — the panel slides in from the right edge over a blurred overlay.
- `initialItems` seeds the cart from the parent. The component ships no sample data — without it you get the empty state. Each item is `{ id, name, price, quantity, size?, color?, swatch?, image?, gradient? }`.
- `items` hands the cart to the parent, with `onItemsChange`. An "Add to cart" button anywhere on the page feeds the cart by updating that list.
- `color` themes the primary buttons, focus rings, badges and icons. The default is your theme's primary colour. Takes `primary` (the same), `indigo`, `rose`, `emerald`, `zinc` or a hex.

```tsx
"use client";

import { useState } from "react";
import {
  CartBlock,
  type CartItem,
} from "@/components/custom/blocks/CartBlock";
import { PlusIcon } from "@/components/custom/ui/animated-icons";

const photo = (path: string) =>
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400,c_limit/" + path;

type Product = Omit<CartItem, "quantity">;

const products: Product[] = [
  {
    id: "crimson-runner",
    name: "Crimson Runner",
    price: 129,
    size: "42",
    color: "Crimson Red",
    swatch: "#BC2433",
    image: photo("v1790516400/red-shows-1790516403807.jpg"),
  },
  {
    id: "violet-court",
    name: "Violet Court",
    price: 119,
    size: "41",
    color: "Vibrant Purple",
    swatch: "#4A2C81",
    image: photo("v1790516403/purple-shows-1790516403806.jpg"),
  },
  {
    id: "cobalt-trainer",
    name: "Cobalt Trainer",
    price: 139,
    size: "43",
    color: "Cobalt Blue",
    swatch: "#0A53B8",
    image: photo("v1790516399/blue-shows-1790516403806.jpg"),
  },
  {
    id: "blush-slip-on",
    name: "Blush Slip-On",
    price: 99,
    size: "40",
    color: "Baby Pink",
    swatch: "#E4ADB2",
    image: photo("v1790516397/baby-pink-shows-1790516403806.jpg"),
  },
];

const initialCart: CartItem[] = [
  { ...products[0], quantity: 1 },
  { ...products[1], quantity: 2 },
];

export default function DrawerCart() {
  const [items, setItems] = useState<CartItem[]>(initialCart);

  const addToCart = (product: Product) =>
    setItems((current) =>
      current.some((item) => item.id === product.id)
        ? current.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...current, { ...product, quantity: 1 }],
    );

  const cart = (
    <CartBlock
      type="drawer"
      color="primary"
      items={items}
      onItemsChange={setItems}
    />
  );

  const shelf = (
    <section aria-label="Shop" className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Shop the drop</h3>
        <p className="text-sm text-muted-foreground">
          Add a pair and watch it land in the cart.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col gap-3 rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="aspect-square w-full rounded-[1.25rem] bg-[#F7F7F6] object-cover dark:bg-background/50"
            />
            <div className="px-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {product.name}
              </p>
              <p className="text-xs text-muted-foreground">${product.price.toFixed(2)}</p>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product)}
              aria-label={"Add " + product.name + " to cart"}
              className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-medium text-primary-foreground [transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),scale_200ms_cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <PlusIcon size={14} strokeWidth={2.5} />
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8 min-h-[600px] max-w-3xl">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-foreground">Store</h2>
            <div className="shrink-0">{cart}</div>
          </div>
          {shelf}
        </div>
      </div>
    </div>
  );
}
```

## Modal

- Set `type="modal"` to centre the same panel and scale it in instead of sliding. Trigger and state are unchanged.

```tsx
"use client";

import { useState } from "react";
import {
  CartBlock,
  type CartItem,
} from "@/components/custom/blocks/CartBlock";
import { PlusIcon } from "@/components/custom/ui/animated-icons";

const photo = (path: string) =>
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400,c_limit/" + path;

type Product = Omit<CartItem, "quantity">;

const products: Product[] = [
  {
    id: "crimson-runner",
    name: "Crimson Runner",
    price: 129,
    size: "42",
    color: "Crimson Red",
    swatch: "#BC2433",
    image: photo("v1790516400/red-shows-1790516403807.jpg"),
  },
  {
    id: "violet-court",
    name: "Violet Court",
    price: 119,
    size: "41",
    color: "Vibrant Purple",
    swatch: "#4A2C81",
    image: photo("v1790516403/purple-shows-1790516403806.jpg"),
  },
  {
    id: "cobalt-trainer",
    name: "Cobalt Trainer",
    price: 139,
    size: "43",
    color: "Cobalt Blue",
    swatch: "#0A53B8",
    image: photo("v1790516399/blue-shows-1790516403806.jpg"),
  },
  {
    id: "blush-slip-on",
    name: "Blush Slip-On",
    price: 99,
    size: "40",
    color: "Baby Pink",
    swatch: "#E4ADB2",
    image: photo("v1790516397/baby-pink-shows-1790516403806.jpg"),
  },
];

const initialCart: CartItem[] = [
  { ...products[0], quantity: 1 },
  { ...products[1], quantity: 2 },
];

export default function ModalCart() {
  const [items, setItems] = useState<CartItem[]>(initialCart);

  const addToCart = (product: Product) =>
    setItems((current) =>
      current.some((item) => item.id === product.id)
        ? current.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...current, { ...product, quantity: 1 }],
    );

  const cart = (
    <CartBlock
      type="modal"
      color="primary"
      items={items}
      onItemsChange={setItems}
    />
  );

  const shelf = (
    <section aria-label="Shop" className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Shop the drop</h3>
        <p className="text-sm text-muted-foreground">
          Add a pair and watch it land in the cart.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col gap-3 rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="aspect-square w-full rounded-[1.25rem] bg-[#F7F7F6] object-cover dark:bg-background/50"
            />
            <div className="px-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {product.name}
              </p>
              <p className="text-xs text-muted-foreground">${product.price.toFixed(2)}</p>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product)}
              aria-label={"Add " + product.name + " to cart"}
              className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-medium text-primary-foreground [transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),scale_200ms_cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <PlusIcon size={14} strokeWidth={2.5} />
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8 min-h-[600px] max-w-3xl">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-foreground">Store</h2>
            <div className="shrink-0">{cart}</div>
          </div>
          {shelf}
        </div>
      </div>
    </div>
  );
}
```

## Page

- Set `type="page"` to drop the trigger and overlay entirely and render the items beside a sticky order summary — sized for a dedicated `/cart` route.

```tsx
"use client";

import { useState } from "react";
import {
  CartBlock,
  type CartItem,
} from "@/components/custom/blocks/CartBlock";
import { PlusIcon } from "@/components/custom/ui/animated-icons";

const photo = (path: string) =>
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400,c_limit/" + path;

type Product = Omit<CartItem, "quantity">;

const products: Product[] = [
  {
    id: "crimson-runner",
    name: "Crimson Runner",
    price: 129,
    size: "42",
    color: "Crimson Red",
    swatch: "#BC2433",
    image: photo("v1790516400/red-shows-1790516403807.jpg"),
  },
  {
    id: "violet-court",
    name: "Violet Court",
    price: 119,
    size: "41",
    color: "Vibrant Purple",
    swatch: "#4A2C81",
    image: photo("v1790516403/purple-shows-1790516403806.jpg"),
  },
  {
    id: "cobalt-trainer",
    name: "Cobalt Trainer",
    price: 139,
    size: "43",
    color: "Cobalt Blue",
    swatch: "#0A53B8",
    image: photo("v1790516399/blue-shows-1790516403806.jpg"),
  },
  {
    id: "blush-slip-on",
    name: "Blush Slip-On",
    price: 99,
    size: "40",
    color: "Baby Pink",
    swatch: "#E4ADB2",
    image: photo("v1790516397/baby-pink-shows-1790516403806.jpg"),
  },
];

const initialCart: CartItem[] = [
  { ...products[0], quantity: 1 },
  { ...products[1], quantity: 2 },
];

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(initialCart);

  const addToCart = (product: Product) =>
    setItems((current) =>
      current.some((item) => item.id === product.id)
        ? current.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...current, { ...product, quantity: 1 }],
    );

  const cart = (
    <CartBlock
      type="page"
      color="primary"
      items={items}
      onItemsChange={setItems}
    />
  );

  const shelf = (
    <section aria-label="Shop" className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Shop the drop</h3>
        <p className="text-sm text-muted-foreground">
          Add a pair and watch it land in the cart.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col gap-3 rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="aspect-square w-full rounded-[1.25rem] bg-[#F7F7F6] object-cover dark:bg-background/50"
            />
            <div className="px-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {product.name}
              </p>
              <p className="text-xs text-muted-foreground">${product.price.toFixed(2)}</p>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product)}
              aria-label={"Add " + product.name + " to cart"}
              className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-medium text-primary-foreground [transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),scale_200ms_cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <PlusIcon size={14} strokeWidth={2.5} />
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8 max-w-6xl">
        <div className="flex flex-col gap-8">
          {cart}
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">{shelf}</div>
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Shopping Cart

**What it is.** **Shadcn Shopping Cart** (`CartBlock`) is an e-commerce cart component with built-in quantity controls, item removal, live subtotal math, and three layouts: `"drawer"`, `"modal"`, and `"page"`.

**How it is built.** Switching `type` changes only the presentation (right-edge slide-in drawer, centered modal, or full `/cart` page with an order summary column) while preserving identical item state, selection and subtotal calculations. The motion uses the Web Animations API, so there is no animation library, and the icons come from the bundled animated icon set. Item cards are lit by shadow and tone rather than borders, and content blurs in top to bottom when a cart opens. The trigger's nudge, press and ripple tweens are skipped under `prefers-reduced-motion: reduce`.

**When to use it.** Use it for online storefronts, SaaS checkout drawers, digital marketplace carts, and dedicated `/cart` routes.

## For AI agents

**When to use**

- Online storefronts, SaaS checkout drawers
- Digital marketplace carts, dedicated `/cart` routes

**When not to use**

- A printable billing document: use [Invoice](https://avaraui.com/docs/nextjs/invoice)
- Booking a date, time or seat: use [Booking Card](https://avaraui.com/docs/nextjs/booking-card)

**Agent notes**

- `CartBlock` accepts `type` (`"drawer" | "modal" | "page"`), `initialItems` (`CartItem[]`), `items` and `onItemsChange` (for a parent-owned cart), and `color`. It has no `onCheckout` or `className` prop.
- To add a product from another component, keep the list in your own state, pass it as `items`, and update it from your Add to cart button and from `onItemsChange`.
- Ships no hardcoded sample data; omitting `initialItems` renders the empty cart state.
- `initialItems` is read once on mount. Later changes to it do not update the cart. Use `items` when the parent needs to change the cart after mount.
- The default `color` uses the theme primary; `"primary"` is the same.
- Each `CartItem` needs `id`, `name`, `price` (a number) and `quantity`. `image` is a product photo URL; without it the tile shows `gradient`, a Tailwind gradient class string such as `"from-zinc-700 to-black"`. `swatch` is the CSS colour of the dot beside `color`.
- Every row starts checked. The summary adds up only the checked rows, and the checkout button disables when none are checked.
- `type="page"` drops the floating bag trigger and renders items beside an order summary.
- The minus button stops at quantity 1; the trash button removes the item and "Delete all" empties the cart.
- The "Proceed to Checkout" button has no handler, and the `$` currency symbol is fixed in the file.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initialItems` | `CartItem[]` | `[]` | The items the cart starts with, supplied by the parent and read once on mount. The installed component contains no sample data, so a `CartBlock` without this prop renders its empty state. Each item is `id`, `name`, `price`, `quantity`, and optional `size`, `color`, `swatch` (the colour dot), `image` (a product photo) and `gradient` (the tile when there is no photo). Quantity, selection and removal are then handled internally. |
| `items` | `CartItem[]` | `undefined` | Puts the parent in charge of the list. Pass it with `onItemsChange` and add rows by updating it. Without it the cart owns its items, seeded once from `initialItems`. |
| `onItemsChange` | `(items: CartItem[]) => void` | `undefined` | Called with the new list after a quantity change, a removal or Delete all. |
| `type` | `"drawer" \| "modal" \| "page"` | `"drawer"` | Determines the structural layout and animation style of the cart. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"default"` | Applies global color themes to the primary buttons, focus rings, badges, and icons. The default is your theme colour; `"primary"` is the same. Accepts preset theme names or valid custom hex codes (e.g. `"#00FF00"`). |

## Works with other components

- Pair `CartBlock` with [Counter](https://avaraui.com/docs/nextjs/counter) for product page quantity pickers and [Invoice](https://avaraui.com/docs/nextjs/invoice) for post-checkout receipts.
- Use the `AddToCart` button from [Action Buttons](https://avaraui.com/docs/nextjs/action-buttons), or the `onAddToCart` callback on a [ProductCard](https://avaraui.com/docs/nextjs/card), as the control that feeds your cart state.
- Use [Booking Card](https://avaraui.com/docs/nextjs/booking-card) for reservation summaries.

## What happens if `initialItems` is omitted?

`CartBlock` ships no sample data. With `initialItems` omitted or empty, the drawer, modal or page shows "Your cart is empty." and hides the order summary. The prop is read once when the component mounts, so passing a new array later does not refill the cart.

## How do I render a dedicated `/cart` page instead of a drawer?

Pass `type="page"`. It drops the bag trigger and the overlay and renders a "Cart" heading, the item list and a sticky order summary column directly in the page flow, inside a container no wider than `max-w-5xl`. The item state and quantity controls behave the same as in the drawer.

## How do I read the cart contents or add a product from outside?

Pass `items` and `onItemsChange`. The cart then renders the list you give it and reports every quantity change, removal and Delete all, so an Add to cart button elsewhere on the page can add a row by updating the same list. The "Proceed to Checkout" button has no handler, so edit the installed file to call your own checkout.

## Can CartBlock show a currency other than dollars or add tax?

Not through props. The `$` sign and `toFixed(2)` formatting live in one `money` helper, shipping reads "Calculated at checkout", and the total equals the subtotal of the checked rows. For another currency, swap that helper for your own formatter, such as `Intl.NumberFormat`, and add a tax row to `Summary`.

## How do I close the CartBlock drawer, and is it accessible?

Press Escape, click the dimmed overlay, use the close button in the header, or click the bag again. The bag has `aria-expanded` and a label such as "Open cart, 3 items". Focus moves to the close button when the panel opens and back to the bag when it closes. The panel is not marked as a dialog and does not trap focus, so add `role="dialog"` and a focus trap if your audit needs them.

---

Live previews and every example: https://avaraui.com/docs/nextjs/cart
