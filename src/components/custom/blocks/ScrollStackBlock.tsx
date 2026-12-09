"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";

// ==========================================
// TYPES & INTERFACES
// ==========================================
export interface StackItem {
  id: string;
  title: string;
  description: string;
  content?: React.ReactNode;
  /** Custom background color hex (e.g. "#1e3a8a"), CSS color, or Tailwind classes (e.g. "bg-blue-900") */
  color?: string;
  /** Optional alias for color */
  bgColor?: string;
  icon?: React.ElementType;
}

/**
 * How the cards settle once the next one slides over them.
 * - `stack`: each card pins a little lower than the last, so every title stays readable.
 * - `deck`: every card pins at the same spot; buried cards shrink, lift, dim and blur.
 * - `pile`: like `deck`, but each buried card also tilts, like papers dropped on a desk.
 */
export type ScrollStackLayout = "stack" | "deck" | "pile";

// A resting `filter` still costs a layer, so an undimmed card gets none.
const dim = (amount: number) =>
  amount > 0.002 ? `brightness(${1 - amount})` : "";

// Resting tilt (degrees) of a buried card in the `pile` layout, by position.
const PILE_TILT = [-2.4, 1.8, -1.4, 2.2];

export interface ScrollStackProps extends React.HTMLAttributes<HTMLDivElement> {
  items: StackItem[];
  layout?: ScrollStackLayout; // How buried cards settle (default: "stack")
  depthScale?: number; // How much smaller each buried card gets (default: 0.05)
  cardGap?: number; // `stack` only: pixel offset between pinned cards (default: 24)
  scroller?: string | Element | null; // Scroll viewport driving the effect
}

// Helper to determine if a color string is a direct CSS color (hex, rgb, hsl, var)
const isCssColor = (c?: string): boolean => {
  if (!c) return false;
  return (
    c.startsWith("#") ||
    c.startsWith("rgb") ||
    c.startsWith("hsl") ||
    c.startsWith("var(")
  );
};

