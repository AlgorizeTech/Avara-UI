"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";

import { cn } from "@/lib/utils";

export type StayCardVariant = "compact" | "minimal";

export interface StayCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Layout variant: `"compact"` (detailed with header rating) or `"minimal"` (inline rating beside price). */
  variant?: StayCardVariant;
  /** Single image URL (used when `images` is not provided). */
  image?: string;
  /** One or more image URLs. Slide controls appear only when 2+ images are provided. */
  images?: string[];
  /** Alt text fallback for images. */
  imageAlt?: string;
  /** Optional pill badge shown at top-left (e.g. "Guest favorite"). Omitted when empty. */
  badge?: string;
  /** Primary title (e.g. "Apartment in Lalitpur"). Omitted when empty. */
  title?: string;
  /** Optional secondary line (e.g. "Brand New Regal Boutique Stay..."). */
  subtitle?: string;
  /** Optional property details line (e.g. "1 bedroom · 2 beds · 1 bath"). */
  details?: string;
  /** Optional date range line (e.g. "Jan 29 – 31"). */
  dates?: string;
  /** Optional formatted price (e.g. "$92"). */
  price?: string;
  /** Optional text after price (e.g. "for 2 nights"). */
  priceSuffix?: string;
  /** Optional star rating (e.g. 5.0 or 4.98). */
  rating?: number;
  /** Optional review count shown in parentheses next to rating. */
  reviewCount?: number;
  /** Where the rating sits. Defaults to `"inline"` when no subtitle/details/dates/reviewCount are passed, otherwise `"header"`. */
  ratingPosition?: "header" | "inline";
  /** Show the top-right heart favorite button. Defaults to true. */
  showFavorite?: boolean;
  /** Controlled favorite state. */
  favorite?: boolean;
  /** Uncontrolled initial favorite state. */
  defaultFavorite?: boolean;
  /** Fires when the favorite heart button is toggled. */
  onFavoriteChange?: (favorite: boolean) => void;
  /** Optional custom image element (e.g. `next/image`). Defaults to `"img"`. */
  imageComponent?: React.ElementType;
}

