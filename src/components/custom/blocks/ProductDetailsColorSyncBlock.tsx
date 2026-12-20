"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ZoomInIcon } from "@/components/custom/ui/animated-icons";
import {
  BADGE,
  BuyButton,
  Label,
  PaymentChoice,
  Perks,
  Photo,
  PriceTag,
  type ProductDetailsBaseProps,
  ProductDetailsFrame,
  type ProductLayoutProps,
  Rating,
  SizePicker,
  Stock,
  StoreBar,
  SURFACE,
  Swatches,
  TINT,
  TRAY,
  Wishlist,
} from "@/components/custom/ui/product-details-kit";

export type {
  AddedItem,
  ProductColor,
  ProductReview,
  ProductSpec,
} from "@/components/custom/ui/product-details-kit";

/** Colour swatch synced gallery: one hero that follows the colour, price in the header. */
function Layout(p: ProductLayoutProps) {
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

export type ProductDetailsColorSyncProps = ProductDetailsBaseProps & {
  /** Zoom inside the frame or in a window beside it. */
  zoomMode?: "inner" | "side";
};

export function ProductDetailsColorSync(props: ProductDetailsColorSyncProps) {
  return <ProductDetailsFrame {...props} layout={Layout} />;
}

export default ProductDetailsColorSync;
