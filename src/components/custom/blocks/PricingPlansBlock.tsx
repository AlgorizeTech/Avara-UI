"use client";

import { cn } from "@/lib/utils";
import { Building, Check, Code2, PenTool, Rocket, Zap } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import Button from "./Button";

// ==========================================
// 6. PRICING PLANS (INTERACTIVE CHECKLIST)
// ==========================================
export interface PricingServiceOption {
  id: string;
  name: string;
  description: string;
  price: number;
  icon?: string | React.ReactNode;
  tag?: string;
  features?: string[];
}

export interface PricingPlansProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  highlightText?: string;
  brandTitle?: string;
  brandSubtitle?: string;
  brandDescription?: string;
  services?: PricingServiceOption[];
  defaultActiveIds?: string[];
  ctaText?: string;
  ctaHref?: string;
  color?: PricingColor;
  counting?: boolean;
  linkComponent?: React.ElementType;
}

const defaultPlansServices: PricingServiceOption[] = [
  {
    id: "design",
    name: "Design",
    description: "Top-notch custom design",
    price: 300,
    icon: "PenTool",
    features: [
      "Top-notch custom design",
      "Figma design & interactive prototype",
      "3 rounds of revisions",
      "1 month of free support",
    ],
  },
  {
    id: "development",
    name: "Development",
    description: "Full development solution",
    price: 400,
    icon: "Code2",
    features: [
      "Framer/Custom development",
      "Avg. 1 week turnaround",
      "5 rounds of revisions",
      "2 months of free support",
    ],
  },
  {
    id: "fast",
    name: "Fast",
    description: "Quick budget solution",
    price: 100,
    icon: "Zap",
    tag: "Fast Track",
    features: [
      "Fast delivery (3X everything)",
      "Quick delivery solution",
    ],
  },
];

const renderPlansIcon = (icon?: string | React.ReactNode) => {
  if (React.isValidElement(icon)) return icon;
  const iconStr = typeof icon === "string" ? icon.toLowerCase() : "";
  switch (iconStr) {
    case "code":
    case "code2":
    case "development":
      return <Code2 className="w-5 h-5 sm:w-7 sm:h-7" />;
    case "zap":
    case "fast":
    case "lightning":
      return <Zap className="w-5 h-5 sm:w-7 sm:h-7" />;
    case "rocket":
      return <Rocket className="w-5 h-5 sm:w-7 sm:h-7" />;
    case "building":
      return <Building className="w-5 h-5 sm:w-7 sm:h-7" />;
    case "design":
    case "pentool":
    default:
      return <PenTool className="w-5 h-5 sm:w-7 sm:h-7" />;
  }
};

const computeCardData = (services: PricingServiceOption[], activeIds: string[]) => {
  const activeServices = services.filter((s) => activeIds.includes(s.id));

  if (activeServices.length === 0) {
    return {
      title: "No Service Selected",
      tag: null,
      price: 0,
      features: [
        "Select the modules above to build your custom package and instantly see your quote.",
      ],
    };
  }

  const price = activeServices.reduce((sum, s) => sum + s.price, 0);
  const title = activeServices.map((s) => s.name).join(" & ");
  const tag =
    activeServices.find((s) => s.tag)?.tag ||
    (activeServices.length > 1 ? "Custom Package" : "Standard");

  const featuresSet = new Set<string>();
  activeServices.forEach((s) => {
    s.features?.forEach((f) => featuresSet.add(f));
  });

  return {
    title,
    tag,
    price,
    features: Array.from(featuresSet),
  };
};

/** GSAP's power3.out, sampled for CSS / WAAPI. */
const POWER3_OUT =
  "linear(0, .1945, .3591, .4971, .6115, .7052, .7808, .8409, .8877, .9233, .9497, .9686, .9816, .9901, .9952, .998, .9994, .9999, 1, 1)";

