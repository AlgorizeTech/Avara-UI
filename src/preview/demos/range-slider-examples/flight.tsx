"use client";

import { useState } from "react";

import { RangeSlider, type RangeSliderValue } from "@/components/custom/blocks/RangeSliderBlock";
import { ArrowLeftRightIcon, ArrowRightIcon } from "@/components/custom/ui/animated-icons";

const TRIP_MINUTES = 795;
const remaining = (v: number) => {
  const left = TRIP_MINUTES - v;
  return `-${Math.floor(left / 60)}H ${String(left % 60).padStart(2, "0")}M`;
};

// Bold type seen through a grid of round holes.
const DOT_MATRIX =
  "bg-foreground bg-clip-text font-bold tracking-wider [-webkit-mask-image:radial-gradient(circle,#000_52%,transparent_58%)] [-webkit-mask-size:3.5px_3.5px] [mask-image:radial-gradient(circle,#000_52%,transparent_58%)] [mask-size:3.5px_3.5px]";

function Stop({ code, city, time }: { code: string; city: string; time: string }) {
  return (
    <div>
      <p className={`text-[2.5rem] leading-none ${DOT_MATRIX}`} style={{ WebkitTextFillColor: "transparent" }}>
        {code}
      </p>
      <p className="mt-2 text-lg font-semibold leading-tight text-foreground">{city}</p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{time}</p>
    </div>
  );
}

export default function FlightTracker() {
  const [minutes, setMinutes] = useState<RangeSliderValue>(374);

  return (
    <div className="w-full rounded-[1.75rem] bg-card p-5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-4">
        <div className="flex items-start gap-3">
          <Stop code="YYZ" city="Toronto" time="Mon, 6:14 PM" />
          <ArrowRightIcon className="mt-3 size-6 text-primary" aria-hidden />
          <Stop code="HND" city="Tokyo" time="Tue, 7:14 AM" />
        </div>
        <div className="relative w-full rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 dark:bg-background/50 sm:w-auto sm:min-w-44">
          <p className="text-sm font-semibold text-foreground">ETA 2:15 PM</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Tokyo Time</p>
          <p className="mt-3 text-xs font-bold uppercase tracking-wide text-primary">Dinner in 2:34H</p>
          <span className="absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-card text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.06)]">
            <ArrowLeftRightIcon className="size-3.5" aria-hidden />
          </span>
        </div>
      </div>

      <RangeSlider
        variant="flight"
        label="Flight progress"
        min={0}
        max={TRIP_MINUTES}
        value={minutes}
        onValueChange={setMinutes}
        format={remaining}
        className="mt-5"
      />
    </div>
  );
}
