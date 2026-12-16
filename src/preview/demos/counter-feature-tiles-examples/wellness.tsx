"use client";

import { CounterFeatureTiles } from "@/components/custom/blocks/CounterFeatureTilesBlock";
import { SproutIcon, WindIcon, ZapIcon } from "@/components/custom/ui/animated-icons";

// A wellness app's results: the wide primary tile is the headline.
const stats = [
  { value: 37, suffix: "%", label: "Less stress within the first week. *", icon: SproutIcon },
  { value: 21, suffix: "%", label: "Less procrastination within a month.", icon: WindIcon },
  { value: 87, suffix: "%", label: "Reported stronger bonds after a year.", icon: ZapIcon },
];

export default function WellnessCounter() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CounterFeatureTiles stats={stats} />
      </div>
    </div>
  );
}
