"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HandIcon,
  PauseIcon,
  PlayIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, useBlurReveal, useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";

/**
 * An image source.
 *
 * A plain URL string in any React app. Next.js users importing a static asset
 * get a `StaticImageData` object instead, which `next/image` accepts — hence the
 * structural second branch rather than a `next/image` type import, which would
 * make this file Next-only.
 */
type StaticImageLike = { src: string; height?: number; width?: number; blurDataURL?: string };
type ImgSrc = string | StaticImageLike;

const srcOf = (img: ImgSrc) => (typeof img === "string" ? img : img.src);

// ==========================================
// DESIGN — surfaces are lit by shadow and tone, never outlined
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const RAISED_SHADOW = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
/** The near-invisible ring that keeps a white tray's edge crisp. */
const TRAY = `bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 ${TRAY_SHADOW}`;
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
/** A round control: a soft surface that steps lighter on hover and presses in. */
const ROUND_BUTTON = `grid shrink-0 cursor-pointer place-items-center rounded-full bg-card/90 text-foreground backdrop-blur-sm ${SURFACE_SHADOW} transition-[background-color,box-shadow,scale] duration-500 ${SOFT} hover:bg-card active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Box = { left: number; top: number; width: number; height: number };

/**
 * Where the active item of a row of buttons sits, so one pill can slide to it.
 * Re-measured when the active item or the item count changes, and on resize.
 */
function useActiveBox(count: number, active: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [box, setBox] = useState<Box | null>(null);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[active];
      if (el) {
        setBox({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, count]);

  return { refs, box };
}

const PILL_SLIDE = `pointer-events-none absolute transition-[left,top,width,height] duration-700 ${SOFT} motion-reduce:transition-none`;

type DotRailProps = {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  className?: string;
  dotClassName?: string;
  activeDotClassName?: string;
};

/** Pagination dots with one indicator that slides to the active dot. */
function DotRail({
  count,
  active,
  onSelect,
  className,
  dotClassName = "size-2 rounded-full bg-foreground/25 transition-colors duration-500 hover:bg-foreground/45",
  activeDotClassName = "rounded-full bg-primary",
}: DotRailProps) {
  const { refs, box } = useActiveBox(count, active);
  return (
    <div className={cn("relative flex flex-wrap items-center justify-center gap-1.5 rounded-full p-2", className)}>
      {box && (
        <span
          aria-hidden
          className={cn(PILL_SLIDE, activeDotClassName)}
          style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
        />
      )}
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          ref={(node) => {
            refs.current[i] = node;
          }}
          onClick={() => onSelect(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === active}
          className={cn("relative z-10 cursor-pointer", FOCUS, dotClassName)}
        />
      ))}
    </div>
  );
}

/** The cross-fading image layers behind a hero or thumbnail carousel. */
function Backdrop({ srcs, active }: { srcs: string[]; active: number }) {
  return (
    <>
      {srcs.map((src, i) => (
        <div
          key={`${src}_${i}`}
          aria-hidden
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-[opacity,filter] duration-700",
            SOFT,
            "motion-reduce:transition-none",
            i === active ? "opacity-100 [filter:none]" : "opacity-0 [filter:blur(10px)]",
          )}
          style={{ backgroundImage: `url("${src}")` }}
        />
      ))}
      <div aria-hidden className="absolute inset-0 bg-black/50" />
    </>
  );
}

type ImageCarouselProps = {
  images?: ImgSrc[];
  rootClassName?: string;
  slideClassName?: string;
  arrowClassName?: string;
  dotClassName?: string;
  activeDotClassName?: string;
  prevIcon?: React.ReactNode;
  nextIcon?: React.ReactNode;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  transitionDuration?: number;
  transitionEasing?: string;
  imageWidth?: number;
  imageHeight?: number;
  showArrows?: boolean;
  showDots?: boolean;
  /**
   * The element used for images. Defaults to a plain `img`, so this component
   * works in any React app with no adaptation. In Next.js, pass `next/image`
   * to keep automatic optimisation: `imageComponent={Image}`.
   */
  imageComponent?: React.ElementType;
};

export function ImageCarousel({
  images = [],
  rootClassName = `relative h-60 w-full min-w-80 overflow-hidden rounded-[1.75rem] ${TRAY} md:h-[470px] lg:h-[540px]`,
  slideClassName = "h-60 min-w-full bg-muted object-cover sm:h-96 md:h-[540px]",
  arrowClassName = `absolute top-1/2 z-20 size-8 -translate-y-1/2 md:size-10 ${ROUND_BUTTON}`,
  dotClassName,
  activeDotClassName,
  prevIcon,
  nextIcon,
  autoPlay = false,
  autoPlayInterval = 3000,
  transitionDuration = 700,
  transitionEasing = "cubic-bezier(0.22, 1, 0.36, 1)",
  imageWidth = 1200,
  imageHeight = 540,
  showArrows = true,
  showDots = true,
  imageComponent: Image = "img",
}: ImageCarouselProps) {
  const [currentSlider, setCurrentSlider] = useState<number>(0);
  const rootRef = useRef<HTMLDivElement>(null);
  useBlurReveal(rootRef);

  const defaultPrevIcon = <ArrowLeftIcon className="size-4 md:size-5" />;
  const defaultNextIcon = <ArrowRightIcon className="size-4 md:size-5" />;

  const prevSlider = () =>
    setCurrentSlider((s) => (s === 0 ? images.length - 1 : s - 1));

  const nextSlider = useCallback(() => {
    setCurrentSlider((s) => (s === images.length - 1 ? 0 : s + 1));
  }, [images.length]);

  useEffect(() => {
    if (autoPlay && images.length > 1) {
      const interval = setInterval(nextSlider, autoPlayInterval);
      return () => clearInterval(interval);
    }
  }, [autoPlay, autoPlayInterval, nextSlider, images.length]);

  if (!images.length) return null;

  return (
    <div ref={rootRef} data-reveal-root="" className={rootClassName}>
      {showArrows && (
        <button
          type="button"
          data-reveal=""
          onClick={prevSlider}
          aria-label="Previous slide"
          className={`left-3 ${arrowClassName}`}
        >
          {prevIcon ?? defaultPrevIcon}
        </button>
      )}
      {showArrows && (
        <button
          type="button"
          data-reveal=""
          onClick={nextSlider}
          aria-label="Next slide"
          className={`right-3 ${arrowClassName}`}
        >
          {nextIcon ?? defaultNextIcon}
        </button>
      )}
      {showDots && (
        <div data-reveal="" className="absolute inset-x-0 bottom-4 z-20 flex justify-center">
          <DotRail
            count={images.length}
            active={currentSlider}
            onSelect={setCurrentSlider}
            dotClassName={dotClassName}
            activeDotClassName={activeDotClassName}
            className={`bg-card/80 backdrop-blur-sm ${SURFACE_SHADOW}`}
          />
        </div>
      )}
      <div
        className="relative flex transform-gpu transition-transform motion-reduce:transition-none"
        style={{
          transform: `translateX(-${currentSlider * 100}%)`,
          transitionDuration: `${transitionDuration}ms`,
          transitionTimingFunction: transitionEasing,
        }}
      >
        {images.map((img, idx) => (
          <div key={`${String(srcOf(img))}_${idx}`} className="min-w-full">
            <Image
              width={imageWidth}
              height={imageHeight}
              src={img}
              className={slideClassName}
              alt={`Slider - ${idx + 1}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export type HeroSlide = {
  img: ImgSrc;
  title?: string;
  des?: string;
};

