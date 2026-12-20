"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import Button from "./Button";

// ==========================================
// 4. USAGE SLIDER
// ==========================================
export interface PricingSliderProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  basePrice?: number;
  pricePerStep?: number;
  minViews?: string;
  maxViews?: string;
  buttonText?: string;
  color?: PricingColor;
  counting?: boolean;
  className?: string;
}

export function PricingSlider({
  badgeText = "Pay As You Grow",
  title = "Usage Based Pricing",
  subtitle = "Scale your pricing as your traffic grows.",
  basePrice = 29,
  pricePerStep = 10,
  minViews = "10k Views",
  maxViews = "1M+ Views",
  buttonText = "Start 14-Day Free Trial",
  color = "primary",
  counting = true,
  className,
}: PricingSliderProps) {
  const [value, setValue] = useState(5);
  const { theme, style } = getThemeStyles(color);
  const calculatedPrice = basePrice + value * pricePerStep;
  const pageviews =
    value === 0 ? "10k" : value === 10 ? "1M+" : `${value * 100}k`;
  const percentage = (value / 10) * 100;

  return (
    <div
      className={cn("w-full h-full max-w-4xl mx-auto p-5 sm:p-8 md:p-12 bg-card rounded-[1.75rem] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] text-center", className)}
      style={style}
    >
      {badgeText && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-muted/80 border border-border text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground mb-3">
          <span className="inline-flex items-end gap-0.5 h-3">
            <span className={cn("w-1 h-1.5 rounded-xs opacity-50", theme.bg)} />
            <span className={cn("w-1 h-2.5 rounded-xs opacity-80", theme.bg)} />
            <span className={cn("w-1 h-3 rounded-xs", theme.bg)} />
          </span>
          <span>{badgeText}</span>
        </div>
      )}
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-2">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-10 max-w-lg mx-auto leading-relaxed">
        {subtitle}
      </p>
      <div className="mb-6 sm:mb-12">
        <div className="text-[52px] sm:text-[80px] font-bold tracking-tighter leading-none text-foreground mb-2">
          $<AnimatedPrice value={calculatedPrice} counting={counting} />
        </div>
        <p className="text-muted-foreground font-medium tracking-wide uppercase text-xs sm:text-sm">
          Per Month
        </p>
      </div>
      <div className="relative mb-6 sm:mb-12">
        <div className="flex justify-between items-center text-xs sm:text-sm font-semibold text-muted-foreground mb-4 px-1 uppercase tracking-widest">
          <span>{minViews}</span>
          <span className={cn("font-extrabold px-3 py-1 rounded-lg border border-border bg-muted/50 shadow-2xs transition-colors", theme.text)}>
            {pageviews} Views
          </span>
          <span>{maxViews}</span>
        </div>
        
        {/* Modern Custom Range Slider */}
        <div className="relative flex items-center h-8 w-full group touch-none">
          {/* Custom Track Background */}
          <div className="absolute inset-x-0 h-3 rounded-full bg-muted overflow-hidden pointer-events-none">
            <div
              className={cn("h-full transition-all duration-75 rounded-full", theme.bg)}
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Invisible Range Input Overlay */}
          <input
            type="range"
            min="0"
            max="10"
            step="1"
            value={value}
            onChange={(e) => setValue(parseInt(e.target.value, 10))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            aria-label="Usage pageviews volume"
          />

          {/* Custom Thumb Handle */}
          <div
            className={cn(
              "absolute top-1/2 -translate-y-1/2 size-6 rounded-full bg-background border-2 shadow-md pointer-events-none transition-transform duration-75 group-hover:scale-110 flex items-center justify-center z-10",
              theme.border
            )}
            style={{ left: `calc(${percentage}% - 12px)` }}
          >
            <div className={cn("size-2.5 rounded-full", theme.bg)} />
          </div>
        </div>
      </div>
      <Button
        variant="pricing-primary"
        className={cn(
          "w-full py-3.5 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all cursor-pointer shadow-lg",
          theme.bg,
        )}
      >
        {buttonText}
      </Button>
      <p className="text-xs text-muted-foreground mt-3 sm:mt-4">
        No credit card required. Cancel anytime.
      </p>
    </div>
  );
}
