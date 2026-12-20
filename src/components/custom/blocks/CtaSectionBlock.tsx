"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import {
  resolveThemeColor,
  DEFAULT_PILLARS,
  type CtaSectionProps,
} from "@/components/custom/ui/cta-section-kit";
import { CtaSectionBrandPillars } from "@/components/custom/blocks/CtaSectionBrandPillarsBlock";
import { CtaSectionConcentricPortal } from "@/components/custom/blocks/CtaSectionConcentricPortalBlock";
import { CtaSectionOfferShowcase } from "@/components/custom/blocks/CtaSectionOfferShowcaseBlock";
import { CtaSectionMobileApp } from "@/components/custom/blocks/CtaSectionMobileAppBlock";
import { CtaSectionSubscribeFolder } from "@/components/custom/blocks/CtaSectionSubscribeFolderBlock";

export {
  DEFAULT_PILLARS,
  resolveThemeColor,
  type CtaHighlight,
  type CtaSectionProps,
  type CtaSectionVariant,
  type CtaSponsor,
  type PillarItem,
} from "@/components/custom/ui/cta-section-kit";
export { DEFAULT_OFFER_NATURE_IMAGES } from "@/components/custom/blocks/CtaSectionOfferShowcaseBlock";
export { DEFAULT_CTA_HIGHLIGHTS, DEFAULT_CTA_SPONSORS } from "@/components/custom/blocks/CtaSectionSubscribeFolderBlock";

// The five designs with their own installs also answer to their old names here.
export const ConcentricPortalCta = CtaSectionConcentricPortal;
export const OrbitalLensCta = CtaSectionConcentricPortal;
export const OfferShowcaseCta = CtaSectionOfferShowcase;
export const MobileAppCta = CtaSectionMobileApp;

// ==========================================
// MINIMAL CTA VARIANT
// ==========================================
function MinimalCta({
  color,
  heading = "Transform your brand into a growth engine",
  statement = "Start building unified identity, conversion-driven websites, and data-backed marketing systems today.",
  ctaText = "Get Started",
  ctaHref = "#",
  onCtaClick,
  rounded,
  className,
  style,
  ...props
}: CtaSectionProps) {
  const revealRef = useRef<HTMLElement>(null);
  useBlurReveal(revealRef);
  const activeAccent = resolveThemeColor(color, "var(--primary)");
  const dynamicRadius =
    rounded !== undefined
      ? typeof rounded === "number"
        ? `${rounded}px`
        : rounded
      : "var(--radius, 1rem)";

  return (
    <section
      ref={revealRef}
      data-reveal-root
      className={cn(
        "relative w-full overflow-hidden bg-background py-14 sm:py-24 text-center text-foreground",
        className
      )}
      style={{ ...style }}
      {...props}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 data-reveal className="text-[1.75rem] sm:text-5xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground">
          {heading}
        </h2>
        <p data-reveal className="mt-4 text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
          {statement}
        </p>
        <div data-reveal className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={ctaHref}
            onClick={(e) => {
              if (ctaHref === "#") e.preventDefault();
              onCtaClick?.();
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.4)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]"
            style={{
              backgroundColor: activeAccent,
              borderRadius: dynamicRadius,
            }}
          >
            <span>{ctaText}</span>
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// SPLIT CTA VARIANT
// ==========================================
function SplitCta({
  color,
  heading = "One team for your complete brand ecosystem",
  statement = "From brand strategy to custom web development and growth content, everything connects seamlessly.",
  ctaText = "Book a Call",
  ctaHref = "#",
  onCtaClick,
  pillars = DEFAULT_PILLARS,
  rounded,
  className,
  style,
  ...props
}: CtaSectionProps) {
  const activeAccent = resolveThemeColor(color, "var(--primary)");
  const dynamicRadius =
    rounded !== undefined
      ? typeof rounded === "number"
        ? `${rounded}px`
        : rounded
      : "var(--radius, 1rem)";

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden bg-background py-12 sm:py-16 text-foreground",
        className
      )}
      style={{ ...style }}
      {...props}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="relative overflow-hidden bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          style={{ borderRadius: dynamicRadius }}
        >
          <div className="lg:col-span-7 space-y-4">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: activeAccent }}
            >
              Unified Brand Growth
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {statement}
            </p>
            <div className="pt-2">
              <a
                href={ctaHref}
                onClick={(e) => {
                  if (ctaHref === "#") e.preventDefault();
                  onCtaClick?.();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.4)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]"
                style={{
                  backgroundColor: activeAccent,
                  borderRadius: dynamicRadius,
                }}
              >
                <span>{ctaText}</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="p-4 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50 flex flex-col justify-between space-y-3"
              >
                <div
                  className="size-8 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: `${activeAccent}18`,
                    color: activeAccent,
                  }}
                >
                  {pillar.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">{pillar.title}</h4>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


// ==========================================
// MAIN CTA SECTION ROUTER
// ==========================================
export function CTASection({
  variant = "brand-pillars",
  ...props
}: CtaSectionProps) {
  switch (variant) {
    case "subscribe-folder":
      return <CtaSectionSubscribeFolder {...props} />;
    case "minimal":
      return <MinimalCta {...props} />;
    case "split":
      return <SplitCta {...props} />;
    case "concentric-portal":
    case "orbital-lens":
      return <CtaSectionConcentricPortal {...props} />;
    case "offer-showcase":
    case "cta-offer-showcase":
      return <CtaSectionOfferShowcase {...props} />;
    case "mobile-app":
    case "app-showcase":
    case "mobile-showcase":
    case "mobile-mockup":
      return <CtaSectionMobileApp {...props} />;
    case "brand-pillars":
    default:
      return <CtaSectionBrandPillars {...props} />;
  }
}

export default CTASection;
export { CTASection as CtaSection };

