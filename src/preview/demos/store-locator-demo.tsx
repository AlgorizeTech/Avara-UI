"use client";

import type { StoreLocatorProps } from "@/components/custom/blocks/StoreLocatorBlock";
import dynamic from "next/dynamic";

const StoreLocator = dynamic(() => import("@/components/custom/blocks/StoreLocatorBlock"), {
  ssr: false,
});

export default function StoreLocatorDemo({ color = "primary", ...props }: StoreLocatorProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <StoreLocator key={color} color={color} {...props} />
      </div>
    </div>
  );
}
