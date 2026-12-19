"use client";

import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ElementType,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MenuIcon,
} from "@/components/custom/ui/animated-icons";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/custom/ui/sheet";
import { SidebarContext } from "./sidebar-context";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./CollapsibleBlock";
import { Tooltip, TooltipContent, TooltipTrigger } from "./TooltipBlock";

// ==========================================
// TYPES
// ==========================================
export interface GroupedSidebarChild {
  id: string;
  label: string;
  href?: string;
  badge?: ReactNode;
}

export interface GroupedSidebarItem {
  id: string;
  label: string;
  /** An animated icon, `<LayoutGridIcon />` for example. */
  icon: ReactNode;
  href?: string;
  /** A count or chip at the right edge. Hidden in the icon rail. */
  badge?: ReactNode;
  /** Nested links. The item becomes a `Collapsible`. */
  children?: GroupedSidebarChild[];
}

export interface GroupedSidebarGroup {
  id?: string;
  /** Small caps heading. Omit for an unlabelled group. */
  label?: string;
  items: GroupedSidebarItem[];
}

export interface GroupedSidebarBrand {
  name: ReactNode;
  /** The mark in front of the name; it stays in the icon rail. */
  logo: ReactNode;
  href?: string;
}

export interface GroupedSidebarPromo {
  title: ReactNode;
  description?: ReactNode;
  actionLabel: string;
  /** Icon in the action button and in the icon rail. In `indicator` it sits in the round chip. */
  icon?: ReactNode;
  /** `indicator` only: the arrow after the action label. */
  actionIcon?: ReactNode;
  href?: string;
  onAction?: () => void;
}

export interface GroupedSidebarLabels {
  /** Name of the navigation landmark. */
  navigation: string;
  collapse: string;
  expand: string;
  /** Label of the button that opens the drawer. */
  openMenu: string;
  /** Title of the drawer, read by screen readers. */
  menuTitle: string;
}

/**
 * The skin of the same structure. `tint`: a tinted active row with primary text
 * (159 px). `solid`: a filled primary active row with a chevron, dark labels and a
 * footer pinned to the bottom (139 px). `indicator`: a square tinted row with a
 * primary bar on the left edge, sentence-case group labels with a divider and a
 * gradient promo card (165 px).
 */
export type GroupedSidebarVariant = "tint" | "solid" | "indicator";

