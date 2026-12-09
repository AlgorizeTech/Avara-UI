"use client";

import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { ChevronDownIcon, ChevronRightIcon, type IconComponent } from "@/components/custom/ui/animated-icons";
import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

// ==========================================
// STYLES
// ==========================================
// Every class lives here, so the look is one place to read and change.
const soft = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const styles = {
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

const ARRIVE_FROM = { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" };
const ARRIVE_TO = { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" };
const SOFT_CURVE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ==========================================
// CONTEXT
// ==========================================
type Size = { w: number; h: number };

interface NavContextType {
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

const NavContext = createContext<NavContextType | null>(null);
const useNav = () => {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("NavigationMenu parts must be used within <NavigationMenu>.");
  return ctx;
};

const ItemContext = createContext<{ value: string } | null>(null);
const useItem = () => {
  const ctx = useContext(ItemContext);
  if (!ctx) throw new Error("NavigationMenuTrigger, Content and Link must be used within <NavigationMenuItem>.");
  return ctx;
};

/** True inside a panel, where links render as rows instead of bar controls. */
const InPanelContext = createContext(false);

/** Focusable links and buttons inside a node, minus anything in a hidden pane. */
function visible(root: HTMLElement | null) {
  const found = root ? Array.from(root.querySelectorAll<HTMLElement>("a[href], button")) : [];
  return found.filter((el) => !el.closest('[aria-hidden="true"]'));
}

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as MutableRefObject<T | null>).current = node;
    }
  };
}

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
// SPLIT: a flyout inside a panel
// ==========================================
// Wide screens: rows on the left, one gray well on the right that swaps with the
// row you point at. Phones: each row expands in place, accordion style, with its
// well right under it. The well can hold sub links or anything else.
interface SplitContextType {
  active: string | null;
  setActive: (value: string | null) => void;
  /** Under 640 px the rows expand in place instead of filling a second column. */
  compact: boolean;
  slots: Record<string, HTMLElement | null>;
  setSlot: (value: string, el: HTMLElement | null) => void;
}
const SplitContext = createContext<SplitContextType | null>(null);
const useSplit = () => {
  const ctx = useContext(SplitContext);
  if (!ctx) throw new Error("Split parts must be used within <NavigationMenuSplit>.");
  return ctx;
};

function useCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 639.98px)");
    const sync = () => setCompact(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return compact;
}

export interface NavigationMenuSplitProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** The row whose well shows first. */
  defaultValue: string;
}

export const NavigationMenuSplit = forwardRef<HTMLDivElement, NavigationMenuSplitProps>(
  ({ defaultValue, className, children, ...props }, ref) => {
    const [active, setActive] = useState<string | null>(defaultValue);
    const [slots, setSlots] = useState<Record<string, HTMLElement | null>>({});
    const setSlot = useCallback((value: string, el: HTMLElement | null) => {
      setSlots((prev) => (prev[value] === el ? prev : { ...prev, [value]: el }));
    }, []);
    const compact = useCompact();

    return (
      <SplitContext.Provider value={{ active, setActive, compact, slots, setSlot }}>
        <div ref={ref} data-split className={cn("grid gap-1 sm:grid-cols-[13rem_minmax(0,1fr)]", className)} {...props}>
          {children}
        </div>
      </SplitContext.Provider>
    );
  },
);
NavigationMenuSplit.displayName = "NavigationMenuSplit";

/** The left column. On wide screens a well slides to the row that is showing. */
export const NavigationMenuSplitList = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, onKeyDown, ...props }, ref) => {
    const { active, compact } = useSplit();
    const listRef = useRef<HTMLDivElement>(null);
    const [box, setBox] = useState<{ y: number; h: number } | null>(null);
    const [armed, setArmed] = useState(false);

    useIsoLayoutEffect(() => {
      const row = compact ? null : listRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      if (!row) return;
      const measure = () => setBox({ y: row.offsetTop, h: row.offsetHeight });
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(row);
      return () => observer.disconnect();
    }, [active, compact]);

    useEffect(() => {
      if (!box || armed) return;
      const frame = requestAnimationFrame(() => setArmed(true));
      return () => cancelAnimationFrame(frame);
    }, [box, armed]);

    return (
      <div
        ref={mergeRefs(ref, listRef)}
        role={compact ? undefined : "tablist"}
        aria-orientation={compact ? undefined : "vertical"}
        className={cn("relative flex flex-col gap-1", className)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key !== "ArrowRight" || compact) return;
          const pane = e.currentTarget.closest("[data-split]")?.querySelector<HTMLElement>('[role="tabpanel"][aria-hidden="false"]');
          const first = visible(pane ?? null)[0];
          if (first) {
            e.preventDefault();
            first.focus();
          }
        }}
        {...props}
      >
        <span
          aria-hidden
          style={{ transform: box ? `translateY(${box.y}px)` : undefined, height: box?.h, opacity: box && !compact ? 1 : 0 }}
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 rounded-[1.25rem]",
            styles.well,
            armed && "transition-[transform,height,opacity] duration-500 motion-reduce:transition-none",
            armed && soft,
          )}
        />
        {children}
      </div>
    );
  },
);
NavigationMenuSplitList.displayName = "NavigationMenuSplitList";

export interface NavigationMenuSplitTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Matches the `value` of the pane it opens. */
  value: string;
  icon?: IconComponent;
  description?: ReactNode;
}

