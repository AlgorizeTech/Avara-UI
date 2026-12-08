"use client";

import { cn } from "@/lib/utils";
import gsap from "gsap";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MapPinIcon,
  RotateCcwIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, prefersReducedMotion } from "@/lib/animate";
import React, { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import { bezierEase, gsapTicker } from "./gsap-motion";
import {
  createSpringFollower,
  MOTION_EASE,
  springEase,
  type SpringFollower,
} from "./motion-curves";

export interface MemoryItem {
  id: string;
  title: string;
  location?: string;
  date?: string;
  image: string;
  description?: string;
  tag?: string;
}

export interface MemoriesCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: MemoryItem[];
  onCardChange?: (index: number) => void;
  /** `default` puts the caption under the photo, `overlay` sets it on the photo. */
  variant?: MemoriesCardVariant;
}

export type MemoriesCardVariant = "default" | "overlay";

/**
 * One lookup of class strings per variant. `default` is a white tray with the
 * caption under the photo; `overlay` runs the photo edge to edge and sets the
 * caption on it, over a soft blur that fades out upward so the text stays legible.
 */
const SURFACES: Record<
  MemoriesCardVariant,
  { card: string; photo: string; caption: string; scrim: string; blur: string; chip: string; title: string; body: string }
> = {
  default: {
    card: "p-2",
    photo: "relative flex-1 rounded-[1.25rem]",
    caption: "px-3 pb-2 pt-3.5",
    scrim: "",
    blur: "",
    chip: "bg-[#F7F7F6] text-muted-foreground dark:bg-background/50",
    title: "text-foreground",
    body: "text-muted-foreground",
  },
  overlay: {
    card: "overflow-hidden",
    photo: "absolute inset-0 rounded-[1.75rem]",
    caption: "absolute inset-x-0 bottom-0 px-5 pb-5 pt-16",
    // Static layers, no animation: a gradient for contrast and a blurred copy of the
    // photo that fades out upward. They are part of the photo, so they are there
    // from the first frame, before any text.
    scrim: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent",
    blur: "pointer-events-none absolute inset-0 size-full scale-110 object-cover blur-2xl [-webkit-mask-image:linear-gradient(to_top,#000_25%,transparent_62%)] [mask-image:linear-gradient(to_top,#000_25%,transparent_62%)]",
    chip: "bg-white/15 text-white backdrop-blur-md",
    title: "text-white",
    body: "text-white/80",
  },
};

// ------------------------------------------
// Motion — the same numbers as the motion/ build
// ------------------------------------------

/** Every card's pose, written to the DOM as one transform in Motion's order. */
type Pose = {
  x: number;
  y: number;
  scale: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  opacity: number;
};
type PoseKey = keyof Pose;

/** Where a card starts when it joins the deck. */
const MOUNT_POSE: Pose = { x: 0, y: 50, scale: 0.8, rotateX: 0, rotateY: 0, rotateZ: 0, opacity: 0 };
/** Shared by the round controls under the deck. */
const CONTROL =
  "inline-grid size-9 place-items-center rounded-full text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/60 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none";

const MOUNT_STYLE = { opacity: 0, transform: "translateY(50px) scale(0.8)" };

/** Fan slots and the mount entrance. */
const SLOT_SPRING = { stiffness: 260, damping: 25 };
/** Hover tilt on the front card. */
const TILT_SPRING = { stiffness: 300, damping: 25 };
/** The spring that pulls a released card back inside its 0/0 drag constraints. */
const BOUNCE_SPRING = { stiffness: 200, damping: 40 };
const DRAG_ELASTIC = 0.6;
/** Leaving the deck: a 0.3s tween on Motion's default `easeOut`. */
const EXIT_EASE = bezierEase(MOTION_EASE.easeOut);

/** Drag styles Motion puts on an element while `drag="x"` is on. */
const DRAG_STYLE: React.CSSProperties = {
  userSelect: "none",
  WebkitUserSelect: "none",
  WebkitTouchCallout: "none",
  touchAction: "pan-y",
} as React.CSSProperties;

