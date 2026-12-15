"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "./gsap-motion";
import {
  Counter,
  CardDeck,
  DonePanel,
  reveal,
  stopReveal,
  type DeckEntry,
} from "@/components/custom/ui/card-stack-kit";
import {
  EDGE_MASK,
  ROUND_BUTTON,
  type CardLayout,
  type CardStackItem,
} from "@/components/custom/ui/card-stack-base";
import { CardFan, type CardFanProps } from "./CardFanBlock";

export type { CardLayout, CardStackItem };

interface CardStackDeckProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CardStackItem[];
  title?: string;
  /** Maximum number of cards visually stacked (front card + cards behind). Defaults to 3. */
  visibleCards?: number;
  /** Direction the card slides off on next: "right" | "left". Defaults to "right". */
  slideDirection?: "right" | "left";
  /** Whether the stack loops infinitely or stops at ends. Defaults to false. */
  loop?: boolean;
  /** Initial active card index. Defaults to 0. */
  defaultIndex?: number;
  /** Callback fired when the active card index changes. */
  onCardChange?: (index: number) => void;
  /** Callback fired when a card is dismissed/swiped. */
  onDismiss?: (item: CardStackItem, direction: "left" | "right") => void;
  /** Custom render function for card content. */
  renderCard?: (item: CardStackItem, index: number, isTop: boolean) => React.ReactNode;
  /** Custom class for individual cards. */
  cardClassName?: string;
  /** Enable dragging and swiping the top card to discard (left or right). Defaults to false. */
  swipeToDismiss?: boolean;
  /** Whether to show header navigation buttons (arrows). Defaults to true. Set to false for pure swipe-to-discard mode. */
  showNavigation?: boolean;
  /** Whether to render the header bar (title, counter, and navigation). Defaults to true. */
  showHeader?: boolean;
  /** Whether the last card can be dismissed in swipe mode. Defaults to false. */
  canDismissLastCard?: boolean;
}

export interface CardStackProps extends CardStackDeckProps {
  /**
   * @deprecated The fan is its own item now: use `CardFan` from `card-fan`. `layout="fan"`
   * still works for one release and renders it.
   */
  layout?: CardLayout;
  /** @deprecated Fan only: use the `autoPlay` prop of `CardFan`. */
  autoPlay?: boolean;
  /** @deprecated Fan only: use the `autoPlayInterval` prop of `CardFan`. */
  autoPlayInterval?: number;
}

const CardStackDeck = React.forwardRef<HTMLDivElement, CardStackDeckProps>(
  function CardStackDeck(
    {
      items,
      title,
      visibleCards = 3,
      slideDirection = "right",
      loop = false,
      defaultIndex = 0,
      onCardChange,
      onDismiss,
      renderCard,
      className,
      cardClassName,
      swipeToDismiss = false,
      showNavigation = true,
      showHeader = true,
      canDismissLastCard = false,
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
    const looping = loop;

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
    const isCompleted = currentIndex >= total;
    const canPrev = looping ? true : currentIndex > 0;
    const canNext = looping ? true : currentIndex < total - 1;
    const canDismiss = looping || canDismissLastCard || currentIndex < total - 1;

    const handlePrev = () => {
      if (!canPrev) return;
      setDirection(-1);
      const nextIdx = currentIndex > 0 ? currentIndex - 1 : total - 1;
      setCurrentIndex(nextIdx);
      onCardChange?.(nextIdx);
    };

    const handleNext = () => {
      if (!canNext) return;
      setDirection(1);
      const nextIdx = currentIndex < total - 1 ? currentIndex + 1 : 0;
      setCurrentIndex(nextIdx);
      onCardChange?.(nextIdx);
    };

    const handleDismissCard = (dismissDir: "left" | "right") => {
      if (!canDismiss) return;
      const currentItem = items[currentIndex % total];
      setDirection(dismissDir === "right" ? 1 : -1);
      const nextIdx = looping ? (currentIndex + 1) % total : currentIndex + 1;
      setCurrentIndex(nextIdx);
      onDismiss?.(currentItem, dismissDir);
      onCardChange?.(nextIdx % total);
    };

    const handleReplay = () => {
      setDirection(-1);
      setCurrentIndex(0);
      onCardChange?.(0);
    };

    // Arrow keys step the deck while the stack itself has focus: a swipe deck
    // discards, a button deck moves back and forth.
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented || e.target !== e.currentTarget || isCompleted) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const key = e.key === "ArrowRight" ? "right" : "left";
      if (swipeToDismiss) handleDismissCard(key);
      else if (key === "right") handleNext();
      else handlePrev();
    };

    // Calculate visible cards from current index
    const visibleItems: DeckEntry[] = [];
    const count = Math.min(visibleCards, total);

    if (!isCompleted) {
      for (let i = 0; i < count; i++) {
        const itemIndex = (currentIndex + i) % total;
        if (!looping && currentIndex + i >= total) {
          break;
        }
        visibleItems.push({
          item: items[itemIndex],
          offset: i,
        });
      }
    }

    const slideMultiplier = slideDirection === "left" ? -1 : 1;
    const counterText = isCompleted ? "0 left" : `${Math.min(currentIndex + 1, total)} of ${total}`;

    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="card stack"
        aria-label={title ?? "Card stack"}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cn(
          "w-full select-none rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "max-w-[500px]",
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
                    disabled={!canPrev}
                    aria-label="Previous card"
                    className={cn(ROUND_BUTTON, "size-9")}
                  >
                    <ArrowLeftIcon className="size-4" />
                  </button>
                  <button
                    data-reveal
                    type="button"
                    onClick={handleNext}
                    disabled={!canNext}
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
        <div style={EDGE_MASK} className={"relative w-full overflow-hidden px-10 pb-16 pt-7"}>
          <div className={"relative h-[210px] w-full"}>
            {isCompleted && <DonePanel onReplay={handleReplay} />}
            <CardDeck
              visible={visibleItems}
              count={count}
              direction={direction}
              slideMultiplier={slideMultiplier}
              layout="stack"
              swipeToDismiss={swipeToDismiss}
              canDismiss={canDismiss}
              onSwipe={handleDismissCard}
              renderCard={renderCard}
              cardClassName={cardClassName}
            />
          </div>
        </div>
      </div>
    );
  },
);

/**
 * A layered deck of cards: swipe or step the top one away. `layout="fan"` and the fan's
 * `autoPlay` props are deprecated and hand over to `CardFan`.
 */
export const CardStack = React.forwardRef<HTMLDivElement, CardStackProps>(
  ({ layout, autoPlay, autoPlayInterval, ...props }, ref) => {
    if (layout === "fan") {
      const { visibleCards, slideDirection, loop, onDismiss, swipeToDismiss, canDismissLastCard, ...fan } = props;
      void visibleCards, slideDirection, loop, onDismiss, swipeToDismiss, canDismissLastCard;
      return <CardFan ref={ref} autoPlay={autoPlay} autoPlayInterval={autoPlayInterval} {...(fan as CardFanProps)} />;
    }
    return <CardStackDeck ref={ref} {...props} />;
  },
);

CardStack.displayName = "CardStack";

export default CardStack;
