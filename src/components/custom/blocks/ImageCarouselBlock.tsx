"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@/components/custom/ui/animated-icons";
import { useBlurReveal } from "@/lib/animate";
import {
  SURFACE_SHADOW,
  TRAY,
  ROUND_BUTTON,
  type ImgSrc,
  srcOf,
  DotRail,
} from "../ui/carousel-kit";

export type ImageCarouselProps = {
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
