"use client";

import { cn } from "@/lib/utils";
import { Check, Code2 } from "lucide-react";
import { useState } from "react";
import { type PricingColor, getThemeStyles } from "@/components/custom/ui/pricing-theme";
import { AnimatedPrice } from "@/components/custom/ui/pricing-parts";
import Button from "./Button";

// ==========================================
// 2. PRICING BUILDER (QUOTE BUILDER)
// ==========================================
export interface PricingBuilderModule {
  id: string;
  name: string;
  price: number;
}

export interface PricingBuilderProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  basePrice?: number;
  modules?: PricingBuilderModule[];
  defaultSelected?: string[];
  buttonText?: string;
  color?: PricingColor;
  counting?: boolean;
  className?: string;
}

const DEFAULT_BUILDER_MODULES: PricingBuilderModule[] = [
  { id: "auth", name: "User Authentication", price: 15 },
  { id: "db", name: "Database Storage", price: 25 },
  { id: "analytics", name: "Advanced Analytics", price: 35 },
  { id: "support", name: "24/7 SLA Support", price: 50 },
  { id: "domain", name: "Custom Domain & SSL", price: 10 },
];

export function PricingBuilder({
  badgeText = "Modular Stack",
  title = "Custom Quote Builder",
  subtitle = "Select only the modules you need for your project.",
  basePrice = 29,
  modules = DEFAULT_BUILDER_MODULES,
  defaultSelected = ["auth", "db"],
  buttonText = "Deploy Custom Stack",
  color = "primary",
  counting = true,
  className,
}: PricingBuilderProps) {
  const [selectedModules, setSelectedModules] = useState<string[]>(defaultSelected);
  const { theme, style } = getThemeStyles(color);

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
    );
  };

  const totalPrice = selectedModules.reduce((acc, curr) => {
    const mod = modules.find((m) => m.id === curr);
    return acc + (mod?.price || 0);
  }, basePrice);

  return (
    <div
      className={cn("w-full h-full max-w-4xl mx-auto p-6 sm:p-10 bg-card rounded-[1.75rem] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]", className)}
      style={style}
    >
      <div className="text-center space-y-2.5 mb-8 sm:mb-12 max-w-xl mx-auto">
        {badgeText && (
          <div
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-dashed text-[11px] font-mono font-semibold uppercase tracking-widest",
              theme.border,
              theme.text,
              theme.bgSoft,
            )}
          >
            <Code2 className="w-3.5 h-3.5 shrink-0" />
            <span>{badgeText}</span>
          </div>
        )}
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-3">
          {modules.map((mod) => {
            const isSelected = selectedModules.includes(mod.id);
            return (
              <div
                key={mod.id}
                onClick={() => toggleModule(mod.id)}
                className={cn(
                  "p-4 rounded-lg border transition-all cursor-pointer flex items-center justify-between",
                  isSelected
                    ? cn(theme.border, theme.bgSoft, "shadow-sm")
                    : "border-border bg-background hover:bg-muted/50",
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-5 h-5 rounded-md border flex items-center justify-center transition-all",
                      isSelected
                        ? cn(theme.bg, theme.border)
                        : "border-muted-foreground/40",
                    )}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-[var(--pricing-on,white)]" />}
                  </div>
                  <span className="font-semibold text-sm sm:text-base text-foreground">
                    {mod.name}
                  </span>
                </div>
                <span className="font-semibold text-sm text-foreground">
                  +${mod.price}/mo
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-muted/40 p-6 sm:p-8 rounded-[1.25rem] flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
              Estimated Total
            </span>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-5xl sm:text-6xl font-bold text-foreground">
                <AnimatedPrice value={totalPrice} counting={counting} />
              </span>
              <span className="text-muted-foreground font-medium">/month</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-6">
              Base tier includes core infrastructure (${basePrice}/mo). Cancel or alter your plan modules anytime.
            </p>
          </div>

          <Button
            variant="pricing-primary"
            className={cn("w-full shadow-md", theme.bg)}
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
}
