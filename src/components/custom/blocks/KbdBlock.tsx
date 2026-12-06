"use client";

import { cn } from "@/lib/utils";
import { arriveIn, prefersReducedMotion, useHoverPill, useSwapBlur } from "@/lib/animate";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*  Shared look                                                               */
/* -------------------------------------------------------------------------- */

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SOFT_CURVE = "cubic-bezier(0.22, 1, 0.36, 1)";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const PILL_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const TRAY_SHADOW =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

export type KbdSize = "sm" | "md" | "lg";
export type KbdPlatform = "mac" | "windows";

const SIZES: Record<KbdSize, string> = {
  sm: "h-5 min-w-5 rounded-[5px] px-1 text-[10px]",
  md: "h-6 min-w-6 rounded-md px-1.5 text-[11px] sm:text-xs",
  lg: "h-8 min-w-8 rounded-lg px-2 text-xs sm:text-sm",
};

const GAPS: Record<KbdSize, string> = {
  sm: "gap-0.5",
  md: "gap-1",
  lg: "gap-1 sm:gap-1.5",
};

/* -------------------------------------------------------------------------- */
/*  Key legends                                                               */
/* -------------------------------------------------------------------------- */

/** `[mac glyph, windows glyph, mac spoken, windows spoken]` */
const LEGENDS: Record<string, [string, string, string, string]> = {
  mod: ["⌘", "Ctrl", "Command", "Control"],
  cmd: ["⌘", "Win", "Command", "Windows"],
  meta: ["⌘", "Win", "Command", "Windows"],
  ctrl: ["Ctrl", "Ctrl", "Control", "Control"],
  shift: ["⇧", "Shift", "Shift", "Shift"],
  alt: ["Opt", "Alt", "Option", "Alt"],
  option: ["Opt", "Alt", "Option", "Alt"],
  enter: ["↵", "Enter", "Return", "Enter"],
  return: ["↵", "Enter", "Return", "Enter"],
  esc: ["Esc", "Esc", "Escape", "Escape"],
  escape: ["Esc", "Esc", "Escape", "Escape"],
  tab: ["⇥", "Tab", "Tab", "Tab"],
  backspace: ["⌫", "Backspace", "Delete", "Backspace"],
  delete: ["⌦", "Del", "Forward delete", "Delete"],
  del: ["⌦", "Del", "Forward delete", "Delete"],
  space: ["Space", "Space", "Space", "Space"],
  up: ["↑", "↑", "Up arrow", "Up arrow"],
  down: ["↓", "↓", "Down arrow", "Down arrow"],
  left: ["←", "←", "Left arrow", "Left arrow"],
  right: ["→", "→", "Right arrow", "Right arrow"],
};

export type KeyIconName =
  | "command" | "shift" | "enter" | "tab" | "backspace"
  | "space" | "windows" | "up" | "down" | "left" | "right";

/** Hand-drawn on a 24 grid: one stroke weight, round caps, optically balanced inside a keycap. */
const KEY_ICON_SHAPES: Record<KeyIconName, { label: string; paths: string[]; motion: string }> = {
  command: {
    label: "Command",
    paths: ["M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"],
    motion: "group-data-[pressed]/key:scale-90 group-hover/row:scale-110",
  },
  shift: {
    label: "Shift",
    paths: ["M12 4.5 4.5 12H9v6.5h6V12h4.5Z"],
    motion: "group-data-[pressed]/key:-translate-y-0.5 group-hover/row:-translate-y-0.5",
  },
  enter: {
    label: "Return",
    paths: ["M19 6v4.5a3 3 0 0 1-3 3H5.5", "m9.5 9.5-4 4 4 4"],
    motion: "group-data-[pressed]/key:-translate-x-0.5 group-hover/row:-translate-x-0.5",
  },
  tab: {
    label: "Tab",
    paths: ["M4 12h12.5", "m12.5 7.5 4.5 4.5-4.5 4.5", "M20 6v12"],
    motion: "group-data-[pressed]/key:translate-x-0.5 group-hover/row:translate-x-0.5",
  },
  backspace: {
    label: "Delete",
    paths: [
      "M10 5.5a2 2 0 0 0-1.34.52l-6.33 5.74a1 1 0 0 0 0 1.48l6.33 5.74A2 2 0 0 0 10 18.5h9.5a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2Z",
      "m12.5 9.5 5 5",
      "m17.5 9.5-5 5",
    ],
    motion: "group-data-[pressed]/key:-translate-x-0.5 group-hover/row:-translate-x-0.5",
  },
  space: {
    label: "Space",
    paths: ["M5 10.5v3.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5"],
    motion: "group-data-[pressed]/key:translate-y-0.5 group-hover/row:translate-y-0.5",
  },
  windows: {
    label: "Windows",
    paths: [
      "M4.5 6.2 11 5.3v6H4.5Z",
      "M13 5l6.5-.9v7.2H13Z",
      "M4.5 12.7H11v6l-6.5-.9Z",
      "M13 12.7h6.5v7.2L13 19Z",
    ],
    motion: "group-data-[pressed]/key:scale-90 group-hover/row:scale-110",
  },
  up: {
    label: "Up arrow",
    paths: ["M12 19V6", "m6.5 11.5 5.5-5.5 5.5 5.5"],
    motion: "group-data-[pressed]/key:-translate-y-0.5 group-hover/row:-translate-y-0.5",
  },
  down: {
    label: "Down arrow",
    paths: ["M12 5v13", "m6.5 12.5 5.5 5.5 5.5-5.5"],
    motion: "group-data-[pressed]/key:translate-y-0.5 group-hover/row:translate-y-0.5",
  },
  left: {
    label: "Left arrow",
    paths: ["M19 12H6", "m11.5 6.5-5.5 5.5 5.5 5.5"],
    motion: "group-data-[pressed]/key:-translate-x-0.5 group-hover/row:-translate-x-0.5",
  },
  right: {
    label: "Right arrow",
    paths: ["M5 12h13", "m12.5 6.5 5.5 5.5-5.5 5.5"],
    motion: "group-data-[pressed]/key:translate-x-0.5 group-hover/row:translate-x-0.5",
  },
};

