"use client";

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
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";
import { useActivePill, useHoverPill } from "@/lib/animate";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";

// ==========================================
// TECH STACK
// The tools a product is built with. Groups are the categories (Frontend,
// Backend, ...): each one is a tab, and the tools of the chosen group sit in a
// soft well as tiles. Changing group blurs the old tiles out and the new ones
// in, one after another, and the well grows or shrinks to fit. A pill glides
// to the active tab, and another follows the pointer across the tiles.
//
//   <TechStack label="Our stack" description="What we ship with">
//     <TechStackGroup title="Frontend">
//       <TechStackTool name="React" note="UI library" icon={<ReactIcon />} />
//       …
//     </TechStackGroup>
//     <TechStackGroup title="Backend">…</TechStackGroup>
//   </TechStack>
//
// Groups without a `title` get no tabs; with `interval` they take turns by
// themselves (the logo-strip use). It turns only while on screen and pauses
// under the pointer; with reduced motion the swap is a cut.
// ==========================================

export type TechStackVariant = "tray" | "plain" | "marks";

export interface TechStackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The heading of the strip. */
  label?: React.ReactNode;
  /** A quieter line under the label (tray and plain). */
  description?: React.ReactNode;
  /**
   * `tray`: a white card with the tabs and a gray well of tiles.
   * `plain`: the same without the card, to sit on your own ground.
   * `marks`: no tiles and no tabs, only the logos under a centred label.
   */
  variant?: TechStackVariant;
  /** Milliseconds each group stays while on screen; `0` (default) never turns by itself. */
  interval?: number;
}

export interface TechStackGroupProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "title"> {
  /** The tab. When every group has one, the strip shows tabs. */
  title?: string;
}

export interface TechStackToolProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  name: string;
  /** What it does for you, under the name (tray and plain). */
  note?: string;
  /** Any node: an inline SVG or an `<img>`. */
  icon: React.ReactNode;
  /** Makes the tile a link. */
  href?: string;
}

// Tiles blur in from below and out upwards. `--ts-i` is a tile's place in its
// group; `.ts-first` pushes the very first group behind the header.
const STYLES = `
@keyframes ts-in { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
@keyframes ts-out { to { opacity: 0; transform: translateY(-4px); filter: blur(6px); } }
.ts-head { animation: ts-in 0.45s cubic-bezier(0.215, 0.61, 0.355, 1) backwards; }
.ts-enter > li { animation: ts-in 0.42s cubic-bezier(0.215, 0.61, 0.355, 1) calc(var(--ts-i) * 0.032s) backwards; }
.ts-enter.ts-first > li { animation-delay: calc(0.16s + var(--ts-i) * 0.032s); }
.ts-leave > li { animation: ts-out 0.18s ease-in calc(var(--ts-i) * 0.012s) forwards; }
[data-seen="false"] .ts-head, [data-seen="false"] .ts-enter > li { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .ts-head, .ts-enter > li, .ts-leave > li { animation: none; }
}
`;

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Everything that differs between the looks lives here. */
const SKIN: Record<TechStackVariant, { root: string; head: string; well: string }> = {
  tray: {
    root:
      "gap-1 rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    head: "px-3 pb-2 pt-2.5 sm:px-4 sm:pt-3",
    well: "rounded-[1.25rem] bg-[#F7F7F6] p-1.5 dark:bg-background/50",
  },
  plain: {
    root: "gap-3",
    head: "px-0.5",
    well: "rounded-[1.25rem] bg-[#F7F7F6] p-1.5 dark:bg-background/50",
  },
  marks: { root: "items-center gap-5", head: "w-full", well: "w-full" },
};

/** How a group lays its tools out. Marks keep two rows, an odd group as three over four. */
const GRID: Record<TechStackVariant, string> = {
  tray: "grid grid-cols-1 gap-0.5 @sm:grid-cols-2 @xl:grid-cols-3 @3xl:grid-cols-4",
  plain: "grid grid-cols-1 gap-0.5 @sm:grid-cols-2 @xl:grid-cols-3 @3xl:grid-cols-4",
  marks: "grid gap-x-2 gap-y-[22px] sm:gap-x-3",
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
/** The visitor's reduced-motion setting; false while server-rendering. */
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/** Whether the element is on screen now, and whether it ever has been. */
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ onScreen: false, seen: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      const on = !!entry?.isIntersecting;
      setState((s) => (s.onScreen === on && (s.seen || !on) ? s : { onScreen: on, seen: s.seen || on }));
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, state] as const;
}

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

