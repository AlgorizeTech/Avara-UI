"use client";

import type { IncidentMapProps } from "@/components/custom/blocks/IncidentMapBlock";
import dynamic from "next/dynamic";

const IncidentMap = dynamic(() => import("@/components/custom/blocks/IncidentMapBlock"), {
  ssr: false,
});

export default function IncidentMapDemo({ color = "primary", ...props }: IncidentMapProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <IncidentMap key={color} color={color} {...props} />
      </div>
    </div>
  );
}
