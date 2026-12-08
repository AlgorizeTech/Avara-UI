"use client";

import type { RouteMapProps } from "@/components/custom/blocks/RouteMapBlock";
import dynamic from "next/dynamic";

const RouteMap = dynamic(() => import("@/components/custom/blocks/RouteMapBlock"), {
  ssr: false,
});

export default function RouteMapDemo({ color = "primary", ...props }: RouteMapProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <RouteMap key={color} color={color} {...props} />
      </div>
    </div>
  );
}
