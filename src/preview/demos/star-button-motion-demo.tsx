"use client";

import { StarButton } from "@/components/custom/blocks/motion/StarButtonBlock";
import { getButtonThemeStyle } from "@/components/custom/blocks/button-theme";

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function StarButtonMotionDemo({ color = "primary" }: { color?: string }) {
  return (
    <div
      className="w-full h-full flex justify-center p-4 sm:p-8 m-0 min-h-[260px] items-center"
      style={getButtonThemeStyle(color)}
    >
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        <StarButton count={1299} />
        <StarButton icon="upvote" count={128} />
      </div>
    </div>
  );
}
