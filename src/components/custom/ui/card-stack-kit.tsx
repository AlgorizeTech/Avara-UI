"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRightIcon, RotateCcwIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { bezierEase, prefersReducedMotion } from "@/components/custom/blocks/gsap-motion";
import { springEase } from "@/components/custom/blocks/motion-curves";
import {
  CARD_SURFACE,
  INTRO_COPY_DELAY,
  INTRO_STAGGER,
  ROUND_BUTTON,
  type CardLayout,
  type CardStackItem,
} from "@/components/custom/ui/card-stack-base";

// ============================================================================
// MOTION
// ============================================================================

/** Cards settle into their slot through this spring (position, tilt, fade). */
const SETTLE = springEase({ stiffness: 280, damping: 26, mass: 0.8 });
/** A card leaving the deck flies out over a fixed, fast-out curve, blurring as it dissolves into the edge. */
const EXIT = { duration: 0.32, ease: bezierEase([0.25, 1, 0.5, 1]) };
const EXIT_BLUR = "blur(10px)";

/** The card follows the pointer at 80% (an elastic pull against its slot). */
const DRAG_ELASTIC = 0.8;
/** Pointer travel before a press becomes a drag. */
const DRAG_START_PX = 3;
/** Release past this distance, or faster than this speed (px/s), to discard. */
const SWIPE_OFFSET = 80;
const SWIPE_VELOCITY = 280;
/** A drag released short of discarding springs back to the slot. */
const RETURN_SPRING = { stiffness: 200, damping: 40 };


const CLEAR_REVEAL = "opacity,transform,filter";

/** The blur recipe: parts rise from `blur + 14px down`, top to bottom, left to right. */
export function reveal(parts: ArrayLike<Element>, delay: number) {
  return gsap.fromTo(
    Array.from(parts),
    { opacity: 0, y: 14, filter: "blur(10px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.6,
      stagger: 0.07,
      delay,
      ease: "power3.out",
      clearProps: CLEAR_REVEAL,
    },
  );
}

/** Stops a reveal and puts its parts back at rest, so nothing is left half-blurred. */
export function stopReveal(tween: gsap.core.Tween, parts: ArrayLike<Element>) {
  tween.kill();
  gsap.set(Array.from(parts), { clearProps: CLEAR_REVEAL });
}

/** Drag tilt: ±18° across ±260px of travel, clamped beyond. */
const dragTilt = (x: number) => Math.min(Math.max((x / 260) * 18, -18), 18);

interface CardPose {
  x: number;
  /** Horizontal offset as a % of the card's own width (the fan layout). */
  xPercent?: number;
  y: number;
  rotation: number;
  opacity: number;
  scale: number;
  zIndex: number;
  /** Starting blur in px, for the first-load intro only; it clears as the card settles. */
  blur?: number;
}

/** How far a fanned side card sits from the front card, and how far a card enters or leaves from. */
const FAN_SPREAD = 34;
const FAN_REACH = 72;

/** Where a card rests in the fan: slot 0 is the front card, -1 and 1 sit tilted behind it. */
const fanPose = (slot: number): CardPose => ({
  x: 0,
  xPercent: slot * FAN_SPREAD,
  y: Math.abs(slot) * 14,
  rotation: slot * 7,
  opacity: 1,
  scale: 1 - Math.abs(slot) * 0.14,
  zIndex: 3 - Math.abs(slot),
});

/** Where a card rests at depth `offset` (0 is the front card; the fan counts slots either side). */
const restPose = (offset: number, count: number, layout: CardLayout): CardPose =>
  layout === "fan"
    ? fanPose(offset)
    : {
        x: offset * 8,
        y: -offset * 4,
        rotation: offset * 1.6,
        opacity: 1,
        scale: 1 - offset * 0.025,
        zIndex: count - offset,
      };

/** A card that has left the deck: where it flies to. */
interface ExitPose {
  x: number;
  xPercent: number;
  rotation: number;
}

/**
 * Where a card joining the deck starts: going back, the new front card swings
 * in from the slide side; any other newcomer fades in at its slot (in the fan,
 * from beyond the edge it will sit on). Changing cards never blurs: that is
 * kept for when the deck first appears.
 */
