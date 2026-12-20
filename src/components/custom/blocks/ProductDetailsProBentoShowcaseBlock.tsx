"use client";

import { cn } from "@/lib/utils";
import {
  SURFACE,
  TRAY,
  WELL,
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

export type ProductDetailsProBentoShowcaseProps = ProductDetailsProBaseProps;

export function ProductDetailsProBentoShowcase(props: ProductDetailsProBentoShowcaseProps) {
  const {
    ratingRow,
    heading,
    priceRow,
    stage,
    stockBar,
    colourPicker,
    sizePicker,
    buyRow,
    trust,
    thumbs,
    description,
    frame,
  } = useProductDetailsPro({ ...props, variant: "bento-editorial-showcase" });

  return frame(
    <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        <div
          className={cn("relative flex min-h-[26rem] cursor-zoom-in flex-col justify-end overflow-hidden rounded-[1.75rem] sm:min-h-[30rem] lg:col-span-7 lg:rounded-[2rem]", WELL, SURFACE)}
          data-reveal
        >
          {stage({ counter: false, className: "absolute inset-0 !aspect-auto h-full rounded-none bg-transparent dark:bg-transparent" })}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="pointer-events-none relative z-20 space-y-3 p-5 sm:p-8">
            {ratingRow(true)}
            {heading("max-w-xl text-2xl sm:text-4xl", true)}
            <p className="line-clamp-2 max-w-xl text-[13px] text-white/85 sm:text-sm">{description}</p>
            {priceRow({ size: "text-3xl", dark: true })}
          </div>
        </div>

        <div className={cn("flex flex-col justify-between gap-6 p-5 sm:p-7 lg:col-span-5", TRAY)} data-reveal>
          <div className="space-y-5">
            {stockBar()}
            {colourPicker()}
            {sizePicker()}
            {buyRow("Add to bag")}
          </div>
          {trust(true)}
        </div>
      </div>

      <div data-reveal>{thumbs("grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4", "aspect-[4/3] rounded-[1.25rem]")}</div>
    </div>
  );
}

export default ProductDetailsProBentoShowcase;
