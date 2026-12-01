"use client";

import {
  ArrowRightIcon as ArrowRight,
  CheckCircle2Icon as CheckCircle2,
  SparklesIcon as Sparkles,
} from "@/components/custom/ui/animated-icons";
import { nearestScrollable, scrollWithin, useBlurReveal } from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export interface AccordionShowcaseItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  tags?: string[];
  image: string;
  badgeText?: string;
}

export type ShowcaseDisplayMode = "both" | "text-only" | "image-only";
export type ShowcaseRowEffect = "stack" | "fade";

export interface ScrollAccordionShowcaseProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: AccordionShowcaseItem[];
  defaultIndex?: number;
  displayMode?: ShowcaseDisplayMode;
  localStorageKey?: string;
  defaultAccentColor?: string;
  scrollerRef?: React.RefObject<HTMLElement | null>;
  /**
   * What happens to rows as they scroll away: `"stack"` piles them up at the
   * top, `"fade"` dissolves them near the edges of the scroll area.
   */
  rowEffect?: ShowcaseRowEffect;
}

const EASE_IN_OUT = "cubic-bezier(0.42, 0, 0.58, 1)";
const EASE_OUT = "cubic-bezier(0, 0, 0.58, 1)";
const BODY_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Soft settle, the house curve for hover and colour changes. */
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const RAISED_SHADOW = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
/** px each stacked card peeks out below the one before it: one card header. */
const STACK_STEP = 72;
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/**
 * The chip switch for `displayMode="image-only"`: one pill slides to the
 * active chip on a borderless well track.
 */
