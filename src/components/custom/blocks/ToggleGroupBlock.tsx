"use client";

import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { getThemeStyles, type ToggleGroupAccent } from "./toggle-group-theme";

// ==========================================
// TYPES
// ==========================================
export type ToggleGroupColor =
  | "primary"
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | (string & {});
/**
 * The skin of the group, never its structure:
 *  - `segmented` a well track with one card pill that glides to the choice (the house tab look)
 *  - `solid`     the same track, with an accent-filled pill
 *  - `chips`     separate soft chips with a gap, no track; the pressed chip takes a tint
 */
export type ToggleGroupVariant = "segmented" | "solid" | "chips";
export type ToggleGroupSize = "sm" | "md" | "lg";
export type ToggleGroupType = "single" | "multiple";

// ==========================================
// STYLE TABLES
// ==========================================
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const PILL_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

// Inside a `soft` table the track takes the table's own well (`--tbl-well`).
const TRACK =
  "bg-[var(--tbl-well,#F7F7F6)] dark:bg-[var(--tbl-well,color-mix(in_oklab,var(--background)_50%,transparent))]";

const tracks: Record<ToggleGroupVariant, string> = {
  segmented: cn("rounded-full p-1", TRACK),
  solid: cn("rounded-full p-1", TRACK),
  chips: "flex-wrap gap-1.5 sm:gap-2",
};

const trackHeights: Record<ToggleGroupSize, string> = {
  sm: "h-9",
  md: "h-10",
  lg: "h-12",
};

const itemSizes: Record<ToggleGroupSize, string> = {
  sm: "px-2.5 text-xs",
  md: "px-3 text-xs sm:px-4 sm:text-sm",
  lg: "px-3.5 text-sm sm:px-5",
};

const chipHeights: Record<ToggleGroupSize, string> = {
  sm: "h-8",
  md: "h-9",
  lg: "h-11",
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ==========================================
// CONTEXT
// ==========================================
interface ToggleGroupContextProps {
  type: ToggleGroupType;
  isPressed: (value: string) => boolean;
  select: (value: string) => void;
  variant: ToggleGroupVariant;
  size: ToggleGroupSize;
  disabled: boolean;
  accent: ToggleGroupAccent;
  /** The sliding pill is placed, so items drop their own pressed background. */
  pillReady: boolean;
  /** A single-choice track: one pill slides to the pressed item. */
  sliding: boolean;
  /** Something is chosen, so only that radio is in the tab order. */
  anyPressed: boolean;
}

const ToggleGroupContext = createContext<ToggleGroupContextProps | null>(null);

function useToggleGroup() {
  const ctx = useContext(ToggleGroupContext);
  if (!ctx) throw new Error("ToggleGroupItem must be used within a ToggleGroup");
  return ctx;
}

// ==========================================
// GROUP
// ==========================================
interface ToggleGroupBaseProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  variant?: ToggleGroupVariant;
  color?: ToggleGroupColor;
  size?: ToggleGroupSize;
  disabled?: boolean;
  /** Single only: let a click on the pressed item clear the choice (value `""`). */
  deselectable?: boolean;
  /** Blur the items in one by one when the group first mounts. */
  intro?: boolean;
}

