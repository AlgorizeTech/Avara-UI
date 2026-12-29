"use client";

import React from "react";
import { Award, Luggage, MapPin } from "lucide-react";
import Button from "@/components/custom/blocks/Button";
import { cn } from "@/lib/utils";

export type PromoBannerIllustration = "luggage-cart" | "map-pin" | "gold-laurel";

export interface PromoBannerCardProps {
  /** Headline text inside the banner card. */
  title: string;
  /** Optional secondary line under the headline. */
  subtitle?: string;
  /** Action button label. Default "Browse". */
  actionLabel?: string;
  /** Built-in icon key or custom ReactNode on the left. */
  icon?: PromoBannerIllustration | React.ReactNode;
  /** Optional click handler for the action button. */
  onAction?: () => void;
  className?: string;
}

export interface PromoBannerRowProps {
  items?: PromoBannerCardProps[];
  className?: string;
}

function BannerIcon({
  icon,
}: {
  icon?: PromoBannerIllustration | React.ReactNode;
}) {
  if (!icon) return null;
  if (typeof icon !== "string") return <div className="shrink-0">{icon}</div>;

  switch (icon) {
    case "luggage-cart":
      return (
        <div
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400"
        >
          <Luggage className="size-5" strokeWidth={1.75} />
        </div>
      );
    case "map-pin":
      return (
        <div
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
        >
          <MapPin className="size-5" strokeWidth={1.75} />
        </div>
      );
    case "gold-laurel":
      return (
        <div
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
        >
          <Award className="size-5" strokeWidth={1.75} />
        </div>
      );
    default:
      return null;
  }
}

const DEFAULT_BANNERS: PromoBannerCardProps[] = [
  {
    title: "Save 15% on featured boutique hotels this season",
    actionLabel: "Browse hotels",
    icon: "luggage-cart",
  },
  {
    title: "Check out weekend getaways near you",
    actionLabel: "Browse stays",
    icon: "map-pin",
  },
  {
    title: "Discover Guest favorites",
    subtitle: "Top-rated stays loved by travelers",
    actionLabel: "Explore top",
    icon: "gold-laurel",
  },
];

/**
 * A sleek horizontal promo banner card with a left icon badge, concise
 * message, and a `scenic-secondary` pill button on the right.
 */
export function PromoBannerCard({
  title,
  subtitle,
  actionLabel = "Browse",
  icon,
  onAction,
  className,
}: PromoBannerCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3.5 rounded-[1.25rem] bg-card px-4 py-3.5 text-card-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_28px_-14px_rgb(0_0_0/0.16)] ring-1 ring-[#F2F2F1] dark:ring-border/60 sm:px-5 sm:py-4",
        className,
      )}
    >
      <BannerIcon icon={icon} />

      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium leading-snug text-foreground sm:text-sm">
          {title}
        </p>
        {subtitle && (
          <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>

      <Button
        type="button"
        variant="scenic-secondary"
        size="sm"
        onClick={onAction}
        className="shrink-0 rounded-full px-3.5 text-xs"
      >
        {actionLabel}
      </Button>
    </div>
  );
}

/**
 * A responsive 3-column strip of `PromoBannerCard` items.
 */
export function PromoBannerRow({
  items = DEFAULT_BANNERS,
  className,
}: PromoBannerRowProps) {
  return (
    <div
      className={cn(
        "mx-auto grid w-full grid-cols-1 gap-3.5 md:max-w-xl lg:max-w-none lg:grid-cols-3 lg:gap-4",
        className,
      )}
    >
      {items.map((item, idx) => (
        <PromoBannerCard key={`${item.title}-${idx}`} {...item} />
      ))}
    </div>
  );
}

export default PromoBannerRow;
