"use client";

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  BanknoteIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  HeartIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  StarIcon,
  TruckIcon,
  XIcon,
  type IconComponent,
} from "@/components/custom/ui/animated-icons";
import { AddToCart } from "@/components/custom/blocks/AddToCartButtonBlock";
import { CartBlock, type CartItem } from "@/components/custom/blocks/CartBlock";
import { StarRating } from "@/components/custom/blocks/StarRatingBlock";
import { Tabs } from "@/components/custom/blocks/Tabs";

/* -------------------------------------------------------------------------- */
/* Types and sample data                                                      */
/* -------------------------------------------------------------------------- */

export interface ProductColor {
  name: string;
  /** Tailwind background class of the swatch, e.g. `bg-[#BC2433]`. */
  class: string;
  bgClass?: string;
  image?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  author: string;
  title: string;
  body: string;
  /** 1 to 5. */
  rating: number;
  /** Shown as written, e.g. `3 days ago`. */
  date: string;
  verified?: boolean;
  /** Higher sorts first under "Most recent". Defaults to the list order. */
  helpful?: number;
}

export interface AddedItem {
  color: string;
  size: string;
  quantity: number;
  total: string;
}

export const DEFAULT_IMAGES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
];

export const DEFAULT_COLORS: ProductColor[] = [
  { name: "Crimson Red", class: "bg-[#BC2433]", image: DEFAULT_IMAGES[0] },
  { name: "Vibrant Purple", class: "bg-[#4A2C81]", image: DEFAULT_IMAGES[1] },
  { name: "Cobalt Blue", class: "bg-[#0A53B8]", image: DEFAULT_IMAGES[2] },
  { name: "Baby Pink", class: "bg-[#E4ADB2]", image: DEFAULT_IMAGES[3] },
];

export const DEFAULT_SIZES = ["US 8", "US 9", "US 10", "US 11", "US 12"];

export const DEFAULT_HIGHLIGHTS = [
  "Reactive Air cushioning in the heel absorbs impact and returns energy.",
  "Breathable Flyknit upper that moves with your foot.",
  "Durable rubber outsole with a deep tread for city pavement.",
  "Padded collar and pull tab for an easy, locked-in fit.",
];

export const DEFAULT_SPECS: ProductSpec[] = [
  { label: "Upper", value: "Breathable Flyknit mesh" },
  { label: "Midsole", value: "Max Air 270 cushioning" },
  { label: "Outsole", value: "Durable rubber tread" },
  { label: "Weight", value: "310 g (US 10)" },
  { label: "Drop", value: "10 mm" },
  { label: "Closure", value: "Lace-up" },
  { label: "Use", value: "Road, city and daily wear" },
  { label: "Care", value: "Wipe clean, air dry" },
];

export const DEFAULT_REVIEWS: ProductReview[] = [
  { author: "Marcus Lane", title: "Best running shoes I have owned", body: "The air cushioning makes walking all day effortless. The Flyknit upper feels breathable and light from the first wear.", rating: 5, date: "2 days ago", verified: true, helpful: 24 },
  { author: "Sarah Kim", title: "True to size and premium quality", body: "Fast shipping and it fits perfectly out of the box. The colourway looks even better in real life.", rating: 5, date: "1 week ago", verified: true, helpful: 18 },
  { author: "Ali Tufan", title: "Great daily trainer", body: "Comfortable for 10 km runs and still looks sharp with jeans. The heel lockdown could be a touch firmer.", rating: 4, date: "2 weeks ago", verified: true, helpful: 9 },
  { author: "Priya Nair", title: "Runs slightly narrow", body: "Lovely cushioning, but I had to go up half a size. Exchange was quick and free.", rating: 4, date: "3 weeks ago", verified: false, helpful: 6 },
  { author: "Tom Becker", title: "Good, not perfect", body: "Looks great and feels light. The laces came loose twice on my first run, so I swapped them.", rating: 3, date: "1 month ago", verified: true, helpful: 3 },
  { author: "Jules Moreau", title: "Colour faded a little", body: "Comfort is excellent, but the red picked up scuffs quickly. Still wearing them every day.", rating: 2, date: "2 months ago", verified: false, helpful: 2 },
];

