"use client";

import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import {
  PricingCardsEngine,
  type PricingCardsProps,
  type PricingCardsSkin,
} from "@/components/custom/ui/pricing-cards-kit";

export type { Plan, PricingData, PricingCardsProps } from "@/components/custom/ui/pricing-cards-kit";

const SKIN: PricingCardsSkin = {
  header: {
    badge: "Curated Editions",
    title: "Refined pricing for modern teams",
    subtitle:
      "Thoughtfully structured tiers with priority support and zero hidden platform fees.",
  },
  titleWeight: "font-medium",
  secondaryButton: "pricing-muted",
  cardSurface: (isPopular, border) =>
    isPopular
      ? cn("rounded-[1.75rem] border-2 bg-white dark:bg-card", border, "shadow-[0_1px_2px_rgb(0_0_0/0.06),0_28px_56px_-24px_rgb(0_0_0/0.3)]")
      : "rounded-[1.75rem] border-0 bg-white dark:bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] hover:-translate-y-1",
  badge: (theme, label) => (
    <div
      className={cn(
        "inline-flex items-center gap-3 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors",
        theme.text,
      )}
    >
      <span className="w-6 h-px bg-current opacity-40" />
      <Star className="w-3 h-3 fill-current shrink-0" />
      <span>{label}</span>
      <span className="w-6 h-px bg-current opacity-40" />
    </div>
  ),
  tiltPopular: false,
};

/** Elegant cards: lighter type and an accent border on the popular card. */
export function PricingElegantCards(props: PricingCardsProps) {
  return <PricingCardsEngine skin={SKIN} {...props} />;
}

export default PricingElegantCards;
