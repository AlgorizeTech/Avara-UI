"use client";

import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { ChevronDownIcon, type IconComponent } from "@/components/custom/ui/animated-icons";
import React, {
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  ARRIVE_FROM,
  ARRIVE_TO,
  InPanelContext,
  ItemContext,
  NavContext,
  SOFT_CURVE,
  mergeRefs,
  soft,
  styles,
  useIsoLayoutEffect,
  useItem,
  useNav,
  visible,
  type NavContextType,
  type Size,
} from "@/components/custom/ui/navigation-menu-base";

/**
 * Deprecated: the split flyout now lives in its own item, `navigation-menu-split`
 * (blocks/NavigationMenuSplit.tsx). These re-exports keep old imports working for one release.
 */
export {
  NavigationMenuSplit,
  NavigationMenuSplitList,
  NavigationMenuSplitPane,
  NavigationMenuSplitPanes,
  NavigationMenuSplitTrigger,
  type NavigationMenuSplitProps,
  type NavigationMenuSplitPaneProps,
  type NavigationMenuSplitTriggerProps,
} from "@/components/custom/blocks/NavigationMenuSplit";

// ==========================================
// ROOT
// ==========================================
export interface NavigationMenuProps extends Omit<HTMLAttributes<HTMLElement>, "defaultValue"> {
  /** The current page's item `value`. Controlled. */
  value?: string | null;
  /** The current page's item `value` when uncontrolled. */
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
}

