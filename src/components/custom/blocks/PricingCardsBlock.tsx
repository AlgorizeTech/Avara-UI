"use client";

import { cn } from "@/lib/utils";
import { Building, Check, Code2, PenTool, Rocket, Star, Users, Zap } from "lucide-react";
import React, { useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import { ToggleGroup, ToggleGroupItem } from "./ToggleGroupBlock";
import Button from "./Button";
import { TiltedCard } from "./TiltedCardBlock";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  Zap,
  Building,
  Users,
  Code2,
  PenTool,
};

// ==========================================
// 1. PRICING CARDS (TIERED)
// ==========================================
export type PricingCardsVariant = "default" | "elegant" | "minimal" | "bordered";

export interface Plan {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  period: string;
  buttonText: string;
  popular: boolean;
  icon: string;
  features: string[];
}
export interface PricingData {
  tabs: { id: string; label: string; plans: Plan[] }[];
}

export interface PricingCardsProps {
  data: PricingData;
  variant?: PricingCardsVariant;
  color?: PricingColor;
  counting?: boolean;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  linkComponent?: React.ElementType;
}

type PricingTheme = ReturnType<typeof getThemeStyles>["theme"];

const HEADERS: Record<
  PricingCardsVariant,
  { badge: string; title: string; subtitle: string }
> = {
  default: {
    badge: "Subscription Tiers",
    title: "Flexible plans built for every stage of growth",
    subtitle:
      "Start small and upgrade as your audience expands. Switch between monthly and annual billing anytime.",
  },
  elegant: {
    badge: "Curated Editions",
    title: "Refined pricing for modern teams",
    subtitle:
      "Thoughtfully structured tiers with priority support and zero hidden platform fees.",
  },
  minimal: {
    badge: "01 / PRICING",
    title: "Pay only for what matters",
    subtitle:
      "No bloat, no complex contracts — straightforward monthly or annual subscriptions.",
  },
  bordered: {
    badge: "NO-NONSENSE PRICING",
    title: "Bold plans with zero surprises",
    subtitle:
      "Hard-hitting features, transparent flat rates, and instant setup for ambitious builders.",
  },
};

const TITLE_WEIGHT: Record<PricingCardsVariant, string> = {
  default: "font-semibold",
  elegant: "font-medium",
  minimal: "font-semibold",
  bordered: "font-extrabold uppercase tracking-tighter",
};

const SECONDARY_BUTTON: Record<PricingCardsVariant, "pricing-outline" | "pricing-muted"> = {
  default: "pricing-muted",
  elegant: "pricing-muted",
  minimal: "pricing-outline",
  bordered: "pricing-muted",
};

/** Card classes per skin, after the shared base. `border` is the accent border class. */
const CARD_SURFACE: Record<PricingCardsVariant, (isPopular: boolean, border: string) => string> = {
  default: () => "border border-border shadow-none hover:shadow-lg",
  elegant: (isPopular, border) =>
    isPopular
      ? cn("border border-border border-t-4", border, "shadow-lg")
      : "border border-border hover:shadow-lg",
  minimal: (isPopular, border) =>
    isPopular ? cn("border-2", border, "shadow-sm z-10") : "border-0 shadow-none bg-transparent",
  bordered: (isPopular, border) =>
    isPopular
      ? cn(
          "border-2",
          border,
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[10px_10px_0px_0px_rgba(255,255,255,1)] hover:-translate-x-1 hover:-translate-y-1 z-10",
        )
      : "border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:-translate-x-1 hover:-translate-y-1",
};

