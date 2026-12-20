"use client";

import { cn } from "@/lib/utils";
import {
  BuyButton,
  Photo,
  PriceTag,
  type ProductDetailsBaseProps,
  ProductDetailsFrame,
  type ProductLayoutProps,
  Rating,
  SizePicker,
  StoreBar,
  Swatches,
  Thumbs,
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

/** Floating card: one compact tray, photo and buy options side by side. */
function Layout(p: ProductLayoutProps) {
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

export type ProductDetailsFloatingCardProps = ProductDetailsBaseProps;

export function ProductDetailsFloatingCard(props: ProductDetailsFloatingCardProps) {
  return <ProductDetailsFrame {...props} layout={Layout} />;
}

export default ProductDetailsFloatingCard;
