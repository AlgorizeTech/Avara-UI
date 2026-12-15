"use client";

import { blurIn, arriveIn, useHoverPill } from "@/lib/animate";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, { useEffect, useImperativeHandle, useRef } from "react";
import {
  BRAND,
  FOCUS,
  NETWORKS,
  SOFT,
  SURFACE_SHADOW,
  TRAY_SHADOW,
  WELL,
  keyOf,
  linkProps,
  markColor,
  type LinkBehaviour,
  type SocialLink,
  type SocialNetwork,
  type SocialTone,
} from "@/components/custom/ui/social-links-base";

export type { SocialLink, SocialNetwork, SocialTone };

/**
 * Deprecated: the share parts now live in their own item, `social-share`
 * (blocks/SocialShareBlock.tsx). These re-exports keep old imports working for one release.
 */
export {
  SocialCopyField,
  SocialShareFan,
  SocialSharePopover,
  type SocialCopyFieldProps,
  type SocialFanDirection,
  type SocialShareFanProps,
  type SocialSharePopoverProps,
  type SocialSharePopoverTrigger,
} from "@/components/custom/blocks/SocialShareBlock";

// ==========================================
// SOCIAL LINKS — a row of brand marks that link out
// ==========================================
// Parts, one set of brand marks (each in its brand colour unless you ask for `tone="mono"`):
//   SocialLinks         a row of icons (footers, bylines, "follow us" strips)
//   SocialLinkList      a card of rows with name, handle and an arrow ("Connect")

export type SocialLinksVariant = "pill" | "tile" | "ghost" | "solid";
export type SocialLinksSize = "sm" | "md" | "lg";

// ==========================================
// Shared tables and helpers
// ==========================================

const PILL_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

const SIZES: Record<SocialLinksSize, { item: string; mark: string }> = {
  sm: { item: "size-8", mark: "size-3.5" },
  md: { item: "size-9 sm:size-10", mark: "size-4" },
  lg: { item: "size-10 sm:size-12", mark: "size-[1.125rem] sm:size-5" },
};

/** The `solid` look: a round fill in the brand colour with a white mark. X and GitHub follow the theme so they stay visible in dark mode. */
const BRAND_FILL: Record<SocialNetwork, string> = {
  x: "bg-foreground text-background",
  github: "bg-foreground text-background",
  linkedin: "bg-[#0A66C2] text-white",
  youtube: "bg-[#FF0000] text-white",
  instagram: "bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5] text-white",
  facebook: "bg-[#1877F2] text-white",
  discord: "bg-[#5865F2] text-white",
  dribbble: "bg-[#EA4C89] text-white",
  whatsapp: "bg-[#25D366] text-white",
  telegram: "bg-[#26A5E4] text-white",
  gmail: "bg-[#EA4335] text-white",
  email: `${WELL} text-foreground`,
};

/** One lookup per skin: the track the row sits on, each item, and the sliding hover pill (if any). */
const SURFACES: Record<SocialLinksVariant, { track: string; item: string; hover: string | null }> = {
  pill: {
    track: `inline-flex max-w-full flex-wrap items-center rounded-[1.5rem] p-1 ${WELL}`,
    item: "rounded-full",
    hover: `bg-card ${PILL_SHADOW}`,
  },
  tile: {
    track: "flex flex-wrap items-center gap-2",
    item: `rounded-xl bg-card ${SURFACE_SHADOW} hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_16px_32px_-14px_rgba(0,0,0,0.24)]`,
    hover: null,
  },
  ghost: {
    track: "flex flex-wrap items-center gap-1",
    item: "rounded-full",
    hover: "bg-foreground/[0.06]",
  },
  solid: {
    track: "flex flex-wrap items-start gap-3",
    item: "rounded-full",
    hover: null,
  },
};

// ==========================================
// SocialLinks: a row of icons
// ==========================================

export interface SocialLinksProps extends React.HTMLAttributes<HTMLDivElement>, LinkBehaviour {
  links: SocialLink[];
  /** `pill` sits on one soft track with a pill that slides to the hovered icon, `tile` is a row of separate cards, `ghost` has no fill until hover, `solid` is a round fill in each brand colour with a white mark. */
  variant?: SocialLinksVariant | "outline";
  size?: SocialLinksSize;
  tone?: SocialTone;
  /** Write each network's name under its icon. Meant for `solid`. */
  labels?: boolean;
}