export interface ToggleGroupSingleProps extends ToggleGroupBaseProps {
  type?: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export interface ToggleGroupMultipleProps extends ToggleGroupBaseProps {
  type: "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

/** Discriminated on `type`: a single group hands you a `string`, a multiple group a `string[]`. */
export type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

type ToggleGroupImplProps = ToggleGroupBaseProps & {
  type?: ToggleGroupType;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
};

interface PillBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

const ToggleGroupImpl = forwardRef<HTMLDivElement, ToggleGroupImplProps>(
  (
    {
      type = "single",
      value: controlledValue,
      defaultValue,
      onValueChange,
      variant = "segmented",
      color = "primary",
      size = "md",
      disabled = false,
      deselectable = false,
      intro = true,
      className,
      children,
      onKeyDown,
      style: styleProp,
      ...props
    },
    ref,
  ) => {
    const isMultiple = type === "multiple";
    const isControlled = controlledValue !== undefined;
    const [inner, setInner] = useState<string | string[]>(
      defaultValue ?? (isMultiple ? [] : ""),
    );
    const raw = isControlled ? controlledValue : inner;
    const current = isMultiple
      ? Array.isArray(raw)
        ? raw
        : []
      : Array.isArray(raw)
        ? (raw[0] ?? "")
        : raw;

    const isPressed = useCallback(
      (v: string) => (Array.isArray(current) ? current.includes(v) : current === v),
      [current],
    );

    const commit = (next: string | string[]) => {
      if (!isControlled) setInner(next);
      onValueChange?.(next);
    };

    const select = (v: string) => {
      if (isMultiple) {
        const list = current as string[];
        commit(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
      } else if (current === v) {
        if (deselectable) commit("");
      } else {
        commit(v);
      }
    };

    const { theme: accent, style: themeStyle } = getThemeStyles(color);
    const sliding = !isMultiple && variant !== "chips";
    const track = variant !== "chips";

    const rootRef = useRef<HTMLDivElement | null>(null);
    const setRefs = (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    };

    // ----- sliding pill: measure the pressed item, glide to it -----
    const activePillRef = useRef<HTMLSpanElement>(null);
    const [box, setBox] = useState<PillBox | null>(null);
    const [glide, setGlide] = useState(false);
    const lastValue = useRef<string | null>(null);

    const measure = useCallback(() => {
      const root = rootRef.current;
      if (!root || !sliding || typeof current !== "string" || current === "") {
        setBox((b) => (b === null ? b : null));
        return;
      }
      const el = Array.from(root.querySelectorAll<HTMLElement>("[data-value]")).find(
        (n) => n.dataset.value === current,
      );
      if (!el) {
        setBox((b) => (b === null ? b : null));
        return;
      }
      const next = {
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      };
      setBox((b) =>
        b && b.left === next.left && b.top === next.top && b.width === next.width && b.height === next.height
          ? b
          : next,
      );
    }, [sliding, current]);

    // Runs after every render: children can change width without the value changing.
    useIsomorphicLayoutEffect(() => {
      measure();
    });

    useEffect(() => {
      const root = rootRef.current;
      if (!root || !sliding) return;
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
      ro?.observe(root);
      Array.from(root.children).forEach((c) => ro?.observe(c));
      window.addEventListener("resize", measure);
      void document.fonts?.ready.then(measure);
      return () => {
        ro?.disconnect();
        window.removeEventListener("resize", measure);
      };
    }, [sliding, measure, children]);

    // Switch the glide on one frame after the first placement, so the pill
    // appears in place instead of flying in from the corner.
    useEffect(() => {
      if (!box || glide) return;
      const id = requestAnimationFrame(() => setGlide(true));
      return () => cancelAnimationFrame(id);
    }, [box, glide]);

    // Soft motion blur while the pill is in flight.
    useEffect(() => {
      const pill = activePillRef.current;
      const key = typeof current === "string" ? current : null;
      if (pill && glide && lastValue.current !== null && key !== lastValue.current && !prefersReducedMotion()) {
        pill.animate(
          [{ filter: "blur(0px)" }, { filter: "blur(3px)", offset: 0.4 }, { filter: "blur(0px)" }],
          { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
      lastValue.current = key;
    }, [current, glide]);

    // ----- hover pill (separate from the pressed pill, sits underneath it) -----
    const { containerProps, pillRef: hoverRef } = useHoverPill<HTMLDivElement>();

    // ----- first load: items blur and scale in one by one -----
    useEffect(() => {
      const root = rootRef.current;
      if (!intro || !root || prefersReducedMotion()) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>("[data-value]"));
      const anims = items.map((el, i) =>
        el.animate(
          [
            { opacity: 0, filter: "blur(6px)", transform: "scale(0.86)" },
            { opacity: 1, filter: "blur(0px)", transform: "scale(1)" },
          ],
          { duration: 330, delay: i * 32, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        ),
      );
      return () => anims.forEach((a) => a.cancel());
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ----- keyboard: arrows move (and, in a single group, choose) -----
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
      if (!keys.includes(e.key)) return;
      const items = Array.from(
        rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-value]:not(:disabled)") ?? [],
      );
      if (!items.length) return;
      const at = items.indexOf(document.activeElement as HTMLButtonElement);
      if (at < 0) return;
      e.preventDefault();
      let next = at;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (at + 1) % items.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (at - 1 + items.length) % items.length;
      else if (e.key === "Home") next = 0;
      else next = items.length - 1;
      items[next].focus();
      if (!isMultiple) items[next].click();
    };

    const pillTint =
      variant === "solid" ? cn(accent.bg, "shadow-[0_6px_14px_-6px_rgba(0,0,0,0.3)]") : cn("bg-card", PILL_SHADOW);

    return (
      <ToggleGroupContext.Provider
        value={{
          type,
          isPressed,
          select,
          variant,
          size,
          disabled,
          accent,
          pillReady: sliding && box !== null,
          sliding,
          anyPressed: Array.isArray(current) ? current.length > 0 : current !== "",
        }}
      >
        <div
          ref={setRefs}
          role={isMultiple ? "group" : "radiogroup"}
          aria-disabled={disabled || undefined}
          style={{ ...themeStyle, ...styleProp }}
          onKeyDown={handleKeyDown}
          {...(track ? containerProps : {})}
          className={cn(
            "relative inline-flex max-w-full items-center",
            track &&
              "[overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            tracks[variant],
            track && trackHeights[size],
            className,
          )}
          {...props}
        >
          {track && (
            <span
              ref={hoverRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
            />
          )}
          {sliding && (
            <span
              ref={activePillRef}
              aria-hidden
              className={cn(
                "pointer-events-none absolute rounded-full",
                pillTint,
                glide &&
                  cn("transition-[left,top,width,height] duration-700 motion-reduce:transition-none", EASE),
              )}
              style={{
                left: box?.left ?? 0,
                top: box?.top ?? 0,
                width: box?.width ?? 0,
                height: box?.height ?? 0,
                opacity: box ? 1 : 0,
              }}
            />
          )}
          {children}
        </div>
      </ToggleGroupContext.Provider>
    );
  },
);
ToggleGroupImpl.displayName = "ToggleGroup";

export const ToggleGroup = ToggleGroupImpl as React.ForwardRefExoticComponent<
  ToggleGroupProps & React.RefAttributes<HTMLDivElement>
>;

// ==========================================
// ITEM
// ==========================================
export interface ToggleGroupItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const ToggleGroupItem = forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ value, disabled: itemDisabled, className, children, onClick, ...props }, ref) => {
    const g = useToggleGroup();
    const pressed = g.isPressed(value);
    const disabled = g.disabled || itemDisabled;
    const single = g.type === "single";
    const track = g.variant !== "chips";

    // Items only paint a background when there is no sliding pill to do it
    // (multiple choice, chips, or before the pill is first measured).
    const ownBg = pressed && !(g.sliding && g.pillReady);

    const pressedText =
      g.variant === "solid"
        ? g.accent.fg
        : g.variant === "chips"
          ? ""
          : "text-foreground";

    const pressedBg =
      g.variant === "segmented"
        ? cn("bg-card", PILL_SHADOW)
        : g.variant === "solid"
          ? cn(g.accent.bg, "shadow-[0_6px_14px_-6px_rgba(0,0,0,0.3)]")
          : g.accent.tint;

    // Unpressed is a quiet well for chips and transparent on a track.
    const idle =
      g.variant === "chips"
        ? cn(WELL, WELL_HOVER, "text-muted-foreground hover:text-foreground")
        : "text-muted-foreground hover:text-foreground";

    return (
      <button
        ref={ref}
        type="button"
        role={single ? "radio" : undefined}
        aria-checked={single ? pressed : undefined}
        aria-pressed={single ? undefined : pressed}
        tabIndex={single ? (pressed || !g.anyPressed ? 0 : -1) : undefined}
        data-value={value}
        data-state={pressed ? "on" : "off"}
        data-pill={track ? "" : undefined}
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) g.select(value);
        }}
        className={cn(
          "relative z-10 inline-flex h-full min-w-0 shrink-0 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium outline-none sm:gap-2",
          "transition-[color,background-color,box-shadow,transform] duration-500 motion-reduce:transition-none active:scale-[0.98]",
          EASE,
          "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50",
          "disabled:pointer-events-none disabled:opacity-55",
          // Logos and icons sit quiet until their item is pressed.
          "[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:transition-[opacity,filter,transform] [&>svg]:duration-500 [&>svg]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[state=off]:[&>svg]:opacity-60 data-[state=off]:[&>svg]:grayscale sm:[&>svg]:size-[1.125rem]",
          itemSizes[g.size],
          g.variant === "chips" && chipHeights[g.size],
          ownBg ? cn(pressedBg, pressedText) : pressed ? pressedText : idle,
          // A chip that is pressed keeps its own text colour from the tint.
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
ToggleGroupItem.displayName = "ToggleGroupItem";
