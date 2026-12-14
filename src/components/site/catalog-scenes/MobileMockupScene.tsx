"use client";

import { Iphone14ProMaxMockup, MockupFit } from "@/components/custom/blocks/MobileMockupBlock";
import { WalletScreen } from "@/components/custom/ui/mockup-screens";

/**
 * The Mobile Mockups catalog card's scene: one iPhone 14 Pro Max with the
 * wallet screen and no model dropdown, so the card shows the device itself.
 * Card-only; lives with the catalog, not the registry.
 */
export default function MobileMockupScene() {
  return (
    <div className="mx-auto w-full max-w-xs p-4">
      <MockupFit>
        <Iphone14ProMaxMockup>
          <WalletScreen />
        </Iphone14ProMaxMockup>
      </MockupFit>
    </div>
  );
}
