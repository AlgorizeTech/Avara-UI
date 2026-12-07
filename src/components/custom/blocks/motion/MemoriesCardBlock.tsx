"use client";

import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { PanInfo, Variants } from "motion/react";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MapPinIcon,
  RotateCcwIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn } from "@/lib/animate";
import React, { useEffect, useRef, useState } from "react";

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

// The swiped card leaves toward the side it was thrown: `custom` is -1 or 1.
const exitVariants: Variants = {
  exit: (direction: number) => ({
    x: direction * 350,
    opacity: 0,
    rotateZ: direction * 20,
    transition: { duration: 0.3 },
  }),
};

/** Shared by the round controls under the deck. */
const CONTROL =
  "inline-grid size-9 place-items-center rounded-full text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/60 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none";

export const MemoriesCard = React.forwardRef<HTMLDivElement, MemoriesCardProps>(
  ({ items, onCardChange, variant = "default", className, ...props }, ref) => {
    const surface = SURFACES[variant];
    const [cards, setCards] = useState<MemoryItem[]>(items);
    const [exitDirection, setExitDirection] = useState(1);

    // 3D Tilt Motion Values for Front Card
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(useTransform(y, [-150, 150], [14, -14]), {
      stiffness: 300,
      damping: 25,
    });
    const rotateY = useSpring(useTransform(x, [-150, 150], [-14, 14]), {
      stiffness: 300,
      damping: 25,
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set(e.clientX - centerX);
      y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    const commit = (next: MemoryItem[], exit: number) => {
      setExitDirection(exit);
      setCards(next);
      x.set(0);
      y.set(0);
      const nextIndex = items.findIndex((orig) => orig.id === next[0]?.id);
      if (onCardChange && nextIndex >= 0) onCardChange(nextIndex);
    };
    /** 1 sends the front card to the back, -1 brings the last one forward. */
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

    const handleDragEnd = (_: MouseEvent | TouchEvent, info: PanInfo) => {
      if (Math.abs(info.offset.x) > 80 && cards.length > 1) {
        const next = [...cards];
        next.push(next.shift()!);
        commit(next, info.offset.x < 0 ? -1 : 1);
      }
    };

    const handleReset = () => {
      setExitDirection(1);
      setCards(items);
      if (onCardChange) onCardChange(0);
    };

    const reduce = useReducedMotion();
    const deck = useRef<HTMLDivElement>(null);
    const frontId = cards[0]?.id;
    const activeIndex = items.findIndex((orig) => orig.id === frontId);

    // The front card's text and chips blur in on first load and on every swap.
    const lastFront = useRef<string | null>(null);
    useEffect(() => {
      if (!frontId) return;
      const first = lastFront.current === null;
      lastFront.current = frontId;
      const front = deck.current?.querySelector<HTMLElement>('[data-front="true"]');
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
          ref={deck}
          role="group"
          aria-roledescription="carousel"
          aria-label="Memories"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="relative flex h-[440px] w-[300px] items-center justify-center rounded-[1.75rem] [perspective:1200px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:h-[480px] sm:w-[340px] md:w-[380px]"
        >
          <AnimatePresence custom={exitDirection}>
            {cards.map((item, index) => {
              if (index > 3) return null;
              const isFront = index === 0;
              const originalIndex = items.findIndex((orig) => orig.id === item.id);
              const fanRotate = index === 1 ? 6 : index === 2 ? -6 : index * 4;
              const fanX = index === 1 ? 24 : index === 2 ? -24 : 0;
              const fanZIndex = cards.length - index;

              return (
                <motion.div
                  key={item.id}
                  data-front={isFront ? "true" : undefined}
                  style={isFront ? { rotateX, rotateY, zIndex: fanZIndex } : { zIndex: fanZIndex }}
                  onMouseMove={isFront ? handleMouseMove : undefined}
                  onMouseLeave={isFront ? handleMouseLeave : undefined}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  initial={{ scale: 0.8, opacity: 0, y: 50 }}
                  animate={{
                    scale: 1 - index * 0.05,
                    rotateZ: isFront ? 0 : fanRotate,
                    x: isFront ? 0 : fanX,
                    y: isFront ? 0 : index * 12,
                    opacity: 1,
                  }}
                  custom={exitDirection}
                  variants={exitVariants}
                  exit="exit"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 25 }}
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
                </motion.div>
              );
            })}
          </AnimatePresence>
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