/** Share of reviews at 5, 4, 3, 2 and 1 star, in percent. */
export const DEFAULT_BREAKDOWN = [88, 9, 2, 1, 0];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const TINT = "bg-primary/10";
export const BADGE = "rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
export const SURFACE =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
export const TRAY =
  "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SETTLE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const parsePrice = (value: string) => parseFloat(value.replace(/[^0-9.]/g, "")) || 0;

export function savings(price: string, originalPrice: string) {
  const now = parsePrice(price);
  const was = parsePrice(originalPrice);
  const symbol = price.match(/^[^\d]*/)?.[0] ?? "$";
  if (was <= now || !was) return null;
  return { amount: `${symbol}${(was - now).toFixed(2)}`, percent: Math.round(((was - now) / was) * 100) };
}

const hexOf = (c: ProductColor) => c.class.match(/#([0-9a-f]{6})/i)?.[0];
const isLight = (hex?: string) => {
  if (!hex) return false;
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.7;
};

/** Photos are cropped tight on the shoe, so the stage scales up a little as the size grows. */
export const sizeScale = (sizes: string[], size: string) => 1.3 + Math.max(0, sizes.indexOf(size)) * 0.04;

/* -------------------------------------------------------------------------- */
/* Buying state: colour, size, and a real cart                                */
/* -------------------------------------------------------------------------- */

export interface BuyInput {
  title: string;
  price: string;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  onAddToCart?: (item: AddedItem) => void;
}

/** One place for what the shopper picked and what is in the cart, shared by every layout. */
export function useProductBuy({ title, price, images, colors, sizes, onAddToCart }: BuyInput) {
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState(sizes[2] ?? sizes[0] ?? "");
  const [items, setItems] = useState<CartItem[]>([]);

  const color = colors[colorIndex] ?? colors[0];
  const unit = parsePrice(price);
  const symbol = price.match(/^[^\d]*/)?.[0] ?? "$";
  const id = `${title}|${color?.name}|${size}`;
  const quantity = items.find((i) => i.id === id)?.quantity ?? 0;

  const setQuantity = (next: number) => {
    setItems((current) => {
      const rest = current.filter((i) => i.id !== id);
      if (next <= 0) return rest;
      const line: CartItem = {
        id,
        name: title,
        price: unit,
        quantity: next,
        size,
        color: color?.name,
        image: color?.image ?? images[0],
        swatch: color ? hexOf(color) : undefined,
      };
      const at = current.findIndex((i) => i.id === id);
      if (at === -1) return [...current, line];
      const copy = [...current];
      copy[at] = line;
      return copy;
    });
    if (next > quantity) {
      onAddToCart?.({ color: color?.name ?? "", size, quantity: next, total: `${symbol}${(unit * next).toFixed(2)}` });
    }
  };

  return { colorIndex, setColorIndex, color, size, setSize, items, setItems, quantity, setQuantity };
}

export type ProductBuy = ReturnType<typeof useProductBuy>;

/* -------------------------------------------------------------------------- */
/* Small parts                                                                */
/* -------------------------------------------------------------------------- */

/** A thin bar above the product: a breadcrumb on the left, the cart on the right. */
export function StoreBar({ buy, crumbs, className }: { buy: ProductBuy; crumbs: string[]; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <nav aria-label="Breadcrumb" className="min-w-0 truncate text-xs text-muted-foreground">
        {crumbs.map((c, i) => (
          <span key={c}>
            {i > 0 && <span className="mx-1.5 opacity-50">/</span>}
            <span className={i === crumbs.length - 1 ? "text-foreground" : undefined}>{c}</span>
          </span>
        ))}
      </nav>
      <div className="shrink-0 [&>div]:!w-auto">
        <CartBlock items={buy.items} onItemsChange={buy.setItems} />
      </div>
    </div>
  );
}

export function Wishlist({ className }: { className?: string }) {
  const [liked, setLiked] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
      onClick={(e) => {
        e.stopPropagation();
        setLiked(!liked);
      }}
      className={cn(
        "grid size-10 place-items-center rounded-full bg-card/90 text-foreground backdrop-blur-md cursor-pointer",
        "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-colors",
        SETTLE,
        FOCUS,
        liked && "text-rose-500",
        className,
      )}
    >
      <HeartIcon className={cn("size-[18px]", liked && "fill-rose-500")} />
    </button>
  );
}

