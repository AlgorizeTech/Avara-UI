"use client";

import { cn } from "@/lib/utils";
import { Check, Rocket, Star } from "lucide-react";
import React, { useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import Button from "./Button";

// Two-tone leaf tree icon matching uploaded image (yellow/amber left leaf, bright green right leaf, dark trunk)
const SproutIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-6 h-6", className)}
  >
    {/* Central Trunk */}
    <path
      d="M12 21V11"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Left Leaf - Golden/Amber */}
    <path
      d="M11.5 12.5C11.5 12.5 6 12 5 7.5C4 3.5 8 3 11.5 7.5C11.5 9 11.5 12.5 11.5 12.5Z"
      fill="#EAB308"
      stroke="#CA8A04"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    {/* Right Leaf - Bright Green */}
    <path
      d="M12.5 10.5C12.5 10.5 13 4 17.5 4.5C21 5 18.5 10 14.5 11.5C13.5 12 12.5 10.5 12.5 10.5Z"
      fill="#84CC16"
      stroke="#65A30D"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

// ==========================================
// 7. PRICING SCALE (MODERN CREATOR & SCALE CARDS)
// ==========================================
export interface ScalePlanItem {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  period?: string;
  buttonText: string;
  popular?: boolean;
  popularBadgeText?: string;
  icon?: string;
  featuresTitle?: string;
  features: string[];
}

export interface PricingScaleProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  monthlyLabel?: string;
  annuallyLabel?: string;
  annualDiscountText?: string;
  plans?: {
    monthly: ScalePlanItem[];
    annually: ScalePlanItem[];
  };
  footerTitle?: string;
  footerSubtitle?: string;
  footerCtaText?: string;
  footerCtaHref?: string;
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: React.ElementType;
}

const defaultScalePlans = {
  monthly: [
    {
      id: "launch",
      title: "Launch Plan",
      subtitle: "Ideal for startups and solo marketers",
      price: "$299.00",
      period: "/Month",
      buttonText: "Start with Launch",
      popular: false,
      icon: "Rocket",
      featuresTitle: "WHAT'S INCLUDED:",
      features: [
        "Up to 10,000 subscribers",
        "5 automation workflows",
        "Basic A/B testing",
        "Email support",
        "Drag-and-drop builder",
      ],
    },
    {
      id: "scale",
      title: "Scale Plan",
      subtitle: "For growing teams ready to accelerate",
      price: "$899.00",
      period: "/Month",
      buttonText: "Upgrade to Scale",
      popular: true,
      popularBadgeText: "Most Popular",
      icon: "Sprout",
      featuresTitle: "INCLUDED EVERYTHING IN LAUNCH, PLUS:",
      features: [
        "Unlimited automation workflows",
        "Advanced segmentation & analytics",
        "Priority live chat support",
        "Custom branded templates",
        "Dedicated onboarding",
      ],
    },
  ],
  annually: [
    {
      id: "launch-annual",
      title: "Launch Plan",
      subtitle: "Ideal for startups and solo marketers",
      price: "$269.00",
      period: "/Month",
      buttonText: "Start with Launch",
      popular: false,
      icon: "Rocket",
      featuresTitle: "WHAT'S INCLUDED:",
      features: [
        "Up to 10,000 subscribers",
        "5 automation workflows",
        "Basic A/B testing",
        "Email support",
        "Drag-and-drop builder",
      ],
    },
    {
      id: "scale-annual",
      title: "Scale Plan",
      subtitle: "For growing teams ready to accelerate",
      price: "$809.00",
      period: "/Month",
      buttonText: "Upgrade to Scale",
      popular: true,
      popularBadgeText: "Most Popular",
      icon: "Sprout",
      featuresTitle: "INCLUDED EVERYTHING IN LAUNCH, PLUS:",
      features: [
        "Unlimited automation workflows",
        "Advanced segmentation & analytics",
        "Priority live chat support",
        "Custom branded templates",
        "Dedicated onboarding",
      ],
    },
  ],
};

