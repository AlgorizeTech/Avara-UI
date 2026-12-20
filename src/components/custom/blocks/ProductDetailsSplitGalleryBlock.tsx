"use client";

import { cn } from "@/lib/utils";
import { PackageIcon, TruckIcon } from "@/components/custom/ui/animated-icons";
import {
  ArrowButton,
  BuyButton,
  Label,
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
  WELL,
  Wishlist,
} from "@/components/custom/ui/product-details-kit";

export type {
  AddedItem,
  ProductColor,
  ProductReview,
  ProductSpec,
} from "@/components/custom/ui/product-details-kit";

/** Split gallery: thumbnail rail, big photo, a sticky buy column. */
function Layout(p: ProductLayoutProps) {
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

export type ProductDetailsSplitGalleryProps = ProductDetailsBaseProps;

export function ProductDetailsSplitGallery(props: ProductDetailsSplitGalleryProps) {
  return <ProductDetailsFrame {...props} layout={Layout} />;
}

export default ProductDetailsSplitGallery;