/**
 * A row on the left. Pointing at it, focusing it or tapping it shows its well.
 * On a phone a tap expands it in place, and a second tap folds it again.
 */
export const NavigationMenuSplitTrigger = forwardRef<HTMLButtonElement, NavigationMenuSplitTriggerProps>(
  ({ value, icon: Icon, description, children, className, onPointerEnter, onFocus, onClick, ...props }, ref) => {
    const { id } = useNav();
    const item = useItem();
    const { active, setActive, compact, setSlot } = useSplit();
    const on = active === value;
    const paneId = `${id}-${item.value}-${value}`;
    const slotRef = useCallback((el: HTMLDivElement | null) => setSlot(value, el), [setSlot, value]);

    return (
      <>
        <button
          ref={ref}
          type="button"
          role={compact ? undefined : "tab"}
          data-pill
          data-arrive
          aria-selected={compact ? undefined : on}
          aria-expanded={compact ? on : undefined}
          aria-controls={paneId}
          className={cn(styles.row, "group w-full items-center text-left", className)}
          onPointerEnter={(e) => {
            onPointerEnter?.(e);
            if (!compact && e.pointerType !== "touch") setActive(value);
          }}
          onFocus={(e) => {
            onFocus?.(e);
            if (!compact) setActive(value);
          }}
          onClick={(e) => {
            onClick?.(e);
            setActive(compact && on ? null : value);
          }}
          {...props}
        >
          {Icon && (
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              <Icon className="size-4" />
            </span>
          )}
          <span className="min-w-0">
            <span className="block text-sm font-medium">{children}</span>
            {description && <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{description}</span>}
          </span>
          <span
            className={cn(
              "ml-auto shrink-0 text-muted-foreground transition-[opacity,transform] duration-500 motion-reduce:transition-none",
              soft,
              compact
                ? on
                  ? "rotate-90 opacity-100"
                  : "opacity-60"
                : on
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
            )}
          >
            <ChevronRightIcon className="size-4" />
          </span>
        </button>
        {/* Phones: the pane lands here, right under its row, and unfolds. */}
        {compact && (
          <div
            className={cn(
              "grid transition-[grid-template-rows,visibility] duration-500 motion-reduce:transition-none",
              soft,
              on ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
            )}
          >
            <div ref={slotRef} className="min-h-0 overflow-hidden" />
          </div>
        )}
      </>
    );
  },
);
NavigationMenuSplitTrigger.displayName = "NavigationMenuSplitTrigger";

/** The right column: one gray well that holds every pane, sized to the largest. */
export const NavigationMenuSplitPanes = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, onKeyDown, ...props }, ref) => (
    <div
      ref={ref}
      data-well
      className={cn("grid rounded-[1.25rem] p-1.5 max-sm:hidden", styles.well, className)}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key !== "ArrowLeft") return;
        const tab = e.currentTarget.closest("[data-split]")?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
        if (tab) {
          e.preventDefault();
          tab.focus();
        }
      }}
      {...props}
    />
  ),
);
NavigationMenuSplitPanes.displayName = "NavigationMenuSplitPanes";

export interface NavigationMenuSplitPaneProps extends HTMLAttributes<HTMLDivElement> {
  /** Matches the `value` of its row. */
  value: string;
}

export const NavigationMenuSplitPane = forwardRef<HTMLDivElement, NavigationMenuSplitPaneProps>(
  ({ value, className, children, ...props }, ref) => {
    const { id, open } = useNav();
    const item = useItem();
    const { active, compact, slots } = useSplit();
    const on = active === value;
    const el = useRef<HTMLDivElement | null>(null);
    const menuOpen = useRef(false);
    menuOpen.current = open === item.value;

    // Pointing at another row blurs its sub links in. (When the menu itself opens,
    // the menu's own arrival covers them.)
    useEffect(() => {
      if (!on || !menuOpen.current || prefersReducedMotion()) return;
      const rows = el.current?.querySelectorAll<HTMLElement>("[data-arrive]");
      if (!rows) return;
      const runs = Array.from(rows, (row, i) =>
        row.animate([ARRIVE_FROM, ARRIVE_TO], { duration: 420, delay: 60 + i * 34, easing: SOFT_CURVE, fill: "backwards" }),
      );
      return () => runs.forEach((run) => run.cancel());
    }, [on]);

    const pane = (
      <div
        ref={mergeRefs(ref, el)}
        role={compact ? "region" : "tabpanel"}
        id={`${id}-${item.value}-${value}`}
        aria-hidden={!on}
        {...(compact ? { "data-well": "" } : {})}
        className={cn(
          "transition-[opacity,filter,transform,visibility] motion-reduce:transition-none",
          soft,
          compact
            ? cn("mt-1 rounded-[1.25rem] p-1.5", styles.well, on ? "opacity-100 duration-[450ms] [filter:none]" : "opacity-0 duration-200 [filter:blur(6px)]")
            : cn(
                "col-start-1 row-start-1",
                on
                  ? "visible translate-none opacity-100 duration-[400ms] [filter:none] [transition-delay:80ms]"
                  : "invisible translate-y-2 opacity-0 duration-150 [filter:blur(6px)]",
              ),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );

    if (!compact) return pane;
    const slot = slots[value];
    return slot ? createPortal(pane, slot) : null;
  },
);
NavigationMenuSplitPane.displayName = "NavigationMenuSplitPane";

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
