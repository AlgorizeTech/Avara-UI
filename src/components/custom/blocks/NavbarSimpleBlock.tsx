"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import { ChevronDownIcon } from "@/components/custom/ui/animated-icons";
import {
  NAV_EASE,
  NAV_FOCUS,
  NAV_HOVER_PILL,
  NAV_WELL,
  NavLogo,
  NavMobileMenu,
  useScrolled,
  type NavAction,
  type NavItem,
} from "@/components/custom/ui/navbar-kit";
import React from "react";
import { DEFAULT_NAV_ITEMS } from "./navbar-nav-data";
import { getThemeStyles } from "./navbar-theme";
import { Popover, PopoverContent, PopoverList, PopoverTrigger } from "./PopoverBlock";

export type NavbarSimpleVariant = "default" | "glass";

export interface NavbarSimpleProps {
  /** Plain links (`href`) and dropdowns (`items`). */
  items?: NavItem[];
  signIn?: NavAction | null;
  cta?: NavAction | null;
  /** Where the links sit: after the logo, or in the middle with the logo and actions at the ends. */
  layout?: "left" | "center";
  /** The surface: a solid bar, or a frosted one that blurs the page scrolling under it. */
  variant?: NavbarSimpleVariant;
  /** Anything extra at the right, such as a theme switch or a language picker. */
  children?: React.ReactNode;
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | (string & {});
  logoText?: string;
  logo?: React.ReactNode;
  homeHref?: string;
  sticky?: boolean;
  /** In Next.js pass `next/link`. */
  linkComponent?: React.ElementType;
}

const SURFACES: Record<NavbarSimpleVariant, string> = {
  default: "bg-background",
  glass: "bg-background/60 backdrop-blur-xl",
};

const LINK =
  "relative z-10 flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground/75 transition-colors duration-500 hover:text-foreground";

export function NavbarSimpleBlock({
  items = DEFAULT_NAV_ITEMS,
  signIn = { label: "Sign in", href: "#signin" },
  cta = { label: "Get started", href: "#start" },
  layout = "left",
  variant = "default",
  children,
  color = "primary",
  logoText = "Lumen",
  logo,
  homeHref = "#",
  sticky = true,
  linkComponent: Link = "a",
}: NavbarSimpleProps) {
  const { theme, style } = getThemeStyles(color);
  const scrolled = useScrolled(8);
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();

  const links = (
    <nav aria-label="Main" className="hidden md:block">
      <ul {...containerProps} className="relative flex items-center gap-0.5">
        <span ref={pillRef} aria-hidden className={NAV_HOVER_PILL} />
        {items.map((item) => (
          <li key={item.label}>
            {item.items?.length ? (
              <Popover>
                <PopoverTrigger data-pill className={cn("block rounded-full", LINK)}>
                  {item.label}
                  <ChevronDownIcon animated={false} className="size-3.5 opacity-60" />
                </PopoverTrigger>
                <PopoverContent align="start" sideOffset={10} className="w-80">
                  <PopoverList>
                    {item.items.map((leaf) => (
                      <Link
                        key={leaf.title}
                        href={leaf.href}
                        data-pill
                        data-arrive
                        className="relative z-10 flex items-center gap-3 rounded-[1.25rem] px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                      >
                        {leaf.icon && (
                          <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-foreground [&_svg]:size-4", NAV_WELL)}>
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
              <Link href={item.href ?? "#"} data-pill className={cn(LINK, NAV_FOCUS)}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );

  const actions = (
    <div className="flex items-center justify-end gap-1 sm:gap-2">
      {children}
      {signIn && (
        <Link
          href={signIn.href}
          className={cn(
            "hidden h-9 items-center rounded-full px-3.5 text-sm font-medium text-foreground/75 transition-colors duration-500 hover:bg-foreground/[0.06] hover:text-foreground sm:inline-flex",
            NAV_FOCUS,
          )}
        >
          {signIn.label}
        </Link>
      )}
      {cta && (
        <Link
          href={cta.href}
          className={cn(
            "hidden h-9 items-center rounded-full px-4 text-sm font-semibold transition-opacity duration-500 active:scale-[0.98] sm:inline-flex",
            NAV_FOCUS,
            theme.bg,
          )}
        >
          {cta.label}
        </Link>
      )}
      <NavMobileMenu
        className="md:hidden"
        items={items}
        signIn={signIn ?? undefined}
        cta={cta ?? undefined}
        logo={logo}
        logoText={logoText}
        color={color}
        Link={Link}
      />
    </div>
  );

  const brand = <NavLogo logo={logo} logoText={logoText} href={homeHref} Link={Link} accentClass={theme.text} />;

  return (
    <header
      style={style}
      className={cn(
        "z-50 w-full font-sans text-foreground transition-shadow duration-500",
        NAV_EASE,
        SURFACES[variant],
        sticky && "sticky top-0",
        scrolled ? "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_28px_-20px_rgb(0_0_0/0.22)]" : "shadow-[0_1px_0_rgb(0_0_0/0.04)]",
      )}
    >
      {layout === "center" ? (
        <div className="mx-auto grid h-14 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:h-16 sm:px-6 xl:px-10">
          <div className="justify-self-start">{brand}</div>
          {links}
          <div className="justify-self-end">{actions}</div>
        </div>
      ) : (
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:h-16 sm:px-6 xl:px-10">
          {brand}
          <div className="flex-1">{links}</div>
          {actions}
        </div>
      )}
    </header>
  );
}

export default NavbarSimpleBlock;
