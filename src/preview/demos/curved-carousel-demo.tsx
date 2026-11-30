"use client";

import { CurvedCarousel } from "@/components/custom/blocks/CurvedCarouselBlock";

export default function CurvedCarouselDemo({
  variant = "arc-sweep",
  color = "primary",
}: {
  variant?: "arc-sweep" | "infinite-marquee";
  color?: string;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent">
        <CurvedCarousel variant={variant} color={color} className="w-full" />
      </div>
    </div>
  );
}
