"use client";

import { cn } from "@/lib/utils";
import React from "react";
import {
  LiquidGlassSvgFilter,
  LiquidGlassWrapper,
  formatRadius,
} from "@/components/custom/ui/liquid-glass";
import { SurfaceContext, useSurface, type SurfaceVariant } from "./glass-panel-context";

// The surface context and its hook, `useSurface`, live in glass-panel-context.ts.
export type { SurfaceVariant };

// ==========================================
// 1. GLASS BACKDROP — aurora ground + bento grid
// ==========================================
// The surface the panels sit on. Profile Page, Book Appointment and Booking
// Card all build on this pair; it has no opinion about what the page is.

export interface GlassBackdropProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Frosted glass over an aurora, solid cards with a shadow, or liquid-glass refraction. */
  variant?: SurfaceVariant;
  /**
   * Three colours washed behind the glass, top-left / top-right / bottom.
   * Any CSS colour. The defaults are violet, sky and peach. Ignored by `solid`.
   */
  aurora?: [string, string, string];
  /**
   * Background image URL. `liquid-glass` refracts it; `glass` shows it full-bleed
   * behind the panels instead of the aurora. Fades in once loaded.
   */
  bgImage?: string;
  /** Classes for the inner grid — row heights, gaps, a max width. */
  gridClassName?: string;
  /** Classes for the inner LiquidGlassWrapper — controls width ratio on large screens. */
  wrapperClassName?: string;
  /** Dynamic rounding radius for the wrapper/backdrop. Can be a string ("1.5rem", "var(--radius-3xl)") or number (px). */
  radius?: string | number;
}