export function PricingScale({
  badgeText = "PRICING",
  title = "Pricing That Scales With You",
  subtitle = "From solo creators to enterprise teams, pick the plan that matches your ambitions.",
  monthlyLabel = "MONTHLY",
  annuallyLabel = "ANNUALLY",
  annualDiscountText = "(SAVE 10%)",
  plans = defaultScalePlans,
  footerTitle = "Need help choosing the right plan?",
  footerSubtitle = "Schedule a complimentary 20-minute strategy call with our team.",
  footerCtaText = "Book a Free Strategy Call",
  footerCtaHref = "#",
  color = "primary",
  counting = true,
  linkComponent: LinkComp = "a",
}: PricingScaleProps = {}) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");
  const { theme, style } = getThemeStyles(color);
  const currentPlans = plans[billingCycle] || plans.monthly;

  return (
    <section className="w-full h-full py-10 sm:py-16 px-4 sm:px-6 font-sans transition-colors duration-300" style={style}>
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-2xl mx-auto">
          {badgeText && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card text-[11px] font-semibold tracking-wider text-muted-foreground uppercase shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
              <span className={cn("w-1.5 h-1.5 rounded-full bg-current", theme.text)} />
              {badgeText}
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
            {subtitle}
          </p>

          {/* Toggle switch */}
          <div className="pt-3 flex items-center justify-center gap-3">
            <span className={cn("text-xs font-semibold tracking-wider transition-colors", billingCycle === "monthly" ? "text-foreground" : "text-muted-foreground")}>
              {monthlyLabel}
            </span>
            <button
              type="button"
              onClick={() => setBillingCycle((prev) => (prev === "monthly" ? "annually" : "monthly"))}
              className={cn(
                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                billingCycle === "annually" ? theme.bg : "bg-slate-200 dark:bg-muted"
              )}
              role="switch"
              aria-checked={billingCycle === "annually"}
            >
              <span
                className={cn(
                  "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow-sm ring-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  billingCycle === "annually" ? "translate-x-5" : "translate-x-0"
                )}
              />
            </button>
            <span className={cn("text-xs font-semibold tracking-wider transition-colors", billingCycle === "annually" ? "text-foreground" : "text-muted-foreground")}>
              {annuallyLabel} <span className="text-muted-foreground font-medium">{annualDiscountText}</span>
            </span>
          </div>
        </div>

        {/* Card Container Grid */}
        <div className="bg-slate-50 dark:bg-muted/40 p-3 sm:p-4 rounded-[1.75rem] grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {currentPlans.map((plan) => {
            const isPopular = plan.popular;
            return (
              <div
                key={plan.id}
                className={cn(
                  "relative rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-all duration-300",
                  isPopular
                    ? cn("bg-white dark:bg-card ring-2 shadow-lg shadow-slate-200/50 dark:shadow-none", theme.ring)
                    : "bg-white/70 dark:bg-card/60 border-0 shadow-none"
                )}
              >
                {/* Top header area */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center border shadow-2xs",
                      isPopular
                        ? "bg-slate-100 dark:bg-muted border-border"
                        : "bg-white dark:bg-card border-border"
                    )}>
                      {plan.icon === "Sprout" ? (
                        <SproutIcon />
                      ) : (
                        <Rocket className={cn("w-5 h-5", isPopular ? theme.text : "text-foreground")} />
                      )}
                    </div>

                    {isPopular && (
                      <div className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-border bg-slate-100 dark:bg-muted text-xs font-semibold text-foreground shadow-2xs">
                        <Star className={cn("w-3.5 h-3.5 fill-current", theme.text)} />
                        <span>{plan.popularBadgeText || "Most Popular"}</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-1">
                    {plan.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-6">
                    {plan.subtitle}
                  </p>

                  <div className="flex items-baseline gap-1 pb-6 mb-6 border-b border-border">
                    <span className="text-3xl sm:text-4xl md:text-[40px] font-extrabold tracking-tight text-foreground">
                      <AnimatedPrice value={plan.price} counting={counting} />
                    </span>
                    {plan.period && (
                      <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                        {plan.period}
                      </span>
                    )}
                  </div>

                  {/* Features list */}
                  {plan.featuresTitle && (
                    <h4 className="text-[11px] font-semibold tracking-wider text-foreground uppercase mb-4">
                      {plan.featuresTitle}
                    </h4>
                  )}

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/80">
                        <Check className={cn("w-4 h-4 shrink-0 mt-0.5", theme.text)} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button */}
                <LinkComp
                  href="#"
                  className="w-full block no-underline"
                >
                  <Button
                    variant={isPopular ? "pricing-primary" : "pricing-dark"}
                    className={cn(
                      "w-full py-3.5 px-4 rounded-lg text-xs sm:text-sm font-semibold text-center shadow-md",
                      isPopular && theme.bg
                    )}
                  >
                    {plan.buttonText}
                  </Button>
                </LinkComp>
              </div>
            );
          })}
        </div>

        {/* Footer Banner */}
        <div className="bg-slate-50 dark:bg-muted/40 rounded-[1.75rem] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold text-foreground">
              {footerTitle}
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              {footerSubtitle}
            </p>
          </div>
          <LinkComp
            href={footerCtaHref}
            className="no-underline inline-block"
          >
            <Button
              variant="pricing-primary"
              showArrow
              className={cn("whitespace-nowrap shadow-md", theme.bg)}
            >
              {footerCtaText}
            </Button>
          </LinkComp>
        </div>
      </div>
    </section>
  );
}
