"use client";

import { cn } from "@/lib/utils";
import {
  SURFACE,
  TRAY,
  useProductDetailsPro,
  type ProductDetailsProBaseProps,
  type ProductStoreProps,
} from "@/components/custom/ui/product-details-pro-kit";

export type {
  ProductAddToBag,
  ProductBundleItem,
  ProductProColor,
  ProductQuestion,
  ProductRelated,
  ProductReview,
  ProductSpec,
} from "@/components/custom/ui/product-details-pro-kit";

export type ProductDetailsProSplitGalleryProps = ProductDetailsProBaseProps & ProductStoreProps;

export function ProductDetailsProSplitGallery(props: ProductDetailsProSplitGalleryProps) {
  const {
    ratingRow,
    heading,
    priceRow,
    stage,
    blurb,
    stockBar,
    colourPicker,
    sizePicker,
    buyRow,
    trust,
    thumbs,
    storeSections,
    frame,
  } = useProductDetailsPro({ ...props, variant: "modern-split-gallery" });

  return frame(
    <div className="mx-auto max-w-7xl space-y-8 sm:space-y-12">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-3 lg:col-span-7" data-reveal>
          {stage({ arrows: true, dots: true, className: cn("cursor-zoom-in rounded-[1.75rem] sm:rounded-[2rem]", SURFACE) })}
          {thumbs("grid grid-cols-4 gap-2.5 sm:gap-3", "aspect-[4/3] rounded-[1.25rem]")}
        </div>

        <div className={cn("space-y-6 p-5 sm:p-7 lg:col-span-5", TRAY)} data-reveal>
          <div className="space-y-3">
            {ratingRow()}
            {heading("text-2xl sm:text-3xl")}
            {blurb()}
          </div>
          {stockBar()}
          {priceRow({ size: "text-3xl" })}
          {colourPicker()}
          {sizePicker()}
          {buyRow("Add to bag")}
          {trust(true)}
        </div>
      </div>

      {storeSections()}
    </div>
  );
}

export default ProductDetailsProSplitGallery;
