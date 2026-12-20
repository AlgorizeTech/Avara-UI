"use client";

import { cn } from "@/lib/utils";
import { Check, User, Users } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import { Avatar } from "@/components/custom/ui/avatar-stack-kit";
import { Tabs } from "./Tabs";
import { QuantityStepper } from "./QuantityStepperBlock";
import Button from "./Button";

// ==========================================
// 9. PRICING PLANS PRO (SELECTABLE PLAN + USERS STEPPER)
// ==========================================
export interface PlansProItem {
  id: string;
  title: string;
  subtitle: string;
  monthlyPrice: number | string;
  yearlyPrice: number | string;
  monthlyPeriod?: string;
  yearlyPeriod?: string;
  features: string[];
}

export interface PricingPlansProProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  monthlyLabel?: string;
  yearlyLabel?: string;
  discountBadge?: string;
  plans?: PlansProItem[];
  defaultBillingCycle?: "monthly" | "yearly";
  defaultSelectedPlanId?: string;
  defaultUsers?: number;
  minUsers?: number;
  maxUsers?: number;
  usersLabel?: string;
  usersSubtext?: string;
  orderButtonText?: string;
  orderHref?: string;
  scalePriceWithUsers?: boolean;
  layoutMode?: "responsive" | "horizontal" | "vertical";
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: React.ElementType;
  className?: string;
  compact?: boolean;
  onOrder?: (payload: {
    plan: PlansProItem;
    billingCycle: "monthly" | "yearly";
    users: number;
    totalPrice: number;
  }) => void;
}

const PLANS_PRO_RING_MASK: React.CSSProperties = {
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  maskComposite: "exclude",
};

/** 4 glowing border lines spaced 90° apart orbiting around the selected package card */
const PLANS_PRO_FOUR_BEAM_GRADIENT =
  "conic-gradient(from 0deg, transparent 0deg, currentColor 32deg, transparent 62deg, transparent 90deg, currentColor 122deg, transparent 152deg, transparent 180deg, currentColor 212deg, transparent 242deg, transparent 270deg, currentColor 302deg, transparent 332deg)";

const defaultPlansProItems: PlansProItem[] = [
  {
    id: "starter",
    title: "Starter",
    subtitle: "creator",
    monthlyPrice: 9.0,
    yearlyPrice: 7.0,
    monthlyPeriod: "Month",
    yearlyPeriod: "Year",
    features: [
      "500GB Cloud Storage",
      "14-day version history",
      "End-to-end TLS encryption",
    ],
  },
  {
    id: "growth",
    title: "Growth",
    subtitle: "studio",
    monthlyPrice: 15.0,
    yearlyPrice: 12.0,
    monthlyPeriod: "Month",
    yearlyPeriod: "Year",
    features: [
      "2TB Cloud Storage",
      "60-day version history",
      "Custom domain & SSO",
    ],
  },
  {
    id: "scale",
    title: "Scale",
    subtitle: "agency",
    monthlyPrice: 29.0,
    yearlyPrice: 23.0,
    monthlyPeriod: "Month",
    yearlyPeriod: "Year",
    features: [
      "Unlimited Cloud Storage",
      "365-day version history",
      "Dedicated SLA & audit logs",
    ],
  },
];

