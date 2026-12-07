"use client";

import { cn } from "@/lib/utils";
import { arriveIn, blurIn, prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { CheckIcon, ChevronRightIcon, type IconComponent } from "@/components/custom/ui/animated-icons";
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
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type MutableRefObject,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

// ==========================================
// STYLES
// ==========================================
// Every class lives here, so the look is one place to read and change.
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const soft = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// The only part that differs between variants: the skin of the bar and its two pills.
// "floating" is a white pill with a shadow. "window" is a full-width well strip that sits
// at the top of an app window, so the pills read as raised chips on a gray track.
const skins = {
  floating: {
    root: "relative mx-auto w-fit max-w-full",
    bar: "relative flex items-center gap-0.5 rounded-full bg-card p-1 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] max-w-full sm:p-1.5 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
    hoverPill: "rounded-full bg-foreground/[0.05]",
    activePill: "rounded-full bg-[#F7F7F6] dark:bg-background/60",
  },
  window: {
    root: "relative w-full",
    bar: "relative flex w-full items-center gap-0.5 rounded-[1.25rem] bg-[#F7F7F6] p-1 dark:bg-background/50 sm:p-1.5 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
    hoverPill: "rounded-[0.9rem] bg-foreground/[0.06]",
    activePill: "rounded-[0.9rem] bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
  },
} as const;

export type MenubarVariant = keyof typeof skins;

const styles = {
  // The two pills behind the titles: one follows the pointer, one marks the open menu.
  activePill: "pointer-events-none absolute transition-[left,top,width,height,opacity] duration-700 motion-reduce:transition-none ease-[cubic-bezier(0.22,1,0.36,1)]",
  trigger: cn(
    "relative z-10 inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium whitespace-nowrap outline-none sm:h-9 sm:px-4 sm:text-sm",
    "transition-[color,transform] duration-500 active:scale-[0.98] motion-reduce:transition-none",
    soft,
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60",
  ),
  // The dropdown: a Tray surface with a near-invisible ring.
  panel:
    "w-max min-w-[13rem] max-w-[calc(100vw-1rem)] rounded-[1.75rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] sm:min-w-[15rem]",
  hoverRow: "pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.05] opacity-0",
  // One row of a menu. Icons and shortcuts are separate cells, so each can arrive on its own.
  row: cn(
    "relative z-10 flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-left text-[13px] outline-none sm:py-2 sm:text-sm",
    "transition-colors duration-300 motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring/40",
    "disabled:pointer-events-none disabled:opacity-55",
  ),
  rowTone: "text-foreground",
  rowDanger: "text-destructive",
  icon: "size-4 shrink-0 text-muted-foreground",
  // The small key chip: a well, never outlined.
  kbd: "ml-auto shrink-0 rounded-md bg-[#F7F7F6] px-1.5 py-0.5 font-sans text-[11px] font-medium leading-none text-muted-foreground dark:bg-background/50 max-sm:hidden",
  label: "px-3 pb-1 pt-2 text-xs text-muted-foreground",
  separator: "mx-3 my-1.5 h-px bg-foreground/[0.06]",
};

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ==========================================
// SHARED HELPERS
// ==========================================
type OpenBy = "key" | "pointer";

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as MutableRefObject<T | null>).current = node;
    }
  };
}

/** The focusable rows that belong to this panel, not to a submenu inside it. */
function rowsOf(panel: HTMLElement) {
  return Array.from(panel.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([disabled])')).filter(
    (el) => el.closest("[data-menubar-panel]") === panel,
  );
}

/** Up, Down, Home and End inside a panel. Returns true when it handled the key. */
function moveFocus(e: ReactKeyboardEvent, panel: HTMLElement) {
  const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
  if (!keys.includes(e.key)) return false;
  const rows = rowsOf(panel);
  if (rows.length === 0) return true;
  const at = rows.indexOf(document.activeElement as HTMLElement);
  let next = 0;
  if (e.key === "ArrowDown") next = at < 0 ? 0 : (at + 1) % rows.length;
  else if (e.key === "ArrowUp") next = at < 0 ? rows.length - 1 : (at - 1 + rows.length) % rows.length;
  else if (e.key === "End") next = rows.length - 1;
  rows[next].focus({ preventScroll: true });
  e.preventDefault();
  return true;
}

