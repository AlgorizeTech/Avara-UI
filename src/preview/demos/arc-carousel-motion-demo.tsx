"use client";

import { ArcCarouselSection } from "@/components/custom/blocks/motion/ArcCarouselBlock";
import { toBlockColor } from "@/lib/accent";

export default function ArcCarouselMotionDemo({ color: pickedColor = "primary" }: { color?: string }) {
  const color = toBlockColor(pickedColor);

  return (
    <div className="w-full -my-2 overflow-hidden rounded-2xl">
      <ArcCarouselSection
        color={color}
        curve={-200}
        cardSize={220}
        autoScrollSpeed={0.22}
        autoSlide={true}
        className="w-full"
      />
    </div>
  );
}