export function Rating({ rating, count, className }: { rating: number; count: number; className?: string }) {
  return (
    <a href="#reviews" className={cn("inline-flex items-center gap-2 text-xs", className)}>
      <StarRating rating={rating} size={15} showText={false} aria-label={`${rating} out of 5`} />
      <span className="font-semibold text-foreground tabular-nums">{rating}</span>
      <span className="text-muted-foreground underline-offset-2 hover:underline">({count.toLocaleString()} reviews)</span>
    </a>
  );
}

export function PriceTag({
  price,
  originalPrice,
  size = "md",
  inverse,
}: {
  price: string;
  originalPrice: string;
  size?: "md" | "lg";
  inverse?: boolean;
}) {
  const save = savings(price, originalPrice);
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className={cn("font-semibold tracking-tight tabular-nums", size === "lg" ? "text-4xl" : "text-3xl", inverse ? "text-white" : "text-foreground")}>
        {price}
      </span>
      {save && (
        <>
          <span className={cn("text-base line-through tabular-nums", inverse ? "text-white/60" : "text-muted-foreground")}>{originalPrice}</span>
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-semibold",
              inverse ? "bg-white/20 text-white" : "bg-primary/10 text-primary",
            )}
          >
            Save {save.amount} · {save.percent}% off
          </span>
        </>
      )}
    </div>
  );
}

const toneOn = (c: ProductColor) => (isLight(hexOf(c)) ? "text-foreground" : "text-white");

export function Swatches({
  colors,
  value,
  onChange,
  shape = "round",
  className,
}: {
  colors: ProductColor[];
  value: number;
  onChange: (index: number) => void;
  shape?: "round" | "square";
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label="Colour" className={cn("flex flex-wrap gap-3", className)}>
      {colors.map((c, i) => {
        const on = value === i;
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={c.name}
            title={c.name}
            onClick={() => onChange(i)}
            className={cn(
              "grid size-9 shrink-0 place-items-center transition-[box-shadow,scale] cursor-pointer",
              SETTLE,
              FOCUS,
              shape === "round" ? "rounded-full" : "rounded-xl",
              c.class,
              on
                ? "scale-105 shadow-[0_0_0_2px_var(--card),0_0_0_4px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
                : "shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] hover:scale-105",
            )}
          >
            {on && <CheckIcon className={cn("size-4", toneOn(c))} animateOnMount />}
          </button>
        );
      })}
    </div>
  );
}

