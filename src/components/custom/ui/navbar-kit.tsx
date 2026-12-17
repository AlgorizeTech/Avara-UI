"use client";

import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  MenuIcon,
} from "@/components/custom/ui/animated-icons";
import React, { useEffect, useState } from "react";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/custom/blocks/Drawer";
import { getThemeStyles } from "@/components/custom/blocks/navbar-theme";

// Shared by the Pill, Mega and Simple navbars: the data shapes, a few class
// tokens, and the mobile menu, so each bar only draws its own desktop layout.

/** One row inside a dropdown or the mobile menu. */
export interface NavLeaf {
  title: string;
  description?: string;
  href: string;
  /** A small animated icon, shown in a round well. */
  icon?: React.ReactNode;
  /** A short chip such as "New". */
  badge?: string;
}

/** A top-level entry. Give it `href` for a plain link, or `items` for a dropdown. */
export interface NavItem {
  label: string;
  href?: string;
  items?: NavLeaf[];
  /** A highlighted card beside the rows (Mega navbar only). */
  featured?: { title: string; description: string; cta: string; href: string; image?: string };
}

export interface NavAction {
  label: string;
  href: string;
}

export const NAV_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
export const NAV_WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const NAV_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const NAV_TRAY =
  "ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const NAV_HOVER_PILL =
  "pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0";
export const NAV_ACTIVE_PILL =
  "pointer-events-none absolute left-0 top-0 rounded-full bg-card opacity-0 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
export const NAV_ICON_BUTTON = cn(
  "relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-foreground transition-colors duration-500 hover:bg-foreground/[0.06]",
  NAV_EASE,
  NAV_FOCUS,
);

/** True once the page has scrolled past `threshold` pixels. */
export function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

/** The logo slot: your element, or the brand name in the accent colour. */
export function NavLogo({
  logo,
  logoText,
  href,
  Link,
  accentClass,
  className,
}: {
  logo?: React.ReactNode;
  logoText: string;
  href: string;
  Link: React.ElementType;
  accentClass: string;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("shrink-0 rounded-md", NAV_FOCUS, className)}>
      {logo ?? (
        <span className={cn("select-none text-lg font-bold tracking-tight sm:text-xl", accentClass)}>
          {logoText}
        </span>
      )}
    </Link>
  );
}

/**
 * The phone menu: a button that opens the Drawer, with every item as a row.
 * Items that have a dropdown become an accordion of their rows.
 */
export function NavMobileMenu({
  items,
  signIn,
  cta,
  logo,
  logoText,
  color,
  Link,
  className,
  title = "Menu",
}: {
  items: NavItem[];
  signIn?: NavAction;
  cta?: NavAction;
  logo?: React.ReactNode;
  logoText: string;
  color: string;
  Link: React.ElementType;
  className?: string;
  title?: string;
}) {
  const { theme, style } = getThemeStyles(color);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const close = () => setOpen(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} side="right">
      <DrawerTrigger variant="plain" aria-label="Open menu" className={cn(NAV_ICON_BUTTON, className)}>
        <MenuIcon className="size-5" />
      </DrawerTrigger>
      <DrawerContent style={style}>
        <DrawerHeader>
          <DrawerTitle className={cn("text-xl font-bold tracking-tight", theme.text)}>{logo ?? logoText}</DrawerTitle>
          <DrawerDescription>{title}</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="px-3">
          {items.map((item) => {
            if (!item.items?.length) {
              return (
                <Link
                  key={item.label}
                  href={item.href ?? "#"}
                  onClick={close}
                  className={cn("flex items-center justify-between rounded-2xl px-3 py-3.5 text-[15px] font-medium text-foreground", NAV_FOCUS)}
                >
                  {item.label}
                  <ArrowRightIcon className="size-4 text-muted-foreground" />
                </Link>
              );
            }
            const on = expanded === item.label;
            return (
              <div key={item.label}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setExpanded(on ? null : item.label)}
                  className={cn("flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-3.5 text-left text-[15px] font-medium text-foreground", NAV_FOCUS)}
                >
                  {item.label}
                  <ChevronDownIcon
                    animated={false}
                    className={cn("size-4 text-muted-foreground transition-transform duration-500", NAV_EASE, on && "rotate-180")}
                  />
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-500", NAV_EASE, on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="min-h-0 overflow-hidden" inert={!on}>
                    <div className="flex flex-col gap-0.5 px-1 pb-3">
                      {item.items.map((leaf) => (
                        <Link
                          key={leaf.title}
                          href={leaf.href}
                          onClick={close}
                          className={cn("flex items-center gap-3 rounded-2xl px-2 py-2.5", NAV_FOCUS)}
                        >
                          {leaf.icon && (
                            <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-foreground [&_svg]:size-4", NAV_WELL)}>
                              {leaf.icon}
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-foreground">{leaf.title}</span>
                            {leaf.description && (
                              <span className="block truncate text-xs text-muted-foreground">{leaf.description}</span>
                            )}
                          </span>
                          {leaf.badge && (
                            <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", theme.bgSoft)}>{leaf.badge}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </DrawerBody>
        {(signIn || cta) && (
          <DrawerFooter className="gap-2.5 px-4 pb-5 sm:flex-col sm:justify-start">
            {cta && (
              <Link
                href={cta.href}
                onClick={close}
                data-arrive
                className={cn("flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition-opacity duration-500 active:scale-[0.98]", NAV_FOCUS, theme.bg)}
              >
                {cta.label}
                <ArrowRightIcon className="size-4" />
              </Link>
            )}
            {signIn && (
              <Link
                href={signIn.href}
                onClick={close}
                data-arrive
                className={cn("flex h-11 w-full items-center justify-center rounded-full text-sm font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70", NAV_EASE, NAV_FOCUS, NAV_WELL)}
              >
                {signIn.label}
              </Link>
            )}
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}