interface SpringRun {
  tween: gsap.core.Tween;
  from: number;
  to: number;
  duration: number;
  ease: (progress: number) => number;
}

interface CardMotion {
  el: HTMLDivElement | null;
  pose: Pose;
  /** The last slot values asked for — only a changed value animates. */
  targets: Partial<Pose>;
  runs: Partial<Record<PoseKey, SpringRun>>;
  exit: gsap.core.Tween | null;
  /** Wears the hover tilt (the front card, including one that is leaving). */
  tilted: boolean;
}

function frameTransform(p: Pose) {
  let t = "";
  if (p.x) t += `translateX(${p.x}px) `;
  if (p.y) t += `translateY(${p.y}px) `;
  if (p.scale !== 1) t += `scale(${p.scale}) `;
  if (p.rotateX) t += `rotateX(${p.rotateX}deg) `;
  if (p.rotateY) t += `rotateY(${p.rotateY}deg) `;
  if (p.rotateZ) t += `rotateZ(${p.rotateZ}deg) `;
  return t ? t.trim() : "none";
}

function renderPose(card: CardMotion) {
  if (!card.el) return;
  card.el.style.transform = frameTransform(card.pose);
  card.el.style.opacity = String(card.pose.opacity);
}

/** Speed of a running spring right now, so a new target keeps its momentum. */
function velocityOf(run: SpringRun | undefined) {
  if (!run) return 0;
  const p = run.tween.progress();
  if (p >= 1) return 0;
  const a = Math.max(0, p - 0.001);
  const b = Math.min(1, p + 0.001);
  return (((run.ease(b) - run.ease(a)) / (b - a)) * (run.to - run.from)) / run.duration;
}

function stop(card: CardMotion, key: PoseKey) {
  card.runs[key]?.tween.kill();
  delete card.runs[key];
}

function springTo(
  card: CardMotion,
  key: PoseKey,
  to: number,
  spring: { stiffness: number; damping: number },
) {
  const velocity = velocityOf(card.runs[key]);
  stop(card, key);
  const from = card.pose[key];
  if (from === to) return;
  if (prefersReducedMotion()) {
    card.pose[key] = to;
    renderPose(card);
    return;
  }
  const { duration, ease } = springEase({ ...spring, velocity: velocity / (to - from) });
  const tween = gsap.to(card.pose, {
    [key]: to,
    duration,
    ease,
    onUpdate: () => renderPose(card),
  });
  card.runs[key] = { tween, from, to, duration, ease };
}

// Calculate fanned background spread offsets
function slotFor(index: number): Partial<Pose> {
  const isFront = index === 0;
  const fanRotate = index === 1 ? 6 : index === 2 ? -6 : index * 4;
  const fanX = index === 1 ? 24 : index === 2 ? -24 : 0;
  const fanY = index * 12;
  return {
    scale: 1 - index * 0.05,
    rotateZ: isFront ? 0 : fanRotate,
    x: isFront ? 0 : fanX,
    y: isFront ? 0 : fanY,
    opacity: 1,
  };
}

/** Tilt range: pointer offset ±150px maps onto ±14deg, clamped. */
const tiltFrom = (offset: number) =>
  Math.max(-14, Math.min(14, (offset / 150) * 14));

/** A card on screen: in the deck, or still flying out of it. */
interface StackEntry {
  item: MemoryItem;
  index: number;
  zIndex: number;
  present: boolean;
}