/** Fades a panel in from a soft blur, then runs its rows in top to bottom. */
function playEnter(panel: HTMLElement, fast: boolean) {
  if (prefersReducedMotion() || typeof panel.animate !== "function") return;
  panel.animate(
    [
      { opacity: 0, transform: "translateY(-8px) scale(0.98)", filter: "blur(8px)" },
      { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0px)" },
    ],
    { duration: fast ? 300 : 420, easing: SOFT },
  );
  arriveIn(panel, fast ? 40 : 90, "", 1.7);
}

/**
 * Keeps a panel mounted while it blurs out, so closing is as soft as opening.
 * Returns whether the panel should be in the tree.
 */
function usePresence(open: boolean, ref: RefObject<HTMLElement | null>) {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  useEffect(() => {
    if (open || !mounted) return;
    const el = ref.current;
    if (!el || typeof el.animate !== "function" || prefersReducedMotion()) {
      setMounted(false);
      return;
    }
    const leave = el.animate(
      [
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        { opacity: 0, transform: "translateY(-4px)", filter: "blur(6px)" },
      ],
      { duration: 160, easing: SOFT, fill: "forwards" },
    );
    leave.onfinish = () => setMounted(false);
    return () => leave.cancel();
  }, [open, mounted, ref]);
  return mounted;
}

// ==========================================
// CONTEXT
// ==========================================
interface MenubarContextType {
  /** The open menu's value, or null. */
  value: string | null;
  setValue: (value: string | null, by?: OpenBy) => void;
  openBy: MutableRefObject<OpenBy>;
  /** True while the bar moves from one open menu to another. */
  switching: MutableRefObject<boolean>;
  rootRef: RefObject<HTMLDivElement | null>;
  barRef: RefObject<HTMLDivElement | null>;
  triggers: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  /** The element every dropdown renders into, under the bar. */
  layer: HTMLElement | null;
  tabStop: string | null;
  setTabStop: (value: string) => void;
  /** Moves to the next or previous menu along the bar. */
  step: (from: string, dir: 1 | -1) => void;
}
const MenubarContext = createContext<MenubarContextType | null>(null);
const useMenubar = () => {
  const ctx = useContext(MenubarContext);
  if (!ctx) throw new Error("Menubar parts must be used within <Menubar>.");
  return ctx;
};

const MenuContext = createContext<{ value: string; triggerId: string; contentId: string } | null>(null);
const useMenu = () => {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("MenubarTrigger and MenubarContent must be used within <MenubarMenu>.");
  return ctx;
};

const SubContext = createContext<{
  open: boolean;
  setOpen: (open: boolean, by?: OpenBy) => void;
  by: OpenBy;
  triggerRef: RefObject<HTMLButtonElement | null>;
  id: string;
} | null>(null);
const useSub = () => {
  const ctx = useContext(SubContext);
  if (!ctx) throw new Error("MenubarSubTrigger and MenubarSubContent must be used within <MenubarSub>.");
  return ctx;
};

const RadioContext = createContext<{ value?: string; onValueChange?: (value: string) => void } | null>(null);

// ==========================================
// 1. ROOT: the bar, with its two sliding pills
// ==========================================
export interface MenubarProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** The open menu's `value`, or null for all closed. Controlled. */
  value?: string | null;
  /** The open menu when uncontrolled. */
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** `floating` is a white pill; `window` is a full-width strip for the top of an app window. */
  variant?: MenubarVariant;
}

