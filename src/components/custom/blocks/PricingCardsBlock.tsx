"use client";

import { cn } from "@/lib/utils";
import { Rocket } from "lucide-react";
import {
  PricingCardsEngine,
  type PricingCardsProps,
  type PricingCardsSkin,
} from "@/components/custom/ui/pricing-cards-kit";

export type { Plan, PricingData, PricingCardsProps } from "@/components/custom/ui/pricing-cards-kit";

const SKIN: PricingCardsSkin = {
  header: {
    badge: "Subscription Tiers",
    title: "Flexible plans built for every stage of growth",
    subtitle:
      "Start small and upgrade as your audience expands. Switch between monthly and annual billing anytime.",
  },
  titleWeight: "font-semibold",
  secondaryButton: "pricing-muted",
  cardSurface: () => "rounded-[1.75rem] border-0 bg-white dark:bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] hover:-translate-y-1",
  badge: (theme, label) => (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-lg border text-[11px] font-semibold tracking-wide shadow-2xs transition-colors",
        theme.bgSoft,
        theme.border,
      )}
    >
      <Rocket className={cn("w-3.5 h-3.5", theme.text)} />
      <span>{label}</span>
    </div>
  ),
  tiltPopular: true,
};

/** Tiered cards: soft shadows, a tilting popular card. */
export function PricingCards(props: PricingCardsProps) {
  return <PricingCardsEngine skin={SKIN} {...props} />;
}

export default PricingCards;
