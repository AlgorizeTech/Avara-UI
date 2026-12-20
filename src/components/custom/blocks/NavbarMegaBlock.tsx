"use client";

import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/custom/ui/animated-icons";
import {
  NAV_EASE,
  NAV_FOCUS,
  NAV_HOVER_PILL,
  NAV_TRAY,
  NAV_WELL,
  NavLogo,
  NavMobileMenu,
  useScrolled,
  type NavAction,
  type NavItem,
} from "@/components/custom/ui/navbar-kit";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { DEFAULT_NAV_ITEMS } from "./navbar-nav-data";
import { getThemeStyles } from "./navbar-theme";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface NavbarMegaProps {
  /** Plain links (`href`) and dropdowns (`items`, with an optional `featured` card). */
  items?: NavItem[];
  signIn?: NavAction | null;
  cta?: NavAction | null;
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | (string & {});
  logoText?: string;
  logo?: React.ReactNode;
  homeHref?: string;
  sticky?: boolean;
  /** In Next.js pass `next/link`. */
  linkComponent?: React.ElementType;
}

type Size = { w: number; h: number };
const PAD = 12;

// One panel for every dropdown. Each section's content sits in its own layer;
// the panel animates its width, height and position to the layer you are on,
// while the layers cross-fade out of a blur.
function MegaLayer({
  item,
  on,
  Link,
  accent,
  layerRef,
  onNavigate,
}: {
  item: NavItem;
  on: boolean;
  Link: React.ElementType;
  accent: string;
  layerRef: (el: HTMLDivElement | null) => void;
  onNavigate: () => void;
}) {
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const leaves = item.items ?? [];
  const cols = leaves.length > 3 ? 2 : 1;
  useEffect(() => {
    if (!on) hide();
  }, [on, hide]);

  return (
    <div
      ref={layerRef}
      inert={!on}
      className={cn(
        "absolute left-0 top-0 flex w-max gap-2 p-2 transition-[opacity,filter] duration-500",
        NAV_EASE,
        on ? "opacity-100 [filter:none]" : "pointer-events-none opacity-0 [filter:blur(6px)]",
      )}
    >
      <div
        {...containerProps}
        className={cn("relative grid gap-0.5", cols === 2 ? "grid-cols-2" : "grid-cols-1")}
      >
        <span ref={pillRef} aria-hidden className={cn(NAV_HOVER_PILL, "rounded-[1.25rem]")} />
        {leaves.map((leaf) => (
          <Link
            key={leaf.title}
            href={leaf.href}
            data-pill
            onClick={onNavigate}
            className={cn(
              "relative z-10 flex w-64 items-center gap-3 rounded-[1.25rem] px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
            )}
          >
            {leaf.icon && (
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-foreground [&_svg]:size-4", NAV_WELL)}>
                {leaf.icon}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                {leaf.title}
                {leaf.badge && (
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-semibold", accent)}>{leaf.badge}</span>
                )}
              </span>
              {leaf.description && (
                <span className="block text-xs text-muted-foreground">{leaf.description}</span>
              )}
            </span>
          </Link>
        ))}
      </div>

      {item.featured && (
        <Link
          href={item.featured.href}
          onClick={onNavigate}
          className={cn(
            "group relative flex w-56 flex-col justify-between gap-6 rounded-[1.25rem] p-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
            "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--navbar-accent)_8%,var(--card)),color-mix(in_oklab,var(--navbar-accent)_18%,var(--card)))]",
          )}
        >
          <span className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold leading-snug text-foreground">{item.featured.title}</span>
            <span className="text-xs leading-relaxed text-muted-foreground">{item.featured.description}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--navbar-accent)]">
            {item.featured.cta}
            <ArrowRightIcon
              animated={false}
              className={cn("size-3.5 transition-transform duration-500 group-hover:translate-x-0.5", NAV_EASE)}
            />
          </span>
        </Link>
      )}
    </div>
  );
}

