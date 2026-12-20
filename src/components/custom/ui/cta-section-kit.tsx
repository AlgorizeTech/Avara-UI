"use client";

import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import {
  Palette,
  Monitor,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import {
  type IconComponent,
} from "@/components/custom/ui/animated-icons";

// useLayoutEffect warns during SSR in React 18; fall back to useEffect on the server.
export const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function AnimatedNumber({
  value,
  duration = 0.8,
  suffix = "",
}: {
  value: number;
  duration?: number;
  suffix?: string;
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startVal = prevValueRef.current;
    const endVal = value;
    prevValueRef.current = value;

    if (startVal === endVal) {
      setDisplayValue(endVal);
      return;
    }

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startVal + (endVal - startVal) * easeProgress));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    const reqId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(reqId);
  }, [value, duration]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

// ==========================================
// TYPES & INTERFACES
// ==========================================
export interface PillarItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  baselineScore?: number;
  score?: number;
  highlight?: boolean;
  icon?: React.ReactNode;
}

export interface CtaHighlight {
  title: string;
  description: string;
  icon?: IconComponent;
}

export interface CtaSponsor {
  name: string;
  logo?: React.ReactNode;
  href?: string;
}

export type CtaSectionVariant =
  | "subscribe-folder"
  | "brand-pillars"
  | "minimal"
  | "split"
  | "concentric-portal"
  | "orbital-lens"
  | "offer-showcase"
  | "cta-offer-showcase"
  | "mobile-app"
  | "app-showcase"
  | "mobile-showcase"
  | "mobile-mockup";

export interface CtaSectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: CtaSectionVariant;
  color?: string;
  heading?: string;
  headingAccent?: string;
  subheading?: string;
  statement?: string;
  pillars?: PillarItem[];
  summaryText?: string;
  summaryScore?: string | number;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  activePillarId?: string;
  onPillarChange?: (id: string) => void;
  rounded?: string | number;
  className?: string;
  // Mobile App Showcase props
  appleStoreHref?: string;
  googlePlayHref?: string;
  showAppStoreBadges?: boolean;
  userName?: string;
  userAvatar?: string;
  featuredWorkoutTitle?: string;
  featuredWorkoutImage?: string;
  workoutDuration?: string;
  workoutCalories?: string;
  phonePosition?: "left" | "right";
  cardBackground?: string;
  // Concentric Portal / Orbital Lens props
  phrase?: string;
  scrollProgress?: number;
  autoRotate?: boolean;
  // Subscribe Folder props
  /** Placeholder of the email field. */
  placeholder?: string;
  /** Logos in the marquee on the white part of the folder. `logo` is an `img` or SVG; it is drawn in one colour. */
  sponsors?: CtaSponsor[];
  /** The glass cards that cycle beside the form. */
  highlights?: CtaHighlight[];
  /** A photo behind the cards; a drawn facade shows when it is missing. */
  image?: string;
  /** Runs with the email. Resolve to show the confirmation, throw to stay on the form. */
  onSubscribe?: (email: string) => void | Promise<void>;
  /** Message poured over the button once the address is in. */
  successText?: string;
  // Offer Showcase props
  badge?: string;
  price?: number | string;
  compareAtPrice?: number | string;
  currency?: string;
  period?: string;
  savingsText?: string;
  footnote?: string;
  mediaItems?: string[];
  images?: string[];
  enableHoverSlowdown?: boolean;
}

// ==========================================
// DEFAULT PILLARS (Matching Framer Brand Pillars)
// ==========================================
export const DEFAULT_PILLARS: PillarItem[] = [
  {
    id: "branding",
    eyebrow: "Branding",
    title: "A brand that sticks",
    description: "Identity, visual language and positioning.",
    baselineScore: 26,
    score: 100,
    icon: <Palette className="size-5 sm:size-6 stroke-[2]" />,
  },
  {
    id: "website",
    eyebrow: "Website",
    title: 'An "on-brand" website',
    description: "Your digital storefront, built to convert.",
    baselineScore: 34,
    score: 100,
    icon: <Monitor className="size-5 sm:size-6 stroke-[2]" />,
  },
  {
    id: "social",
    eyebrow: "Social content",
    title: "Content that stays consistent",
    description: "Social media that looks and sounds like your brand.",
    baselineScore: 19,
    score: 100,
    icon: <MessageSquare className="size-5 sm:size-6 stroke-[2]" />,
  },
  {
    id: "data",
    eyebrow: "Data & insights",
    title: "Knowing what works",
    description: "Insights that show what's working and what needs improvement.",
    baselineScore: 41,
    score: 100,
    highlight: true,
    icon: <TrendingUp className="size-5 sm:size-6 stroke-[2]" />,
  },
];

// Preset color map for quick accents
const COLOR_MAP: Record<string, { bg: string; text: string; gradient: string }> = {
  orange: {
    bg: "#f95716",
    text: "#f95716",
    gradient: "from-[#ff6426] to-[#e64708]",
  },
  primary: {
    bg: "var(--primary)",
    text: "var(--primary)",
    gradient: "from-primary to-primary/80",
  },
  default: {
    bg: "var(--primary)",
    text: "var(--primary)",
    gradient: "from-primary to-primary/80",
  },
  lavender: {
    bg: "#9b8afb",
    text: "#9b8afb",
    gradient: "from-[#a99bfb] to-[#8d7bf9]",
  },
  indigo: {
    bg: "#6366f1",
    text: "#6366f1",
    gradient: "from-indigo-500 to-indigo-600",
  },
  rose: {
    bg: "#f43f5e",
    text: "#f43f5e",
    gradient: "from-rose-500 to-rose-600",
  },
  emerald: {
    bg: "#10b981",
    text: "#10b981",
    gradient: "from-emerald-500 to-emerald-600",
  },
  zinc: {
    bg: "#18181b",
    text: "#18181b",
    gradient: "from-zinc-800 to-zinc-950",
  },
};

/**
 * Universal theme color resolver:
 * Safely resolves 'default', 'primary', theme swatch names, or hex strings into concrete CSS values
 */
export function resolveThemeColor(color?: string, fallback = "var(--primary)"): string {
  if (!color || color === "default" || color === "primary") return fallback;
  const PRESET_HEX_MAP: Record<string, string> = {
    lavender: "#9b8afb",
    indigo: "#6366f1",
    rose: "#f43f5e",
    emerald: "#10b981",
    orange: "#f95716",
    zinc: "#18181b",
    primary: fallback,
    default: fallback,
  };
  return PRESET_HEX_MAP[color] || COLOR_MAP[color]?.bg || color;
}
