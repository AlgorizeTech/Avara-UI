"use client";

import { useRef, useState, type ElementType, type PointerEvent } from "react";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice, Reveal } from "@/components/custom/ui/pricing-parts";

export interface SpotlightPlan {
  id: string;
  title: string;
  /** One line on who it is for and when to upgrade: it sells better than a feature count. */
  description: string;
  /** Price per month when billed monthly. Leave out for a custom plan. */
  monthlyPrice?: number;
  /** Price per month when billed annually. */
  yearlyPrice?: number;
  /** Shown instead of a number for a custom plan, e.g. "Custom". */
  priceLabel?: string;
  /** What the price buys, shown under it, e.g. "5,000 AI credits a month". */
  usage?: string;
  /** Lead-in above the list, e.g. "Everything in Starter, plus". */
  featuresTitle?: string;
  features: string[];
  buttonText: string;
  href?: string;
  /** The recommended plan: inverted surface, glow and badge. */
  featured?: boolean;
  badge?: string;
}

export interface PricingSpotlightProps {
  title?: string;
  subtitle?: string;
  plans?: SpotlightPlan[];
  monthlyLabel?: string;
  yearlyLabel?: string;
  /** Chip beside the yearly option, e.g. "Save 20%". */
  yearlySaveText?: string;
  defaultBilling?: "monthly" | "yearly";
  currency?: string;
  /** Unit after the price, e.g. "/mo". */
  period?: string;
  /** Line under the cards. Pass an empty string to hide it. */
  footnote?: string;
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: ElementType;
  className?: string;
}

const defaultPlans: SpotlightPlan[] = [
  {
    id: "starter",
    title: "Starter",
    description: "For one person shipping their first project. Upgrade when a teammate joins.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    usage: "1,000 AI credits a month",
    featuresTitle: "Includes",
    features: ["3 active projects", "Community support", "Basic analytics", "Export to CSV"],
    buttonText: "Start free trial",
  },
  {
    id: "growth",
    title: "Growth",
    description: "For small teams that ship weekly. Upgrade when you need approvals and audit logs.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    usage: "10,000 AI credits a month",
    featuresTitle: "Everything in Starter, plus",
    features: ["Unlimited projects", "Up to 10 teammates", "Priority email support", "Custom domains", "Advanced analytics"],
    buttonText: "Start free trial",
    featured: true,
    badge: "Most popular",
  },
  {
    id: "scale",
    title: "Scale",
    description: "For companies with security reviews and procurement. Talk to us for volume pricing.",
    priceLabel: "Custom",
    usage: "Pooled credits, volume discounts",
    featuresTitle: "Everything in Growth, plus",
    features: ["SSO and SAML", "Audit logs", "99.9% uptime SLA", "Dedicated success manager"],
    buttonText: "Talk to sales",
  },
];

