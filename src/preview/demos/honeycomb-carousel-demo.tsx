"use client";

import { HoneycombCarousel } from "@/components/custom/blocks/HoneycombCarouselBlock";

export default function HoneycombCarouselDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent">
        <HoneycombCarousel />
      </div>
    </div>
  );
}