export type HeroCarouselProps = {
  slides?: HeroSlide[];
  className?: string;
  rootClassName?: string;
  textContainerClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  slideContainerClassName?: string;
  slideClassName?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  transitionDuration?: number;
  transitionEasing?: string;
  imageWidth?: number;
  imageHeight?: number;
  /**
   * The element used for images. Defaults to a plain `img`, so this component
   * works in any React app with no adaptation. In Next.js, pass `next/image`
   * to keep automatic optimisation: `imageComponent={Image}`.
   */
  imageComponent?: React.ElementType;
};

export function HeroCarousel({
  slides = [],
  rootClassName = `relative isolate flex h-60 max-lg:h-[360px] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-[1.75rem] ${TRAY_SHADOW} sm:h-96 md:h-[540px] lg:gap-10 xl:flex-row`,
  textContainerClassName = "absolute max-lg:top-12 max-lg:pl-[15px] left-0 w-full lg:w-1/2 px-4 text-white drop-shadow-lg z-40",
  titleClassName = "mb-3 text-xl font-semibold sm:text-2xl lg:text-3xl",
  descriptionClassName = "text-xs sm:text-sm md:text-base lg:text-lg max-lg:line-clamp-2",
  slideContainerClassName = "absolute -right-5 max-lg:translate-y-[80px] z-50 ml-auto w-1/2 overflow-hidden px-4 py-8 lg:-right-16 [mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_78%,transparent_100%)]",
  slideClassName = "h-[112px] min-w-[64px] sm:h-[128px] sm:min-w-[72px] lg:h-[190px] lg:min-w-[112px] z-50 rounded-2xl",
  autoPlay = false,
  autoPlayInterval = 3000,
  transitionDuration = 700,
  transitionEasing = "cubic-bezier(0.22, 1, 0.36, 1)",
  imageWidth = 1200,
  imageHeight = 540,
  imageComponent: Image = "img",
}: HeroCarouselProps) {
  const [currentSlider, setCurrentSlider] = useState<number>(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  useBlurReveal(rootRef);

  const nextSlider = useCallback(() => {
    setCurrentSlider((s) => s + 1);
  }, []);

  useEffect(() => {
    if (autoPlay && slides.length > 1) {
      const interval = setInterval(nextSlider, autoPlayInterval);
      return () => clearInterval(interval);
    }
  }, [autoPlay, autoPlayInterval, nextSlider, slides.length, currentSlider]);

  const [slideWidth, setSlideWidth] = useState<number>(200);
  const cardRef = React.useRef<HTMLButtonElement>(null);

  // Measures the first preview card so the track can be translated by an exact
  // pixel amount. Kept above the `slides.length` guard: hooks must run in the
  // same order on every render, including the one where `slides` is empty.
  useEffect(() => {
    const measure = () => {
      if (cardRef.current) {
        // 16px is the gap-4 distance between cards
        setSlideWidth(cardRef.current.offsetWidth + 16);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Modulo math that supports negative numbers correctly
  const positiveModulo = (n: number, m: number) => ((n % m) + m) % m;

  const activeIndex = slides.length ? positiveModulo(currentSlider, slides.length) : 0;
  useSwapBlur(textRef, activeIndex);

  if (!slides.length) return null;

  const currentSlide = slides[activeIndex];

  // Center offset base so negative indexing shifts track seamlessly in both directions
  const baseOffsetIndex = 100 * slides.length;
  // Exact offset so the 1st preview card aligns at the left edge of container (showing 2 full cards + 3rd cut off on right)
  const virtualSliderIndex = baseOffsetIndex + currentSlider;

  // Large infinite repeated slides array centered around base offset
  const infiniteSlides = Array.from({ length: 200 }, () => slides).flat();

  return (
    <div ref={rootRef} data-reveal-root="" className={rootClassName}>
      <Backdrop srcs={slides.map((slide) => srcOf(slide.img))} active={activeIndex} />
      <div ref={textRef} className={textContainerClassName}>
        <h1 data-swap="" className={titleClassName}>{currentSlide.title}</h1>
        <p data-swap="" className={descriptionClassName}>{currentSlide.des}</p>
      </div>
      <div data-reveal="" className={slideContainerClassName}>
        <div
          className={`flex items-center gap-4 transition-transform motion-reduce:transition-none ${SOFT}`}
          style={{
            transform: `translateX(-${virtualSliderIndex * slideWidth}px)`,
            transitionDuration: `${transitionDuration}ms`,
            transitionTimingFunction: transitionEasing,
          }}
        >
          {infiniteSlides.map((slide, inx) => {
            const slideIndex = positiveModulo(inx, slides.length);
            const isActive = slideIndex === activeIndex;
            return (
              <button
                type="button"
                key={inx}
                ref={inx === 0 ? cardRef : undefined}
                onClick={() => setCurrentSlider(inx - baseOffsetIndex)}
                aria-label={slide.title ?? `Show slide ${slideIndex + 1}`}
                aria-current={isActive}
                className={`${slideClassName} shrink-0 cursor-pointer overflow-hidden transition-[opacity,scale,box-shadow] duration-700 ${SOFT} motion-reduce:transition-none ${FOCUS} ${
                  isActive
                    ? `scale-105 ${RAISED_SHADOW}`
                    : `${SURFACE_SHADOW} opacity-60 hover:opacity-100`
                }`}
              >
                <Image
                  width={imageWidth}
                  height={imageHeight}
                  src={slide.img}
                  alt={slide.title ?? `slide-${inx}`}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export type CustomItem = {
  img: ImgSrc;
  title?: string;
  des?: string;
};

export type CustomCarouselProps = {
  items?: CustomItem[];
  className?: string;
  rootClassName?: string;
  textClassName?: string;
  titleClassName?: string;
  descClassName?: string;
  thumbClassName?: string;
  activeThumbClassName?: string;
  autoPlay?: boolean;
  interval?: number;
  imageButtonPosition?: "bottom" | "left" | "right";
  /**
   * The element used for images. Defaults to a plain `img`, so this component
   * works in any React app with no adaptation. In Next.js, pass `next/image`
   * to keep automatic optimisation: `imageComponent={Image}`.
   */
  imageComponent?: React.ElementType;
};

export function CustomCarousel({
  items = [],
  rootClassName = "relative flex h-60 min-w-0 flex-1 flex-col items-center justify-center gap-5 overflow-hidden rounded-[1.25rem] sm:h-96 md:h-[540px] lg:gap-10",
  textClassName = "relative px-5 text-center text-white drop-shadow-lg",
  titleClassName = "mb-3 text-xl font-semibold lg:text-3xl",
  descClassName = "text-sm md:text-base lg:text-lg",
  thumbClassName = "h-6 w-10 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-8 md:h-12 md:w-20",
  activeThumbClassName = "",
  autoPlay = true,
  interval = 5000,
  imageButtonPosition = "bottom",
  imageComponent: Image = "img",
}: CustomCarouselProps) {
  const [current, setCurrent] = useState<number>(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const { refs, box } = useActiveBox(items.length, current);
  useBlurReveal(frameRef);
  useSwapBlur(textRef, current);

  useEffect(() => {
    if (!autoPlay || items.length <= 1) return;
    const id = setInterval(() => {
      setCurrent((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }, interval);
    return () => clearInterval(id);
  }, [autoPlay, interval, items.length]);

  if (!items.length) return null;

  const isRail = imageButtonPosition !== "bottom";

  const Stage = (
    <div className={rootClassName}>
      <Backdrop srcs={items.map((item) => srcOf(item.img))} active={current} />
      <div ref={textRef} className={textClassName}>
        <h1 data-swap="" className={titleClassName}>{items[current].title}</h1>
        <p data-swap="" className={descClassName}>{items[current].des}</p>
      </div>
    </div>
  );

  // One pill slides behind the thumbnails to the active one.
  const Thumbnails = (
    <div
      data-reveal=""
      className={`relative flex items-center gap-1 rounded-[1.25rem] p-1.5 ${WELL} ${
        isRail ? "shrink-0 flex-col justify-center" : "w-full flex-row flex-wrap justify-center"
      }`}
    >
      {box && (
        <span
          aria-hidden
          className={`${PILL_SLIDE} rounded-xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]`}
          style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
        />
      )}
      {items.map((item, index) => (
        <button
          type="button"
          key={index}
          ref={(node) => {
            refs.current[index] = node;
          }}
          onClick={() => setCurrent(index)}
          aria-label={`Select slide ${index + 1}`}
          aria-current={current === index}
          className={`relative z-10 cursor-pointer rounded-xl p-1 transition-opacity duration-500 ${SOFT} motion-reduce:transition-none ${FOCUS} ${
            current === index ? "opacity-100" : "opacity-60 hover:opacity-100"
          }`}
        >
          <span className={`block ${thumbClassName} ${current === index ? activeThumbClassName : ""}`}>
            <Image
              src={item.img}
              width={1200}
              height={540}
              className="h-full w-full object-cover"
              alt={item.title ?? `thumb-${index}`}
            />
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <div
      ref={frameRef}
      data-reveal-root=""
      className={`flex w-full gap-2 rounded-[1.75rem] p-2 ${TRAY} ${isRail ? "flex-row items-stretch" : "flex-col"}`}
    >
      {imageButtonPosition === "left" && Thumbnails}
      {Stage}
      {imageButtonPosition !== "left" && Thumbnails}
    </div>
  );
}

export type FanCarouselItem = {
  img: ImgSrc;
  title: string;
  price?: string;
  rating?: number | string;
  category?: string;
  des?: string;
};

export type RadialCarouselItem = FanCarouselItem;

export type FanCarouselProps = {
  items?: FanCarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  stepAngle?: number;
  showArrows?: boolean;
  showDots?: boolean;
  className?: string;
  /**
   * The element used for images. Defaults to a plain `img`, so this component
   * works in any React app with no adaptation. In Next.js, pass `next/image`
   * to keep automatic optimisation: `imageComponent={Image}`.
   */
  imageComponent?: React.ElementType;
};

export type RadialCarouselProps = FanCarouselProps;

const defaultRadialItems: FanCarouselItem[] = [
  {
    title: "Misty Pine Forest",
    category: "Nature",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
  },
  {
    title: "Lush River Valley",
    category: "Wilderness",
    rating: "4.8",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
  },
  {
    title: "Autumn Woodland Path",
    category: "Landscape",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
  },
  {
    title: "Cascading Waterfalls",
    category: "Sanctuary",
    rating: "4.7",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
  },
  {
    title: "Emerald Mountain Peak",
    category: "Expedition",
    rating: "5.0",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    title: "Serene Alpine Lake",
    category: "Reflections",
    rating: "4.8",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
  },
  {
    title: "Sunset Coastal Shore",
    category: "Ocean",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
  },
  {
    title: "Northern Wilderness",
    category: "Aurora",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1517411032315-54ef2cb783bb-1790146212209.jpg",
  },
  {
    title: "Golden Desert Dunes",
    category: "Landscape",
    rating: "4.6",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1509316975850-ff9c5deb0cd9-1790146212209.jpg",
  },
  {
    title: "Grand Canyon River",
    category: "Sanctuary",
    rating: "4.8",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg",
  },
  {
    title: "Alpine Cloud Ridge",
    category: "Expedition",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  },
  {
    title: "Tropical Lagoon Bay",
    category: "Paradise",
    rating: "5.0",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
  },
  {
    title: "Mist Forest Ridge",
    category: "Wilderness",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790148863/photo-1542273917363-3b1817f69a2d-1790148865110.jpg",
  },
  {
    title: "Glacial Ice Valley",
    category: "Arctic",
    rating: "5.0",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1483728642387-6c3bdd6c93e5-1790146212206.jpg",
  },
  {
    title: "Sunlit Birch Grove",
    category: "Forest",
    rating: "4.8",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145142/photo-1500530855697-b586d89ba3ee-1790145143493.jpg",
  },
  {
    title: "Starlight Mountain Peak",
    category: "Cosmos",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146211/photo-1519681393784-d120267933ba-1790146212210.jpg",
  },
  {
    title: "Volcanic Obsidian Coast",
    category: "Geothermal",
    rating: "4.7",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1500382017468-9049fed747ef-1790146212206.jpg",
  },
  {
    title: "Deep Canyon Oasis",
    category: "Sanctuary",
    rating: "4.8",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
];

export function RadialCarousel({
  items = defaultRadialItems,
  autoPlay = false,
  autoPlayInterval = 3500,
  stepAngle,
  showArrows = false,
  showDots = false,
  className = "",
  imageComponent: Image = "img",
}: RadialCarouselProps) {
  const [current, setCurrent] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  useBlurReveal(rootRef);
  // `autoPlay` sets the starting state; the hub button toggles it from there.
  // A new `autoPlay` value resets it, adjusted while rendering rather than in
  // an effect.
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [prevAutoPlay, setPrevAutoPlay] = useState(autoPlay);
  if (autoPlay !== prevAutoPlay) {
    setPrevAutoPlay(autoPlay);
    setIsPlaying(autoPlay);
  }

  const displayItems = React.useMemo(() => {
    if (!items || !items.length) return [];
    if (items.length >= 10) return items;
    const repeats = Math.ceil(12 / items.length);
    return Array.from({ length: repeats }, () => items).flat();
  }, [items]);

  const total = displayItems.length;
  const angleStep = stepAngle ?? (total > 0 ? 360 / total : 20);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => prev - 1);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!isPlaying || total <= 1 || isDragging) return;
    const interval = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(interval);
  }, [isPlaying, autoPlayInterval, nextSlide, total, current, isDragging]);

  if (!total) return null;

  const dragAngle = dragOffset / 7; // Sensitivity factor: 7px = 1 degree

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent, isCardCenter: boolean) => {
    if (!isCardCenter) return;
    setIsDragging(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setDragStartX(clientX);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setDragOffset(clientX - dragStartX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const stepShift = Math.round(dragAngle / angleStep);
    if (stepShift !== 0) {
      setCurrent((prev) => prev - stepShift);
    }
    setDragOffset(0);
  };

  const positiveModulo = (n: number, m: number) => ((n % m) + m) % m;

  const wheelRotation = -current * angleStep + dragAngle;
  const activeIndex = positiveModulo(current, items.length);

  return (
    <div
      ref={rootRef}
      data-reveal-root=""
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
      role="region"
      aria-roledescription="carousel"
      aria-label="Image carousel"
      className={`relative w-full max-w-full overflow-hidden py-4 flex flex-col items-center justify-center select-none ${className}`}
    >
      <p className="sr-only" aria-live={isPlaying ? "off" : "polite"}>
        {items[activeIndex]?.title}
      </p>

      <div className="relative w-full max-w-3xl h-[360px] sm:h-[540px] md:h-[660px]">
        {/* The axle: a zero-size point every card pivots around. It sits below
            the stage's middle because the top card is lifted and scaled up
            while the bottom cards shrink, so the wheel is taller above it. */}
        <div className="absolute left-1/2 top-[calc(50%+25px)] sm:top-[calc(50%+37px)] md:top-[calc(50%+45px)] w-0 h-0">
          {displayItems.map((item, index) => {
            const cardBaseAngle = index * angleStep;
            const totalAngle = cardBaseAngle + wheelRotation;

            let normAngle = positiveModulo(totalAngle, 360);
            if (normAngle > 180) normAngle -= 360;

            const distRatio = Math.abs(normAngle) / 180;
            const isCenter = Math.abs(normAngle) < 1.5;

            const zIndex = Math.round(60 - distRatio * 40);
            const scale = isCenter ? 1.05 : Math.max(0.8, 1 - distRatio * 0.2);
            const translateY = isCenter ? -10 : 0;
            // Cards stay opaque and wash toward the page colour with distance,
            // so overlapping cards never show through each other.
            const fade = isCenter ? 0 : Math.min(0.62, 0.12 + distRatio * 0.55);
            const saturation = isCenter ? 1 : 1 - distRatio * 0.45;

            return (
              <div
                key={index}
                onMouseDown={(e) => handleMouseDown(e, isCenter)}
                onTouchStart={(e) => handleMouseDown(e, isCenter)}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isCenter) return; // Clicks on non-active background cards do NOTHING!
                  if (Math.abs(dragOffset) > 5) return;
                  nextSlide();
                }}
                style={{
                  top: 0,
                  left: 0,
                  // Pivoting 18% of the card height below its bottom edge
                  // leaves an open ring at the centre for the hub.
                  transformOrigin: "50% 118%",
                  transform: `translate(-50%, -118%) rotate(${totalAngle}deg) translateY(${translateY}px) scale(${scale})`,
                  zIndex,
                  filter: `saturate(${saturation})`,
                }}
                className={`absolute w-[104px] sm:w-[160px] md:w-[200px] h-[140px] sm:h-[216px] md:h-[272px] rounded-[14px] sm:rounded-[18px] md:rounded-[22px] overflow-hidden cursor-grab active:cursor-grabbing ${
                  isDragging
                    ? "transition-none"
                    : "transition-[transform,filter,box-shadow] duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                } ${isCenter ? RAISED_SHADOW : SURFACE_SHADOW}`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={600}
                    height={800}
                    className="w-full h-full object-cover pointer-events-none"
                  />

                  <div
                    aria-hidden
                    style={{ opacity: fade }}
                    className="absolute inset-0 bg-background transition-opacity duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                  />

                  <div
                    aria-hidden={!isCenter}
                    className={`absolute inset-0 flex flex-col justify-end p-2.5 sm:p-4 md:p-5 text-white bg-gradient-to-t from-black/80 via-black/25 via-45% to-transparent transition-opacity duration-500 motion-reduce:transition-none ${
                      isCenter ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <h3 className="font-serif font-medium text-[13px] sm:text-lg md:text-[22px] leading-[1.1] tracking-[-0.01em] text-balance line-clamp-2 [text-shadow:0_1px_12px_rgb(0_0_0/0.35)]">
                      {item.title}
                    </h3>

                    <div className="flex items-center justify-between gap-2 mt-1.5 sm:mt-2 text-[10px] sm:text-xs md:text-[13px] text-white/75">
                      {item.price ? (
                        <span className="font-medium text-white/90 tabular-nums">{item.price}</span>
                      ) : item.category ? (
                        <span className="truncate">{item.category}</span>
                      ) : (
                        <span />
                      )}

                      {item.rating && (
                        <span className="flex items-center gap-1 shrink-0 font-medium text-white tabular-nums">
                          <span aria-hidden className="text-amber-300">★</span>
                          {item.rating}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Hub: centred on the axle (the wheel's exact centre); starts and
              stops autoplay. */}
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            aria-label={isPlaying ? "Pause autoplay" : "Play autoplay"}
            className={`absolute left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 size-11 sm:size-16 md:size-[76px] rounded-full bg-card text-foreground ${SURFACE_SHADOW} grid place-items-center cursor-pointer transition-[scale,background-color] duration-500 ${SOFT} hover:scale-105 hover:bg-[#F7F7F6] dark:hover:bg-background/70 active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`}
          >
            {isPlaying ? (
              <PauseIcon aria-hidden className="block size-4 sm:size-5 md:size-6" fill="currentColor" strokeWidth={0} />
            ) : (
              <PlayIcon aria-hidden className="block size-4 sm:size-5 md:size-6" fill="currentColor" strokeWidth={0} />
            )}
          </button>
        </div>
      </div>

      {(showArrows || showDots) && (
        <div data-reveal="" className="flex items-center gap-4 mt-2 z-10">
          {showArrows && (
            <button
              type="button"
              onClick={prevSlide}
              className={`size-10 ${ROUND_BUTTON}`}
              aria-label="Previous card"
            >
              <ArrowLeftIcon className="size-4" />
            </button>
          )}

          {showDots && (
            <DotRail
              count={items.length}
              active={activeIndex}
              onSelect={(idx) => {
                let diff = idx - activeIndex;
                if (diff > Math.floor(items.length / 2)) diff -= items.length;
                if (diff < -Math.floor(items.length / 2)) diff += items.length;
                setCurrent((c) => c + diff);
              }}
              className="max-w-[200px]"
            />
          )}

          {showArrows && (
            <button
              type="button"
              onClick={nextSlide}
              className={`size-10 ${ROUND_BUTTON}`}
              aria-label="Next card"
            >
              <ArrowRightIcon className="size-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const defaultFanDeckItems: FanCarouselItem[] = [
  {
    title: "FUTURE UI",
    price: "$145.00",
    rating: "4.8",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148864/photo-1618005182384-a83a8bd57fbe-1790148865111.jpg",
  },
  {
    title: "NIKE AIR RETRO",
    price: "$199.99",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1542291026-7eec264c27ff-1790148865109.jpg",
  },
  {
    title: "RAMEN BOWL",
    price: "$18.50",
    rating: "4.7",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148864/photo-1569718212165-3a8278d5f624-1790148865111.jpg",
  },
  {
    title: "SKATEBOARD PRO",
    price: "$129.00",
    rating: "4.6",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790224415/photo-1501785888041-af3ef285b470-1790146212207-1790224416318.jpg",
  },
  {
    title: "CYBER CITY",
    price: "$210.00",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg",
  },
  {
    title: "NEON SOUNDS",
    price: "$85.00",
    rating: "4.8",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
  },
  {
    title: "PEAK RETREAT",
    price: "$399.00",
    rating: "4.9",
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  },
];

export function FanCarousel({
  items = defaultFanDeckItems,
  autoPlay = false,
  autoPlayInterval = 3500,
  stepAngle,
  showArrows = false,
  showDots = false,
  className = "",
  imageComponent: Image = "img",
}: FanCarouselProps) {
  const [current, setCurrent] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  useBlurReveal(rootRef);

  const displayItems = React.useMemo(() => {
    if (!items || !items.length) return [];
    if (items.length >= 10) return items;
    const repeats = Math.ceil(12 / items.length);
    return Array.from({ length: repeats }, () => items).flat();
  }, [items]);

  const total = displayItems.length;
  const angleStep = stepAngle ?? (total > 0 ? 360 / total : 20);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => prev - 1);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!autoPlay || total <= 1 || isDragging) return;
    const interval = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, nextSlide, total, current, isDragging]);

  if (!total) return null;

  const dragAngle = dragOffset / 7; // Sensitivity factor: 7px = 1 degree

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent, isCardCenter: boolean) => {
    if (!isCardCenter) return;
    setIsDragging(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setDragStartX(clientX);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setDragOffset(clientX - dragStartX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const stepShift = Math.round(dragAngle / angleStep);
    if (stepShift !== 0) {
      setCurrent((prev) => prev - stepShift);
    }
    setDragOffset(0);
  };

  const positiveModulo = (n: number, m: number) => ((n % m) + m) % m;

  const wheelRotation = -current * angleStep + dragAngle;

  return (
    <div
      ref={rootRef}
      data-reveal-root=""
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
      className={`relative w-full max-w-full overflow-hidden py-4 flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* Hand Gesture Hint Badge */}
      <div
        data-reveal=""
        className={`absolute top-2 right-4 z-20 flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-[11px] font-medium text-foreground pointer-events-none ${SURFACE_SHADOW}`}
      >
        <HandIcon animated={false} className="size-3.5 text-amber-500 motion-safe:animate-pulse" />
        <span>Drag active card</span>
      </div>

      {/* 360 Degree Fan Wheel Container */}
      <div className="relative w-full max-w-3xl h-[520px] sm:h-[600px] md:h-[680px] flex items-center justify-center">
        {displayItems.map((item, index) => {
          const cardBaseAngle = index * angleStep;
          const totalAngle = cardBaseAngle + wheelRotation;

          let normAngle = positiveModulo(totalAngle, 360);
          if (normAngle > 180) normAngle -= 360;

          const distRatio = Math.abs(normAngle) / 180;
          const isCenter = Math.abs(normAngle) < 1.5;

          const zIndex = Math.round(60 - distRatio * 40);
          const scale = isCenter ? 1.05 : Math.max(0.72, 1 - distRatio * 0.28);
          const translateY = isCenter ? -10 : 0;
          const opacity = isCenter ? 1 : Math.max(0.7, 1 - distRatio * 0.32);
          const brightness = isCenter ? 1 : Math.max(0.55, 1 - distRatio * 0.42);

          return (
            <div
              key={index}
              onMouseDown={(e) => handleMouseDown(e, isCenter)}
              onTouchStart={(e) => handleMouseDown(e, isCenter)}
              onClick={(e) => {
                e.stopPropagation();
                if (!isCenter) return; // Clicks on non-active background cards do NOTHING!
                if (Math.abs(dragOffset) > 5) return;
                nextSlide();
              }}
              style={{
                top: "50%",
                left: "50%",
                transformOrigin: "50% 105%",
                transform: `translate(-50%, -100%) rotate(${totalAngle}deg) translateY(${translateY}px) scale(${scale})`,
                zIndex,
                opacity,
                filter: `brightness(${brightness})`,
                transition: isDragging
                  ? "none"
                  : "transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), filter 0.85s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className={`absolute w-[110px] sm:w-[170px] md:w-[220px] h-[150px] sm:h-[230px] md:h-[300px] rounded-[14px] sm:rounded-[20px] md:rounded-[24px] overflow-hidden cursor-grab active:cursor-grabbing motion-reduce:!transition-none ${
                isCenter ? RAISED_SHADOW : SURFACE_SHADOW
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover pointer-events-none"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3.5 md:p-5 flex flex-col justify-end text-white">
                  <h3 className="text-[11px] sm:text-base md:text-lg font-extrabold tracking-wide uppercase drop-shadow-md line-clamp-1">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between mt-0.5 text-[9px] sm:text-xs md:text-sm">
                    {item.price ? (
                      <span className="font-semibold text-zinc-200">{item.price}</span>
                    ) : item.category ? (
                      <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-semibold text-zinc-300 px-1.5 py-0.5 rounded-full bg-white/10 backdrop-blur-sm truncate max-w-[60px] sm:max-w-none">
                        {item.category}
                      </span>
                    ) : null}

                    {item.rating && (
                      <div className="flex items-center gap-0.5 bg-black/50 backdrop-blur-md px-1 sm:px-1.5 py-0.5 rounded-full text-[9px] sm:text-xs font-semibold text-amber-400">
                        <span>★</span>
                        <span className="text-white">{item.rating}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Center Pivot Hub: rotates the wheel one card */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Rotate wheel"
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] size-9 sm:size-11 rounded-full bg-card ${SURFACE_SHADOW} grid place-items-center cursor-pointer transition-[scale,background-color] duration-500 ${SOFT} hover:scale-110 hover:bg-[#F7F7F6] dark:hover:bg-background/70 active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`}
        >
          <span aria-hidden className="size-3 sm:size-4 rounded-full bg-foreground/50" />
        </button>
      </div>

      {showArrows && (
        <div data-reveal="" className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className={`size-10 ${ROUND_BUTTON}`}
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className={`size-10 ${ROUND_BUTTON}`}
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      )}

      {showDots && (
        <div data-reveal="" className="mt-3 flex justify-center">
          <DotRail
            count={total}
            active={positiveModulo(current, total)}
            onSelect={setCurrent}
            className="max-w-[320px]"
          />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   FLUID GLASS SLIDER COMPONENT (Liquid Distortion Slider)
   ============================================================================ */

// ==========================================
// MOTION — Web Animations and CSS, no library
// ==========================================
// GSAP's power4.inOut (sampled, max error 0.15%), power2.out and power1.out.
const POWER4_IN_OUT =
  "linear(0, .0005 12.5%, .0037 18.75%, .008 21.875%, .0156 25%, .0282 28.125%, .0477 31.25%, .0768 34.375%, .0959 35.938%, .1187 37.5%, .1455 39.063%, .177 40.625%, .2138 42.188%, .2565 43.75%, .3056 45.313%, .3621 46.875%, .4266 48.438%, .5 50%, .5734 51.563%, .6379 53.125%, .6944 54.688%, .7435 56.25%, .7862 57.813%, .823 59.375%, .8545 60.938%, .8813 62.5%, .9041 64.063%, .9232 65.625%, .9523 68.75%, .9718 71.875%, .9844 75%, .992 78.125%, .9963 81.25%, .9995 87.5%, 1)";
const POWER2_OUT = "cubic-bezier(.3333, 1, .6667, 1)";
const POWER1_OUT = "cubic-bezier(.3333, .6667, .6667, 1)";

const tweens = new WeakMap<HTMLElement, Animation>();

/**
 * Tween `el` to `to` from wherever it is right now (mid-flight included), so a
 * new target takes over a running tween with the full duration. The end values
 * are written inline, so nothing is held by a fill.
 */
function tweenTo(el: HTMLElement, to: Record<string, string>, duration: number, easing: string) {
  const computed = getComputedStyle(el);
  const from: Record<string, string> = {};
  for (const key of Object.keys(to)) from[key] = computed.getPropertyValue(key);
  tweens.get(el)?.cancel();
  for (const [key, value] of Object.entries(to)) el.style.setProperty(key, value);
  if (typeof el.animate !== "function") return null;
  const animation = el.animate([from, to], { duration: duration * 1000, easing });
  tweens.set(el, animation);
  return animation;
}

export type FluidGlassSlide = {
  id: number;
  image: string;
  title: string;
  subtitle: string;
};

const DEFAULT_GLASS_SLIDES: FluidGlassSlide[] = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_2574,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
    title: "Discover pristine tropical beaches and crystal-clear waters",
    subtitle: "TROPICAL PARADISE",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_2574,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    title: "Escape to the serene mountain heights and wilderness trails",
    subtitle: "MOUNTAIN ADVENTURES",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_2574,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    title: "Surround yourself with majestic peaks and alpine lakes",
    subtitle: "ALPINE RETREAT",
  },
];

export type FluidGlassSliderProps = {
  slides?: FluidGlassSlide[];
  className?: string;
};

const GLASS_BUTTON = `flex size-10 md:size-12 items-center justify-center rounded-full text-white backdrop-blur-sm shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)] transition-[background-color,scale] duration-500 ${SOFT} motion-reduce:transition-none ${FOCUS}`;

export function FluidGlassSlider({ slides, className }: FluidGlassSliderProps) {
  const slidesData = slides && slides.length > 0 ? slides : DEFAULT_GLASS_SLIDES;
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  useBlurReveal(containerRef);

  const isFirstSlide = currentIndex === 0;
  const isLastSlide = currentIndex === slidesData.length - 1;

  // The new slide's copy blurs in as the strip arrives.
  const last = useRef(currentIndex);
  useEffect(() => {
    if (last.current === currentIndex) return;
    last.current = currentIndex;
    const copy = sliderRef.current?.children[currentIndex]?.querySelectorAll<HTMLElement>("[data-swap]");
    if (copy) blurIn(Array.from(copy), 55, 350);
  }, [currentIndex]);

  useEffect(() => {
    if (!sliderRef.current) return;

    // Slide animation
    const slide = tweenTo(
      sliderRef.current,
      { translate: `-${currentIndex * (100 / slidesData.length)}% 0px` },
      1.2,
      POWER4_IN_OUT,
    );

    if (!progressRef.current || typeof progressRef.current.animate !== "function") return;

    // Auto-play progress bar (Infinite Loop)
    const progress = progressRef.current.animate(
      [{ width: "0%" }, { width: "100%" }],
      { duration: 5000, easing: "linear", fill: "forwards" },
    );
    progress.onfinish = () => {
      // Auto-play continues infinitely
      setCurrentIndex((prev) =>
        prev < slidesData.length - 1 ? prev + 1 : 0,
      );
    };

    // A hidden tab holds both where they are, as it always has: the timer
    // must not run on and flip slides nobody is watching.
    const onVisibility = () => {
      for (const animation of [slide, progress]) {
        if (!animation || animation.playState === "finished") continue;
        if (document.hidden) animation.pause();
        else animation.play();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      progress.onfinish = null;
      progress.cancel();
    };
  }, [currentIndex, slidesData.length]);

  useEffect(() => {
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;

    // Follows the pointer through a 0.1s transition on `translate` (see the
    // cursor's style).
    const onMouseMove = (e: MouseEvent) => {
      if (!cursor) return;
      cursor.style.translate = `${(e.clientX || 0) + 15}px ${(e.clientY || 0) + 15}px`;
    };

    container.addEventListener("mousemove", onMouseMove);
    return () => container.removeEventListener("mousemove", onMouseMove);
  }, []);

  const nextSlide = () => {
    if (!isLastSlide) setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (!isFirstSlide) setCurrentIndex((prev) => prev - 1);
  };

  const showCursor = () => {
    if (!cursorRef.current) return;
    tweenTo(cursorRef.current, { opacity: "1", scale: "1" }, 0.2, POWER1_OUT);
  };
  const hideCursor = () => {
    if (!cursorRef.current) return;
    tweenTo(cursorRef.current, { opacity: "0", scale: "0.8" }, 0.2, POWER1_OUT);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      ref={containerRef}
      data-reveal-root=""
      onMouseEnter={showCursor}
      onMouseLeave={hideCursor}
      className={cn(
        `relative w-full h-[500px] md:h-[650px] overflow-hidden bg-[#111] text-white font-sans rounded-[1.75rem] ${TRAY_SHADOW}`,
        className,
      )}
    >
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 px-3 py-1.5 bg-white/20 backdrop-blur-md text-white text-[10px] font-semibold tracking-widest uppercase flex items-center justify-center opacity-0 z-[100] pointer-events-none scale-80 rounded-full shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)]"
        style={{ transition: `translate 0.1s ${POWER2_OUT}` }}
      >
        VIEW
      </div>
      <header className="absolute top-0 left-0 w-full z-20 flex justify-between items-center p-6 md:p-8 pointer-events-none">
        <div className="flex-1 hidden sm:block"></div>
        <div data-reveal="" className="flex-1 text-left sm:text-center">
          <h1 className={`text-xl md:text-2xl font-medium tracking-wide drop-shadow-md pointer-events-auto cursor-pointer hover:opacity-70 transition-opacity duration-500 ${SOFT}`}>
            Fluid Glass
          </h1>
        </div>
        <div className="flex-1 hidden sm:block"></div>
      </header>
      <main
        ref={sliderRef}
        className="flex h-full"
        style={{ width: `${slidesData.length * 100}%` }}
      >
        {slidesData.map((slide) => (
          <section
            key={slide.id}
            className="relative flex items-end pb-24 md:pb-32 px-6 md:px-12 bg-cover bg-center h-full"
            style={{
              backgroundImage: `url(${slide.image})`,
              width: `${100 / slidesData.length}%`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40"></div>

            <div className="relative z-10 w-full">
              <h2 data-swap="" className="text-3xl md:text-5xl lg:text-[4rem] font-semibold leading-[1.1] mb-8 md:mb-14 tracking-tight max-w-4xl drop-shadow-xl">
                {slide.title}
              </h2>
              <p data-swap="" className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-300 drop-shadow-md">
                {slide.subtitle}
              </p>
            </div>
          </section>
        ))}
      </main>
      <div data-reveal="" className="absolute bottom-0 left-0 w-full pointer-events-none z-20 pb-6 md:pb-10 px-6 md:px-12 flex items-end">
        <div className="w-full flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-6 sm:gap-0">
          <div className="w-full sm:flex-1 sm:mr-12 h-[2px] bg-gray-600/30 rounded-full overflow-hidden">
            <div ref={progressRef} className="h-full bg-white w-0" />
          </div>
          <div className="flex items-center justify-between w-full sm:w-auto gap-8 pointer-events-auto shrink-0">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prevSlide}
                disabled={isFirstSlide}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
                aria-label="Previous slide"
                className={`${GLASS_BUTTON} ${
                  isFirstSlide
                    ? "bg-black/20 opacity-30 cursor-not-allowed"
                    : "bg-white/15 hover:bg-white/25 hover:scale-105 active:scale-[0.98] cursor-pointer"
                }`}
              >
                <ChevronLeftIcon className="size-5" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                disabled={isLastSlide}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
                aria-label="Next slide"
                className={`${GLASS_BUTTON} ${
                  isLastSlide
                    ? "bg-black/20 opacity-30 cursor-not-allowed"
                    : "bg-white/15 hover:bg-white/25 hover:scale-105 active:scale-[0.98] cursor-pointer"
                }`}
              >
                <ChevronRightIcon className="size-5" />
              </button>
            </div>

            <div className="text-[11px] md:text-[13px] font-semibold tracking-widest font-mono drop-shadow-md">
              <span>{pad(currentIndex + 1)}</span> / {pad(slidesData.length)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   UNIFIED CAROUSEL DEFAULT EXPORT (Support variant prop)
   ============================================================================ */

export type CarouselVariant = "image" | "hero" | "thumbnails" | "radial" | "glass" | "fluid";

/**
 * Discriminated on `variant`, so each one takes exactly the props its
 * carousel takes. The old shape accepted `any[]` for `slides`/`items` plus a
 * catch-all index signature, which meant nothing you passed was checked and
 * a slide array meant for one variant compiled fine against another.
 */
export type CarouselComponentProps =
  | ({ variant?: "image"; className?: string } & Omit<
      ImageCarouselProps,
      "rootClassName"
    >)
  | ({ variant: "hero" } & HeroCarouselProps)
  | ({ variant: "thumbnails" } & CustomCarouselProps)
  | ({ variant: "radial" } & RadialCarouselProps)
  | ({ variant: "glass" | "fluid" } & FluidGlassSliderProps);

export default function Carousel(props: CarouselComponentProps) {
  if (props.variant === "glass" || props.variant === "fluid") {
    return <FluidGlassSlider {...props} />;
  }
  if (props.variant === "hero") {
    return <HeroCarousel {...props} />;
  }
  if (props.variant === "thumbnails") {
    return <CustomCarousel {...props} />;
  }
  if (props.variant === "radial") {
    return <RadialCarousel {...props} />;
  }
  return <ImageCarousel {...props} rootClassName={props.className} />;
}
