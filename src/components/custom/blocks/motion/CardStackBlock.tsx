"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useTransform, type Transition } from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, RotateCcwIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  CARD_SURFACE,
  EDGE_MASK,
  INTRO_COPY_DELAY,
  INTRO_STAGGER,
  ROUND_BUTTON,
  type CardLayout,
  type CardStackItem,
} from "@/components/custom/ui/card-stack-base";

export type { CardLayout, CardStackItem };

// ============================================================================
// MOTION
// ============================================================================

/** Content arriving: GSAP's power3.out. */
const REVEAL_EASE = [0.215, 0.61, 0.355, 1] as const;
/** Cards settle into their slot through this spring (position, tilt, scale). */
const SETTLE = { type: "spring", stiffness: 280, damping: 26, mass: 0.8 } as const;


/** The blur recipe: parts rise from `blur + 14px down`, top to bottom, left to right. */
const BLUR_FROM = { opacity: 0, y: 14, filter: "blur(10px)" };
const BLUR_TO = { opacity: 1, y: 0, filter: "blur(0px)" };
const revealTransition = (delay: number): Transition => ({
  duration: 0.6,
  delay,
  ease: REVEAL_EASE,
});

/** How far a fanned side card sits from the front card, and how far a card enters or leaves from (% of its own width). */
const FAN_SPREAD = 34;
const FAN_REACH = 72;

/** Where a card rests in the fan: slot 0 is the front card, -1 and 1 sit tilted behind it. */
const fanPose = (slot: number) => ({
  x: `${slot * FAN_SPREAD}%`,
  y: Math.abs(slot) * 14,
  rotate: slot * 7,
  scale: 1 - Math.abs(slot) * 0.14,
  zIndex: 3 - Math.abs(slot),
});

/** Where a card rests at depth `offset` (0 is the front card; the fan counts slots either side). */
const restPose = (offset: number, count: number, layout: CardLayout) =>
  layout === "fan"
    ? fanPose(offset)
    : {
        x: offset * 8,
        y: -offset * 4,
        rotate: offset * 1.6,
        scale: 1 - offset * 0.025,
        zIndex: count - offset,
      };

// ============================================================================
// COUNTER
// ============================================================================

/** The "1 of 8" counter: the old text drops out, then the new text rises in. */
function Counter({ text }: { text: string }) {
  return (
    <span aria-live="polite" className="relative inline-block text-sm tabular-nums text-muted-foreground">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={text}
          className="inline-block"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: REVEAL_EASE } }}
          exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// ============================================================================
// CARD
// ============================================================================

interface StackCardItemProps {
  item: CardStackItem;
  offset: number;
  isTop: boolean;
  count: number;
  direction: number;
  slideMultiplier: number;
  swipeToDismiss: boolean;
  canDismiss: boolean;
  /** True for the cards on screen when the stack first mounts; read once. */
  intro: boolean;
  layout: CardLayout;
  /** A click on a card beside the front one (the fan): moves it to the front. */
  onSelect?: (offset: number) => void;
  onDismiss?: (dir: "left" | "right") => void;
  renderCard?: (item: CardStackItem, index: number, isTop: boolean) => React.ReactNode;
  cardClassName?: string;
}