function SpotlightCard({
  plan,
  yearly,
  currency,
  period,
  delay,
  counting,
  theme,
  LinkComp,
}: {
  plan: SpotlightPlan;
  yearly: boolean;
  currency: string;
  period: string;
  delay: number;
  counting: boolean;
  theme: ReturnType<typeof getThemeStyles>["theme"];
  LinkComp: ElementType;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const featured = Boolean(plan.featured);
  const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
  const hasPrice = typeof price === "number";
  const saving =
    yearly && hasPrice && typeof plan.monthlyPrice === "number" && plan.monthlyPrice > price
      ? plan.monthlyPrice
      : null;

  // The glow follows the pointer through two CSS variables, so a move never re-renders.
  const track = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Reveal delay={delay} className="h-full">
      <div
        ref={cardRef}
        onPointerMove={track}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-7",
          "transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1",
          featured
            ? "bg-foreground text-background shadow-[0_1px_2px_rgb(0_0_0/0.06),0_28px_56px_-24px_rgb(0_0_0/0.45)]"
            : "bg-card text-foreground dark:ring-1 dark:ring-white/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-24px_rgb(0_0_0/0.28)]",
        )}
      >
        {/* Pointer spotlight */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden",
            theme.text,
          )}
          style={{
            background:
              "radial-gradient(360px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, currentColor 16%, transparent), transparent 70%)",
          }}
        />
        {featured && (
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-current opacity-30 blur-3xl",
              theme.text,
            )}
          />
        )}

        <div className="relative flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold tracking-tight sm:text-lg">{plan.title}</h3>
          {plan.badge && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold sm:text-[11px]",
                theme.bg,
              )}
            >
              <Sparkles className="size-3" aria-hidden />
              {plan.badge}
            </span>
          )}
        </div>

        <p
          className={cn(
            "relative mt-2 min-h-[3.75rem] text-[13px] leading-relaxed sm:text-sm",
            featured ? "text-background/65" : "text-muted-foreground",
          )}
        >
          {plan.description}
        </p>

        <div className="relative mt-6 flex items-end gap-1.5">
          {hasPrice ? (
            <>
              <span className="text-[2.5rem] font-semibold leading-none tracking-[-0.04em] sm:text-5xl">
                {currency}
                <AnimatedPrice value={price} counting={counting} />
              </span>
              <span
                className={cn(
                  "pb-1 text-xs sm:text-sm",
                  featured ? "text-background/55" : "text-muted-foreground",
                )}
              >
                {period}
              </span>
              {saving !== null && (
                <span
                  className={cn(
                    "pb-1 text-xs line-through sm:text-sm",
                    featured ? "text-background/40" : "text-muted-foreground/70",
                  )}
                >
                  {currency}
                  {saving}
                </span>
              )}
            </>
          ) : (
            <span className="text-[2.5rem] font-semibold leading-none tracking-[-0.04em] sm:text-5xl">
              {plan.priceLabel ?? "Custom"}
            </span>
          )}
        </div>
        <p
          className={cn(
            "relative mt-2 text-xs",
            featured ? "text-background/55" : "text-muted-foreground",
          )}
        >
          {hasPrice ? (yearly ? "Billed yearly" : "Billed monthly") : "Tailored to your team"}
        </p>

        {plan.usage && (
          <div
            className={cn(
              "relative mt-5 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
              featured ? "bg-background/10" : "bg-[#F7F7F6] dark:bg-background/50",
            )}
          >
            <span className={cn("size-1.5 rounded-full bg-current", featured ? "text-background" : theme.text)} />
            {plan.usage}
          </div>
        )}

        <LinkComp
          href={plan.href ?? "#"}
          className={cn(
            "relative mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium",
            "transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
            featured
              ? "bg-background text-foreground hover:bg-background/90 focus-visible:ring-background/60"
              : "bg-[#F7F7F6] text-foreground hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 focus-visible:ring-foreground/40",
          )}
        >
          {plan.buttonText}
          <ArrowRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" aria-hidden />
        </LinkComp>

        <div className="relative mt-6 flex-1">
          {plan.featuresTitle && (
            <p
              className={cn(
                "text-xs font-medium",
                featured ? "text-background/55" : "text-muted-foreground",
              )}
            >
              {plan.featuresTitle}
            </p>
          )}
          <ul className="mt-3 space-y-2.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[13px] sm:text-sm">
                <span
                  className={cn(
                    "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full",
                    featured ? "bg-background/15" : theme.bgSoft,
                  )}
                >
                  <Check className="size-2.5" strokeWidth={3} aria-hidden />
                </span>
                <span className={featured ? "text-background/85" : "text-foreground/85"}>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export function PricingSpotlight({
  title = "Pricing that grows with your team",
  subtitle = "Start free for 14 days. Pick a plan when you are ready, and change or cancel it whenever you like.",
  plans = defaultPlans,
  monthlyLabel = "Monthly",
  yearlyLabel = "Yearly",
  yearlySaveText = "Save 20%",
  defaultBilling = "yearly",
  currency = "$",
  period = "/mo",
  footnote = "14-day money-back guarantee. No credit card needed to start.",
  color = "primary",
  counting = true,
  linkComponent: LinkComp = "a",
  className,
}: PricingSpotlightProps = {}) {
  const [billing, setBilling] = useState<"monthly" | "yearly">(defaultBilling);
  const { theme, style } = getThemeStyles(color);
  const yearly = billing === "yearly";

  return (
    <section className={cn("w-full px-4 py-10 font-sans sm:px-6 sm:py-16", className)} style={style}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
            {subtitle}
          </p>
        </Reveal>

        <Reveal delay={90} className="mt-7 flex justify-center sm:mt-9">
          <div
            role="radiogroup"
            aria-label="Billing period"
            className="relative inline-grid grid-cols-2 rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50"
          >
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.25)]",
                "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                yearly && "translate-x-full",
              )}
            />
            {(
              [
                ["monthly", monthlyLabel],
                ["yearly", yearlyLabel],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={billing === id}
                onClick={() => setBilling(id)}
                className={cn(
                  "relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-500 sm:px-6 sm:text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40",
                  billing === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
                {id === "yearly" && yearlySaveText && (
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-semibold", theme.bgSoft)}>
                    {yearlySaveText}
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-3 md:gap-5">
          {plans.map((plan, index) => (
            <SpotlightCard
              key={plan.id}
              plan={plan}
              yearly={yearly}
              currency={currency}
              period={period}
              delay={160 + index * 70}
              counting={counting}
              theme={theme}
              LinkComp={LinkComp}
            />
          ))}
        </div>

        {footnote && (
          <Reveal delay={420} className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground sm:text-[13px]">
            <ShieldCheck className="size-4 shrink-0" aria-hidden />
            <span>{footnote}</span>
          </Reveal>
        )}
      </div>
    </section>
  );
}
