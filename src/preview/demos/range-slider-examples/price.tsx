"use client";

import { useState } from "react";

import { RangeSlider, type RangeSliderValue } from "@/components/custom/blocks/RangeSliderBlock";

const usd = (v: number) => `$${v.toLocaleString("en-US")}`;

// Listings per $40 bucket, $0 to $1,000.
const LISTINGS = [3, 5, 8, 12, 18, 24, 31, 38, 42, 40, 36, 33, 29, 26, 22, 19, 15, 12, 9, 7, 5, 4, 3, 2, 2];
const PEAK = Math.max(...LISTINGS);

export default function PriceFilter() {
  const [price, setPrice] = useState<RangeSliderValue>([240, 720]);
  const [lo, hi] = price as [number, number];
  const stays = LISTINGS.reduce((n, count, i) => (i * 40 + 20 >= lo && i * 40 + 20 <= hi ? n + count : n), 0);

  return (
    <div className="w-full rounded-[1.75rem] bg-card p-5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold tracking-tight text-foreground">Price per night</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Lisbon, 12 to 15 June</p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tabular-nums text-primary">
          {stays} stays
        </span>
      </div>

      {/* The bars share the slider's inset, so each one sits over its own price. */}
      <div className="mx-3 mt-6 flex h-16 items-end gap-[3px]" aria-hidden>
        {LISTINGS.map((count, i) => {
          const mid = i * 40 + 20;
          return (
            <span
              key={i}
              className={`flex-1 rounded-[4px] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                mid >= lo && mid <= hi ? "bg-primary" : "bg-muted"
              }`}
              style={{ height: `${Math.max(8, (count / PEAK) * 100)}%` }}
            />
          );
        })}
      </div>

      <RangeSlider
        label="Price per night"
        min={0}
        max={1000}
        step={10}
        value={price}
        onValueChange={setPrice}
        marks={[0, 250, 500, 750, 1000]}
        format={usd}
        className="mt-2"
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 dark:bg-background/50">
          <p className="text-xs text-muted-foreground">Minimum</p>
          <p className="text-xl font-semibold tracking-tight tabular-nums text-foreground">{usd(lo)}</p>
        </div>
        <div className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 dark:bg-background/50">
          <p className="text-xs text-muted-foreground">Maximum</p>
          <p className="text-xl font-semibold tracking-tight tabular-nums text-foreground">
            {hi >= 1000 ? `${usd(hi)}+` : usd(hi)}
          </p>
        </div>
      </div>
    </div>
  );
}