const enterPose = (
  offset: number,
  count: number,
  direction: number,
  slideMultiplier: number,
  layout: CardLayout,
): CardPose => {
  if (layout === "fan") {
    return { ...fanPose(offset), xPercent: offset * FAN_REACH, scale: 0.7, opacity: 0 };
  }
  return offset === 0 && direction < 0
    ? {
        x: 220 * slideMultiplier,
        y: -10,
        rotation: 8 * slideMultiplier,
        opacity: 0,
        scale: 0.98,
        zIndex: count + 2,
      }
    : { ...restPose(offset, count, layout), opacity: 0 };
};

/**
 * First load: the front card rises in from below, and the cards behind it fan
 * out from underneath it into their slots.
 */
const introPose = (offset: number, count: number, layout: CardLayout): CardPose => {
  const front = restPose(0, count, layout);
  return offset === 0
    ? { ...front, y: front.y + 16, scale: 0.95, opacity: 0, blur: 6 }
    : { ...front, zIndex: restPose(offset, count, layout).zIndex, opacity: 0, blur: 4 };
};

/**
 * The first-paint style for a pose, so server HTML already shows the fan. It has
 * no blur: GSAP owns `filter` from the mount effect on, and a `filter` in React's
 * style prop would be written back over GSAP's `clearProps`.
 */
const poseStyle = (pose: CardPose): React.CSSProperties => ({
  transform: `translate(calc(${pose.xPercent ?? 0}% + ${pose.x}px), ${pose.y}px) rotate(${pose.rotation}deg) scale(${pose.scale})`,
  opacity: pose.opacity,
  zIndex: pose.zIndex,
});

/** A pose as GSAP properties. */
const gsapPose = ({ blur, ...pose }: CardPose) =>
  blur ? { ...pose, filter: `blur(${blur}px)` } : pose;

/** Pointer speed (px/s) over the last 100ms of samples. */
function releaseVelocity(history: { x: number; t: number }[]) {
  if (history.length < 2) return 0;
  const last = history[history.length - 1];
  let sample = history[0];
  for (let i = history.length - 1; i >= 0; i--) {
    sample = history[i];
    if (last.t - sample.t > 100) break;
  }
  const seconds = (last.t - sample.t) / 1000;
  return seconds === 0 ? 0 : (last.x - sample.x) / seconds;
}

// ============================================================================
// COUNTER
// ============================================================================

/** The "1 of 8" counter: when the text changes, the new text rises in. */
export function Counter({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(text);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || shown.current === text) return;
    shown.current = text;
    if (prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", clearProps: "opacity,transform" },
    );
    return () => {
      tween.kill();
      gsap.set(el, { clearProps: "opacity,transform" });
    };
  }, [text]);

  return (
    <span ref={ref} aria-live="polite" className="inline-block text-sm tabular-nums text-muted-foreground">
      {text}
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
  /** The pose this card mounts in; read once, on mount. */
  start: CardPose;
  /** True for the cards on screen when the deck first mounts; read once. */
  intro: boolean;
  /** Set once the card has left the deck: it flies out, then unmounts. */
  exit: ExitPose | null;
  layout: CardLayout;
  isDraggable: boolean;
  /** A click on a card beside the front one (the fan): moves it to the front. */
  onSelect?: (offset: number) => void;
  onSwipe?: (dir: "left" | "right") => void;
  onExited: (id: CardStackItem["id"]) => void;
  renderCard?: (item: CardStackItem, index: number, isTop: boolean) => React.ReactNode;
  cardClassName?: string;
}

