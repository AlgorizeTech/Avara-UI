"use client";

import React from "react";
import { ImageViewer, type ImageViewerVariant } from "@/components/custom/blocks/ImageViewerBlock";

export default function ImageViewerDemo({
  variant = "gallery",
  defaultImage,
}: {
  variant?: ImageViewerVariant;
  defaultImage?: number;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageViewer variant={variant} defaultImage={defaultImage} />
      </div>
    </div>
  );
}
