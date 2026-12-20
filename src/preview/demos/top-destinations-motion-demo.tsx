"use client";

import {
  TopDestinations,
  type DestinationItem,
} from "@/components/custom/blocks/motion/TopDestinationsBlock";
import { useEffect, useRef, useState } from "react";

export default function TopDestinationsMotionDemo({
  title = "Top Destinations",
  subtitle = "Hand-picked places travellers book again and again. Scroll and the two rows drift in opposite directions.",
  scrollOffset = 450,
}: {
  title?: string;
  subtitle?: string;
  scrollOffset?: number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-full pl-[15px] pt-[15px] pb-[15px] pr-0">
      <div className="w-full rounded-l-[1.75rem] bg-card relative overflow-hidden ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        {/* Internal scroll viewport */}
        <div
          ref={viewportRef}
          className="w-full h-[560px] sm:h-[750px] overflow-y-auto overflow-x-hidden custom-scrollbar relative"
        >
          <TopDestinations
            title={title}
            subtitle={subtitle}
            scrollOffset={scrollOffset}
            scrollerRef={mounted ? viewportRef : undefined}
            onExplore={(item) => {
              console.log("Selected destination:", item.title);
            }}
          />
        </div>
      </div>
    </div>
  );
}