export const Menubar = forwardRef<HTMLDivElement, MenubarProps>(
  ({ value: valueProp, defaultValue = null, onValueChange, variant = "floating", className, children, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);
    const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
    const openBy = useRef<OpenBy>("pointer");
    const switching = useRef(false);
    const [layer, setLayer] = useState<HTMLElement | null>(null);
    const [tabStop, setTabStop] = useState<string | null>(null);

    // Which menu is open.
    const [inner, setInner] = useState<string | null>(defaultValue);
    const value = valueProp !== undefined ? valueProp : inner;
    const valueRef = useRef(value);
    valueRef.current = value;
    const setValue = useCallback(
      (next: string | null, by: OpenBy = "pointer") => {
        openBy.current = by;
        switching.current = valueRef.current !== null && next !== null;
        valueRef.current = next;
        setInner(next);
        onValueChange?.(next);
      },
      [onValueChange],
    );

    const step = useCallback(
      (from: string, dir: 1 | -1) => {
        const all = Array.from(barRef.current?.querySelectorAll<HTMLButtonElement>("[data-menubar-trigger]") ?? []);
        if (all.length === 0) return;
        const at = all.findIndex((el) => el.dataset.value === from);
        const next = all[(at + dir + all.length) % all.length];
        next.focus({ preventScroll: true });
        if (valueRef.current !== null && next.dataset.value) setValue(next.dataset.value, "key");
      },
      [setValue],
    );

    // The first trigger is the tab stop until focus moves.
    useEffect(() => {
      const first = barRef.current?.querySelector<HTMLElement>("[data-menubar-trigger]");
      if (first?.dataset.value) setTabStop((current) => current ?? first.dataset.value ?? null);
    }, []);

    // The bar introduces itself once: triggers blur in one after another.
    useEffect(() => {
      const items = Array.from(barRef.current?.querySelectorAll<HTMLElement>("[data-menubar-trigger]") ?? []);
      blurIn(items, 55, 0, 1.7);
    }, []);

    // An outside press closes the open menu.
    useEffect(() => {
      if (value === null) return;
      const onDown = (e: PointerEvent) => {
        if (!rootRef.current?.contains(e.target as Node)) setValue(null);
      };
      document.addEventListener("pointerdown", onDown);
      return () => document.removeEventListener("pointerdown", onDown);
    }, [value, setValue]);

    // The hover pill follows the pointer along the bar.
    const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

    // The active pill rests under the open trigger and slides to the next one.
    const [spot, setSpot] = useState<{ left: number; top: number; width: number; height: number; slide: boolean } | null>(
      null,
    );
    const hadOpen = useRef(false);
    const measure = useCallback(() => {
      const trigger = value !== null ? triggers.current[value] : null;
      if (!trigger) {
        hadOpen.current = false;
        setSpot((s) => (s ? { ...s, slide: false } : s));
        return;
      }
      setSpot({
        left: trigger.offsetLeft,
        top: trigger.offsetTop,
        width: trigger.offsetWidth,
        height: trigger.offsetHeight,
        slide: hadOpen.current,
      });
      hadOpen.current = true;
    }, [value]);
    useIsoLayoutEffect(measure, [measure]);
    useEffect(() => {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }, [measure]);

    const ctx: MenubarContextType = {
      value,
      setValue,
      openBy,
      switching,
      rootRef,
      barRef,
      triggers,
      layer,
      tabStop,
      setTabStop,
      step,
    };

    return (
      <MenubarContext.Provider value={ctx}>
        <div
          ref={mergeRefs(ref, rootRef)}
          className={cn(skins[variant].root, className)}
          {...props}
        >
          <div
            ref={barRef}
            role="menubar"
            aria-orientation="horizontal"
            {...containerProps}
            className={skins[variant].bar}
          >
            <span ref={pillRef} aria-hidden className={cn("pointer-events-none absolute left-0 top-0 opacity-0", skins[variant].hoverPill)} />
            <span
              aria-hidden
              className={cn(styles.activePill, skins[variant].activePill)}
              style={{
                left: spot?.left ?? 0,
                top: spot?.top ?? 0,
                width: spot?.width ?? 0,
                height: spot?.height ?? 0,
                opacity: value !== null && spot ? 1 : 0,
                // The first open fades in where it is; later opens slide.
                transitionProperty: spot?.slide ? undefined : "opacity",
              }}
            />
            {children}
          </div>
          {/* Every dropdown renders here, outside the scrolling bar so it is never clipped. */}
          <div ref={setLayer} className="absolute left-0 top-full z-50 w-full" />
        </div>
      </MenubarContext.Provider>
    );
  },
);
Menubar.displayName = "Menubar";

