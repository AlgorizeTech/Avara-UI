"use client";

import { useContext, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronLeftIcon, MoonIcon, SunIcon } from "@/components/custom/ui/animated-icons";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/custom/ui/sheet";
import { GroupedSidebarProvider, GroupedSidebarTrigger } from "./SidebarGroupedBlock";
import { SidebarContext } from "./sidebar-context";
import { CollapsibleTrigger } from "./CollapsibleBlock";
import { SidebarBranch, hasActiveDescendant } from "./SidebarBranch";
import { Tooltip, TooltipContent, TooltipTrigger } from "./TooltipBlock";

// ==========================================
// TYPES
// ==========================================
export interface FloatingRailChild {
  id: string;
  label: string;
  href?: string;
  /** Deeper links, to any depth. The link becomes a toggle. */
  children?: FloatingRailChild[];
}

export interface FloatingRailItem extends FloatingRailChild {
  /** An animated icon, `<LayoutGridIcon />` for example. */
  icon: ReactNode;
}

export type FloatingRailTheme = "light" | "dark";

export interface FloatingRailLabels {
  /** Name of the navigation landmark. */
  navigation: string;
  collapse: string;
  expand: string;
  /** Label of the button that opens the drawer. */
  openMenu: string;
  /** Title of the drawer, read by screen readers. */
  menuTitle: string;
  light: string;
  dark: string;
  /** Name of the theme switch group. */
  theme: string;
}

