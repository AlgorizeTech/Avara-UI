"use client";

import RadialOrbitalTimeline from "@/components/custom/blocks/RadialOrbitalTimeline";

export default function RadialOrbitalTimelineDemo({
  rings = 2,
  autoRotate = true,
}: {
  rings?: 1 | 2;
  autoRotate?: boolean;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <RadialOrbitalTimeline rings={rings} autoRotate={autoRotate} />
      </div>
    </div>
  );
}