export function PricingPlansPro({
  badgeText = "Workspace Tiers",
  title = "Choose Your Workspace",
  subtitle = "Configure your billing cycle, pick a workspace tier, and scale team seats effortlessly as you grow.",
  monthlyLabel = "Monthly",
  yearlyLabel = "Annual",
  discountBadge = "Save 20%",
  plans = defaultPlansProItems,
  defaultBillingCycle = "monthly",
  defaultSelectedPlanId = "scale",
  defaultUsers = 1,
  minUsers = 1,
  maxUsers = 99,
  usersLabel = "Team Seats",
  usersSubtext = "Billed per active member",
  orderButtonText = "Continue",
  orderHref,
  scalePriceWithUsers = true,
  layoutMode = "responsive",
  color = "primary",
  counting = true,
  linkComponent: LinkComp = "a",
  className,
  compact = false,
  onOrder,
}: PricingPlansProProps = {}) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    defaultBillingCycle,
  );
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    defaultSelectedPlanId || plans[0]?.id || "scale",
  );
  const [users, setUsers] = useState<number>(
    Math.max(minUsers, Math.min(maxUsers, defaultUsers)),
  );
  const [cardsSpread, setCardsSpread] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | null = null;

    if (typeof IntersectionObserver === "undefined") {
      timer = setTimeout(() => setCardsSpread(true), 320);
      return () => {
        if (timer) clearTimeout(timer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (timer) clearTimeout(timer);
          timer = setTimeout(() => setCardsSpread(true), 320);
        } else {
          if (timer) clearTimeout(timer);
          setCardsSpread(false);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const { theme, style } = getThemeStyles(color);

  const parsePrice = (raw: number | string) => {
    const n =
      typeof raw === "number"
        ? raw
        : parseFloat(String(raw).replace(/[^0-9.]/g, ""));
    return isNaN(n) ? 0 : n;
  };

  const getPlanPrice = (plan: PlansProItem) => {
    const base =
      billingCycle === "yearly"
        ? parsePrice(plan.yearlyPrice)
        : parsePrice(plan.monthlyPrice);
    const total = scalePriceWithUsers ? base * users : base;
    return total.toFixed(2);
  };

  const getPlanPeriod = (plan: PlansProItem) =>
    billingCycle === "yearly"
      ? plan.yearlyPeriod || "Year"
      : plan.monthlyPeriod || "Month";

  const handleOrder = () => {
    const activePlan =
      plans.find((p) => p.id === selectedPlanId) || plans[0];
    if (!activePlan) return;
    onOrder?.({
      plan: activePlan,
      billingCycle,
      users,
      totalPrice: parseFloat(getPlanPrice(activePlan)),
    });
  };

  const renderRadio = (isSelected: boolean) => (
    <span
      aria-hidden="true"
      className={cn(
        "w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 transition-all duration-300",
        isSelected
          ? cn("border-2", theme.border)
          : "border-[1.5px] border-muted-foreground/35",
      )}
    >
      <span
        className={cn(
          "w-[10px] h-[10px] rounded-full transition-transform duration-300 ease-out",
          isSelected
            ? cn("scale-100", theme.bg.split(" ")[0])
            : "scale-0 bg-transparent",
        )}
      />
    </span>
  );

  const renderUsersStepper = (compact = false) => (
    <div
      className={cn(
        "flex items-center justify-between gap-3",
        compact ? "w-full" : "w-full sm:w-auto sm:justify-start sm:gap-5",
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex shrink-0 -space-x-2">
          {Array.from({ length: Math.min(users, 3) }, (_, i) => (
            <Avatar key={i} size="sm" ringClassName="ring-card" className="cursor-default">
              <span className={cn("flex size-full items-center justify-center", theme.bgSoft)}>
                <User className="size-3.5" aria-hidden="true" />
              </span>
            </Avatar>
          ))}
          {users > 3 && (
            <Avatar size="sm" ringClassName="ring-card" className="cursor-default" aria-label={`${users - 3} more seats`}>
              <span className="flex size-full items-center justify-center bg-muted text-[10px] font-semibold tabular-nums text-foreground">
                +{users - 3}
              </span>
            </Avatar>
          )}
        </div>
        <div className="flex flex-col text-left min-w-0">
          <span className="font-sans text-[13.5px] font-medium text-foreground leading-tight truncate">
            {usersLabel}
          </span>
          <span className="font-sans text-[12px] font-normal text-muted-foreground leading-tight mt-0.5 truncate">
            {usersSubtext}
          </span>
        </div>
      </div>

      {/* zoom shrinks the stepper's 44px buttons and figure to 60% on phones */}
      <div className="max-sm:[zoom:0.6]">
        <QuantityStepper
          variant="soft"
          color={color}
          initialValue={users}
          min={minUsers}
          max={maxUsers}
          onChange={setUsers}
        />
      </div>
    </div>
  );

  const renderOrderButton = (fullWidth = false) => {
    const btnClasses = cn(
      fullWidth ? "w-full" : "w-full sm:w-auto sm:min-w-[172px]",
      theme.bg,
    );

    if (orderHref) {
      return (
        <LinkComp href={orderHref} onClick={handleOrder} className={fullWidth ? "w-full" : "w-full sm:w-auto"}>
          <Button
            variant="pricing-primary"
            showArrow
            className={btnClasses}
          >
            {orderButtonText}
          </Button>
        </LinkComp>
      );
    }

    return (
      <Button
        type="button"
        variant="pricing-primary"
        showArrow
        onClick={handleOrder}
        className={btnClasses}
      >
        {orderButtonText}
      </Button>
    );
  };

  return (
    <section
      ref={sectionRef}
      className={cn(
        "w-full h-full font-sans transition-colors duration-300",
        compact ? "p-0" : "py-6 sm:py-8 px-3 sm:px-6",
        className,
      )}
      style={style}
    >
      <div
        className={cn(
          "w-full mx-auto text-card-foreground transition-all",
          compact
            ? "bg-transparent border-0 shadow-none p-0"
            : "bg-card rounded-[1.75rem] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] p-6 sm:p-8 md:p-9",
          layoutMode === "vertical"
            ? "max-w-[380px]"
            : layoutMode === "horizontal"
              ? "max-w-4xl"
              : "max-w-[380px] md:max-w-4xl",
        )}
      >
        {/* Header: Badge + Title + Description */}
        {(badgeText || title || subtitle) && (
          <div className="mb-5 sm:mb-6 text-left space-y-2">
          {badgeText && (
            <div
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                theme.bgSoft,
              )}
            >
              <Users className="w-3.5 h-3.5 shrink-0" />
              <span>{badgeText}</span>
            </div>
          )}
          {title && (
            <h2 className="font-sans text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-foreground leading-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        )}

        {/* Billing cycle: Avara pill tabs, sized and rounded like the old switch */}
        <Tabs
          variant="pill"
          bare
          color={color}
          activeId={billingCycle}
          onActiveChange={(id) => setBillingCycle(id as "monthly" | "yearly")}
          tabs={[
            { id: "monthly", label: monthlyLabel, content: null },
            { id: "yearly", label: yearlyLabel, badge: discountBadge || undefined, content: null },
          ]}
          className="mb-6 gap-0 sm:mb-7 sm:gap-0 [&>[role=tabpanel]]:hidden"
          railClassName="w-full rounded-xl p-1.5 [&>button]:flex-1 [&>button]:justify-center [&>button]:rounded-lg [&>button]:py-2.5 sm:[&>button]:py-3 [&>span]:rounded-lg"
        />

        {/* DESKTOP / HORIZONTAL LAYOUT (3-Column Grid + Bottom Users/Order Bar) */}
        <div
          className={cn(
            layoutMode === "vertical"
              ? "hidden"
              : layoutMode === "horizontal"
                ? "block"
                : "hidden md:block",
          )}
        >
          <div
            role="radiogroup"
            aria-label="Subscription plans"
            className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch"
          >
            {plans.map((plan, cardIdx) => {
              const isSelected = selectedPlanId === plan.id;
              const priceStr = getPlanPrice(plan);
              const periodStr = getPlanPeriod(plan);
              const isLeftCard = cardIdx === 0;
              const isCenterCard = cardIdx === 1;
              const isRightCard = cardIdx === 2;

              const stackedTransform = isCenterCard
                ? "translate3d(0px, 0px, 0px) scale(1)"
                : isLeftCard
                  ? "translate3d(calc(100% + 1rem), 6px, 0px) scale(0.92)"
                  : isRightCard
                    ? "translate3d(calc(-100% - 1rem), 6px, 0px) scale(0.92)"
                    : "translate3d(0px, 0px, 0px) scale(1)";

              return (
                <div
                  key={plan.id}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onClick={() => setSelectedPlanId(plan.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedPlanId(plan.id);
                    }
                  }}
                  className={cn(
                    "relative rounded-lg p-5 cursor-pointer transition-[transform,opacity,border-color,box-shadow] duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform flex flex-col justify-between bg-[#F7F7F6] dark:bg-white/[0.04] outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isCenterCard
                      ? "z-20"
                      : isSelected && cardsSpread
                        ? "z-30"
                        : "z-10",
                    !cardsSpread && !isCenterCard ? "opacity-75" : "opacity-100",
                    isSelected
                      ? "border border-border"
                      : "border border-border hover:border-foreground/30",
                  )}
                  style={{
                    transform: cardsSpread
                      ? "translate3d(0px, 0px, 0px) scale(1)"
                      : stackedTransform,
                    ...(isSelected
                      ? {
                          borderColor:
                            "color-mix(in srgb, var(--pricing-accent, currentColor) 28%, transparent)",
                        }
                      : {}),
                  }}
                >
                  {isSelected && (
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-[-1px] rounded-lg",
                        theme.text,
                      )}
                    >
                      <span
                        className="absolute inset-0 overflow-hidden rounded-lg p-[2px]"
                        style={PLANS_PRO_RING_MASK}
                      >
                        <span
                          className="absolute left-1/2 top-1/2 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite]"
                          style={{ background: PLANS_PRO_FOUR_BEAM_GRADIENT }}
                        />
                      </span>
                    </div>
                  )}
                  {/* Card Top Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {renderRadio(isSelected)}
                      <div className="flex flex-col text-left">
                        <span className="font-sans text-[15px] font-bold text-foreground leading-[1.2]">
                          {plan.title}
                        </span>
                        <span className="font-sans text-[13px] font-normal text-muted-foreground leading-[1.2] mt-0.5 capitalize">
                          {plan.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end text-right shrink-0">
                      <span className="font-sans text-[15px] font-bold text-foreground leading-[1.2] tabular-nums">
                        $<AnimatedPrice value={priceStr} counting={counting} />
                      </span>
                      <span className="font-sans text-[13px] font-normal text-muted-foreground leading-[1.2] mt-0.5">
                        {periodStr}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="mt-6 space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2.5 font-sans text-[13px] text-foreground/85 leading-snug"
                      >
                        <Check
                          className={cn(
                            "w-3.5 h-3.5 stroke-[2.2] shrink-0 transition-colors",
                            isSelected ? theme.text : "text-foreground/70",
                          )}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Horizontal Divider */}
          <div className="border-t border-border my-6" />

          {/* Bottom Bar: Users Stepper (Left) + Order CTA (Right) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {renderUsersStepper(false)}
            {renderOrderButton(false)}
          </div>
        </div>

        {/* MOBILE / VERTICAL ACCORDION LAYOUT (Stacked Expandable Cards + Full-Width Order CTA) */}
        <div
          className={cn(
            layoutMode === "vertical"
              ? "block"
              : layoutMode === "horizontal"
                ? "hidden"
                : "block md:hidden",
          )}
        >
          <div
            role="radiogroup"
            aria-label="Subscription plans"
            className="flex flex-col gap-3"
          >
            {plans.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              const priceStr = getPlanPrice(plan);
              const periodStr = getPlanPeriod(plan);

              return (
                <div
                  key={plan.id}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onClick={() => setSelectedPlanId(plan.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedPlanId(plan.id);
                    }
                  }}
                  className={cn(
                    "relative rounded-lg px-4 sm:px-5 py-5 sm:py-5.5 cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#F7F7F6] dark:bg-white/[0.04] outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isSelected
                      ? "border border-border"
                      : "border border-border hover:border-foreground/30",
                  )}
                  style={
                    isSelected
                      ? {
                          borderColor:
                            "color-mix(in srgb, var(--pricing-accent, currentColor) 28%, transparent)",
                        }
                      : undefined
                  }
                >
                  {isSelected && (
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-[-1px] rounded-lg",
                        theme.text,
                      )}
                    >
                      <span
                        className="absolute inset-0 overflow-hidden rounded-lg p-[2px]"
                        style={PLANS_PRO_RING_MASK}
                      >
                        <span
                          className="absolute left-1/2 top-1/2 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite]"
                          style={{ background: PLANS_PRO_FOUR_BEAM_GRADIENT }}
                        />
                      </span>
                    </div>
                  )}
                  {/* Top Row: Radio + Plan Title/Subtitle + Price/Period */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {renderRadio(isSelected)}
                      <div className="flex flex-col text-left">
                        <span className="font-sans text-[15px] font-bold text-foreground leading-[1.2]">
                          {plan.title}
                        </span>
                        <span className="font-sans text-[13px] font-normal text-muted-foreground leading-[1.2] mt-0.5 capitalize">
                          {plan.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end text-right shrink-0">
                      <span className="font-sans text-[15px] font-bold text-foreground leading-[1.2] tabular-nums">
                        $<AnimatedPrice value={priceStr} counting={counting} />
                      </span>
                      <span className="font-sans text-[13px] font-normal text-muted-foreground leading-[1.2] mt-0.5">
                        {periodStr}
                      </span>
                    </div>
                  </div>

                  {/* Smooth Animated Expand/Collapse Content for Mobile/Vertical */}
                  <div
                    inert={!isSelected}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity,margin-top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isSelected
                        ? "grid-rows-[1fr] opacity-100 mt-5"
                        : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none",
                    )}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div
                        className={cn(
                          "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isSelected ? "translate-y-0" : "-translate-y-2",
                        )}
                      >
                        <ul className="space-y-2.5">
                          {plan.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-center gap-2.5 font-sans text-[13px] text-foreground/85 leading-snug"
                            >
                              <Check
                                className={cn(
                                  "w-3.5 h-3.5 stroke-[2.2] shrink-0 transition-colors",
                                  theme.text,
                                )}
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="border-t border-border my-4" />

                        {renderUsersStepper(true)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4">{renderOrderButton(true)}</div>
        </div>
      </div>
    </section>
  );
}
