"use client";

import { SplitButton } from "@/components/custom/blocks/motion/SplitButtonBlock";
import { getButtonThemeStyle } from "@/components/custom/blocks/button-theme";

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function SplitButtonMotionDemo({ color = "primary" }: { color?: string }) {
  return (
    <div
      className="w-full h-full flex justify-center p-4 sm:p-8 m-0 min-h-[300px] items-start pt-10 sm:pt-10"
      style={getButtonThemeStyle(color)}
    >
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        <SplitButton onAction={() => wait(1100)} />
      </div>
    </div>
  );
}
