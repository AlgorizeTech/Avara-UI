"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import {
  EyeIcon,
  HeartIcon,
  PlusIcon,
  ShoppingCartIcon,
  StarIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

export type ProductCardVariant = "standard" | "compact" | "horizontal";

export interface ProductColorOption {
  name: string;
  /**
   * Tailwind classes for the swatch (e.g. 'bg-indigo-600'). Anything after a
   * `|` is ignored by the swatch, so the same string can carry the tint the
   * image area switches to.
   */
  value: string;
}

export interface ProductCardProps {
  className?: string;
  variant?: ProductCardVariant;
  title: string;
  subtitle?: string;
  description?: string;
  price: string;
  originalPrice?: string;
  rating?: number;
  reviewsCount?: number;
  badge?: string;
  badgeVariant?: "emerald" | "rose" | "indigo" | "amber" | "zinc";
  inStock?: boolean;
  image?: React.ReactNode;
  colors?: ProductColorOption[];
  defaultColorIndex?: number;
  onColorChange?: (color: ProductColorOption, index: number) => void;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
  onQuickView?: () => void;
  onFavoriteToggle?: (isLiked: boolean) => void;
  interactive?: boolean;
}

const badgeColorStyles: Record<string, string> = {
  emerald: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  rose: "bg-rose-500/15 text-rose-700 dark:text-rose-400",
  indigo: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-400",
  amber: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  zinc: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300",
};

// Surfaces are lit by shadow and tone, never outlined (see DESIGN.md).
const SURFACE =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const LIFT =
  "hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] cursor-pointer";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const BUTTON =
  "inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-medium cursor-pointer transition-[background-color,opacity,transform] duration-[600ms] motion-reduce:transition-none active:scale-[0.98] active:duration-200";
const PRIMARY = "bg-primary text-primary-foreground hover:opacity-90";
const SECONDARY = `text-foreground ${WELL} ${WELL_HOVER}`;