interface SwapLayer<T> {
  id: number;
  key: PropertyKey;
  value: T;
  /** Plays the way in: every layer, the first included. */
  enter: boolean;
  first: boolean;
  leaving: boolean;
  /** Where a leaving layer was, pinned there out of the flow. */
  pop?: React.CSSProperties;
}

/**
 * One group that gives way to the next: the new one comes in while the old one
 * plays its way out on top of where it was, lifted out of the flow so the
 * space closes up to the new one at once. `drop` removes a layer once it has
 * gone; a timer does it too, in case its animation never ends. With reduced
 * motion the swap is instant.
 */
function useSwap<T>(key: PropertyKey, value: T, reduceMotion: boolean, exitMs: number) {
  const [layers, setLayers] = useState<SwapLayer<T>[]>(() => [
    { id: 0, key, value, enter: true, first: true, leaving: false },
  ]);
  const nodes = useRef(new Map<number, HTMLElement>());
  const timers = useRef(new Map<number, number>());
  const nextId = useRef(1);

  const drop = useCallback((id: number) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setLayers((current) => current.filter((layer) => layer.id !== id));
  }, []);

  useLayoutEffect(() => {
    if (layers[layers.length - 1]?.key === key) return;
    const next = { id: nextId.current++, key, value, enter: !reduceMotion, first: false, leaving: false };
    if (reduceMotion) {
      setLayers([next]);
      return;
    }
    setLayers([
      ...layers.map((layer) => {
        if (layer.leaving) return layer;
        const node = nodes.current.get(layer.id);
        const pop: React.CSSProperties | undefined = node && {
          position: "absolute",
          top: node.offsetTop,
          left: node.offsetLeft,
          width: node.offsetWidth,
          height: node.offsetHeight,
        };
        return { ...layer, leaving: true, pop };
      }),
      next,
    ]);
  }, [key, value, layers, reduceMotion]);

  useEffect(() => {
    for (const layer of layers) {
      if (layer.leaving && !timers.current.has(layer.id)) {
        timers.current.set(layer.id, window.setTimeout(() => drop(layer.id), exitMs + 100));
      }
    }
  }, [layers, exitMs, drop]);
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const register = useCallback(
    (id: number) => (node: HTMLElement | null) => {
      if (node) nodes.current.set(id, node);
      else nodes.current.delete(id);
    },
    [],
  );

  /** What a layer shows: the current value, or what it showed when it started leaving. */
  const valueOf = (layer: SwapLayer<T>) => (!layer.leaving && layer.key === key ? value : layer.value);

  return { layers, drop, register, valueOf };
}

const VariantContext = createContext<TechStackVariant>("tray");

/** How the root is showing one group: entering, leaving, or at rest. */
interface LayerState {
  ref: (node: HTMLElement | null) => void;
  className?: string;
  style?: React.CSSProperties;
  onAnimationEnd?: React.AnimationEventHandler<HTMLUListElement>;
}
const LayerContext = createContext<LayerState | null>(null);

const ToolContext = createContext<{ index: number; count: number }>({ index: 0, count: 0 });

