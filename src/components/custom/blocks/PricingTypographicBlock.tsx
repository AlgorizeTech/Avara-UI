"use client";

import { cn } from "@/lib/utils";
import { ArrowRight, Star } from "lucide-react";
import React, { useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import { ToggleGroup, ToggleGroupItem } from "./ToggleGroupBlock";
import Button from "./Button";

// ==========================================
// 5. TYPOGRAPHIC MENU
// ==========================================
export interface PricingTypographicPlan {
  id: string | number;
  name: string;
  price: string | number;
  description: string;
  features: string[];
  isFeatured: boolean;
  billingCycle?: "monthly" | "yearly" | string;
}

/** Plans already split by billing cycle, optionally one level down. */
export interface PricingTypographicGroups {
  monthly?: PricingTypographicPlan[];
  yearly?: PricingTypographicPlan[];
  packages?: PricingTypographicGroups;
  data?: PricingTypographicGroups;
}

/**
 * Either a flat list, where each plan carries its own `billingCycle`, or a
 * grouped object. Both are accepted; the block sorts it out.
 */
export type PricingTypographicPackages =
  | PricingTypographicPlan[]
  | PricingTypographicGroups;

export interface PricingTypographicProps {
  packages: PricingTypographicPackages;
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: React.ElementType;
}

export function PricingTypographic({
  packages,
  color = "primary",
  counting = true,
  linkComponent: LinkComp = "a",
}: PricingTypographicProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly",
  );
  const [selectedPlanId, setSelectedPlanId] = useState<string | number | null>(
    null,
  );
  const { theme, style } = getThemeStyles(color);

  let monthlyPlans: PricingTypographicPlan[] = [];
  let yearlyPlans: PricingTypographicPlan[] = [];

  if (Array.isArray(packages)) {
    monthlyPlans = packages.filter(
      (p) => p.billingCycle?.toLowerCase() === "monthly",
    );
    yearlyPlans = packages.filter(
      (p) => p.billingCycle?.toLowerCase() === "yearly",
    );
  } else if (packages && typeof packages === "object") {
    monthlyPlans =
      packages.monthly ||
      packages.packages?.monthly ||
      packages.data?.monthly ||
      [];
    yearlyPlans =
      packages.yearly ||
      packages.packages?.yearly ||
      packages.data?.yearly ||
      [];
  }

  const activePlans = billingCycle === "monthly" ? monthlyPlans : yearlyPlans;
  const hasYearlyPlans = yearlyPlans.length > 0;

  const defaultPlan =
    activePlans.find((p) => p.isFeatured) ?? activePlans[0] ?? null;
  const activePlanId =
    selectedPlanId ?? (defaultPlan ? defaultPlan.id : null);

  const activePlan =
    activePlans.find((p) => p.id === activePlanId) || activePlans[0];

  const handleToggleCycle = (cycle: "monthly" | "yearly") => {
    setBillingCycle(cycle);
    const newPlans = cycle === "monthly" ? monthlyPlans : yearlyPlans;
    if (newPlans.length > 0) {
      const newFeatured = newPlans.find((p) => p.isFeatured) || newPlans[0];
      setSelectedPlanId(newFeatured.id);
    }
  };

  if (!packages) {
    return (
      <section className="py-16 sm:py-32 bg-background flex justify-center items-center min-h-[300px] sm:min-h-[500px] rounded-lg border border-border">
        <div
          className={cn(
            "w-8 h-8 border-4 border-t-transparent rounded-full animate-spin",
            theme.border,
          )}
        />
      </section>
    );
  }

  if (!activePlans.length) {
    return (
      <section className="py-16 sm:py-32 bg-background text-center text-muted-foreground text-sm font-mono rounded-lg border border-border">
        No pricing plans available.
      </section>
    );
  }

  return (
    <section
      style={{
        ...style,
        backgroundColor: "color-mix(in srgb, var(--pricing-accent, currentColor) 3%, var(--background, transparent))",
      }}
      className={cn(
        "py-8 sm:py-16 md:py-24 px-4 sm:px-6 text-foreground font-sans antialiased overflow-hidden rounded-lg border border-border w-full h-full transition-colors duration-300 relative",
        "selection:bg-[var(--pricing-accent)] selection:text-[var(--pricing-on)]",
      )}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .outline-text {
          color: transparent;
          -webkit-text-stroke: 1px color-mix(in srgb, var(--foreground) 25%, transparent);
          transition: -webkit-text-stroke 0.3s ease;
        }
        .group:hover .outline-text {
          -webkit-text-stroke: 1px color-mix(in srgb, var(--foreground) 70%, transparent);
        }
      `,
        }}
      />

      <div className="max-w-[1300px] mx-auto px-1 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-8 mb-8 sm:mb-16 lg:mb-20">
          <div className="max-w-xl">
            <h2 className={cn("text-xs font-mono mb-2 sm:mb-4", theme.text)}>
              <span className="flex items-center gap-3 justify-start">
                <span
                  className={cn("w-2 h-2 rounded-full animate-pulse", theme.bg)}
                />
                Pricing
              </span>
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none mb-3 sm:mb-5 text-foreground">
              Pricing Model.
            </h3>
            <p className="text-muted-foreground text-sm sm:text-lg md:text-xl font-medium leading-relaxed">
              Transparent, value-driven pricing designed for high-growth brands.
              Select a tier to explore what&apos;s included.
            </p>
          </div>

          {hasYearlyPlans && (
            // The library's ToggleGroup in single mode. Re-clicking the active
            // cycle would clear it, so an empty value is ignored — one of the
            // two is always chosen.
            <ToggleGroup
              type="single"
              size="sm"
              color={color}
              value={billingCycle}
              onValueChange={(cycle) => {
                if (cycle) handleToggleCycle(cycle as "monthly" | "yearly");
              }}
              aria-label="Billing cycle"
              className="shrink-0 rounded-lg"
            >
              {(["monthly", "yearly"] as const).map((cycle) => (
                <ToggleGroupItem
                  key={cycle}
                  value={cycle}
                  className="font-semibold uppercase tracking-widest rounded-md"
                >
                  {cycle}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
        </div>

        {/* DESKTOP CANVAS */}
        <div className="hidden lg:flex w-full border-t border-border min-h-[550px] transition-colors duration-300">
          {/* LEFT: NAVIGATION */}
          <div className="w-[45%] border-r border-border py-12 pr-8 flex flex-col justify-center gap-6 transition-colors duration-300">
            {activePlans.map((plan) => {
              const isActive = activePlanId === plan.id;
              return (
                <button
                  key={plan.id}
                  onMouseEnter={() => setSelectedPlanId(plan.id)}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className="group flex flex-col items-start text-left w-full py-4 pr-4 cursor-pointer"
                >
                  <div
                    className={cn(
                      "flex flex-col items-start transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] transform-gpu",
                      isActive
                        ? "translate-x-6 sm:translate-x-8 scale-[1.02]"
                        : "group-hover:translate-x-3"
                    )}
                  >
                    {plan.isFeatured && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-mono tracking-widest uppercase font-extrabold border transition-all duration-300 mb-2.5 shadow-2xs",
                          isActive
                            ? cn(theme.bgSoft, theme.border, theme.text)
                            : "border-border bg-muted/60 text-muted-foreground group-hover:border-primary/40 group-hover:text-foreground",
                        )}
                      >
                        <span className="text-[11px]">✦</span> Most Popular
                      </span>
                    )}
                    <span
                      className={cn(
                        "text-4xl lg:text-5xl xl:text-[4rem] font-bold uppercase tracking-tighter leading-[0.85] break-words whitespace-normal inline-block transition-colors duration-300",
                        isActive
                          ? theme.text
                          : "outline-text group-hover:text-foreground/80",
                      )}
                    >
                      {plan.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: CONTENT */}
          <div className="w-[55%] py-12 pl-12 xl:pl-16 relative overflow-hidden flex flex-col">
            {activePlan && (
              <div
                key={activePlan.id}
                className="animate-in fade-in slide-in-from-right-8 duration-700 fill-mode-both flex flex-col h-full z-10 relative"
              >
                {activePlan.isFeatured && (
                  <div
                    className={cn(
                      "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] blur-[100px] rounded-full pointer-events-none",
                      theme.bgSoft,
                    )}
                  />
                )}

                <div className="absolute right-2 -top-6 text-[110px] xl:text-[145px] font-bold text-foreground/[0.03] pointer-events-none select-none tracking-tighter leading-none transition-colors duration-300 max-w-full overflow-hidden text-right">
                  $<AnimatedPrice key={`wm-${activePlan.id}-${activePlan.price}`} value={activePlan.price} counting={counting} />
                </div>

                <div className="mb-12 relative z-10">
                  {activePlan.isFeatured && (
                    <div
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest mb-4 rounded-lg border",
                        theme.bgSoft,
                        theme.border,
                        theme.text,
                      )}
                    >
                      <Star className={cn("w-3 h-3", theme.fill)} />
                      Recommended
                    </div>
                  )}

                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-3xl font-semibold text-muted-foreground mb-2">
                      $
                    </span>
                    <span className="text-[70px] xl:text-[90px] leading-none font-bold tracking-tighter text-foreground">
                      <AnimatedPrice key={`main-${activePlan.id}-${activePlan.price}`} value={activePlan.price} counting={counting} />
                    </span>
                  </div>
                  <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                    {activePlan.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-10 gap-y-5 mb-14 relative z-10">
                  {activePlan.features.map((feature: string, i: number) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 border-b border-border pb-3 group/feat transition-colors duration-300"
                    >
                      <div
                        className={cn(
                          "w-1.5 h-1.5 bg-foreground/20 rounded-full transition-colors shrink-0",
                          "group-hover/feat:bg-[var(--pricing-accent)]",
                        )}
                      />
                      <span className="text-sm lg:text-base text-muted-foreground group-hover/feat:text-foreground transition-colors">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <LinkComp
                  href="#"
                  className="no-underline inline-block mt-auto z-10"
                >
                  <Button
                    variant={activePlan.isFeatured ? "pricing-typographic" : "pricing-typographic-muted"}
                    showArrow
                    className={cn(
                      "w-max",
                      activePlan.isFeatured && theme.bg,
                    )}
                  >
                    Initiate Project
                  </Button>
                </LinkComp>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE FALLBACK */}
        <div className="flex flex-col lg:hidden border-t border-border transition-colors duration-300">
          {activePlans.map((plan) => {
            const isActive = activePlanId === plan.id;
            return (
              <div
                key={plan.id}
                className="border-b border-border transition-colors duration-300"
              >
                <button
                  onClick={() => setSelectedPlanId(isActive ? null : plan.id)}
                  className="w-full py-6 md:py-8 flex justify-between items-center text-left"
                >
                  <div className="flex flex-col pr-4">
                    {plan.isFeatured && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[9px] font-mono tracking-widest uppercase font-extrabold border transition-all duration-300 mb-1.5 w-max",
                          isActive
                            ? cn(theme.bgSoft, theme.border, theme.text)
                            : "border-border bg-muted/60 text-muted-foreground",
                        )}
                      >
                        ✦ Most Popular
                      </span>
                    )}
                    <span
                      className={cn(
                        "text-3xl md:text-4xl font-bold uppercase tracking-tighter leading-[0.9] break-words whitespace-normal transition-colors duration-300",
                        isActive ? theme.text : "outline-text",
                      )}
                    >
                      {plan.name}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "transition-transform duration-500 shrink-0",
                      isActive
                        ? cn("rotate-90", theme.text)
                        : "text-foreground/30",
                    )}
                  >
                    <ArrowRight size={24} strokeWidth={2} />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pt-2 flex flex-col relative">
                      {plan.isFeatured && (
                        <div
                          className={cn(
                            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200px] blur-[80px] rounded-full pointer-events-none",
                            theme.bgSoft,
                          )}
                        />
                      )}

                      <div className="flex items-end gap-1.5 mb-3 relative z-10">
                        <span className="text-xl font-semibold text-muted-foreground mb-1.5">
                          $
                        </span>
                        <span className="text-5xl md:text-6xl font-bold tracking-tighter text-foreground">
                          <AnimatedPrice key={`mob-${plan.id}-${plan.price}`} value={plan.price} counting={counting} />
                        </span>
                      </div>

                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8 relative z-10">
                        {plan.description}
                      </p>

                      <div className="flex flex-col gap-3 mb-8 relative z-10">
                        {plan.features.map((feature: string, i: number) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 border-b border-border pb-3"
                          >
                            <div
                              className={cn(
                                "w-1.5 h-1.5 rounded-full mt-1.5 shrink-0",
                                theme.bg,
                              )}
                            />
                            <span className="text-sm md:text-base text-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <LinkComp
                        href="#"
                        className="no-underline w-full block z-10"
                      >
                        <Button
                          variant={plan.isFeatured ? "pricing-typographic" : "pricing-typographic-muted"}
                          showArrow
                          className={cn(
                            "w-full justify-center",
                            plan.isFeatured && theme.bg,
                          )}
                        >
                          Initiate Project
                        </Button>
                      </LinkComp>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
