"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { PackageIcon, TruckIcon, ZoomInIcon } from "@/components/custom/ui/animated-icons";
import {
  ArrowButton,
  BuyButton,
  DEFAULT_BREAKDOWN,
  DEFAULT_COLORS,
  DEFAULT_HIGHLIGHTS,
  DEFAULT_IMAGES,
  DEFAULT_REVIEWS,
  DEFAULT_SIZES,
  DEFAULT_SPECS,
  Label,
  Lightbox,
  PaymentChoice,
  Perks,
  Photo,
  PriceTag,
  ProductTabs,
  Rating,
  SizePicker,
  Stock,
  StoreBar,
  Swatches,
  SURFACE,
  Thumbs,
  TRAY,
  Wishlist,
  sizeScale,
  useProductBuy,
  type AddedItem,
  type ProductBuy,
  type ProductColor,
  type ProductReview,
  type ProductSpec,
} from "@/components/custom/ui/product-details-kit";

export type { AddedItem, ProductColor, ProductReview, ProductSpec };

export type ProductDetailsVariant =
  | "color-sync-gallery"
  | "modern-split-gallery"
  | "floating-card-glass"
  | "bento-editorial-showcase";

export interface ProductDetailsProps {
  variant?: ProductDetailsVariant;
  /** `color-sync-gallery` only: zoom inside the frame or in a window beside it. */
  zoomMode?: "inner" | "side";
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
interface LayoutProps {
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

const BADGE = "rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const TINT = "bg-primary/10";

/* -------------------------------------------------------------------------- */
/* 1. Studio: one hero that follows the colour, price in the header           */
/* -------------------------------------------------------------------------- */

function StudioLayout(p: LayoutProps) {
  const { buy } = p;
  const src = p.images[buy.colorIndex] ?? p.images[0];
  const [zoom, setZoom] = useState({ x: 50, y: 50, on: false });

  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({
      x: Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)),
      y: Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100)),
      on: true,
    });
  };

  return (
    <div className="space-y-6">
      <StoreBar buy={buy} crumbs={["Shop", "Footwear", p.title]} />

      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className={BADGE}>{p.badge}</span>
            <Rating rating={p.rating} count={p.reviewsCount} />
          </div>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">{p.title}</h1>
        </div>
        <PriceTag price={p.price} originalPrice={p.originalPrice} size="lg" />
      </header>

      <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-7">
          <div
            onMouseMove={move}
            onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
            className={cn("relative aspect-square cursor-crosshair overflow-hidden rounded-[1.75rem] lg:aspect-auto lg:h-full lg:min-h-[34rem]", TINT)}
          >
            <Photo src={src} alt={buy.color.name} scale={p.scale} className={cn(p.zoomMode === "inner" && zoom.on && "opacity-0")} />
            {p.zoomMode === "inner" && zoom.on && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ backgroundImage: `url(${src})`, backgroundPosition: `${zoom.x}% ${zoom.y}%`, backgroundSize: "260%", backgroundRepeat: "no-repeat" }}
              />
            )}
            {p.zoomMode === "side" && zoom.on && (
              <div
                aria-hidden
                className="pointer-events-none absolute hidden size-36 -translate-x-1/2 -translate-y-1/2 rounded-[1.25rem] bg-primary/15 shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_55%,transparent)] sm:block"
                style={{ left: `${zoom.x}%`, top: `${zoom.y}%` }}
              />
            )}
            <Wishlist className="absolute right-4 top-4 z-10" />
            <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur-md">
              <ZoomInIcon className="size-3.5" /> {buy.color.name}
            </span>
          </div>
          {p.zoomMode === "side" && zoom.on && (
            <div
              aria-hidden
              className={cn("pointer-events-none absolute left-[calc(100%+1.5rem)] top-0 z-40 hidden aspect-square w-[28rem] overflow-hidden rounded-[1.75rem] sm:block", SURFACE)}
              style={{ backgroundImage: `url(${src})`, backgroundPosition: `${zoom.x}% ${zoom.y}%`, backgroundSize: "280%", backgroundRepeat: "no-repeat" }}
            />
          )}
        </div>

        <div className={cn("space-y-5 rounded-[1.75rem] p-5 sm:p-6 lg:col-span-5", TRAY)}>
          <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
          <Stock left={p.stock} />
          <div>
            <Label aside={<span className="font-semibold text-foreground">{buy.color.name}</span>}>Colour</Label>
            <Swatches colors={p.colors} value={buy.colorIndex} onChange={buy.setColorIndex} shape="square" />
          </div>
          <div>
            <Label aside={<a href="#size-guide" className="font-semibold text-primary hover:underline">Size guide</a>}>Size</Label>
            <SizePicker sizes={p.sizes} value={buy.size} onChange={buy.setSize} columns="grid-cols-3 sm:grid-cols-5" />
          </div>
          <div>
            <Label>Payment</Label>
            <PaymentChoice />
          </div>
          <BuyButton buy={buy} price={p.price} />
          <Perks compact />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Marketplace: thumbnail rail, big photo, a sticky buy column             */