export interface GroupedSidebarProps {
  variant?: GroupedSidebarVariant;
  groups: GroupedSidebarGroup[];
  labels: GroupedSidebarLabels;
  brand?: GroupedSidebarBrand;
  /** Selected item or child id. Controlled with `onNavigate`. */
  activeId?: string;
  defaultActiveId?: string;
  onNavigate?: (id: string, item: GroupedSidebarItem | GroupedSidebarChild) => void;
  /** Upgrade card. Collapses to its icon in the rail. */
  promo?: GroupedSidebarPromo;
  /** Bottom slot (user card, theme toggle). Receives the rail state. */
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

// ==========================================
// TOKENS
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** Compact metrics are the in-page sidebar; comfortable ones are the drawer (36 px+ targets). */
const METRICS = {
  compact: { row: "h-[26px] text-[11px]", icon: "[&_svg]:size-[14px]", gap: "gap-[5px]", pad: "pl-[10px]", label: "ml-[11px]" },
  compactSolid: { row: "h-[29px] text-[10px]", icon: "[&_svg]:size-[12px]", gap: "gap-[4.6px]", pad: "pl-[10px]", label: "ml-[7px]" },
  compactIndicator: { row: "h-[26px] text-[9.5px]", icon: "[&_svg]:size-[11px]", gap: "gap-[4px]", pad: "pl-[10px]", label: "ml-[8px]" },
  comfortable: { row: "h-10 text-sm", icon: "[&_svg]:size-[18px]", gap: "gap-1", pad: "pl-3", label: "ml-[11px]" },
} as const;

type Metrics = keyof typeof METRICS;

/** The lookup table of the two skins (design.md section 9): classes only, one structure. */
const SKINS = {
  tint: {
    aside: { expanded: "w-[159px] @5xl/shell:w-[184px] @7xl/shell:w-[208px]", rail: "w-[57px]" },
    inner: "pb-[13px] pl-[13px] pr-[10px] pt-[13px]",
    brandRow: { expanded: "h-[22px]", rail: "h-[58px]" },
    brandGap: "mb-[14px]",
    toggle: { expanded: "left-[120px] top-[3px] @5xl/shell:left-[145px] @7xl/shell:left-[169px]", rail: "left-[8px] top-[34px]" },
    activeText: "text-primary",
    activePill: "bg-primary/12",
    inactiveText: "text-muted-foreground hover:text-foreground",
    badge: "bg-[#F7F7F6] text-muted-foreground dark:bg-background/50 h-[15px] min-w-[18px] px-1 text-[9px]",
    brandName: "text-[15px]",
    brandLabelGap: "ml-[11px]",
    metrics: "compact" as Metrics,
    footer: "mt-3",
    radius: "rounded-full",
    indicator: false,
    groupLabel: "uppercase",
  },
  solid: {
    aside: { expanded: "w-[139px] @5xl/shell:w-[164px] @7xl/shell:w-[188px]", rail: "w-[57px]" },
    inner: "pb-[20px] pl-[14px] pr-[10px] pt-[18px]",
    brandRow: { expanded: "h-[22px]", rail: "h-[58px]" },
    brandGap: "mb-[22px]",
    toggle: { expanded: "left-[100px] top-[3px] @5xl/shell:left-[125px] @7xl/shell:left-[149px]", rail: "left-[9px] top-[34px]" },
    activeText: "text-primary-foreground",
    activePill: "bg-primary",
    inactiveText: "text-foreground hover:text-foreground",
    badge: "bg-primary text-primary-foreground h-[14px] min-w-[14px] px-0.5 text-[8px]",
    brandName: "text-[14px]",
    brandLabelGap: "ml-[6px]",
    metrics: "compactSolid" as Metrics,
    footer: "mt-auto pt-3",
    radius: "rounded-full",
    indicator: false,
    groupLabel: "uppercase",
  },
  indicator: {
    aside: { expanded: "w-[165px] @5xl/shell:w-[190px] @7xl/shell:w-[214px]", rail: "w-[66px]" },
    inner: "pb-[14px] pl-[18px] pr-[14px] pt-[18px]",
    brandRow: { expanded: "h-[22px]", rail: "h-[58px]" },
    brandGap: "mb-[22px]",
    toggle: { expanded: "left-[116px] top-[3px] @5xl/shell:left-[141px] @7xl/shell:left-[165px]", rail: "left-[8px] top-[34px]" },
    activeText: "text-foreground",
    activePill: "bg-transparent",
    inactiveText: "text-muted-foreground hover:text-foreground",
    badge: "bg-[#F7F7F6] text-foreground dark:bg-background/50 h-[18px] min-w-[18px] px-1 text-[8.5px]",
    brandName: "text-[14px]",
    brandLabelGap: "ml-[7px]",
    metrics: "compactIndicator" as Metrics,
    footer: "mt-3",
    radius: "rounded-md",
    indicator: true,
    groupLabel: "normal-case pl-[10px]",
  },
} as const;

// ==========================================
// STATE: rail and drawer, shared through SidebarContext when present
// ==========================================
/**
 * Wrap the sidebar and the page in this so a trigger anywhere can open the
 * drawer and the rail toggle can be driven from outside. It is also the
 * `@container/shell` the sidebar steps by: the rail shows from 768 px up and
 * the drawer takes over below.
 */
export function GroupedSidebarProvider({
  children,
  defaultCollapsed = false,
  className,
}: {
  children: ReactNode;
  defaultCollapsed?: boolean;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(!defaultCollapsed);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  return (
    <SidebarContext.Provider value={{ expanded, setExpanded, isMobileOpen, setIsMobileOpen, color: "primary" }}>
      <div className={cn("@container/shell relative flex w-full", className)}>{children}</div>
    </SidebarContext.Provider>
  );
}

function useSidebarState(props: Pick<GroupedSidebarProps, "collapsed" | "defaultCollapsed" | "onCollapsedChange" | "mobileOpen" | "onMobileOpenChange">) {
  const ctx = useContext(SidebarContext);
  const [localCollapsed, setLocalCollapsed] = useState(props.defaultCollapsed ?? false);
  const [localMobile, setLocalMobile] = useState(false);

  const collapsed = props.collapsed ?? (ctx ? !ctx.expanded : localCollapsed);
  const setCollapsed = (next: boolean) => {
    if (props.collapsed === undefined) {
      if (ctx) ctx.setExpanded(!next);
      else setLocalCollapsed(next);
    }
    props.onCollapsedChange?.(next);
  };

  const mobileOpen = props.mobileOpen ?? (ctx ? ctx.isMobileOpen : localMobile);
  const setMobileOpen = (next: boolean) => {
    if (props.mobileOpen === undefined) {
      if (ctx) ctx.setIsMobileOpen(next);
      else setLocalMobile(next);
    }
    props.onMobileOpenChange?.(next);
  };
  return { collapsed, setCollapsed, mobileOpen, setMobileOpen };
}

/** The round button that opens the drawer. Hidden from the shell's 768 px step up. */
export function GroupedSidebarTrigger({
  label,
  className,
  onClick,
}: {
  label: string;
  className?: string;
  onClick?: () => void;
}) {
  const ctx = useContext(SidebarContext);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        ctx?.setIsMobileOpen(true);
        onClick?.();
      }}
      className={cn(
        "inline-grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-foreground transition-[background-color,transform] duration-500 active:scale-[0.98] @3xl/shell:hidden",
        SETTLE,
        WELL,
        "hover:bg-[#EFEFED] dark:hover:bg-background/70",
        FOCUS,
        className,
      )}
    >
      <MenuIcon className="size-[18px]" />
    </button>
  );
}

