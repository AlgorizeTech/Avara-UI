"use client";

import { useContext, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronLeftIcon } from "@/components/custom/ui/animated-icons";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/custom/ui/sheet";
import { GroupedSidebarProvider, GroupedSidebarTrigger } from "./SidebarGroupedBlock";
import { SidebarContext } from "./sidebar-context";
import { CollapsibleTrigger } from "./CollapsibleBlock";
import { SidebarBranch, hasActiveDescendant } from "./SidebarBranch";
import { Tooltip, TooltipContent, TooltipTrigger } from "./TooltipBlock";

// ==========================================
// TYPES
// ==========================================
export interface WaveSidebarChild {
  id: string;
  label: string;
  /** A count or chip on the tile. */
  badge?: ReactNode;
  badgeClassName?: string;
  href?: string;
  onClick?: () => void;
  /** Deeper links, to any depth. The tile becomes a toggle. */
  children?: WaveSidebarChild[];
}

export interface WaveSidebarItem extends WaveSidebarChild {
  /** The icon in the tile; it stays when the rail folds. */
  icon: ReactNode;
}

export interface CurvedWaveSidebarLabels {
  /** Name of the navigation landmark. */
  navigation: string;
  collapse: string;
  expand: string;
  /** Title of the drawer, read by screen readers. */
  menuTitle: string;
}