// ==========================================
// 2. MENU: links one trigger to one panel
// ==========================================
export interface MenubarMenuProps {
  /** Unique id. Names the open menu in `value` and `onValueChange`. */
  value: string;
  children: ReactNode;
}

export function MenubarMenu({ value, children }: MenubarMenuProps) {
  const id = useId();
  return (
    <MenuContext.Provider value={{ value, triggerId: `${id}-trigger`, contentId: `${id}-content` }}>
      {children}
    </MenuContext.Provider>
  );
}

// ==========================================
// 3. TRIGGER
// ==========================================
export const MenubarTrigger = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, children, onClick, onKeyDown, onPointerEnter, onFocus, ...props }, ref) => {
    const root = useMenubar();
    const menu = useMenu();
    const open = root.value === menu.value;

    return (
      <button
        ref={mergeRefs(ref, (node: HTMLButtonElement | null) => {
          root.triggers.current[menu.value] = node;
        })}
        id={menu.triggerId}
        type="button"
        role="menuitem"
        data-pill
        data-menubar-trigger=""
        data-value={menu.value}
        data-state={open ? "open" : "closed"}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menu.contentId : undefined}
        tabIndex={root.tabStop === menu.value ? 0 : -1}
        className={cn(styles.trigger, open ? "text-foreground" : "text-muted-foreground hover:text-foreground", className)}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) root.setValue(open ? null : menu.value, "pointer");
        }}
        onPointerEnter={(e) => {
          onPointerEnter?.(e);
          // Once a menu is open, hovering another trigger switches to it.
          if (e.pointerType !== "touch" && root.value !== null && !open) root.setValue(menu.value, "pointer");
        }}
        onFocus={(e) => {
          onFocus?.(e);
          root.setTabStop(menu.value);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            root.step(menu.value, 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            root.step(menu.value, -1);
          } else if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            root.setValue(menu.value, "key");
          } else if (e.key === "Escape" && open) {
            root.setValue(null);
          }
        }}
        {...props}
      >
        {children}
      </button>
    );
  },
);
MenubarTrigger.displayName = "MenubarTrigger";

// ==========================================
// 4. CONTENT: the dropdown panel
// ==========================================
export interface MenubarContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Which edge of the trigger the panel lines up with. */
  align?: "start" | "end";
}

export const MenubarContent = forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ className, align = "start", children, onKeyDown, ...props }, ref) => {
    const root = useMenubar();
    const menu = useMenu();
    const open = root.value === menu.value;
    const panelRef = useRef<HTMLDivElement>(null);
    const mounted = usePresence(open, panelRef);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

    // Line the panel up under its trigger and keep it inside the screen.
    const place = useCallback(() => {
      const panel = panelRef.current;
      const trigger = root.triggers.current[menu.value];
      const host = root.rootRef.current;
      if (!panel || !trigger || !host) return;
      const h = host.getBoundingClientRect();
      const t = trigger.getBoundingClientRect();
      const scale = host.offsetWidth ? h.width / host.offsetWidth : 1;
      const width = panel.offsetWidth;
      let left = align === "end" ? (t.right - h.left) / scale - width : (t.left - h.left) / scale;
      const min = (8 - h.left) / scale;
      const max = (document.documentElement.clientWidth - 8 - h.left) / scale - width;
      left = Math.max(min, Math.min(left, Math.max(min, max)));
      panel.style.left = `${left}px`;
    }, [align, menu.value, root.rootRef, root.triggers]);

    useIsoLayoutEffect(() => {
      const panel = panelRef.current;
      if (!open || !mounted || !panel) return;
      place();
      playEnter(panel, root.switching.current);
      // Pointer opens focus the panel so the arrow keys work; key opens land on the first row.
      if (root.openBy.current === "key") rowsOf(panel)[0]?.focus({ preventScroll: true });
      else panel.focus({ preventScroll: true });
    }, [open, mounted]);

    useEffect(() => {
      if (!open) return;
      window.addEventListener("resize", place);
      return () => window.removeEventListener("resize", place);
    }, [open, place]);

    // Closing hands focus back to the trigger, unless another menu took over.
    useEffect(() => {
      hide();
      if (open || root.value !== null) return;
      if (panelRef.current?.contains(document.activeElement)) {
        root.triggers.current[menu.value]?.focus({ preventScroll: true });
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    if (!mounted || !root.layer) return null;

    return createPortal(
      <div
        ref={mergeRefs(ref, panelRef)}
        id={menu.contentId}
        role="menu"
        aria-orientation="vertical"
        aria-labelledby={menu.triggerId}
        tabIndex={-1}
        data-menubar-panel=""
        data-state={open ? "open" : "closed"}
        {...containerProps}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          const panel = panelRef.current;
          if (e.defaultPrevented || !panel) return;
          if (moveFocus(e, panel)) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            root.step(menu.value, 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            root.step(menu.value, -1);
          } else if (e.key === "Escape") {
            e.preventDefault();
            root.setValue(null);
            root.triggers.current[menu.value]?.focus({ preventScroll: true });
          } else if (e.key === "Tab") {
            root.setValue(null);
          }
        }}
        className={cn(
          styles.panel,
          "absolute top-2 z-50 origin-top-left outline-none",
          !open && "pointer-events-none",
          className,
        )}
        {...props}
      >
        <span ref={pillRef} aria-hidden className={styles.hoverRow} />
        {children}
      </div>,
      root.layer,
    );
  },
);
MenubarContent.displayName = "MenubarContent";