/* -------------------------------------------------------------------------- */

function MarketLayout(p: LayoutProps) {
  const { buy } = p;
  const step = (d: number) => p.setPhoto((p.photo + d + p.images.length) % p.images.length);

  return (
    <div className="space-y-6">
      <StoreBar buy={buy} crumbs={["Shop", "Footwear", "Running", p.title]} />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
        <div className="flex flex-col-reverse gap-3 lg:flex-row lg:gap-4">
          <Thumbs
            images={p.images}
            value={p.photo}
            onChange={p.setPhoto}
            className="shrink-0 lg:w-[4.5rem] lg:flex-col"
            itemClassName="flex-1 lg:flex-none"
          />
          <div className={cn("group relative aspect-[5/6] min-w-0 flex-1 cursor-zoom-in overflow-hidden rounded-[1.75rem]", TINT)} onClick={p.expand}>
            <Photo src={p.images[p.photo]} alt={p.title} scale={p.scale} />
            <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{p.badge}</span>
            <Wishlist className="absolute right-4 top-4" />
            <ArrowButton dir="prev" onClick={() => step(-1)} className="absolute left-4 top-1/2 -translate-y-1/2" />
            <ArrowButton dir="next" onClick={() => step(1)} className="absolute right-4 top-1/2 -translate-y-1/2" />
            <span className="absolute bottom-4 right-4 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold tabular-nums text-foreground backdrop-blur-md">
              {p.photo + 1} / {p.images.length}
            </span>
          </div>
        </div>

        <div className="space-y-5 lg:sticky lg:top-6">
          <div className="space-y-2.5">
            <Rating rating={p.rating} count={p.reviewsCount} />
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground">{p.title}</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
          </div>
          <PriceTag price={p.price} originalPrice={p.originalPrice} />
          <Stock left={p.stock} />
          <div>
            <Label aside={<span className="font-semibold text-foreground">{buy.color.name}</span>}>Colour</Label>
            <Swatches colors={p.colors} value={buy.colorIndex} onChange={buy.setColorIndex} />
          </div>
          <div>
            <Label aside={<a href="#size-guide" className="font-semibold text-primary hover:underline">Size guide</a>}>Size</Label>
            <SizePicker sizes={p.sizes} value={buy.size} onChange={buy.setSize} columns="grid-cols-3 sm:grid-cols-5" />
          </div>
          <BuyButton buy={buy} price={p.price} />
          <ul className={cn("divide-y divide-foreground/[0.07] rounded-[1.5rem] px-4 text-sm", WELL)}>
            <li className="flex items-center gap-3 py-3">
              <TruckIcon className="size-4 shrink-0 text-primary" />
              <span className="text-foreground">Free delivery, arrives in 3 to 5 days</span>
            </li>
            <li className="flex items-center gap-3 py-3">
              <PackageIcon className="size-4 shrink-0 text-primary" />
              <span className="text-foreground">30-day exchange and free returns</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Card: one compact tray, photo and buy options side by side              */
/* -------------------------------------------------------------------------- */

function CardLayout(p: LayoutProps) {
  const { buy } = p;
  return (
    <div className="space-y-5">
      <StoreBar buy={buy} crumbs={["Shop", p.title]} />

      <div className={cn("grid gap-2 rounded-[2rem] p-2 sm:p-3 lg:grid-cols-2", TRAY)}>
        <div className={cn("relative min-h-[22rem] cursor-zoom-in overflow-hidden rounded-[1.5rem] lg:min-h-[30rem]", TINT)} onClick={p.expand}>
          <Photo src={p.images[p.photo]} alt={p.title} scale={p.scale} className="absolute inset-0" />
          <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{p.badge}</span>
          <Wishlist className="absolute right-4 top-4" />
          <div className="absolute inset-x-0 bottom-4 flex justify-center" onClick={(e) => e.stopPropagation()}>
            <Thumbs
              images={p.images}
              value={p.photo}
              onChange={p.setPhoto}
              className="rounded-full bg-card/80 p-1.5 backdrop-blur-xl"
              itemClassName="size-11 rounded-full"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center gap-5 p-4 sm:p-6">
          <div className="space-y-2.5">
            <Rating rating={p.rating} count={p.reviewsCount} />
            <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{p.title}</h1>
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
          </div>
          <PriceTag price={p.price} originalPrice={p.originalPrice} />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Swatches colors={p.colors} value={buy.colorIndex} onChange={buy.setColorIndex} />
            <span className="text-xs font-semibold text-foreground">{buy.color.name}</span>
          </div>
          <SizePicker sizes={p.sizes} value={buy.size} onChange={buy.setSize} columns="grid-cols-3 sm:grid-cols-5" />
          <BuyButton buy={buy} price={p.price} />
          <p className="text-center text-xs text-muted-foreground">
            Only {p.stock} left · Free shipping · 30-day exchange · 100% authentic
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Editorial: a full-bleed hero and a column of buy tiles                  */
/* -------------------------------------------------------------------------- */

function EditorialLayout(p: LayoutProps) {
  const { buy } = p;
  return (
    <div className="space-y-4">
      <StoreBar buy={buy} crumbs={["Shop", "New in", p.title]} className="mb-2" />

      <div className="grid gap-4 lg:grid-cols-12">
        <div className={cn("group relative flex min-h-[26rem] cursor-zoom-in flex-col justify-between overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:col-span-8", TINT)} onClick={p.expand}>
          <Photo src={p.images[p.photo]} alt={p.title} scale={p.scale} className="absolute inset-0" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="relative flex items-start justify-between">
            <span className="rounded-full bg-black/45 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">{p.badge}</span>
            <Wishlist />
          </div>
          <div className="pointer-events-none relative max-w-xl space-y-3 text-white">
            <Rating rating={p.rating} count={p.reviewsCount} className="pointer-events-auto [&_span]:!text-white/85 [&_span:nth-child(2)]:!text-white" />
            <h1 className="text-balance text-3xl font-semibold tracking-tight drop-shadow sm:text-5xl">{p.title}</h1>
            <p className="line-clamp-2 text-sm text-white/85">{p.description}</p>
            <PriceTag price={p.price} originalPrice={p.originalPrice} inverse />
          </div>
        </div>

        <div className="grid content-start gap-4 lg:col-span-4">
          <div className={cn("space-y-4 rounded-[1.75rem] p-5", TRAY)}>
            <Stock left={p.stock} />
            <div>
              <Label aside={<span className="font-semibold text-foreground">{buy.color.name}</span>}>Colour</Label>
              <Swatches colors={p.colors} value={buy.colorIndex} onChange={buy.setColorIndex} />
            </div>
          </div>
          <div className={cn("rounded-[1.75rem] p-5", TRAY)}>
            <Label aside={<a href="#size-guide" className="font-semibold text-primary hover:underline">Size guide</a>}>Size</Label>
            <SizePicker sizes={p.sizes} value={buy.size} onChange={buy.setSize} columns="grid-cols-5" />
          </div>
          <div className={cn("space-y-4 rounded-[1.75rem] p-5", TRAY)}>
            <BuyButton buy={buy} price={p.price} />
            <Perks compact />
          </div>
        </div>
      </div>

      <Thumbs
        images={p.images}
        value={p.photo}
        onChange={p.setPhoto}
        className="grid grid-cols-4 gap-3 sm:gap-4"
        itemClassName="aspect-[16/9] rounded-[1.25rem]"
      />
    </div>
  );
}

/** One entry per layout. Adding a layout means adding one function and one line here. */
const LAYOUTS: Record<ProductDetailsVariant, React.ComponentType<LayoutProps>> = {
  "color-sync-gallery": StudioLayout,
  "modern-split-gallery": MarketLayout,
  "floating-card-glass": CardLayout,
  "bento-editorial-showcase": EditorialLayout,
};

export function ProductDetails({
  variant = "color-sync-gallery",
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
}: ProductDetailsProps) {
  const buy = useProductBuy({ title, price, images, colors, sizes, onAddToCart });
  const [photo, setPhoto] = useState(0);
  const [open, setOpen] = useState(false);
  const scale = sizeScale(sizes, buy.size);
  const Layout = LAYOUTS[variant] ?? StudioLayout;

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
