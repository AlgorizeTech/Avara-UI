"use client";

import type { CoverageMapProps } from "@/components/custom/blocks/CoverageMapBlock";
import dynamic from "next/dynamic";

const CoverageMap = dynamic(() => import("@/components/custom/blocks/CoverageMapBlock"), {
  ssr: false,
});

export default function CoverageMapDemo({ color = "primary", ...props }: CoverageMapProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <CoverageMap key={color} color={color} {...props} />
      </div>
    </div>
  );
}
