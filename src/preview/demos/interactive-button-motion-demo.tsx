"use client";

import { InteractiveButton } from "@/components/custom/blocks/motion/InteractiveButtonBlock";
import { getButtonThemeStyle } from "@/components/custom/blocks/button-theme";

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function InteractiveButtonMotionDemo({ color = "primary" }: { color?: string }) {
  return (
    <div
      className="w-full h-full flex justify-center p-4 sm:p-8 m-0 min-h-[260px] items-center"
      style={getButtonThemeStyle(color)}
    >
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        <InteractiveButton
          action={async (progress) => {
            for (let p = 0; p <= 100; p += 10) {
              progress(p / 100);
              await wait(160);
            }
          }}
        >
          Download
        </InteractiveButton>
      </div>
    </div>
  );
}