// ==========================================
// MAIN CONTAINER (SCROLL-DRIVEN)
// ==========================================
export const ScrollStack = ({
  items,
  layout = "stack",
  depthScale = 0.05,
  cardGap = 24,
  scroller,
  className,
  ...props
}: ScrollStackProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Resolve everything against the document the component actually lives in,
    // so the effect also works when rendered inside an iframe.
    const doc = container.ownerDocument;
    const win = doc.defaultView ?? window;
    let scrollerEl =
      typeof scroller === "string"
        ? doc.querySelector(scroller)
        : (scroller ?? null);
    // No explicit scroller (or a ref that was still null when passed):
    // fall back to the nearest scrollable ancestor.
    if (!scrollerEl) {
      let parent = container.parentElement;
      while (parent && parent !== doc.documentElement) {
        const style = win.getComputedStyle(parent);
        if (
          /(auto|scroll|overlay)/.test(style.overflowY) &&
          parent.scrollHeight > parent.clientHeight
        ) {
          scrollerEl = parent;
          break;
        }
        parent = parent.parentElement;
      }
    }

    // Scrub each card as the NEXT card scrolls from 85% to 20% of the viewport
    const update = () => {
      const viewportTop = scrollerEl
        ? scrollerEl.getBoundingClientRect().top
        : 0;
      const viewportHeight = scrollerEl
        ? scrollerEl.clientHeight
        : win.innerHeight;
      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.2;

      // How far the next card has covered each card, 0 to 1.
      const covered = cardRefs.current.map((card, index) => {
        const nextCard = cardRefs.current[index + 1];
        if (!card || !nextCard) return 0;
        // Measure the untransformed position (its pinned wrapper plus the
        // card's layout offset), so its own lift and tilt never feed back.
        const wrapper = nextCard.parentElement as HTMLElement;
        const nextTop =
          wrapper.getBoundingClientRect().top - viewportTop + nextCard.offsetTop;
        return Math.min(1, Math.max(0, (start - nextTop) / (start - end)));
      });

      // A card is buried by every card above it, so its depth is the sum of theirs.
      let burial = 0;
      for (let index = cardRefs.current.length - 1; index >= 0; index--) {
        const card = cardRefs.current[index];
        burial += covered[index];
        if (!card || index === items.length - 1) continue; // Last card never recedes

        if (layout === "stack") {
          const targetScale = 1 - (items.length - 1 - index) * depthScale;
          card.style.transform = `scale(${1 + (targetScale - 1) * covered[index]})`;
          card.style.filter = dim(0.08 * covered[index]);
          continue;
        }

        const depth = Math.min(burial, 3);
        const tilt =
          layout === "pile"
            ? PILE_TILT[index % PILE_TILT.length] * covered[index]
            : 0;
        const lift = layout === "pile" ? 10 : 14;
        card.style.transform = `translateY(${-burial * lift}px) scale(${1 - burial * depthScale}) rotate(${tilt}deg)`;
        // Buried cards dim with brightness, never opacity: a translucent card
        // would show the one beneath it through its own surface.
        card.style.filter = `${dim(depth * 0.05)} ${
          layout === "deck" && depth > 0.02 ? `blur(${depth * 1.2}px)` : ""
        }`.trim();
      }
    };

    update();
    const scrollTarget: EventTarget = scrollerEl ?? win;
    scrollTarget.addEventListener("scroll", update, { passive: true });
    win.addEventListener("resize", update);

    return () => {
      scrollTarget.removeEventListener("scroll", update);
      win.removeEventListener("resize", update);
      cardRefs.current.forEach((card) => {
        if (card) {
          card.style.transform = "";
          card.style.filter = "";
        }
      });
    };
  }, [items.length, layout, depthScale, scroller]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full pb-16", className)}
      {...props}
    >
      {items.map((item, index) => {
        const customColor = item.color || item.bgColor;
        const hasCssBg = Boolean(customColor && isCssColor(customColor));

        return (
          <div
            key={item.id}
            className="sticky flex w-full justify-center pb-8"
            // Each card sticks a little lower than the one before, which is
            // what makes the stack fan out rather than pile up exactly.
            style={{ top: (layout === "stack" ? 16 : 48) + (layout === "stack" ? index * cardGap : 0) }}
          >
            <div
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={
                hasCssBg && customColor
                  ? { backgroundColor: customColor }
                  : undefined
              }
              className={cn(
                "relative w-full max-w-4xl h-[22rem] md:h-[26rem] rounded-[1.75rem] p-6 md:p-8 origin-top flex flex-col md:flex-row gap-6 md:gap-8 overflow-hidden transition-colors duration-500",
                "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
                hasCssBg
                  ? "text-white"
                  : customColor
                    ? customColor
                    : "bg-card text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60",
              )}
            >
              <div className="flex-1 flex flex-col justify-center relative z-10">
                {item.icon && (
                  <div
                    className={cn(
                      "size-11 rounded-full flex items-center justify-center mb-5",
                      customColor
                        ? "bg-white/15 text-white"
                        : "bg-[#F7F7F6] dark:bg-background/50 text-primary",
                    )}
                  >
                    <item.icon className="size-5" />
                  </div>
                )}
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-[1.1] text-balance mb-3">
                  {item.title}
                </h2>
                <p
                  className={cn(
                    "text-sm sm:text-base leading-relaxed max-w-sm",
                    customColor ? "text-white/85" : "text-muted-foreground",
                  )}
                >
                  {item.description}
                </p>
              </div>

              {/* Right-side content payload, sitting in a soft well */}
              {item.content && (
                <div
                  className={cn(
                    "flex-1 relative z-10 rounded-[1.25rem] overflow-hidden hidden md:flex items-stretch",
                    customColor
                      ? "bg-black/15"
                      : "bg-[#F7F7F6] dark:bg-background/50",
                  )}
                >
                  {item.content}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
