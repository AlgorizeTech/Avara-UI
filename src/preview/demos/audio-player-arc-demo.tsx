"use client";

import { AudioPlayerArc } from "@/components/custom/blocks/AudioPlayerArcBlock";

export default function AudioPlayerArcDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <AudioPlayerArc defaultIndex={1} />
      </div>
    </div>
  );
}