export const MemoriesCard = React.forwardRef<HTMLDivElement, MemoriesCardProps>(
  ({ items, onCardChange, variant = "default", className, ...props }, ref) => {
    const surface = SURFACES[variant];
    const [cards, setCards] = useState<MemoryItem[]>(items);
    // The swiped card leaves toward the side it was thrown.
    const [exitDirection, setExitDirection] = useState(1);
    const [, forceRender] = useReducer((n: number) => n + 1, 0);

    const elements = useRef(new Map<string, HTMLDivElement>());
    const motions = useRef(new Map<string, CardMotion>());
    const rendered = useRef<StackEntry[]>([]);
    const exited = useRef(new Set<string>());
    const tilt = useRef<{ x: SpringFollower; y: SpringFollower } | null>(null);
    const endDrag = useRef<(() => void) | null>(null);

    // 3D Tilt springs for the front card, fed by the pointer offset from its centre
    useLayoutEffect(() => {
      const apply = () =>
        motions.current.forEach((card) => {
          if (!card.tilted || !tilt.current) return;
          card.pose.rotateX = tilt.current.x.get();
          card.pose.rotateY = tilt.current.y.get();
          renderPose(card);
        });
      tilt.current = {
        x: createSpringFollower(0, apply, { ...TILT_SPRING, ticker: gsapTicker }),
        y: createSpringFollower(0, apply, { ...TILT_SPRING, ticker: gsapTicker }),
      };
      const cardMotions = motions.current;
      return () => {
        tilt.current?.x.destroy();
        tilt.current?.y.destroy();
        tilt.current = null;
        endDrag.current?.();
        // Forget what was asked for, so a remount (Strict Mode) picks every
        // animation up again from where it stopped.
        cardMotions.forEach((card) => {
          Object.values(card.runs).forEach((run) => run?.tween.kill());
          card.runs = {};
          card.targets = {};
          card.exit?.kill();
          card.exit = null;
        });
      };
    }, []);

    const setTilt = (offsetX: number, offsetY: number) => {
      tilt.current?.x.set(-tiltFrom(offsetY));
      tilt.current?.y.set(tiltFrom(offsetX));
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setTilt(e.clientX - centerX, e.clientY - centerY);
    };

    const handleMouseLeave = () => {
      setTilt(0, 0);
    };

    /** Cycle the deck: 1 sends the front card to the back, -1 brings the last one forward. */
    const commit = (next: MemoryItem[], exit: number) => {
      setExitDirection(exit);
      setCards(next);
      setTilt(0, 0);
      const nextIndex = items.findIndex((orig) => orig.id === next[0]?.id);
      if (onCardChange && nextIndex >= 0) onCardChange(nextIndex);
    };
    const advance = (direction: 1 | -1) => {
      if (cards.length < 2) return;
      const next = [...cards];
      if (direction === 1) next.push(next.shift()!);
      else next.unshift(next.pop()!);
      commit(next, -direction);
    };
    const goTo = (id: string) => {
      const at = cards.findIndex((card) => card.id === id);
      if (at <= 0) return;
      commit([...cards.slice(at), ...cards.slice(0, at)], -1);
    };

    const handleDragEnd = (offsetX: number) => {
      if (Math.abs(offsetX) > 80) {
        if (cards.length < 2) return;
        const next = [...cards];
        next.push(next.shift()!);
        commit(next, offsetX < 0 ? -1 : 1);
      }
    };
    const dragEnd = useRef(handleDragEnd);
    dragEnd.current = handleDragEnd;

    // Horizontal drag of the front card: 0/0 constraints with 0.6 elastic, so
    // the card trails the pointer at 0.6x and springs home on release.
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
      if (e.pointerType === "mouse" ? e.button > 0 : e.isPrimary === false) return;
      const card = motions.current.get(id);
      if (!card) return;
      endDrag.current?.();
      // Grabbing the card stops whatever its x and y were doing.
      stop(card, "x");
      stop(card, "y");

      const startX = e.pageX;
      const startY = e.pageY;
      let lastX = startX;
      let originX = 0;
      let dragging = false;

      const move = (ev: PointerEvent) => {
        lastX = ev.pageX;
        const offsetX = ev.pageX - startX;
        if (!dragging) {
          if (Math.hypot(offsetX, ev.pageY - startY) < 3) return;
          dragging = true;
          originX = card.pose.x;
        }
        card.pose.x = (originX + offsetX) * DRAG_ELASTIC;
        renderPose(card);
      };
      const up = (ev: PointerEvent) => {
        remove();
        if (!dragging) return;
        const offsetX = (ev.type === "pointercancel" ? lastX : ev.pageX) - startX;
        springTo(card, "x", 0, BOUNCE_SPRING);
        requestAnimationFrame(() => dragEnd.current(offsetX));
      };
      const remove = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        endDrag.current = null;
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
      endDrag.current = remove;
    };

    const handleReset = () => {
      setExitDirection(1);
      setCards(items);
      if (onCardChange) onCardChange(0);
    };

    // Cards in the deck (the first four), plus any still flying out, kept
    // where they sat in the previous render.
    const present: StackEntry[] = [];
    cards.forEach((item, index) => {
      // Hide cards deep in the stack for performance
      if (index > 3) return;
      present.push({ item, index, zIndex: cards.length - index, present: true });
    });
    const presentIds = new Set(present.map((entry) => entry.item.id));
    const entries = [...present];
    rendered.current.forEach((entry, i) => {
      if (presentIds.has(entry.item.id) || exited.current.has(entry.item.id)) return;
      entries.splice(i, 0, { ...entry, present: false });
    });

    useLayoutEffect(() => {
      const seen = new Set<string>();
      entries.forEach((entry) => {
        const id = entry.item.id;
        seen.add(id);
        let card = motions.current.get(id);
        if (!card) {
          card = { el: null, pose: { ...MOUNT_POSE }, targets: {}, runs: {}, exit: null, tilted: false };
          motions.current.set(id, card);
        }
        card.el = elements.current.get(id) ?? null;

        const tilted = entry.index === 0;
        if (tilted !== card.tilted) {
          card.tilted = tilted;
          card.pose.rotateX = tilted && tilt.current ? tilt.current.x.get() : 0;
          card.pose.rotateY = tilted && tilt.current ? tilt.current.y.get() : 0;
          renderPose(card);
        }

        if (entry.present) {
          exited.current.delete(id);
          if (card.exit) {
            card.exit.kill();
            card.exit = null;
            card.targets = {};
          }
          const slot = slotFor(entry.index);
          (Object.keys(slot) as PoseKey[]).forEach((key) => {
            const value = slot[key] as number;
            if (card.targets[key] === value) return;
            card.targets[key] = value;
            springTo(card, key, value, SLOT_SPRING);
          });
        } else if (!card.exit) {
          const leaving = card;
          (["x", "rotateZ", "opacity"] as const).forEach((key) => stop(leaving, key));
          leaving.exit = gsap.to(leaving.pose, {
            x: exitDirection * 350,
            opacity: 0,
            rotateZ: exitDirection * 20,
            duration: prefersReducedMotion() ? 0 : 0.3,
            ease: EXIT_EASE,
            onUpdate: () => renderPose(leaving),
            onComplete: () => {
              exited.current.add(id);
              forceRender();
            },
          });
        }
      });

      motions.current.forEach((card, id) => {
        if (seen.has(id)) return;
        Object.values(card.runs).forEach((run) => run?.tween.kill());
        card.exit?.kill();
        motions.current.delete(id);
        exited.current.delete(id);
      });
      rendered.current = entries;
    });

    const frontId = cards[0]?.id;
    const activeIndex = items.findIndex((orig) => orig.id === frontId);

    // The front card's text and chips blur in on first load and on every swap.
    const lastFront = useRef<string | null>(null);
    useEffect(() => {
      if (!frontId) return;
      const first = lastFront.current === null;
      lastFront.current = frontId;
      const front = elements.current.get(frontId);
      if (!front) return;
      blurIn(Array.from(front.querySelectorAll<HTMLElement>("[data-swap]")), 55, first ? 250 : 140, 1.7);
    }, [frontId]);

    const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        advance(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        advance(-1);
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex min-h-[520px] w-full select-none flex-col items-center justify-center gap-8 py-8",
          className,
        )}
        {...props}
      >
        {/* Card stack */}
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Memories"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="relative flex h-[440px] w-[300px] items-center justify-center rounded-[1.75rem] [perspective:1200px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:h-[480px] sm:w-[340px] md:w-[380px]"
        >
          {entries.map(({ item, index, zIndex, present: isPresent }) => {
            const isFront = index === 0;
            const canDrag = isFront && isPresent;
            const originalIndex = items.findIndex((orig) => orig.id === item.id);

            return (
              <div
                key={item.id}
                ref={(el) => {
                  if (el) elements.current.set(item.id, el);
                  else elements.current.delete(item.id);
                }}
                style={
                  isFront
                    ? { ...MOUNT_STYLE, zIndex, ...DRAG_STYLE }
                    : { ...MOUNT_STYLE, zIndex }
                }
                draggable={isFront ? false : undefined}
                onMouseMove={isFront ? handleMouseMove : undefined}
                onMouseLeave={isFront ? handleMouseLeave : undefined}
                onPointerDown={canDrag ? (e) => handlePointerDown(e, item.id) : undefined}
                aria-hidden={isFront ? undefined : true}
                className={cn(
                  "absolute inset-0 flex flex-col rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60",
                  surface.card,
                  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
                  isFront ? "cursor-grab active:cursor-grabbing" : "pointer-events-none",
                )}
              >
                {/* Photo */}
                <div className={cn("min-h-0 overflow-hidden bg-[#F7F7F6] dark:bg-background/50", surface.photo)}>
                  <img
                    src={item.image}
                    alt={isFront ? item.title : ""}
                    draggable={false}
                    className="pointer-events-none size-full object-cover"
                  />
                  {surface.blur && <img aria-hidden alt="" src={item.image} draggable={false} className={surface.blur} />}
                  {surface.scrim && <div aria-hidden className={surface.scrim} />}
                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                    {item.tag ? (
                      <span
                        data-swap
                        className="inline-flex items-center gap-1.5 rounded-full bg-card/85 px-3 py-1 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur-md"
                      >
                        <SparklesIcon className="size-3.5" animated={false} />
                        {item.tag}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span
                      data-swap
                      className="rounded-full bg-card/85 px-2.5 py-1 text-xs font-medium tabular-nums text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur-md"
                    >
                      {originalIndex + 1} / {items.length}
                    </span>
                  </div>
                </div>

                {/* Caption: only the front card shows it, so the deck behind stays a quiet stack */}
                <div
                  className={cn(
                    "pointer-events-none transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    surface.caption,
                    isFront ? "opacity-100" : "opacity-0",
                  )}
                >
                  {(item.date || item.location) && (
                    <div data-swap className="mb-2 flex flex-wrap items-center gap-1.5 text-xs">
                      {item.date && (
                        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1", surface.chip)}>
                          <CalendarIcon className="size-3.5" animated={false} />
                          {item.date}
                        </span>
                      )}
                      {item.location && (
                        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1", surface.chip)}>
                          <MapPinIcon className="size-3.5" animated={false} />
                          {item.location}
                        </span>
                      )}
                    </div>
                  )}
                  <h3 data-swap className={cn("text-xl font-semibold leading-snug tracking-tight", surface.title)}>
                    {item.title}
                  </h3>
                  {item.description && (
                    <p data-swap className={cn("mt-1 line-clamp-2 text-sm leading-relaxed", surface.body)}>
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {cards[0] ? `${cards[0].title}, memory ${activeIndex + 1} of ${items.length}` : ""}
        </p>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50">
            <button
              type="button"
              onClick={() => advance(-1)}
              aria-label="Previous memory"
              className={cn(CONTROL, "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]")}
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {items.map((orig, i) => (
                <button
                  key={orig.id}
                  type="button"
                  onClick={() => goTo(orig.id)}
                  aria-label={`Show ${orig.title}`}
                  aria-current={i === activeIndex ? "true" : undefined}
                  className="group grid h-6 place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-full"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      i === activeIndex ? "w-5 bg-primary" : "w-1.5 bg-foreground/15 group-hover:bg-foreground/30",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => advance(1)}
              aria-label="Next memory"
              className={cn(CONTROL, "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]")}
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset stack order"
            title="Reset stack order"
            className={cn(CONTROL, "size-11 bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70")}
          >
            <RotateCcwIcon className="size-4" />
          </button>
        </div>
      </div>
    );
  },
);

MemoriesCard.displayName = "MemoriesCard";