export function NavbarMegaBlock({
  items = DEFAULT_NAV_ITEMS,
  signIn = { label: "Sign in", href: "#signin" },
  cta = { label: "Start free", href: "#start" },
  color = "primary",
  logoText = "Lumen",
  logo,
  homeHref = "#",
  sticky = true,
  linkComponent: Link = "a",
}: NavbarMegaProps) {
  const { theme, style } = getThemeStyles(color);
  const scrolled = useScrolled(8);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [lastId, setLastId] = useState<string | null>(null);
  const [sizes, setSizes] = useState<Record<string, Size>>({});
  const [left, setLeft] = useState(0);
  const [glide, setGlide] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const triggers = useRef<Record<string, HTMLElement | null>>({});
  const layers = useRef<Record<string, HTMLDivElement | null>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prev = useRef<string | null>(null);
  const bar = useHoverPill<HTMLUListElement>();

  const menus = items.filter((i) => i.items?.length);
  const shownId = activeId ?? lastId;
  const size = shownId ? sizes[shownId] : undefined;
  const isOpen = activeId !== null;

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const open = (id: string) => {
    cancel();
    setActiveId(id);
    setLastId(id);
  };
  const close = () => {
    cancel();
    setActiveId(null);
    bar.hide();
  };
  const scheduleClose = () => {
    cancel();
    timer.current = setTimeout(close, 160);
  };
  useEffect(() => cancel, []);

  // Measure every layer, and again whenever one changes size.
  useIsoLayoutEffect(() => {
    const read = () => {
      const next: Record<string, Size> = {};
      for (const m of menus) {
        const el = layers.current[m.label];
        if (el) next[m.label] = { w: el.offsetWidth, h: el.offsetHeight };
      }
      setSizes((cur) =>
        Object.keys(next).every((k) => cur[k]?.w === next[k].w && cur[k]?.h === next[k].h) ? cur : next,
      );
    };
    read();
    const observer = new ResizeObserver(read);
    menus.forEach((m) => layers.current[m.label] && observer.observe(layers.current[m.label]!));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  // Centre the panel under its trigger, kept inside the bar's width. Moving
  // from one section to another glides; the first open does not fly in.
  useIsoLayoutEffect(() => {
    if (!activeId) {
      prev.current = null;
      return;
    }
    const stage = stageRef.current;
    const trigger = triggers.current[activeId];
    const measured = sizes[activeId];
    if (!stage || !trigger || !measured) return;
    const s = stage.getBoundingClientRect();
    const t = trigger.getBoundingClientRect();
    const center = t.left - s.left + t.width / 2;
    setLeft(Math.max(PAD, Math.min(center - measured.w / 2, s.width - measured.w - PAD)));
    setGlide(prev.current !== null && !prefersReducedMotion());
    prev.current = activeId;
  }, [activeId, sizes]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <header
      style={style}
      className={cn(
        "z-50 w-full bg-background/80 font-sans text-foreground backdrop-blur-xl transition-shadow duration-500",
        NAV_EASE,
        sticky && "sticky top-0",
        scrolled ? "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_28px_-20px_rgb(0_0_0/0.22)]" : "shadow-[0_1px_0_rgb(0_0_0/0.04)]",
      )}
    >
      <div ref={stageRef} className="relative mx-auto max-w-6xl" onMouseLeave={scheduleClose}>
        <div className="flex h-14 items-center gap-6 px-4 sm:h-16 sm:px-6 xl:px-10">
          <NavLogo logo={logo} logoText={logoText} href={homeHref} Link={Link} accentClass={theme.text} />

          <nav aria-label="Main" className="hidden flex-1 md:block">
            <ul
              {...bar.containerProps}
              className="relative flex items-center gap-0.5"
            >
              <span ref={bar.pillRef} aria-hidden className={NAV_HOVER_PILL} />
              {items.map((item) => {
                const isMenu = !!item.items?.length;
                const on = activeId === item.label;
                return (
                  <li key={item.label} onMouseEnter={() => (isMenu ? open(item.label) : scheduleClose())}>
                    {isMenu ? (
                      <button
                        type="button"
                        ref={(el) => {
                          triggers.current[item.label] = el;
                        }}
                        data-pill
                        aria-expanded={on}
                        aria-controls="navbar-mega-panel"
                        onClick={() => (on ? close() : open(item.label))}
                        onKeyDown={(e) => {
                          if (e.key !== "ArrowDown") return;
                          e.preventDefault();
                          open(item.label);
                          requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus());
                        }}
                        className={cn(
                          "relative z-10 flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-500",
                          NAV_EASE,
                          NAV_FOCUS,
                          on ? "text-foreground" : "text-foreground/75 hover:text-foreground",
                        )}
                      >
                        {item.label}
                        <ChevronDownIcon
                          animated={false}
                          className={cn("size-3.5 opacity-60 transition-[transform,opacity] duration-500", NAV_EASE, on && "rotate-180 opacity-100")}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href ?? "#"}
                        data-pill
                        className={cn(
                          "relative z-10 block rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground/75 transition-colors duration-500 hover:text-foreground",
                          NAV_FOCUS,
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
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
        </div>

        {/* The shared panel */}
        <div
          id="navbar-mega-panel"
          ref={panelRef}
          inert={!isOpen}
          onMouseEnter={cancel}
          style={{
            left,
            width: size?.w,
            height: size?.h,
            // Moving between sections glides; the first open only fades in.
            transition: glide
              ? "opacity 500ms cubic-bezier(0.22,1,0.36,1), filter 500ms cubic-bezier(0.22,1,0.36,1), transform 500ms cubic-bezier(0.22,1,0.36,1), left 500ms cubic-bezier(0.22,1,0.36,1), width 500ms cubic-bezier(0.22,1,0.36,1), height 500ms cubic-bezier(0.22,1,0.36,1)"
              : undefined,
          }}
          className={cn(
            "absolute top-full z-50 mt-1 hidden overflow-hidden rounded-[1.75rem] bg-card md:block",
            NAV_TRAY,
            "transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
            NAV_EASE,
            isOpen ? "translate-y-0 opacity-100 [filter:none]" : "pointer-events-none translate-y-1 opacity-0 [filter:blur(6px)]",
          )}
        >
          {menus.map((m) => (
            <MegaLayer
              key={m.label}
              item={m}
              on={activeId === m.label}
              Link={Link}
              accent={theme.bgSoft}
              layerRef={(el) => {
                layers.current[m.label] = el;
              }}
              onNavigate={close}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

export default NavbarMegaBlock;
