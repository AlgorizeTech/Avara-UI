"use client";

import { ArrowRight } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";

import { CatalogPreview } from "@/components/site/CatalogPreview";
import Link from "@/components/site/intent-link";
import type { PreviewSpec } from "@/components/site/catalog-previews";
import { IconSlideButton } from "@/components/ui/icon-slide-button";

/**
 * The component card used wherever the docs list components (the home page,
 * the all-components page): a 2:1 preview panel over the component's name and
 * what it is. Give it a `PreviewSpec` from `catalog-previews` and the preview
 * is the same everywhere: the real component scaled to fit, or a still image.
 */
export function PreviewCard({
  title,
  subtitle,
  href,
  badge,
  extraPreviews = 0,
  preview,
  fallback,
  titleAddon,
  linkProps,
}: {
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  /** Further previews on the component's page beyond this one; shown as "+n" when above 0. */
  extraPreviews?: number;
  /** What the panel shows; without one the panel shows `fallback` alone. */
  preview?: PreviewSpec;
  /** Drawn in the panel when there is no preview, or the live one cannot load. */
  fallback?: ReactNode;
  /** Sits beside the title, e.g. the animation libraries a component ships. */
  titleAddon?: ReactNode;
  linkProps?: HTMLAttributes<HTMLAnchorElement>;
}) {
  return (
    // The card is a plain box and the title is the one link, stretched over the
    // whole card. A live preview holds real buttons, which cannot sit inside an
    // <a>, and one link with the component's name as its text is also what a
    // crawler and a screen reader should see.
    // Named group: a plain `group` would also fire every `group-hover:` class
    // inside a live preview, so components would animate on card hover. The card
    // zooms its preview instead, and only the footer (the arrow) uses `group`.
    // Surface per DESIGN.md: a white (bg-card) tray lit by the Tray shadow and a
    // near-invisible well-coloured ring, no border. Hover lifts it to the Raised shadow.
    <div className="group/card relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#FFFEFE] dark:bg-card  ring-1 ring-[#F7F7F6] transition-[box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:ring-border/60">
      {/* 2:1 well, so the card keeps one proportion whatever it shows. */}
      <div className="relative m-2.5 mb-0 aspect-[2/1] overflow-hidden rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50">
        {/* The only hover effect: a slow zoom of the whole preview, like a still image. */}
        <div className="absolute inset-0 origin-center transition-transform duration-500 ease-out group-hover/card:scale-[1.05] motion-reduce:transition-none">
          {preview && "image" in preview ? (
            // A plain img: the site is a static export and the file is already sized and compressed.
            <>
              <img
                src={preview.image}
                alt={preview.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                style={preview.scale ? { scale: preview.scale } : undefined}
                className={`absolute inset-0 size-full select-none object-contain p-[9px] ${preview.imageDark ? "dark:hidden" : ""}`}
              />
              {preview.imageDark && (
                <img
                  src={preview.imageDark}
                  alt={preview.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={preview.scale ? { scale: preview.scale } : undefined}
                  className="absolute inset-0 hidden size-full select-none object-contain p-[9px] dark:block"
                />
              )}
            </>
          ) : preview ? (
            <CatalogPreview spec={preview} fallback={fallback} />
          ) : (
            fallback && <div className="absolute inset-0 p-2">{fallback}</div>
          )}
        </div>
        {/* A soft theme-tinted light that settles in from the top on hover. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_0%,color-mix(in_oklab,var(--primary)_12%,transparent),transparent_75%)] opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:opacity-100 motion-reduce:transition-none"
        />
        {(badge || extraPreviews > 0) && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            {[badge, extraPreviews > 0 ? `+${extraPreviews}` : undefined].map(
              (label) =>
                label && (
                  <span
                    key={label}
                    className="rounded-full bg-[#FFFEFE] px-2 py-1 dark:bg-card text-[9px] font-bold uppercase leading-none tracking-wider text-primary shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]">
                    {label}
                  </span>
                ),
            )}
          </div>
        )}
      </div>
      <div className="group flex items-center justify-between gap-3 px-5 pb-5 pt-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-sans text-[15px] font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
              <Link
                href={href}
                {...linkProps}
                className="inline-flex min-h-6 items-center outline-none after:absolute after:inset-0 after:z-20 after:rounded-[1.75rem] after:content-['']">
                {title}
              </Link>
            </h3>
            {titleAddon}
          </div>
          {/* `mb-0` is explicit: the all-components page reverts <p> margins to the
              browser default, which would open a gap under the card. */}
          <p className="mb-0 mt-1 line-clamp-1 text-[13px] text-muted-foreground">{subtitle}</p>
        </div>
        <IconSlideButton
          as="span"
          trigger="group"
          className="size-8 rounded-full bg-[#F7F7F6] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-primary group-hover:text-primary-foreground dark:bg-background/50">
          <ArrowRight className="size-3.5" />
        </IconSlideButton>
      </div>
    </div>
  );
}
