"use client";

import { createElement, useRef, useState, type ElementType, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import { MoonIcon, SunIcon } from "@/components/custom/ui/animated-icons";
import {
  GroupedSidebar,
  GroupedSidebarProvider,
  GroupedSidebarTrigger,
  type GroupedSidebarChild,
  type GroupedSidebarGroup,
  type GroupedSidebarItem,
  type GroupedSidebarLabels,
  type GroupedSidebarBrand,
} from "./SidebarGroupedBlock";
import { Tooltip, TooltipContent, TooltipTrigger } from "./TooltipBlock";

// ==========================================
// TYPES
// ==========================================
export type CompactSidebarItem = GroupedSidebarItem;
export type CompactSidebarChild = GroupedSidebarChild;
export type CompactSidebarGroup = GroupedSidebarGroup;
export type CompactSidebarBrand = GroupedSidebarBrand;
export type CompactSidebarLabels = GroupedSidebarLabels;

export type CompactSidebarTheme = "light" | "dark";

export interface CompactSidebarProps {
  /** One unlabelled group is the usual shape; labelled groups work too. */
  groups: CompactSidebarGroup[];
  labels: CompactSidebarLabels;
  brand?: CompactSidebarBrand;
  /** Selected item id. Controlled with `onNavigate`. */
  activeId?: string;
  defaultActiveId?: string;
  onNavigate?: (id: string, item: CompactSidebarItem | CompactSidebarChild) => void;
  /** Bottom slot, normally `CompactSidebarFooter`. Receives the rail state. */
  footer?: ReactNode | ((state: { collapsed: boolean }) => ReactNode);
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** The drawer shown below the shell's narrow step. */
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  linkComponent?: ElementType;
  className?: string;
}

export interface CompactSidebarUser {
  name: string;
  /** Second line: a city, a role. */
  caption?: string;
  image?: string;
  /** Green status dot on the avatar. */
  online?: boolean;
}

export interface CompactSidebarFooterProps {
  user: CompactSidebarUser;
  /** Rail state, from the `footer` render prop. */
  collapsed?: boolean;
  theme?: CompactSidebarTheme;
  defaultTheme?: CompactSidebarTheme;
  onThemeChange?: (theme: CompactSidebarTheme) => void;
  labels: { light: string; dark: string; theme: string };
  imageComponent?: ElementType;
  className?: string;
}

// ==========================================
// SHELL PARTS: the provider and the drawer trigger are the grouped sidebar's
// ==========================================
/** The `@container/shell` that holds the sidebar and the page. Same as `GroupedSidebarProvider`. */
export const CompactSidebarProvider = GroupedSidebarProvider;
/** The round button that opens the drawer below the shell's narrow step. */
export const CompactSidebarTrigger = GroupedSidebarTrigger;

// ==========================================
// SIDEBAR
// ==========================================
/**
 * Navigation with a filled primary active row and a chevron, a user card and a
 * Light / Dark switch at the bottom, a round toggle that folds it into an icon
 * rail and a drawer below the shell's 768 px step. It is the `solid` skin of
 * `GroupedSidebar`, so rail, drawer and keyboard behaviour are the same.
 */
export function CompactSidebar(props: CompactSidebarProps) {
  return <GroupedSidebar {...props} variant="solid" />;
}

// ==========================================
// FOOTER: user and theme switch
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/**
 * The user card and the Light / Dark switch. The switch is one sliding
 * foreground pill on a well track; in the icon rail it becomes a single round
 * button that flips the theme. Controlled with `theme` and `onThemeChange`.
 */
export function CompactSidebarFooter({
  user,
  collapsed = false,
  theme: themeProp,
  defaultTheme = "light",
  onThemeChange,
  labels,
  imageComponent = "img",
  className,
}: CompactSidebarFooterProps) {
  const [localTheme, setLocalTheme] = useState<CompactSidebarTheme>(defaultTheme);
  const theme = themeProp ?? localTheme;
  const setTheme = (next: CompactSidebarTheme) => {
    if (themeProp === undefined) setLocalTheme(next);
    onThemeChange?.(next);
  };
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const groupRef = useRef<HTMLDivElement>(null);

  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next: CompactSidebarTheme =
      event.key === "Home" || event.key === "ArrowLeft" || event.key === "ArrowUp" ? "light" : "dark";
    setTheme(next);
    groupRef.current?.querySelector<HTMLElement>(`[data-theme-option='${next}']`)?.focus();
  };

  const options: { value: CompactSidebarTheme; label: string }[] = [
    { value: "light", label: labels.light },
    { value: "dark", label: labels.dark },
  ];

  const avatar = (
    <span className="relative inline-block size-7 shrink-0">
      <span className="grid size-full place-items-center overflow-hidden rounded-full bg-primary/15 text-[10px] font-semibold text-primary">
        {user.image ? createElement(imageComponent, { src: user.image, alt: "", className: "size-full object-cover" }) : initials}
      </span>
      {user.online ? (
        <span aria-hidden className="absolute -right-px top-0 size-[6px] rounded-full bg-emerald-500 ring-2 ring-card" />
      ) : null}
    </span>
  );

  return (
    <div className={cn("ml-[4px] flex flex-col gap-[14px]", collapsed && "ml-0 items-center", className)}>
      <div className="flex min-w-0 items-center gap-3">
        {avatar}
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium leading-[14px] text-foreground">{user.name}</p>
            {user.caption ? <p className="truncate text-[8px] leading-[11px] text-muted-foreground">{user.caption}</p> : null}
          </div>
        ) : null}
      </div>

      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={theme === "light" ? labels.dark : labels.light}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className={cn(
                "inline-grid size-7 cursor-pointer place-items-center rounded-full bg-foreground text-background transition-[background-color,transform] duration-500 hover:bg-foreground/85 active:scale-[0.98] [&_svg]:size-3.5",
                SETTLE,
                FOCUS,
              )}
            >
              {theme === "light" ? <SunIcon /> : <MoonIcon />}
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" sideOffset={10}>
            {theme === "light" ? labels.light : labels.dark}
          </TooltipContent>
        </Tooltip>
      ) : (
        <div
          {...containerProps}
          ref={groupRef}
          role="radiogroup"
          aria-label={labels.theme}
          onKeyDown={onKeyDown}
          className={cn("relative grid h-7 grid-cols-2 rounded-full", WELL)}
        >
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
          />
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-foreground transition-transform duration-700 motion-reduce:transition-none",
              SETTLE,
              theme === "dark" && "translate-x-full",
            )}
          />
          {options.map((option) => {
            const active = option.value === theme;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                data-pill=""
                data-theme-option={option.value}
                tabIndex={active ? 0 : -1}
                onClick={() => setTheme(option.value)}
                className={cn(
                  "relative z-10 cursor-pointer rounded-full text-[9px] font-medium transition-colors duration-500",
                  FOCUS,
                  active ? "text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
