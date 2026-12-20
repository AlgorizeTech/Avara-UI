"use client";

import type { ElementType } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice, Reveal } from "@/components/custom/ui/pricing-parts";

export interface RetainerTier {
  id: string;
  title: string;
  subtitle: string;
  features: string[];
  /** Monthly price. Leave out for a proposal-only tier. */
  price?: number;
  period?: string;
  buttonText: string;
  href?: string;
  /** The dark, highlighted tier. */
  featured?: boolean;
}

export interface PricingRetainerProps {
  /** Small label on the left of the header, e.g. "Engagement Tiers". */
  label?: string;
  /** Headline, one entry per line. */
  titleLines?: string[];
  tiers?: RetainerTier[];
  currency?: string;
  /** Optional image behind the featured tier, e.g. a metallic ribbon. */
  featuredImage?: string;
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: ElementType;
  className?: string;
}

const defaultTiers: RetainerTier[] = [
  {
    id: "blueprint",
    title: "Clarity Blueprint",
    subtitle: "Ideal for founders validating direction before a full design and engineering sprint.",
    features: [
      "Product and identity audit",
      "Competitor landscape study",
      "Voice and narrative framework",
      "UX opportunity mapping",
      "90-day execution schedule",
      "Leadership summary deck",
    ],
    price: 2900,
    period: "/Month",
    buttonText: "Start Blueprint",
  },
  {
    id: "studio",
    title: "Dedicated Studio",
    subtitle: "Designed for scaling teams shipping continuous brand, web and motion updates.",
    features: [
      "Everything in Clarity Blueprint",
      "Weekly sprint cadence",
      "Design systems and UI polish",
      "Custom web and interaction build",
      "Monthly funnel and speed audit",
      "Direct founder channel",
    ],
    price: 5800,
    period: "/Month",
    buttonText: "Partner With Us",
    featured: true,
  },
  {
    id: "alliance",
    title: "Custom Alliance",
    subtitle: "Tailored for multi-product organizations coordinating global launches and teams.",
    features: [
      "Everything in Dedicated Studio",
      "Cross-product design governance",
      "Embedded senior engineering pod",
      "Flagship launch campaigns",
      "Conversion experimentation lab",
      "Live telemetry and KPI reporting",
      "12-month priority support",
    ],
    buttonText: "Request Proposal",
  },
];

export function PricingRetainer({
  label = "Engagement Tiers",
  titleLines = ["Modular Plans Built", "For Every Chapter", "of Scale."],
  tiers = defaultTiers,
  currency = "$",
  featuredImage,
  color = "primary",
  counting = true,
  linkComponent: LinkComp = "a",
  className,
}: PricingRetainerProps = {}) {
  const { theme, style } = getThemeStyles(color);

  return (
    <section
      aria-label={label}
      className={cn("w-full overflow-hidden px-4 py-10 font-sans text-foreground sm:px-6 sm:py-14", className)}
      style={style}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <span className="text-[11px] text-muted-foreground sm:text-xs">{label}</span>
          </Reveal>
          <Reveal delay={80} className="md:col-span-5">
            <h2 className="text-[1.375rem] font-medium leading-[1.16] tracking-[-0.025em] sm:text-2xl lg:text-[1.9rem]">
              {titleLines.map((line, i) => (
                <span key={line} className={cn("block", i === titleLines.length - 1 && "text-muted-foreground")}>
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-3.5 sm:mt-14 md:grid-cols-3 lg:gap-5">
          {tiers.map((tier, i) => {
            const dark = Boolean(tier.featured);
            return (
              <Reveal key={tier.id} x={64} y={0} duration={900} delay={i * 170} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col justify-between overflow-hidden p-6 md:p-5 lg:p-7",
                    "transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1",
                    dark
                      ? "bg-[#08080a] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.4)] dark:ring-1 dark:ring-white/10"
                      : "bg-[#f4f4f6] text-foreground hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.28)] dark:bg-card dark:ring-1 dark:ring-white/[0.07]",
                  )}
                >
                  {dark && (
                    <div aria-hidden className="pointer-events-none absolute inset-0">
                      {featuredImage && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={featuredImage} alt="" className="size-full scale-110 object-cover opacity-70" />
                      )}
                      <div className={cn("absolute -right-20 top-1/4 size-72 rounded-full bg-current opacity-30 blur-3xl", theme.text)} />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-[#08080a]/90" />
                    </div>
                  )}

                  <div className="relative z-10">
                    <h3 className="text-xl font-medium tracking-[-0.025em] md:text-base lg:text-[1.375rem]">{tier.title}</h3>
                    <p className={cn("mt-2.5 text-[11px] leading-relaxed lg:text-xs", dark ? "text-white/65" : "text-muted-foreground")}>
                      {tier.subtitle}
                    </p>
                    <ul className="mt-7 space-y-2.5 md:mt-5 md:space-y-2 lg:mt-7 lg:space-y-2.5">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-[11px] lg:text-xs">
                          <span
                            className={cn(
                              "flex size-3.5 shrink-0 items-center justify-center rounded-full",
                              dark ? cn("text-[#09090b]", theme.bg.split(" ")[0]) : "bg-foreground text-background",
                            )}
                          >
                            <Check className="size-2.5" strokeWidth={2.75} aria-hidden />
                          </span>
                          <span className={dark ? "text-white/85" : "text-foreground/80"}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-9">
                    {typeof tier.price === "number" && (
                      <div className="mb-4 flex items-baseline gap-1">
                        <span className="text-[1.75rem] font-medium leading-none tracking-[-0.03em] lg:text-[1.9rem]">
                          {currency}
                          <AnimatedPrice value={tier.price} counting={counting} />
                        </span>
                        {tier.period && (
                          <span className={cn("text-[10px]", dark ? "text-white/55" : "text-muted-foreground")}>{tier.period}</span>
                        )}
                      </div>
                    )}
                    <LinkComp
                      href={tier.href ?? "#"}
                      className={cn(
                        "group flex w-full items-center justify-between rounded-[2px] py-1.5 pl-4 pr-1.5 text-[11px] font-medium tracking-[-0.01em]",
                        "transition-opacity duration-500 hover:opacity-90 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                        dark
                          ? cn(theme.bg, "focus-visible:ring-white focus-visible:ring-offset-[#08080a]")
                          : "bg-white text-[#09090b] focus-visible:ring-foreground focus-visible:ring-offset-background dark:bg-background/60 dark:text-foreground",
                      )}
                    >
                      <span>{tier.buttonText}</span>
                      <span className="flex size-6 items-center justify-center rounded-[2px] bg-[#111114] text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                        <ArrowRight className="size-3" strokeWidth={2} aria-hidden />
                      </span>
                    </LinkComp>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
