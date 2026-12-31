"use client";

import { NeighborhoodMap } from "@/components/custom/blocks/NeighborhoodMapBlock";

// #region neighborhood-map
function NeighborhoodExplorerExample() {
  return <NeighborhoodMap />;
}
// #endregion neighborhood-map

export default function NeighborhoodMapDemo() {
  return (
    <div className="mx-auto w-full max-w-7xl p-2 sm:p-4">
      <NeighborhoodExplorerExample />
    </div>
  );
}
