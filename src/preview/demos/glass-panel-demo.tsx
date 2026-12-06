"use client";

import {
  GlassBackdrop,
  GlassPanel,
  type SurfaceVariant,
} from "@/components/custom/blocks/GlassPanelBlock";
import { cn } from "@/lib/utils";

const SOFT_GLASS_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80";

const ITINERARY = [
  { time: "Sat · 07:30", title: "Valley loop trail", meta: "12 km · moderate" },
  { time: "Sat · 13:00", title: "Lakeside lunch", meta: "Packed from the lodge" },
  { time: "Sun · 05:45", title: "Sunrise at the ridge", meta: "Golden hour at 06:20" },
];

const FORECAST = [
  ["Sat", "18° / 7°"],
  ["Sun", "16° / 5°"],
  ["Mon", "13° / 4°"],
];

export default function GlassPanelDemo({
  variant = "liquid-glass",
  rounded = true,
}: {
  /** The two surfaces the docs show: `liquid-glass` and `glass` (soft glass over a photo). */
  variant?: SurfaceVariant;
  rounded?: boolean;
}) {
  return (
    <GlassBackdrop
      variant={variant}
      bgImage={variant === "glass" ? SOFT_GLASS_IMAGE : undefined}
      wrapperClassName={variant === "liquid-glass" ? "lg:w-full lg:max-w-full" : undefined}
      gridClassName="p-4 sm:p-6"
      className={cn(
        "w-full max-w-full h-auto min-h-0 lg:h-full lg:min-h-[520px]",
        rounded && "rounded-[var(--radius-3xl,2rem)]",
      )}
    >
      <GlassPanel shape="slab" className="flex flex-col justify-between gap-10 p-5 sm:p-7 md:col-span-4 lg:col-span-8">
        <div className="flex flex-wrap items-center gap-2">
          <GlassPanel shape="capsule" className="px-3 py-1 text-xs font-medium">
            12–14 Sep
          </GlassPanel>
          <GlassPanel shape="capsule" className="px-3 py-1 text-xs font-medium">
            2 travellers
          </GlassPanel>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground/70">Weekend escape</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">Three days in the mountains</h2>
          <p className="mt-2 max-w-md text-sm text-foreground/70">
            Two trail days, one sunrise and a lodge with a wood stove. Everything is booked except the last dinner.
          </p>
        </div>
      </GlassPanel>

      <GlassPanel shape="tile" className="flex flex-col justify-between gap-6 p-5 sm:p-6 md:col-span-2 lg:col-span-4">
        <div>
          <p className="text-sm font-medium text-foreground/70">Forecast</p>
          <p className="mt-1 text-5xl font-semibold tracking-tight tabular-nums">18°</p>
          <p className="text-sm text-foreground/70">Clear skies · low 6°</p>
        </div>
        <ul className="space-y-2 text-sm">
          {FORECAST.map(([day, temp]) => (
            <li key={day} className="flex items-center justify-between text-foreground/70">
              <span>{day}</span>
              <span className="font-medium tabular-nums text-foreground">{temp}</span>
            </li>
          ))}
        </ul>
      </GlassPanel>

      <GlassPanel shape="tile" className="p-5 sm:p-6 md:col-span-3 lg:col-span-7">
        <p className="text-sm font-semibold">Itinerary</p>
        <ol className="mt-4 space-y-4">
          {ITINERARY.map((step, i) => (
            <li key={step.title} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className="mt-1.5 size-2 rounded-full bg-foreground" />
                {i < ITINERARY.length - 1 && <span className="mt-1 w-px flex-1 bg-foreground/20" />}
              </div>
              <div className="pb-1">
                <p className="text-xs text-foreground/60">{step.time}</p>
                <p className="text-sm font-medium">{step.title}</p>
                <p className="text-xs text-foreground/60">{step.meta}</p>
              </div>
            </li>
          ))}
        </ol>
      </GlassPanel>

      <GlassPanel
        shape="tile"
        interactive
        className="flex flex-col justify-between gap-6 p-5 sm:p-6 md:col-span-3 lg:col-span-5"
      >
        <div>
          <p className="text-sm font-medium text-foreground/70">Stay</p>
          <p className="mt-1 text-lg font-semibold tracking-tight">Alpine Lodge</p>
          <p className="text-sm text-foreground/70">2 nights · wood-stove cabin</p>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-3xl font-semibold tracking-tight tabular-nums">
            $184<span className="text-sm font-normal text-foreground/60"> / night</span>
          </p>
          <span className="text-sm font-medium">Reserve →</span>
        </div>
      </GlassPanel>
    </GlassBackdrop>
  );
}
