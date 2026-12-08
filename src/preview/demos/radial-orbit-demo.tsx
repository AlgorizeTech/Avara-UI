"use client";

import RadialOrbit from "@/components/custom/blocks/RadialOrbit";

export default function RadialOrbitDemo({
  rings = 2,
  autoRotate = true,
}: {
  rings?: 1 | 2;
  autoRotate?: boolean;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <RadialOrbit rings={rings} autoRotate={autoRotate} hub={{ label: "Hub", caption: "8 apps" }} />
      </div>
    </div>
  );
}