/** `[mac icon, windows icon]` for the keys that have one. */
const KEY_ICONS: Record<string, [KeyIconName | undefined, KeyIconName | undefined]> = {
  mod: ["command", undefined],
  cmd: ["command", "windows"],
  meta: ["command", "windows"],
  shift: ["shift", "shift"],
  enter: ["enter", "enter"],
  return: ["enter", "enter"],
  tab: ["tab", "tab"],
  backspace: ["backspace", "backspace"],
  space: ["space", "space"],
  up: ["up", "up"],
  down: ["down", "down"],
  left: ["left", "left"],
  right: ["right", "right"],
};

function legend(token: string, platform: KbdPlatform) {
  const key = token.toLowerCase();
  const entry = LEGENDS[key];
  const icon = KEY_ICONS[key]?.[platform === "mac" ? 0 : 1];
  if (entry) return { glyph: platform === "mac" ? entry[0] : entry[1], say: platform === "mac" ? entry[2] : entry[3], icon };
  const glyph = token.length === 1 ? token.toUpperCase() : token.charAt(0).toUpperCase() + token.slice(1);
  return { glyph, say: glyph, icon };
}

/** A drawn key legend. Its strokes draw in once on mount, and it nudges when its key is pressed or its row hovered. */
function KeyIconFace({ name }: { name: KeyIconName }) {
  const ref = useRef<SVGSVGElement>(null);
  const shape = KEY_ICON_SHAPES[name];

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg || prefersReducedMotion()) return;
    const animations = Array.from(svg.querySelectorAll("path")).map((path) =>
      path.animate(
        [
          { strokeDasharray: "1 1", strokeDashoffset: 1.06 },
          { strokeDasharray: "1 1", strokeDashoffset: 0 },
        ],
        { duration: 650, delay: 140, easing: SOFT_CURVE, fill: "backwards" },
      ),
    );
    return () => animations.forEach((a) => a.cancel());
  }, [name]);

  return (
    <>
      <svg
        ref={ref}
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          "size-[1.3em] shrink-0 transition-transform duration-500 motion-reduce:transition-none",
          SOFT,
          shape.motion,
        )}
      >
        {shape.paths.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </svg>
      <span className="sr-only">{shape.label}</span>
    </>
  );
}

/** `"mod+shift+k"` or `["mod", "shift", "k"]` to a clean key list. */
function tokensOf(keys: string | string[]) {
  return (Array.isArray(keys) ? keys : keys.split("+")).map((k) => k.trim()).filter(Boolean);
}

/* -------------------------------------------------------------------------- */
/*  Platform and live key state                                               */
/* -------------------------------------------------------------------------- */

/** The visitor's platform, known only after mount (null on the server and on the first render). */
function usePlatform(): KbdPlatform | null {
  const [platform, setPlatform] = useState<KbdPlatform | null>(null);
  useEffect(() => {
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const id = nav.userAgentData?.platform ?? nav.platform ?? nav.userAgent;
    setPlatform(/mac|iphone|ipad|ios/i.test(id) ? "mac" : "windows");
  }, []);
  return platform;
}

type Held = { keys: Set<string>; meta: boolean; ctrl: boolean; shift: boolean; alt: boolean };
const NOTHING_HELD: Held = { keys: new Set(), meta: false, ctrl: false, shift: false, alt: false };

