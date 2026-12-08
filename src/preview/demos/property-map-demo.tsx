"use client";

import type { PropertyMapProps } from "@/components/custom/blocks/PropertyMapBlock";
import dynamic from "next/dynamic";

const PropertyMap = dynamic(() => import("@/components/custom/blocks/PropertyMapBlock"), {
  ssr: false,
});

export default function PropertyMapDemo({ color = "primary", ...props }: PropertyMapProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <PropertyMap key={color} color={color} {...props} />
      </div>
    </div>
  );
}