// ==========================================
// 5. ITEMS
// ==========================================
/** Runs `onSelect`, then closes the menu unless the handler called `event.preventDefault()`. */
function useSelect(onSelect?: (event: Event) => void) {
  const root = useMenubar();
  return () => {
    const event = new Event("menubar.select", { cancelable: true });
    onSelect?.(event);
    if (!event.defaultPrevented) root.setValue(null);
  };
}

interface RowProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Runs on click or Enter. Call `event.preventDefault()` to keep the menu open. */
  onSelect?: (event: Event) => void;
  /** Aligns a row without an icon with rows that have one. */
  inset?: boolean;
  /** The red, destructive tone. */
  destructive?: boolean;
}

export interface MenubarItemProps extends RowProps {
  /** An animated icon at the start of the row. */
  icon?: IconComponent;
  /** A key chip at the end of the row, such as `⌘N`. Hidden under 640 px. */
  shortcut?: string;
}

export const MenubarItem = forwardRef<HTMLButtonElement, MenubarItemProps>(
  ({ className, icon: Icon, shortcut, inset, destructive, onSelect, onClick, disabled, children, ...props }, ref) => {
    const select = useSelect(onSelect);
    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        data-row=""
        data-pill={disabled ? undefined : ""}
        disabled={disabled}
        tabIndex={-1}
        className={cn(styles.row, destructive ? styles.rowDanger : styles.rowTone, inset && !Icon && "pl-9", className)}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) select();
        }}
        {...props}
      >
        {Icon && (
          <span data-arrive="" className="grid shrink-0 place-items-center">
            <Icon className={cn(styles.icon, destructive && "text-destructive")} />
          </span>
        )}
        <span data-arrive="" className="min-w-0 flex-1 truncate">
          {children}
        </span>
        {shortcut && (
          <kbd data-arrive="" className={styles.kbd}>
            {shortcut}
          </kbd>
        )}
      </button>
    );
  },
);
MenubarItem.displayName = "MenubarItem";