function StackCardItem({
  item,
  offset,
  isTop,
  count,
  start,
  intro,
  exit,
  layout,
  isDraggable,
  onSelect,
  onSwipe,
  onExited,
  renderCard,
  cardClassName,
}: StackCardItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [startPose] = useState(start);
  const [startStyle] = useState(() => poseStyle(start));
  /** Horizontal drag offset, for telling a drag from a click on the link. */
  const dragX = useRef(0);
  const endDrag = useRef<(() => void) | null>(null);
  const latestSwipe = useRef(onSwipe);
  /** The first-load stagger applies until the intro has played once. */
  const introPending = useRef(intro);
  /** The first-load blur is still to clear. */
  const blurred = useRef((start.blur ?? 0) > 0);
  /** The starting pose has been applied. */
  const placed = useRef(false);

  useLayoutEffect(() => {
    latestSwipe.current = onSwipe;
  });

  const rest = restPose(offset, count, layout);
  const { x, y, rotation, scale, zIndex } = rest;
  const xPercent = rest.xPercent ?? 0;
  const isFan = layout === "fan";
  const exiting = exit !== null;
  const exitX = exit?.x ?? 0;
  const exitXPercent = exit?.xPercent ?? 0;
  const exitRotation = exit?.rotation ?? 0;
  const id = item.id;
  const hasBody = !renderCard;
  /** A card beside the front one can be clicked to bring it forward. */
  const selectable = isFan && !isTop && !exiting;

  // Mount: place the card in its starting pose before the first paint. It runs
  // once: dev re-runs effects on cards that are already settled, and replaying
  // the starting pose over a card at rest would snap it back to blurred.
  useLayoutEffect(() => {
    if (placed.current || !ref.current) return;
    placed.current = true;
    gsap.set(ref.current, gsapPose(startPose));
  }, [startPose]);

  // Settle into the slot, or fly out once the card has left the deck.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = prefersReducedMotion();

    if (exiting) {
      endDrag.current?.();
      const target = isFan
        ? { x: 0, xPercent: exitXPercent, y: 14, rotation: exitRotation, opacity: 0, scale: 0.7, zIndex: 1 }
        : { x: exitX, y: -10, rotation: exitRotation, opacity: 0, scale: 0.96, zIndex: count + 2 };
      if (reduce) {
        gsap.set(el, target);
        onExited(id);
        return;
      }
      // A card that rejoins the deck mid-flight clears this blur as it settles.
      blurred.current = true;
      const tween = gsap.to(el, {
        ...target,
        filter: EXIT_BLUR,
        duration: EXIT.duration,
        ease: EXIT.ease,
        overwrite: "auto",
        onComplete: () => onExited(id),
      });
      return () => {
        tween.kill();
      };
    }

    const target = { x, xPercent, y, rotation, scale, opacity: 1, zIndex };
    if (reduce) {
      gsap.set(el, { ...target, clearProps: "filter" });
      blurred.current = false;
      introPending.current = false;
      return;
    }
    const delay = introPending.current ? Math.abs(offset) * INTRO_STAGGER : 0;
    const settle = gsap.to(el, {
      ...target,
      duration: SETTLE.duration,
      ease: SETTLE.ease,
      delay,
      overwrite: "auto",
    });
    // The blur clears on its own curve: a spring would overshoot below 0px.
    const unblur = blurred.current
      ? gsap.to(el, {
          filter: "blur(0px)",
          duration: 0.5,
          delay,
          ease: "power3.out",
          clearProps: "filter",
          onComplete: () => {
            blurred.current = false;
            introPending.current = false;
          },
        })
      : null;
    return () => {
      settle.kill();
      unblur?.kill();
    };
  }, [x, xPercent, y, rotation, scale, zIndex, isFan, exiting, exitX, exitXPercent, exitRotation, count, id, offset, onExited]);

  // First load only: the front card's parts blur in, top to bottom. A card that
  // later moves to the front already has its copy.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !introPending.current || !isTop || exiting || !hasBody || prefersReducedMotion()) return;
    const parts = el.querySelectorAll("[data-reveal]");
    if (!parts.length) return;
    const tween = reveal(parts, INTRO_COPY_DELAY);
    return () => stopReveal(tween, parts);
  }, [isTop, exiting, hasBody]);

  // Unmount: drop any drag in progress and the drag's return spring.
  useEffect(() => {
    const el = ref.current;
    return () => {
      endDrag.current?.();
      if (el) gsap.killTweensOf(el);
    };
  }, []);

  const paintDrag = (el: HTMLElement, value: number) => {
    dragX.current = value;
    gsap.set(el, { x: value, rotation: dragTilt(value) });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !isDraggable || exiting) return;
    if (e.pointerType === "mouse" ? e.button !== 0 : e.isPrimary === false) return;
    endDrag.current?.();

    const pointerId = e.pointerId;
    const startX = e.pageX;
    const startY = e.pageY;
    const origin = Number(gsap.getProperty(el, "x")) || 0;
    const history = [{ x: e.pageX, t: performance.now() }];
    let lastX = e.pageX;
    let dragging = false;

    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      lastX = ev.pageX;
      history.push({ x: ev.pageX, t: performance.now() });
      const dx = ev.pageX - startX;
      if (!dragging) {
        if (Math.hypot(dx, ev.pageY - startY) < DRAG_START_PX) return;
        dragging = true;
        el.dataset.dragging = "true";
        gsap.killTweensOf(el, "x,rotation");
      }
      paintDrag(el, (origin + dx) * DRAG_ELASTIC);
    };

    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      el.dataset.dragging = "false";
      endDrag.current = null;
    };

    const end = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      stop();
      if (!dragging) return;
      const offsetX = (ev.type === "pointercancel" ? lastX : ev.pageX) - startX;
      const velocity = releaseVelocity(history);
      if (offsetX > SWIPE_OFFSET || velocity > SWIPE_VELOCITY) {
        latestSwipe.current?.("right");
      } else if (offsetX < -SWIPE_OFFSET || velocity < -SWIPE_VELOCITY) {
        latestSwipe.current?.("left");
      } else {
        const from = dragX.current;
        if (from === 0) return;
        if (prefersReducedMotion()) {
          paintDrag(el, 0);
          return;
        }
        const { duration, ease } = springEase({
          ...RETURN_SPRING,
          restDelta: Math.min(1, 1 / Math.abs(from)),
        });
        gsap.to(el, {
          x: 0,
          duration,
          ease,
          overwrite: "auto",
          onUpdate: () => paintDrag(el, Number(gsap.getProperty(el, "x")) || 0),
        });
      }
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    endDrag.current = stop;
  };

  return (
    <div
      ref={ref}
      data-icon-host
      onPointerDown={handlePointerDown}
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
      style={{ transformOrigin: "bottom center", ...startStyle }}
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
        <>
          {/* Card header: icon, title and the link out */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3.5">
              {item.icon && (
                <div
                  data-reveal
                  className="pointer-events-none flex size-6 shrink-0 sm:size-12 items-center justify-center overflow-hidden rounded-2xl"
                >
                  {typeof item.icon === "string" ? (
                    <img src={item.icon} alt={item.title} className="size-full object-cover" />
                  ) : (
                    item.icon
                  )}
                </div>
              )}
              <h3
                data-reveal
                className="pointer-events-none truncate text-sm font-semibold sm:text-lg tracking-tight text-foreground"
              >
                {item.title}
              </h3>
            </div>
            {item.href && (
              <a
                data-reveal
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${item.title}`}
                onClick={(e) => {
                  // Prevent navigation if user was dragging
                  if (Math.abs(dragX.current) > 5) {
                    e.preventDefault();
                  }
                }}
                className={cn(ROUND_BUTTON, "relative z-20 size-8 sm:size-9")}
              >
                <ArrowUpRightIcon className="size-4" />
              </a>
            )}
          </div>

          {/* Description */}
          {item.description && (
            <p
              data-reveal
              className="pointer-events-none mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground"
            >
              {item.description}
            </p>
          )}

          {/* Footer meta: category chip, then the date */}
          {(item.category || item.date || item.meta) && (
            <div data-reveal className="pointer-events-none mt-4 flex items-center gap-2.5">
              {item.category && (
                <span className="rounded-full bg-[#F7F7F6] px-2 py-0.5 text-[10px] font-medium sm:px-2.5 sm:py-1 sm:text-xs text-foreground/80 dark:bg-background/50">
                  {item.category}
                </span>
              )}
              {(item.date || item.meta) && (
                <span className="text-[10px] text-muted-foreground sm:text-xs">{item.date ?? item.meta}</span>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ============================================================================
// DECK (keeps leaving cards mounted until they have flown out)
// ============================================================================

export interface DeckEntry {
  item: CardStackItem;
  offset: number;
}

interface ExitingCard extends DeckEntry {
  exit: ExitPose;
}

const sameDeck = (a: DeckEntry[], b: DeckEntry[]) =>
  a.length === b.length &&
  a.every((entry, i) => entry.item.id === b[i].item.id && entry.offset === b[i].offset);

interface CardDeckProps {
  visible: DeckEntry[];
  count: number;
  direction: 1 | -1;
  slideMultiplier: number;
  layout: CardLayout;
  swipeToDismiss: boolean;
  canDismiss: boolean;
  onSwipe?: (dir: "left" | "right") => void;
  onSelect?: (offset: number) => void;
  renderCard?: (item: CardStackItem, index: number, isTop: boolean) => React.ReactNode;
  cardClassName?: string;
}

export function CardDeck({
  visible,
  count,
  direction,
  slideMultiplier,
  layout,
  swipeToDismiss,
  canDismiss,
  onSwipe,
  onSelect,
  renderCard,
  cardClassName,
}: CardDeckProps) {
  const [shown, setShown] = useState(visible);
  const [exiting, setExiting] = useState<ExitingCard[]>([]);
  // The cards on screen when the deck mounts play the first-load intro; any card
  // that joins later animates in from its own pose.
  const [animateEntries, setAnimateEntries] = useState(false);

  if (!sameDeck(shown, visible)) {
    const ids = new Set(visible.map((entry) => entry.item.id));
    const left = shown.filter((entry) => !ids.has(entry.item.id));
    const flyX = 320 * (swipeToDismiss ? 1 : slideMultiplier);
    const flyRotation = 14 * (swipeToDismiss ? 1 : slideMultiplier);
    setExiting((prev) => [
      // A card that comes back mid-flight rejoins the deck from where it is.
      ...prev.filter((entry) => !ids.has(entry.item.id)),
      ...left.map((entry) => ({
        ...entry,
        // The fan's cards leave out past the side they sit on; a stack's fly off the way it was pushed.
        exit:
          layout === "fan"
            ? { x: 0, xPercent: entry.offset * FAN_REACH, rotation: entry.offset * 10 }
            : {
                x: direction > 0 ? flyX : -flyX,
                xPercent: 0,
                rotation: direction > 0 ? flyRotation : -flyRotation,
              },
      })),
    ]);
    setShown(visible);
    setAnimateEntries(true);
  }

  const handleExited = useCallback((id: CardStackItem["id"]) => {
    setExiting((prev) => prev.filter((entry) => entry.item.id !== id));
  }, []);

  const entries = [
    ...exiting.filter((entry) => !visible.some((v) => v.item.id === entry.item.id)),
    ...visible
      .slice()
      .reverse()
      .map((entry) => ({ ...entry, exit: null })),
  ];

  return (
    <>
      {entries.map(({ item, offset, exit }) => {
        const isTop = offset === 0;
        return (
          <StackCardItem
            key={item.id}
            item={item}
            offset={offset}
            isTop={isTop}
            count={count}
            start={
              animateEntries
                ? enterPose(offset, count, direction, slideMultiplier, layout)
                : introPose(offset, count, layout)
            }
            intro={!animateEntries}
            exit={exit}
            layout={layout}
            isDraggable={isTop && swipeToDismiss && canDismiss && layout === "stack"}
            onSelect={onSelect}
            onSwipe={onSwipe}
            onExited={handleExited}
            renderCard={renderCard}
            cardClassName={cardClassName}
          />
        );
      })}
    </>
  );
}

// ============================================================================
// FINISHED PANEL
// ============================================================================

/** Shown once the last card has been discarded. */
export function DonePanel({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // The panel blurs in once the last card is on its way out, then its parts follow.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const parts = el.querySelectorAll("[data-reveal]");
    const panel = gsap.fromTo(
      el,
      { opacity: 0, y: 14, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, delay: 0.18, ease: "power3.out", clearProps: CLEAR_REVEAL },
    );
    const copy = reveal(parts, 0.3);
    return () => {
      stopReveal(copy, parts);
      panel.kill();
      gsap.set(el, { clearProps: CLEAR_REVEAL });
    };
  }, []);

  const replay = () => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      onReplay();
      return;
    }
    gsap.to(el, {
      opacity: 0,
      y: -4,
      duration: 0.18,
      ease: "power2.out",
      overwrite: "auto",
      onComplete: onReplay,
    });
  };

  return (
    <div
      ref={ref}
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[1.75rem] bg-[#F7F7F6] p-6 text-center dark:bg-background/50"
    >
      <p data-reveal className="text-sm text-muted-foreground">
        All cards have been reviewed.
      </p>
      <button
        data-reveal
        type="button"
        onClick={replay}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] [transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),transform_200ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      >
        <RotateCcwIcon className="size-4" />
        Replay deck
      </button>
    </div>
  );
}
