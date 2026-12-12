"use client";

import { VoiceNote } from "@/components/custom/blocks/VoiceNoteBlock";

export default function VoiceNoteDemo({
  initialState = "idle",
  themeColor,
  color,
}: {
  initialState?: "idle" | "recording" | "recorded";
  themeColor?: string;
  color?: string;
}) {
  const accent = themeColor || color;

  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-24 px-4 pb-14 pt-20 sm:px-6 md:px-8">
        <VoiceNote variant="default" initialState={initialState} themeColor={accent} />
        <VoiceNote variant="aurora" initialState={initialState} themeColor={accent} />
      </div>
    </div>
  );
}