export const NavigationMenu = forwardRef<HTMLElement, NavigationMenuProps>(
  (
    { value: valueProp, defaultValue = null, onValueChange, className, children, onKeyDown, onBlur, onPointerEnter, onPointerLeave, ...props },
    ref,
  ) => {
    const id = useId();
    const navRef = useRef<HTMLElement>(null);

    // Which page is current.
    const [inner, setInner] = useState<string | null>(defaultValue);
    const value = valueProp !== undefined ? valueProp : inner;
    const select = useCallback(
      (next: string) => {
        setInner(next);
        onValueChange?.(next);
      },
      [onValueChange],
    );

    // Which menu is open.
    const [open, setOpen] = useState<string | null>(null);
    const [shown, setShown] = useState<string | null>(null);
    const [morph, setMorph] = useState(false);
    const openRef = useRef<string | null>(null);
    const pinned = useRef(false);
    const timer = useRef<number | undefined>(undefined);

    const cancelClose = useCallback(() => window.clearTimeout(timer.current), []);
    const closeMenu = useCallback(() => {
      window.clearTimeout(timer.current);
      pinned.current = false;
      if (openRef.current === null) return;
      openRef.current = null;
      setOpen(null);
    }, []);
    const closeSoon = useCallback(
      (ms = 140) => {
        window.clearTimeout(timer.current);
        if (pinned.current) return;
        timer.current = window.setTimeout(closeMenu, ms);
      },
      [closeMenu],
    );
    const openMenu = useCallback((next: string, how: "hover" | "click") => {
      window.clearTimeout(timer.current);
      if (how === "click") pinned.current = true;
      if (openRef.current === next) return;
      setMorph(openRef.current !== null);
      openRef.current = next;
      setOpen(next);
      setShown(next);
    }, []);
    useEffect(() => () => window.clearTimeout(timer.current), []);

    // An outside press closes a menu.
    useEffect(() => {
      if (open === null) return;
      const onDown = (e: PointerEvent) => {
        if (!navRef.current?.contains(e.target as Node)) closeMenu();
      };
      document.addEventListener("pointerdown", onDown);
      return () => document.removeEventListener("pointerdown", onDown);
    }, [open, closeMenu]);

    // Measured sizes of every menu, so the panel knows where it is going.
    const [sizes, setSizes] = useState<Record<string, Size>>({});
    const setSize = useCallback((key: string, size: Size) => {
      // A menu that changes size while open (a row unfolding) grows the panel smoothly.
      if (openRef.current === key) setMorph(true);
      setSizes((prev) => {
        const old = prev[key];
        return old && old.w === size.w && old.h === size.h ? prev : { ...prev, [key]: size };
      });
    }, []);

    const order = useRef<string[]>([]);
    const controls = useRef<Record<string, HTMLElement | null>>({});
    const [panel, setPanel] = useState<HTMLElement | null>(null);

    // The panel centres under its trigger and stays inside the screen.
    const [left, setLeft] = useState(0);
    const size = shown ? sizes[shown] : undefined;
    useIsoLayoutEffect(() => {
      const nav = navRef.current;
      const trigger = shown ? controls.current[shown] : null;
      if (!nav || !trigger || !size) return;
      const place = () => {
        const n = nav.getBoundingClientRect();
        const t = trigger.getBoundingClientRect();
        const margin = 8;
        const screen = document.documentElement.clientWidth;
        const w = Math.min(size.w, screen - margin * 2);
        // On a phone the panel sits in the middle, whichever trigger opened it.
        if (screen < 640) {
          setLeft((nav.offsetWidth - w) / 2);
          return;
        }
        const x = Math.max(margin, Math.min(t.left + t.width / 2 - w / 2, screen - margin - w));
        setLeft(x - n.left - nav.clientLeft);
      };
      place();
      window.addEventListener("resize", place);
      return () => window.removeEventListener("resize", place);
    }, [shown, size]);

    // The hover pill inside the panel follows the pointer from row to row.
    const { containerProps, pillRef, hide: hidePill } = useHoverPill<HTMLDivElement>();
    useEffect(() => hidePill(), [open, hidePill]);
    // Over a gray well the pill turns white, so it reads on the gray.
    const tone = (target: EventTarget) => {
      const well = (target as Element).closest?.("[data-well]");
      pillRef.current?.setAttribute("data-tone", well ? "well" : "");
    };

    const ctx: NavContextType = {
      id,
      value,
      select,
      open,
      shown,
      morph,
      order,
      controls,
      sizes,
      setSize,
      panel,
      openMenu,
      closeMenu,
      closeSoon,
      cancelClose,
      isPinned: () => pinned.current,
      pin: () => {
        pinned.current = true;
      },
    };

    const isOpen = open !== null;

    return (
      <NavContext.Provider value={ctx}>
        <nav
          ref={mergeRefs(ref, navRef)}
          aria-label="Main"
          className={cn("relative mx-auto w-fit max-w-full", className)}
          onPointerEnter={(e) => {
            onPointerEnter?.(e);
            cancelClose();
          }}
          onPointerLeave={(e) => {
            onPointerLeave?.(e);
            if (e.pointerType !== "touch") closeSoon();
          }}
          onBlur={(e) => {
            onBlur?.(e);
            const next = e.relatedTarget as Node | null;
            if (next && !e.currentTarget.contains(next)) closeMenu();
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.key === "Escape" && openRef.current !== null) {
              const key = openRef.current;
              closeMenu();
              controls.current[key]?.focus();
            }
          }}
          {...props}
        >
          {children}
          {/* One panel for every menu: it moves, resizes and blurs between them. */}
          <div
            style={{ left }}
            className={cn(
              "absolute top-full z-50 pt-2.5",
              morph && "transition-[left] duration-[550ms] motion-reduce:transition-none",
              morph && soft,
              !isOpen && "pointer-events-none",
            )}
          >
            <div
              data-state={isOpen ? "open" : "closed"}
              className={cn(
                "origin-top transition-[opacity,filter,transform,visibility] motion-reduce:transition-none",
                soft,
                isOpen
                  ? "visible translate-y-0 opacity-100 duration-[450ms] [filter:none]"
                  : "invisible -translate-y-2 opacity-0 duration-200 [filter:blur(6px)]",
              )}
            >
              <div
                ref={setPanel}
                {...containerProps}
                onPointerOver={(e) => {
                  tone(e.target);
                  containerProps.onPointerOver(e);
                }}
                onFocus={(e) => {
                  tone(e.target);
                  containerProps.onFocus(e);
                }}
                style={size ? { width: size.w, height: size.h } : undefined}
                className={cn(
                  styles.panel,
                  morph && "transition-[width,height] duration-[550ms] motion-reduce:transition-none",
                  morph && soft,
                )}
              >
                <span
                  ref={pillRef}
                  aria-hidden
                  className="pointer-events-none absolute left-0 top-0 z-[1] rounded-[1.25rem] bg-foreground/[0.05] opacity-0 data-[tone=well]:bg-card data-[tone=well]:shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
                />
              </div>
            </div>
          </div>
        </nav>
      </NavContext.Provider>
    );
  },
);
NavigationMenu.displayName = "NavigationMenu";