/** The small pill above the title; its markup differs per skin, so it is one place. */
const BADGE: Record<PricingCardsVariant, (theme: PricingTheme, label: string) => React.ReactNode> = {
  default: (theme, label) => (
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
  elegant: (theme, label) => (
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
  minimal: (theme, label) => (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-border bg-muted/40 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
      <span className={cn("w-1.5 h-1.5 rounded-xs", theme.bg)} />
      <span>{label}</span>
    </div>
  ),
  bordered: (theme, label) => (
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
};

function PricingBadge({
  variant,
  theme,
  children,
}: {
  variant: PricingCardsVariant;
  theme: PricingTheme;
  children: string;
}) {
  return <>{BADGE[variant](theme, children)}</>;
}

export function PricingCards({
  data,
  variant = "default",
  color = "primary",
  counting = true,
  title,
  subtitle,
  badgeText,
  linkComponent: LinkComp = "a",
}: PricingCardsProps) {
  const [activeTab, setActiveTab] = useState(data.tabs[0]?.id || "monthly");
  const { theme, style } = getThemeStyles(color);

  const currentTab =
    data.tabs.find((t) => t.id === activeTab) || data.tabs[0];

  const fallbackHeader = HEADERS[variant];
  const resolvedBadge = badgeText ?? fallbackHeader.badge;
  const resolvedTitle = title ?? fallbackHeader.title;
  const resolvedSubtitle = subtitle ?? fallbackHeader.subtitle;

  return (
    <div className="w-full h-full max-w-6xl mx-auto py-8 sm:py-12" style={style}>
      {(resolvedTitle || resolvedSubtitle || resolvedBadge) && (
        <div className="text-center space-y-3 sm:space-y-4 max-w-2xl mx-auto mb-8 sm:mb-12">
          {resolvedBadge && (
            <>
              <PricingBadge variant={variant} theme={theme}>
                {resolvedBadge}
              </PricingBadge>
            </>
          )}
          {resolvedTitle && (
            <h2
              className={cn(
                "text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground leading-[1.15]",
                TITLE_WEIGHT[variant],
              )}
            >
              {resolvedTitle}
            </h2>
          )}
          {resolvedSubtitle && (
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
              {resolvedSubtitle}
            </p>
          )}
        </div>
      )}

      {data.tabs.length > 1 && (
        <div className="flex justify-center mb-8 sm:mb-12">
          {/* Library ToggleGroup; an empty value (re-clicking the active
              tab) is ignored so one tab is always selected. */}
          <ToggleGroup
            type="single"
            color={color}
            value={activeTab}
            onValueChange={(id) => {
              if (id) setActiveTab(id);
            }}
            aria-label="Billing period"
          >
            {data.tabs.map((tab) => (
              <ToggleGroupItem key={tab.id} value={tab.id} className="font-semibold">
                {tab.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {currentTab.plans.map((plan) => {
          const IconComponent = iconMap[plan.icon] || Zap;
          const isPopular = plan.popular;

          const cardBody = (
            <>
              {isPopular && (
                <div
                  className={cn(
                    "absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider shadow-sm z-20",
                    theme.bg,
                  )}
                >
                  Most Popular
                </div>
              )}

              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div
                    className={cn(
                      "p-3 rounded-lg shrink-0",
                      isPopular ? theme.bgSoft : "bg-muted",
                    )}
                  >
                    <IconComponent
                      className={cn(
                        "w-6 h-6",
                        isPopular ? theme.text : "text-muted-foreground",
                      )}
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {plan.title}
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground mb-6">
                  {plan.subtitle}
                </p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-foreground">
                    <AnimatedPrice value={plan.price} counting={counting} />
                  </span>
                  <span className="text-sm text-muted-foreground">
                    /{plan.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-foreground">
                      <Check className={cn("w-4 h-4 shrink-0", theme.text)} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <LinkComp
                href="#"
                className="w-full block no-underline"
              >
                <Button
                  variant={
                    isPopular ? "pricing-primary" : SECONDARY_BUTTON[variant]
                  }
                  className={cn("w-full", isPopular && theme.bg)}
                >
                  {plan.buttonText}
                </Button>
              </LinkComp>
            </>
          );

          if (variant === "default" && isPopular) {
            return (
              <div key={plan.id} className="relative z-10 w-full h-full">
                <TiltedCard
                  tiltIntensity={6}
                  scaleOnHover={1.06}
                  initialScale={1.05}
                  glareOpacity={0.3}
                  showShadow={false}
                  className="w-full h-full"
                  innerClassName="rounded-lg cursor-default"
                  glareClassName="rounded-lg"
                >
                  <div
                    className={cn(
                      "relative rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 bg-background w-full h-full border-2 shadow-none hover:shadow-lg",
                      theme.border,
                    )}
                  >
                    {cardBody}
                  </div>
                </TiltedCard>
              </div>
            );
          }

          return (
            <div
              key={plan.id}
              className={cn(
                "relative rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 bg-background",
                CARD_SURFACE[variant](isPopular, theme.border),
              )}
            >
              {cardBody}
            </div>
          );
        })}
      </div>
    </div>
  );
}
