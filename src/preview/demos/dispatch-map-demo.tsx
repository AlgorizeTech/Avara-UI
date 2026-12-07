"use client";

import type { DispatchMapProps } from "@/components/custom/blocks/DispatchMapBlock";
import dynamic from "next/dynamic";

const DispatchMap = dynamic(() => import("@/components/custom/blocks/DispatchMapBlock"), {
  ssr: false,
});

export default function DispatchMapDemo({ color = "primary", ...props }: DispatchMapProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <DispatchMap key={color} color={color} {...props} />
      </div>
    </div>
  );
}
