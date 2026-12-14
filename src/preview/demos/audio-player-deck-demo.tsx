"use client";

import { AudioPlayerDeck } from "@/components/custom/blocks/AudioPlayerDeckBlock";

export default function AudioPlayerDeckDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <AudioPlayerDeck />
      </div>
    </div>
  );
}
