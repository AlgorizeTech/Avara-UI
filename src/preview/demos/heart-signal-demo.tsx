"use client";

import { HeartSignal, type HeartSignalVariant } from "@/components/custom/blocks/HeartSignalBlock";

export default function HeartSignalDemo({
  variant = "monitor",
  bpm = 72,
}: {
  variant?: HeartSignalVariant;
  bpm?: number;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        <HeartSignal key={variant} variant={variant} bpm={bpm} />
      </div>
    </div>
  );
}
