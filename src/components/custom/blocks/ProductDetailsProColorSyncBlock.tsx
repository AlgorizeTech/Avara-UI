"use client";

import { cn } from "@/lib/utils";
import {
  SURFACE,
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

export type ProductDetailsProColorSyncProps = ProductDetailsProBaseProps & {
  /** Zoom inside the frame, or in a window beside it. */
  zoomMode?: "inner" | "side";
};

export function ProductDetailsProColorSync(props: ProductDetailsProColorSyncProps) {
  const {
    ratingRow,
    heading,
    priceRow,
    stage,
    blurb,
    stockBar,
    colourPicker,
    sizePicker,
    paymentPicker,
    buyRow,
    trust,
    zoom,
    zoomMode,
    photo,
    active,
    frame,
  } = useProductDetailsPro({ ...props, variant: "color-sync-gallery" });

  return frame(
    <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3" data-reveal>
          {ratingRow()}
          {heading("text-2xl sm:text-4xl lg:text-5xl")}
        </div>
        <div className="shrink-0" data-reveal>
          {priceRow({ size: "text-3xl sm:text-4xl" })}
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-7" data-reveal>
          {stage({ lens: true, className: cn("rounded-[1.75rem] sm:rounded-[2rem]", SURFACE, zoomMode === "inner" ? "cursor-crosshair" : "cursor-zoom-in") })}
          {zoomMode === "side" && zoom.visible && (
            <div
              aria-hidden
              className={cn("pointer-events-none absolute left-[calc(100%+24px)] top-0 z-50 hidden aspect-square w-[420px] overflow-hidden rounded-[1.75rem] bg-card lg:block", TRAY)}
              style={{
                backgroundImage: `url(${photo(active)})`,
                backgroundPosition: `${zoom.x}% ${zoom.y}%`,
                backgroundSize: "280%",
                backgroundRepeat: "no-repeat",
              }}
            >
              <span className="absolute bottom-4 left-4 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm">2.8x HD zoom</span>
            </div>
          )}
        </div>

        <div className={cn("space-y-6 p-5 sm:p-7 lg:col-span-5", TRAY)} data-reveal>
          {blurb()}
          {stockBar()}
          {colourPicker()}
          {sizePicker()}
          {paymentPicker()}
          {buyRow()}
          {trust()}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsProColorSync;