export interface FloatingRailProps {
  /** The main pill, in order. */
  items: FloatingRailItem[];
  /** The bottom pill: help, log out. */
  footerItems?: FloatingRailItem[];
  labels: FloatingRailLabels;
  /** Selected id from `items` or `footerItems`. Controlled with `onNavigate`. */
  activeId?: string;
  defaultActiveId?: string;
  onNavigate?: (id: string, item: FloatingRailItem | FloatingRailChild) => void;
  theme?: FloatingRailTheme;
  defaultTheme?: FloatingRailTheme;
  onThemeChange?: (theme: FloatingRailTheme) => void;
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
// SHELL PARTS: the provider and the drawer trigger are the grouped sidebar's
// ==========================================
/** The `@container/shell` that holds the rail and the page. Give it the page background. */
export const FloatingRailProvider = GroupedSidebarProvider;
/** The round button that opens the drawer below the shell's narrow step. */
export const FloatingRailTrigger = GroupedSidebarTrigger;

// ==========================================
// TOKENS
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const PILL = "flex flex-col gap-1 overflow-hidden rounded-full bg-card p-[5px] shadow-none";

function useRailState(props: Pick<FloatingRailProps, "collapsed" | "defaultCollapsed" | "onCollapsedChange" | "mobileOpen" | "onMobileOpenChange">) {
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

// ==========================================
// PARTS
// ==========================================
function RailButton({
  item,
  activeId,
  collapsed,
  depth = 0,
  onSelect,
  onExpand,
  comfortable,
  linkComponent: LinkComponent = "a",
}: {
  item: FloatingRailItem | FloatingRailChild;
  activeId: string | undefined;
  collapsed: boolean;
  /** 0 for a pill item; deeper links are smaller and indented. */
  depth?: number;
  onSelect: (item: FloatingRailItem | FloatingRailChild) => void;
  /** Widens the rail, so a toggle clicked in the icon rail has room to open. */
  onExpand?: () => void;
  comfortable?: boolean;
  linkComponent?: ElementType;
}) {
  const icon = "icon" in item ? item.icon : undefined;
  const branch = Boolean(item.children?.length);
  const iconOnly = collapsed && !comfortable;
  const active = branch ? iconOnly && hasActiveDescendant(item, activeId) : item.id === activeId;
  const nested = depth > 0;
  const className = cn(
    "flex shrink-0 cursor-pointer items-center rounded-full transition-[background-color,color,width,transform] duration-500 active:scale-[0.98] motion-reduce:transition-none",
    SETTLE,
    FOCUS,
    comfortable ? "h-10 gap-3 px-3 text-sm [&_svg]:size-[18px]" : "h-8 [&_svg]:size-[15px]",
    nested && !comfortable && "h-7",
    !comfortable && (collapsed ? "w-8 justify-center" : "w-full gap-2 pr-3 text-xs"),
    !comfortable && !collapsed && (nested ? "pl-2.5" : "pl-[8.5px]"),
    active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
  );
  const content = (
    <>
      {icon ? <span aria-hidden className="grid shrink-0 place-items-center">{icon}</span> : null}
      {!collapsed || comfortable ? <span className="truncate font-medium">{item.label}</span> : <span className="sr-only">{item.label}</span>}
      {branch && !iconOnly ? <ChevronDownIcon className="ml-auto size-3 transition-transform duration-500 group-data-[state=open]:rotate-180" /> : null}
    </>
  );
  let node: ReactNode;
  if (branch) {
    node = (
      <SidebarBranch
        node={item}
        activeId={activeId}
        folded={iconOnly}
        trigger={
          <CollapsibleTrigger aria-label={iconOnly ? item.label : undefined} onClick={iconOnly ? onExpand : undefined} className={cn(className, iconOnly ? "justify-center" : "justify-start data-[state=open]:bg-muted/40")}>
            {content}
          </CollapsibleTrigger>
        }
      >
        <ul className="ml-2.5 mt-0.5 flex flex-col gap-0.5 border-l border-border/50 pb-1">
          {item.children!.map((child) => (
            <li key={child.id}>
              <RailButton item={child} activeId={activeId} collapsed={false} depth={depth + 1} comfortable={comfortable} onSelect={onSelect} onExpand={onExpand} linkComponent={LinkComponent} />
            </li>
          ))}
        </ul>
      </SidebarBranch>
    );
  } else {
    node = item.href ? (
      <LinkComponent href={item.href} aria-current={active ? "page" : undefined} onClick={() => onSelect(item)} className={className}>
        {content}
      </LinkComponent>
    ) : (
      <button type="button" aria-current={active ? "page" : undefined} onClick={() => onSelect(item)} className={className}>
        {content}
      </button>
    );
  }
  return iconOnly ? (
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

function ThemePill({
  theme,
  setTheme,
  labels,
  collapsed,
  comfortable,
}: {
  theme: FloatingRailTheme;
  setTheme: (theme: FloatingRailTheme) => void;
  labels: FloatingRailLabels;
  collapsed: boolean;
  comfortable?: boolean;
}) {
  const options = [
    { value: "light" as const, label: labels.light, icon: <SunIcon /> },
    { value: "dark" as const, label: labels.dark, icon: <MoonIcon /> },
  ];
  const row = collapsed && !comfortable;
  return (
    <div role="radiogroup" aria-label={labels.theme} className={cn(PILL, !row && "flex-row", comfortable && "w-full")}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={theme === option.value}
          aria-label={option.label}
          onClick={() => setTheme(option.value)}
          className={cn(
            "grid shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color,color,transform] duration-500 active:scale-[0.98] motion-reduce:transition-none",
            SETTLE,
            FOCUS,
            comfortable ? "h-10 flex-1" : "size-8",
            "[&_svg]:size-[15px]",
            theme === option.value ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.icon}
        </button>
      ))}
    </div>
  );
}

// ==========================================
// SIDEBAR
// ==========================================
/**
 * Separate rounded pills that float on the page: a theme switch, the main
 * navigation with the active item in a foreground circle, and a footer pill.
 * A toggle widens the rail into a labelled panel; below the shell's 768 px step
 * a drawer takes over. Items and their order are data.
 */
export function FloatingRailSidebar({
  items,
  footerItems = [],
  labels,
  activeId: activeIdProp,
  defaultActiveId,
  onNavigate,
  theme: themeProp,
  defaultTheme = "light",
  onThemeChange,
  linkComponent,
  className,
  ...state
}: FloatingRailProps) {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useRailState(state);
  const [localActive, setLocalActive] = useState(defaultActiveId ?? items[0]?.id);
  const activeId = activeIdProp ?? localActive;
  const [localTheme, setLocalTheme] = useState<FloatingRailTheme>(defaultTheme);
  const theme = themeProp ?? localTheme;
  const setTheme = (next: FloatingRailTheme) => {
    if (themeProp === undefined) setLocalTheme(next);
    onThemeChange?.(next);
  };
  const select = (item: FloatingRailItem | FloatingRailChild) => {
    if (activeIdProp === undefined) setLocalActive(item.id);
    onNavigate?.(item.id, item);
    setMobileOpen(false);
  };

  const list = (rail: boolean, comfortable?: boolean) => (
    <>
      <ThemePill theme={theme} setTheme={setTheme} labels={labels} collapsed={rail} comfortable={comfortable} />
      <nav aria-label={labels.navigation} className={cn(PILL, comfortable && "gap-0.5 rounded-3xl p-2", !comfortable && "my-auto", !rail && !comfortable && "rounded-[22px]")}>
        {items.map((item) => (
          <RailButton key={item.id} item={item} activeId={activeId} collapsed={rail} comfortable={comfortable} onSelect={select} onExpand={() => setCollapsed(false)} linkComponent={linkComponent} />
        ))}
      </nav>
      {footerItems.length ? (
        <div className={cn(PILL, comfortable && "gap-0.5 rounded-3xl p-2", !rail && !comfortable && "rounded-[22px]")}>
          {footerItems.map((item) => (
            <RailButton key={item.id} item={item} activeId={activeId} collapsed={rail} comfortable={comfortable} onSelect={select} onExpand={() => setCollapsed(false)} linkComponent={linkComponent} />
          ))}
        </div>
      ) : null}
    </>
  );

  return (
    <>
      <aside
        data-collapsed={collapsed}
        className={cn(
          "hidden shrink-0 transition-[width] duration-500 motion-reduce:transition-none @3xl/shell:block",
          SETTLE,
          collapsed ? "w-[62px]" : "w-[168px]",
          className,
        )}
      >
        <div className="sticky top-0 flex h-full min-h-[34rem] flex-col gap-3 p-[11px]">
          <button
            type="button"
            aria-label={collapsed ? labels.expand : labels.collapse}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "grid size-8 shrink-0 cursor-pointer place-items-center self-start rounded-full bg-card text-muted-foreground transition-[color,transform] duration-500 hover:text-foreground active:scale-[0.98] motion-reduce:transition-none [&_svg]:size-3.5",
              SETTLE,
              FOCUS,
              "ml-[5px]",
            )}
          >
            <ChevronLeftIcon className={cn("transition-transform duration-500", collapsed && "rotate-180")} />
          </button>
          {list(collapsed)}
        </div>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[17.5rem] gap-0 border-0 bg-muted p-0 sm:max-w-[17.5rem]">
          <SheetTitle className="sr-only">{labels.menuTitle}</SheetTitle>
          <SheetDescription className="sr-only">{labels.navigation}</SheetDescription>
          <div className="flex h-full flex-col gap-3 overflow-y-auto px-4 pb-4 pt-14">{list(false, true)}</div>
        </SheetContent>
      </Sheet>
    </>
  );
}
