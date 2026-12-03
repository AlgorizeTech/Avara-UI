"use client";

import { useState } from "react";

import { RangeSlider, type RangeSliderValue } from "@/components/custom/blocks/RangeSliderBlock";
import { SlidersHorizontalIcon, SparklesIcon } from "@/components/custom/ui/animated-icons";

export default function Appearance() {
  const [scale, setScale] = useState<RangeSliderValue>(1.2);
  const [opacity, setOpacity] = useState<RangeSliderValue>(100);
  const [blur, setBlur] = useState<RangeSliderValue>(0);

  return (
    <div className="w-full rounded-[1.75rem] bg-card p-5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary">
          <SlidersHorizontalIcon className="size-4" aria-hidden />
        </span>
        <p className="text-base font-semibold tracking-tight text-foreground">Appearance</p>
      </div>

      {/* A live swatch, so each tile has a visible effect. */}
      <div className="grid h-32 place-items-center overflow-hidden rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50">
        <span
          className="grid size-16 place-items-center rounded-[1.25rem] bg-primary text-primary-foreground shadow-[0_14px_28px_-12px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition-[transform,opacity,filter] duration-200 ease-out motion-reduce:transition-none"
          style={{
            transform: `scale(${scale as number})`,
            opacity: (opacity as number) / 100,
            filter: `blur(${blur as number}px)`,
          }}
        >
          <SparklesIcon className="size-7" aria-hidden />
        </span>
      </div>

      <div className="mt-3 space-y-2.5">
        <RangeSlider
          variant="tile"
          label="Scale"
          min={0.4}
          max={2}
          step={0.1}
          value={scale}
          onValueChange={setScale}
          format={(v) => `${v.toFixed(1)}×`}
        />
        <RangeSlider
          variant="tile"
          label="Opacity"
          min={10}
          max={100}
          step={5}
          value={opacity}
          onValueChange={setOpacity}
          format={(v) => `${v}%`}
        />
        <RangeSlider
          variant="tile"
          label="Blur"
          min={0}
          max={12}
          value={blur}
          onValueChange={setBlur}
          format={(v) => `${v}px`}
        />
      </div>
    </div>
  );
}
