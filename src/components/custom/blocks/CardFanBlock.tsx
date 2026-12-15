"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "./gsap-motion";
import { Counter, CardDeck, reveal, stopReveal, type DeckEntry } from "@/components/custom/ui/card-stack-kit";
import { EDGE_MASK, ROUND_BUTTON, type CardStackItem } from "@/components/custom/ui/card-stack-base";

export type { CardStackItem };

export interface CardFanProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CardStackItem[];
  title?: string;
  /** Initial active card index. Defaults to 0. */
  defaultIndex?: number;
  /** Callback fired when the active card index changes. */
  onCardChange?: (index: number) => void;
  /** Custom render function for card content. */
  renderCard?: (item: CardStackItem, index: number, isTop: boolean) => React.ReactNode;
  /** Custom class for individual cards. */
  cardClassName?: string;
  /** Whether to show header navigation buttons (arrows). Defaults to true. */
  showNavigation?: boolean;
  /** Whether to render the header bar (title, counter, and navigation). Defaults to true. */
  showHeader?: boolean;
  /** Advance to the next card on a timer. Pauses on hover and focus. Defaults to true. */
  autoPlay?: boolean;
  /** Milliseconds between automatic advances. Defaults to 3200. */
  autoPlayInterval?: number;
}

/**
 * Three cards at once, the front one large between two smaller tilted ones. It loops
 * forever: click a side card, use the arrows or let `autoPlay` move on.
 */
export const CardFan = React.forwardRef<HTMLDivElement, CardFanProps>(
  function CardFan(
    {
      items,
      title,
      defaultIndex = 0,
      onCardChange,
      renderCard,
      className,
      cardClassName,
      showNavigation = true,
      showHeader = true,
      autoPlay = true,
      autoPlayInterval = 3200,
      onKeyDown,
      ...props
    },
    ref,
  ) {
    const [currentIndex, setCurrentIndex] = useState(
      Math.min(Math.max(0, defaultIndex), Math.max(0, items.length - 1)),
    );
    const [direction, setDirection] = useState<1 | -1>(1);
    const headerRef = useRef<HTMLDivElement>(null);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(true);
    const onCardChangeRef = useRef(onCardChange);
    useLayoutEffect(() => {
      onCardChangeRef.current = onCardChange;
    });

    // The fan auto-advances, but only while it can be seen and nobody is
    // pointing at it or using it.
    useEffect(() => {
      const root = rootRef.current;
      if (!autoPlay || !root) return;
      const pause = () => setPaused(true);
      const resume = () => setPaused(false);
      root.addEventListener("pointerenter", pause);
      root.addEventListener("pointerleave", resume);
      root.addEventListener("focusin", pause);
      root.addEventListener("focusout", resume);
      const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
      observer.observe(root);
      return () => {
        root.removeEventListener("pointerenter", pause);
        root.removeEventListener("pointerleave", resume);
        root.removeEventListener("focusin", pause);
        root.removeEventListener("focusout", resume);
        observer.disconnect();
      };
    }, [autoPlay]);

    // Each change of card (timed or by hand) restarts the wait.
    const itemCount = items?.length ?? 0;
    useEffect(() => {
      if (!autoPlay || paused || !inView || itemCount < 2 || prefersReducedMotion()) return;
      const timer = window.setTimeout(() => {
        const next = (currentIndex + 1) % itemCount;
        setDirection(1);
        setCurrentIndex(next);
        onCardChangeRef.current?.(next);
      }, autoPlayInterval);
      return () => window.clearTimeout(timer);
    }, [autoPlay, paused, inView, itemCount, currentIndex, autoPlayInterval]);

    // First load: the header's parts blur in once, just after the cards start to deal.
    useLayoutEffect(() => {
      const parts = headerRef.current?.querySelectorAll("[data-reveal]");
      if (!parts?.length || prefersReducedMotion()) return;
      const tween = reveal(parts, 0.1);
      return () => stopReveal(tween, parts);
    }, []);

    if (!items || items.length === 0) {
      return null;
    }

    const total = items.length;

    const handlePrev = () => {
      setDirection(-1);
      const nextIdx = currentIndex > 0 ? currentIndex - 1 : total - 1;
      setCurrentIndex(nextIdx);
      onCardChange?.(nextIdx);
    };

    const handleNext = () => {
      setDirection(1);
      const nextIdx = currentIndex < total - 1 ? currentIndex + 1 : 0;
      setCurrentIndex(nextIdx);
      onCardChange?.(nextIdx);
    };

    // A click on a fanned side card brings it to the front.
    const handleSelect = (slot: number) => {
      if (slot > 0) handleNext();
      else if (slot < 0) handlePrev();
    };

    // Arrow keys step the fan while it has focus.
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented || e.target !== e.currentTarget) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const key = e.key === "ArrowRight" ? "right" : "left";
      if (key === "right") handleNext();
      else handlePrev();
    };

    // The front card, the one before it on the left and the one after it on the right.
    const visibleItems: DeckEntry[] = [];
    const count = Math.min(3, total);
    const slots = total >= 3 ? [-1, 0, 1] : total === 2 ? [0, 1] : [0];
    for (const slot of slots) {
      visibleItems.push({ item: items[(currentIndex + slot + total) % total], offset: slot });
    }

    const counterText = `${currentIndex + 1} of ${total}`;

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        role="group"
        aria-roledescription="card stack"
        aria-label={title ?? "Card stack"}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cn(
          "w-full select-none rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "max-w-[780px]",
          className,
        )}
        {...props}
      >
        {/* Header: title or counter on the left, navigation on the right */}
        {showHeader && (
          <div ref={headerRef} className="mb-4 flex items-center justify-between px-1">
            {title ? (
              <h2 data-reveal className="text-xl font-semibold tracking-tight text-foreground">
                {title}
              </h2>
            ) : (
              <div data-reveal>
                <Counter text={counterText} />
              </div>
            )}
            <div className="flex items-center gap-3">
              {title && (
                <div data-reveal>
                  <Counter text={counterText} />
                </div>
              )}
              {showNavigation && (
                <div className="flex items-center gap-1.5">
                  <button
                    data-reveal
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous card"
                    className={cn(ROUND_BUTTON, "size-9")}
                  >
                    <ArrowLeftIcon className="size-4" />
                  </button>
                  <button
                    data-reveal
                    type="button"
                    onClick={handleNext}
                    aria-label="Next card"
                    className={cn(ROUND_BUTTON, "size-9")}
                  >
                    <ArrowRightIcon className="size-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stack container with generous padding so stacked cards and shadows never clip */}
        <div style={EDGE_MASK} className={"relative w-full overflow-hidden px-6 pb-16 pt-7 sm:px-10"}>
          <div className={"relative h-[176px] w-full sm:h-[210px]"}>
            <CardDeck
              visible={visibleItems}
              count={count}
              direction={direction}
              slideMultiplier={1}
              layout="fan"
              swipeToDismiss={false}
              canDismiss
              onSelect={handleSelect}
              renderCard={renderCard}
              cardClassName={cardClassName}
            />
          </div>
        </div>
      </div>
    );
  },
);

export default CardFan;
