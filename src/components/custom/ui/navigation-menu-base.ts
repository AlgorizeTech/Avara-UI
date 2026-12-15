"use client";

import { createContext, useContext, useEffect, useLayoutEffect, type MutableRefObject } from "react";
import type React from "react";
import { cn } from "@/lib/utils";

/**
 * What the navigation menu and its split flyout share: every class string, the arrival motion,
 * the context the parts read, and two small helpers. Shared by navigation-menu and
 * navigation-menu-split.
 */

// ==========================================
// STYLES
// ==========================================
// Every class lives here, so the look is one place to read and change.
export const soft = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export const styles = {
  // The bar: a white pill lit by the Tray shadow. Never outlined.
  bar: "relative flex items-center gap-0.5 rounded-full bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] max-w-full [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  // The panel that every dropdown shares. It morphs between menus.
  panel:
    "relative overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
  // The well: one step darker than the card.
  well: "bg-[#F7F7F6] dark:bg-background/50",
  wellHover: "hover:bg-[#EFEFED] dark:hover:bg-background/70",
  // A control on the bar: a trigger or a plain link.
  control: cn(
    "group relative z-10 inline-flex h-9 shrink-0 items-center gap-1 rounded-full px-3 text-[13px] font-medium whitespace-nowrap outline-none sm:h-10 sm:px-4 sm:text-sm",
    "transition-[color,transform] duration-300 active:scale-[0.98] motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  ),
  controlOn: "text-foreground",
  controlOff: "text-muted-foreground hover:text-foreground",
  // A row inside a panel.
  row: cn(
    "relative z-10 flex items-start gap-3 rounded-[1.25rem] px-3 py-2.5 text-foreground no-underline outline-none",
    "transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
  ),
};

export const ARRIVE_FROM = { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" };
export const ARRIVE_TO = { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" };
export const SOFT_CURVE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ==========================================
// CONTEXT
// ==========================================
export type Size = { w: number; h: number };

export interface NavContextType {
  id: string;
  /** The current page's item value (the one the indicator rests on). */
  value: string | null;
  select: (value: string) => void;
  /** The open menu, or null. */
  open: string | null;
  /** The last menu that was open, kept so the panel can fade out in place. */
  shown: string | null;
  /** True while the panel travels between two menus, false on its first open. */
  morph: boolean;
  /** Mount order of the items, used to slide menus in from the right side. */
  order: MutableRefObject<string[]>;
  controls: MutableRefObject<Record<string, HTMLElement | null>>;
  sizes: Record<string, Size>;
  setSize: (value: string, size: Size) => void;
  panel: HTMLElement | null;
  openMenu: (value: string, how: "hover" | "click") => void;
  closeMenu: () => void;
  closeSoon: (ms?: number) => void;
  cancelClose: () => void;
  isPinned: () => boolean;
  pin: () => void;
}

export const NavContext = createContext<NavContextType | null>(null);
export const useNav = () => {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("NavigationMenu parts must be used within <NavigationMenu>.");
  return ctx;
};

export const ItemContext = createContext<{ value: string } | null>(null);
export const useItem = () => {
  const ctx = useContext(ItemContext);
  if (!ctx) throw new Error("NavigationMenuTrigger, Content and Link must be used within <NavigationMenuItem>.");
  return ctx;
};

/** True inside a panel, where links render as rows instead of bar controls. */
export const InPanelContext = createContext(false);

/** Focusable links and buttons inside a node, minus anything in a hidden pane. */
export function visible(root: HTMLElement | null) {
  const found = root ? Array.from(root.querySelectorAll<HTMLElement>("a[href], button")) : [];
  return found.filter((el) => !el.closest('[aria-hidden="true"]'));
}

export function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as MutableRefObject<T | null>).current = node;
    }
  };
}
