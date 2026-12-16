"use client";

import { OrbitGallery } from "@/components/custom/blocks/motion/OrbitGalleryBlock";
import { toBlockColor } from "@/lib/accent";

export default function OrbitGalleryMotionDemo({ color: pickedColor = "primary" }: { color?: string }) {
  const color = toBlockColor(pickedColor);

  return (
    <div className="w-full my-4 sm:my-6 overflow-hidden rounded-2xl">
      <OrbitGallery color={color} className="w-full py-12 sm:py-16 lg:py-20" />
    </div>
  );
}