/** Sizes as buttons, never a drop-down: the choice stays visible. */
export function SizePicker({
  sizes,
  value,
  onChange,
  columns = "grid-cols-5",
  className,
}: {
  sizes: string[];
  value: string;
  onChange: (size: string) => void;
  columns?: string;
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label="Size" className={cn("grid gap-2", columns, className)}>
      {sizes.map((s) => {
        const on = value === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(s)}
            className={cn(
              "rounded-full px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer",
              SETTLE,
              FOCUS,
              on ? "bg-primary text-primary-foreground" : cn(WELL, WELL_HOVER, "text-foreground"),
            )}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}

export function Label({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
      <span className="font-semibold uppercase tracking-wider text-muted-foreground">{children}</span>
      {aside}
    </div>
  );
}

export function PaymentChoice({ className }: { className?: string }) {
  const [method, setMethod] = useState<"cod" | "online">("cod");
  const options: { id: "cod" | "online"; title: string; note: string; Icon: IconComponent }[] = [
    { id: "cod", title: "Cash on delivery", note: "Pay when it arrives", Icon: BanknoteIcon },
    { id: "online", title: "Digital or card", note: "bKash, Nagad, Visa", Icon: CreditCardIcon },
  ];
  return (
    <div role="radiogroup" aria-label="Payment method" className={cn("grid grid-cols-1 gap-2.5 sm:grid-cols-2", className)}>
      {options.map(({ id, title, note, Icon }) => {
        const on = method === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setMethod(id)}
            className={cn(
              "flex items-center gap-3 rounded-[1.25rem] p-3 text-left transition-colors cursor-pointer",
              SETTLE,
              FOCUS,
              on ? "bg-primary/10" : cn(WELL, WELL_HOVER),
            )}
          >
            <span className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-colors", SETTLE, on ? "bg-primary text-primary-foreground" : "bg-card text-foreground")}>
              <Icon className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-foreground">{title}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{note}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** The Avara add-to-cart button, wired to the cart: first press adds one, then it becomes a stepper. */
export function BuyButton({ buy, price, className }: { buy: ProductBuy; price: string; className?: string }) {
  return <AddToCart price={price} quantity={buy.quantity} onQuantityChange={buy.setQuantity} className={cn("w-full", className)} />;
}

export function Perks({ className, compact }: { className?: string; compact?: boolean }) {
  const perks: { Icon: IconComponent; title: string; note: string }[] = [
    { Icon: TruckIcon, title: "Free shipping", note: "Worldwide delivery" },
    { Icon: RotateCcwIcon, title: "30-day exchange", note: "Hassle-free returns" },
    { Icon: ShieldCheckIcon, title: "100% authentic", note: "Verified original" },
  ];
  return (
    <ul className={cn("grid grid-cols-3 gap-2", className)}>
      {perks.map(({ Icon, title, note }) => (
        <li key={title} className={cn("flex items-center gap-2.5 rounded-[1.25rem] p-3", WELL, compact && "flex-col gap-1.5 text-center")}>
          <Icon className="size-4 shrink-0 text-primary" />
          <span className="min-w-0 text-[11px] leading-tight">
            <span className="block font-semibold text-foreground">{title}</span>
            {!compact && <span className="hidden text-muted-foreground sm:block">{note}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Stock({ left, className }: { left: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-semibold", WELL, className)}>
      <span className="relative flex size-2 shrink-0">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      <span className="text-foreground">In stock, ships today</span>
      <span className="ml-auto text-primary">Only {left} left</span>
    </div>
  );
}

/** A photo on a soft tint, cropped tight and scaled with the chosen size. */
export function Photo({ src, alt, scale, className }: { src: string; alt: string; scale: number; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      style={{ scale }}
      className={cn("size-full object-cover transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", className)}
    />
  );
}

export function Thumbs({
  images,
  value,
  onChange,
  className,
  itemClassName,
}: {
  images: string[];
  value: number;
  onChange: (i: number) => void;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div className={cn("flex gap-2.5", className)}>
      {images.map((src, i) => (
        <button
          key={src}
          type="button"
          onClick={() => onChange(i)}
          aria-label={`Show photo ${i + 1}`}
          aria-current={value === i}
          className={cn(
            "relative aspect-square overflow-hidden rounded-[1.25rem] bg-primary/10 transition-[opacity,box-shadow] cursor-pointer",
            SETTLE,
            FOCUS,
            value === i
              ? "opacity-100 shadow-[0_0_0_2px_var(--card),0_0_0_4px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
              : "opacity-60 hover:opacity-100",
            itemClassName,
          )}
        >
          <img src={src} alt="" className="size-full scale-[1.3] object-cover" draggable={false} />
        </button>
      ))}
    </div>
  );
}

export function ArrowButton({ dir, onClick, className }: { dir: "prev" | "next"; onClick: () => void; className?: string }) {
  const Icon = dir === "prev" ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        "grid size-10 place-items-center rounded-full bg-card/90 text-foreground backdrop-blur-md cursor-pointer",
        "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-transform hover:scale-105",
        SETTLE,
        FOCUS,
        className,
      )}
    >
      <Icon className="size-5" />
    </button>
  );
}

/** Full-screen photo viewer. Click outside or press the button to close. */
export function Lightbox({
  images,
  index,
  onIndex,
  scale,
  onClose,
}: {
  images: string[];
  index: number;
  onIndex: (i: number) => void;
  scale: number;
  onClose: () => void;
}) {
  const step = (d: number) => onIndex((index + d + images.length) % images.length);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Product photo"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-md animate-in fade-in duration-200 sm:p-8"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <button
        type="button"
        autoFocus
        onClick={onClose}
        aria-label="Close"
        className={cn("absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-card text-foreground cursor-pointer sm:right-6 sm:top-6", SURFACE, FOCUS)}
      >
        <XIcon className="size-5" />
      </button>
      <div className="flex max-w-full flex-col items-center gap-5" onClick={(e) => e.stopPropagation()}>
        <div className="relative flex items-center">
          {images.length > 1 && <ArrowButton dir="prev" onClick={() => step(-1)} className="absolute right-[calc(100%+12px)] z-10" />}
          <div className="aspect-square w-[min(80vw,34rem)] max-h-[62vh] overflow-hidden rounded-[1.75rem] bg-primary/10 sm:aspect-[4/3] sm:max-h-[60vh]">
            <Photo src={images[index]} alt="Product photo" scale={scale} />
          </div>
          {images.length > 1 && <ArrowButton dir="next" onClick={() => step(1)} className="absolute left-[calc(100%+12px)] z-10" />}
        </div>
        {images.length > 1 && (
          <Thumbs images={images} value={index} onChange={onIndex} className="rounded-full bg-card p-2" itemClassName="size-11 rounded-full" />
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Bottom part: description, specification, reviews                           */
/* -------------------------------------------------------------------------- */

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const hue = (name: string) => [...name].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 360, 0);

type Sort = "recent" | "high" | "low";
const SORTS: { id: Sort; label: string }[] = [
  { id: "recent", label: "Most recent" },
  { id: "high", label: "Highest rated" },
  { id: "low", label: "Lowest rated" },
];

/** A row of chips with one highlight that slides to the pointer. */
function Chips<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  return (
    <div {...containerProps} role="radiogroup" aria-label={label} className="relative flex flex-wrap gap-1.5">
      <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0" />
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={String(o.id)}
            type="button"
            role="radio"
            aria-checked={on}
            data-pill
            onClick={() => onChange(o.id)}
            className={cn(
              "relative z-10 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              SETTLE,
              FOCUS,
              on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Reviews({
  rating,
  count,
  reviews,
  breakdown,
}: {
  rating: number;
  count: number;
  reviews: ProductReview[];
  breakdown: number[];
}) {
  const [star, setStar] = useState<number | null>(null);
  const [sort, setSort] = useState<Sort>("recent");
  const [verified, setVerified] = useState(false);

  const shown = useMemo(() => {
    const list = reviews
      .map((r, i) => ({ r, i }))
      .filter(({ r }) => (star === null || Math.round(r.rating) === star) && (!verified || r.verified));
    list.sort((a, b) =>
      sort === "high" ? b.r.rating - a.r.rating || a.i - b.i : sort === "low" ? a.r.rating - b.r.rating || a.i - b.i : a.i - b.i,
    );
    return list.map(({ r }) => r);
  }, [reviews, star, sort, verified]);

  const filtered = star !== null || verified;

  // The list is as tall as its first three reviews. Collapsed, the third fades out
  // under a Show more button; expanded, it scrolls inside that same height.
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return setLimit(null);
    const measure = () => setLimit((list.children[3] as HTMLElement | undefined)?.offsetTop ?? null);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [shown]);
  const clamped = limit !== null;
  const folded = clamped && !expanded;

  return (
    <div id="reviews" className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-10">
      <aside className={cn("self-start rounded-[1.5rem] p-5", WELL)}>
        <p className="text-sm font-semibold text-foreground">Customers feedback</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="text-center">
            <p className="text-5xl font-semibold leading-none tracking-tight text-foreground tabular-nums">{rating.toFixed(1)}</p>
            <StarRating rating={rating} size={14} showText={false} className="mt-2" />
          </div>
          <p className="text-xs text-muted-foreground">
            Based on {count.toLocaleString()} reviews. Pick a row to filter.
          </p>
        </div>
        <ul className="mt-5 space-y-1" aria-label="Filter reviews by stars">
          {breakdown.map((pct, i) => {
            const n = breakdown.length - i;
            const on = star === n;
            return (
              <li key={n}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setStar(on ? null : n)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-full px-3 py-1.5 text-xs transition-colors cursor-pointer",
                    SETTLE,
                    FOCUS,
                    on ? "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]" : "text-muted-foreground hover:bg-card/70",
                  )}
                >
                  <span className="flex w-7 shrink-0 items-center gap-0.5 tabular-nums">{n}<StarIcon className="size-3" /></span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
                    <span className="block h-full rounded-full bg-primary transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="w-9 shrink-0 text-right tabular-nums">{pct}%</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Chips options={SORTS} value={sort} onChange={setSort} label="Sort reviews" />
          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-foreground">
            <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} className="size-3.5 accent-[var(--primary)]" />
            Verified buyers only
          </label>
        </div>
        <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
          Showing {shown.length} of {reviews.length}
          {star !== null && ` · ${star} star`}
          {filtered && (
            <button
              type="button"
              onClick={() => {
                setStar(null);
                setVerified(false);
              }}
              className="ml-2 font-semibold text-primary hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </p>

        {shown.length === 0 ? (
          <p className={cn("mt-4 rounded-[1.5rem] p-6 text-center text-sm text-muted-foreground", WELL)}>No reviews match these filters.</p>
        ) : (
          <div className="relative">
          <ul
            ref={listRef}
            style={clamped ? { maxHeight: limit ?? undefined } : undefined}
            className={cn(
              "relative mt-2 divide-y divide-foreground/[0.07]",
              clamped && "pr-3",
              folded && "overflow-hidden [mask-image:linear-gradient(to_bottom,black_58%,transparent)]",
              clamped && expanded && "overflow-y-auto overscroll-contain [scrollbar-width:thin]",
            )}
          >
            {shown.map((r) => (
              <li key={r.author + r.title} className="flex gap-3.5 py-5 first:pt-3">
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
                  style={{ background: `oklch(0.58 0.14 ${hue(r.author)})` }}
                >
                  {initials(r.author)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="font-semibold text-foreground">{r.author}</span>
                    <span className="text-muted-foreground">{r.date}</span>
                    {r.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <ShieldCheckIcon className="size-3" /> Verified
                      </span>
                    )}
                  </div>
                  <StarRating rating={r.rating} size={13} showText={false} className="mt-1.5" />
                  <p className="mt-2 text-sm font-semibold text-foreground">{r.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
          {clamped && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => {
                setExpanded(!expanded);
                if (expanded) listRef.current?.scrollTo({ top: 0 });
              }}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors",
                "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
                SETTLE,
                FOCUS,
                folded ? "absolute bottom-4 left-1/2 -translate-x-1/2" : "mx-auto mt-3 flex",
              )}
            >
              {expanded ? "Show less" : `Show ${shown.length - 3} more`}
              <ChevronDownIcon className={cn("size-3.5 transition-transform", SETTLE, expanded && "rotate-180")} />
            </button>
          )}
          </div>
        )}
      </div>
    </div>
  );
}

export interface ProductTabsProps {
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  breakdown: number[];
  rating: number;
  reviewsCount: number;
  className?: string;
}

/**
 * Description, Specification and Reviews under every layout. The underline slides
 * between tabs and a soft pill follows the pointer; the reviews filter by star,
 * sort and verified buyers.
 */
export function ProductTabs({ description, highlights, specs, reviews, breakdown, rating, reviewsCount, className }: ProductTabsProps) {
  return (
    <Tabs
      variant="underline"
      className={className}
      tabs={[
        {
          id: "description",
          label: "Description",
          content: (
            <div className="space-y-5">
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{description}</p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {highlights.map((h) => (
                  <li key={h} className={cn("flex gap-3 rounded-[1.25rem] p-4 text-sm text-foreground", WELL)}>
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ),
        },
        {
          id: "specification",
          label: "Specification",
          content: (
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {specs.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-foreground/[0.07] py-3 text-sm">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="text-right font-semibold text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
          ),
        },
        {
          id: "reviews",
          label: "Reviews",
          badge: reviewsCount.toLocaleString(),
          content: <Reviews rating={rating} count={reviewsCount} reviews={reviews} breakdown={breakdown} />,
        },
      ]}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Frame: the section, tabs and lightbox every layout block shares             */
/* -------------------------------------------------------------------------- */

export interface ProductDetailsBaseProps {
  title?: string;
  price?: string;
  originalPrice?: string;
  description?: string;
  badge?: string;
  rating?: number;
  reviewsCount?: number;
  images?: string[];
  colors?: ProductColor[];
  sizes?: string[];
  /** Units left. Shown in the stock bar. */
  stock?: number;
  /** Bullet points in the Description tab. */
  highlights?: string[];
  /** Rows of the Specification tab. */
  specs?: ProductSpec[];
  /** Cards of the Reviews tab. They filter by star, sort and verified buyers. */
  reviews?: ProductReview[];
  /** Percent of 5, 4, 3, 2 and 1 star reviews, for the clickable rating bars. */
  breakdown?: number[];
  /** Called each time the cart quantity of the chosen colour and size goes up. */
  onAddToCart?: (item: AddedItem) => void;
  className?: string;
}

/** Everything a layout needs, resolved once so no layout reads a raw prop. */
export interface ProductLayoutProps {
  title: string;
  price: string;
  originalPrice: string;
  description: string;
  badge: string;
  rating: number;
  reviewsCount: number;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  stock: number;
  zoomMode: "inner" | "side";
  buy: ProductBuy;
  /** The photo on show in the gallery layouts, and the way to change it. */
  photo: number;
  setPhoto: (index: number) => void;
  expand: () => void;
  /** Scale of the product photo for the chosen size. */
  scale: number;
}

export function ProductDetailsFrame({
  layout: Layout,
  zoomMode = "inner",
  title = "Nike Air Max Pulse 2026",
  price = "$189.99",
  originalPrice = "$240.00",
  description = "Engineered with reactive Air Cushioning and breathable Flyknit upper for high-performance city workouts and daily street style.",
  badge = "Special Edition",
  rating = 4.9,
  reviewsCount = 284,
  images = DEFAULT_IMAGES,
  colors = DEFAULT_COLORS,
  sizes = DEFAULT_SIZES,
  stock = 4,
  highlights = DEFAULT_HIGHLIGHTS,
  specs = DEFAULT_SPECS,
  reviews = DEFAULT_REVIEWS,
  breakdown = DEFAULT_BREAKDOWN,
  onAddToCart,
  className,
}: ProductDetailsBaseProps & {
  zoomMode?: "inner" | "side";
  layout: React.ComponentType<ProductLayoutProps>;
}) {
  const buy = useProductBuy({ title, price, images, colors, sizes, onAddToCart });
  const [photo, setPhoto] = useState(0);
  const [open, setOpen] = useState(false);
  const scale = sizeScale(sizes, buy.size);

  return (
    <section className={cn("w-full overflow-hidden px-4 py-8 text-foreground sm:px-6 sm:py-12", className)}>
      <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">
        <Layout
          title={title}
          price={price}
          originalPrice={originalPrice}
          description={description}
          badge={badge}
          rating={rating}
          reviewsCount={reviewsCount}
          images={images}
          colors={colors}
          sizes={sizes}
          stock={stock}
          zoomMode={zoomMode}
          buy={buy}
          photo={photo}
          setPhoto={setPhoto}
          expand={() => setOpen(true)}
          scale={scale}
        />
        <ProductTabs
          description={description}
          highlights={highlights}
          specs={specs}
          reviews={reviews}
          breakdown={breakdown}
          rating={rating}
          reviewsCount={reviewsCount}
        />
      </div>
      {open && <Lightbox images={images} index={photo} onIndex={setPhoto} scale={scale} onClose={() => setOpen(false)} />}
    </section>
  );
}
