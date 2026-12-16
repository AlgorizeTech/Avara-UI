"use client";

import { CounterTrendCards } from "@/components/custom/blocks/CounterTrendCardsBlock";

// Each card's dropdown swaps the figure. Colours default to the theme's primary, chart-2 and chart-1.
const stats = [
  {
    title: "Insights", label: "Sales Growth", suffix: "%", shape: "plateau" as const,
    defaultPeriod: "Weekly",
    periods: [{ label: "Daily", value: 12 }, { label: "Weekly", value: 85 }, { label: "Monthly", value: 214 }],
    caption: "Boost your revenue before this month comes to an end",
  },
  {
    title: "Conversion", label: "Higher Conversions", suffix: "%", shape: "wave" as const,
    defaultPeriod: "Weekly",
    periods: [{ label: "Daily", value: 38 }, { label: "Weekly", value: 130 }, { label: "Monthly", value: 402 }],
    caption: "Boost your conversions this month",
  },
  {
    title: "ROI", label: "ROI Performance", suffix: "%", shape: "rise" as const,
    defaultPeriod: "Weekly",
    periods: [{ label: "Daily", value: 90 }, { label: "Weekly", value: 360 }, { label: "Monthly", value: 1180 }],
    caption: "360%+ ROI improvement compared to the previous week",
  },
];

export default function InsightsCounter() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CounterTrendCards stats={stats} />
      </div>
    </div>
  );
}
