"use client";

import { CounterDividerGrid } from "@/components/custom/blocks/CounterDividerGridBlock";

const stats = [
  { value: 65, suffix: "%", label: "Reduced Job" },
  { value: 1.5, decimals: 1, prefix: "$", suffix: "M", label: "Reduced Expenses" },
  { value: 50, suffix: "%", label: "Reduced Search" },
  { value: 75, suffix: "%", label: "Reduced Clicks" },
  { value: 65, suffix: "%", label: "Increase Efficiency" },
  { value: 50, suffix: "%", label: "Reduced Time" },
];

export default function PlatformCounter() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CounterDividerGrid
          badge="Our Statistics"
          heading="Various Statistics That We Have"
          description="We have various statistics about our platform which we update automatically every time. You can also see our platform provides many benefits."
          stats={stats}
        />
      </div>
    </div>
  );
}
