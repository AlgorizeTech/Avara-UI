"use client";

import { cn } from "@/lib/utils";
import { Building, Check, Code2, PenTool, Rocket, Users, Zap } from "lucide-react";
import React, { useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice, Reveal } from "@/components/custom/ui/pricing-parts";
import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import Button from "@/components/custom/blocks/Button";
import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  Zap,
  Building,
  Users,
  Code2,
  PenTool,
};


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
  color?: PricingColor;
  counting?: boolean;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  linkComponent?: React.ElementType;
}

export type PricingTheme = ReturnType<typeof getThemeStyles>["theme"];

/** Everything that differs between the card designs; the layout and behaviour are shared. */
export interface PricingCardsSkin {
  header: { badge: string; title: string; subtitle: string };
  titleWeight: string;
  secondaryButton: "pricing-outline" | "pricing-muted";
  /** Card classes after the shared base. `border` is the accent border class. */
  cardSurface: (isPopular: boolean, border: string) => string;
  /** The small pill above the title. */
  badge: (theme: PricingTheme, label: string) => React.ReactNode;
  /** The popular card tilts under the pointer. */
  tiltPopular: boolean;
}

export function PricingCardsEngine({
  skin,
  data,
  color = "primary",
  counting = true,
  title,
  subtitle,
  badgeText,
  linkComponent: LinkComp = "a",
}: PricingCardsProps & { skin: PricingCardsSkin }) {
  const [activeTab, setActiveTab] = useState(data.tabs[0]?.id || "monthly");
  const { theme, style } = getThemeStyles(color);

  const currentTab =
    data.tabs.find((t) => t.id === activeTab) || data.tabs[0];

  const fallbackHeader = skin.header;
  const resolvedBadge = badgeText ?? fallbackHeader.badge;
  const resolvedTitle = title ?? fallbackHeader.title;
  const resolvedSubtitle = subtitle ?? fallbackHeader.subtitle;

  return (
    <div className="w-full h-full max-w-6xl mx-auto py-8 sm:py-12" style={style}>
      {(resolvedTitle || resolvedSubtitle || resolvedBadge) && (
        <div className="text-center space-y-3 sm:space-y-4 max-w-2xl mx-auto mb-8 sm:mb-12">
          {resolvedBadge && (
            <>
              {skin.badge(theme, resolvedBadge)}
            </>
          )}
          {resolvedTitle && (
            <h2
              className={cn(
                "text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground leading-[1.15]",
                skin.titleWeight,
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
        {currentTab.plans.map((plan, planIndex) => {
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
                      isPopular ? theme.bgSoft : "bg-slate-100 dark:bg-muted",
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
                    isPopular ? "pricing-primary" : skin.secondaryButton
                  }
                  className={cn("w-full", isPopular && theme.bg)}
                >
                  {plan.buttonText}
                </Button>
              </LinkComp>
            </>
          );

          if (skin.tiltPopular && isPopular) {
            return (
              <Reveal key={plan.id} delay={planIndex * 70} className="relative z-10 w-full h-full">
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
                      "relative rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-white dark:bg-card w-full h-full border-2 shadow-none hover:shadow-lg",
                      theme.border,
                    )}
                  >
                    {cardBody}
                  </div>
                </TiltedCard>
              </Reveal>
            );
          }

          return (
            <Reveal key={plan.id} delay={planIndex * 70} className="h-full">
            <div
              className={cn(
                "relative rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-white dark:bg-card",
                skin.cardSurface(isPopular, theme.border),
              )}
            >
              {cardBody}
            </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
