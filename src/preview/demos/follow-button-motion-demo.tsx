"use client";

import { FollowButton } from "@/components/custom/blocks/motion/FollowButtonBlock";
import { getButtonThemeStyle } from "@/components/custom/blocks/button-theme";

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function FollowButtonMotionDemo({ color = "primary" }: { color?: string }) {
  return (
    <div
      className="w-full h-full flex justify-center p-4 sm:p-8 m-0 min-h-[260px] items-center"
      style={getButtonThemeStyle(color)}
    >
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        <FollowButton name="Ada Lovelace" />
      </div>
    </div>
  );
}
