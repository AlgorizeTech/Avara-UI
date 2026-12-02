"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { blurIn, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

// ==========================================
// 0. COLOR THEMES
// ==========================================
export type ContextMenuColor =
  | "primary"
  | "indigo"
  | "rose"
  | "emerald"
  | "blue"
  | "zinc"
  | (string & {});

/** The accent a row takes on hover or keyboard focus: its text and its icon. */
const colorThemes: Record<string, string> = {
  primary: "hover:text-primary focus-visible:text-primary",
  indigo: "hover:text-indigo-600 focus-visible:text-indigo-600 dark:hover:text-indigo-400 dark:focus-visible:text-indigo-400",
  rose: "hover:text-rose-600 focus-visible:text-rose-600 dark:hover:text-rose-400 dark:focus-visible:text-rose-400",
  emerald: "hover:text-emerald-600 focus-visible:text-emerald-600 dark:hover:text-emerald-400 dark:focus-visible:text-emerald-400",
  blue: "hover:text-blue-600 focus-visible:text-blue-600 dark:hover:text-blue-400 dark:focus-visible:text-blue-400",
  zinc: "hover:text-zinc-900 focus-visible:text-zinc-900 dark:hover:text-zinc-100 dark:focus-visible:text-zinc-100",
};

function getContextMenuTheme(color?: ContextMenuColor) {
  const c = color || "primary";
  const isCustom = c.startsWith("#") || c.startsWith("rgb") || c.startsWith("hsl");

  if (isCustom) {
    return {
      customVars: { "--ctx-color": c } as React.CSSProperties,
      accent: "hover:text-[var(--ctx-color)] focus-visible:text-[var(--ctx-color)]",
    };
  }

  return { customVars: {} as React.CSSProperties, accent: colorThemes[c] || colorThemes.primary };
}

// ==========================================
// 1. CONTEXT
// ==========================================
interface ContextMenuContextType {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  coords: { x: number; y: number };
  setCoords: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  color: ContextMenuColor;
  triggerRef: React.RefObject<HTMLDivElement | null>;
}

const ContextMenuContext = createContext<ContextMenuContextType | undefined>(undefined);

// ==========================================
// 2. ROOT COMPONENT
// ==========================================
export interface ContextMenuProps {
  children: React.ReactNode;
  color?: ContextMenuColor;
}

export function ContextMenu({ children, color = "primary" }: ContextMenuProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLDivElement | null>(null);

  return (
    <ContextMenuContext.Provider value={{ open, setOpen, coords, setCoords, color, triggerRef }}>
      {children}
    </ContextMenuContext.Provider>
  );
}

// ==========================================
// 3. TRIGGER (Intercepts Right-Click)
// ==========================================
export interface ContextMenuTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function ContextMenuTrigger({ className, style, children, ...props }: ContextMenuTriggerProps) {
  const context = useContext(ContextMenuContext);
  if (!context) throw new Error("ContextMenuTrigger must be used within a ContextMenu");

  const { open, setOpen, setCoords, color, triggerRef } = context;
  const theme = getContextMenuTheme(color);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenuAt = (x: number, y: number) => {
    setCoords({ x, y });
    setOpen(true);
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault(); // Stop the native browser menu
    e.stopPropagation();
    openMenuAt(e.clientX, e.clientY);
  };