// ------------------------------------------
// Tabs: one pill glides to the active tab, a fainter one follows the pointer.
// ------------------------------------------
function TechStackTabs({
  titles,
  value,
  onChange,
  idBase,
  label,
}: {
  titles: string[];
  value: number;
  onChange: (index: number) => void;
  idBase: string;
  label: string;
}) {
  const { containerProps, pillRef: hoverPillRef } = useHoverPill<HTMLDivElement>();
  const activePillRef = useActivePill();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = titles.length - 1;
    const next =
      e.key === "ArrowRight" ? (index + 1) % titles.length
      : e.key === "ArrowLeft" ? (index + last) % titles.length
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    onChange(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      {...containerProps}
      role="tablist"
      aria-label={label}
      className="relative flex max-w-full shrink-0 rounded-full bg-[#F7F7F6] p-1 text-xs font-medium [overflow-x:auto] [scrollbar-width:none] dark:bg-background/50 sm:text-sm [&::-webkit-scrollbar]:hidden"
    >
      <span
        ref={hoverPillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        ref={activePillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-card opacity-0 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
      />
      {titles.map((title, index) => {
        const active = index === value;
        return (
          <button
            key={title}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            id={`${idBase}-tab-${index}`}
            type="button"
            role="tab"
            data-pill
            data-active={active}
            aria-selected={active}
            aria-controls={`${idBase}-panel`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(index)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "relative z-10 h-8 flex-1 whitespace-nowrap rounded-full px-3 transition-colors duration-500 sm:h-9 sm:flex-none sm:px-4",
              "outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {title}
          </button>
        );
      })}
    </div>
  );
}

// ------------------------------------------
// Root
// ------------------------------------------
export const TechStack = forwardRef<HTMLDivElement, TechStackProps>(
  ({ label, description, variant = "tray", interval = 0, className, children, ...props }, ref) => {
    const groups = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<TechStackGroupProps>[];
    const reduceMotion = useReducedMotion();
    const [rootRef, { onScreen, seen }] = useOnScreen<HTMLDivElement>();
    const idBase = useId();

    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const groupCount = groups.length;
    const titles = groups.map((g) => g.props.title);
    const tabbed = variant !== "marks" && groupCount > 1 && titles.every(Boolean);

    useEffect(() => {
      if (groupCount < 2 || interval <= 0 || !onScreen || paused) return;
      const t = window.setInterval(() => setIndex((i) => (i + 1) % groupCount), interval);
      return () => window.clearInterval(t);
    }, [groupCount, interval, onScreen, paused, index]);

    const current = groupCount ? index % groupCount : 0;
    const group = groups[current];
    const toolCount = group ? React.Children.count(group.props.children) : 0;
    const { layers, drop, register, valueOf } = useSwap(current, group, reduceMotion, 180 + 12 * toolCount);

    // The well follows the height of the group in view, so changing group
    // grows or shrinks the card instead of leaving a gap or a scrollbar.
    const measureRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<number>();
    useLayoutEffect(() => {
      const el = measureRef.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    const skin = SKIN[variant];
    const marks = variant === "marks";
    const heading = label || description;

    return (
      <VariantContext.Provider value={variant}>
        <div
          ref={mergeRefs(ref, rootRef)}
          data-seen={seen}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className={cn("flex w-full min-w-0 flex-col", skin.root, className)}
          {...props}
        >
          <style>{STYLES}</style>
          {(heading || tabbed) && (
            <div
              className={cn(
                marks ? "block" : "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
                skin.head,
              )}
            >
              {heading &&
                (marks ? (
                  <div className="ts-head flex w-full items-center gap-4 text-[13px] font-semibold leading-tight text-muted-foreground">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-border" aria-hidden />
                    {label}
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-border" aria-hidden />
                  </div>
                ) : (
                  <div className="ts-head min-w-0">
                    {label && <div className="text-sm font-medium leading-tight text-foreground sm:text-[15px]">{label}</div>}
                    {description && (
                      <div className="mt-1 text-xs leading-snug text-muted-foreground sm:text-[13px]">{description}</div>
                    )}
                  </div>
                ))}
              {tabbed && (
                <div className="ts-head min-w-0 sm:max-w-[60%]" style={{ animationDelay: "0.07s" }}>
                  <TechStackTabs
                    titles={titles as string[]}
                    value={current}
                    onChange={setIndex}
                    idBase={idBase}
                    label={typeof label === "string" ? label : "Technology groups"}
                  />
                </div>
              )}
            </div>
          )}
          <div
            className={cn("@container min-w-0 overflow-hidden transition-[height] duration-[450ms] motion-reduce:transition-none", SOFT, skin.well)}
            style={{ height: height === undefined ? undefined : height }}
          >
            <div
              ref={measureRef}
              id={`${idBase}-panel`}
              role={tabbed ? "tabpanel" : undefined}
              aria-labelledby={tabbed ? `${idBase}-tab-${current}` : undefined}
              className="relative grid"
            >
              {layers.map((layer) => (
                <LayerContext.Provider
                  key={layer.id}
                  value={{
                    ref: register(layer.id),
                    className: layer.leaving ? "ts-leave" : layer.enter ? cn("ts-enter", layer.first && "ts-first") : undefined,
                    style: layer.pop,
                    onAnimationEnd: (e) => {
                      if (layer.leaving && e.target === e.currentTarget.lastElementChild) drop(layer.id);
                    },
                  }}
                >
                  {valueOf(layer)}
                </LayerContext.Provider>
              ))}
            </div>
          </div>
        </div>
      </VariantContext.Provider>
    );
  },
);
TechStack.displayName = "TechStack";

// ------------------------------------------
// One group. Tiles in a responsive grid; marks sit in two rows of two columns
// per tool, so an odd group puts the smaller row on top, half a slot in.
// ------------------------------------------
export const TechStackGroup = forwardRef<HTMLUListElement, TechStackGroupProps>(
  ({ title: _title, className, style, children, onAnimationEnd, ...props }, ref) => {
    const layer = useContext(LayerContext);
    const variant = useContext(VariantContext);
    const marks = variant === "marks";
    const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
    const tools = React.Children.toArray(children).filter(React.isValidElement);
    return (
      <ul
        ref={mergeRefs(ref, layer?.ref)}
        {...(marks ? {} : containerProps)}
        onAnimationEnd={(e) => {
          layer?.onAnimationEnd?.(e);
          onAnimationEnd?.(e);
        }}
        className={cn("relative col-start-1 row-start-1", GRID[variant], layer?.className, className)}
        style={{
          ...(marks && { gridTemplateColumns: `repeat(${2 * Math.ceil(tools.length / 2)}, minmax(0, 1fr))` }),
          ...style,
          ...layer?.style,
        }}
        {...props}
      >
        {!marks && (
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
          />
        )}
        {tools.map((tool, index) => (
          <ToolContext.Provider key={tool.key ?? index} value={{ index, count: tools.length }}>
            {tool}
          </ToolContext.Provider>
        ))}
      </ul>
    );
  },
);
TechStackGroup.displayName = "TechStackGroup";

// ------------------------------------------
// One tool: a tile (icon chip, name, note), or just the mark.
// ------------------------------------------
export const TechStackTool = forwardRef<HTMLLIElement, TechStackToolProps>(
  ({ name, note, icon, href, className, style, ...props }, ref) => {
    const variant = useContext(VariantContext);
    const { index, count } = useContext(ToolContext);
    const itemStyle = { "--ts-i": index, ...style } as React.CSSProperties;

    if (variant === "marks") {
      return (
        <li
          ref={ref}
          title={name}
          style={itemStyle}
          className={cn(
            "col-span-2 flex min-w-0 items-center justify-center text-foreground [&>img]:size-6 [&>img]:shrink-0 [&>img]:object-contain sm:[&>img]:size-7 [&>svg]:size-6 [&>svg]:shrink-0 sm:[&>svg]:size-7",
            index === 0 && count % 2 === 1 && "col-start-2",
            className,
          )}
          {...props}
        >
          {icon}
          <span className="sr-only">{name}</span>
        </li>
      );
    }

    const body = (
      <>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] sm:size-11 [&>img]:size-5 [&>img]:object-contain sm:[&>img]:size-6 [&>svg]:size-5 sm:[&>svg]:size-6">
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-medium leading-tight text-foreground sm:text-sm">{name}</span>
          {note && <span className="mt-0.5 block truncate text-[11px] leading-tight text-muted-foreground sm:text-xs">{note}</span>}
        </span>
        {href && (
          <ArrowUpRightIcon className="size-4 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tool:translate-x-0 group-hover/tool:opacity-100 group-focus-visible/tool:translate-x-0 group-focus-visible/tool:opacity-100" />
        )}
      </>
    );
    const frame =
      "group/tool flex w-full items-center gap-3 rounded-[inherit] p-2.5 outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-3";
    const external = !!href && /^https?:/.test(href);

    return (
      <li
        ref={ref}
        data-pill
        style={itemStyle}
        className={cn("relative z-10 min-w-0 rounded-[1.25rem]", className)}
        {...props}
      >
        {href ? (
          <a href={href} className={frame} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            {body}
          </a>
        ) : (
          <div className={frame}>{body}</div>
        )}
      </li>
    );
  },
);
TechStackTool.displayName = "TechStackTool";

export default TechStack;