// ==========================================
// NAVIGATION BODY
// ==========================================
function NavBody({
  groups,
  activeId,
  onSelect,
  collapsed,
  metrics,
  variant,
  linkComponent: LinkComponent = "a",
  labelsNavigation,
}: {
  groups: GroupedSidebarGroup[];
  activeId: string | undefined;
  onSelect: (item: GroupedSidebarItem | GroupedSidebarChild) => void;
  collapsed: boolean;
  metrics: Metrics;
  variant: GroupedSidebarVariant;
  linkComponent?: ElementType;
  labelsNavigation: string;
}) {
  const m = METRICS[metrics];
  const skin = SKINS[variant];
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ top: number; height: number; width: number; left: number } | null>(null);

  // The active pill is measured from the active row and follows it when the rail
  // changes width, because the track resizes for the whole transition.
  const measure = () => {
    const track = trackRef.current;
    const el = track?.querySelector<HTMLElement>("[data-active='true']");
    if (!track || !el) return setPill(null);
    const next = { top: el.offsetTop, height: el.offsetHeight, width: el.offsetWidth, left: el.offsetLeft };
    setPill((prev) =>
      prev && prev.top === next.top && prev.height === next.height && prev.width === next.width && prev.left === next.left
        ? prev
        : next,
    );
  };
  useLayoutEffect(measure);
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => hide(), [collapsed, groups]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const rows = Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-nav-row]") ?? []);
    const at = rows.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    event.preventDefault();
    const next =
      event.key === "Home" ? 0 : event.key === "End" ? rows.length - 1 : (at + (event.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
    rows[next]?.focus();
  };

  const rowClass = (active: boolean) =>
    cn(
      "relative z-10 flex w-full cursor-pointer items-center pr-2.5 text-left font-medium transition-colors duration-300",
      skin.radius,
      m.row,
      m.pad,
      m.icon,
      FOCUS,
      active ? skin.activeText : skin.inactiveText,
    );

  const Label = ({ children }: { children: ReactNode }) => (
    <span
      aria-hidden={collapsed || undefined}
      className={cn(
        "min-w-0 flex-1 truncate transition-[opacity,filter] duration-300",
        m.label,
        collapsed ? "pointer-events-none opacity-0 blur-[3px]" : "opacity-100 blur-0 delay-150",
      )}
    >
      {children}
    </span>
  );
  const Badge = ({ children }: { children: ReactNode }) => (
    <span
      aria-hidden={collapsed || undefined}
      className={cn(
        "ml-1 inline-flex items-center justify-center rounded-full font-medium tabular-nums transition-[opacity,filter] duration-300",
        skin.badge,
        collapsed ? "opacity-0 blur-[3px]" : "opacity-100 delay-150",
      )}
    >
      {children}
    </span>
  );

  const withTip = (label: string, node: ReactNode) =>
    collapsed ? (
      <Tooltip>
        <TooltipTrigger asChild>{node}</TooltipTrigger>
        <TooltipContent side="right" sideOffset={10}>
          {label}
        </TooltipContent>
      </Tooltip>
    ) : (
      node
    );

  const renderRow = (item: GroupedSidebarItem | GroupedSidebarChild, icon?: ReactNode, onClick?: () => void) => {
    const active = item.id === activeId;
    const content = (
      <>
        {icon ? <span aria-hidden className="inline-grid shrink-0 place-items-center">{icon}</span> : null}
        <Label>{item.label}</Label>
        {item.badge ? <Badge>{item.badge}</Badge> : null}
        {variant === "solid" && active && !collapsed && !item.badge ? <ChevronRightIcon animated={false} className="ml-auto size-3" /> : null}
      </>
    );
    const common = {
      "data-pill": "",
      "data-nav-row": "",
      "data-active": active ? "true" : undefined,
      "aria-current": active ? ("page" as const) : undefined,
      "aria-label": collapsed ? item.label : undefined,
      className: rowClass(active),
    };
    const node = item.href ? (
      <LinkComponent
        href={item.href}
        {...common}
        onClick={() => {
          onClick?.();
          onSelect(item);
        }}
      >
        {content}
      </LinkComponent>
    ) : (
      <button
        type="button"
        {...common}
        onClick={() => {
          onClick?.();
          onSelect(item);
        }}
      >
        {content}
      </button>
    );
    return withTip(item.label, node);
  };

  return (
    <nav aria-label={labelsNavigation} onKeyDown={onKeyDown} className="min-h-0 flex-[1_0_auto]">
      <div ref={trackRef} {...containerProps} className="relative">
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute z-0 transition-[top,left,width,height,opacity] duration-700 motion-reduce:transition-none",
            skin.radius,
            SETTLE,
            skin.activePill,
            pill ? "opacity-100" : "opacity-0",
          )}
          style={{ top: pill?.top ?? 0, left: pill?.left ?? 0, width: pill?.width ?? 0, height: pill?.height ?? 0 }}
        >
          {skin.indicator ? <span className="absolute inset-y-[2px] -left-[5px] w-[3px] rounded-full bg-primary" /> : null}
        </span>
        {groups.map((group, gi) => (
          <div key={group.id ?? group.label ?? gi} className={cn(gi > 0 && "mt-[18px]")}>
            {gi > 0 && skin.indicator ? <div aria-hidden className="mb-4 h-px bg-muted" /> : null}
            {group.label ? (
              <div className={cn("relative h-3", skin.indicator ? "mb-[10px]" : "mb-[5px]", metrics === "compact" ? "pl-0" : "pl-1")}>
                <p
                  className={cn(
                    "absolute inset-0 truncate text-[10px] font-normal leading-3 tracking-[0.02em] text-muted-foreground transition-[opacity,filter] duration-300",
                    skin.groupLabel,
                    collapsed ? "opacity-0 blur-[3px]" : "opacity-100 delay-150",
                  )}
                >
                  {group.label}
                </p>
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-1 top-1/2 h-px bg-muted transition-opacity duration-500",
                    collapsed ? "opacity-100 delay-150" : "opacity-0",
                  )}
                />
              </div>
            ) : null}
            <ul className={cn("flex flex-col", m.gap)}>
              {group.items.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const childActive = item.children?.some((child) => child.id === activeId) ?? false;
                return (
                  <li key={item.id}>
                    {hasChildren ? (
                      <Collapsible defaultOpen={childActive}>
                        <CollapsibleTrigger
                          data-pill=""
                          data-nav-row=""
                          aria-label={collapsed ? item.label : undefined}
                          className={cn(rowClass(false), "justify-start")}
                        >
                          <span aria-hidden className="inline-grid shrink-0 place-items-center">{item.icon}</span>
                          <Label>{item.label}</Label>
                          {!collapsed ? <ChevronDownIcon className="ml-auto size-3.5 transition-transform duration-500 group-data-[state=open]:rotate-180" /> : null}
                        </CollapsibleTrigger>
                        {!collapsed ? (
                          <CollapsibleContent>
                            <ul className={cn("mt-1 flex flex-col", m.gap)}>
                              {item.children!.map((child) => (
                                <li key={child.id} className="pl-6">
                                  {renderRow(child)}
                                </li>
                              ))}
                            </ul>
                          </CollapsibleContent>
                        ) : null}
                      </Collapsible>
                    ) : (
                      renderRow(item, item.icon)
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

// ==========================================
// PROMO
// ==========================================
function Promo({ promo, collapsed, metrics, variant }: { promo: GroupedSidebarPromo; collapsed: boolean; metrics: Metrics; variant: GroupedSidebarVariant }) {
  const compact = metrics !== "comfortable";
  const Action = promo.href ? "a" : "button";
  const actionProps = promo.href ? { href: promo.href } : { type: "button" as const };
  return (
    <div className="mt-3">
      <div
        aria-hidden={collapsed || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity,filter] duration-500",
          SETTLE,
          collapsed ? "grid-rows-[0fr] opacity-0 blur-[3px]" : "grid-rows-[1fr] opacity-100",
        )}
        {...(collapsed ? { inert: true } : {})}
      >
        <div className="min-h-0 overflow-hidden">
          {variant === "indicator" ? (
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/15 via-card to-primary/5 p-[11px]">
              <div className="flex items-start justify-between gap-1">
                <p className={cn("max-w-[5.5rem] font-medium", compact ? "text-[13px] leading-[17px]" : "text-base")}>{promo.title}</p>
                <span aria-hidden className="inline-grid size-[38px] shrink-0 place-items-center rounded-full bg-foreground text-background [&_svg]:size-4">
                  {promo.icon}
                </span>
              </div>
              <Action
                {...actionProps}
                onClick={promo.onAction}
                className={cn(
                  "mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-card font-medium text-foreground transition-[transform,background-color] duration-500 hover:bg-card/90 active:scale-[0.98]",
                  SETTLE,
                  FOCUS,
                  compact ? "h-[27px] text-[9.5px] [&_svg]:size-3" : "h-10 text-sm [&_svg]:size-4",
                )}
              >
                {promo.actionLabel}
                {promo.actionIcon}
              </Action>
            </div>
          ) : (
          <div className="relative overflow-hidden rounded-[10px] bg-primary px-[13px] pb-3 pt-[14px] text-center text-primary-foreground">
            <span aria-hidden className="pointer-events-none absolute -bottom-5 -left-3 h-8 w-24 rounded-full bg-primary-foreground/20" />
            <p className={cn("relative font-semibold", compact ? "text-[12.5px] leading-4" : "text-sm")}>{promo.title}</p>
            {promo.description ? (
              <p className={cn("relative mt-[5px] text-primary-foreground/80", compact ? "text-[9.5px] leading-[13px]" : "text-xs")}>
                {promo.description}
              </p>
            ) : null}
            <Action
              {...actionProps}
              onClick={promo.onAction}
              className={cn(
                "relative mt-[11px] inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-card font-semibold text-primary transition-[transform,background-color] duration-500 hover:bg-card/90 active:scale-[0.98]",
                SETTLE,
                FOCUS,
                compact ? "h-[22px] text-[10px] [&_svg]:size-3" : "h-10 text-sm [&_svg]:size-4",
              )}
            >
              {promo.icon}
              {promo.actionLabel}
            </Action>
          </div>
          )}
        </div>
      </div>
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity,filter] duration-500",
          SETTLE,
          collapsed ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 blur-[3px]",
        )}
        {...(!collapsed ? { inert: true } : {})}
      >
        <div className="min-h-0 overflow-hidden">
          <Tooltip>
            <TooltipTrigger asChild>
              <Action
                {...actionProps}
                onClick={promo.onAction}
                aria-label={promo.actionLabel}
                className={cn(
                  "grid size-[34px] cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 hover:opacity-90 active:scale-[0.98] [&_svg]:size-4",
                  SETTLE,
                  FOCUS,
                )}
              >
                {promo.icon}
              </Action>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={10}>
              {promo.actionLabel}
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SIDEBAR
// ==========================================
/**
 * Grouped navigation with small-caps group labels, count badges, a sliding
 * active pill, an upgrade card and a round toggle that folds it into an icon
 * rail. Below the shell's 768 px step it becomes a drawer; open it with
 * `GroupedSidebarTrigger`. Put it inside `GroupedSidebarProvider`.
 */
export function GroupedSidebar({
  variant = "tint",
  groups,
  labels,
  brand,
  activeId: activeIdProp,
  defaultActiveId,
  onNavigate,
  promo,
  footer,
  collapsed: collapsedProp,
  defaultCollapsed,
  onCollapsedChange,
  mobileOpen: mobileOpenProp,
  onMobileOpenChange,
  linkComponent = "a",
  className,
}: GroupedSidebarProps) {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebarState({
    collapsed: collapsedProp,
    defaultCollapsed,
    onCollapsedChange,
    mobileOpen: mobileOpenProp,
    onMobileOpenChange,
  });
  const [localActive, setLocalActive] = useState(defaultActiveId);
  const activeId = activeIdProp ?? localActive;
  const select = (item: GroupedSidebarItem | GroupedSidebarChild) => {
    if (activeIdProp === undefined) setLocalActive(item.id);
    onNavigate?.(item.id, item);
    setMobileOpen(false);
  };

  const skin = SKINS[variant];
  const footerNode = (state: boolean) => (typeof footer === "function" ? footer({ collapsed: state }) : footer);

  const brandMark = (fade: boolean) => (
    <span className="flex min-w-0 items-center">
      <span aria-hidden className="inline-grid shrink-0 place-items-center">{brand?.logo}</span>
      <span className={cn("truncate font-semibold leading-none text-foreground transition-[opacity,filter] duration-500", skin.brandLabelGap, skin.brandName, fade && "opacity-0 blur-[3px]")}>{brand?.name}</span>
    </span>
  );

  return (
    <>
      <aside
        data-collapsed={collapsed}
        className={cn(
          "hidden shrink-0 overflow-hidden bg-card transition-[width] duration-500 motion-reduce:transition-none @3xl/shell:block",
          SETTLE,
          collapsed ? skin.aside.rail : skin.aside.expanded,
          className,
        )}
      >
        <div className={cn("flex h-full flex-col", skin.inner, collapsed ? skin.aside.rail : skin.aside.expanded)}>
          <div
            className={cn(
              "relative transition-[height] duration-500 motion-reduce:transition-none",
              skin.brandGap,
              SETTLE,
              collapsed ? skin.brandRow.rail : skin.brandRow.expanded,
            )}
          >
            {brand ? (
              brand.href ? (
                <a href={brand.href} className={cn("rounded-md", FOCUS)}>{brandMark(collapsed)}</a>
              ) : (
                brandMark(collapsed)
              )
            ) : null}
            <button
              type="button"
              aria-label={collapsed ? labels.expand : labels.collapse}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed(!collapsed)}
              className={cn(
                "absolute inline-grid size-[17px] cursor-pointer place-items-center rounded-full text-muted-foreground transition-[left,top,background-color,color,transform] duration-500 hover:text-foreground active:scale-[0.98] motion-reduce:transition-none [&_svg]:size-2.5",
                SETTLE,
                WELL,
                "hover:bg-[#EFEFED] dark:hover:bg-background/70",
                FOCUS,
                collapsed ? skin.toggle.rail : skin.toggle.expanded,
              )}
            >
              <ChevronLeftIcon className={cn("transition-transform duration-500", collapsed && "rotate-180")} />
            </button>
          </div>

          <NavBody
            groups={groups}
            activeId={activeId}
            onSelect={select}
            collapsed={collapsed}
            metrics={skin.metrics}
            variant={variant}
            linkComponent={linkComponent}
            labelsNavigation={labels.navigation}
          />

          {promo ? <Promo promo={promo} collapsed={collapsed} metrics={skin.metrics} variant={variant} /> : null}
          {footer ? <div className={skin.footer}>{footerNode(collapsed)}</div> : null}
        </div>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[17.5rem] gap-0 border-0 bg-card p-0 sm:max-w-[17.5rem]">
          <SheetTitle className="sr-only">{labels.menuTitle}</SheetTitle>
          <SheetDescription className="sr-only">{labels.navigation}</SheetDescription>
          <div className="flex h-full flex-col overflow-y-auto px-4 pb-4 pt-5">
            <div className="mb-5 pr-10">{brand ? brandMark(false) : null}</div>
            <NavBody
              groups={groups}
              activeId={activeId}
              onSelect={select}
              collapsed={false}
              metrics="comfortable"
              variant={variant}
              linkComponent={linkComponent}
              labelsNavigation={labels.navigation}
            />
            {promo ? <Promo promo={promo} collapsed={false} metrics="comfortable" variant={variant} /> : null}
            {footer ? <div className="mt-3">{footerNode(false)}</div> : null}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