export function ProductCard({
  className,
  variant = "standard",
  title,
  subtitle,
  description,
  price,
  originalPrice,
  rating,
  reviewsCount,
  badge,
  badgeVariant = "emerald",
  inStock = true,
  image,
  colors,
  defaultColorIndex = 0,
  onColorChange,
  onAddToCart,
  onBuyNow,
  onQuickView,
  onFavoriteToggle,
  interactive = false,
}: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(defaultColorIndex);
  const rootRef = useRef<HTMLElement | null>(null);
  useBlurReveal(rootRef);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newLiked = !liked;
    setLiked(newLiked);
    onFavoriteToggle?.(newLiked);
  };

  const handleColorSelect = (color: ProductColorOption, idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedColorIdx(idx);
    onColorChange?.(color, idx);
  };

  const badgeChip = badge && (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
        badgeColorStyles[badgeVariant] || badgeColorStyles.emerald,
      )}
    >
      {badge}
    </span>
  );

  if (variant === "horizontal") {
    return (
      <article
        ref={rootRef}
        data-reveal-root=""
        className={cn(
          "flex w-full flex-col items-center gap-4 rounded-[1.75rem] p-3 text-foreground transition-[transform,box-shadow] duration-[600ms] motion-reduce:transition-none sm:flex-row",
          SOFT,
          SURFACE,
          interactive && LIFT,
          className,
        )}
      >
        {/* Thumbnail */}
        <div
          data-reveal=""
          className={cn(
            "flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-[1.25rem]",
            WELL,
          )}
        >
          {image || <span className="text-3xl font-bold">🛍️</span>}
        </div>

        {/* Content */}
        <div data-reveal="" className="min-w-0 flex-1 space-y-1.5 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {badgeChip}
            {rating !== undefined && (
              <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                <StarIcon className="size-3 fill-amber-500" /> {rating}
              </span>
            )}
          </div>
          <h4 className="line-clamp-1 text-base font-semibold text-foreground">{title}</h4>
          {description && (
            <p className="line-clamp-1 text-xs text-muted-foreground">{description}</p>
          )}
        </div>

        {/* Price & action */}
        <div
          data-reveal=""
          className="flex w-full shrink-0 items-center justify-between gap-4 pr-1 sm:w-auto sm:justify-end"
        >
          <div className="text-left sm:text-right">
            <span className="text-lg font-semibold text-foreground">{price}</span>
            {originalPrice && (
              <p className="text-xs text-muted-foreground line-through">{originalPrice}</p>
            )}
          </div>
          {onAddToCart && (
            <button
              type="button"
              onClick={onAddToCart}
              aria-label={`Add ${title} to cart`}
              className={cn(BUTTON, PRIMARY, SOFT, FOCUS, "size-11 shrink-0")}
            >
              <PlusIcon className="size-5" />
            </button>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      ref={rootRef}
      data-reveal-root=""
      className={cn(
        "group flex w-full flex-col justify-between overflow-hidden rounded-[1.75rem] p-2 text-foreground transition-[transform,box-shadow] duration-[600ms] motion-reduce:transition-none",
        SOFT,
        SURFACE,
        interactive && LIFT,
        className,
      )}
    >
      {/* Image area */}
      <div
        data-reveal=""
        className={cn(
          "relative flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-[1.25rem]",
          WELL,
        )}
      >
        {badgeChip && <div className="absolute left-3 top-3 z-20">{badgeChip}</div>}

        {inStock !== undefined && (
          <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-full bg-card/90 px-2.5 py-1 text-[10px] font-semibold text-foreground backdrop-blur-sm">
            {inStock ? (
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 animate-ping motion-reduce:animate-none" />
                <span className="relative size-1.5 rounded-full bg-emerald-500" />
              </span>
            ) : (
              <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground/60" />
            )}
            {inStock ? "In Stock" : "Out of Stock"}
          </div>
        )}

        {onFavoriteToggle && (
          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label={liked ? "Remove from favourites" : "Add to favourites"}
            aria-pressed={liked}
            className={cn(
              "absolute right-3 z-20 grid size-9 place-items-center rounded-full bg-card/90 text-muted-foreground backdrop-blur-sm transition-[color,transform] duration-[600ms] hover:text-rose-500 motion-reduce:transition-none cursor-pointer active:scale-[0.96] active:duration-200",
              SOFT,
              FOCUS,
              inStock !== undefined ? "top-12" : "top-3",
            )}
          >
            <HeartIcon
              className={cn("size-4", liked && "fill-rose-500 text-rose-500")}
              animateOnMount={liked}
            />
          </button>
        )}

        {/* Product visual */}
        <div
          className={cn(
            "flex h-full w-full items-center justify-center transition-transform duration-700 motion-reduce:transition-none group-hover:scale-105",
            SOFT,
          )}
        >
          {image || <span className="text-4xl font-bold">📦</span>}
        </div>
      </div>

      {/* Body */}
      <div data-reveal="" className="flex flex-1 flex-col justify-between px-3 pb-1 pt-4">
        <div className="space-y-1">
          <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
            {subtitle && <span className="font-medium">{subtitle}</span>}
            {rating !== undefined && (
              <span className="ml-auto flex items-center gap-1 font-semibold text-amber-500">
                <StarIcon className="size-3.5 fill-amber-500" /> {rating}
                {reviewsCount !== undefined && (
                  <span className="font-normal text-muted-foreground">({reviewsCount})</span>
                )}
              </span>
            )}
          </div>

          <h3 className="line-clamp-1 text-base font-semibold text-foreground">{title}</h3>
          {description && (
            <p className="line-clamp-2 text-xs text-muted-foreground">{description}</p>
          )}
        </div>

        {/* Colour swatches */}
        {colors && colors.length > 0 && (
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[11px] font-medium text-muted-foreground">Color</span>
            <div className="flex items-center gap-2">
              {colors.map((col, idx) => (
                <button
                  key={col.name || idx}
                  type="button"
                  title={col.name}
                  aria-label={col.name}
                  aria-pressed={selectedColorIdx === idx}
                  onClick={(e) => handleColorSelect(col, idx, e)}
                  className={cn(
                    "size-4 cursor-pointer rounded-full transition-[transform,box-shadow,opacity] duration-[600ms] motion-reduce:transition-none",
                    SOFT,
                    FOCUS,
                    col.value.split("|")[0],
                    selectedColorIdx === idx
                      ? "scale-110 ring-2 ring-foreground/25 ring-offset-2 ring-offset-card"
                      : "opacity-70 hover:opacity-100",
                  )}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer / actions */}
      <div data-reveal="" className="flex items-center justify-between gap-2 px-3 pb-2 pt-4">
        <div>
          <span className="text-lg font-semibold text-foreground">{price}</span>
          {originalPrice && (
            <span className="ml-2 text-xs text-muted-foreground line-through">{originalPrice}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onQuickView && (
            <button
              type="button"
              onClick={onQuickView}
              className={cn(BUTTON, SECONDARY, SOFT, FOCUS, "h-10 px-3.5")}
            >
              <EyeIcon className="size-3.5" /> Quick View
            </button>
          )}

          {onAddToCart && (
            <button
              type="button"
              onClick={onAddToCart}
              className={cn(BUTTON, PRIMARY, SOFT, FOCUS, "h-10 px-4")}
            >
              <ShoppingCartIcon className="size-3.5" /> Add
            </button>
          )}

          {onBuyNow && (
            <button
              type="button"
              onClick={onBuyNow}
              className={cn(BUTTON, PRIMARY, SOFT, FOCUS, "h-10 px-4")}
            >
              <ZapIcon className="size-3.5" /> Buy Now
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
