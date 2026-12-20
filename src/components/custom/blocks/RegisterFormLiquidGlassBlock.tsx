"use client";

import { cn } from "@/lib/utils";
import { getThemeStyles } from "./register-form-theme";
import {
  RegisterFormCard,
  type RegisterFormCardProps,
  type RegisterFormValues,
} from "@/components/custom/ui/register-form-kit";
import {
  LiquidGlassBackground,
  LiquidGlassSvgFilter,
  formatRadius,
} from "@/components/custom/ui/liquid-glass";

export type { RegisterFormValues };

export interface RegisterFormLiquidGlassProps extends Omit<RegisterFormCardProps, "look"> {
  /** Full-bleed photo the glass refracts. */
  bgImage?: string;
  /** Corner radius of the card: a CSS length, a number of pixels or a Tailwind class. */
  rounded?: string | number;
  className?: string;
  style?: React.CSSProperties;
}

/** A sign-up card wrapped in layered liquid glass with animated displacement waves. */
export function RegisterFormLiquidGlass({
  color = "primary",
  bgImage = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1600,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  rounded,
  className,
  style,
  ...form
}: RegisterFormLiquidGlassProps) {
  const { style: themeStyle } = getThemeStyles(color);

  const formattedRadius = formatRadius(rounded);
  const dynamicRadiusStyle: React.CSSProperties =
    formattedRadius !== undefined
      ? { borderRadius: formattedRadius }
      : typeof rounded === "string" && !formatRadius(rounded)
        ? {}
        : { borderRadius: "var(--radius-3xl, 1.5rem)" };

  return (
    <div
      className={cn(
        "relative w-full min-h-[600px] sm:min-h-[720px] flex items-center justify-center overflow-hidden rounded-3xl p-4 sm:p-6 md:p-8 isolate [contain:paint] [transform:translateZ(0)]",
        className,
      )}
      style={{ ...themeStyle, ...style }}
    >
      <LiquidGlassSvgFilter id="glass-blur-register" bgImage={bgImage} />

      {/* Full-bleed background image covering the entire container */}
      <img
        src={bgImage}
        alt="Liquid glass backdrop"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      />

      {/* Floating Liquid Glass Card */}
      <div
        className={cn(
          "relative z-10 w-full max-w-[460px] p-6 sm:p-8 md:p-10 isolate [contain:paint] [transform:translateZ(0)] text-white transition-all duration-300 overflow-hidden",
          typeof rounded === "string" && !formatRadius(rounded) ? rounded : "",
          "shadow-[0_25px_60px_rgba(0,0,0,0.5)] [--foreground:#ffffff] [--muted-foreground:rgba(255,255,255,0.75)] [--color-foreground:#ffffff] [--color-muted-foreground:rgba(255,255,255,0.75)] [--border:rgba(255,255,255,0.2)] [--background:rgba(255,255,255,0.12)] [--card:rgba(255,255,255,0.12)]",
        )}
        style={dynamicRadiusStyle}
      >
        <LiquidGlassBackground
          radius={formattedRadius ?? "var(--radius-3xl, 1.5rem)"}
          bgImage={bgImage}
          filterId="glass-blur-register"
          contrastOverlayClassName="bg-black/30 dark:bg-black/45 backdrop-blur-[3px]"
        />

        <div className="relative z-10 w-full">
          <RegisterFormCard look="liquid-glass" color={color} {...form} />
        </div>
      </div>
    </div>
  );
}

export default RegisterFormLiquidGlass;