/** The default card body. On first load the front card's parts blur in; a card that later reaches the front already has its copy. */
function CardBody({
  item,
  animateIn,
  delay,
  dragX,
}: {
  item: CardStackItem;
  animateIn: boolean;
  delay: number;
  dragX: { get: () => number };
}) {
  const part = (i: number) => ({
    initial: animateIn ? BLUR_FROM : (false as const),
    animate: BLUR_TO,
    transition: revealTransition(delay + i * 0.07),
  });

  return (
    <>
      {/* Card header: icon, title and the link out */}
      <div className="flex items-start justify-between gap-1.5 sm:gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3.5">
          {item.icon && (
            <motion.div
              {...part(0)}
              className="pointer-events-none flex size-6 shrink-0 sm:size-12 items-center justify-center overflow-hidden rounded-xs sm:rounded-2xl"
            >
              {typeof item.icon === "string" ? (
                <img src={item.icon} alt={item.title} className="size-full object-cover" />
              ) : (
                item.icon
              )}
            </motion.div>
          )}
          <motion.h3
            {...part(1)}
            className="pointer-events-none truncate text-sm font-semibold sm:text-lg tracking-tight text-foreground"
          >
            {item.title}
          </motion.h3>
        </div>
        {item.href && (
          <motion.a
            {...part(2)}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${item.title}`}
            onClick={(e) => {
              // Prevent navigation if user was dragging
              if (Math.abs(dragX.get()) > 5) {
                e.preventDefault();
              }
            }}
            className={cn(ROUND_BUTTON, "relative z-20 size-8 sm:size-9")}
          >
            <ArrowUpRightIcon className="size-4" />
          </motion.a>
        )}
      </div>

      {/* Description */}
      {item.description && (
        <motion.p
          {...part(3)}
          className="pointer-events-none mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground"
        >
          {item.description}
        </motion.p>
      )}

      {/* Footer meta: category chip, then the date */}
      {(item.category || item.date || item.meta) && (
        <motion.div {...part(4)} className="pointer-events-none mt-4 flex items-center gap-2.5">
          {item.category && (
            <span className="rounded-full bg-[#F7F7F6] px-2 py-0.5 text-[10px] font-medium sm:px-2.5 sm:py-1 sm:text-xs text-foreground/80 dark:bg-background/50">
              {item.category}
            </span>
          )}
          {(item.date || item.meta) && (
            <span className="text-[10px] text-muted-foreground sm:text-xs">{item.date ?? item.meta}</span>
          )}
        </motion.div>
      )}
    </>
  );
}

function StackCardItem({
  item,
  offset,
  isTop,
  count,
  direction,
  slideMultiplier,
  swipeToDismiss,
  canDismiss,
  intro: introProp,
  layout,
  onSelect,
  onDismiss,
  renderCard,
  cardClassName,
}: StackCardItemProps) {
  const x = useMotionValue(0);
  const dragRotate = useTransform(x, [-260, 260], [-18, 18]);
  const [intro] = useState(introProp);
  /** The first-load stagger applies until the card has first settled. */
  const [settled, setSettled] = useState(false);
  const [dragging, setDragging] = useState(false);

  const rest = restPose(offset, count, layout);
  const isFan = layout === "fan";
  const isDraggable = isTop && swipeToDismiss && canDismiss && !isFan;
  /** A card beside the front one can be clicked to bring it forward. */
  const selectable = isFan && !isTop;
  const delay = intro && !settled ? offset * INTRO_STAGGER : 0;

  // Where the card mounts: the first-load fan (blurred), a card swinging back in,
  // or a newcomer behind (in the fan, from beyond the edge it will sit on).
  // Changing cards never blurs.
  const mountPose = intro
    ? offset === 0
      ? { ...restPose(0, count, layout), y: 16, scale: 0.95, opacity: 0, filter: "blur(6px)" }
      : { ...restPose(0, count, layout), zIndex: rest.zIndex, opacity: 0, filter: "blur(4px)" }
    : isFan
    ? { ...rest, x: `${offset * FAN_REACH}%`, scale: 0.7, opacity: 0 }
    : isTop && direction < 0
    ? {
        x: 220 * slideMultiplier,
        y: -10,
        rotate: 8 * slideMultiplier,
        scale: 0.98,
        opacity: 0,
        zIndex: count + 2,
      }
    : { ...rest, opacity: 0 };

  return (
    <motion.div
      key={item.id}
      data-icon-host
      data-dragging={dragging}
      {...(selectable
        ? {
            role: "button",
            tabIndex: 0,
            "aria-label": `Show ${item.title}`,
            onClick: () => onSelect?.(offset),
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect?.(offset);
              }
            },
          }
        : null)}
      custom={direction}
      drag={isDraggable ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragStart={() => setDragging(true)}
      onDragEnd={(_, info) => {
        setDragging(false);
        if (!isDraggable) return;
        const threshold = 80;
        const velocityThreshold = 280;
        if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
          onDismiss?.("right");
        } else if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
          onDismiss?.("left");
        }
      }}
      variants={{
        // The fan's cards leave out past the side they sit on; a stack's fly off the way it was pushed.
        exit: (dir: number) => ({
          ...(isFan
            ? { x: `${offset * FAN_REACH}%`, y: 14, rotate: offset * 10, scale: 0.7, zIndex: 1 }
            : {
                x: (dir > 0 ? 320 : -320) * (swipeToDismiss ? 1 : slideMultiplier),
                y: -10,
                rotate: (dir > 0 ? 14 : -14) * (swipeToDismiss ? 1 : slideMultiplier),
                scale: 0.96,
                zIndex: count + 2,
              }),
          opacity: 0,
          filter: "blur(10px)",
          transition: {
            duration: 0.32,
            ease: [0.25, 1, 0.5, 1],
          },
        }),
      }}
      initial={mountPose}
      animate={{ ...rest, opacity: 1, filter: "blur(0px)" }}
      exit="exit"
      onAnimationComplete={() => setSettled(true)}
      transition={{
        ...SETTLE,
        delay,
        // The blur clears on its own curve: a spring would overshoot below 0px.
        opacity: { duration: 0.35, delay },
        filter: { duration: 0.5, delay, ease: REVEAL_EASE },
      }}
      style={{
        transformOrigin: "bottom center",
        ...(isDraggable ? { x, rotate: dragRotate } : {}),
      }}
      className={cn(
        "absolute flex flex-col justify-between overflow-hidden",
        // The fan's front card is as big as a stack card (420px in a full-width fan) and
        // the side cards sit inside the fan's width, so none is ever cut off at rest.
        isFan ? "inset-y-0 left-[20%] w-[60%]" : "inset-x-0 bottom-0 top-0",
        isFan ? "p-4 sm:p-6" : "p-6",
        CARD_SURFACE,
        isDraggable
          ? "cursor-grab active:cursor-grabbing touch-none select-none"
          : isTop
          ? "cursor-default select-none"
          : selectable
          ? "cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          : "pointer-events-none select-none",
        cardClassName,
      )}
    >
      {renderCard ? (
        renderCard(item, offset, isTop)
      ) : (
        <CardBody item={item} animateIn={intro && isTop} delay={INTRO_COPY_DELAY} dragX={x} />
      )}
    </motion.div>
  );
}

// ============================================================================
// FINISHED PANEL
// ============================================================================

/** Shown once the last card has been discarded. */
function DonePanel({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.div
      initial={BLUR_FROM}
      animate={{ ...BLUR_TO, transition: revealTransition(0.18) }}
      exit={{ opacity: 0, y: -4, transition: { duration: 0.18 } }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[1.75rem] bg-[#F7F7F6] p-6 text-center dark:bg-background/50"
    >
      <motion.p
        initial={BLUR_FROM}
        animate={{ ...BLUR_TO, transition: revealTransition(0.3) }}
        className="text-sm text-muted-foreground"
      >
        All cards have been reviewed.
      </motion.p>
      <motion.button
        initial={BLUR_FROM}
        animate={{ ...BLUR_TO, transition: revealTransition(0.37) }}
        type="button"
        onClick={onReplay}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] [transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),transform_200ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      >
        <RotateCcwIcon className="size-4" />
        Replay deck
      </motion.button>
    </motion.div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================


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

/** The deprecated fan, kept for one release behind `layout="fan"`; the card-fan item is the way to use it. */
interface CardFanProps extends React.HTMLAttributes<HTMLDivElement> {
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

const CardFan = React.forwardRef<HTMLDivElement, CardFanProps>(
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
    /** Cards mounted before the first interaction play the first-load intro. */
    const [interacted, setInteracted] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(true);
    const reduceMotion = Boolean(useReducedMotion());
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
      if (!autoPlay || paused || !inView || itemCount < 2 || reduceMotion) return;
      const timer = window.setTimeout(() => {
        const next = (currentIndex + 1) % itemCount;
        setInteracted(true);
        setDirection(1);
        setCurrentIndex(next);
        onCardChangeRef.current?.(next);
      }, autoPlayInterval);
      return () => window.clearTimeout(timer);
    }, [autoPlay, paused, inView, itemCount, currentIndex, autoPlayInterval, reduceMotion]);

    if (!items || items.length === 0) {
      return null;
    }

    const total = items.length;

    const handlePrev = () => {
      setInteracted(true);
      setDirection(-1);
      const nextIdx = currentIndex > 0 ? currentIndex - 1 : total - 1;
      setCurrentIndex(nextIdx);
      onCardChange?.(nextIdx);
    };

    const handleNext = () => {
      setInteracted(true);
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
    const visibleItems: { item: CardStackItem; offset: number }[] = [];
    const count = Math.min(3, total);
    const slots = total >= 3 ? [-1, 0, 1] : total === 2 ? [0, 1] : [0];
    for (const slot of slots) {
      visibleItems.push({ item: items[(currentIndex + slot + total) % total], offset: slot });
    }

    const counterText = `${currentIndex + 1} of ${total}`;

    // Header parts blur in once on first load, after the cards have started to deal.
    const headerPart = (i: number) => ({
      initial: BLUR_FROM,
      animate: BLUR_TO,
      transition: revealTransition(0.1 + i * 0.07),
    });

    return (
      <MotionConfig reducedMotion="user">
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
                      aria-label="Previous card"
                      className={cn(ROUND_BUTTON, "size-9")}
                    >
                      <ArrowLeftIcon className="size-4" />
                    </motion.button>
                    <motion.button
                      {...headerPart(3)}
                      type="button"
                      onClick={handleNext}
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
          <div style={EDGE_MASK} className={"relative w-full overflow-hidden px-6 pb-16 pt-7 sm:px-10"}>
            <div className={"relative h-[176px] w-full sm:h-[210px]"}>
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
                      slideMultiplier={1}
                      layout="fan"
                      swipeToDismiss={false}
                      canDismiss
                      intro={!interacted}
                      onSelect={handleSelect}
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
