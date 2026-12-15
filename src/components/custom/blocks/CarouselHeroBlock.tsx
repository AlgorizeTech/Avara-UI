"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useBlurReveal, useSwapBlur } from "@/lib/animate";
import {
  SOFT,
  SURFACE_SHADOW,
  TRAY_SHADOW,
  RAISED_SHADOW,
  FOCUS,
  type ImgSrc,
  srcOf,
  Backdrop,
} from "../ui/carousel-kit";

export type CarouselHeroSlide = {
  img: ImgSrc;
  title?: string;
  des?: string;
};

export type CarouselHeroProps = {
  slides?: CarouselHeroSlide[];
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

export function CarouselHero({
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
}: CarouselHeroProps) {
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
