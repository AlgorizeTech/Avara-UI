"use client";

import { cn } from "@/lib/utils";
import { Zap } from "lucide-react";
import {
  PricingCardsEngine,
  type PricingCardsProps,
  type PricingCardsSkin,
} from "@/components/custom/ui/pricing-cards-kit";

export type { Plan, PricingData, PricingCardsProps } from "@/components/custom/ui/pricing-cards-kit";

const SKIN: PricingCardsSkin = {
  header: {
    badge: "NO-NONSENSE PRICING",
    title: "Bold plans with zero surprises",
    subtitle:
      "Hard-hitting features, transparent flat rates, and instant setup for ambitious builders.",
  },
  titleWeight: "font-extrabold uppercase tracking-tighter",
  secondaryButton: "pricing-muted",
  cardSurface: (isPopular, border) =>
    isPopular
      ? cn(
          "border-2",
          border,
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[10px_10px_0px_0px_rgba(255,255,255,1)] hover:-translate-x-1 hover:-translate-y-1 z-10",
        )
      : "border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:-translate-x-1 hover:-translate-y-1",
  badge: (theme, label) => (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-lg border-2 border-foreground text-[11px] font-extrabold uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]",
        theme.bg,
      )}
    >
      <Zap className="w-3.5 h-3.5 fill-current" />
      <span>{label}</span>
    </div>
  ),
  tiltPopular: false,
};

/** Bordered cards: square, thick borders with offset shadows. */
export function PricingBorderedCards(props: PricingCardsProps) {
  return <PricingCardsEngine skin={SKIN} {...props} />;
}

export default PricingBorderedCards;
