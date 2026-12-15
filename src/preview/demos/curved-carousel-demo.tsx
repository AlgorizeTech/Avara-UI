"use client";

import { CurvedCarousel } from "@/components/custom/blocks/CurvedCarouselBlock";

export default function CurvedCarouselDemo({
  layout = "arc-sweep",
  color = "primary",
}: {
  layout?: "arc-sweep" | "infinite-marquee";
  color?: string;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8">
        <CurvedCarousel layout={layout} color={color} className="w-full" />
      </div>
    </div>
  );
}
