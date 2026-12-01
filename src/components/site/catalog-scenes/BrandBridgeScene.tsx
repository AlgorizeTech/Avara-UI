"use client";

import { BrandBridge } from "@/components/custom/blocks/BrandBridgeBlock";

/**
 * The Brand Bridge catalog card's scene: the hub and its tiles only. The real
 * component sets a heading and a line under the graphic, which a card does not
 * need; the last block of the card is that copy, so it is hidden here.
 */
export default function BrandBridgeScene() {
  return (
    <div className="mx-auto w-full max-w-xl p-4">
      <BrandBridge className="[&>div:last-of-type]:hidden" />
    </div>
  );
}
