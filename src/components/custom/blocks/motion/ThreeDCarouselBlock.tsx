"use client";

import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { PanInfo } from "motion/react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "@/components/custom/ui/animated-icons";
import { useBlurReveal } from "@/lib/animate";
import React, { useCallback, useEffect, useRef, useState } from "react";


// Surfaces are lit by shadow and tone, never outlined.
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const RAISED_SHADOW = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
/** A round control: a soft surface that steps to the well colour on hover. */
const ROUND_BUTTON = `grid size-11 cursor-pointer place-items-center rounded-full bg-card text-foreground ${SURFACE_SHADOW} transition-[background-color,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F7F7F6] dark:hover:bg-background/70 active:scale-[0.98] active:duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`;

export interface CarouselItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description?: string;
}

export interface ThreeDCarouselProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: CarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  /** Renders the previous / next and autoplay pause buttons. Defaults to `true`. */
  showArrows?: boolean;
  /** Renders the pagination dots under the deck. Defaults to `true`. */
  showDots?: boolean;
}

// Sub-component for individual cards to cleanly manage 3D tilt hooks without loop issues
interface CarouselCardProps {
  item: CarouselItem;
  index: number;
  activeIndex: number;
  total: number;
  onClick: () => void;
  onDragEnd: (_: MouseEvent | TouchEvent, info: PanInfo) => void;
}

function CarouselCard({
  item,
  index,
  activeIndex,
  total,
  onClick,
  onDragEnd,
}: CarouselCardProps) {
  // Calculate circular distance offset for fanned 3D layout
  let diff = (index - activeIndex) % total;
  if (diff > Math.floor(total / 2)) diff -= total;
  if (diff < -Math.floor(total / 2)) diff += total;

  const offset = diff;
  const isCenter = offset === 0;

  // 3D Tilt Motion Values for interactive hover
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

  // Do not render cards that are too far out of the fan view
  if (Math.abs(offset) > 2) return null;

  return (
    <motion.div
      onClick={onClick}
      drag={isCenter ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={onDragEnd}
      initial={false}
      animate={{
        x:
          offset *
          (typeof window !== "undefined" && window.innerWidth < 640
            ? 120
            : 220),
        scale: isCenter ? 1 : Math.max(0.7, 1 - Math.abs(offset) * 0.15),
        rotateY: offset * -22,
        z: -Math.abs(offset) * 140,
        zIndex: 30 - Math.abs(offset) * 10,
        opacity: isCenter ? 1 : Math.max(0.3, 1 - Math.abs(offset) * 0.35),
      }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 28,
      }}
      className={cn(
        "absolute w-[280px] sm:w-[320px] md:w-[360px] h-[360px] sm:h-[400px] md:h-[420px] rounded-3xl",
        isCenter
          ? "cursor-grab active:cursor-grabbing z-30"
          : "cursor-pointer z-10",
      )}
    >
      {/* Inner wrapper separates hover tilt transforms from outer fanned layout transforms */}
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{
          scale: isCenter ? 1.02 : 1.05,
          transition: { duration: 0.2 },
        }}
        className={cn(
          "w-full h-full rounded-3xl overflow-hidden bg-card transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isCenter ? RAISED_SHADOW : `${SURFACE_SHADOW} hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]`,
        )}
      >
        {/* Image Background */}
        <div className="relative w-full h-full overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 motion-reduce:transition-none"
          />

          {/* Theme Adaptive Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent dark:from-black/95 dark:via-black/40 dark:to-transparent" />

          {/* Content Payload */}
          <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end pointer-events-none text-white">
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/90 backdrop-blur-md w-fit mb-2 text-primary-foreground shadow-sm">
              {item.category}
            </span>
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-1 leading-snug">
              {item.title}
            </h3>
            {item.description && (
              <p className="text-sm text-zinc-300 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export const ThreeDCarousel = React.forwardRef<
  HTMLDivElement,
  ThreeDCarouselProps
>(
  (
    {
      items,
      autoPlay = true,
      autoPlayInterval = 4000,
      showArrows = true,
      showDots = true,
      className,
      ...props
    },
    ref,
  ) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const rootRef = useRef<HTMLDivElement | null>(null);
    useBlurReveal(rootRef);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [isHovered, setIsHovered] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const total = items.length;

    const handleNext = useCallback(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    const handlePrev = useCallback(() => {
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    // Keyboard Navigation
    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleNext, handlePrev]);

    // Auto-Play Timer
    useEffect(() => {
      if (isPlaying && !isHovered) {
        timerRef.current = setInterval(handleNext, autoPlayInterval);
      } else if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }, [isPlaying, isHovered, handleNext, autoPlayInterval]);

    // Drag / Swipe Interaction
    const handleDragEnd = (_: MouseEvent | TouchEvent, info: PanInfo) => {
      const threshold = 50;
      if (info.offset.x < -threshold) {
        handleNext();
      } else if (info.offset.x > threshold) {
        handlePrev();
      }
    };

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        data-reveal-root=""
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "relative w-full h-[500px] md:h-[580px] flex flex-col items-center justify-center overflow-hidden select-none py-6",
          className,
        )}
        {...props}
      >
        {/* 3D Fanned Cards Container */}
        <div className="relative w-full max-w-4xl h-[360px] md:h-[420px] flex items-center justify-center perspective-[1200px]">
          <AnimatePresence initial={false}>
            {items.map((item, index) => (
              <CarouselCard
                key={item.id}
                item={item}
                index={index}
                activeIndex={activeIndex}
                total={total}
                onClick={() => index !== activeIndex && setActiveIndex(index)}
                onDragEnd={handleDragEnd}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation Controls Bar */}
        {showArrows && (
          <div data-reveal="" className="flex items-center gap-4 mt-6 z-10">
            <button
              onClick={handlePrev}
              aria-label="Previous Slide"
              className={ROUND_BUTTON}
            >
              <ChevronLeftIcon className="size-5" />
            </button>

            {/* Auto-play Toggle Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause Auto-play" : "Start Auto-play"}
              className={ROUND_BUTTON}
            >
              {isPlaying ? (
                <PauseIcon className="size-5" />
              ) : (
                <PlayIcon className="size-5" />
              )}
            </button>

            <button
              onClick={handleNext}
              aria-label="Next Slide"
              className={ROUND_BUTTON}
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </div>
        )}

        {/* Pagination Dots: one dot slides to the active slide */}
        {showDots && (
          <div
            data-reveal=""
            className={`relative mt-4 z-10 flex items-center gap-2 rounded-full bg-card p-2 ${SURFACE_SHADOW}`}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute left-2 top-2 size-1.5 rounded-full bg-primary transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ transform: `translateX(calc(${activeIndex} * 0.875rem))` }}
            />
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === activeIndex}
                className="relative z-10 size-1.5 cursor-pointer rounded-full bg-foreground/20 transition-colors duration-500 hover:bg-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            ))}
          </div>
        )}
      </div>
    );
  },
);

ThreeDCarousel.displayName = "ThreeDCarousel";