export interface MenubarCheckboxItemProps extends Omit<MenubarItemProps, "icon"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const MenubarCheckboxItem = forwardRef<HTMLButtonElement, MenubarCheckboxItemProps>(
  ({ checked: checkedProp, defaultChecked = false, onCheckedChange, onSelect, onClick, className, shortcut, destructive, disabled, children, ...props }, ref) => {
    const [inner, setInner] = useState(defaultChecked);
    const checked = checkedProp ?? inner;
    const select = useSelect(onSelect);
    return (
      <button
        ref={ref}
        type="button"
        role="menuitemcheckbox"
        aria-checked={checked}
        data-row=""
        data-pill={disabled ? undefined : ""}
        disabled={disabled}
        tabIndex={-1}
        className={cn(styles.row, destructive ? styles.rowDanger : styles.rowTone, className)}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          setInner(!checked);
          onCheckedChange?.(!checked);
          select();
        }}
        {...props}
      >
        <span data-arrive="" className="grid size-4 shrink-0 place-items-center">
          {checked && <CheckIcon className="size-4" animated={false} />}
        </span>
        <span data-arrive="" className="min-w-0 flex-1 truncate">
          {children}
        </span>
        {shortcut && (
          <kbd data-arrive="" className={styles.kbd}>
            {shortcut}
          </kbd>
        )}
      </button>
    );
  },
);
MenubarCheckboxItem.displayName = "MenubarCheckboxItem";

export interface MenubarRadioGroupProps extends HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const MenubarRadioGroup = forwardRef<HTMLDivElement, MenubarRadioGroupProps>(
  ({ value: valueProp, defaultValue, onValueChange, ...props }, ref) => {
    const [inner, setInner] = useState(defaultValue);
    const value = valueProp ?? inner;
    return (
      <RadioContext.Provider
        value={{
          value,
          onValueChange: (next) => {
            setInner(next);
            onValueChange?.(next);
          },
        }}
      >
        <div ref={ref} role="group" {...props} />
      </RadioContext.Provider>
    );
  },
);
MenubarRadioGroup.displayName = "MenubarRadioGroup";

export interface MenubarRadioItemProps extends Omit<MenubarItemProps, "icon"> {
  value: string;
}

export const MenubarRadioItem = forwardRef<HTMLButtonElement, MenubarRadioItemProps>(
  ({ value, onSelect, onClick, className, shortcut, destructive, disabled, children, ...props }, ref) => {
    const group = useContext(RadioContext);
    const checked = group?.value === value;
    const select = useSelect(onSelect);
    return (
      <button
        ref={ref}
        type="button"
        role="menuitemradio"
        aria-checked={checked}
        data-row=""
        data-pill={disabled ? undefined : ""}
        disabled={disabled}
        tabIndex={-1}
        className={cn(styles.row, destructive ? styles.rowDanger : styles.rowTone, className)}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          group?.onValueChange?.(value);
          select();
        }}
        {...props}
      >
        <span data-arrive="" className="grid size-4 shrink-0 place-items-center">
          <span
            className={cn(
              "size-1.5 rounded-full bg-foreground transition-[transform,opacity] duration-500 motion-reduce:transition-none",
              soft,
              checked ? "scale-100 opacity-100" : "scale-50 opacity-0",
            )}
          />
        </span>
        <span data-arrive="" className="min-w-0 flex-1 truncate">
          {children}
        </span>
        {shortcut && (
          <kbd data-arrive="" className={styles.kbd}>
            {shortcut}
          </kbd>
        )}
      </button>
    );
  },
);
MenubarRadioItem.displayName = "MenubarRadioItem";

// ==========================================
// 6. LABEL AND SEPARATOR
// ==========================================
/** A small heading over a group of rows. */
export const MenubarLabel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} data-arrive="" className={cn(styles.label, className)} {...props} />,
);
MenubarLabel.displayName = "MenubarLabel";

export const MenubarSeparator = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} role="separator" aria-orientation="horizontal" data-arrive="" className={cn(styles.separator, className)} {...props} />
  ),
);
MenubarSeparator.displayName = "MenubarSeparator";

// ==========================================
// 7. SUBMENU
// ==========================================
/** Wraps a `MenubarSubTrigger` and its `MenubarSubContent`. */
export function MenubarSub({ children }: { children: ReactNode }) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpenState] = useState(false);
  const [by, setBy] = useState<OpenBy>("pointer");
  const setOpen = useCallback((next: boolean, how: OpenBy = "pointer") => {
    window.clearTimeout(timer.current);
    setBy(how);
    setOpenState(next);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <SubContext.Provider value={{ open, setOpen, by, triggerRef, id }}>
      <div
        className="relative"
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") window.clearTimeout(timer.current);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "touch") return;
          timer.current = window.setTimeout(() => setOpenState(false), 140);
        }}
      >
        {children}
      </div>
    </SubContext.Provider>
  );
}

