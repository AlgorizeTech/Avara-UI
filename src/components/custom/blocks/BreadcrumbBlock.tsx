"use client";

import { cn } from "@/lib/utils";
import {
  ChevronRightIcon as ChevronRight,
  MoreHorizontalIcon as MoreHorizontal,
  SlashIcon as Slash,
} from "@/components/custom/ui/animated-icons";
import React, { useLayoutEffect, useRef, useState } from "react";
import { useHoverPill } from "@/lib/animate";
import { getThemeStyles } from "./breadcrumb-theme";

// ==========================================
// DYNAMIC THEME ENGINE
// ==========================================
export type BreadcrumbColor = "indigo" | "rose" | "emerald" | "zinc" | string;
export type BreadcrumbVariant = "classic" | "slash" | "solid" | "ghost";

// ==========================================
// BREADCRUMB COMPONENT
// ==========================================
export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ElementType;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: BreadcrumbVariant;
  color?: BreadcrumbColor;
  maxItems?: number;
  /**
   * The element used for links. Defaults to a plain `a`, so this component works
   * in any React app with no adaptation. In Next.js, pass `next/link` to keep
   * client-side navigation and prefetching:
   *
   *   import Link from "next/link";
   *   <BreadcrumbBlock items={items} linkComponent={Link} />
   */
  linkComponent?: React.ElementType;
}

/** Soft settle: every hover and slide uses this curve. */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Gap between crumbs as they arrive, left to right. */
const STEP_MS = 70;

type Crumb = { key: string; item: BreadcrumbItem } | { key: string; ellipsis: true };

export function BreadcrumbBlock({
  items,
  variant = "classic",
  color = "primary",
  maxItems = 4,
  linkComponent: Link = "a",
}: BreadcrumbProps) {
  const { theme, style } = getThemeStyles(color);
  const [isExpanded, setIsExpanded] = useState(false);

  // --- COLLAPSE LOGIC ---
  // If items exceed maxItems, we hide the middle ones behind an ellipsis.
  const shouldCollapse = items.length > maxItems && !isExpanded;
  // A crumb keeps its key when the middle opens, so only the new ones animate in.
  const keyed = (index: number): Crumb => ({
    key: `${index}:${items[index].label}`,
    item: items[index],
  });

  const visibleItems: Crumb[] = shouldCollapse
    ? [
        keyed(0),
        { key: "ellipsis", ellipsis: true },
        ...items.slice(-(maxItems - 2)).map((_, i) => keyed(items.length - (maxItems - 2) + i)),
      ]
    : items.map((_, index) => keyed(index));

  // --- MOTION ---
  // Crumbs that arrive blur in one after another; crumbs that were already there
  // slide to their new place when the middle opens.
  const listRef = useRef<HTMLOListElement>(null);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLOListElement>();
  const seen = useRef(new Set<string>());
  const lefts = useRef(new Map<string, number>());
  const focusRevealed = useRef(false);
  const signature = visibleItems.map((crumb) => crumb.key).join("|");

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(list.querySelectorAll<HTMLElement>(":scope > [data-crumb]"));
    const next = new Map<string, number>();
    const arrived: HTMLElement[] = [];

    nodes.forEach((node) => {
      const key = node.dataset.crumb as string;
      const left = node.getBoundingClientRect().left;
      next.set(key, left);
      if (!seen.current.has(key)) {
        arrived.push(node);
        if (!calm) {
          node.animate(
            [
              { opacity: 0, transform: "translateX(-14px)", filter: "blur(10px)" },
              { opacity: 1, transform: "none", filter: "blur(0px)" },
            ],
            { duration: 700, delay: (arrived.length - 1) * STEP_MS, easing: EASE, fill: "backwards" },
          );
        }
        return;
      }
      const before = lefts.current.get(key);
      if (!calm && before !== undefined && Math.abs(before - left) > 0.5) {
        node.animate(
          [{ transform: `translateX(${before - left}px)` }, { transform: "none" }],
          { duration: 700, easing: EASE },
        );
      }
    });

    nodes.forEach((node) => seen.current.add(node.dataset.crumb as string));
    lefts.current = next;

    // The button that opened the middle is gone: hand focus to the first new link.
    if (focusRevealed.current && arrived.length > 0) {
      arrived[0].querySelector<HTMLElement>("a[href],button")?.focus();
    }
    focusRevealed.current = false;
  }, [signature]);

  // --- RENDER HELPERS ---
  const Separator = () => {
    const icon =
      variant === "slash" ? (
        <Slash className="w-3.5 h-3.5 shrink-0 -rotate-12" />
      ) : (
        <ChevronRight className="w-4 h-4 shrink-0" />
      );
    return (
      <span aria-hidden="true" className="mx-0.5 flex shrink-0 items-center text-muted-foreground/50">
        {icon}
      </span>
    );
  };

  const chip =
    "relative z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium outline-none transition-[color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
  const well = "bg-[#F7F7F6] dark:bg-background/50";
  const wellHover = "hover:bg-[#EFEFED] dark:hover:bg-background/70";

  const getVariantClasses = (isActive: boolean, isEllipsis: boolean) => {
    switch (variant) {
      case "solid":
        return cn(
          chip,
          isActive
            ? cn(
                "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
                theme.bg,
              )
            : cn(well, "text-muted-foreground", wellHover, !isEllipsis && "hover:text-foreground"),
        );
      case "ghost":
        return cn(
          chip,
          isActive
            ? theme.bgSoft
            : cn("text-muted-foreground", !isEllipsis && theme.hoverText),
        );
      case "slash":
      case "classic":
      default:
        return cn(
          chip,
          isActive
            ? cn(well, theme.text)
            : isEllipsis
              ? cn(well, "text-muted-foreground", wellHover)
              : cn("text-muted-foreground", theme.hoverText),
        );
    }
  };

  // Ghost sits straight on the page; the others sit in one soft card pill.
  const shell =
    variant === "ghost"
      ? "p-1"
      : "rounded-full bg-card p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

  return (
    <div className="flex w-full justify-center">
      <nav
        aria-label="Breadcrumb"
        style={style}
        className={cn(
          "max-w-full [overflow-x:auto] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
          shell,
        )}
      >
        <ol {...containerProps} ref={listRef} className="relative flex min-w-max items-center whitespace-nowrap">
          {variant !== "solid" && (
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
            />
          )}
          {visibleItems.map((crumb, index) => {
            const isLast = index === visibleItems.length - 1;
            const isEllipsis = "ellipsis" in crumb;
            const entry = isEllipsis ? null : crumb.item;
            const Icon = entry?.icon;

            return (
              <li key={crumb.key} data-crumb={crumb.key} className="flex items-center">
                {isEllipsis ? (
                  <button
                    type="button"
                    onClick={() => {
                      hide();
                      focusRevealed.current = true;
                      setIsExpanded(true);
                    }}
                    className={getVariantClasses(false, true)}
                    aria-label="Show hidden breadcrumbs"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                ) : entry && entry.href && !isLast ? (
                  <Link href={entry.href} data-pill={variant === "solid" ? undefined : ""} className={getVariantClasses(false, false)}>
                    {Icon && <Icon className="w-4 h-4 shrink-0" />}
                    {entry.label}
                  </Link>
                ) : (
                  entry && (
                    <span
                      className={getVariantClasses(isLast, false)}
                      aria-current={isLast ? "page" : undefined}
                    >
                      {Icon && <Icon className="w-4 h-4 shrink-0" />}
                      {entry.label}
                    </span>
                  )
                )}

                {!isLast && <Separator />}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
