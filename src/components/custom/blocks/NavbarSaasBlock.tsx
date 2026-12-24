"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "@/components/custom/ui/animated-icons";
import {
  NAV_FOCUS,
  NAV_WELL,
  NavLogo,
  NavMobileMenu,
  useScrolled,
  type NavAction,
  type NavItem,
} from "@/components/custom/ui/navbar-kit";
import { SaasCtaButton } from "@/components/custom/ui/saas-cta-button";
import { DEFAULT_NAV_ITEMS } from "@/components/custom/blocks/navbar-nav-data";
import { Popover, PopoverContent, PopoverList, PopoverTrigger } from "@/components/custom/blocks/PopoverBlock";

export type { NavItem, NavLeaf, NavAction } from "@/components/custom/ui/navbar-kit";

export interface NavbarSaasProps {
  /** Plain links (`href`) and dropdowns (`items`). */
  items?: NavItem[];
  signIn?: NavAction | null;
  cta?: NavAction | null;
  /** Anything extra at the right, such as a theme switch. */
  children?: React.ReactNode;
  logoText?: string;
  logo?: React.ReactNode;
  homeHref?: string;
  /** Stick to the top of the page while scrolling. Default true; `false` leaves the bar in the flow. */
  sticky?: boolean;
  /** Forces the scrolled (full-width bar) or top (pill) state. Left out, the bar follows the page's scroll. */
  scrolled?: boolean;
  /** In Next.js pass `next/link`. */
  linkComponent?: React.ElementType;
  className?: string;
}

/** Height of the centre link group (h-9 links + p-1): the glass pill is exactly this tall. */
const PILL_HALF_HEIGHT = 22;

const GLASS_BASE =
  "pointer-events-none absolute backdrop-blur-xl backdrop-saturate-150 transition-[top,right,bottom,left,border-radius,background-color,opacity] motion-reduce:transition-none";
// A transition takes the timing of the state it moves into: growing into the bar is slower than shrinking back.
const GLASS_GROW = "duration-1000 ease-[cubic-bezier(0.33,1,0.68,1)] bg-background/15";
const GLASS_SHRINK = "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]";

const LINK =
  "relative flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-sm font-medium text-foreground/75 transition-colors duration-300 hover:bg-foreground/[0.06] hover:text-foreground";

/**
 * Navbar SaaS: a glass pill around the centre links at the top of the page that
 * grows into a full-width frosted bar as the page scrolls. A gradient call to
 * action sits at the right; below `md` the links move into a drawer.
 */
export function NavbarSaasBlock({
  items = DEFAULT_NAV_ITEMS,
  signIn = { label: "Sign in", href: "#signin" },
  cta = { label: "Get started", href: "#start" },
  children,
  logoText = "Lumen",
  logo,
  homeHref = "#",
  sticky = true,
  scrolled,
  linkComponent: Link = "a",
  className,
}: NavbarSaasProps) {
  const pageScrolled = useScrolled(20);
  const isScrolled = scrolled ?? pageScrolled;
  const linksRef = useRef<HTMLDivElement>(null);
  // Width of the centre link group; 0 while it is not rendered (below md, or no items).
  const [pillWidth, setPillWidth] = useState(0);
  const hasLinks = items.length > 0;

  useEffect(() => {
    const el = linksRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setPillWidth(el.offsetWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasLinks]);

  // One glass layer behind the whole header: a pill around the links, then the full bar.
  // Only its geometry changes, so it grows from one into the other.
  const showPill = hasLinks && pillWidth > 0;
  const inset = `calc(50% - ${pillWidth / 2}px)`;
  const glassStyle: React.CSSProperties = isScrolled
    ? { top: 0, right: 0, bottom: 0, left: 0, borderRadius: 0 }
    : {
        top: `calc(50% - ${PILL_HALF_HEIGHT}px)`,
        bottom: `calc(50% - ${PILL_HALF_HEIGHT}px)`,
        left: inset,
        right: inset,
        borderRadius: PILL_HALF_HEIGHT,
      };

  return (
    <header className={cn("relative z-50 w-full font-sans text-foreground", sticky && "sticky top-0", className)}>
      <div
        aria-hidden
        style={glassStyle}
        className={cn(
          GLASS_BASE,
          isScrolled ? GLASS_GROW : cn(GLASS_SHRINK, showPill ? "bg-foreground/[0.03]" : "opacity-0"),
        )}
      />
      <nav
        aria-label="Main"
        className={cn(
          "relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-[height] duration-500 sm:px-6 motion-reduce:transition-none",
          isScrolled ? "h-16" : "h-20",
        )}
      >
        <div className="flex flex-1 items-center">
          <NavLogo logo={logo} logoText={logoText} href={homeHref} Link={Link} accentClass="text-foreground" />
        </div>

        {hasLinks && (
          <div
            ref={linksRef}
            className="hidden items-center rounded-full p-1 md:absolute md:left-1/2 md:flex md:-translate-x-1/2"
          >
            <ul className="flex items-center gap-0.5">
              {items.map((item) => (
                <li key={item.label}>
                  {item.items?.length ? (
                    <Popover>
                      <PopoverTrigger className={cn(LINK, NAV_FOCUS)}>
                        {item.label}
                        <ChevronDownIcon animated={false} className="size-3.5 opacity-60" />
                      </PopoverTrigger>
                      <PopoverContent align="start" sideOffset={14} className="w-80">
                        <PopoverList>
                          {item.items.map((leaf) => (
                            <Link
                              key={leaf.title}
                              href={leaf.href}
                              className="relative z-10 flex items-center gap-3 rounded-[1.25rem] px-3 py-2.5 outline-none hover:bg-foreground/[0.04] focus-visible:ring-2 focus-visible:ring-ring/30"
                            >
                              {leaf.icon && (
                                <span
                                  className={cn(
                                    "grid size-9 shrink-0 place-items-center rounded-full text-foreground [&_svg]:size-4",
                                    NAV_WELL,
                                  )}
                                >
                                  {leaf.icon}
                                </span>
                              )}
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-medium text-foreground">{leaf.title}</span>
                                {leaf.description && (
                                  <span className="block text-xs text-muted-foreground">{leaf.description}</span>
                                )}
                              </span>
                            </Link>
                          ))}
                        </PopoverList>
                      </PopoverContent>
                    </Popover>
                  ) : (
                    <Link href={item.href ?? "#"} className={cn(LINK, NAV_FOCUS)}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-3">
          {children}
          {signIn && (
            <Link
              href={signIn.href}
              className={cn(
                "hidden rounded-full px-1 text-sm text-foreground/70 transition-colors hover:text-foreground md:inline",
                NAV_FOCUS,
              )}
            >
              {signIn.label}
            </Link>
          )}
          {cta && (
            <SaasCtaButton href={cta.href} size="sm" linkComponent={Link} className="hidden sm:inline-flex">
              {cta.label}
            </SaasCtaButton>
          )}
          <NavMobileMenu
            className="md:hidden"
            items={items}
            signIn={signIn ?? undefined}
            cta={cta ?? undefined}
            logo={logo}
            logoText={logoText}
            color="primary"
            Link={Link}
          />
        </div>
      </nav>
    </header>
  );
}

export default NavbarSaasBlock;
