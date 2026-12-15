"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, useBlurReveal } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  SOFT,
  TRAY_SHADOW,
  FOCUS,
} from "../ui/carousel-kit";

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