// Fades the photo in on load so it never pops. Cached images that finish before
// hydration are caught by the `complete` check.
function BackdropImage({
  src,
  className,
  style,
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = React.useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);
  return (
    <img
      ref={ref}
      src={src}
      alt=""
      aria-hidden="true"
      decoding="async"
      onLoad={() => setLoaded(true)}
      style={style}
      className={cn(
        "absolute inset-0 size-full object-cover select-none pointer-events-none rounded-[inherit] transition-opacity duration-700 ease-out motion-reduce:transition-none",
        loaded ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}

export function GlassBackdrop({
  className,
  gridClassName,
  wrapperClassName,
  radius,
  children,
  variant = "glass",
  aurora = ["#a78bfa", "#7dd3fc", "#fdba74"],
  bgImage,
  ...props
}: GlassBackdropProps) {
  if (variant === "liquid-glass") {
    const liquidBg =
      bgImage ||
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1600,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";
    const filterId = "glass-blur-profile";

    return (
      <SurfaceContext.Provider value={variant}>
        <div
          data-liquid-glass=""
          className={cn(
            "relative isolate w-full h-auto min-h-0 lg:h-full lg:min-h-[560px] flex flex-col justify-center overflow-hidden rounded-[var(--radius-3xl,2rem)] text-white p-4 sm:p-6",
            className,
          )}
          {...props}
        >
          {/* Full-bleed background image - spans 100% width and height of outer container, completely unwrapped */}
          <LiquidGlassSvgFilter id={filterId} bgImage={liquidBg} />
          <BackdropImage
            src={liquidBg}
            style={radius ? { borderRadius: formatRadius(radius) } : undefined}
            className="z-0"
          />

          {/* LiquidGlassWrapper wraps ONLY the component grid area */}
          <LiquidGlassWrapper
            radius={radius ?? "var(--radius-3xl, 1.75rem)"}
            bgImage={liquidBg}
            filterId={filterId}
            contrastOverlayClassName="bg-black/15 backdrop-blur-[1px]"
            className={cn(
              "relative z-10 w-full lg:w-[40%] lg:max-w-[40%] mx-auto text-white transition-all duration-300 p-1 sm:p-2 [--foreground:#ffffff] [--muted-foreground:rgba(255,255,255,0.85)]",
              wrapperClassName,
            )}
          >
            <div
              className={cn(
                "grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 text-white",
                gridClassName,
              )}
            >
              {children}
            </div>
          </LiquidGlassWrapper>
        </div>
      </SurfaceContext.Provider>
    );
  }

  return (
    <SurfaceContext.Provider value={variant}>
      <div
        className={cn(
          "relative isolate w-full overflow-hidden bg-background text-foreground",
          className,
        )}
        {...props}
      >
        {/* The blobs are what the glass blurs. They sit still — the only thing
          that moves on this page is the live marker on the dial. */}
        {variant === "glass" && bgImage && (
          <>
            <BackdropImage src={bgImage} className="-z-10" />
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-black/10 dark:bg-black/45" />
          </>
        )}
        {variant === "glass" && !bgImage && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <span
              style={{ background: aurora[0] }}
              className="absolute -left-32 -top-32 size-[32rem] rounded-full opacity-80 blur-3xl dark:opacity-35"
            />
            <span
              style={{ background: aurora[1] }}
              className="absolute -right-24 top-16 size-[28rem] rounded-full opacity-80 blur-3xl dark:opacity-35"
            />
            <span
              style={{ background: aurora[2] }}
              className="absolute -bottom-40 left-1/3 size-[32rem] rounded-full opacity-70 blur-3xl dark:opacity-30"
            />
          </div>
        )}

        <div className={cn("grid grid-cols-1 gap-4 p-4 sm:p-6 md:grid-cols-6 lg:grid-cols-12", gridClassName)}>
          {children}
        </div>
      </div>
    </SurfaceContext.Provider>
  );
}

// ==========================================
// 2. GLASS PANEL — one recipe, four shapes
// ==========================================
export type GlassShape = "slab" | "tile" | "disc" | "capsule";

const SHAPES: Record<GlassShape, string> = {
  /** Hero-level surface. */
  slab: "rounded-[var(--radius-3xl,2rem)]",
  /** Everyday content tile. */
  tile: "rounded-[var(--radius-2xl,1.5rem)]",
  /** A circle — for a single number or an icon. */
  disc: "aspect-square rounded-full",
  /** Chips, action bars, anything one line tall. */
  capsule: "rounded-full",
};

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: GlassShape;
  /** Lifts on hover and shows a pointer — for panels that open something. */
  interactive?: boolean;
  /** Override the surface set by the enclosing `GlassBackdrop`. */
  variant?: SurfaceVariant;
  /** Optional custom rounding radius override. */
  radius?: string | number;
}

// No strokes: each surface is lit by an inset top highlight and a long, soft,
// negative-spread drop, so edges come from light and tone, not a border.
const SURFACES: Record<SurfaceVariant, { base: string; hover: string }> = {
  glass: {
    base:
      "bg-card/40 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),inset_0_-1px_0_rgba(255,255,255,0.15),0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] " +
      "dark:bg-foreground/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.3),0_24px_48px_-28px_rgba(0,0,0,0.9)]",
    hover:
      "hover:bg-card/55 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_24px_48px_-24px_rgb(0_0_0/0.28)] dark:hover:bg-foreground/[0.09]",
  },
  solid: {
    base:
      "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] " +
      "dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_16px_40px_-20px_rgba(0,0,0,0.9)]",
    hover: "hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
  },
  "liquid-glass": {
    base:
      "bg-white/15 text-white backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_0_0_1px_rgba(255,255,255,0.1)]",
    hover: "hover:bg-white/25",
  },
};

export function GlassPanel({
  shape = "tile",
  interactive = false,
  variant,
  radius,
  className,
  style,
  children,
  ...props
}: GlassPanelProps) {
  const inherited = useSurface();
  const surface = SURFACES[variant ?? inherited];
  const formattedRadius = formatRadius(radius);
  return (
    <div
      style={formattedRadius ? { borderRadius: formattedRadius, ...style } : style}
      className={cn(
        "relative",
        surface.base,
        SHAPES[shape],
        interactive &&
          cn(
            "cursor-pointer transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98] active:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
            surface.hover,
          ),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
