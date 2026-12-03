"use client";

import { useState } from "react";

import { CircularRangeSlider, type RangeSliderValue } from "@/components/custom/blocks/RangeSliderBlock";
import { WindIcon } from "@/components/custom/ui/animated-icons";

export default function Thermostat() {
  const [temp, setTemp] = useState<RangeSliderValue>(22);
  const target = temp as number;

  return (
    <div className="w-full rounded-[1.75rem] bg-card p-5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="flex items-center justify-between">
        <p className="text-base font-semibold tracking-tight text-foreground">Living room</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <WindIcon className="size-3.5" aria-hidden />
          {target < 24 ? "Cooling" : "Idle"}
        </span>
      </div>

      <div className="flex justify-center py-5">
        <CircularRangeSlider
          label="Temperature"
          min={16}
          max={30}
          value={temp}
          onValueChange={setTemp}
          format={(v) => `${v}°`}
          className="max-w-56"
        >
          {/* Children are drawn in the middle of the ring. */}
          <div>
            <p className="text-5xl font-semibold tracking-tight tabular-nums text-foreground">{target}°</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Target</p>
          </div>
        </CircularRangeSlider>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 dark:bg-background/50">
          <p className="text-xs text-muted-foreground">Inside</p>
          <p className="text-xl font-semibold tracking-tight tabular-nums text-foreground">24°</p>
        </div>
        <div className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 dark:bg-background/50">
          <p className="text-xs text-muted-foreground">Humidity</p>
          <p className="text-xl font-semibold tracking-tight tabular-nums text-foreground">48%</p>
        </div>
      </div>
    </div>
  );
}