export interface MenubarSubTriggerProps extends Omit<RowProps, "onSelect"> {
  /** An animated icon at the start of the row. */
  icon?: IconComponent;
}

export const MenubarSubTrigger = forwardRef<HTMLButtonElement, MenubarSubTriggerProps>(
  ({ className, icon: Icon, inset, destructive, disabled, onClick, onKeyDown, onPointerEnter, children, ...props }, ref) => {
    const sub = useSub();
    return (
      <button
        ref={mergeRefs(ref, sub.triggerRef)}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={sub.open}
        aria-controls={sub.open ? sub.id : undefined}
        data-row=""
        data-pill={disabled ? undefined : ""}
        disabled={disabled}
        tabIndex={-1}
        className={cn(styles.row, destructive ? styles.rowDanger : styles.rowTone, inset && !Icon && "pl-9", className)}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) sub.setOpen(!sub.open, "pointer");
        }}
        onPointerEnter={(e) => {
          onPointerEnter?.(e);
          if (e.pointerType !== "touch" && !disabled) sub.setOpen(true, "pointer");
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            sub.setOpen(true, "key");
          }
        }}
        {...props}
      >
        {Icon && (
          <span data-arrive="" className="grid shrink-0 place-items-center">
            <Icon className={styles.icon} />
          </span>
        )}
        <span data-arrive="" className="min-w-0 flex-1 truncate">
          {children}
        </span>
        <span data-arrive="" className="ml-auto grid shrink-0 place-items-center">
          <ChevronRightIcon className="size-4 text-muted-foreground" />
        </span>
      </button>
    );
  },
);
MenubarSubTrigger.displayName = "MenubarSubTrigger";

export const MenubarSubContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, onKeyDown, ...props }, ref) => {
    const sub = useSub();
    const wrapRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const mounted = usePresence(sub.open, panelRef);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
    // Flip to the left when the flyout would run off the right edge.
    const [flip, setFlip] = useState(false);

    useIsoLayoutEffect(() => {
      const wrap = wrapRef.current;
      const panel = panelRef.current;
      if (!sub.open || !mounted || !wrap || !panel) return;
      const w = wrap.getBoundingClientRect();
      setFlip(w.right > document.documentElement.clientWidth - 8 && w.left - w.width > 8);
      playEnter(panel, true);
      if (sub.by === "key") rowsOf(panel)[0]?.focus({ preventScroll: true });
    }, [sub.open, mounted]);

    useEffect(() => hide(), [sub.open, hide]);

    if (!mounted) return null;

    return (
      <div
        ref={wrapRef}
        className={cn(
          "absolute -top-1.5 z-10 max-sm:static max-sm:mt-1 max-sm:pl-3",
          flip ? "right-full pr-1.5" : "left-full pl-1.5",
        )}
      >
        <div
          ref={mergeRefs(ref, panelRef)}
          id={sub.id}
          role="menu"
          aria-orientation="vertical"
          tabIndex={-1}
          data-menubar-panel=""
          data-state={sub.open ? "open" : "closed"}
          {...containerProps}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            const panel = panelRef.current;
            if (e.defaultPrevented || !panel) return;
            // A submenu handles its own keys, so the menu around it stays put.
            if (moveFocus(e, panel)) {
              e.stopPropagation();
            } else if (e.key === "ArrowLeft" || e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              sub.setOpen(false);
              sub.triggerRef.current?.focus({ preventScroll: true });
            }
          }}
          className={cn(
            styles.panel,
            "relative origin-top-left outline-none max-sm:min-w-0 max-sm:rounded-2xl max-sm:bg-[#F7F7F6] max-sm:shadow-none max-sm:ring-0 max-sm:dark:bg-background/50",
            !sub.open && "pointer-events-none",
            className,
          )}
          {...props}
        >
          <span ref={pillRef} aria-hidden className={styles.hoverRow} />
          {children}
        </div>
      </div>
    );
  },
);
MenubarSubContent.displayName = "MenubarSubContent";
