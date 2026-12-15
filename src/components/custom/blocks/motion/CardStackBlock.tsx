"use client";

import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  BLUR_FROM,
  BLUR_TO,
  Counter,
  DonePanel,
  StackCardItem,
  revealTransition,
} from "@/components/custom/ui/card-stack-motion-kit";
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
  (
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
  ) => {
    const [currentIndex, setCurrentIndex] = useState(
      Math.min(Math.max(0, defaultIndex), Math.max(0, items.length - 1)),
    );
    const [direction, setDirection] = useState<1 | -1>(1);
    /** Cards mounted before the first interaction play the first-load intro. */
    const [interacted, setInteracted] = useState(false);
    const looping = loop;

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
      setInteracted(true);
      setDirection(-1);
      const nextIdx = currentIndex > 0 ? currentIndex - 1 : total - 1;
      setCurrentIndex(nextIdx);
      onCardChange?.(nextIdx);
    };

    const handleNext = () => {
      if (!canNext) return;
      setInteracted(true);
      setDirection(1);
      const nextIdx = currentIndex < total - 1 ? currentIndex + 1 : 0;
      setCurrentIndex(nextIdx);
      onCardChange?.(nextIdx);
    };

    const handleDismissCard = (dismissDir: "left" | "right") => {
      if (!canDismiss) return;
      const currentItem = items[currentIndex % total];
      setInteracted(true);
      setDirection(dismissDir === "right" ? 1 : -1);
      const nextIdx = looping ? (currentIndex + 1) % total : currentIndex + 1;
      setCurrentIndex(nextIdx);
      onDismiss?.(currentItem, dismissDir);
      onCardChange?.(nextIdx % total);
    };

    const handleReplay = () => {
      setInteracted(true);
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
    const visibleItems: { item: CardStackItem; offset: number }[] = [];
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

    // Header parts blur in once on first load, after the cards have started to deal.
    const headerPart = (i: number) => ({
      initial: BLUR_FROM,
      animate: BLUR_TO,
      transition: revealTransition(0.1 + i * 0.07),
    });

    return (
      <MotionConfig reducedMotion="user">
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
            <div className="mb-4 flex items-center justify-between px-1">
              {title ? (
                <motion.h2 {...headerPart(0)} className="text-xl font-semibold tracking-tight text-foreground">
                  {title}
                </motion.h2>
              ) : (
                <motion.div {...headerPart(0)}>
                  <Counter text={counterText} />
                </motion.div>
              )}
              <div className="flex items-center gap-3">
                {title && (
                  <motion.div {...headerPart(1)}>
                    <Counter text={counterText} />
                  </motion.div>
                )}
                {showNavigation && (
                  <div className="flex items-center gap-1.5">
                    <motion.button
                      {...headerPart(2)}
                      type="button"
                      onClick={handlePrev}
                      disabled={!canPrev}
                      aria-label="Previous card"
                      className={cn(ROUND_BUTTON, "size-9")}
                    >
                      <ArrowLeftIcon className="size-4" />
                    </motion.button>
                    <motion.button
                      {...headerPart(3)}
                      type="button"
                      onClick={handleNext}
                      disabled={!canNext}
                      aria-label="Next card"
                      className={cn(ROUND_BUTTON, "size-9")}
                    >
                      <ArrowRightIcon className="size-4" />
                    </motion.button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Stack container with generous padding so stacked cards and shadows never clip */}
          <div style={EDGE_MASK} className={"relative w-full overflow-hidden px-10 pb-16 pt-7"}>
            <div className={"relative h-[210px] w-full"}>
              <AnimatePresence>
                {isCompleted && <DonePanel key="done" onReplay={handleReplay} />}
              </AnimatePresence>
              <AnimatePresence custom={direction}>
                {visibleItems
                  .slice()
                  .reverse()
                  .map(({ item, offset }) => (
                    <StackCardItem
                      key={item.id}
                      item={item}
                      offset={offset}
                      isTop={offset === 0}
                      count={count}
                      direction={direction}
                      slideMultiplier={slideMultiplier}
                      layout="stack"
                      swipeToDismiss={swipeToDismiss}
                      canDismiss={canDismiss}
                      intro={!interacted}
                      onDismiss={handleDismissCard}
                      renderCard={renderCard}
                      cardClassName={cardClassName}
                    />
                  ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </MotionConfig>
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
