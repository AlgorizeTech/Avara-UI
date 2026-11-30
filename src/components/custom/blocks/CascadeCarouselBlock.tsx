"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/custom/ui/animated-icons";
import { prefersReducedMotion, useBlurReveal, useInView } from "@/lib/animate";
import { cn } from "@/lib/utils";

// ==========================================
// CASCADE CAROUSEL
// Columns of photograph cards that scroll forever, each column against its
// neighbour, so the wall never settles. Cards come in different heights like a
// bento grid; the top and bottom melt into the surface. It stops while the
// pointer is over it, while it is off screen and for anyone who asked for less
// motion.
// ==========================================

export interface CascadeCarouselItem {
  image: string;
  /** A short caption on the card. Cards without one show the photograph alone. */
  title?: string;
}

export interface CascadeCarouselProps extends React.HTMLAttributes<HTMLElement> {
  items?: CascadeCarouselItem[];
  /** Columns on a wide screen; a narrow one shows two. */
  columns?: 2 | 3 | 4;
  /** Seconds for one column to scroll through its cards once. */
  speed?: number;
  /** Stop while the pointer is over the wall. */
  pauseOnHover?: boolean;
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY = "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const DEFAULT_ITEMS: CascadeCarouselItem[] = [
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg", title: "Misty pines" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg", title: "Autumn path" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg", title: "Emerald peak" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg", title: "Coastal shore" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1509316975850-ff9c5deb0cd9-1790146212209.jpg" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg", title: "Alpine ridge" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146211/photo-1519681393784-d120267933ba-1790146212210.jpg" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg", title: "Canyon river" },
  { image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg" },
];

/** Card heights, repeated down each column: the bento rhythm. */
const HEIGHTS = ["h-44", "h-60", "h-36", "h-52", "h-40", "h-56"];

function Column({
  cards,
  reverse,
  speed,
  running,
  offset,
}: {
  cards: CascadeCarouselItem[];
  reverse: boolean;
  speed: number;
  running: boolean;
  offset: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);

  // One pass of the track is half its height, so the second copy lines up with the first.
  useEffect(() => {
    const el = track.current;
    if (!el || typeof el.animate !== "function") return;
    const run = el.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-50%)" }],
      { duration: speed * 1000, iterations: Infinity, easing: "linear", direction: reverse ? "reverse" : "normal" },
    );
    run.pause();
    animation.current = run;
    return () => {
      run.cancel();
      animation.current = null;
    };
  }, [speed, reverse]);

  useEffect(() => {
    const run = animation.current;
    if (!run) return;
    if (running) run.play();
    else run.pause();
  }, [running]);

  const cycle = (copy: number) =>
    cards.map((card, i) => (
      <figure
        key={`${copy}-${i}`}
        aria-hidden={copy === 1}
        className={cn(
          `relative shrink-0 overflow-hidden rounded-[1.25rem] ${SURFACE_SHADOW}`,
          HEIGHTS[(i + offset) % HEIGHTS.length],
        )}
      >
        <img src={card.image} alt={copy === 0 ? (card.title ?? "") : ""} draggable={false} className="size-full object-cover" />
        {card.title && (
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
            {card.title}
          </figcaption>
        )}
      </figure>
    ));

  return (
    <div className="min-w-0 flex-1">
      <div ref={track} className="flex flex-col will-change-transform">
        {/* Two equal copies, each with its own bottom gap, so half the track is exactly one copy. The second is what scrolls into view as the first leaves. */}
        <div className="flex flex-col gap-3 pb-3">{cycle(0)}</div>
        <div className="flex flex-col gap-3 pb-3">{cycle(1)}</div>
      </div>
    </div>
  );
}

export const CascadeCarousel = React.forwardRef<HTMLElement, CascadeCarouselProps>(function CascadeCarousel(
  { items = DEFAULT_ITEMS, columns = 3, speed = 40, pauseOnHover = true, className, ...props },
  forwardedRef,
) {
  const rootRef = useRef<HTMLElement | null>(null);
  const onScreen = useInView(rootRef);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [still, setStill] = useState(false);
  useBlurReveal(rootRef);

  // Reduced motion leaves the wall at rest; checked after mount so the server markup matches.
  useEffect(() => setStill(prefersReducedMotion()), []);

  // Deal the cards out to the columns in turn, so neighbours never repeat.
  const lanes = useMemo(() => {
    const lists: CascadeCarouselItem[][] = Array.from({ length: columns }, () => []);
    items.forEach((item, i) => lists[i % columns].push(item));
    return lists.map((list) => (list.length >= 3 ? list : [...list, ...items].slice(0, Math.max(3, list.length))));
  }, [items, columns]);

  if (items.length === 0) return null;

  const running = onScreen && !still && !userPaused && !(pauseOnHover && hovered);

  return (
    <section
      ref={(node) => {
        rootRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      }}
      data-reveal-root=""
      aria-roledescription="carousel"
      aria-label="Photograph wall"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn("relative h-[30rem] overflow-hidden rounded-[1.75rem] p-3 sm:h-[34rem]", TRAY, className)}
      {...props}
    >
      <div className="flex h-full gap-3">
        {lanes.map((cards, lane) => (
          <div key={lane} className={cn("min-w-0 flex-1 overflow-hidden", lane >= 2 && "hidden sm:block")}>
            <Column cards={cards} reverse={lane % 2 === 1} speed={speed + lane * 6} running={running} offset={lane * 2} />
          </div>
        ))}
      </div>

      {/* The top and bottom melt into the surface. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-card via-card/80 to-transparent sm:h-28" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card via-card/80 to-transparent sm:h-28" />

      <button
        type="button"
        data-reveal=""
        onClick={() => setUserPaused((p) => !p)}
        aria-label={userPaused ? "Play wall" : "Pause wall"}
        className={`absolute bottom-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full bg-card text-foreground ${SURFACE_SHADOW} transition-[background-color,scale] duration-500 ${SOFT} hover:bg-[#F7F7F6] dark:hover:bg-background/70 active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`}
      >
        {userPaused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
      </button>
    </section>
  );
});

export default CascadeCarousel;