const KEY_ALIAS: Record<string, string> = {
  esc: "escape",
  return: "enter",
  space: " ",
  up: "arrowup",
  down: "arrowdown",
  left: "arrowleft",
  right: "arrowright",
  del: "delete",
};

function useHeldKeys(enabled: boolean) {
  const [held, setHeld] = useState<Held>(NOTHING_HELD);
  useEffect(() => {
    if (!enabled) {
      setHeld(NOTHING_HELD);
      return;
    }
    const track = (e: KeyboardEvent, down: boolean) => {
      if (down && e.repeat) return;
      setHeld((prev) => {
        const keys = new Set(prev.keys);
        // The browser sends no keyup for other keys while Cmd is held, so release them with it.
        if (!down && e.key === "Meta") keys.clear();
        else if (down) keys.add(e.key.toLowerCase());
        else keys.delete(e.key.toLowerCase());
        return { keys, meta: e.metaKey, ctrl: e.ctrlKey, shift: e.shiftKey, alt: e.altKey };
      });
    };
    const onDown = (e: KeyboardEvent) => track(e, true);
    const onUp = (e: KeyboardEvent) => track(e, false);
    const onBlur = () => setHeld(NOTHING_HELD);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [enabled]);
  return held;
}

function isHeld(token: string, platform: KbdPlatform, held: Held) {
  const t = token.toLowerCase();
  switch (t) {
    case "mod":
      return platform === "mac" ? held.meta : held.ctrl;
    case "cmd":
    case "meta":
      return held.meta;
    case "ctrl":
      return held.ctrl;
    case "shift":
      return held.shift;
    case "alt":
    case "option":
      return held.alt;
    default:
      return held.keys.has(KEY_ALIAS[t] ?? t);
  }
}

/* -------------------------------------------------------------------------- */
/*  Kbd: one keycap                                                           */
/* -------------------------------------------------------------------------- */

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  size?: KbdSize;
  /** Draws this key's icon instead of `children`. */
  icon?: KeyIconName;
  /** Draws the key pushed down, as while the real key is held. */
  pressed?: boolean;
}

/** A single raised keycap: a native `<kbd>` lit by shadow, never outlined. */
export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, size = "md", icon, pressed = false, children, ...props }, ref) => (
    <kbd
      ref={ref}
      data-pressed={pressed || undefined}
      className={cn(
        "group/key inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-sans font-medium leading-none tracking-tight",
        "transition-[transform,box-shadow,background-color,color] duration-200 motion-reduce:transition-none",
        SOFT,
        SIZES[size],
        pressed
          ? "translate-y-px scale-[0.96] bg-[#EFEFED] text-foreground shadow-[0_0_1px_rgba(0,0,0,0.08)] dark:bg-background/80"
          : cn("bg-card text-foreground/80 dark:bg-background/50", PILL_SHADOW),
        className,
      )}
      {...props}
    >
      {/* Symbol legends (⌘ ⇧ ↵) draw small in most fonts, so they step up a notch. */}
      {icon ? (
        <KeyIconFace name={icon} />
      ) : typeof children === "string" && /^[^\w\s]$/u.test(children) ? (
        <span className="text-[1.3em] leading-none [font-variant-emoji:text]">{children}</span>
      ) : (
        children
      )}
    </kbd>
  ),
);
Kbd.displayName = "Kbd";

/* -------------------------------------------------------------------------- */
/*  Shortcut: a whole key combination                                         */
/* -------------------------------------------------------------------------- */

export interface ShortcutProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** `"mod+shift+k"` or `["mod", "shift", "k"]`. Use the array form for a literal `+` key. */
  keys: string | string[];
  size?: KbdSize;
  /** `"auto"` reads the visitor's OS after mount. `mod` becomes ⌘ on Mac and Ctrl on Windows. */
  platform?: KbdPlatform | "auto";
  /** `"icon"` draws icons for modifiers, arrows, Enter and the like; `"text"` spells them out (Ctrl, Shift, Enter). */
  legend?: "icon" | "text";
  /** Presses the keys down while the visitor holds the real ones. */
  listen?: boolean;
  /** Blur the keys in one by one when they first appear and when the platform changes. */
  animate?: boolean;
}

