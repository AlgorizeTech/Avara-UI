"use client";

import { cn } from "@/lib/utils";
import { Check, CheckCircle2, HelpCircle, Minus } from "lucide-react";
import React from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import Button from "./Button";

// ==========================================
// 3. PRICING TABLE (COMPARISON)
// ==========================================
export interface TableFeature {
  name: string;
  values: (string | boolean)[];
  helpText?: string;
}
export interface TableSection {
  title: string;
  features: TableFeature[];
}
export interface PricingTableData {
  plans: {
    id: string;
    title: string;
    price: string;
    buttonText: string;
    featured?: boolean;
  }[];
  sections: TableSection[];
}

export interface PricingTableProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  data: PricingTableData;
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: React.ElementType;
}

export function PricingTable({
  badgeText = "Feature Matrix",
  title = "Compare every plan in detail",
  subtitle = "Inspect limits, security controls, and support SLAs side by side across all tiers.",
  data,
  color = "primary",
  counting = true,
}: PricingTableProps) {
  const { theme, style } = getThemeStyles(color);
  const renderFeatureValue = (value: string | boolean) => {
    if (value === true)
      return <Check className={cn("w-5 h-5 mx-auto", theme.text)} />;
    if (value === false)
      return (
        <Minus className="w-5 h-5 text-muted-foreground/40 mx-auto" />
      );
    return (
      <span className="text-sm font-medium text-foreground">
        {value}
      </span>
    );
  };

  const FeatureLabel = ({ feature }: { feature: TableFeature }) => (
    <>
      {feature.name}
      {feature.helpText && (
        <span className="group relative cursor-help">
          <HelpCircle className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 p-2 bg-popover text-popover-foreground border border-border shadow-md text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 text-center block">
            {feature.helpText}
          </span>
        </span>
      )}
    </>
  );

  return (
    <div className="@container/pricing w-full h-full" style={style}>
      <div className="flex flex-col gap-6 @min-[52rem]/pricing:hidden w-full h-full">
        {(badgeText || title || subtitle) && (
          <div className="p-6 rounded-lg border border-border bg-background shadow-sm space-y-2.5 text-left">
            {badgeText && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted border border-border text-[11px] font-semibold uppercase tracking-wider text-foreground">
                <CheckCircle2 className={cn("w-3.5 h-3.5", theme.text)} />
                <span>{badgeText}</span>
              </div>
            )}
            {title && (
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {data.plans.map((plan, pIdx) => (
          <div
            key={plan.id}
            className={cn(
              "overflow-hidden rounded-lg border bg-background shadow-sm",
              plan.featured
                ? theme.border
                : "border-border",
            )}
          >
            <div
              className={cn(
                "p-6 border-b border-border",
                plan.featured
                  ? theme.bgSoft
                  : "bg-muted",
              )}
            >
              <h4
                className={cn(
                  "text-lg font-semibold",
                  plan.featured ? theme.text : "text-foreground",
                )}
              >
                {plan.title}
              </h4>
              <div className="text-3xl font-bold text-foreground mb-5">
                {plan.price.startsWith("$") ? "$" : ""}
                <AnimatedPrice value={plan.price} counting={counting} />
              </div>
              <Button
                variant={plan.featured ? "pricing-glow" : "pricing-outline"}
                className={cn("w-full", plan.featured && theme.bg)}
              >
                {plan.buttonText}
              </Button>
            </div>
            {data.sections.map((section, sIdx) => (
              <div key={sIdx}>
                <div className="px-6 py-2.5 bg-muted/80 border-b border-border font-semibold text-xs text-foreground uppercase tracking-wider">
                  {section.title}
                </div>
                {section.features.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="px-6 py-3 flex items-center justify-between gap-4 border-b border-border last:border-b-0"
                  >
                    <span className="flex items-center gap-2 text-sm text-muted-foreground min-w-0">
                      <FeatureLabel feature={feature} />
                    </span>
                    <span className="shrink-0">
                      {renderFeatureValue(feature.values[pIdx])}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="hidden @min-[52rem]/pricing:block w-full h-full overflow-hidden border border-border rounded-lg bg-background shadow-sm">
        {(badgeText || title || subtitle) && (
          <div className="px-6 py-6 bg-card border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              {badgeText && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted border border-border text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  <CheckCircle2 className={cn("w-3.5 h-3.5", theme.text)} />
                  <span>{badgeText}</span>
                </div>
              )}
              {title && (
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        )}
        <div className="w-full h-full overflow-x-auto">
          <div className="w-full h-full min-w-[800px]">
            <div className="grid grid-cols-4 bg-muted border-b border-border">
              <div className="p-6 flex items-end">
                <h3 className="font-semibold text-xl text-foreground">
                  Compare Plans
                </h3>
              </div>
              {data.plans.map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    "p-6 text-center border-l border-border relative",
                    plan.featured ? theme.bgSoft : "",
                  )}
                >
                  {plan.featured && (
                    <div
                      className={cn("absolute top-0 left-0 w-full h-1", theme.bg)}
                    />
                  )}
                  <h4
                    className={cn(
                      "text-lg font-semibold mb-2",
                      plan.featured
                        ? theme.text
                        : "text-foreground",
                    )}
                  >
                    {plan.title}
                  </h4>
                  <div className="text-3xl font-bold text-foreground mb-6">
                    {plan.price.startsWith("$") ? "$" : ""}
                    <AnimatedPrice value={plan.price} counting={counting} />
                  </div>
                  <Button
                    variant={plan.featured ? "pricing-glow" : "pricing-outline"}
                    className={cn("w-full", plan.featured && theme.bg)}
                  >
                    {plan.buttonText}
                  </Button>
                </div>
              ))}
            </div>
            {data.sections.map((section, sIdx) => (
              <div key={sIdx}>
                <div className="grid grid-cols-4 bg-muted/80 border-b border-border">
                  <div className="p-4 font-semibold text-sm text-foreground uppercase tracking-wider">
                    {section.title}
                  </div>
                  <div className="border-l border-border"></div>
                  <div className="border-l border-border"></div>
                  <div className="border-l border-border"></div>
                </div>
                {section.features.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="grid grid-cols-4 border-b border-border transition-colors"
                  >
                    <div className="p-4 flex items-center gap-2 text-sm text-muted-foreground">
                      <FeatureLabel feature={feature} />
                    </div>
                    {feature.values.map((val, vIdx) => (
                      <div
                        key={vIdx}
                        className={cn(
                          "p-4 flex items-center justify-center border-l border-border",
                          data.plans[vIdx].featured ? theme.bgSoft : "",
                        )}
                      >
                        {renderFeatureValue(val)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
