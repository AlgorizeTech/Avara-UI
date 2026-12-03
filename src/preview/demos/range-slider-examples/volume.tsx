"use client";

import { useState } from "react";

import { RangeSlider, type RangeSliderValue } from "@/components/custom/blocks/RangeSliderBlock";
import { MusicIcon, Volume2Icon, VolumeXIcon } from "@/components/custom/ui/animated-icons";

export default function PlayerVolume() {
  const [volume, setVolume] = useState<RangeSliderValue>(64);
  const level = volume as number;

  return (
    <div className="w-full rounded-[1.75rem] bg-card p-5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="flex items-center gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-[1.25rem] bg-primary text-primary-foreground shadow-[0_12px_24px_-12px_color-mix(in_oklab,var(--primary)_70%,transparent)]">
          <MusicIcon className="size-7" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold tracking-tight text-foreground">Golden Hour Drive</p>
          <p className="truncate text-sm text-muted-foreground">Night Signals · 3:42</p>
        </div>
      </div>

      <div className="mt-5 rounded-[1.25rem] bg-[#F7F7F6] px-4 pb-3 pt-4 dark:bg-background/50">
        <div className="mb-1 flex items-center justify-between">
          <p className="text-xs font-medium text-muted-foreground">Volume</p>
          <p className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">{level}%</p>
        </div>
        <div className="flex items-center gap-3">
          {level === 0 ? (
            <VolumeXIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          ) : (
            <Volume2Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          )}
          <RangeSlider label="Volume" value={volume} onValueChange={setVolume} format={(v) => `${v}%`} />
        </div>
      </div>
    </div>
  );
}
