"use client";

import type { HeatMapProps } from "@/components/custom/blocks/HeatMapBlock";
import dynamic from "next/dynamic";

const HeatMap = dynamic(() => import("@/components/custom/blocks/HeatMapBlock"), {
  ssr: false,
});

export default function HeatMapDemo({ color = "primary", ...props }: HeatMapProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <HeatMap key={color} color={color} {...props} />
      </div>
    </div>
  );
}