export const SocialLinks = React.forwardRef<HTMLDivElement, SocialLinksProps>(
  ({ links, variant = "pill", size = "md", tone = "brand", labels = false, linkComponent: Link = "a", external = true, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
    // `outline` was a bordered look; borders are gone, the pill track replaces it.
    const surface = SURFACES[variant === "outline" ? "pill" : variant];
    const s = SIZES[size];

    // First load: the icons blur in one after another, once.
    useEffect(() => {
      const root = rootRef.current;
      if (root) blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-pill]")), 55, 0, 1.7);
    }, []);
    useEffect(() => hide(), [links.length, hide]);

    return (
      <div
        ref={rootRef}
        {...(surface.hover ? containerProps : {})}
        className={cn("relative", surface.track, className)}
        {...props}
      >
        {surface.hover && (
          <span
            ref={pillRef}
            aria-hidden
            className={cn("pointer-events-none absolute left-0 top-0 opacity-0", surface.item, surface.hover)}
          />
        )}
        {links.map((link) => {
          const { label: name, Mark } = NETWORKS[link.network];
          if (variant === "solid") {
            return (
              <Link
                key={keyOf(link)}
                data-pill=""
                {...linkProps(link, external)}
                className={cn(
                  "group relative z-10 inline-flex shrink-0 flex-col items-center gap-2 rounded-2xl transition-transform duration-500 active:scale-[0.98]",
                  SOFT,
                  FOCUS,
                  labels && "w-16",
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-0.5",
                    SOFT,
                    s.item,
                    surface.item,
                    tone === "brand" ? BRAND_FILL[link.network] : `${WELL} text-foreground`,
                  )}
                >
                  <Mark className={s.mark} />
                </span>
                {labels && (
                  <span className={cn("max-w-full truncate text-xs text-muted-foreground transition-colors duration-500 group-hover:text-foreground", SOFT)}>
                    {link.label ?? name}
                  </span>
                )}
              </Link>
            );
          }
          return (
            <Link
              key={keyOf(link)}
              data-pill=""
              {...linkProps(link, external)}
              className={cn(
                "group relative z-10 inline-flex shrink-0 items-center justify-center transition-[color,transform,box-shadow] duration-500 active:scale-[0.98]",
                SOFT,
                markColor(link.network, tone),
                FOCUS,
                s.item,
                surface.item,
              )}
            >
              <Mark brand={tone === "brand"} className={cn(s.mark, "transition-transform duration-500 group-hover:scale-110", SOFT)} />
            </Link>
          );
        })}
      </div>
    );
  },
);
SocialLinks.displayName = "SocialLinks";

// ==========================================
// SocialLinkList: a card of rows with a handle
// ==========================================

export interface SocialLinkListProps extends React.HTMLAttributes<HTMLDivElement>, LinkBehaviour {
  links: SocialLink[];
  /** A small group label above the rows, e.g. "Find us". */
  title?: string;
  tone?: SocialTone;
}

export const SocialLinkList = React.forwardRef<HTMLDivElement, SocialLinkListProps>(
  ({ links, title, tone = "brand", linkComponent: Link = "a", external = true, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

    // First load: label, then each row's chip, name and arrow, top to bottom.
    useEffect(() => {
      if (rootRef.current) arriveIn(rootRef.current, 0, "", 1.7);
    }, []);
    useEffect(() => hide(), [links.length, hide]);

    return (
      <div
        ref={rootRef}
        {...containerProps}
        className={cn(
          "relative w-full rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60",
          TRAY_SHADOW,
          className,
        )}
        {...props}
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.05] opacity-0"
        />
        {title && (
          <p data-arrive="" className="px-3 pb-1 pt-2 text-xs text-muted-foreground">
            {title}
          </p>
        )}
        {links.map((link) => {
          const { label: name, Mark } = NETWORKS[link.network];
          return (
            <Link
              key={keyOf(link)}
              data-pill=""
              data-row=""
              {...linkProps(link, external)}
              className={cn(
                "group relative z-10 flex items-center gap-3 rounded-[1.25rem] px-2 py-1.5 text-foreground",
                FOCUS,
              )}
            >
              <span
                data-arrive=""
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full",
                  WELL,
                  tone === "brand" ? BRAND[link.network] : "text-foreground",
                )}
              >
                <Mark brand={tone === "brand"} className="size-4" />
              </span>
              <span data-arrive="" className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{link.label ?? name}</span>
                {link.handle && <span className="block truncate text-xs text-muted-foreground">{link.handle}</span>}
              </span>
              <span
                data-arrive=""
                className={cn(
                  "text-muted-foreground transition-colors duration-500 group-hover:text-foreground",
                  SOFT,
                )}
              >
                <ArrowUpRightIcon className="size-4" aria-hidden />
              </span>
            </Link>
          );
        })}
      </div>
    );
  },
);
SocialLinkList.displayName = "SocialLinkList";

export default SocialLinks;
