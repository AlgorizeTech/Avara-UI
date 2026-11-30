"use client";

import { useState, type CSSProperties } from "react";
import {
  CartBlock,
  CartColor,
  CartItem,
  CartType,
} from "@/components/custom/blocks/CartBlock";
import { getButtonThemeStyle } from "@/components/custom/blocks/button-theme";
import { PlusIcon } from "@/components/custom/ui/animated-icons";

// The cart ships no sample data. These are the shop's products: the cart is
// seeded with a few of them and every card below adds one more through `items`
// and `onItemsChange`. Photos are the product-details shoes.
const photo = (path: string) =>
  `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_400,c_limit/${path}`;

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

// The picker on "Default" keeps the buttons black with white text, flipped in
// dark mode. Picking a swatch recolours them, the same as Action Buttons.
const MONO_STYLE = {
  "--primary": "var(--foreground)",
  "--primary-foreground": "var(--background)",
  "--ring": "var(--foreground)",
} as CSSProperties;

export default function CartDemo({
  type = "drawer",
  color = "primary",
}: {
  type?: CartType;
  color?: CartColor | string;
}) {
  const [items, setItems] = useState<CartItem[]>(initialCart);
  const isDefault = color === "primary" || color === "default";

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
      type={type}
      color={isDefault ? "default" : "primary"}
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
              aria-label={`Add ${product.name} to cart`}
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
    <div className="w-full" style={isDefault ? MONO_STYLE : getButtonThemeStyle(color)}>
      <div
        className={`mx-auto w-full rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent ${
          type === "page" ? "max-w-6xl" : "min-h-[600px] max-w-3xl"
        }`}
      >
        {type === "page" ? (
          <div className="flex flex-col gap-8">
            {cart}
            <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">{shelf}</div>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-foreground">Store</h2>
              <div className="shrink-0">{cart}</div>
            </div>
            {shelf}
          </div>
        )}
      </div>
    </div>
  );
}
