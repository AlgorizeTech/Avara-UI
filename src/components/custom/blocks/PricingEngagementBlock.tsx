"use client";

import { useState, type ElementType } from "react";
import { ArrowUpRight, Check, Star, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice, Reveal } from "@/components/custom/ui/pricing-parts";

export interface EngagementPlan {
  id: string;
  /** Small caps tag in the card's top corner, e.g. "STARTER". */
  badge: string;
  /** Second chip beside the badge, e.g. "Top Choice". */
  popularBadge?: string;
  /** Mono index in the corner, e.g. "// 01 - 03". */
  index?: string;
  monthlyPrice?: number;
  yearlyPrice?: number;
  period?: string;
  /** Replaces the number for a scoped plan, e.g. "Scoped Sprint". */
  fixedTitle?: string;
  description: string;
  features: string[];
  buttonText: string;
  href?: string;
  /** The dark, highlighted card. */
  featured?: boolean;
}

export interface EngagementAvatar {
  name: string;
  src?: string;
}

export interface PricingEngagementProps {
  /** Small label above the proof row, e.g. "[06]  ENGAGEMENT TIERS". */
  label?: string;
  /** Headline: the second line slides up when the section arrives. */
  titleLines?: [string, string];
  subtitle?: string;
  plans?: EngagementPlan[];
  avatars?: EngagementAvatar[];
  rating?: string;
  proofText?: string;
  monthlyLabel?: string;
  yearlyLabel?: string;
  yearlySaveText?: string;
  currency?: string;
  /** Optional photo or gradient image behind the featured card. */
  featuredImage?: string;
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: ElementType;
  className?: string;
}

const defaultPlans: EngagementPlan[] = [
  {
    id: "starter",
    badge: "STARTER",
    index: "// 01 - 03",
    monthlyPrice: 990,
    yearlyPrice: 792,
    period: "/month",
    description: "For studios needing steady visual support.",
    features: ["1 core deliverable a month", "Direct inbox support", "2 feedback rounds"],
    buttonText: "SELECT THIS TIER",
  },
  {
    id: "studio",
    badge: "STUDIO",
    popularBadge: "Top Choice",
    index: "// 02 - 03",
    monthlyPrice: 2400,
    yearlyPrice: 1920,
    period: "/month",
    description: "For brands scaling high-impact launches.",
    features: ["2 core deliverables a month", "Unlimited quick tweaks", "Shared Notion board", "Weekly sync call"],
    buttonText: "SELECT THIS TIER",
    featured: true,
  },
  {
    id: "bespoke",
    badge: "BESPOKE",
    index: "// 03 - 03",
    fixedTitle: "Scoped Sprint",
    description: "For teams with custom goals.",
    features: ["Tailored project roadmap", "Lead creative oversight", "Cross-platform asset kit", "Flexible sprint or retainer"],
    buttonText: "GET IN TOUCH",
  },
];

const defaultAvatars: EngagementAvatar[] = [
  { name: "Elena Rostova" },
  { name: "Marcus Vance" },
  { name: "Sora Takahashi" },
];

const BARS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3];

function Barcode({ className }: { className: string }) {
  return (
    <div aria-hidden className="flex items-center gap-[1.5px]">
      {BARS.map((w, i) => (
        <span key={i} className={cn("block h-2.5", className)} style={{ width: `${w}px` }} />
      ))}
    </div>
  );
}