/** One combination of keycaps, platform-aware, blurring in key by key. */
export const Shortcut = React.forwardRef<HTMLSpanElement, ShortcutProps>(
  ({ keys, size = "md", platform = "auto", legend: legendStyle = "icon", listen = false, animate = true, className, ...props }, ref) => {
    const detected = usePlatform();
    const resolved = platform === "auto" ? detected : platform;
    const shown = resolved ?? "mac";
    const held = useHeldKeys(listen);
    const rootRef = useRef<HTMLSpanElement | null>(null);

    const tokens = tokensOf(keys);
    const legends = tokens.map((t) => legend(t, shown));
    const signature = `${legendStyle}:${legends.map((l) => l.glyph).join("|")}`;

    useLayoutEffect(() => {
      const root = rootRef.current;
      if (!animate || !resolved || !root || prefersReducedMotion()) return;
      const animations = Array.from(root.children).map((key, i) =>
        (key as HTMLElement).animate(
          [
            { opacity: 0, transform: "scale(0.6)", filter: "blur(6px)" },
            { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
          ],
          { duration: 330, delay: i * 32, easing: SOFT_CURVE, fill: "backwards" },
        ),
      );
      return () => animations.forEach((a) => a.cancel());
    }, [animate, resolved, signature]);

    return (
      <span
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        role="group"
        aria-label={legends.map((l) => l.say).join(" plus ")}
        className={cn("inline-flex items-center align-middle", GAPS[size], className)}
        {...props}
      >
        {tokens.map((token, i) => (
          <Kbd
            key={`${i}-${token}`}
            size={size}
            aria-hidden
            icon={legendStyle === "icon" ? legends[i].icon : undefined}
            pressed={listen && isHeld(token, shown, held)}
            className={cn(!resolved && "invisible")}
          >
            {legends[i].glyph}
          </Kbd>
        ))}
      </span>
    );
  },
);
Shortcut.displayName = "Shortcut";

/* -------------------------------------------------------------------------- */
/*  ShortcutList: a cheat sheet with a Mac / Windows switch                   */
/* -------------------------------------------------------------------------- */

export interface ShortcutItem {
  label: string;
  keys: string | string[];
}

export interface ShortcutListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  items: ShortcutItem[];
  title?: string;
  legend?: "icon" | "text";
  /** Controlled platform. Leave it out to follow the visitor's OS until they pick one. */
  platform?: KbdPlatform;
  onPlatformChange?: (platform: KbdPlatform) => void;
}

const PLATFORMS: { value: KbdPlatform; label: string }[] = [
  { value: "mac", label: "Mac" },
  { value: "windows", label: "Windows" },
];

/** House segmented switch: one pill slides to the active option, a fainter one follows the pointer. */
function PlatformSwitch({ value, onChange }: { value: KbdPlatform | null; onChange: (v: KbdPlatform) => void }) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + PLATFORMS.length) % PLATFORMS.length;
    onChange(PLATFORMS[next].value);
    buttons.current[next]?.focus();
  };

  return (
    <div
      {...containerProps}
      role="radiogroup"
      aria-label="Keyboard layout"
      className={cn("relative grid shrink-0 grid-cols-2 rounded-full p-1 text-xs font-medium sm:text-sm", WELL)}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-card",
          "transition-[transform,opacity] duration-700 motion-reduce:transition-none",
          SOFT,
          PILL_SHADOW,
          value === "windows" && "translate-x-full",
          value === null && "opacity-0",
        )}
      />
      {PLATFORMS.map((option, index) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active || (value === null && index === 0) ? 0 : -1}
            data-pill
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "relative z-10 rounded-full px-3 py-1 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-3.5",
              SOFT,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** A tray of labelled shortcuts. The visitor can flip the whole sheet between Mac and Windows legends. */
export const ShortcutList = React.forwardRef<HTMLDivElement, ShortcutListProps>(
  ({ items, title, legend, platform, onPlatformChange, className, ...props }, ref) => {
    const detected = usePlatform();
    const [chosen, setChosen] = useState<KbdPlatform | null>(null);
    const active = platform ?? chosen ?? detected;
    const rootRef = useRef<HTMLDivElement | null>(null);
    const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

    useLayoutEffect(() => {
      if (rootRef.current) arriveIn(rootRef.current, 0);
    }, []);
    useSwapBlur(rootRef, active, 0);

    const pick = (next: KbdPlatform) => {
      setChosen(next);
      onPlatformChange?.(next);
    };

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn(
          "w-full rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60",
          TRAY_SHADOW,
          className,
        )}
        {...props}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-2">
          <p data-arrive className="text-sm font-medium text-foreground">
            {title ?? "Keyboard shortcuts"}
          </p>
          <div data-arrive>
            <PlatformSwitch value={active} onChange={pick} />
          </div>
        </div>
        <div {...containerProps} className="relative">
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
          />
          {items.map((item) => (
            <div
              key={item.label}
              data-row
              data-pill
              className="group/row relative z-10 flex items-center justify-between gap-3 rounded-[1.25rem] px-3 py-2.5 sm:gap-6"
            >
              <span data-arrive className="min-w-0 truncate text-sm text-foreground">
                {item.label}
              </span>
              <span data-arrive data-swap className="shrink-0">
                <Shortcut keys={item.keys} platform={active ?? "auto"} legend={legend} animate={false} size="md" />
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  },
);
ShortcutList.displayName = "ShortcutList";
