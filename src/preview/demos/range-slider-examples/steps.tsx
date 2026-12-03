"use client";

import { useState } from "react";

import { RangeSlider, type RangeSliderValue } from "@/components/custom/blocks/RangeSliderBlock";
import { UsersIcon } from "@/components/custom/ui/animated-icons";

const PRICE_PER_SEAT = 12;
const seats = (v: number) => `${v} ${v === 1 ? "seat" : "seats"}`;

export default function TeamSize() {
  const [team, setTeam] = useState<RangeSliderValue>(4);
  const count = team as number;

  return (
    <div className="w-full rounded-[1.75rem] bg-card p-5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
            <UsersIcon className="size-5" aria-hidden />
          </span>
          <p className="text-sm font-medium text-foreground">Team size</p>
        </div>
        <p className="text-3xl font-semibold tracking-tight tabular-nums text-foreground">{seats(count)}</p>
      </div>

      <RangeSlider
        variant="dotted"
        label="Team size"
        min={1}
        max={10}
        value={team}
        onValueChange={setTeam}
        format={seats}
      />

      <div className="mt-5 flex items-center justify-between rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 dark:bg-background/50">
        <div>
          <p className="text-xs text-muted-foreground">${PRICE_PER_SEAT} per seat</p>
          <p className="text-xl font-semibold tracking-tight tabular-nums text-foreground">
            ${count * PRICE_PER_SEAT}
            <span className="ml-1 text-xs font-medium text-muted-foreground">/ month</span>
          </p>
        </div>
        <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground">
          Start trial
        </span>
      </div>
    </div>
  );
}