function ChipSwitch({
  items,
  activeIndex,
  onSelect,
}: {
  items: AccordionShowcaseItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(
    null,
  );
  const activeId = items[activeIndex]?.id;

  useEffect(() => {
    const measure = () => {
      const el = activeId ? optionRefs.current[activeId] : null;
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeId, items]);

  const move = (event: React.KeyboardEvent, index: number) => {
    const last = items.length - 1;
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? (index + 1) % items.length
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? (index - 1 + items.length) % items.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    onSelect(next);
    optionRefs.current[items[next].id]?.focus();
  };

  return (
    <div
      role="radiogroup"
      className={cn(
        "relative mx-auto mb-6 flex max-w-full items-center gap-1 rounded-full p-1.5 sm:mb-10",
        "[overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
      )}
    >
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute bottom-1.5 top-1.5 rounded-full bg-card transition-[left,width] duration-700 motion-reduce:transition-none",
            "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
            SOFT,
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {items.map((item, index) => {
        const isActive = activeIndex === index;
        return (
          <button
            key={item.id}
            ref={(el) => {
              optionRefs.current[item.id] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(index)}
            onKeyDown={(event) => move(event, index)}
            className={cn(
              "relative z-10 inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase outline-none transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:px-4 sm:py-2 sm:text-xs",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span>{item.stepNumber}</span>
            <span className="max-w-[120px] truncate sm:max-w-[140px]">
              {item.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// Stable fallback for an empty `items` list, so `useWaitSwap` sees the same
// object on every render.
const NO_ITEM = {} as AccordionShowcaseItem;

const keyframes = `
@keyframes scroll-accordion-image-in { from { opacity: 0; scale: 1.04; } }
@keyframes scroll-accordion-title-in { from { opacity: 0; translate: 0 5px; } }
@keyframes scroll-accordion-row-fade { 0% { opacity: 0; } 22% { opacity: 1; } 78% { opacity: 1; } 100% { opacity: 0; } }
@supports (animation-timeline: view()) {
  .scroll-accordion-fade { animation: scroll-accordion-row-fade linear both; animation-timeline: view(); }
}
`;

type SwapFrom = { opacity: string; scale: string; translate: string };

/**
 * One element swapped in "wait" order: when `itemKey` changes, the element on
 * screen plays `exit` from wherever it is, and only once that ends is the
 * latest item rendered (it enters with its own CSS animation). If the key
 * comes back mid-exit, `back` settles the element from where it got to.
 * `ref` must be attached to the swapped element.
 */
function useWaitSwap<T, E extends HTMLElement>(
  ref: React.RefObject<E | null>,
  item: T,
  itemKey: string,
  exit: (el: E, from: SwapFrom) => Animation[],
  back: (el: E, from: SwapFrom) => void,
) {
  const [shownKey, setShownKey] = useState(itemKey);
  const leaving = shownKey !== itemKey;

  // The leaving element keeps showing the item it had; otherwise it follows
  // the current one. Held in state (synced during render while not leaving)
  // so render never reads a ref.
  const [lastShown, setLastShown] = useState(item);
  if (!leaving && lastShown !== item) setLastShown(item);
  const latestKey = useRef(itemKey);
  const handlers = useRef({ exit, back });
  useEffect(() => {
    latestKey.current = itemKey;
    handlers.current = { exit, back };
  });

  useEffect(() => {
    if (!leaving) return;
    const el = ref.current;
    if (!el) {
      setShownKey(latestKey.current);
      return;
    }
    let done = false;
    const animations = handlers.current.exit(el, readSwapFrom(el));
    Promise.all(animations.map((a) => a.finished))
      .then(() => {
        done = true;
        setShownKey(latestKey.current);
      })
      .catch(() => {});
    return () => {
      if (done) return;
      // The key came back before the exit finished: settle back from here.
      const from = readSwapFrom(el);
      animations.forEach((a) => a.cancel());
      handlers.current.back(el, from);
    };
  }, [leaving, ref]);

  return { shown: leaving ? lastShown : item, shownKey };
}

function readSwapFrom(el: Element): SwapFrom {
  const style = getComputedStyle(el);
  return {
    opacity: style.opacity,
    scale: style.scale === "none" ? "1" : style.scale,
    translate: style.translate === "none" ? "0px 0px" : style.translate,
  };
}

/**
 * Keeps an accordion body mounted while it closes: `open` drives the
 * transition, `mounted` drops once the closing transition ends. A body that
 * is open on the first render is simply there.
 */
function usePresence<E extends HTMLElement>(show: boolean, exitMs: number) {
  const [mounted, setMounted] = useState(show);
  const [open, setOpen] = useState(show);

  // React to `show` flipping during render: close at once, reopen a body
  // that is still mounted (mid-close), or mount a closed body first.
  const [prevShow, setPrevShow] = useState(show);
  if (show !== prevShow) {
    setPrevShow(show);
    if (!show) setOpen(false);
    else if (mounted) setOpen(true);
    else setMounted(true);
  }

  // A freshly mounted body commits closed; open it from the commit, before
  // paint. Resolve the closed styles first, or nothing transitions.
  const attach = useCallback((el: E | null) => {
    if (!el) return;
    el.getBoundingClientRect();
    setOpen(true);
  }, []);

  useEffect(() => {
    if (show || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), exitMs + 100);
    return () => window.clearTimeout(timer);
  }, [show, mounted, exitMs]);

  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target === e.currentTarget && e.propertyName === "opacity" && !show) {
      setMounted(false);
    }
  };

  return { attach, mounted, open, onTransitionEnd };
}

/** An accordion body that opens to its content height and closes to nothing. */
function AccordionBody({
  isActive,
  children,
}: {
  isActive: boolean;
  children: React.ReactNode;
}) {
  const { attach, mounted, open, onTransitionEnd } =
    usePresence<HTMLDivElement>(isActive, 350);
  if (!mounted) return null;
  return (
    <div
      ref={attach}
      onTransitionEnd={onTransitionEnd}
      className="overflow-hidden z-10"
      style={{
        display: "grid",
        gridTemplateRows: open ? "1fr" : "0fr",
        opacity: open ? 1 : 0,
        transition: `grid-template-rows 0.35s ${BODY_EASE}, opacity 0.35s ${BODY_EASE}`,
      }}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function hexToRgba(hex: string, alpha: number): string {
  if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
    let digits = hex.substring(1);
    if (digits.length === 3)
      digits = digits
        .split("")
        .map((d) => d + d)
        .join("");
    const packed = parseInt(digits, 16);
    return `rgba(${(packed >> 16) & 255},${(packed >> 8) & 255},${packed & 255},${alpha})`;
  }
  // Any other CSS colour (the theme's `var(--primary)`, rgb(), hsl()…).
  return `color-mix(in oklab, ${hex} ${alpha * 100}%, transparent)`;
}

export const ScrollAccordionShowcase = React.forwardRef<
  HTMLDivElement,
  ScrollAccordionShowcaseProps
>(
  (
    {
      items,
      defaultIndex = 0,
      displayMode = "both",
      localStorageKey = "primaryColor",
      defaultAccentColor = "var(--primary)",
      scrollerRef,
      rowEffect = "stack",
      className,
      ...props
    },
    ref,
  ) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    useBlurReveal(rootRef);
    const [activeIndex, setActiveIndex] = useState(defaultIndex);
    const [accentColor, setAccentColor] = useState<string>(defaultAccentColor);

    // Refs for precision scroll tracking and animation lockout
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const gridRef = useRef<HTMLDivElement>(null);
    const rowsRef = useRef<HTMLDivElement>(null);
    const activeIndexRef = useRef(defaultIndex);
    const isClickScrolling = useRef(false);
    const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      activeIndexRef.current = activeIndex;
    }, [activeIndex]);

    // 1. Instant 0ms LocalStorage & Theme Sync Engine
    useEffect(() => {
      if (typeof window === "undefined") return;

      const loadColor = () => {
        let foundColor: string | null = null;
        const knownKeys = [
          localStorageKey,
          "primaryColor",
          "docs-theme-color",
          "theme-color",
          "accentColor",
          "color",
          "theme",
          "primary-color",
        ];

        for (const k of knownKeys) {
          if (!k) continue;
          try {
            const val = localStorage.getItem(k);
            if (val) {
              const cleaned = val.replace(/['"]/g, "").trim();
              const hexMatch = cleaned.match(
                /#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b/,
              );
              if (hexMatch) {
                foundColor = hexMatch[0];
                break;
              }
              if (/^(rgb|hsl)a?\(/i.test(cleaned)) {
                foundColor = cleaned;
                break;
              }
            }
          } catch {
            // Unreadable stylesheet (cross-origin): try the next one.
          }
        }

        if (!foundColor && typeof localStorage !== "undefined") {
          try {
            for (let i = 0; i < localStorage.length; i++) {
              const k = localStorage.key(i);
              if (
                k &&
                (k.toLowerCase().includes("color") ||
                  k.toLowerCase().includes("theme") ||
                  k.toLowerCase().includes("primary"))
              ) {
                const val = localStorage.getItem(k);
                if (val) {
                  const match = val.match(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b/);
                  if (match) {
                    foundColor = match[0];
                    break;
                  }
                }
              }
            }
          } catch {
            // Unreadable stylesheet (cross-origin): try the next one.
          }
        }

        if (!foundColor && typeof document !== "undefined") {
          try {
            const computed = getComputedStyle(document.documentElement);
            const cssVar =
              computed.getPropertyValue("--primary-color") ||
              computed.getPropertyValue("--primary") ||
              computed.getPropertyValue("--theme-color");
            if (cssVar && cssVar.trim()) {
              const trimmed = cssVar.trim();
              if (
                /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(trimmed) ||
                /^(rgb|hsl)a?\(/i.test(trimmed)
              ) {
                foundColor = trimmed;
              }
            }
          } catch {
            // Unreadable stylesheet (cross-origin): try the next one.
          }
        }

        const targetColor = foundColor || defaultAccentColor;
        setAccentColor((prev) => (prev !== targetColor ? targetColor : prev));
      };

      loadColor();

      const origProtoSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key: string, value: string) {
        origProtoSetItem.apply(this, [key, value]);
        loadColor();
      };
      const origInstanceSetItem = window.localStorage.setItem;
      window.localStorage.setItem = function (key: string, value: string) {
        origInstanceSetItem.apply(window.localStorage, [key, value]);
        loadColor();
      };

      const observer = new MutationObserver(loadColor);
      if (typeof document !== "undefined") {
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["style", "class", "data-theme", "data-color"],
        });
      }

      window.addEventListener("storage", loadColor);
      window.addEventListener("theme-color-change", loadColor);
      const intervalId = setInterval(loadColor, 50);

      return () => {
        Storage.prototype.setItem = origProtoSetItem;
        window.localStorage.setItem = origInstanceSetItem;
        observer.disconnect();
        window.removeEventListener("storage", loadColor);
        window.removeEventListener("theme-color-change", loadColor);
        clearInterval(intervalId);
      };
    }, [localStorageKey, defaultAccentColor]);

    // 2. Scroll engine: pins the image card and tracks the active step.
    // It follows whatever actually scrolls (the window, or a scrollable
    // ancestor such as a preview panel or a modal), so the showcase works
    // wherever it is placed. Layout changes are picked up by a ResizeObserver
    // rather than polling.
    useEffect(() => {
      const grid = gridRef.current;
      if (!grid) return;

      const scroller = scrollerRef?.current ?? nearestScrollable(grid);
      const desktop = window.matchMedia("(min-width: 1024px)");
      let rafId = 0;

      const updateEngine = () => {
        // The visible area steps are measured against: the scroller's box when
        // it really scrolls, otherwise the browser viewport.
        const scrolls =
          !!scroller && scroller.scrollHeight > scroller.clientHeight + 1;
        const box = scrolls ? scroller.getBoundingClientRect() : null;
        const viewTop = box ? box.top : 0;
        const viewHeight = box ? box.height : window.innerHeight;

        // A. The image column is as tall as the visible area and pinned with
        // CSS sticky, so the card sits dead centre and never moves while the
        // rows scroll. Only the height is measured, never a per-frame offset.
        if (displayMode !== "image-only") {
          if (desktop.matches) {
            // Layout pixels (clientHeight), not the on-screen rect, which a
            // scaled preview shrinks.
            const stageHeight = scrolls ? scroller.clientHeight : window.innerHeight;
            grid.style.setProperty("--stage-h", `${stageHeight}px`);
          } else {
            grid.style.removeProperty("--stage-h");
          }
        }

        // B. Focal-line step tracking (desktop only, to avoid mobile layout shifts)
        if (
          displayMode !== "image-only" &&
          !isClickScrolling.current &&
          desktop.matches
        ) {
          const focalLine = viewTop + viewHeight * 0.5;
          let newIndex = 0;
          for (let i = 0; i < itemRefs.current.length; i++) {
            const el = itemRefs.current[i];
            if (!el) continue;
            if (el.getBoundingClientRect().top <= focalLine || i === 0) {
              newIndex = i;
            } else {
              break;
            }
          }
          // In a scroller, the ends always mean the first and last step, so the
          // last one is reachable even when it can never climb to the focal line.
          if (scroller && scrolls && scroller.scrollTop > 0) {
            const atEnd =
              scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
            if (atEnd) newIndex = itemRefs.current.length - 1;
          } else if (scroller && scrolls) {
            newIndex = 0;
          }
          if (newIndex !== activeIndexRef.current) {
            activeIndexRef.current = newIndex;
            setActiveIndex(newIndex);
          }
        }
      };

      const schedule = () => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(updateEngine);
      };

      window.addEventListener("scroll", schedule, { passive: true });
      scroller?.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      const observer = new ResizeObserver(schedule);
      observer.observe(grid);
      if (scroller) observer.observe(scroller);

      updateEngine();

      return () => {
        window.removeEventListener("scroll", schedule);
        scroller?.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        observer.disconnect();
        cancelAnimationFrame(rafId);
        if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      };
    }, [displayMode, items, scrollerRef]);

    const handleCardClick = (index: number) => {
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      isClickScrolling.current = true;
      activeIndexRef.current = index;
      setActiveIndex(index);

      // Scroll only the showcase's own scroller, never the page around it.
      const target = itemRefs.current[index];
      const grid = gridRef.current;
      const rows = rowsRef.current;
      if (target && grid) {
        // A stacked row that has already stuck reports its pinned position, so
        // aim at the spot it holds in the flow instead.
        let stuckBy = 0;
        if (rowEffect === "stack" && rows) {
          const gap = parseFloat(getComputedStyle(rows).rowGap) || 0;
          let flowTop =
            rows.getBoundingClientRect().top +
            (parseFloat(getComputedStyle(rows).paddingTop) || 0);
          for (let i = 0; i < index; i++) {
            flowTop += (itemRefs.current[i]?.offsetHeight ?? 0) + gap;
          }
          stuckBy = flowTop - target.getBoundingClientRect().top;
        }
        scrollWithin(
          scrollerRef?.current ?? nearestScrollable(grid),
          target,
          32 - stuckBy,
        );
      }

      clickTimeoutRef.current = setTimeout(() => {
        isClickScrolling.current = false;
      }, 700);
    };

    const activeItem = items[activeIndex] || items[0] || NO_ITEM;

    // The mockup image and its caption each swap in "wait" order: the old one
    // leaves completely before the new one comes in.
    const imageRef = useRef<HTMLDivElement>(null);
    const image = useWaitSwap<typeof activeItem, HTMLDivElement>(
      imageRef,
      activeItem,
      activeItem.id || "default",
      (el, from) => [
        el.animate(
          { opacity: [from.opacity, "0"], scale: [from.scale, "0.96"] },
          { duration: 400, easing: EASE_IN_OUT, fill: "forwards" },
        ),
      ],
      (el, from) => {
        el.animate(
          { opacity: [from.opacity, "1"], scale: [from.scale, "1"] },
          { duration: 400, easing: EASE_IN_OUT },
        );
      },
    );
    const captionRef = useRef<HTMLParagraphElement>(null);
    const caption = useWaitSwap<typeof activeItem, HTMLParagraphElement>(
      captionRef,
      activeItem,
      activeItem.title || "default-title",
      (el, from) => [
        el.animate(
          {
            opacity: [from.opacity, "0"],
            translate: [from.translate, "0 -5px"],
          },
          { duration: 200, easing: EASE_OUT, fill: "forwards" },
        ),
      ],
      (el, from) => {
        el.animate(
          {
            opacity: [from.opacity, "1"],
            translate: [from.translate, "0px 0px"],
          },
          { duration: 200, easing: EASE_OUT },
        );
      },
    );

    const activeBgGlow = hexToRgba(accentColor, 0.12);
    const activeBadgeBg = hexToRgba(accentColor, 0.1);

    return (
      <div
        ref={rootRef}
        data-reveal-root=""
        className={cn(
          "relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-16 select-none transition-colors duration-300",
          // The pinned image is centred in the scroll area, so the rows must
          // run from its first to its last edge with no padding of their own.
          displayMode === "both" && "lg:py-0",
          className,
        )}
        {...props}
      >
        <style>{keyframes}</style>

        {displayMode === "image-only" && (
          <ChipSwitch
            items={items}
            activeIndex={activeIndex}
            onSelect={handleCardClick}
          />
        )}

        <div
          ref={gridRef}
          className={cn(
            "flex flex-col gap-6 sm:gap-12 relative",
            displayMode === "both" &&
              "lg:grid lg:grid-cols-12 lg:gap-16 items-start lg:items-stretch",
            displayMode === "text-only" && "max-w-4xl mx-auto",
            displayMode === "image-only" && "max-w-5xl mx-auto",
          )}
        >
          {/* LEFT COLUMN: TEXT ACCORDIONS */}
          {displayMode !== "image-only" && (
            <div
              ref={rowsRef}
              // Room above, beside the image, so the first row starts level
              // with it.
              style={
                displayMode === "both"
                  ? {
                      paddingTop:
                        "max(0px, calc(var(--stage-h, 0px) / 2 - 3rem))",
                    }
                  : undefined
              }
              className={cn(
                "w-full flex flex-col gap-4 sm:gap-6",
                displayMode === "both" ? "lg:col-span-6" : "w-full",
              )}
            >
              {items.map((item, index) => {
                const isActive = activeIndex === index;
                // Fading rows keep their whole card: collapsing one as it
                // scrolls up would make it jump.
                const isOpen = isActive || rowEffect === "fade";
                return (
                  <div
                    key={item.id}
                    data-reveal=""
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    // Stacked rows pin one header lower than the one before, so
                    // each earlier card stays visible as its own card.
                    style={
                      rowEffect === "stack"
                        ? { top: 16 + index * STACK_STEP, zIndex: index + 1 }
                        : undefined
                    }
                    className={cn(
                      "scroll-mt-24 py-1",
                      displayMode === "both" && "lg:min-h-64",
                      rowEffect === "stack" && "lg:sticky",
                    )}
                  >
                    <div
                      className={cn(
                        // The "inset" accordion look: a white card whose
                        // answer sits in its own well.
                        "group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-card p-2",
                        "transition-[box-shadow,transform] duration-500 motion-reduce:transition-none",
                        SOFT,
                        rowEffect === "fade" && "scroll-accordion-fade",
                        isActive
                          ? cn("-translate-y-px", RAISED_SHADOW)
                          : SURFACE_SHADOW,
                      )}
                    >
                      {isActive && (
                        <div
                          style={{ backgroundColor: activeBgGlow }}
                          className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full blur-3xl transition-colors duration-500"
                        />
                      )}

                      {/* Accordion header */}
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => handleCardClick(index)}
                        className="relative z-10 flex w-full cursor-pointer items-start justify-between gap-4 rounded-2xl px-3 py-3 text-left outline-none sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:items-center"
                      >
                        <span className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
                          <span
                            style={
                              isActive
                                ? { backgroundColor: activeBadgeBg, color: accentColor }
                                : undefined
                            }
                            className={cn(
                              "flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-[13px] font-semibold transition-colors duration-500 motion-reduce:transition-none",
                              SOFT,
                              !isActive && cn(WELL, "text-muted-foreground"),
                            )}
                          >
                            {item.stepNumber}
                          </span>
                          <span
                            className={cn(
                              "text-base font-medium leading-snug tracking-[-0.01em] transition-colors duration-500 motion-reduce:transition-none sm:text-2xl sm:leading-tight",
                              SOFT,
                              isActive
                                ? "text-foreground"
                                : "text-muted-foreground group-hover:text-foreground",
                            )}
                          >
                            {item.title}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          style={
                            isActive
                              ? {
                                  backgroundColor: accentColor,
                                  color:
                                    accentColor === "var(--primary)"
                                      ? "var(--primary-foreground)"
                                      : "#000000",
                                }
                              : undefined
                          }
                          className={cn(
                            "mt-0.5 flex size-9 shrink-0 items-center justify-center self-start rounded-full transition-[background-color,color,rotate] duration-500 motion-reduce:transition-none sm:mt-0 sm:self-center",
                            SOFT,
                            isActive
                              ? "rotate-0"
                              : cn(
                                  WELL,
                                  "-rotate-45 text-muted-foreground group-hover:text-foreground",
                                ),
                          )}
                        >
                          <ArrowRight className="size-4" />
                        </span>
                      </button>

                      {/* Accordion body */}
                      <AccordionBody isActive={isOpen}>
                        <div className="relative z-10 px-1.5 pb-1.5">
                        <div
                          className={cn(
                            "flex flex-col gap-4 rounded-[1.25rem] p-4 sm:gap-5 sm:p-5",
                            WELL,
                          )}
                        >
                          {/* Inline mobile image for 'both' mode */}
                          {displayMode === "both" && (
                            <div
                              className={cn(
                                "relative block aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] lg:hidden",
                                SURFACE_SHADOW,
                              )}
                            >
                              <img
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                          )}
                          <p className="text-[13px] leading-relaxed text-muted-foreground sm:text-base">
                            {item.description}
                          </p>
                          {item.tags && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1 sm:gap-2">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  style={{
                                    backgroundColor: activeBadgeBg,
                                    color: accentColor,
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px]"
                                >
                                  <CheckCircle2
                                    className="size-3.5"
                                    animated={false}
                                  />
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        </div>
                      </AccordionBody>
                    </div>
                  </div>
                );
              })}
              {/* Room below, inside the column (not padding, which sticky rows
                  ignore): the last row can reach the middle of the scroll area
                  and the stack stays pinned and fully visible at the end. */}
              <div
                aria-hidden
                className="hidden lg:block"
                style={{
                  height:
                    displayMode === "both"
                      ? "max(0px, calc(var(--stage-h, 0px) / 2 - 3rem))"
                      : "calc(var(--stage-h, 0px) / 2)",
                }}
              />
            </div>
          )}

          {/* RIGHT COLUMN: STICKY DESKTOP IMAGE */}
          {displayMode !== "text-only" && (
            <div
              className={cn(
                "w-full",
                // Hide completely on mobile if displayMode is both (it's rendered inline above)
                displayMode === "both"
                  ? "hidden lg:block lg:col-span-6"
                  : "w-full",
              )}
            >
              <div
                className={cn(
                  displayMode === "both" &&
                    "lg:sticky lg:top-0 lg:flex lg:h-(--stage-h) lg:items-center",
                )}
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden rounded-[1.75rem] bg-muted",
                    RAISED_SHADOW,
                    displayMode === "both"
                      ? "aspect-[16/11]"
                      : "aspect-video md:aspect-[16/9]",
                  )}
                >
                  <div
                    key={image.shownKey}
                    ref={imageRef}
                    className="absolute inset-0 w-full h-full"
                    style={{
                      animation: `scroll-accordion-image-in 0.4s ${EASE_IN_OUT} backwards`,
                    }}
                  >
                    <img
                      src={image.shown.image}
                      alt={image.shown.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent dark:from-black/90" />
                  </div>
                  <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-10 flex items-end justify-between pointer-events-none">
                    <div
                      className={cn(
                        "flex max-w-sm flex-col gap-1 rounded-[1.25rem] bg-card/90 p-3.5 backdrop-blur-md sm:gap-1.5 sm:p-5",
                        SURFACE_SHADOW,
                      )}
                    >
                      <div className="inline-flex items-center gap-2">
                        <Sparkles
                          style={{ color: accentColor }}
                          className="size-3.5 animate-pulse motion-reduce:animate-none"
                          animated={false}
                        />
                        <span
                          style={{ color: accentColor }}
                          className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-widest"
                        >
                          {activeItem.badgeText || "Selected Service"}
                        </span>
                      </div>
                      <p
                        key={caption.shownKey}
                        ref={captionRef}
                        className="text-sm sm:text-lg font-semibold text-foreground tracking-tight leading-snug truncate"
                        style={{
                          animation: `scroll-accordion-title-in 0.2s ${EASE_OUT} backwards`,
                        }}
                      >
                        {caption.shown.title}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  },
);

ScrollAccordionShowcase.displayName = "ScrollAccordionShowcase";
