"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, Sparkles } from "lucide-react";
import React from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import Button from "./Button";

// ==========================================
// 8. PRICING DOT PATTERN (DOT MATRIX GRADIENT CARDS)
// ==========================================
export interface DotPatternPlanItem {
  id: string;
  badgeTag: string;
  price: string;
  period?: string;
  description: string;
  buttonText: string;
  featured?: boolean;
  featuresTitle?: string;
  features: string[];
  ctaHref?: string;
}

export interface PricingDotPatternProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  plans?: DotPatternPlanItem[];
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: React.ElementType;
}

const defaultDotPatternPlans: DotPatternPlanItem[] = [
  {
    id: "basic",
    badgeTag: "BASIC",
    price: "$199",
    period: "/month",
    description: "Basic tools for content generation. Best for one just trying out.",
    buttonText: "Get Started",
    featured: false,
    featuresTitle: "What's included:",
    features: [
      "1 project",
      "Up to 3 pages",
      "Email support",
      "Basic analytics",
    ],
  },
  {
    id: "starter",
    badgeTag: "STARTER",
    price: "$299",
    period: "/month",
    description: "Advanced tools for consistent content generation. Best for one getting started.",
    buttonText: "Get Started",
    featured: true,
    featuresTitle: "What's included:",
    features: [
      "1 project",
      "Up to 3 pages",
      "Email support",
      "Basic analytics",
    ],
  },
  {
    id: "pro",
    badgeTag: "PRO",
    price: "$599",
    period: "/month",
    description: "Advanced tools for consistent content generation, unlimited credits. Best for teams",
    buttonText: "Get Started",
    featured: false,
    featuresTitle: "What's included:",
    features: [
      "1 project",
      "Up to 3 pages",
      "Email support",
      "Basic analytics",
    ],
  },
];

export function PricingDotPattern({
  badgeText = "Pricing",
  title = "Simple, transparent pricing that helps you scale.",
  subtitle = "Select any plan that suits you and kick start your content creation journey with us",
  plans = defaultDotPatternPlans,
  color = "primary",
  counting = true,
  linkComponent: LinkComp = "a",
}: PricingDotPatternProps = {}) {
  const { theme, style } = getThemeStyles(color);

  return (
    <section
      className="w-full h-full py-12 sm:py-20 px-4 sm:px-6 font-sans transition-colors duration-300"
      style={style}
    >
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-2xl mx-auto">
          {badgeText && (
            <div className={cn("inline-flex items-center gap-1.5 px-3.5 py-1 rounded-lg border text-[11px] font-semibold tracking-wide shadow-2xs transition-colors", theme.bgSoft, theme.border)}>
              <Sparkles className={cn("w-3.5 h-3.5 fill-current", theme.text)} />
              <span>{badgeText}</span>
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.15]">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {plans.map((plan) => {
            const isFeatured = plan.featured;
            return (
              <div
                key={plan.id}
                className={cn(
                  "relative rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 bg-card/60 backdrop-blur-xs shadow-none overflow-hidden",
                  isFeatured
                    ? cn("border", theme.border)
                    : "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                )}
                style={isFeatured ? { borderColor: "color-mix(in srgb, var(--pricing-accent, currentColor) 10%, transparent)" } : undefined}
              >
                {/* Dot Matrix Background Pattern positioned at top header section matching sample image */}
                <div
                  className={cn(
                    "absolute top-0 left-0 right-0 h-48 pointer-events-none transition-opacity",
                    isFeatured
                      ? cn("opacity-75 dark:opacity-55", theme.text)
                      : "opacity-35 dark:opacity-20 text-muted-foreground"
                  )}
                  style={{
                    backgroundImage: `radial-gradient(currentColor 1.5px, transparent 1.5px)`,
                    backgroundSize: "13px 13px",
                    maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 100%)",
                  }}
                />

                {/* 4 Corner Angle Brackets following rounded card edges */}
                <div
                  className={cn(
                    "absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 rounded-tl-lg pointer-events-none transition-colors",
                    isFeatured ? "border-[var(--pricing-accent)]" : "border-foreground/30"
                  )}
                />
                <div
                  className={cn(
                    "absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 rounded-tr-lg pointer-events-none transition-colors",
                    isFeatured ? "border-[var(--pricing-accent)]" : "border-foreground/30"
                  )}
                />
                <div
                  className={cn(
                    "absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 rounded-bl-lg pointer-events-none transition-colors",
                    isFeatured ? "border-[var(--pricing-accent)]" : "border-foreground/30"
                  )}
                />
                <div
                  className={cn(
                    "absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 rounded-br-lg pointer-events-none transition-colors",
                    isFeatured ? "border-[var(--pricing-accent)]" : "border-foreground/30"
                  )}
                />

                {/* Card Content */}
                <div className="relative z-10 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Badge Tag */}
                    <span
                      className={cn(
                        "text-[12px] font-semibold tracking-widest uppercase block mb-5",
                        isFeatured ? theme.text : "text-foreground"
                      )}
                    >
                      {plan.badgeTag}
                    </span>

                    {/* Price */}
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
                        <AnimatedPrice value={plan.price} counting={counting} />
                      </span>
                      {plan.period && (
                        <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                          {plan.period}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-8 min-h-[44px]">
                      {plan.description}
                    </p>

                    {/* Button */}
                    <LinkComp
                      href={plan.ctaHref || "#"}
                      className="w-full block no-underline mb-10"
                    >
                      <Button
                        variant={isFeatured ? "pricing-primary" : "pricing-dark"}
                        showArrow
                        className={cn("w-full shadow-md", isFeatured && theme.bg)}
                      >
                        {plan.buttonText}
                      </Button>
                    </LinkComp>

                    {/* Features List Header */}
                    {plan.featuresTitle && (
                      <h4 className="text-[11px] font-semibold tracking-wider text-foreground uppercase mb-4">
                        {plan.featuresTitle}
                      </h4>
                    )}

                    {/* Features Item */}
                    <ul className="space-y-3.5">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-foreground/80">
                          <CheckCircle2
                            className={cn(
                              "w-4 h-4 shrink-0 fill-current",
                              isFeatured ? theme.text : "text-foreground/70"
                            )}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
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
