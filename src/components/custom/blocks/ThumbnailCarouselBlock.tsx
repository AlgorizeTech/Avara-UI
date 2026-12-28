"use client";

import React, { useEffect, useRef, useState } from "react";
import { useBlurReveal, useSwapBlur } from "@/lib/animate";
import {
  SOFT,
  TRAY,
  FOCUS,
  PILL_SLIDE,
  type ImgSrc,
  srcOf,
  useActiveBox,
  Backdrop,
} from "../ui/carousel-kit";

const WELL = "bg-[#F7F7F6] dark:bg-background/50";

export type ThumbnailCarouselItem = {
  img: ImgSrc;
  title?: string;
  des?: string;
};

export type ThumbnailCarouselProps = {
  items?: ThumbnailCarouselItem[];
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

export function ThumbnailCarousel({
  items = [],
  rootClassName = "relative flex h-60 flex-col items-center justify-center gap-5 overflow-hidden rounded-[1.25rem] sm:h-96 md:h-[540px] lg:gap-10",
  textClassName = "relative px-5 text-center text-white drop-shadow-lg",
  titleClassName = "mb-3 text-xl font-semibold lg:text-3xl",
  descClassName = "text-sm md:text-base lg:text-lg",
  thumbClassName = "h-6 w-10 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-8 md:h-12 md:w-20",
  activeThumbClassName = "",
  autoPlay = true,
  interval = 5000,
  imageButtonPosition = "bottom",
  imageComponent: Image = "img",
}: ThumbnailCarouselProps) {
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
    <div className={`${isRail ? "min-w-0 flex-1" : "w-full shrink-0"} ${rootClassName}`}>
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
