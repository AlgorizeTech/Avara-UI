"use client";

/**
 * @deprecated Pricing is now nine separate registry items, one per design:
 * pricing-cards, pricing-builder, pricing-table, pricing-slider,
 * pricing-typographic, pricing-plans, pricing-scale, pricing-dot-pattern and
 * pricing-plans-pro. This file re-exports all of them so old imports keep
 * working for one release. Import from the per-design files in new code.
 */
import { PricingBuilder as PricingBuilderBase, type PricingBuilderProps } from "./PricingBuilderBlock";
import { PricingCards as PricingCardsBase, type PricingCardsProps } from "./PricingCardsBlock";
import { PricingElegantCards as PricingElegantCardsBase } from "./PricingElegantCardsBlock";
import { PricingBorderedCards as PricingBorderedCardsBase } from "./PricingBorderedCardsBlock";
import {
  PricingDotPattern as PricingDotPatternBase,
  type DotPatternPlanItem,
  type PricingDotPatternProps,
} from "./PricingDotPatternBlock";
import { PricingPlans as PricingPlansBase, type PricingPlansProps } from "./PricingPlansBlock";
import { PricingPlansPro as PricingPlansProBase, type PricingPlansProProps } from "./PricingPlansProBlock";
import { PricingScale as PricingScaleBase, type ScalePlanItem, type PricingScaleProps } from "./PricingScaleBlock";
import { PricingSlider as PricingSliderBase, type PricingSliderProps } from "./PricingSliderBlock";
import { PricingTable as PricingTableBase, type PricingTableProps } from "./PricingTableBlock";
import {
  PricingTypographic as PricingTypographicBase,
  type PricingTypographicProps,
} from "./PricingTypographicBlock";

export type { Plan, PricingData, PricingCardsProps } from "./PricingCardsBlock";
/** @deprecated Each skin is its own component now. */
export type PricingCardsVariant = "default" | "elegant" | "bordered";
export type { PricingBuilderModule, PricingBuilderProps } from "./PricingBuilderBlock";
export type {
  TableFeature,
  TableSection,
  PricingTableData,
  PricingTableProps,
} from "./PricingTableBlock";
export type { PricingSliderProps } from "./PricingSliderBlock";
export type {
  PricingTypographicPlan,
  PricingTypographicGroups,
  PricingTypographicPackages,
  PricingTypographicProps,
} from "./PricingTypographicBlock";
export type { PricingServiceOption, PricingPlansProps } from "./PricingPlansBlock";
export type { ScalePlanItem, PricingScaleProps } from "./PricingScaleBlock";
export type { DotPatternPlanItem, PricingDotPatternProps } from "./PricingDotPatternBlock";
export type { PlansProItem, PricingPlansProProps } from "./PricingPlansProBlock";
/** @deprecated Each design is its own component now; `variant` only applies to PricingCards. */
export type PricingVariant =
  | "default"
  | "dot-pattern"
  | "scale"
  | "plans-pro"
  | "elegant"
  | "bordered"
  | "builder"
  | "table"
  | "slider"
  | "typographic"
  | "plans";

/** Accepted and ignored: `variant` never did anything on these components. */
interface LegacyVariant {
  /** @deprecated Ignored. */
  variant?: PricingVariant;
}

/**
 * @deprecated Use `PricingCards` from PricingCardsBlock for the four card skins,
 * and PricingScale, PricingDotPattern or PricingPlansPro for the other designs.
 */
export function PricingCards({
  variant = "default",
  ...props
}: PricingCardsProps & { variant?: PricingVariant }) {
  const { data, title, subtitle, badgeText, color = "primary", counting = true, linkComponent: LinkComp = "a" } = props;

  if (variant === "dot-pattern") {
    const currentTab = data.tabs[0];
    const convertedPlans: DotPatternPlanItem[] = currentTab.plans.map((p) => ({
      id: p.id,
      badgeTag: p.title.toUpperCase(),
      price: p.price.startsWith("$") ? p.price : `$${p.price}`,
      period: p.period ? `/${p.period}` : undefined,
      description: p.subtitle,
      buttonText: p.buttonText,
      featured: p.popular,
      featuresTitle: "What's included:",
      features: p.features,
    }));
    return (
      <PricingDotPatternBase
        title={title}
        subtitle={subtitle}
        badgeText={badgeText}
        plans={convertedPlans}
        color={color}
        counting={counting}
        linkComponent={LinkComp}
      />
    );
  }

  if (variant === "scale") {
    const scaleFormattedPlans: { monthly: ScalePlanItem[]; annually: ScalePlanItem[] } & Record<string, ScalePlanItem[]> = {
      monthly: [],
      annually: [],
    };
    data.tabs.forEach((tab) => {
      scaleFormattedPlans[tab.id] = tab.plans.map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.subtitle,
        price: p.price.startsWith("$") ? p.price : `$${p.price}`,
        period: p.period ? `/${p.period}` : undefined,
        buttonText: p.buttonText,
        popular: p.popular,
        icon: p.icon,
        featuresTitle: "WHAT'S INCLUDED:",
        features: p.features,
      }));
    });
    return (
      <PricingScaleBase
        title={title}
        subtitle={subtitle}
        badgeText={badgeText}
        plans={scaleFormattedPlans}
        color={color}
        counting={counting}
        linkComponent={LinkComp}
      />
    );
  }

  if (variant === "plans-pro") {
    return (
      <PricingPlansProBase
        title={title}
        subtitle={subtitle}
        badgeText={badgeText}
        color={color}
        counting={counting}
        linkComponent={LinkComp}
      />
    );
  }

  if (variant === "elegant") return <PricingElegantCardsBase {...props} />;
  if (variant === "bordered") return <PricingBorderedCardsBase {...props} />;
  return <PricingCardsBase {...props} />;
}

/** @deprecated Import `PricingBuilder` from PricingBuilderBlock. */
export function PricingBuilder({ variant: _variant, ...props }: PricingBuilderProps & LegacyVariant) {
  return <PricingBuilderBase {...props} />;
}

/** @deprecated Import `PricingTable` from PricingTableBlock. */
export function PricingTable({ variant: _variant, ...props }: PricingTableProps & LegacyVariant) {
  return <PricingTableBase {...props} />;
}

/** @deprecated Import `PricingSlider` from PricingSliderBlock. */
export function PricingSlider({ variant: _variant, ...props }: PricingSliderProps & LegacyVariant) {
  return <PricingSliderBase {...props} />;
}

/** @deprecated Import `PricingTypographic` from PricingTypographicBlock. */
export function PricingTypographic({ variant: _variant, ...props }: PricingTypographicProps & LegacyVariant) {
  return <PricingTypographicBase {...props} />;
}

/** @deprecated Import `PricingPlans` from PricingPlansBlock. */
export function PricingPlans({ variant: _variant, ...props }: PricingPlansProps & LegacyVariant) {
  return <PricingPlansBase {...props} />;
}

/** @deprecated Import `PricingScale` from PricingScaleBlock. */
export function PricingScale({ variant: _variant, ...props }: PricingScaleProps & LegacyVariant) {
  return <PricingScaleBase {...props} />;
}

/** @deprecated Import `PricingDotPattern` from PricingDotPatternBlock. */
export function PricingDotPattern({ variant: _variant, ...props }: PricingDotPatternProps & LegacyVariant) {
  return <PricingDotPatternBase {...props} />;
}

/** @deprecated Import `PricingPlansPro` from PricingPlansProBlock. */
export function PricingPlansPro({ variant: _variant, ...props }: PricingPlansProProps & LegacyVariant) {
  return <PricingPlansProBase {...props} />;
}

export default PricingCards;
