"use client";

import { CounterSection } from "@/components/custom/blocks/CounterSectionBlock";
import { GlobeIcon, StoreIcon, TruckIcon, WalletIcon } from "@/components/custom/ui/animated-icons";

// A payments company's growth numbers: one card per stat, with the count blurring in digit by digit.
const stats = [
  { value: 3.8, decimals: 1, prefix: "$", suffix: "B", label: "Processed in 2025", sublabel: "vs last year", change: "+41%", icon: WalletIcon },
  { value: 48000, suffix: "+", label: "Active merchants", sublabel: "new this quarter", change: "+3,200", icon: StoreIcon },
  { value: 120, suffix: "+", label: "Countries", sublabel: "and 135 currencies", icon: GlobeIcon },
  { value: 1.4, decimals: 1, suffix: " days", label: "Average payout", sublabel: "faster than last year", icon: TruckIcon },
];

export default function MarketplaceCounter() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CounterSection
          effect="blur"
          eyebrow="Growth"
          heading="The numbers behind every checkout"
          stats={stats}
        />
      </div>
    </div>
  );
}