  // Long press for mobile touch screens
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      const x = touch.clientX;
      const y = touch.clientY;
      timerRef.current = setTimeout(() => {
        openMenuAt(x, y);
      }, 500); // 500ms long press
    }
  };

  const cancelLongPress = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Also trigger on left click if desired for user convenience
    openMenuAt(e.clientX, e.clientY);
  };

  // Keyboard users open it with the Menu key, Shift+F10, Enter or Space.
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const isOpenKey =
      e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey) || e.key === "Enter" || e.key === " ";
    if (!isOpenKey) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    openMenuAt(rect.left + Math.min(rect.width / 2, 48), rect.top + Math.min(rect.height / 2, 48));
  };

  return (
    <div
      ref={triggerRef}
      tabIndex={0}
      aria-haspopup="menu"
      aria-expanded={open}
      onContextMenu={handleContextMenu}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={cancelLongPress}
      onTouchMove={cancelLongPress}
      style={{ ...theme.customVars, ...style }}
      className={cn(
        "w-full h-full select-none cursor-pointer outline-none transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ==========================================
// 4. CONTENT (Portal Renderer with Collision)
// ==========================================
export type ContextMenuVariant = "default" | "minimal" | "glass";

export interface ContextMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ContextMenuVariant;
}

const FOCUSABLE_ITEMS = '[role="menuitem"]:not([data-disabled])';

export function ContextMenuContent({
  variant = "default",
  className,
  style,
  children,
  ...props
}: ContextMenuContentProps) {
  const context = useContext(ContextMenuContext);
  if (!context) throw new Error("ContextMenuContent must be used within a ContextMenu");

  const { open, setOpen, coords, color, triggerRef } = context;
  const theme = getContextMenuTheme(color);
  const contentRef = useRef<HTMLDivElement>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const [adjustedCoords, setAdjustedCoords] = useState({ x: -9999, y: -9999 });
  const [visible, setVisible] = useState(false);
  // Stays mounted a moment after closing so the menu can blur out.
  const [mounted, setMounted] = useState(false);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  // Resolves the document this menu actually lives in, which is not always the
  // global one — previews portal components into an iframe. Resolving in a
  // callback ref rather than reading a ref during render keeps render pure, and
  // a null target doubles as the "not mounted yet" signal that guards SSR.
  const setAnchor = useCallback((node: HTMLSpanElement | null) => {
    setPortalTarget(node ? node.ownerDocument.body : null);
  }, []);

  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(false), 200);
    return () => clearTimeout(timer);
  }, [open]);

  // Handle Position & Screen Boundaries
  useEffect(() => {
    if (!open || !mounted || !contentRef.current) {
      setVisible(false);
      return;
    }

    const adjustPosition = () => {
      const menu = contentRef.current;
      if (!menu) return;

      // Resolve the window & viewport width the menu lives in (supports iframe rendering).
      const win = menu.ownerDocument.defaultView ?? window;
      const viewportWidth = win.document.documentElement.clientWidth || win.innerWidth;
      const viewportHeight = win.document.documentElement.clientHeight || win.innerHeight;

      // Layout size, so the entrance transform never skews the measurement.
      const width = menu.offsetWidth;
      const height = menu.offsetHeight;
      let x = coords.x;
      let y = coords.y;

      // On small screens, if clicking near the right half or if menu extends near right edge, shift left
      if (x + width > viewportWidth - 16 || (viewportWidth < 640 && x > viewportWidth / 2)) {
        x = Math.max(12, x - width);
        if (x + width > viewportWidth - 12) {
          x = Math.max(12, viewportWidth - width - 16);
        }
      }
      // Prevent opening off the left edge
      if (x < 12) {
        x = 12;
      }

      // Prevent opening off the bottom edge
      if (y + height > viewportHeight - 16) {
        y = Math.max(12, viewportHeight - height - 16);
      }
      // Prevent opening off the top edge
      if (y < 12) {
        y = 12;
      }

      setAdjustedCoords({ x, y });
      setVisible(true); // Fade in after coords are fixed to prevent flicker
    };

    // Minor delay to let DOM render and measure dimensions
    const timer = setTimeout(adjustPosition, 0);
    return () => clearTimeout(timer);
  }, [open, mounted, coords]);

  // Once placed: the rows blur in top to bottom, and focus moves into the menu.
  useEffect(() => {
    const menu = contentRef.current;
    if (!visible || !menu) return;
    blurIn(Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"], [data-ctx-label]')), 40, 100, 1.7);
    menu.focus({ preventScroll: true });
  }, [visible]);

  // On close the sliding highlight resets, and focus returns to the trigger if it was in the menu.
  useEffect(() => {
    if (open) return;
    hide();
    const menu = contentRef.current;
    if (menu && menu.contains(menu.ownerDocument.activeElement)) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [open, hide, triggerRef]);

  // Handle Outside Click, Scroll, & Escape
  useEffect(() => {
    if (!open) return;

    const handleInteractOutside = (e: MouseEvent | TouchEvent) => {
      if (contentRef.current && !contentRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const handleScroll = (e: Event) => {
      // Scrolling inside the menu itself must not dismiss it.
      if (contentRef.current && e.target instanceof Node && contentRef.current.contains(e.target)) return;
      setOpen(false); // Typically scrolling dismisses a context menu
    };

    // Listen on the document/window the menu actually lives in (supports iframe rendering).
    const doc = contentRef.current?.ownerDocument ?? document;
    const win = doc.defaultView ?? window;

    doc.addEventListener("mousedown", handleInteractOutside);
    doc.addEventListener("touchstart", handleInteractOutside);
    doc.addEventListener("keydown", handleEscape);
    win.addEventListener("scroll", handleScroll, true);

    return () => {
      doc.removeEventListener("mousedown", handleInteractOutside);
      doc.removeEventListener("touchstart", handleInteractOutside);
      doc.removeEventListener("keydown", handleEscape);
      win.removeEventListener("scroll", handleScroll, true);
    };
  }, [open, setOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const menu = contentRef.current;
    if (!menu) return;
    const items = Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE_ITEMS));
    const current = items.indexOf(menu.ownerDocument.activeElement as HTMLElement);

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        items[(current + 1) % items.length]?.focus();
        break;
      case "ArrowUp":
        e.preventDefault();
        items[current <= 0 ? items.length - 1 : current - 1]?.focus();
        break;
      case "Home":
        e.preventDefault();
        items[0]?.focus();
        break;
      case "End":
        e.preventDefault();
        items[items.length - 1]?.focus();
        break;
      case "Enter":
      case " ":
        if (current >= 0) {
          e.preventDefault();
          items[current].click();
        }
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  // Surfaces: the card is lit by shadow and tone, never a stroke. The ring is the
  // near-invisible well colour that keeps the edge crisp on pure-white grounds.
  const variantClasses: Record<ContextMenuVariant, string> = {
    default:
      "bg-card text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    minimal:
      "bg-card text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
    glass:
      "bg-card/70 text-card-foreground backdrop-blur-xl ring-1 ring-foreground/[0.06] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
  };

  if (!portalTarget || !mounted) {
    return <span ref={setAnchor} className="hidden" style={{ display: "none" }} aria-hidden="true" />;
  }

  return (
    <>
      <span ref={setAnchor} className="hidden" style={{ display: "none" }} aria-hidden="true" />
      {createPortal(
        <div
          ref={contentRef}
          role="menu"
          aria-orientation="vertical"
          tabIndex={-1}
          {...props}
          {...containerProps}
          onKeyDown={(e) => {
            props.onKeyDown?.(e);
            if (!e.defaultPrevented) handleKeyDown(e);
          }}
          style={{
            top: adjustedCoords.y,
            left: adjustedCoords.x,
            opacity: visible ? 1 : 0,
            // Enters from a blur and 8px down; leaves to a shorter blur. Nothing rests on a filter.
            transform: visible ? undefined : "translateY(8px) scale(0.97)",
            filter: visible ? undefined : "blur(6px)",
            transformOrigin: "top left",
            transitionDuration: visible ? "400ms" : "160ms",
            ...theme.customVars,
            ...style,
          }}
          className={cn(
            "fixed z-[9999] w-48 sm:w-60 max-w-[calc(100vw-24px)] max-h-[calc(100vh-24px)] overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-[1.25rem] p-1.5 text-sm outline-none",
            "transition-[opacity,transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            !open && "pointer-events-none",
            variantClasses[variant],
            className
          )}
          onClick={(e) => {
            e.stopPropagation();
            props.onClick?.(e);
          }}
          onContextMenu={(e) => e.preventDefault()} // Prevent nesting native menus
        >
          {/* The one highlight that slides to the row under the pointer or focus. */}
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-[0.875rem] bg-foreground/[0.06] opacity-0"
          />
          {children}
        </div>,
        portalTarget
      )}
    </>
  );
}

// ==========================================
// 5. SUB-COMPONENTS
// ==========================================
export interface ContextMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
  disabled?: boolean;
  /** Marks a destructive action such as Delete: the row stays in the destructive colour. */
  destructive?: boolean;
}

export function ContextMenuItem({
  className,
  inset,
  disabled,
  destructive,
  onClick,
  children,
  ...props
}: ContextMenuItemProps) {
  const context = useContext(ContextMenuContext);
  const theme = getContextMenuTheme(context?.color);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    onClick?.(e);
    context?.setOpen(false); // Close menu after clicking an item
  };

  return (
    <div
      role="menuitem"
      data-pill=""
      tabIndex={disabled ? undefined : -1}
      aria-disabled={disabled || undefined}
      onClick={handleClick}
      data-disabled={disabled ? "true" : undefined}
      className={cn(
        "group relative z-10 flex cursor-default select-none items-center gap-2.5 rounded-[0.875rem] px-2.5 py-2 text-sm font-medium outline-none transition-colors duration-300",
        "[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg]:transition-colors [&>svg]:duration-300",
        "hover:[&>svg]:text-current focus-visible:[&>svg]:text-current",
        inset && "pl-9",
        disabled
          ? "pointer-events-none cursor-not-allowed text-foreground opacity-55"
          : destructive
            ? "text-destructive [&>svg]:text-destructive/70 hover:[&>svg]:text-destructive"
            : cn("text-foreground", theme.accent),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function ContextMenuSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cn("mx-2.5 my-1.5 h-px bg-foreground/[0.06]", className)} {...props} />;
}

export function ContextMenuShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "ml-auto rounded-md bg-[#F7F7F6] px-1.5 py-1 text-[11px] font-medium leading-none text-muted-foreground dark:bg-background/50",
        className
      )}
      {...props}
    />
  );
}

export function ContextMenuLabel({ className, inset, ...props }: React.HTMLAttributes<HTMLDivElement> & { inset?: boolean }) {
  return (
    <div
      data-ctx-label=""
      className={cn("px-2.5 pb-1 pt-2 text-xs text-muted-foreground", inset && "pl-9", className)}
      {...props}
    />
  );
}
