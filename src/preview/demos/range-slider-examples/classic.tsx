"use client";

import { useState } from "react";

import { RangeSlider, type RangeSliderValue } from "@/components/custom/blocks/RangeSliderBlock";
import { ClockIcon } from "@/components/custom/ui/animated-icons";

const hour = (v: number) => {
  const h = v % 12 === 0 ? 12 : v % 12;
  return `${h}:00 ${v < 12 || v === 24 ? "AM" : "PM"}`;
};

export default function WorkingHours() {
  const [hours, setHours] = useState<RangeSliderValue>([9, 17]);
  const [from, to] = hours as [number, number];

  return (
    <div className="w-full rounded-[1.75rem] bg-card p-5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
          <ClockIcon className="size-5" aria-hidden />
        </span>
        <div>
          <p className="text-sm font-medium text-foreground">Working hours</p>
          <p className="text-xs text-muted-foreground">Bookings open only inside this window</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {[
          { name: "Opens", value: from },
          { name: "Closes", value: to },
        ].map((t) => (
          <div key={t.name} className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 dark:bg-background/50">
            <p className="text-xs text-muted-foreground">{t.name}</p>
            <p className="text-lg font-semibold tracking-tight tabular-nums text-foreground">{hour(t.value)}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 px-1">
        <RangeSlider
          variant="classic"
          label="Working hours"
          min={6}
          max={22}
          value={hours}
          onValueChange={setHours}
          marks={[6, 9, 12, 15, 18, 22]}
          format={hour}
          formatMark={String}
        />
      </div>

      <p className="mt-5 text-center text-xs text-muted-foreground">
        {to - from} open hours a day
      </p>
    </div>
  );
}