// ==========================================
// LIST: the bar, with its two sliding pills
// ==========================================
export const NavigationMenuList = forwardRef<HTMLUListElement, HTMLAttributes<HTMLUListElement>>(
  ({ children, className, onKeyDown, ...props }, ref) => {
    const { open, value, controls } = useNav();
    const listRef = useRef<HTMLUListElement>(null);
    const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();

    // The active pill rests on the current page, and follows an open menu.
    const target = open ?? value;
    const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
    const [armed, setArmed] = useState(false);

    useIsoLayoutEffect(() => {
      const list = listRef.current;
      const el = target ? controls.current[target] : null;
      if (!list || !el) {
        setBox(null);
        setArmed(false);
        return;
      }
      const measure = () => setBox({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(list);
      observer.observe(el);
      return () => observer.disconnect();
    }, [target, controls]);

    // The first placement snaps in; every move after it slides.
    useEffect(() => {
      if (!box || armed) return;
      const frame = requestAnimationFrame(() => setArmed(true));
      return () => cancelAnimationFrame(frame);
    }, [box, armed]);

    const move = (e: ReactKeyboardEvent<HTMLUListElement>) => {
      onKeyDown?.(e);
      const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
      if (!keys.includes(e.key)) return;
      const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("[data-nav-control]"));
      const at = items.indexOf(document.activeElement as HTMLElement);
      if (at < 0) return;
      e.preventDefault();
      const next =
        e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (at + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
      items[next]?.focus();
    };

    return (
      <ul
        ref={mergeRefs(ref, listRef)}
        {...containerProps}
        onKeyDown={move}
        className={cn(styles.bar, className)}
        {...props}
      >
        {/* The hover pill sits under the active pill. */}
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        <span
          aria-hidden
          style={{
            transform: box ? `translate(${box.x}px, ${box.y}px)` : undefined,
            width: box?.w,
            height: box?.h,
            opacity: box ? 1 : 0,
          }}
          className={cn(
            "pointer-events-none absolute left-0 top-0 rounded-full",
            styles.well,
            armed && "transition-[transform,width,height,opacity] duration-700 motion-reduce:transition-none",
            armed && soft,
          )}
        />
        {children}
      </ul>
    );
  },
);
NavigationMenuList.displayName = "NavigationMenuList";

// ==========================================
// ITEM
// ==========================================
export interface NavigationMenuItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Unique id. Links the trigger to its panel and marks the current page. */
  value: string;
}

export const NavigationMenuItem = forwardRef<HTMLLIElement, NavigationMenuItemProps>(
  ({ children, className, value, ...props }, ref) => {
    const { order } = useNav();
    useIsoLayoutEffect(() => {
      order.current.push(value);
      return () => {
        order.current = order.current.filter((v) => v !== value);
      };
    }, [value, order]);

    return (
      <ItemContext.Provider value={{ value }}>
        <li ref={ref} className={cn("flex", className)} {...props}>
          {children}
        </li>
      </ItemContext.Provider>
    );
  },
);
NavigationMenuItem.displayName = "NavigationMenuItem";

// ==========================================
// TRIGGER
// ==========================================
export const NavigationMenuTrigger = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ children, className, onClick, onKeyDown, onPointerEnter, ...props }, ref) => {
    const nav = useNav();
    const { value } = useItem();
    const { id, open, value: current, controls, openMenu, closeMenu, isPinned, pin } = nav;
    const isOpen = open === value;
    const contentId = `${id}-${value}-panel`;

    const register = useCallback(
      (el: HTMLButtonElement | null) => {
        controls.current[value] = el;
      },
      [controls, value],
    );

    const focusFirst = () =>
      requestAnimationFrame(() => visible(document.getElementById(contentId))[0]?.focus());

    return (
      <button
        ref={mergeRefs(ref, register)}
        type="button"
        data-pill
        data-nav-control
        data-state={isOpen ? "open" : "closed"}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className={cn(styles.control, isOpen || current === value ? styles.controlOn : styles.controlOff, className)}
        onPointerEnter={(e) => {
          onPointerEnter?.(e);
          if (e.pointerType === "touch") return;
          // Quick to swap while a menu is open, a short wait to open the first.
          if (open !== null) openMenu(value, "hover");
          else {
            nav.cancelClose();
            const t = window.setTimeout(() => openMenu(value, "hover"), 90);
            e.currentTarget.addEventListener("pointerleave", () => window.clearTimeout(t), { once: true });
          }
        }}
        onClick={(e) => {
          onClick?.(e);
          if (isOpen && isPinned()) closeMenu();
          else if (isOpen) pin();
          else openMenu(value, "click");
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key === "ArrowDown") {
            e.preventDefault();
            openMenu(value, "click");
            focusFirst();
          } else if (e.key === "Tab" && !e.shiftKey && isOpen) {
            e.preventDefault();
            focusFirst();
          }
        }}
        {...props}
      >
        {children}
        <span
          className={cn(
            "inline-flex transition-transform duration-500 motion-reduce:transition-none group-data-[state=open]:rotate-180",
            soft,
          )}
        >
          <ChevronDownIcon className="size-3.5 sm:size-4" />
        </span>
      </button>
    );
  },
);
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