// A stable hue per name, so an initials avatar keeps its colour everywhere.
const hueOf = (name: string) => [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

export function PricingEngagement({
  label = "[06]  ENGAGEMENT TIERS",
  titleLines = ["Craft, Tailored to Your Pace,", "Always Ready When You Need."],
  subtitle = "Select a single-scope sprint or a monthly partnership.",
  plans = defaultPlans,
  avatars = defaultAvatars,
  rating = "4.9",
  proofText = "Backed by founders globally, your brand deserves to shine.",
  monthlyLabel = "Monthly",
  yearlyLabel = "Annual",
  yearlySaveText = "Save 20%",
  currency = "$",
  featuredImage,
  color = "primary",
  counting = true,
  linkComponent: LinkComp = "a",
  className,
}: PricingEngagementProps = {}) {
  const [yearly, setYearly] = useState(false);
  const { theme, style } = getThemeStyles(color);

  return (
    <section className={cn("w-full px-4 py-10 font-sans text-foreground sm:px-6 sm:py-14", className)} style={style}>
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-6">
          <Reveal className="flex flex-col justify-between gap-5 md:col-span-4 md:gap-10">
            <span className="w-fit text-[10px] font-medium uppercase tracking-[0.06em] text-foreground/70">{label}</span>
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  {avatars.map((a) => (
                    <span
                      key={a.name}
                      className="grid size-6 place-items-center overflow-hidden rounded-full bg-muted text-[9px] font-semibold text-white ring-2 ring-background"
                      style={a.src ? undefined : { backgroundColor: `oklch(0.62 0.15 ${hueOf(a.name)})` }}
                      title={a.name}
                    >
                      {a.src ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={a.src} alt={a.name} className="size-full object-cover" />
                      ) : (
                        a.name.split(" ").map((w) => w[0]).slice(0, 2).join("")
                      )}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
                  <Star className={cn("size-3", theme.fill, theme.text)} aria-hidden />
                  {rating}
                  <span className="font-normal text-muted-foreground">/5</span>
                </span>
              </div>
              <p className="mt-2.5 max-w-[16rem] text-[11px] leading-relaxed text-muted-foreground">{proofText}</p>
            </div>
          </Reveal>

          <div className="md:col-span-8">
            <h2 className="text-balance text-[1.5rem] font-medium leading-[1.1] tracking-[-0.035em] sm:text-[1.9rem] lg:text-[2.6rem]">
              <span className="block">{titleLines[0]}</span>
              <span className="block overflow-hidden">
                <Reveal y={36} blur={false} delay={120}>
                  <span className="block">{titleLines[1]}</span>
                </Reveal>
              </span>
            </h2>
            <Reveal delay={200}>
              <p className="mt-3 text-xs text-muted-foreground sm:text-[13px]">{subtitle}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setYearly(false)}
                  className={cn("text-xs transition-colors duration-500", !yearly ? "font-semibold" : "text-muted-foreground hover:text-foreground")}
                >
                  {monthlyLabel}
                </button>
                <button
                  type="button"
                  role="switch"
                  aria-checked={yearly}
                  aria-label="Toggle annual billing"
                  onClick={() => setYearly((v) => !v)}
                  className={cn(
                    "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40",
                    yearly ? theme.bg : "bg-foreground/15",
                  )}
                >
                  <span
                    className={cn(
                      "absolute left-1 top-1 size-4 rounded-full bg-white shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      yearly && "translate-x-5",
                    )}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setYearly(true)}
                  className={cn("text-xs transition-colors duration-500", yearly ? "font-semibold" : "text-muted-foreground hover:text-foreground")}
                >
                  {yearlyLabel}
                </button>
                {yearlySaveText && (
                  <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium", theme.bgSoft)}>
                    <Tag className="size-2.5" aria-hidden />
                    {yearlySaveText}
                  </span>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {plans.map((plan, i) => {
            const dark = Boolean(plan.featured);
            const amount = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <Reveal key={plan.id} y={120} duration={1100} delay={i * 160} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col justify-between overflow-hidden p-5 lg:p-6",
                    "transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1",
                    dark
                      ? "bg-[#09090b] text-white shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)] dark:ring-1 dark:ring-white/10"
                      : "bg-[#F7F7F7] text-foreground hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.28)] dark:bg-card dark:ring-1 dark:ring-white/[0.07]",
                  )}
                >
                  {dark && (
                    <div aria-hidden className="pointer-events-none absolute inset-0">
                      {featuredImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={featuredImage} alt="" className="size-full object-cover object-right opacity-90" />
                      ) : (
                        <div className={cn("absolute -right-24 -top-24 size-72 rounded-full bg-current opacity-40 blur-3xl", theme.text)} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/65 via-[#09090b]/10 to-[#09090b]/25" />
                    </div>
                  )}

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.06em]",
                            dark
                              ? "bg-white/10 text-white"
                              : "bg-white text-foreground shadow-[0_2px_8px_rgba(17,17,19,0.06)] dark:bg-background/50",
                          )}
                        >
                          {plan.badge}
                        </span>
                        {plan.popularBadge && (
                          <span className={cn("rounded-full px-2.5 py-1 text-[9px] font-medium", theme.bgSoft)}>
                            {plan.popularBadge}
                          </span>
                        )}
                      </div>
                      {plan.index && (
                        <div className="flex items-center gap-2">
                          <span className={cn("font-mono text-[8px] tracking-[0.06em]", dark ? "text-white/55" : "text-muted-foreground")}>
                            {plan.index}
                          </span>
                          <Barcode className={dark ? "bg-white/70" : "bg-foreground/70"} />
                        </div>
                      )}
                    </div>

                    <div className="mt-7 flex items-baseline gap-1.5">
                      <span className="text-[1.75rem] font-medium leading-none tracking-[-0.035em] sm:text-[2rem] lg:text-[2.15rem]">
                        {plan.fixedTitle ?? (
                          <>
                            {currency}
                            <AnimatedPrice value={amount ?? 0} counting={counting} />
                          </>
                        )}
                      </span>
                      {!plan.fixedTitle && plan.period && (
                        <span className={cn("text-[11px]", dark ? "text-white/55" : "text-muted-foreground")}>{plan.period}</span>
                      )}
                    </div>
                    <p className={cn("mt-2 text-[11px] leading-relaxed", dark ? "text-white/60" : "text-muted-foreground")}>
                      {plan.description}
                    </p>

                    <div className={cn("my-6 h-px", dark ? "bg-white/10" : "bg-foreground/10")} />

                    <p className={cn("text-[10px] font-medium", dark ? "text-white/65" : "text-muted-foreground")}>
                      What&apos;s included
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-[11.5px]">
                          <span
                            className={cn(
                              "flex size-3.5 shrink-0 items-center justify-center rounded-full",
                              dark ? "bg-white text-[#09090b]" : "bg-foreground text-background",
                            )}
                          >
                            <Check className="size-2.5" strokeWidth={2.5} aria-hidden />
                          </span>
                          <span className={dark ? "text-white/85" : "text-foreground/80"}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <LinkComp
                    href={plan.href ?? "#"}
                    className={cn(
                      "relative z-10 mt-8 inline-flex h-10 w-full items-center justify-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.06em]",
                      "transition-colors duration-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                      dark
                        ? "bg-white text-[#09090b] hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-[#09090b]"
                        : "bg-foreground text-background hover:bg-foreground/85 focus-visible:ring-foreground focus-visible:ring-offset-background",
                    )}
                  >
                    {plan.buttonText}
                    <ArrowUpRight className="size-3" strokeWidth={1.8} aria-hidden />
                  </LinkComp>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
