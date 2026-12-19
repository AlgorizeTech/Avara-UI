"use client";

import { ProductDetailsPro, ProductDetailsProVariant } from "@/components/custom/blocks/ProductDetailsProBlock";

export default function ProductDetailsProDemo({
  variant = "color-sync-gallery",
  zoomMode = "inner",
}: {
  variant?: ProductDetailsProVariant;
  zoomMode?: "inner" | "side";
}) {
  return <ProductDetailsPro variant={variant} zoomMode={zoomMode} />;
}
