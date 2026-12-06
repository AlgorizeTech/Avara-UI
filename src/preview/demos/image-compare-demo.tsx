"use client";

import {
  ImageCompare,
  type ImageCompareVariant,
} from "@/components/custom/blocks/ImageCompareBlock";

export default function ImageCompareDemo({
  variant = "elastic",
}: {
  variant?: ImageCompareVariant;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageCompare variant={variant} />
      </div>
    </div>
  );
}
