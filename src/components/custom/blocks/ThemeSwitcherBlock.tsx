"use client";

import { cn } from "@/lib/utils";
import { blurIn, prefersReducedMotion, useHoverPill } from "@/lib/animate";
import {
  CheckIcon,
  ChevronDownIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
} from "@/components/custom/ui/animated-icons";
import { useTheme } from "next-themes";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";

/**
 * False while server-rendering and during hydration, true afterwards — without
 * the extra render an effect-flipped useState costs.
 */
const subscribeToNothing = () => () => {};
const useIsMounted = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

// ==========================================
// CIRCULAR REVEAL
// The new theme grows out of the control as a circle, using the View
// Transitions API. Everything it needs lives here — the rules below go into
// <head> the first time a switcher mounts — so an installed copy works
// without touching globals.css.
// ==========================================
const REVEAL_STYLE_ID = "theme-switcher-reveal";
const REVEAL_CSS = `
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-old(root) { z-index: 1; }
::view-transition-new(root) { z-index: 9999; }
/* No CSS transitions while the reveal runs, or colours fade twice. */
html.theme-transitioning *,
html.theme-transitioning *::before,
html.theme-transitioning *::after {
  transition: none !important;
}
`;

function ensureRevealStyles() {
  if (typeof document === "undefined" || document.getElementById(REVEAL_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = REVEAL_STYLE_ID;
  style.textContent = REVEAL_CSS;
  document.head.appendChild(style);
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

/**
 * Applies `apply` behind a circle that grows from the centre of `origin` to
 * the far corner of the viewport. Falls back to a plain switch when the
 * browser has no View Transitions API or the user prefers reduced motion.
 */
function revealFrom(origin: Element, apply: () => void, duration: number) {
  const doc = document as ViewTransitionDocument;
  if (
    !doc.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    apply();
    return;
  }

  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const root = document.documentElement;
  const done = () => root.classList.remove("theme-transitioning");
  // Belt and braces: never leave transitions disabled if `finished` is slow.
  window.setTimeout(done, duration + 250);

  const transition = doc.startViewTransition(() => {
    root.classList.add("theme-transitioning");
    // Flush so the new theme class is on <html> before the snapshot is taken.
    flushSync(apply);
  });

  transition.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`,
        ],
      },
      { duration, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    );
  });
  transition.finished.then(done, done);
}


// ==========================================
// MOTION
// Everything below runs on the Web Animations API rather than CSS
// transitions: the reveal above switches every transition off while it runs
// (`html.theme-transitioning`), and a theme change is exactly when these move.
// ==========================================
const POWER3_OUT =
  "linear(0, .1268, .2412, .3439, .4358, .5177, .5904, .6545, .7108, .7599, .8025, .8391, .8704, .8969, .9191, .9375, .9526, .9647, .9744, .9819, .9877, .9919, .9949, .997, .9984, .9992, .9997, .9999, 1, 1, 1)";
const BACK_OUT_2 =
  "linear(0, .159, .3031, .433, .5493, .6528, .744, .8237, .8924, .951, 1, 1.0401, 1.072, 1.0963, 1.1138, 1.125, 1.1307, 1.1314, 1.128, 1.121, 1.1111, 1.099, 1.0853, 1.0708, 1.056, 1.0417, 1.0284, 1.017, 1.008, 1.0021, 1)";
// power2.in / power2.out; back to back they make power2.inOut exactly.
const POWER2_IN = "cubic-bezier(0.3333, 0, 0.6667, 0)";
const POWER2_OUT = "cubic-bezier(0.3333, 1, 0.6667, 1)";

export type ThemeVariant = "icon" | "day-night" | "cards" | "pill" | "dropdown";

export interface ThemeSwitcherProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ThemeVariant;
  /** Grow the new theme out of the control as a circle. Off = instant switch. */
  reveal?: boolean;
  /** Length of the reveal, in ms. */
  revealDuration?: number;
  /**
   * Replace how a picked theme is applied. By default the switcher reveals
   * and calls next-themes' setTheme; pass this to do it yourself — persist it
   * first, or hand the switch to a parent document. Gets the theme and the
   * element that was clicked, for the reveal origin.
   */
  applyTheme?: (theme: string, origin: Element | null) => void;
}

// ==========================================
// SKINS
// One place for the look of every variant: surfaces are lit by shadow and
// tone, never outlined.
// ==========================================
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SURFACE =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY =
  "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const THUMB_PILL =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const FOCUS = "outline-ring outline-offset-2 focus-visible:outline-2";

/** Same box as the real control, so nothing shifts when it mounts. */
const PLACEHOLDER: Record<ThemeVariant, string> = {
  icon: "size-10 rounded-full",
  pill: "h-10 w-[104px] rounded-full",
  dropdown: "h-10 w-[116px] rounded-full",
  "day-night": "h-10 w-[84px] rounded-full",
  cards: "h-[52px] w-[236px] rounded-2xl",
};

const MODES = {
  light: { label: "Light", icon: SunIcon },
  dark: { label: "Dark", icon: MoonIcon },
  system: { label: "System", icon: MonitorIcon },
} as const;
type ModeId = keyof typeof MODES;

// ==========================================
// SHARED MOTION
// ==========================================

/** The first-load intro: every `[data-arrive]` blurs in, one after another. */
function useArrive(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-arrive]")), 55, 0, 1.7);
  }, [ref]);
}

/** One glyph focuses in while the other blurs out. */
function swapGlyphs(enter: HTMLElement | null, leave: HTMLElement | null) {
  if (prefersReducedMotion()) return;
  enter?.animate(
    [
      { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
      { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
    ],
    { duration: 500, easing: POWER3_OUT },
  );
  leave?.animate(
    [
      { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
      { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
    ],
    { duration: 300, easing: POWER2_IN },
  );
}

/**
 * Fade to `to` from wherever the element is now (mid-fade included). React has
 * already written the end value inline, so the start is read before cancelling.
 */
function fadeTo(el: HTMLElement | null, to: number, duration = 600) {
  if (!el || prefersReducedMotion()) return;
  const running = el.getAnimations().length > 0;
  const from = running ? getComputedStyle(el).opacity : String(1 - to);
  el.getAnimations().forEach((a) => a.cancel());
  el.animate([{ opacity: from }, { opacity: to }], { duration, easing: POWER3_OUT });
}

/**
 * One indicator that glides to the active item in 700 ms. It slides on the Web
 * Animations API, not a CSS transition, because the reveal switches every CSS
 * transition off at exactly the moment this moves. `pad` grows it past the item.
 */
function useSlider(active: number, pad = 0) {
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const slideRef = useRef<Animation | null>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const item = itemsRef.current[active];
    const indicator = indicatorRef.current;
    if (!item || !indicator) return;
    const now = getComputedStyle(indicator);
    const from = { transform: now.transform, width: now.width };
    const to = {
      transform: `translateX(${item.offsetLeft - pad}px)`,
      width: `${item.offsetWidth + pad * 2}px`,
    };
    slideRef.current?.cancel();
    indicator.style.transform = to.transform;
    indicator.style.width = to.width;
    // First placement and reduced motion: sit on the item, no travel.
    if (!placed.current || prefersReducedMotion()) {
      placed.current = true;
      return;
    }
    slideRef.current = indicator.animate([from, to], { duration: 700, easing: SOFT });
  }, [active, pad]);

  return { indicatorRef, itemsRef };
}

/** Arrow keys move a radio group's selection (and focus) to its neighbour. */
function arrowKeys(
  e: React.KeyboardEvent,
  items: (HTMLElement | null)[],
  index: number,
) {
  const last = items.length - 1;
  const next =
    e.key === "ArrowRight" || e.key === "ArrowDown"
      ? (index + 1) % (last + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp"
        ? (index + last) % (last + 1)
        : -1;
  if (next < 0) return;
  e.preventDefault();
  items[next]?.focus();
  items[next]?.click();
}

/** What every switcher variant is handed by ThemeSwitcher. */
interface ThemeSwitcherVariantProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** The selected theme: light | dark | system. */
  theme?: string;
  /** What "system" actually resolved to: light | dark. */
  resolvedTheme?: string;
  /** Pass the clicked element as `origin` so the reveal grows from it. */
  setTheme: (theme: string, origin?: Element | null) => void;
}

// ==========================================
// VARIANT: PILL (Segmented Control)
// ==========================================
const PILL_ORDER: ModeId[] = ["light", "system", "dark"];

const ThemeSwitcherPill = React.forwardRef<HTMLDivElement, ThemeSwitcherVariantProps>(
  ({ theme, resolvedTheme: _resolved, setTheme, className, ...props }, ref) => {
    const trackRef = useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => trackRef.current as HTMLDivElement);

    const active = PILL_ORDER.findIndex((id) => id === theme);
    const { indicatorRef, itemsRef } = useSlider(active);
    const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
    useArrive(trackRef);

    return (
      <div
        ref={trackRef}
        role="radiogroup"
        aria-label="Theme"
        {...props}
        {...containerProps}
        className={cn(
          "relative flex w-max items-center rounded-full p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)]",
          WELL,
          className,
        )}
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        <span
          ref={indicatorRef}
          aria-hidden
          className={cn("pointer-events-none absolute inset-y-1 left-0 rounded-full", THUMB_PILL)}
        />
        {PILL_ORDER.map((id, i) => {
          const { label, icon: Icon } = MODES[id];
          const isActive = i === active;
          return (
            <button
              key={id}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={`${label} theme`}
              title={label}
              tabIndex={(active < 0 ? i === 0 : isActive) ? 0 : -1}
              data-pill
              onClick={(e) => setTheme(id, e.currentTarget)}
              onKeyDown={(e) => arrowKeys(e, itemsRef.current, i)}
              className={cn(
                "relative z-10 grid size-8 place-items-center rounded-full transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                FOCUS,
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-4" data-arrive="" />
            </button>
          );
        })}
      </div>
    );
  },
);
ThemeSwitcherPill.displayName = "ThemeSwitcherPill";

// ==========================================
// VARIANT: ICON (Simple Toggle)
// ==========================================
const ThemeSwitcherIcon = React.forwardRef<HTMLDivElement, ThemeSwitcherVariantProps>(
  ({ theme: _theme, resolvedTheme, setTheme, className, ...props }, ref) => {
    const iconRef = useRef<HTMLDivElement>(null);
    const spinRef = useRef<Animation | null>(null);
    const sunRef = useRef<HTMLSpanElement>(null);
    const moonRef = useRef<HTMLSpanElement>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    useArrive(rootRef);

    const isDark = resolvedTheme === "dark";

    // Both glyphs stay mounted; the new one focuses in as the old one blurs out.
    const shown = useRef(isDark);
    useLayoutEffect(() => {
      if (shown.current === isDark) return;
      shown.current = isDark;
      swapGlyphs(isDark ? moonRef.current : sunRef.current, isDark ? sunRef.current : moonRef.current);
    }, [isDark]);

    const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
      // Spin: a half turn while shrinking to 0.8, then back (0.15s each way,
      // power2.inOut). A click mid-spin picks up from the current angle and
      // still comes to rest upright.
      const icon = iconRef.current;
      if (icon) {
        const now = getComputedStyle(icon);
        const angle = parseFloat(now.rotate) || 0;
        const size = parseFloat(now.scale);
        const scale = Number.isNaN(size) ? 1 : size;
        spinRef.current?.cancel();
        spinRef.current = icon.animate(
          [
            { rotate: `${angle}deg`, scale, easing: POWER2_IN },
            {
              rotate: `${(angle + 180) / 2}deg`,
              scale: (scale + 0.8) / 2,
              easing: POWER2_OUT,
            },
            { rotate: "180deg", scale: 0.8, easing: POWER2_IN },
            { rotate: "90deg", scale: 0.9, easing: POWER2_OUT },
            { rotate: "0deg", scale: 1 },
          ],
          { duration: 300 },
        );
      }

      setTheme(isDark ? "light" : "dark", e.currentTarget);
    };

    return (
      <div ref={rootRef} className={cn("w-max", className)} {...props}>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          data-arrive=""
          className={cn(
            "grid size-10 place-items-center rounded-full text-foreground transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_16px_32px_-14px_rgba(0,0,0,0.24)] active:scale-[0.98]",
            SURFACE,
            FOCUS,
          )}
        >
          <div ref={iconRef} className="relative grid size-full place-items-center">
            <span
              ref={sunRef}
              className="absolute inset-0 grid place-items-center"
              style={{ opacity: isDark ? 0 : 1 }}
            >
              <SunIcon className="size-[18px]" />
            </span>
            <span
              ref={moonRef}
              className="absolute inset-0 grid place-items-center"
              style={{ opacity: isDark ? 1 : 0 }}
            >
              <MoonIcon className="size-[18px]" />
            </span>
          </div>
        </button>
      </div>
    );
  },
);
ThemeSwitcherIcon.displayName = "ThemeSwitcherIcon";

// ==========================================
// VARIANT: DROPDOWN (Click to open menu)
// ==========================================
const DROPDOWN_ORDER: ModeId[] = ["light", "dark", "system"];

const ThemeSwitcherDropdown = React.forwardRef<HTMLDivElement, ThemeSwitcherVariantProps>(
  ({ theme, resolvedTheme, setTheme, className, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    // Whether the menu is displayed at all: true while open and while the
    // close animation plays, then false (display: none).
    const [menuShown, setMenuShown] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
    const menuMotionRef = useRef<Animation | null>(null);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
    useArrive(containerRef);

    // Opening displays the menu in the same render, so the entrance can start
    // from its first frame.
    const [prevOpen, setPrevOpen] = useState(isOpen);
    if (prevOpen !== isOpen) {
      setPrevOpen(isOpen);
      if (isOpen) setMenuShown(true);
    }

    React.useImperativeHandle(
      ref,
      () => containerRef.current as HTMLDivElement,
    );

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Open: 0.2s back.out(2) from 10px up at 95%. Close: 0.15s power2.in to
    // 5px up at 95% from wherever it is, then display: none. The animated
    // `transform` composes with the menu's own centring `translate` class
    // instead of replacing it.
    useLayoutEffect(() => {
      const menu = menuRef.current;
      if (!menu || !menuShown) return;
      if (isOpen) {
        menuMotionRef.current?.cancel();
        menuMotionRef.current = menu.animate(
          [
            { opacity: 0, transform: "translateY(-10px) scale(0.95)" },
            { opacity: 1, transform: "translateY(0px) scale(1)" },
          ],
          { duration: 200, easing: BACK_OUT_2 },
        );
        const items = itemsRef.current;
        blurIn(items.filter((el): el is HTMLButtonElement => !!el), 40, 100, 1.7);
        items[Math.max(0, DROPDOWN_ORDER.findIndex((id) => id === theme))]?.focus({
          preventScroll: true,
        });
        return;
      }
      hide();
      const now = getComputedStyle(menu);
      const from = { opacity: now.opacity, transform: now.transform };
      menuMotionRef.current?.cancel();
      const close = menu.animate(
        [from, { opacity: 0, transform: "translateY(-5px) scale(0.95)" }],
        { duration: 150, easing: POWER2_IN, fill: "forwards" },
      );
      menuMotionRef.current = close;
      // Reopening cancels this animation, and a cancelled one never finishes.
      close.onfinish = () => setMenuShown(false);
      // `theme` is read on open only.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, menuShown, hide]);

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (!isOpen) return;
      const items = itemsRef.current;
      const at = items.findIndex((el) => el === document.activeElement);
      const last = items.length - 1;
      const next =
        e.key === "ArrowDown" ? (at + 1) % (last + 1)
        : e.key === "ArrowUp" ? (at + last) % (last + 1)
        : e.key === "Home" ? 0
        : e.key === "End" ? last
        : -1;
      if (next < 0) return;
      e.preventDefault();
      items[next]?.focus();
    };

    const CurrentIcon = resolvedTheme === "dark" ? MoonIcon : SunIcon;

    return (
      <div
        ref={containerRef}
        className={cn("relative inline-block", className)}
        onKeyDown={onKeyDown}
        {...props}
      >
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && !isOpen) {
              e.preventDefault();
              setIsOpen(true);
            }
          }}
          className={cn(
            "flex h-10 cursor-pointer items-center gap-2 rounded-full pl-3.5 pr-3 text-sm font-medium text-foreground transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_16px_32px_-14px_rgba(0,0,0,0.24)] active:scale-[0.98]",
            SURFACE,
            FOCUS,
          )}
        >
          <CurrentIcon key={resolvedTheme} className="size-4" animateOnMount data-arrive="" />
          <span className="capitalize" data-arrive="">{theme}</span>
          <ChevronDownIcon
            className={cn(
              "size-4 text-muted-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isOpen && "rotate-180",
            )}
            data-arrive=""
          />
        </button>

        <div
          ref={menuRef}
          role="menu"
          aria-label="Theme"
          {...containerProps}
          className={cn(
            "absolute left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 top-full z-50 mt-2 w-44 rounded-[1.25rem] p-1.5 text-popover-foreground",
            TRAY,
            !menuShown && "hidden",
          )}
        >
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0"
          />
          {DROPDOWN_ORDER.map((id, i) => {
            const { label, icon: Icon } = MODES[id];
            const isActive = theme === id;
            return (
              <button
                key={id}
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                tabIndex={-1}
                data-pill
                onClick={(e) => {
                  e.stopPropagation();
                  setTheme(id, e.currentTarget);
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
                className={cn(
                  "relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-300 outline-none",
                  isActive
                    ? cn(WELL, "text-foreground")
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                {label}
                {isActive && <CheckIcon className="ml-auto size-3.5" animateOnMount />}
              </button>
            );
          })}
        </div>
      </div>
    );
  },
);
ThemeSwitcherDropdown.displayName = "ThemeSwitcherDropdown";

// ==========================================
// VARIANT: DAY-NIGHT (Sky Switch)
// A sun slides into a moon over a sky that dims; light and dark only.
// ==========================================
const STARS = [
  "left-2.5 top-2 size-[3px]",
  "left-6 top-4 size-0.5",
  "left-4 top-6 size-[3px]",
  "left-9 top-2.5 size-0.5",
  "left-[3.25rem] top-6 size-0.5",
];

const ThemeSwitcherDayNight = React.forwardRef<HTMLDivElement, ThemeSwitcherVariantProps>(
  ({ theme: _theme, resolvedTheme, setTheme, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const thumbRef = useRef<HTMLSpanElement>(null);
    const dayRef = useRef<HTMLSpanElement>(null);
    const nightRef = useRef<HTMLSpanElement>(null);
    const sunRef = useRef<HTMLSpanElement>(null);
    const moonRef = useRef<HTMLSpanElement>(null);
    const glideRef = useRef<Animation | null>(null);
    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    useArrive(rootRef);

    const isDark = resolvedTheme === "dark";

    const shown = useRef(isDark);
    useLayoutEffect(() => {
      if (shown.current === isDark) return;
      shown.current = isDark;
      fadeTo(dayRef.current, isDark ? 0 : 1);
      fadeTo(nightRef.current, isDark ? 1 : 0);
      swapGlyphs(isDark ? moonRef.current : sunRef.current, isDark ? sunRef.current : moonRef.current);
      const thumb = thumbRef.current;
      if (!thumb || prefersReducedMotion()) return;
      const running = glideRef.current?.playState === "running";
      const from = running ? getComputedStyle(thumb).transform : `translateX(${isDark ? 0 : 44}px)`;
      glideRef.current?.cancel();
      glideRef.current = thumb.animate(
        [{ transform: from }, { transform: `translateX(${isDark ? 44 : 0}px)` }],
        { duration: 650, easing: POWER3_OUT },
      );
    }, [isDark]);

    return (
      <div ref={rootRef} className={cn("w-max", className)} {...props}>
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label="Dark mode"
          data-arrive=""
          onClick={(e) => setTheme(isDark ? "light" : "dark", e.currentTarget)}
          className={cn(
            "relative block h-10 w-[84px] overflow-hidden rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,0.2),0_1px_2px_rgba(0,0,0,0.04),0_10px_24px_-12px_rgba(0,0,0,0.3)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
            FOCUS,
          )}
        >
          <span
            ref={dayRef}
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-sky-300 to-sky-100"
            style={{ opacity: isDark ? 0 : 1 }}
          >
            <span className="absolute bottom-1.5 right-2 h-3 w-7 rounded-full bg-white/90" />
            <span className="absolute bottom-3.5 right-5 h-3 w-5 rounded-full bg-white/80" />
          </span>
          <span
            ref={nightRef}
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-indigo-950 to-slate-800"
            style={{ opacity: isDark ? 1 : 0 }}
          >
            {STARS.map((pos, i) => (
              <span
                key={pos}
                className={cn("absolute animate-pulse rounded-full bg-white motion-reduce:animate-none", pos)}
                style={{ animationDelay: `${i * 420}ms`, animationDuration: "2.6s" }}
              />
            ))}
          </span>
          <span
            ref={thumbRef}
            aria-hidden
            className="absolute left-1 top-1 size-8"
            style={{ transform: `translateX(${isDark ? 44 : 0}px)` }}
          >
            <span
              ref={sunRef}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-[0_0_16px_3px_rgba(251,191,36,0.55)]"
              style={{ opacity: isDark ? 0 : 1 }}
            />
            <span
              ref={moonRef}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-100 to-slate-300 shadow-[0_0_14px_1px_rgba(226,232,240,0.35)]"
              style={{ opacity: isDark ? 1 : 0 }}
            >
              <span className="absolute left-1.5 top-2 size-2 rounded-full bg-slate-400/40" />
              <span className="absolute bottom-1.5 right-2 size-1.5 rounded-full bg-slate-400/40" />
              <span className="absolute right-1.5 top-1.5 size-1 rounded-full bg-slate-400/40" />
            </span>
          </span>
        </button>
      </div>
    );
  },
);
ThemeSwitcherDayNight.displayName = "ThemeSwitcherDayNight";

// ==========================================
// VARIANT: CARDS (Appearance Picker)
// Three preview tiles that show each theme as a miniature app, the way
// settings pages pick an appearance. Includes `system`.
// ==========================================
const CARD_ORDER: ModeId[] = ["light", "dark", "system"];

const TONES = {
  light: { frame: "bg-[#F1F1F0]", panel: "bg-white", line: "bg-neutral-200", strong: "bg-neutral-800" },
  dark: { frame: "bg-neutral-950", panel: "bg-neutral-900", line: "bg-neutral-700", strong: "bg-neutral-200" },
} as const;

/** A miniature app window painted in one fixed tone, whatever the page theme is. */
function MiniWindow({ tone }: { tone: keyof typeof TONES }) {
  const t = TONES[tone];
  return (
    <span className={cn("absolute inset-0 p-1.5", t.frame)}>
      <span className={cn("flex h-full gap-1 rounded-md p-1", t.panel)}>
        <span className="flex w-2 flex-col gap-[3px]">
          <span className={cn("h-[3px] rounded-full", t.strong)} />
          <span className={cn("h-[3px] rounded-full", t.line)} />
          <span className={cn("h-[3px] rounded-full", t.line)} />
        </span>
        <span className="flex flex-1 flex-col gap-[3px]">
          <span className={cn("h-1 w-2/3 rounded-full", t.strong)} />
          <span className={cn("h-[3px] w-full rounded-full", t.line)} />
          <span className={cn("h-[3px] w-4/5 rounded-full", t.line)} />
          <span className={cn("mt-auto h-1.5 w-4 rounded-full", t.strong)} />
        </span>
      </span>
    </span>
  );
}

function ModeThumb({ mode }: { mode: ModeId }) {
  return (
    <span aria-hidden className="relative block h-11 w-full overflow-hidden rounded-xl">
      {mode === "system" ? (
        <>
          <MiniWindow tone="light" />
          <span className="absolute inset-0 [clip-path:polygon(100%_0,100%_100%,0_100%)]">
            <MiniWindow tone="dark" />
          </span>
        </>
      ) : (
        <MiniWindow tone={mode} />
      )}
    </span>
  );
}

const ThemeSwitcherCards = React.forwardRef<HTMLDivElement, ThemeSwitcherVariantProps>(
  ({ theme, resolvedTheme: _resolved, setTheme, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);

    const active = CARD_ORDER.findIndex((id) => id === theme);
    // A soft colour overlay marks the selected tile and glides between tiles.
    const { indicatorRef, itemsRef } = useSlider(active);
    useArrive(rootRef);

    return (
      <div
        ref={rootRef}
        role="radiogroup"
        aria-label="Theme"
        {...props}
        className={cn("relative flex w-max gap-2.5", className)}
      >
        <span
          ref={indicatorRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 h-full rounded-2xl bg-primary/[0.06]"
        />
        {CARD_ORDER.map((id, i) => {
          const isActive = i === active;
          return (
            <button
              key={id}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={`${MODES[id].label} theme`}
              title={MODES[id].label}
              tabIndex={(active < 0 ? i === 0 : isActive) ? 0 : -1}
              data-arrive=""
              onClick={(e) => setTheme(id, e.currentTarget)}
              onKeyDown={(e) => arrowKeys(e, itemsRef.current, i)}
              className={cn(
                "relative block w-[4.5rem] rounded-2xl p-1 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_18px_36px_-16px_rgba(0,0,0,0.26)] active:scale-[0.98]",
                SURFACE,
                "outline-ring outline-offset-4 focus-visible:outline-2",
              )}
            >
              <ModeThumb mode={id} />
              {isActive && (
                <span
                  aria-hidden
                  className="absolute right-2 top-2 grid size-3.5 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm"
                >
                  <CheckIcon className="size-2" strokeWidth={3.5} animateOnMount />
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  },
);
ThemeSwitcherCards.displayName = "ThemeSwitcherCards";

const VARIANTS = {
  icon: ThemeSwitcherIcon,
  pill: ThemeSwitcherPill,
  dropdown: ThemeSwitcherDropdown,
  "day-night": ThemeSwitcherDayNight,
  cards: ThemeSwitcherCards,
} satisfies Record<ThemeVariant, unknown>;

export const ThemeSwitcher = React.forwardRef<
  HTMLDivElement,
  ThemeSwitcherProps
>(({ variant = "icon", reveal = true, revealDuration = 500, applyTheme, className, ...props }, ref) => {
  const mounted = useIsMounted();
  const { theme, setTheme, resolvedTheme, systemTheme } = useTheme();

  useEffect(() => {
    if (reveal) ensureRevealStyles();
  }, [reveal]);

  // What the variants call. Reveals from the element that was clicked, unless
  // nothing visible would change (e.g. "system" resolving to the current theme).
  const select = useCallback(
    (next: string, origin?: Element | null) => {
      if (applyTheme) {
        applyTheme(next, origin ?? null);
        return;
      }
      const nextResolved = next === "system" ? systemTheme : next;
      if (!reveal || !origin || nextResolved === resolvedTheme) {
        setTheme(next);
        return;
      }
      revealFrom(origin, () => setTheme(next), revealDuration);
    },
    [applyTheme, reveal, revealDuration, resolvedTheme, setTheme, systemTheme],
  );

  // Avoid hydration mismatch by waiting for mount. The placeholder has the same
  // dimensions as the control, to prevent layout shift.
  if (!mounted) {
    return <div className={cn("bg-muted", PLACEHOLDER[variant], className)} />;
  }

  const Variant = VARIANTS[variant];
  return (
    <Variant
      theme={theme}
      resolvedTheme={resolvedTheme}
      setTheme={select}
      className={className}
      {...props}
      ref={ref}
    />
  );
});
ThemeSwitcher.displayName = "ThemeSwitcher";