export function StayCard({
  variant,
  image,
  images,
  imageAlt,
  badge,
  title,
  subtitle,
  details,
  dates,
  price,
  priceSuffix,
  rating,
  reviewCount,
  ratingPosition,
  showFavorite = true,
  favorite,
  defaultFavorite = false,
  onFavoriteChange,
  imageComponent: Image = "img",
  className,
  ...rest
}: StayCardProps) {
  const mediaList = React.useMemo(() => {
    const list = (images ?? (image ? [image] : [])).filter(Boolean);
    return list;
  }, [images, image]);

  const [current, setCurrent] = React.useState(0);
  const [innerFav, setInnerFav] = React.useState(defaultFavorite);
  const isFav = favorite !== undefined ? favorite : innerFav;

  const safeIndex = mediaList.length > 0 ? Math.min(current, mediaList.length - 1) : 0;
  const hasMultiple = mediaList.length > 1;

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((idx) => Math.max(0, idx - 1));
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((idx) => Math.min(mediaList.length - 1, idx + 1));
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !isFav;
    if (favorite === undefined) setInnerFav(next);
    onFavoriteChange?.(next);
  };

  const hasBody = Boolean(
    title || subtitle || details || dates || price || rating !== undefined,
  );
  const resolvedVariant: StayCardVariant =
    variant ??
    (!subtitle && !details && !dates && reviewCount === undefined ? "minimal" : "compact");
  const resolvedRatingPosition =
    ratingPosition ?? (resolvedVariant === "minimal" ? "inline" : "header");
  const formattedRating =
    rating !== undefined
      ? Number.isInteger(rating)
        ? rating.toFixed(1)
        : String(rating)
      : undefined;

  return (
    <div
      className={cn("group/card flex w-full cursor-pointer flex-col", className)}
      {...rest}
    >
      {mediaList.length > 0 && (
        <div className="group/media relative aspect-[20/19] w-full overflow-hidden rounded-2xl bg-muted">
          <div
            className="flex h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${safeIndex * 100}%)` }}
          >
            {mediaList.map((src, idx) => (
              <div key={`${src}-${idx}`} className="h-full w-full shrink-0 overflow-hidden">
                <Image
                  src={src}
                  alt={imageAlt ?? title ?? `Listing image ${idx + 1}`}
                  className="block size-full object-cover"
                />
              </div>
            ))}
          </div>

          {badge && (
            <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-[12px] font-semibold leading-none text-[#222222] shadow-[0_2px_6px_rgba(0,0,0,0.12)] backdrop-blur-sm">
              {badge}
            </span>
          )}

          {showFavorite && (
            <button
              type="button"
              onClick={toggleFavorite}
              aria-label={isFav ? "Remove from favorites" : "Save to favorites"}
              aria-pressed={isFav}
              className="absolute right-3 top-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <Heart
                className={cn(
                  "size-6 transition-colors duration-150",
                  isFav
                    ? "fill-[#FF385C] text-[#FF385C]"
                    : "fill-black/45 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]",
                )}
                strokeWidth={2}
              />
            </button>
          )}

          {hasMultiple && safeIndex > 0 && (
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous image"
              className="absolute left-2.5 top-1/2 z-10 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#222222] opacity-0 shadow-md transition-all duration-150 hover:scale-105 hover:bg-white focus-visible:opacity-100 focus-visible:outline-none group-hover/media:opacity-100"
            >
              <ChevronLeft className="size-4" strokeWidth={2.25} />
            </button>
          )}

          {hasMultiple && safeIndex < mediaList.length - 1 && (
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next image"
              className="absolute right-2.5 top-1/2 z-10 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#222222] opacity-0 shadow-md transition-all duration-150 hover:scale-105 hover:bg-white focus-visible:opacity-100 focus-visible:outline-none group-hover/media:opacity-100"
            >
              <ChevronRight className="size-4" strokeWidth={2.25} />
            </button>
          )}

          {hasMultiple && (
            <div
              className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5"
              role="tablist"
              aria-label="Image slides"
            >
              {mediaList.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={safeIndex === idx}
                  aria-label={`View image ${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrent(idx);
                  }}
                  className={cn(
                    "size-1.5 cursor-pointer rounded-full transition-all duration-150",
                    safeIndex === idx
                      ? "scale-110 bg-white"
                      : "bg-white/60 hover:bg-white/85",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {hasBody && (
        <div className={cn("flex flex-col gap-0.5 text-[14px] leading-snug", mediaList.length > 0 && "mt-3")}>
          {(title || (formattedRating !== undefined && resolvedRatingPosition === "header")) && (
            <div className="flex items-start justify-between gap-2">
              {title ? (
                <h3 className="truncate text-[15px] font-semibold text-foreground">
                  {title}
                </h3>
              ) : (
                <span />
              )}
              {formattedRating !== undefined && resolvedRatingPosition === "header" && (
                <span className="flex shrink-0 items-center gap-1 text-[14px] font-medium tabular-nums text-foreground">
                  <Star className="size-3.5 fill-current" aria-hidden="true" />
                  <span>{formattedRating}</span>
                  {reviewCount !== undefined && (
                    <span className="text-muted-foreground">({reviewCount})</span>
                  )}
                </span>
              )}
            </div>
          )}

          {resolvedVariant !== "minimal" && subtitle && (
            <p className="truncate text-muted-foreground">{subtitle}</p>
          )}
          {resolvedVariant !== "minimal" && details && (
            <p className="truncate text-muted-foreground">{details}</p>
          )}
          {resolvedVariant !== "minimal" && dates && (
            <p className="truncate text-muted-foreground">{dates}</p>
          )}

          {resolvedRatingPosition === "inline" ? (
            (price || formattedRating !== undefined) && (
              <p className="flex flex-wrap items-center gap-1 text-[13.5px] text-muted-foreground">
                {price && (
                  <span>
                    {price}
                    {priceSuffix ? ` ${priceSuffix}` : ""}
                  </span>
                )}
                {price && formattedRating !== undefined && (
                  <span aria-hidden="true">·</span>
                )}
                {formattedRating !== undefined && (
                  <span className="inline-flex items-center gap-0.5 tabular-nums">
                    <Star className="size-3 fill-current" aria-hidden="true" />
                    <span>{formattedRating}</span>
                    {reviewCount !== undefined && <span>({reviewCount})</span>}
                  </span>
                )}
              </p>
            )
          ) : (
            price && (
              <p className="mt-1 text-[15px]">
                <span className="font-semibold text-foreground underline underline-offset-2">
                  {price}
                </span>
                {priceSuffix && (
                  <span className="text-muted-foreground"> {priceSuffix}</span>
                )}
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default StayCard;