export interface CurvedWaveSidebarProps {
  /** Each item can nest links, and those can nest again. */
  items: WaveSidebarItem[];
  labels: CurvedWaveSidebarLabels;
  /** Selected item id. Controlled with `onRouteChange`. */
  activeRoute?: string;
  defaultActiveRoute?: string;
  onRouteChange?: (id: string, item: WaveSidebarItem | WaveSidebarChild) => void;
  /** Any CSS colour for the wave. Defaults to the primary token. */
  waveColor?: string;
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
/** The `@container/shell` that holds the rail and the page. */
export const CurvedWaveSidebarProvider = GroupedSidebarProvider;
/** The round button that opens the drawer below the shell's narrow step. */
export const CurvedWaveSidebarTrigger = GroupedSidebarTrigger;

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function useWaveState(
  props: Pick<CurvedWaveSidebarProps, "collapsed" | "defaultCollapsed" | "onCollapsedChange" | "mobileOpen" | "onMobileOpenChange">,
) {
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

// ==========================================
// SIDEBAR
// ==========================================
/**
 * An S-curved wave rail. A round toggle folds it between icon tiles and tiles
 * with their labels; folded, each label moves into a tooltip. Below the shell's
 * 768 px step it is a drawer with the labels showing, opened by
 * `CurvedWaveSidebarTrigger`. Put it inside `CurvedWaveSidebarProvider`.
 */
export function CurvedWaveSidebar({
  items,
  labels,
  activeRoute: activeProp,
  defaultActiveRoute,
  onRouteChange,
  waveColor,
  collapsed: collapsedProp,
  defaultCollapsed,
  onCollapsedChange,
  mobileOpen: mobileOpenProp,
  onMobileOpenChange,
  linkComponent: LinkComponent = "a",
  className,
}: CurvedWaveSidebarProps) {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useWaveState({
    collapsed: collapsedProp,
    defaultCollapsed,
    onCollapsedChange,
    mobileOpen: mobileOpenProp,
    onMobileOpenChange,
  });
  const [localActive, setLocalActive] = useState(defaultActiveRoute);
  const activeId = activeProp ?? localActive;
  const style: CSSProperties | undefined = waveColor ? { color: waveColor } : undefined;

  const select = (item: WaveSidebarItem | WaveSidebarChild) => {
    if (activeProp === undefined) setLocalActive(item.id);
    onRouteChange?.(item.id, item);
    item.onClick?.();
    setMobileOpen(false);
  };

  const tile = (item: WaveSidebarItem | WaveSidebarChild, folded: boolean, depth = 0): ReactNode => {
    const icon = "icon" in item ? item.icon : undefined;
    const branch = Boolean(item.children?.length);
    const active = branch ? folded && hasActiveDescendant(item, activeId) : item.id === activeId;
    const Tag: ElementType = item.href ? LinkComponent : "button";
    const tileClass = cn(
      "relative flex w-full cursor-pointer items-center overflow-hidden text-left text-sm font-medium transition-[background-color,color,box-shadow,transform] duration-300",
      depth === 0 ? "h-12 rounded-2xl" : "h-10 rounded-xl",
      FOCUS,
      active
        ? "bg-white text-primary shadow-lg shadow-black/15 dark:bg-card"
        : "text-white/75 hover:bg-white/15 hover:text-white active:scale-[0.98]",
    );
    const inner = (
      <>
        {icon ? <span className="grid size-12 shrink-0 place-items-center [&_svg]:size-5">{icon}</span> : null}
        <span
          aria-hidden={folded || undefined}
          className={cn(
            "min-w-0 flex-1 truncate pr-3 transition-[opacity,filter] duration-300",
            !icon && "pl-3",
            folded ? "pointer-events-none opacity-0 blur-[3px]" : "opacity-100 blur-0 delay-150",
          )}
        >
          {item.label}
        </span>
        {branch && !folded ? <ChevronDownIcon className="mr-3 size-3.5 shrink-0 transition-transform duration-500 group-data-[state=open]:rotate-180" /> : null}
        {item.badge ? (
          <span
            className={cn(
              "absolute rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none shadow-xs",
              folded ? "right-1 top-1" : cn("top-1/2 -translate-y-1/2", branch ? "right-9" : "right-3"),
              item.badgeClassName ?? "bg-emerald-400 text-emerald-950",
            )}
          >
            {item.badge}
          </span>
        ) : null}
      </>
    );
    let node: ReactNode;
    if (branch) {
      node = (
        <SidebarBranch
          node={item}
          activeId={activeId}
          folded={folded}
          trigger={
            <CollapsibleTrigger
              aria-label={folded ? item.label : undefined}
              onClick={folded ? () => setCollapsed(false) : undefined}
              className={cn(tileClass, "justify-start data-[state=open]:bg-white/10")}
            >
              {inner}
            </CollapsibleTrigger>
          }
        >
          <ul className="ml-3 mt-0.5 flex flex-col gap-1 border-l border-white/15 pb-1.5">
            {item.children!.map((child) => (
              <li key={child.id}>{tile(child, false, depth + 1)}</li>
            ))}
          </ul>
        </SidebarBranch>
      );
    } else {
      node = (
        <Tag
          {...(item.href ? { href: item.href } : { type: "button" })}
          aria-label={folded ? item.label : undefined}
          aria-current={active ? "page" : undefined}
          onClick={() => select(item)}
          className={tileClass}
        >
          {inner}
        </Tag>
      );
    }
    return folded ? (
      <Tooltip>
        <TooltipTrigger asChild>{node}</TooltipTrigger>
        <TooltipContent side="right" sideOffset={10}>
          {item.label}
        </TooltipContent>
      </Tooltip>
    ) : (
      node
    );
  };

  const rail = (folded: boolean, withToggle: boolean) => (
    <div className="flex w-full select-none flex-col text-primary drop-shadow-xl" style={style}>
      <svg viewBox="0 0 80 64" preserveAspectRatio="none" aria-hidden className="h-16 w-full shrink-0 fill-current">
        <path d="M 0,0 C 0,32 80,32 80,64 L 0,64 Z" />
      </svg>
      <div className="-my-px bg-current px-4 pb-2 pt-px">
        {withToggle ? (
          <div className={cn("mb-2 flex h-9 items-center", folded ? "justify-center" : "justify-end")}>
            <button
              type="button"
              aria-label={folded ? labels.expand : labels.collapse}
              aria-expanded={!folded}
              onClick={() => setCollapsed(!folded)}
              className={cn(
                "grid size-8 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-[background-color,transform] duration-300 hover:bg-white/25 active:scale-[0.96] [&_svg]:size-3.5",
                FOCUS,
              )}
            >
              <ChevronLeftIcon className={cn("transition-transform duration-500", folded && "rotate-180")} />
            </button>
          </div>
        ) : null}
        <nav aria-label={labels.navigation}>
          <ul className="flex flex-col gap-3.5">{items.map((item) => (
              <li key={item.id}>{tile(item, folded)}</li>
            ))}</ul>
        </nav>
      </div>
      <svg viewBox="0 0 80 64" preserveAspectRatio="none" aria-hidden className="h-16 w-full shrink-0 fill-current">
        <path d="M 80,0 C 80,32 0,32 0,64 L 0,0 Z" />
      </svg>
    </div>
  );

  return (
    <>
      <aside
        data-collapsed={collapsed}
        className={cn(
          "hidden h-full shrink-0 flex-col justify-center transition-[width] duration-500 motion-reduce:transition-none @3xl/shell:flex",
          SETTLE,
          collapsed ? "w-20" : "w-52",
          className,
        )}
      >
        {rail(collapsed, true)}
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="w-52 justify-center gap-0 border-0 bg-transparent p-0 text-white shadow-none sm:max-w-52"
        >
          <SheetTitle className="sr-only">{labels.menuTitle}</SheetTitle>
          <SheetDescription className="sr-only">{labels.navigation}</SheetDescription>
          {rail(false, false)}
        </SheetContent>
      </Sheet>
    </>
  );
}
