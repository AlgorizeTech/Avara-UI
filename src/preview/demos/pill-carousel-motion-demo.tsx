"use client";

import { PillCarouselSection } from "@/components/custom/blocks/motion/PillCarouselBlock";
import { toBlockColor } from "@/lib/accent";

export default function PillCarouselMotionDemo({ color: pickedColor = "primary" }: { color?: string }) {
  const color = toBlockColor(pickedColor);

  return (
    <div className="w-full -my-2 overflow-hidden rounded-2xl">
      <PillCarouselSection
        color={color}
        cardBorderRadius={200}
        activeBorderWidth={6}
        transitionDuration={0.6}
        autoSlide={true}
        autoPlayInterval={3000}
        className="w-full"
      />
    </div>
  );
}
