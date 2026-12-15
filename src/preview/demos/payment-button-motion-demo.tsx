"use client";

import { PaymentButton } from "@/components/custom/blocks/motion/PaymentButtonBlock";
import { getButtonThemeStyle } from "@/components/custom/blocks/button-theme";

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function PaymentButtonMotionDemo({ color = "primary" }: { color?: string }) {
  return (
    <div
      className="w-full h-full flex justify-center p-4 sm:p-8 m-0 min-h-[260px] items-center"
      style={getButtonThemeStyle(color)}
    >
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        <PaymentButton amount="$49.00" action={() => wait(1200)} resetAfter={2200} />
      </div>
    </div>
  );
}
