"use client";

import { ProductDetailsModal } from "@/components/custom/blocks/ProductDetailsModalBlock";

// #region room-modal
function RoomDetailsExample() {
  return <ProductDetailsModal />;
}
// #endregion room-modal

export default function ProductDetailsModalDemo() {
  return (
    <div className="w-full p-2 sm:p-4">
      <RoomDetailsExample />
    </div>
  );
}