// ==========================================
// CONTENT
// ==========================================
export const NavigationMenuContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ children, className, onKeyDown, ...props }, ref) => {
    const { id, open, shown, order, panel, setSize } = useNav();
    const { value } = useItem();
    const el = useRef<HTMLDivElement | null>(null);
    const active = open === value;

    // Report this menu's size, so the panel can grow or shrink to meet it.
    useIsoLayoutEffect(() => {
      const node = el.current;
      if (!node) return;
      const measure = () => setSize(value, { w: node.offsetWidth, h: node.offsetHeight });
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(node);
      return () => observer.disconnect();
    }, [panel, value, setSize]);

    // Each row blurs in, top to bottom and left to right, once the menu is shown.
    useEffect(() => {
      if (!active || prefersReducedMotion()) return;
      const rows = el.current?.querySelectorAll<HTMLElement>("[data-arrive]");
      if (!rows) return;
      const runs = Array.from(rows, (row, i) =>
        row.animate([ARRIVE_FROM, ARRIVE_TO], { duration: 440, delay: 120 + i * 34, easing: SOFT_CURVE, fill: "backwards" }),
      );
      return () => runs.forEach((run) => run.cancel());
    }, [active]);

    if (!panel) return null;

    // A menu waits off to the side it sits on, and slides in from there.
    const side = shown && order.current.indexOf(value) < order.current.indexOf(shown) ? -1 : 1;

    const walk = (e: ReactKeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const links = visible(e.currentTarget);
      const at = links.indexOf(document.activeElement as HTMLElement);
      if (at < 0) return;
      e.preventDefault();
      links[(at + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length]?.focus();
    };

    return createPortal(
      <InPanelContext.Provider value>
        <div
          ref={mergeRefs(ref, el)}
          id={`${id}-${value}-panel`}
          data-state={active ? "open" : "closed"}
          aria-hidden={!active}
          style={{ transform: active ? "none" : `translateX(${side * 24}px)` }}
          onKeyDown={walk}
          className={cn(
            "absolute left-0 top-0 w-max max-w-[calc(100vw-1rem)] p-2 transition-[opacity,filter,transform,visibility] motion-reduce:transition-none",
            soft,
            active
              ? "visible opacity-100 duration-[450ms] [filter:none] [transition-delay:90ms]"
              : "invisible opacity-0 duration-200 [filter:blur(6px)]",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </InPanelContext.Provider>,
      panel,
    );
  },
);
NavigationMenuContent.displayName = "NavigationMenuContent";

// ==========================================
// LINK
// ==========================================
export interface NavigationMenuLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the current page. Defaults to the item matching the menu's `value`. */
  active?: boolean;
  /** Inside a panel: an icon in a soft well beside the title. */
  icon?: IconComponent;
  /** Inside a panel: a line of muted text under the title. */
  description?: ReactNode;
}

export const NavigationMenuLink = forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  ({ children, className, active, icon: Icon, description, onClick, onPointerEnter, ...props }, ref) => {
    const { value: itemValue } = useItem();
    const { value: current, controls, select, closeMenu, closeSoon, open } = useNav();
    const inPanel = useContext(InPanelContext);

    const register = useCallback(
      (el: HTMLAnchorElement | null) => {
        if (!inPanel) controls.current[itemValue] = el;
      },
      [controls, itemValue, inPanel],
    );

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      select(itemValue);
      closeMenu();
    };

    if (inPanel) {
      return (
        <a
          ref={mergeRefs(ref, register)}
          data-pill
          data-arrive
          aria-current={active ? "page" : undefined}
          className={cn(styles.row, className)}
          onClick={handleClick}
          onPointerEnter={onPointerEnter}
          {...props}
        >
          {Icon || description ? (
            <>
              {Icon && (
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", styles.well)}>
                  <Icon className="size-4" />
                </span>
              )}
              <span className="min-w-0">
                <span className="block text-sm font-medium">{children}</span>
                {description && <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{description}</span>}
              </span>
            </>
          ) : (
            children
          )}
        </a>
      );
    }

    const on = active ?? current === itemValue;
    return (
      <a
        ref={mergeRefs(ref, register)}
        data-pill
        data-nav-control
        aria-current={on ? "page" : undefined}
        className={cn(styles.control, on ? styles.controlOn : styles.controlOff, className)}
        onClick={handleClick}
        onPointerEnter={(e) => {
          onPointerEnter?.(e);
          if (e.pointerType !== "touch" && open !== null) closeSoon(100);
        }}
        {...props}
      >
        {children}
      </a>
    );
  },
);
NavigationMenuLink.displayName = "NavigationMenuLink";

// ==========================================
// LABEL
// ==========================================
/** A small heading over a group of rows inside a panel. */
export const NavigationMenuLabel = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} data-arrive className={cn("px-3 pb-1 pt-2 text-xs text-muted-foreground", className)} {...props} />
  ),
);
NavigationMenuLabel.displayName = "NavigationMenuLabel";
