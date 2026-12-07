"use client";

import type { MapsColor, MapsVariant } from "@/components/custom/blocks/Maps";
import dynamic from "next/dynamic";

const Maps = dynamic(() => import("@/components/custom/blocks/Maps"), {
  ssr: false,
});

export default function MapsDemo({
  variant = "route-planner",
  color = "primary",
}: {
  variant?: MapsVariant;
  color?: MapsColor | string;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl lg:p-4">
        <Maps key={`${variant}-${color}`} variant={variant} color={color} />
      </div>
    </div>
  );
}
