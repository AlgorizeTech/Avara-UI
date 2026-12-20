"use client";

import { cn } from "@/lib/utils";
import {
  BuyButton,
  Label,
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

/** Bento showcase: a full-bleed hero and a column of buy tiles. */
function Layout(p: ProductLayoutProps) {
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

export type ProductDetailsBentoShowcaseProps = ProductDetailsBaseProps;

export function ProductDetailsBentoShowcase(props: ProductDetailsBentoShowcaseProps) {
  return <ProductDetailsFrame {...props} layout={Layout} />;
}

export default ProductDetailsBentoShowcase;
