"use client";

import { cn } from "@/lib/utils";
import { useActivePill, useHoverPill } from "@/lib/animate";
import { ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import {
  NAV_ACTIVE_PILL,
  NAV_EASE,
  NAV_FOCUS,
  NAV_HOVER_PILL,
  NAV_TRAY,
  NAV_WELL,
  NavLogo,
  NavMobileMenu,
  useScrolled,
  type NavAction,
} from "@/components/custom/ui/navbar-kit";
import React, { useState } from "react";
import { DEFAULT_PILL_LINKS } from "./navbar-nav-data";
import { getThemeStyles } from "./navbar-theme";

export interface NavbarPillLink {
  label: string;
  href: string;
}

export interface NavbarPillProps {
  /** Up to about six links; the pill runs out of width after that. */
  links?: NavbarPillLink[];
  /** The `href` of the selected link. Pair it with `onActiveChange`. Leave it out to let the bar track it. */
  activeHref?: string;
  defaultActiveHref?: string;
  onActiveChange?: (href: string) => void;
  /** The call-to-action button at the right. */
  cta?: NavAction | null;
  /** A quiet link before the button (phone menu only shows it in the drawer). */
  signIn?: NavAction | null;
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | (string & {});
  logoText?: string;
  logo?: React.ReactNode;
  homeHref?: string;
  /** Fix the bar to the top of the page while it scrolls. */
  sticky?: boolean;
  /** In Next.js pass `next/link`. */
  linkComponent?: React.ElementType;
}

const LINK =
  "relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-500";

export function NavbarPillBlock({
  links = DEFAULT_PILL_LINKS,
  activeHref,
  defaultActiveHref,
  onActiveChange,
  cta = { label: "Get started", href: "#start" },
  signIn = { label: "Sign in", href: "#signin" },
  color = "primary",
  logoText = "Lumen",
  logo,
  homeHref = "#",
  sticky = true,
  linkComponent: Link = "a",
}: NavbarPillProps) {
  const { theme, style } = getThemeStyles(color);
  const scrolled = useScrolled(24);
  const [inner, setInner] = useState(defaultActiveHref ?? links[0]?.href);
  const active = activeHref ?? inner;
  const hover = useHoverPill<HTMLDivElement>();
  const activePill = useActivePill();

  const choose = (href: string) => {
    setInner(href);
    onActiveChange?.(href);
  };

  return (
    <header
      style={style}
      className={cn("z-50 w-full px-3 pt-3 font-sans text-foreground sm:pt-4", sticky && "sticky top-0")}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-between gap-2 rounded-full bg-card/85 backdrop-blur-xl transition-[max-width,padding] duration-700",
          NAV_EASE,
          NAV_TRAY,
          scrolled ? "max-w-3xl py-1.5 pl-4 pr-1.5" : "max-w-5xl py-2 pl-5 pr-2",
        )}
      >
        <NavLogo logo={logo} logoText={logoText} href={homeHref} Link={Link} accentClass={theme.text} />

        <nav aria-label="Main" className="hidden md:block">
          <div
            {...hover.containerProps}
            className={cn("relative flex items-center rounded-full p-1", NAV_WELL)}
          >
            <span ref={hover.pillRef} aria-hidden className={NAV_HOVER_PILL} />
            <span ref={activePill} aria-hidden className={NAV_ACTIVE_PILL} />
            {links.map((link) => {
              const on = active === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-pill
                  data-active={on}
                  aria-current={on ? "page" : undefined}
                  onClick={() => choose(link.href)}
                  className={cn(
                    LINK,
                    NAV_FOCUS,
                    on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="flex items-center gap-1">
          {cta && (
            <Link
              href={cta.href}
              className={cn(
                "group hidden h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-opacity duration-500 active:scale-[0.98] sm:inline-flex sm:text-sm",
                NAV_FOCUS,
                theme.bg,
              )}
            >
              {cta.label}
              <ArrowRightIcon
                animated={false}
                className={cn("size-3.5 transition-transform duration-500 group-hover:translate-x-0.5", NAV_EASE)}
              />
            </Link>
          )}
          <NavMobileMenu
            className="md:hidden"
            items={links.map((l) => ({ label: l.label, href: l.href }))}
            signIn={signIn ?? undefined}
            cta={cta ?? undefined}
            logo={logo}
            logoText={logoText}
            color={color}
            Link={Link}
          />
        </div>
      </div>
    </header>
  );
}

export default NavbarPillBlock;
