"use client";

import { cn } from "@/lib/utils";
import {
  TRAY,
  useProductDetailsPro,
  type ProductDetailsProBaseProps,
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

export type ProductDetailsProFloatingCardProps = ProductDetailsProBaseProps;

export function ProductDetailsProFloatingCard(props: ProductDetailsProFloatingCardProps) {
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
    frame,
  } = useProductDetailsPro({ ...props, variant: "floating-card-glass" });

  return frame(
    <div className="mx-auto max-w-6xl">
      <div className={cn("space-y-6 p-4 sm:p-8", TRAY)}>
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-3 lg:col-span-6" data-reveal>
            {stage({ className: cn("cursor-zoom-in rounded-[1.25rem] sm:rounded-[1.5rem]") })}
            {thumbs("grid grid-cols-4 gap-2.5", "aspect-square rounded-[1rem]")}
          </div>
          <div className="space-y-5 lg:col-span-6" data-reveal>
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
          </div>
        </div>
        <div data-reveal>{trust()}</div>
      </div>
    </div>
  );
}

export default ProductDetailsProFloatingCard;
