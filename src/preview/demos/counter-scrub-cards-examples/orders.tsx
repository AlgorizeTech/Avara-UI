"use client";

import { CounterScrubCards } from "@/components/custom/blocks/CounterScrubCardsBlock";

const series = (values: number[]) =>
  values.map((value, i) => ({ label: `${String(i + 1).padStart(2, "0")} Apr, 2025`, value }));

// Point at a curve (or focus it and use the arrow keys) to read any day.
const stats = [
  {
    title: "Total orders", value: 1054, note: "+330 today", change: "56.4%", trend: "up" as const,
    period: "Past 30 days", tone: "positive" as const, defaultIndex: 3,
    series: series([12, 16, 18, 20, 24, 30, 38, 50, 66, 88, 114, 142, 170, 196, 218, 236, 250, 262, 270, 276, 281, 285, 288, 291, 293, 295, 296, 297, 298, 300]),
  },
  {
    title: "Unfulfilled", value: 233, note: "18 today", change: "21.8%", trend: "up" as const,
    period: "Past 30 days", tone: "negative" as const, defaultIndex: 19,
    series: series([2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 6, 6, 7, 7, 8, 9, 9, 10, 11, 12, 16, 22, 30, 42, 58, 76, 98, 124, 152, 180]),
  },
];

export default function OrdersCounter() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CounterScrubCards stats={stats} />
      </div>
    </div>
  );
}
