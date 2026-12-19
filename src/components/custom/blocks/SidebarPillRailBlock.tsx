"use client";

import { useContext, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon } from "@/components/custom/ui/animated-icons";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/custom/ui/sheet";
import { GroupedSidebarProvider, GroupedSidebarTrigger } from "./SidebarGroupedBlock";
import { SidebarContext } from "./sidebar-context";
import { Tooltip, TooltipContent, TooltipTrigger } from "./TooltipBlock";

// ==========================================
// TYPES
// ==========================================
export interface PillRailItem {
  id: string;
  label: string;
  /** An animated icon, `<LayoutGridIcon />` for example. */
  icon: ReactNode;
  href?: string;
}

export interface PillRailLabels {
  /** Name of the navigation landmark. */
  navigation: string;
  collapse: string;
  expand: string;
  /** Title of the drawer, read by screen readers. */
  menuTitle: string;
}

export interface PillRailProps {
  /** One array per pill, top to bottom. */
  groups: PillRailItem[][];
  /** The last pill, pinned to the bottom: settings, log out. */
  footerItems?: PillRailItem[];
  labels: PillRailLabels;
  /** Selected id from any pill. Controlled with `onNavigate`. */
  activeId?: string;
  defaultActiveId?: string;
  onNavigate?: (id: string, item: PillRailItem) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** The drawer shown below the shell's narrow step. */
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  /** Space in px above the first pill, to line the rail up with the page content. */
  offsetTop?: number;
  linkComponent?: ElementType;
  className?: string;
}

// ==========================================
// SHELL PARTS: the provider and the drawer trigger are the grouped sidebar's
// ==========================================
/** The `@container/shell` that holds the rail and the page. Give it the page background. */
export const PillRailProvider = GroupedSidebarProvider;
/** The round button that opens the drawer below the shell's narrow step. */
export const PillRailTrigger = GroupedSidebarTrigger;

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const PILL = "flex flex-col gap-[5px] rounded-full bg-card p-1";

function useRailState(props: Pick<PillRailProps, "collapsed" | "defaultCollapsed" | "onCollapsedChange" | "mobileOpen" | "onMobileOpenChange">) {
  const ctx = useContext(SidebarContext);
  const [localCollapsed, setLocalCollapsed] = useState(props.defaultCollapsed ?? true);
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

function RailButton({
  item,
  active,
  rail,
  onSelect,
  linkComponent: LinkComponent = "a",
}: {
  item: PillRailItem;
  active: boolean;
  /** Icon only, with a tooltip. */
  rail: boolean;
  onSelect: (item: PillRailItem) => void;
  linkComponent?: ElementType;
}) {
  const className = cn(
    "flex h-11 shrink-0 cursor-pointer items-center rounded-full text-sm transition-[background-color,color,width,transform] duration-500 active:scale-[0.98] motion-reduce:transition-none [&_svg]:size-[18px]",
    SETTLE,
    FOCUS,
    rail ? "w-11 justify-center" : "w-full gap-3 pl-[13px] pr-4",
    active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
  );
  const content = (
    <>
      <span aria-hidden className="grid shrink-0 place-items-center">{item.icon}</span>
      {rail ? <span className="sr-only">{item.label}</span> : <span className="truncate font-medium">{item.label}</span>}
    </>
  );
  const node = item.href ? (
    <LinkComponent href={item.href} aria-current={active ? "page" : undefined} onClick={() => onSelect(item)} className={className}>
      {content}
    </LinkComponent>
  ) : (
    <button type="button" aria-current={active ? "page" : undefined} onClick={() => onSelect(item)} className={className}>
      {content}
    </button>
  );
  return rail ? (
    <Tooltip>
      <TooltipTrigger asChild>{node}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={10}>
        {item.label}
      </TooltipContent>
    </Tooltip>
  ) : (
    node
  );
}

// ==========================================
// SIDEBAR
// ==========================================
/**
 * Vertical pills on the page: any number of navigation pills with the active
 * item in a primary circle, and a footer pill pinned to the bottom. A toggle
 * widens the rail into a labelled panel; below the shell's 768 px step a drawer
 * takes over. Pills and their order are data.
 */
export function PillRailSidebar({
  groups,
  footerItems = [],
  labels,
  activeId: activeIdProp,
  defaultActiveId,
  onNavigate,
  offsetTop = 0,
  linkComponent,
  className,
  ...state
}: PillRailProps) {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useRailState(state);
  const [localActive, setLocalActive] = useState(defaultActiveId ?? groups[0]?.[0]?.id);
  const activeId = activeIdProp ?? localActive;
  const select = (item: PillRailItem) => {
    if (activeIdProp === undefined) setLocalActive(item.id);
    onNavigate?.(item.id, item);
    setMobileOpen(false);
  };

  const pills = (rail: boolean, wide?: boolean) =>
    [...groups, ...(footerItems.length ? [footerItems] : [])].map((items, index, all) => (
      <nav
        key={index}
        aria-label={index === 0 ? labels.navigation : undefined}
        className={cn(PILL, !rail && !wide && "rounded-[26px]", wide && "rounded-3xl", index === all.length - 1 && footerItems.length > 0 && !wide && "mt-auto")}
      >
        {items.map((item) => (
          <RailButton key={item.id} item={item} active={item.id === activeId} rail={rail && !wide} onSelect={select} linkComponent={linkComponent} />
        ))}
      </nav>
    ));

  return (
    <>
      <aside
        data-collapsed={collapsed}
        className={cn(
          "hidden shrink-0 transition-[width] duration-500 motion-reduce:transition-none @3xl/shell:block",
          SETTLE,
          collapsed ? "w-[84px]" : "w-[188px]",
          className,
        )}
      >
        <div className="sticky top-0 flex h-full min-h-[34rem] flex-col gap-[10px] px-4 pb-4" style={{ paddingTop: offsetTop + 16 }}>
          <button
            type="button"
            aria-label={collapsed ? labels.expand : labels.collapse}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "ml-1 grid size-8 shrink-0 cursor-pointer place-items-center self-start rounded-full bg-card text-muted-foreground transition-[color,transform] duration-500 hover:text-foreground active:scale-[0.98] motion-reduce:transition-none [&_svg]:size-3.5",
              SETTLE,
              FOCUS,
            )}
          >
            <ChevronLeftIcon className={cn("transition-transform duration-500", collapsed && "rotate-180")} />
          </button>
          {pills(collapsed)}
        </div>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[17.5rem] gap-0 border-0 bg-muted p-0 sm:max-w-[17.5rem]">
          <SheetTitle className="sr-only">{labels.menuTitle}</SheetTitle>
          <SheetDescription className="sr-only">{labels.navigation}</SheetDescription>
          <div className="flex h-full flex-col gap-3 overflow-y-auto px-4 pb-4 pt-14">{pills(false, true)}</div>
        </SheetContent>
      </Sheet>
    </>
  );
}