export function PricingPlans({
  badgeText = "Tailored Studio",
  title = "Pricing Plans",
  subtitle = "For each plan we",
  highlightText = "Outperform",
  brandTitle = "Custom Services",
  brandSubtitle = "Select options tailored to your goals",
  brandDescription = "Mix and match custom design, full-stack development, and priority delivery to build the ideal package for your business.",
  services = defaultPlansServices,
  defaultActiveIds = ["design"],
  ctaText = "Book a 45-min call",
  ctaHref = "#",
  color = "primary",
  counting = true,
  linkComponent: Link = "a",
}: PricingPlansProps = {}) {
  const { theme, style } = getThemeStyles(color);
  const [activePlans, setActivePlans] = useState<string[]>(defaultActiveIds);
  const cardData = computeCardData(services, activePlans);
  const hasSelection = activePlans.length > 0;

  const cardContentRef = useRef<HTMLDivElement>(null);

  const togglePlan = (id: string) => {
    setActivePlans((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  useEffect(() => {
    const el = cardContentRef.current;
    if (!el || typeof el.animate !== "function") return;
    const animation = el.animate(
      [
        { opacity: 0, transform: "translateY(15px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ],
      { duration: 400, easing: POWER3_OUT },
    );
    return () => animation.cancel();
  }, [activePlans]);

  return (
    <section className="w-full h-full text-foreground py-6 md:py-12 px-4 sm:px-6 font-sans transition-colors duration-300 rounded-l-lg" style={style}>
      <div className="w-full h-full max-w-6xl mx-auto">
        <header className="mb-8 sm:mb-12 space-y-2.5 sm:space-y-3">
          {badgeText && (
            <div
              className={cn(
                "inline-flex items-center gap-2 pl-2.5 pr-3 py-1 rounded-r-md border-l-2 bg-muted/60 text-xs font-semibold uppercase tracking-widest",
                theme.border,
                theme.text,
              )}
            >
              <PenTool className="w-3.5 h-3.5 shrink-0" />
              <span>{badgeText}</span>
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {subtitle}{" "}
            <span className={cn("font-semibold", theme.text)}>{highlightText}</span>
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className={cn("text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-2 sm:mb-3", theme.text)}>
                {brandTitle}
              </h3>
              <p className="text-lg sm:text-xl md:text-2xl text-foreground font-medium">
                {brandSubtitle}
              </p>
              <p className="text-sm sm:text-base text-muted-foreground mt-2 sm:mt-3 leading-relaxed">
                {brandDescription}
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5 mt-6 sm:mt-10">
              {services.map((service) => {
                const isActive = activePlans.includes(service.id);
                return (
                  <div
                    key={service.id}
                    className="flex items-center justify-between bg-card p-4 sm:p-6 rounded-[1.25rem] transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] gap-3 sm:gap-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                  >
                    <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                      <div
                        className={cn(
                          "p-2.5 sm:p-3.5 rounded-lg transition-colors shrink-0",
                          isActive
                            ? theme.bgSoft
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {renderPlansIcon(service.icon)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-base sm:text-lg md:text-xl text-left truncate">
                          {service.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 truncate">
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <div
                      onClick={() => togglePlan(service.id)}
                      className={cn(
                        "cursor-pointer w-12 h-7 sm:w-14 sm:h-8 flex items-center rounded-full p-1 transition-colors duration-300 shrink-0",
                        isActive ? theme.bg : "bg-foreground/15",
                      )}
                    >
                      <div
                        className={cn(
                          "w-5 h-5 sm:w-6 sm:h-6 bg-background rounded-full shadow-md transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isActive
                            ? "translate-x-5 sm:translate-x-6"
                            : "translate-x-0",
                        )}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-card rounded-[1.75rem] p-5 sm:p-8 md:p-10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] relative flex flex-col justify-between min-h-[400px] sm:min-h-[500px] transition-colors">
            <div ref={cardContentRef}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 sm:mb-8">
                <h4 className={cn("text-xl sm:text-2xl font-semibold transition-colors duration-300", hasSelection ? "text-foreground" : "text-muted-foreground")}>
                  {cardData.title}
                </h4>
                {cardData.tag && (
                  <span
                    className={cn(
                      "px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide border self-start sm:self-auto transition-colors duration-300",
                      theme.bgSoft,
                      theme.border,
                    )}
                  >
                    {cardData.tag}
                  </span>
                )}
              </div>

              <div className="mb-6 sm:mb-10">
                <span
                  className={cn(
                    "text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-extrabold tracking-tight leading-none break-all transition-colors duration-300",
                    hasSelection ? theme.text : "text-muted-foreground/30",
                  )}
                >
                  $<AnimatedPrice value={cardData.price} counting={counting} />
                </span>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-10">
                {cardData.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 sm:gap-4">
                    <Check
                      className={cn(
                        "shrink-0 mt-1 w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300",
                        hasSelection ? theme.text : "text-muted-foreground/40",
                      )}
                    />
                    <span className={cn(
                      "text-sm sm:text-base md:text-lg transition-colors duration-300",
                      hasSelection ? "text-foreground" : "text-muted-foreground font-medium",
                    )}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={hasSelection ? ctaHref : "#"}
              className="w-full block no-underline mt-auto"
            >
              <Button
                variant="pricing-primary"
                showArrow
                className={cn(
                  "w-full py-4 text-base shadow-lg",
                  hasSelection
                    ? theme.bg
                    : "opacity-40 cursor-not-allowed pointer-events-none shadow-none"
                )}
              >
                {ctaText}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
