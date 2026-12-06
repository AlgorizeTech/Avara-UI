"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Eye, Globe, Moon, Plus, Shirt, Sun } from "lucide-react";
import { TemplatePage, type TemplatePreviewTab } from "@/components/site/TemplatePage";
import { ArrowRightIcon, type ArrowRightIconHandle } from "@/components/ui/arrow-right-icon";
import { dmSans, inter } from "@/assets/fonts";
import { cn } from "@/lib/utils";

const MARVELLA_MODEL_IMAGES: string[] = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542058/3-1796542052043.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542061/2-1796542052047.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542064/1-1796542052052.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542069/4-1796542052037.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542059/5-1796542052031.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542058/6-1796542052026.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542068/7-1796542052021.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542056/8-1796542052014.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542055/9-1796542052010.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542054/10-1796542052004.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542056/11-1796542051999.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542054/12-1796542051994.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542053/13-1796542051988.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542060/14-1796542051982.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542054/16-1796542051970.png",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542057/15-1796542051977.png",
];

const MARVELLA_BEST_PART_IMAGES: string[] = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275997/1-1796275991051.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275993/2-1796275990960.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275994/3-1796275990970.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275993/4-1796275990975.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275995/5-1796275990982.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275995/6-1796275990989.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275995/7-1796275990995.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275997/8-1796275991002.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275997/9-1796275991008.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275994/10-1796275991015.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796276639/16-1796276637684.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275996/11-1796275991022.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275996/12-1796275991027.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275997/13-1796275991034.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275998/14-1796275991040.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796275993/4-1796275990975.jpg",
];

const MARVELLA_AVATARS = [
  {
    name: "Liam",
    src: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    name: "Aria",
    src: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
];

function InstagramOutlineGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XOutlineGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeOutlineGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.2V8.8l5.4 3.2-5.4 3.2z" />
    </svg>
  );
}

function OrangeStarburstGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3v18M3 12h18M5.64 5.64l12.72 12.72M18.36 5.64 5.64 18.36" />
    </svg>
  );
}

interface MarvellaPartnerBrand {
  name: string;
  render: () => React.ReactNode;
}

const MARVELLA_PARTNERS: MarvellaPartnerBrand[] = [
  {
    name: "RotaShow",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
          <path d="M9 4l3 3 3-3" />
          <rect x="4" y="7" width="16" height="12" rx="4" />
          <path d="M10.5 11l4 2.2-4 2.2V11z" fill="currentColor" stroke="none" />
        </svg>
        <span className="text-[14px] @2xl:text-[15px] font-semibold tracking-tight">RotaShow</span>
      </span>
    ),
  },
  {
    name: "waves",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" className="h-5 w-5">
          <circle cx="12" cy="12" r="9" />
          <path d="M5.5 9.5c2 2 4.5-2 6.5 0s4.5-2 6.5 0" />
          <path d="M4.8 13.5c2.2 2 4.7-2 7 0s4.7-2 7 0" />
        </svg>
        <span className="text-[14.5px] @2xl:text-[15.5px] font-medium tracking-tight">waves</span>
      </span>
    ),
  },
  {
    name: "travelers.",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
          <path d="M12 4.5c1.5 2 1.8 4.4 0 6.5-1.8-2.1-1.5-4.5 0-6.5z" />
          <path d="M5.2 9.5c2.5.4 4.7 2.2 5.4 5-2.6-.3-4.8-2.1-5.4-5z" />
          <path d="M18.8 9.5c-2.5.4-4.7 2.2-5.4 5 2.6-.3 4.8-2.1 5.4-5z" />
          <path d="M7.5 16.2c2.8 2.2 6.2 2.2 9 0-.8 1.9-2.5 3.1-4.5 3.1s-3.7-1.2-4.5-3.1z" />
        </svg>
        <span className="text-[14.5px] @2xl:text-[15.5px] font-semibold tracking-tight">travelers.</span>
      </span>
    ),
  },
  {
    name: "goldlines",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" className="h-5 w-5">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 9v6M12 7v10M15.5 10v4" />
        </svg>
        <span className="text-[14.5px] @2xl:text-[15.5px] font-medium tracking-tight">goldlines</span>
      </span>
    ),
  },
  {
    name: "velocity 9",
    render: () => (
      <span className="inline-flex items-center gap-1.5">
        <span className="text-[14.5px] @2xl:text-[15.5px] font-semibold tracking-tight">velocity</span>
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] bg-current text-[11px] font-bold leading-none">
          <span className="text-white dark:text-zinc-950">9</span>
        </span>
      </span>
    ),
  },
];

function MarvellaPartnerMarquee({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const repeatedBrands = [...MARVELLA_PARTNERS, ...MARVELLA_PARTNERS];

  return (
    <section
      aria-label="Partner brands"
      className={cn(
        "not-prose relative w-full transition-colors duration-300",
        isDark ? "bg-[#090909] text-zinc-500" : "bg-white text-zinc-400",
      )}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1020px] overflow-hidden py-8 @2xl:py-10">
        {prefersReducedMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-10 @2xl:gap-14 px-6">
            {MARVELLA_PARTNERS.map((brand, idx) => (
              <div key={`static-${idx}`} className="shrink-0 whitespace-nowrap">
                {brand.render()}
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            className="flex w-max will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 90,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="flex shrink-0 items-center gap-12 @2xl:gap-16 pr-12 @2xl:pr-16">
              {repeatedBrands.map((brand, idx) => (
                <div key={`a-${idx}`} className="shrink-0 whitespace-nowrap">
                  {brand.render()}
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-12 @2xl:gap-16 pr-12 @2xl:pr-16"
            >
              {repeatedBrands.map((brand, idx) => (
                <div key={`b-${idx}`} className="shrink-0 whitespace-nowrap">
                  {brand.render()}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function MarvellaCountUp({
  target,
  suffix = "",
  active = true,
  prefersReducedMotion,
}: {
  target: number;
  suffix?: string;
  active?: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const duration = 2000;
    const startDelay = 350;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now + startDelay;
      }
      if (now < startTime) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, active, prefersReducedMotion]);

  return (
    <>
      {value}
      {suffix}
    </>
  );
}

const MARVELLA_MOMENTS_SLIDES = [
  {
    id: "going-distance",
    centerTitle: "©international - going distance",
    centerYear: "2024",
    centerImage:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112598/13-1796112592619.jpg",
    rightTitle: "©international - just do it",
    rightYear: "2024",
    rightImage:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112597/14-1796112592617.jpg",
  },
  {
    id: "just-do-it",
    centerTitle: "©international - just do it",
    centerYear: "2024",
    centerImage:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112597/14-1796112592617.jpg",
    rightTitle: "©international - going distance",
    rightYear: "2024",
    rightImage:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112598/13-1796112592619.jpg",
  },
];

const MARVELLA_CATEGORY_ROWS = [
  {
    id: "jacket",
    num: "[01]",
    name: "Jacket",
    count: "(361)",
    descriptionLines: [
      "Structured outerwear and technical",
      "windbreakers engineered for everyday",
      "layering and movement.",
    ],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112598/13-1796112592619.jpg",
  },
  {
    id: "shirt",
    num: "[02]",
    name: "Shirt",
    count: "(174)",
    descriptionLines: [
      "From everyday essentials to statement pieces, our",
      "curated collection is designed to celebrate your style,",
      "wherever life takes you.",
    ],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112597/14-1796112592617.jpg",
  },
  {
    id: "jeans",
    num: "[03]",
    name: "Jeans",
    count: "(368)",
    descriptionLines: [
      "Relaxed wide-leg denim and utility",
      "cargos built with heavyweight cotton",
      "for all-day durability.",
    ],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112598/13-1796112592619.jpg",
  },
  {
    id: "outer",
    num: "[04]",
    name: "Outer",
    count: "(117)",
    descriptionLines: [
      "Oversized shells, parkas, and seasonal",
      "statement coats crafted with",
      "weather-ready finishes.",
    ],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112597/14-1796112592617.jpg",
  },
  {
    id: "shoes",
    num: "[05]",
    name: "Shoes",
    count: "(78)",
    descriptionLines: [
      "Minimalist low-top silhouettes and",
      "rugged studio footwear designed to",
      "ground any look.",
    ],
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112598/13-1796112592619.jpg",
  },
];

function MarvellaMomentsAndCategoriesSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>("shirt");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.2 });
  const categoriesRef = useRef<HTMLDivElement>(null);
  const isCategoriesInView = useInView(categoriesRef, { once: true, amount: 0.15 });

  const currentSlide = MARVELLA_MOMENTS_SLIDES[slideIdx];

  const handleNextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % MARVELLA_MOMENTS_SLIDES.length);
  };

  return (
    <section
      aria-label="Moments and Categories Showcase"
      className={cn(
        "not-prose relative w-full overflow-hidden transition-colors duration-300",
        isDark ? "bg-[#090909] text-zinc-100" : "bg-white text-zinc-950",
      )}
    >
      {/* Subtle Dashed Circular Background Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1020px] overflow-hidden"
      >
        <div
          className={cn(
            "hidden @3xl:block absolute left-[1%] top-[18px] h-[440px] w-[440px] rounded-full border border-dashed",
            isDark ? "border-white/[0.04]" : "border-black/[0.045]",
          )}
        />
        <div
          className={cn(
            "hidden @3xl:block absolute left-[50%] top-[10px] h-[440px] w-[440px] rounded-full border border-dashed",
            isDark ? "border-white/[0.04]" : "border-black/[0.045]",
          )}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1020px] px-5 py-14 @md:px-8 @2xl:py-20 @4xl:px-10">
        {/* SVG ClipPaths for Moments Cards & 2-Piece Segmented Portrait */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <clipPath id="marvella-moments-center" clipPathUnits="objectBoundingBox">
              <path d="M 0.25,0 L 0.90,0 Q 1,0 1,0.12 L 1,0.62 Q 1,0.72 0.94,0.79 L 0.80,0.95 Q 0.74,1 0.65,1 L 0.08,1 Q 0,1 0,0.88 L 0,0.36 Q 0,0.28 0.05,0.21 L 0.17,0.05 Q 0.21,0 0.25,0 Z" />
            </clipPath>
            <clipPath id="marvella-moments-right" clipPathUnits="objectBoundingBox">
              <path d="M 0.44,0 L 1,0 L 1,1 L 0.12,1 Q 0,1 0,0.88 L 0,0.44 Q 0,0.35 0.07,0.28 L 0.30,0.06 Q 0.36,0 0.44,0 Z" />
            </clipPath>
            {/* 2-Piece Split ClipPaths for [EBST PART] Portrait */}
            <clipPath id="marvella-split-tl" clipPathUnits="objectBoundingBox">
              <path d="M 0.28,0 L 0.585,0 Q 0.615,0 0.615,0.03 L 0.615,0.41 Q 0.615,0.44 0.595,0.462 L 0.39,0.662 Q 0.368,0.684 0.335,0.684 L 0.03,0.684 Q 0,0.684 0,0.654 L 0,0.28 Q 0,0.22 0.045,0.175 L 0.175,0.045 Q 0.22,0 0.28,0 Z" />
            </clipPath>
            <clipPath id="marvella-split-br" clipPathUnits="objectBoundingBox">
              <path d="M 0.66,0 L 0.91,0 Q 1,0 1,0.09 L 1,0.72 Q 1,0.78 0.955,0.825 L 0.825,0.955 Q 0.78,1 0.72,1 L 0.09,1 Q 0,1 0,0.91 L 0,0.73 Q 0,0.70 0.03,0.70 L 0.345,0.70 Q 0.378,0.70 0.40,0.678 L 0.608,0.474 Q 0.63,0.452 0.63,0.42 L 0.63,0.03 Q 0.63,0 0.66,0 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* PART 1: "It's - about moments ©24" */}
        <div className="relative">
          {/* Top Heading + Small Circle Arrow */}
          <div className="flex items-end @3xl:items-start justify-between gap-4">
            <h2
              ref={headingRef}
              className={cn(
                "m-0 text-[32px] @md:text-[42px] @3xl:text-[52px] font-medium leading-[0.94] tracking-[-0.045em]",
                isDark ? "text-white" : "text-zinc-950",
              )}
            >
              <span className="block">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { y: 36, opacity: 0 }
                  }
                  animate={
                    isHeadingInView
                      ? { y: 0, opacity: 1 }
                      : { y: 36, opacity: 0 }
                  }
                  transition={{
                    duration: 1.85,
                    delay: 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block"
                >
                  It&apos;s - about
                </motion.span>
              </span>
              <span className="block">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { y: 36, opacity: 0 }
                  }
                  animate={
                    isHeadingInView
                      ? { y: 0, opacity: 1 }
                      : { y: 36, opacity: 0 }
                  }
                  transition={{
                    duration: 1.85,
                    delay: 0.39,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block tabular-nums"
                >
                  moments ©
                  <MarvellaCountUp
                    target={24}
                    active={isHeadingInView}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </motion.span>
              </span>
            </h2>

            <motion.button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next moment"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={
                isHeadingInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.68 }
              }
              transition={{
                duration: 1.5,
                delay: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "center center" }}
              className={cn(
                "mb-1 @3xl:mb-0 @3xl:mt-10 @3xl:mr-[42%] h-7 w-10 @3xl:h-6.5 @3xl:w-9.5 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0",
                isDark
                  ? "border-white/25 text-zinc-300 hover:bg-white/10"
                  : "border-zinc-300 text-zinc-700 hover:bg-zinc-100",
              )}
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>

          {/* Mobile & Tablet (< @3xl): Clean 2-Card Editorial Grid */}
          <div className="mt-6 @3xl:hidden flex flex-col gap-6">
            {/* Dots + LEARN MORE bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {MARVELLA_MOMENTS_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show ${s.centerTitle}`}
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-colors cursor-pointer",
                      idx === slideIdx
                        ? "bg-[var(--primary)]"
                        : isDark
                          ? "bg-zinc-700"
                          : "bg-zinc-300",
                    )}
                  />
                ))}
              </div>
              <motion.button
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
                animate={
                  isHeadingInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.68 }
                }
                transition={{
                  duration: 1.5,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "center center" }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[9px] font-medium tracking-[0.05em] uppercase transition-colors cursor-pointer",
                  isDark
                    ? "border-white/25 text-white hover:bg-white hover:text-zinc-950"
                    : "border-zinc-300 text-zinc-800 hover:bg-zinc-950 hover:text-white",
                )}
              >
                <span>LEARN MORE</span>
                <ArrowRight className="h-3 w-3" />
              </motion.button>
            </div>

            {/* 1 col on mobile, 2 cols on @md */}
            <div className="grid grid-cols-1 @md:grid-cols-2 gap-5 items-start">
              {/* Primary Card */}
              <div className="flex flex-col">
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { y: 36, opacity: 0 }
                  }
                  animate={
                    isHeadingInView
                      ? { y: 0, opacity: 1 }
                      : { y: 36, opacity: 0 }
                  }
                  transition={{
                    duration: 1.85,
                    delay: 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative w-full"
                >
                  <div
                    style={{ clipPath: "url(#marvella-moments-center)" }}
                    className={cn(
                      "w-full overflow-hidden",
                      isDark ? "bg-zinc-900" : "bg-[#E9ECEE]",
                    )}
                  >
                    <img
                      src={currentSlide.centerImage}
                      alt={currentSlide.centerTitle}
                      className="h-[220px] @md:h-[210px] w-full object-cover object-top"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Open moment details"
                    className={cn(
                      "absolute top-3 right-3 h-10 w-10 rounded-[12px] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.08)] cursor-pointer",
                      "opacity-0 scale-75 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:scale-100 focus-visible:pointer-events-auto",
                      isDark
                        ? "bg-zinc-900 text-white border border-white/15"
                        : "bg-white text-zinc-950",
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </motion.div>
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { y: 36, opacity: 0 }
                  }
                  animate={
                    isHeadingInView
                      ? { y: 0, opacity: 1 }
                      : { y: 36, opacity: 0 }
                  }
                  transition={{
                    duration: 1.85,
                    delay: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-2.5 flex items-baseline gap-2"
                >
                  <span
                    className={cn(
                      "text-[10.5px] font-semibold tracking-tight",
                      isDark ? "text-white" : "text-zinc-950",
                    )}
                  >
                    {currentSlide.centerTitle}
                  </span>
                  <span className="text-[9px] text-zinc-400">
                    {currentSlide.centerYear}
                  </span>
                </motion.div>
              </div>

              {/* Secondary Card (hidden on small screens, shown on @md) */}
              <div className="hidden @md:flex flex-col">
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { y: 36, opacity: 0 }
                  }
                  animate={
                    isHeadingInView
                      ? { y: 0, opacity: 1 }
                      : { y: 36, opacity: 0 }
                  }
                  transition={{
                    duration: 1.85,
                    delay: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative w-full"
                >
                  <OrangeStarburstGlyph className="absolute top-2.5 left-2.5 z-10 h-4 w-4 text-[var(--primary)]" />
                  <div
                    style={{ clipPath: "url(#marvella-moments-center)" }}
                    className={cn(
                      "w-full overflow-hidden",
                      isDark ? "bg-zinc-900" : "bg-[#E9ECEE]",
                    )}
                  >
                    <img
                      src={currentSlide.rightImage}
                      alt={currentSlide.rightTitle}
                      className="h-[220px] @md:h-[210px] w-full object-cover object-top"
                    />
                  </div>
                </motion.div>
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { y: 36, opacity: 0 }
                  }
                  animate={
                    isHeadingInView
                      ? { y: 0, opacity: 1 }
                      : { y: 36, opacity: 0 }
                  }
                  transition={{
                    duration: 1.85,
                    delay: 0.58,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-2.5 flex items-baseline gap-2"
                >
                  <span
                    className={cn(
                      "text-[10.5px] font-semibold tracking-tight",
                      isDark ? "text-white" : "text-zinc-950",
                    )}
                  >
                    {currentSlide.rightTitle}
                  </span>
                  <span className="text-[9px] text-zinc-400">
                    {currentSlide.rightYear}
                  </span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Desktop (@3xl+): Original Staggered 12-Column Editorial Layout */}
          <div className="hidden @3xl:grid mt-6 grid-cols-12 gap-8 items-start">
            {/* Left Dots + LEARN MORE */}
            <div className="col-span-3 flex flex-col items-start gap-2.5 pt-16">
              <div className="flex items-center gap-1.5">
                {MARVELLA_MOMENTS_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show ${s.centerTitle}`}
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-colors cursor-pointer",
                      idx === slideIdx
                        ? "bg-[var(--primary)]"
                        : isDark
                          ? "bg-zinc-700"
                          : "bg-zinc-300",
                    )}
                  />
                ))}
              </div>
              <motion.button
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
                animate={
                  isHeadingInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.68 }
                }
                transition={{
                  duration: 1.5,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "center center" }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[9px] font-medium tracking-[0.05em] uppercase transition-colors cursor-pointer",
                  isDark
                    ? "border-white/25 text-white hover:bg-white hover:text-zinc-950"
                    : "border-zinc-300 text-zinc-800 hover:bg-zinc-950 hover:text-white",
                )}
              >
                <span>LEARN MORE</span>
                <ArrowRight className="h-3 w-3" />
              </motion.button>
            </div>

            {/* Center Wide Chamfered Card */}
            <div className="col-span-5 flex flex-col mt-6">
              <motion.div
                initial={
                  prefersReducedMotion ? false : { y: 36, opacity: 0 }
                }
                animate={
                  isHeadingInView
                    ? { y: 0, opacity: 1 }
                    : { y: 36, opacity: 0 }
                }
                transition={{
                  duration: 1.85,
                  delay: 0.25,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative w-full"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={prefersReducedMotion ? false : { opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.7 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      clipPath: "url(#marvella-moments-center)",
                    }}
                    className={cn(
                      "w-full overflow-hidden",
                      isDark ? "bg-zinc-900" : "bg-[#E9ECEE]",
                    )}
                  >
                    <img
                      src={currentSlide.centerImage}
                      alt={currentSlide.centerTitle}
                      className="h-[230px] w-full object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Open moment details"
                  className={cn(
                    "absolute top-3.5 right-3.5 h-12 w-12 rounded-[14px] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:scale-105 cursor-pointer",
                    "opacity-0 scale-75 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:scale-100 focus-visible:pointer-events-auto",
                    isDark
                      ? "bg-zinc-900 text-white border border-white/15"
                      : "bg-white text-zinc-950",
                  )}
                >
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </button>
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { y: 36, opacity: 0 }
                }
                animate={
                  isHeadingInView
                    ? { y: 0, opacity: 1 }
                    : { y: 36, opacity: 0 }
                }
                transition={{
                  duration: 1.85,
                  delay: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-3 flex items-baseline gap-2"
              >
                <span
                  className={cn(
                    "text-[10px] font-semibold tracking-tight",
                    isDark ? "text-white" : "text-zinc-950",
                  )}
                >
                  {currentSlide.centerTitle}
                </span>
                <span className="text-[9px] text-zinc-400">
                  {currentSlide.centerYear}
                </span>
              </motion.div>
            </div>

            {/* Right Portrait Chamfered Card (Flush to Right Edge, Stepped Higher) */}
            <div className="col-span-3 col-start-10 flex flex-col -mt-20 -mr-10">
              <div className="relative w-full">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
                  }
                  animate={
                    isHeadingInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.68 }
                  }
                  transition={{
                    duration: 1.5,
                    delay: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: "center center" }}
                  className="absolute top-0 left-2 z-10 inline-flex"
                >
                  <OrangeStarburstGlyph className="h-6 w-6 text-[var(--primary)]" />
                </motion.span>
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { y: 36, opacity: 0 }
                  }
                  animate={
                    isHeadingInView
                      ? { y: 0, opacity: 1 }
                      : { y: 36, opacity: 0 }
                  }
                  transition={{
                    duration: 1.85,
                    delay: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    clipPath: "url(#marvella-moments-right)",
                  }}
                  className={cn(
                    "w-full overflow-hidden",
                    isDark ? "bg-zinc-900" : "bg-[#E9ECEE]",
                  )}
                >
                  <img
                    src={currentSlide.rightImage}
                    alt={currentSlide.rightTitle}
                    className="h-[230px] w-full object-cover object-top"
                  />
                </motion.div>
              </div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { y: 36, opacity: 0 }
                }
                animate={
                  isHeadingInView
                    ? { y: 0, opacity: 1 }
                    : { y: 36, opacity: 0 }
                }
                transition={{
                  duration: 1.85,
                  delay: 0.58,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-3 flex items-baseline gap-2"
              >
                <span
                  className={cn(
                    "text-[10px] font-semibold tracking-tight",
                    isDark ? "text-white" : "text-zinc-950",
                  )}
                >
                  {currentSlide.rightTitle}
                </span>
                <span className="text-[9px] text-zinc-400">
                  {currentSlide.rightYear}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Bottom Metric Row: (45%) & To Celebrate Your Moments */}
          <div className="mt-8 flex items-end justify-between">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={
                isHeadingInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.68 }
              }
              transition={{
                duration: 1.5,
                delay: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "center center" }}
              className={cn(
                "inline-block tabular-nums text-[18px] @2xl:text-[20px] font-normal tracking-[-0.03em]",
                isDark ? "text-white" : "text-zinc-950",
              )}
            >
              (
              <MarvellaCountUp
                target={45}
                suffix="%"
                active={isHeadingInView}
                prefersReducedMotion={prefersReducedMotion}
              />
              )
            </motion.span>
            <div
              className={cn(
                "text-right text-[10px] leading-[1.35] @3xl:pr-12",
                isDark ? "text-zinc-400" : "text-zinc-600",
              )}
            >
              {["To Celebrate", "Your Moments"].map((line, idx) => (
                <span key={line} className="block">
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { y: 36, opacity: 0 }
                    }
                    animate={
                      isHeadingInView
                        ? { y: 0, opacity: 1 }
                        : { y: 36, opacity: 0 }
                    }
                    transition={{
                      duration: 1.85,
                      delay: 0.35 + idx * 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* PART 2: Interactive Categories List + Segmented ©24 Portrait */}
        <div
          ref={categoriesRef}
          className="mt-12 @3xl:mt-16 grid grid-cols-1 @2xl:grid-cols-12 gap-8 items-start"
        >
          {/* Left: [CATEGORIES] + Starburst + Interactive Accordion List */}
          <div className="@2xl:col-span-6 relative flex flex-col">
            <div className="mb-4 flex items-center justify-between @2xl:justify-start">
              <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center center" }}
              className="inline-flex"
            >
              <OrangeStarburstGlyph className="h-4 w-4 text-[var(--primary)]" />
            </motion.span>
              <span className="@2xl:hidden text-[9px] font-medium tracking-[0.06em] uppercase text-zinc-400">
                [CATEGORIES]
              </span>
            </div>

            <div className="relative flex">
              {/* Vertical Rotated Label (@2xl+) */}
              <div className="hidden @2xl:flex items-center justify-center w-6 shrink-0">
                <span className="-rotate-90 whitespace-nowrap text-[8.5px] font-medium tracking-[0.06em] uppercase text-zinc-400">
                  [CATEGORIES]
                </span>
              </div>

              {/* Category Rows */}
              <div className="flex-1 flex flex-col items-center">
                {MARVELLA_CATEGORY_ROWS.map((cat, idx) => {
                  const isActive = activeCategoryId === cat.id;
                  return (
                    <motion.div
                      key={cat.id}
                      initial={
                        prefersReducedMotion ? false : { y: 36, opacity: 0 }
                      }
                      animate={
                        isCategoriesInView
                          ? { y: 0, opacity: 1 }
                          : { y: 36, opacity: 0 }
                      }
                      transition={{
                        duration: 1.85,
                        delay: 0.15 + idx * 0.18,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={cn(
                        "w-full max-w-[340px] border-b transition-colors",
                        isDark ? "border-white/10" : "border-zinc-100",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCategoryId(isActive ? null : cat.id)
                        }
                        aria-expanded={isActive}
                        className="w-full py-3 @2xl:py-3.5 flex items-center justify-center gap-2 cursor-pointer group"
                      >
                        <span className="self-start text-[8.5px] font-medium text-zinc-400 tabular-nums pt-0.5">
                          {cat.num}
                        </span>
                        <span
                          className={cn(
                            "text-[19px] @md:text-[22px] @2xl:text-[26px] font-medium tracking-[-0.03em] leading-none transition-colors",
                            isDark
                              ? "text-white"
                              : "text-zinc-950",
                          )}
                        >
                          {cat.name} {cat.count}
                        </span>

                        {isActive && (
                          <span
                            className={cn(
                              "h-4.5 w-4.5 rounded-full inline-flex items-center justify-center shrink-0",
                              isDark
                                ? "bg-white text-zinc-950"
                                : "bg-zinc-950 text-white",
                            )}
                          >
                            <Shirt className="h-2.5 w-2.5" />
                          </span>
                        )}
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={
                              prefersReducedMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 0.75,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pb-5 pt-1 flex flex-col items-center text-center gap-3.5 px-2">
                              <p
                                className={cn(
                                  "m-0 text-[10.5px] leading-[1.5] max-w-[290px]",
                                  isDark ? "text-zinc-400" : "text-zinc-600",
                                )}
                              >
                                {cat.descriptionLines.map((line, lineIdx) => (
                                  <span key={line} className="block">
                                    <motion.span
                                      initial={
                                        prefersReducedMotion
                                          ? false
                                          : { y: 36, opacity: 0 }
                                      }
                                      animate={{ y: 0, opacity: 1 }}
                                      transition={{
                                        duration: 1.45,
                                        delay: 0.12 + lineIdx * 0.24,
                                        ease: [0.16, 1, 0.3, 1],
                                      }}
                                      className="block"
                                    >
                                      {line}
                                    </motion.span>
                                  </span>
                                ))}
                              </p>
                              <motion.button
                                type="button"
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : { opacity: 0, scale: 0.88 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                  duration: 0.65,
                                  delay: prefersReducedMotion
                                    ? 0
                                    : 0.65 +
                                      Math.max(
                                        0,
                                        cat.descriptionLines.length - 1,
                                      ) *
                                        0.24,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className={cn(
                                  "relative z-10 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[9px] font-medium tracking-[0.05em] uppercase transition-colors cursor-pointer overflow-hidden",
                                  isDark
                                    ? "bg-[#090909] border-white/25 text-white hover:bg-white hover:text-zinc-950"
                                    : "bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-950 hover:text-white",
                                )}
                              >
                                <motion.span
                                  initial={
                                    prefersReducedMotion
                                      ? false
                                      : { x: -24, opacity: 0 }
                                  }
                                  animate={{ x: 0, opacity: 1 }}
                                  transition={{
                                    duration: 0.85,
                                    delay: prefersReducedMotion
                                      ? 0
                                      : 0.77 +
                                        Math.max(
                                          0,
                                          cat.descriptionLines.length - 1,
                                        ) *
                                          0.24,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="inline-flex items-center gap-1.5"
                                >
                                  <span>SEE PRODUCT</span>
                                  <ArrowRight className="h-3 w-3" />
                                </motion.span>
                              </motion.button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: [EBST PART] + 2-Piece Segmented ©24 Portrait Card */}
          <div className="@2xl:col-span-6 relative flex flex-col">
            <div className="relative w-full max-w-[380px] @2xl:max-w-none mx-auto aspect-[1/1.06] max-h-[500px]">
              <span
                className={cn(
                  "pointer-events-none absolute top-1 left-0 z-20 text-[9.5px] font-medium tracking-[0.02em]",
                  isDark ? "text-zinc-400" : "text-zinc-700",
                )}
              >
                [EBST PART]
              </span>

              {/* Giant Watermark ©24 Behind the Image */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none select-none absolute inset-x-0 top-[6%] flex items-center justify-center text-[150px] @md:text-[190px] font-medium tracking-[-0.06em] leading-none",
                  isDark ? "text-white/[0.05]" : "text-black/[0.06]",
                )}
              >
                ©24
              </div>

              {/* 2 Segmented Image Pieces with Hero-style Frame Sequence */}
              <MarvellaBestPartSequence
                isInView={isCategoriesInView}
                prefersReducedMotion={prefersReducedMotion}
              />

              {/* Top-Right Dark Eye Circle */}
              <button
                type="button"
                aria-label="Preview category look"
                className={cn(
                  "absolute top-4 right-4 z-20 h-7 w-7 rounded-full flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer",
                  isDark
                    ? "bg-white text-zinc-950"
                    : "bg-zinc-950 text-white",
                )}
              >
                <Eye className="h-3.5 w-3.5" />
              </button>

              {/* Bottom-Left Orange + Circle */}
              <button
                type="button"
                aria-label="Highlight category"
                className="absolute bottom-4 left-4 z-20 h-7 w-7 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 stroke-[2.2]" />
              </button>

              {/* Bottom-Right Orange Starburst */}
              <OrangeStarburstGlyph className="absolute bottom-2.5 right-2.5 z-20 h-4 w-4 text-[var(--primary)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MarvellaBestPartSequence({
  isInView,
  prefersReducedMotion,
}: {
  isInView: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const tlImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const brImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (
      !isInView ||
      hasPlayedRef.current ||
      prefersReducedMotion ||
      MARVELLA_BEST_PART_IMAGES.length <= 1
    ) {
      return;
    }

    hasPlayedRef.current = true;
    let rafId = 0;
    let currentIdx = 0;
    let lastSwap = 0;
    const total = MARVELLA_BEST_PART_IMAGES.length;

    const tick = (now: number) => {
      if (now - lastSwap >= 360) {
        lastSwap = now;
        const next = (currentIdx + 1) % total;

        const prevTl = tlImgRefs.current[currentIdx];
        const nextTl = tlImgRefs.current[next];
        const prevBr = brImgRefs.current[currentIdx];
        const nextBr = brImgRefs.current[next];

        if (
          nextTl &&
          nextTl.complete &&
          nextTl.naturalWidth > 0 &&
          nextBr &&
          nextBr.complete &&
          nextBr.naturalWidth > 0
        ) {
          if (prevTl) prevTl.style.opacity = "0";
          nextTl.style.opacity = "1";
          if (prevBr) prevBr.style.opacity = "0";
          nextBr.style.opacity = "1";
          currentIdx = next;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion]);

  return (
    <div className="relative h-full w-full">
      {/* Piece 1: Top-Left */}
      <div
        style={{ clipPath: "url(#marvella-split-tl)" }}
        className="absolute inset-0 overflow-hidden"
      >
        {MARVELLA_BEST_PART_IMAGES.map((src, idx) => (
          <img
            key={`tl-${idx}-${src}`}
            ref={(el) => {
              tlImgRefs.current[idx] = el;
            }}
            src={src}
            alt={idx === 0 ? "Marvella best part lookbook" : ""}
            aria-hidden={idx !== 0}
            loading="eager"
            decoding="sync"
            style={{ opacity: idx === 0 ? 1 : 0 }}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ))}
      </div>

      {/* Piece 2: Right + Bottom L-Shape */}
      <div
        style={{ clipPath: "url(#marvella-split-br)" }}
        className="absolute inset-0 overflow-hidden"
      >
        {MARVELLA_BEST_PART_IMAGES.map((src, idx) => (
          <img
            key={`br-${idx}-${src}`}
            ref={(el) => {
              brImgRefs.current[idx] = el;
            }}
            src={src}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="sync"
            style={{ opacity: idx === 0 ? 1 : 0 }}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ))}
      </div>
    </div>
  );
}

const MARVELLA_TESTIMONIALS = [
  {
    id: "jon-snow",
    author: "JON SNOW",
    quote:
      "Finally, a brand that understands modern elegance! The quality is amazing & I always get when I wear my Momento.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796543842/19-1796543842066.jpg",
  },
  {
    id: "aria-chen",
    author: "ARIA CHEN",
    quote:
      "Every silhouette feels intentional and effortless. From studio days to evening walks, Momento pieces elevate my entire wardrobe.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796543229/18-1796543228950.jpg",
  },
  {
    id: "lucas-moreau",
    author: "LUCAS MOREAU",
    quote:
      "The craftsmanship and tailored drape stand out immediately. Every Momento piece blends street utility with timeless polish.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796543843/20-1796543842074.jpg",
  },
];

function MarvellaTestimonialSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const current = MARVELLA_TESTIMONIALS[activeTestimonial];

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % MARVELLA_TESTIMONIALS.length);
  };

  return (
    <section
      aria-label="Customer Testimonial & Brand Statement"
      className={cn(
        "not-prose relative w-full overflow-hidden transition-colors duration-300",
        isDark ? "bg-[#0D0D0D] text-zinc-100" : "bg-[#F3F3F1] text-zinc-950",
      )}
    >
      {/* Subtle Dashed Circular Background Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1020px] overflow-hidden"
      >
        <div
          className={cn(
            "hidden @3xl:block absolute -left-[180px] top-[10%] h-[480px] w-[480px] rounded-full border border-dashed",
            isDark ? "border-white/[0.04]" : "border-black/[0.05]",
          )}
        />
        <div
          className={cn(
            "hidden @3xl:block absolute -right-[160px] top-[14%] h-[440px] w-[440px] rounded-full border border-dashed",
            isDark ? "border-white/[0.04]" : "border-black/[0.05]",
          )}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1020px] px-5 py-14 @md:px-8 @2xl:py-20 @4xl:px-10">
        {/* Asymmetric Chamfered ClipPath for Testimonial Portrait */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <clipPath id="marvella-testimonial-card" clipPathUnits="objectBoundingBox">
              <path d="M 0.08,0 L 0.92,0 Q 1,0 1,0.08 L 1,0.56 Q 1,0.66 0.94,0.73 L 0.74,0.94 Q 0.68,1 0.58,1 L 0.04,1 Q 0,1 0,0.95 L 0,0.08 Q 0,0 0.08,0 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Top 3-Column Editorial Testimonial Grid */}
        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-8 @3xl:gap-0 items-start">
          {/* Left Column (~34%): Orange Star Badge, [Testimonial], Portrait Card, Arrow Button */}
          <div className="@3xl:col-span-4 flex flex-col items-start @3xl:pr-6">
            <div className="w-full flex justify-end mb-6 @3xl:pr-2">
              <span className="h-7 w-7 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                >
                  <path d="M12 2.5l2.85 5.78 6.38.93-4.61 4.5 1.09 6.35L12 17.06l-5.71 3 1.09-6.35-4.61-4.5 6.38-.93L12 2.5z" />
                </svg>
              </span>
            </div>

            <span
              className={cn(
                "text-[10.5px] font-medium tracking-tight mb-3 pl-3",
                isDark ? "text-zinc-300" : "text-zinc-700",
              )}
            >
              [Testimonial]
            </span>

            <div className="relative w-full max-w-[275px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    clipPath: "url(#marvella-testimonial-card)",
                  }}
                  className={cn(
                    "relative w-full overflow-hidden",
                    isDark ? "bg-zinc-900" : "bg-[#E9ECEE]",
                  )}
                >
                  <img
                    src={current.image}
                    alt={current.author}
                    className="h-[210px] @2xl:h-[225px] w-full object-cover object-[50%_20%]"
                  />
                  <span className="absolute top-3.5 right-4 rounded-[6px] bg-[var(--primary)] px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.06em] uppercase text-white shadow-sm">
                    {current.author}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 pl-12">
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className={cn(
                  "h-7 w-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer",
                  isDark
                    ? "border-white/20 text-zinc-300 hover:bg-white/10"
                    : "border-zinc-300 text-zinc-700 hover:bg-zinc-200/70",
                )}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Middle Column (~37%): Large Editorial Quote + Partner Logos + Closing Quote Glyph */}
          <div className="@3xl:col-span-5 flex flex-col justify-between min-h-[250px] @3xl:px-4">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "m-0 text-[22px] @md:text-[26px] @3xl:text-[27px] font-normal leading-[1.18] tracking-[-0.03em]",
                  isDark ? "text-white" : "text-zinc-950",
                )}
              >
                {current.quote}
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-10 @3xl:mt-16 flex items-center justify-between gap-4">
              <div
                className={cn(
                  "flex items-center gap-7 scale-90 origin-left",
                  isDark ? "text-zinc-500" : "text-zinc-400",
                )}
              >
                {MARVELLA_PARTNERS[3].render()}
                {MARVELLA_PARTNERS[4].render()}
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "font-serif text-[28px] font-black leading-none select-none",
                  isDark ? "text-white" : "text-zinc-950",
                )}
              >
                &rdquo;
              </span>
            </div>
          </div>

          {/* Right Column (~29%): Pagination Dots, 400+ COLLECTIONS, 320K CUSTOMERS WORLDWIDE */}
          <div className="@3xl:col-span-3 flex flex-col @3xl:pl-6">
            <div className="flex items-center justify-end gap-1.5 mb-12">
              {MARVELLA_TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`Show testimonial from ${t.author}`}
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors cursor-pointer",
                    idx === activeTestimonial
                      ? isDark
                        ? "bg-white"
                        : "bg-zinc-950"
                      : isDark
                        ? "bg-zinc-700 hover:bg-zinc-500"
                        : "bg-zinc-300 hover:bg-zinc-400",
                  )}
                />
              ))}
            </div>

            <div className="flex flex-col gap-5 pl-2">
              <div>
                <div
                  className={cn(
                    "text-[24px] @2xl:text-[26px] font-normal tracking-[-0.03em] leading-none",
                    isDark ? "text-white" : "text-zinc-950",
                  )}
                >
                  400+
                </div>
                <span className="mt-1.5 block text-[8.5px] font-medium tracking-[0.06em] uppercase text-zinc-500 dark:text-zinc-400">
                  COLLECTIONS
                </span>
              </div>

              <div
                className={cn(
                  "h-px w-full",
                  isDark ? "bg-white/10" : "bg-zinc-200/80",
                )}
              />

              <div className="pl-6 @3xl:pl-8">
                <div
                  className={cn(
                    "text-[24px] @2xl:text-[26px] font-normal tracking-[-0.03em] leading-none",
                    isDark ? "text-white" : "text-zinc-950",
                  )}
                >
                  320K
                </div>
                <span className="mt-1.5 block text-[8.5px] font-medium tracking-[0.06em] uppercase text-zinc-500 dark:text-zinc-400">
                  CUSTOMERS WORLDWIDE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Brand Statement */}
        <MarvellaEditorialStatement
          isDark={isDark}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>
    </section>
  );
}

function ScrollRevealToken({
  progress,
  index,
  total,
  prefersReducedMotion,
  children,
  className,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  prefersReducedMotion: boolean | null;
  children: React.ReactNode;
  className?: string;
}) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.22);
  const opacity = useTransform(progress, [start, end], [0.1, 1]);
  const y = useTransform(progress, [start, end], [4, 0]);

  if (prefersReducedMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      style={{ opacity, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  );
}

const STATEMENT_BEFORE_AVATARS = ["At", "Momento,", "we", "believe"];
const STATEMENT_MIDDLE = ["fashion", "is", "more", "than", "just"];
const STATEMENT_AFTER_PILL = [
  "//",
  "clothing—it's",
  "an",
  "expression",
  "of",
  "who",
  "you",
  "are",
  "in",
  "every",
  "moment.",
];

function MarvellaEditorialStatement({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const blockRef = useRef<HTMLDivElement>(null);
  const isBlockInView = useInView(blockRef, { once: true, amount: 0.25 });
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = blockRef.current;
    if (!el) return;

    const findScrollParent = (node: HTMLElement | null): HTMLElement | Window => {
      let current = node?.parentElement ?? null;
      while (current) {
        const style = window.getComputedStyle(current);
        if (/(auto|scroll)/.test(style.overflowY)) {
          return current;
        }
        current = current.parentElement;
      }
      return window;
    };

    const scrollParent = findScrollParent(el);

    const updateProgress = () => {
      const rect = el.getBoundingClientRect();
      const viewportTop =
        scrollParent === window
          ? 0
          : (scrollParent as HTMLElement).getBoundingClientRect().top;
      const viewportHeight =
        scrollParent === window
          ? window.innerHeight
          : (scrollParent as HTMLElement).clientHeight;

      const startY = viewportHeight * 0.85;
      const endY = viewportHeight * 0.32;
      const relativeTop = rect.top - viewportTop;
      const raw = (startY - relativeTop) / (startY - endY);
      rawProgress.set(Math.max(0, Math.min(1, raw)));
    };

    updateProgress();
    scrollParent.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      scrollParent.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [prefersReducedMotion, rawProgress]);

  const totalTokens =
    STATEMENT_BEFORE_AVATARS.length +
    1 +
    STATEMENT_MIDDLE.length +
    1 +
    STATEMENT_AFTER_PILL.length;

  let tokenIdx = 0;

  return (
    <div ref={blockRef} className="mt-14 @3xl:mt-16 flex flex-col items-center">
      {/* Top Tag & 5-Star Rating Row */}
      <div className="relative w-full max-w-[680px] flex items-center justify-center mb-3">
        <motion.span
          initial={
            prefersReducedMotion ? false : { opacity: 0, x: -50, scale: 0.72 }
          }
          animate={
            prefersReducedMotion || isBlockInView
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: -50, scale: 0.72 }
          }
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "left center" }}
          className="hidden @md:inline-block absolute left-10 text-[9.5px] font-medium text-zinc-500 dark:text-zinc-400"
        >
          [©2015]
        </motion.span>
        <div
          aria-label="5 out of 5 stars"
          className="flex items-center gap-0.5 text-[var(--primary)]"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.svg
              key={i}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }}
              animate={
                prefersReducedMotion || isBlockInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0 : 0.08 + i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "center center" }}
              className="h-3.5 w-3.5"
            >
              <path d="M12 2.5l2.85 5.78 6.38.93-4.61 4.5 1.09 6.35L12 17.06l-5.71 3 1.09-6.35-4.61-4.5 6.38-.93L12 2.5z" />
            </motion.svg>
          ))}
        </div>
      </div>

      {/* Centerpiece Statement with Scroll-Drawn Words, Inline Avatars & Pill Photo */}
      <p
        className={cn(
          "m-0 max-w-[680px] text-center text-[21px] @md:text-[27px] @3xl:text-[31px] font-normal leading-[1.28] tracking-[-0.03em]",
          isDark ? "text-white" : "text-zinc-950",
        )}
      >
        {STATEMENT_BEFORE_AVATARS.map((word) => {
          const idx = tokenIdx++;
          return (
            <React.Fragment key={`b-${idx}`}>
              <ScrollRevealToken
                progress={smoothProgress}
                index={idx}
                total={totalTokens}
                prefersReducedMotion={prefersReducedMotion}
              >
                {word}
              </ScrollRevealToken>{" "}
            </React.Fragment>
          );
        })}

        <ScrollRevealToken
          progress={smoothProgress}
          index={tokenIdx++}
          total={totalTokens}
          prefersReducedMotion={prefersReducedMotion}
          className="align-middle mx-1"
        >
          <span className="inline-flex items-center -space-x-2 align-middle">
            {MARVELLA_AVATARS.map((avatar) => (
              <img
                key={avatar.name}
                src={avatar.src}
                alt={avatar.name}
                className={cn(
                  "h-7 w-7 @2xl:h-8 @2xl:w-8 rounded-full object-cover ring-2",
                  isDark ? "ring-[#0D0D0D]" : "ring-[#F3F3F1]",
                )}
              />
            ))}
            <span
              aria-hidden="true"
              className={cn(
                "h-7 w-7 @2xl:h-8 @2xl:w-8 rounded-full bg-[var(--primary)] text-white inline-flex items-center justify-center ring-2",
                isDark ? "ring-[#0D0D0D]" : "ring-[#F3F3F1]",
              )}
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.4]" />
            </span>
          </span>
        </ScrollRevealToken>{" "}

        {STATEMENT_MIDDLE.map((word) => {
          const idx = tokenIdx++;
          return (
            <React.Fragment key={`m-${idx}`}>
              <ScrollRevealToken
                progress={smoothProgress}
                index={idx}
                total={totalTokens}
                prefersReducedMotion={prefersReducedMotion}
              >
                {word}
              </ScrollRevealToken>{" "}
            </React.Fragment>
          );
        })}

        <ScrollRevealToken
          progress={smoothProgress}
          index={tokenIdx++}
          total={totalTokens}
          prefersReducedMotion={prefersReducedMotion}
          className="align-middle mx-1"
        >
          <span className="inline-block h-6 w-12 @2xl:h-7 @2xl:w-14 rounded-full overflow-hidden align-middle bg-zinc-200 dark:bg-zinc-800">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796112597/14-1796112592617.jpg"
              alt="Momento apparel detail"
              className="h-full w-full object-cover object-center"
            />
          </span>
        </ScrollRevealToken>{" "}

        {STATEMENT_AFTER_PILL.map((word, wIdx) => {
          const idx = tokenIdx++;
          return (
            <React.Fragment key={`a-${idx}`}>
              <ScrollRevealToken
                progress={smoothProgress}
                index={idx}
                total={totalTokens}
                prefersReducedMotion={prefersReducedMotion}
              >
                {word}
              </ScrollRevealToken>
              {wIdx < STATEMENT_AFTER_PILL.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </p>

      {/* Bottom CTA & [Wear the Moment] Row */}
      <div className="relative mt-6 w-full flex items-center justify-center">
        <motion.button
          type="button"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.65 }}
          animate={
            prefersReducedMotion || isBlockInView
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.65 }
          }
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "center center" }}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[9.5px] font-medium tracking-[0.05em] uppercase transition-colors cursor-pointer",
            isDark
              ? "border-white/25 text-white hover:bg-white hover:text-zinc-950"
              : "border-zinc-400/70 text-zinc-800 hover:bg-zinc-950 hover:text-white",
          )}
        >
          <span>LEARN MORE</span>
          <ArrowRight className="h-3 w-3" />
        </motion.button>

        <motion.span
          initial={
            prefersReducedMotion ? false : { opacity: 0, x: 50, scale: 0.72 }
          }
          animate={
            prefersReducedMotion || isBlockInView
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: 50, scale: 0.72 }
          }
          transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "right center" }}
          className="hidden @md:inline-block absolute right-4 @3xl:right-12 text-[10px] font-medium text-zinc-600 dark:text-zinc-400"
        >
          [Wear the Moment]
        </motion.span>
      </div>
    </div>
  );
}

const MARVELLA_COLLECTION_IMAGES = {
  left: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796543229/17-1796543228955.jpg",
  right: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796543229/18-1796543228950.jpg",
};

const MARVELLA_COLLECTION_ITEMS = [
  {
    id: "everyday-essentials",
    title: "©Everyday Essentials",
    year: "2025",
    descriptionLines: [
      "Refined daily silhouettes designed for effortless",
      "layering, breathable comfort, and modern utility.",
    ],
  },
  {
    id: "statement-pieces",
    title: "©Statement Pieces",
    year: "2025",
    descriptionLines: [
      "Architectural cuts and bold proportions crafted",
      "to anchor your standout seasonal looks.",
    ],
  },
  {
    id: "timeless-classics",
    title: "©Timeless Classics",
    year: "2024",
    descriptionLines: [
      "Your go-to wardrobe staples, crafted for",
      "comfort and effortless style.",
    ],
  },
  {
    id: "seasonal-collections",
    title: "©Seasonal Collections",
    year: "2024",
    descriptionLines: [
      "Limited-run capsule drops blending technical",
      "fabrics with relaxed editorial tailoring.",
    ],
  },
];

function MarvellaCollectionsSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const [activeId, setActiveId] = useState("timeless-classics");
  const collectionsRef = useRef<HTMLElement>(null);
  const arrowRefs = useRef<Record<string, ArrowRightIconHandle | null>>({});
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const el = collectionsRef.current;
    if (!el) return;

    const findScrollParent = (node: HTMLElement | null): HTMLElement | Window => {
      let current = node?.parentElement ?? null;
      while (current) {
        const style = window.getComputedStyle(current);
        if (/(auto|scroll)/.test(style.overflowY)) {
          return current;
        }
        current = current.parentElement;
      }
      return window;
    };

    const scrollParent = findScrollParent(el);

    const updateScrollState = () => {
      const rect = el.getBoundingClientRect();
      const viewportTop =
        scrollParent === window
          ? 0
          : (scrollParent as HTMLElement).getBoundingClientRect().top;
      const viewportHeight =
        scrollParent === window
          ? window.innerHeight
          : (scrollParent as HTMLElement).clientHeight;

      const relativeTop = rect.top - viewportTop;
      const triggerPoint = viewportHeight * 0.45;
      setIsExpanded(relativeTop <= triggerPoint);
    };

    updateScrollState();
    scrollParent.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      scrollParent.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const triggerAll = () => {
      Object.values(arrowRefs.current).forEach((handle) => {
        handle?.startAnimation();
      });
    };

    const initialTimer = window.setTimeout(triggerAll, 300);
    const interval = window.setInterval(triggerAll, 1800);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [activeId, prefersReducedMotion]);

  return (
    <section
      ref={collectionsRef}
      aria-label="Marvella Collections"
      className={cn(
        "not-prose relative w-full transition-colors duration-300",
        isDark ? "bg-[#090909] text-zinc-100" : "bg-white text-zinc-950",
      )}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1020px] px-5 py-10 @md:px-8 @2xl:py-14 @4xl:px-10">
        {/* Smooth Rounded-Diagonal SVG ClipPaths for Collection Images */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <clipPath id="marvella-shape-left" clipPathUnits="objectBoundingBox">
              <path d="M 0.12,0 L 0.62,0 Q 0.70,0 0.76,0.08 L 0.96,0.34 Q 1,0.40 1,0.50 L 1,0.88 Q 1,1 0.88,1 L 0.24,1 Q 0.16,1 0.11,0.92 L 0.03,0.80 Q 0,0.74 0,0.65 L 0,0.12 Q 0,0 0.12,0 Z" />
            </clipPath>
            <clipPath id="marvella-shape-right" clipPathUnits="objectBoundingBox">
              <path d="M 0.34,0 L 0.88,0 Q 1,0 1,0.12 L 1,0.68 Q 1,0.76 0.95,0.82 L 0.80,0.96 Q 0.74,1 0.65,1 L 0.12,1 Q 0,1 0,0.88 L 0,0.38 Q 0,0.30 0.06,0.23 L 0.23,0.05 Q 0.28,0 0.34,0 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-8 @3xl:gap-10 items-start">
          {/* Left Half: Asymmetric Chamfered Studio Images & Caption */}
          <div className="@3xl:col-span-6 grid grid-cols-1 @md:grid-cols-2 gap-6 items-start">
            {/* Left Image + [Wear the Moment] */}
            <div className="flex flex-col items-start @md:items-center">
              <div
                style={{
                  clipPath: "url(#marvella-shape-left)",
                }}
                className="w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800"
              >
                <img
                  src={MARVELLA_COLLECTION_IMAGES.left}
                  alt="Marvella olive streetwear look"
                  className="h-[220px] @md:h-[235px] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="mt-6 flex items-center justify-start @md:justify-center gap-2">
                <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "center center" }}
                className="inline-flex"
              >
                <OrangeStarburstGlyph className="h-5 w-5 text-[var(--primary)]" />
              </motion.span>
                <span className="text-[12px] font-medium tracking-tight text-zinc-700 dark:text-zinc-300">
                  [Wear the Moment]
                </span>
              </div>
            </div>

            {/* Middle Copy + Staggered Chamfered Image */}
            <div className="flex flex-col">
              <motion.p
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.68 }
                }
                animate={
                  prefersReducedMotion || isExpanded
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.68 }
                }
                transition={{
                  duration: 1.35,
                  delay: isExpanded ? 0.35 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "center center" }}
                className="m-0 text-[11.5px] leading-[1.55] text-zinc-700 dark:text-zinc-300 max-w-[240px]"
              >
                From timeless classics to bold statement pieces, our collections
                are thoughtfully .
              </motion.p>

              <motion.div
                animate={{
                  y: prefersReducedMotion || isExpanded ? 0 : -74,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 1.35, ease: [0.16, 1, 0.3, 1] }
                }
                style={{
                  clipPath: "url(#marvella-shape-right)",
                }}
                className="mt-5 w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800"
              >
                <img
                  src={MARVELLA_COLLECTION_IMAGES.right}
                  alt="Marvella studio collection portrait"
                  className="h-[230px] @md:h-[250px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Half: Interactive Collection Accordion List */}
          <div className="@3xl:col-span-6 flex flex-col">
            {MARVELLA_COLLECTION_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "border-b transition-colors",
                    isDark ? "border-white/10" : "border-zinc-200/80",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    onMouseEnter={() => arrowRefs.current[item.id]?.startAnimation()}
                    onMouseLeave={() => arrowRefs.current[item.id]?.stopAnimation()}
                    aria-expanded={isActive}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            key={`globe-bg-${item.id}`}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, scale: 0.35 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.35 }
                            }
                            transition={{
                              duration: 0.95,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{ transformOrigin: "center center" }}
                            className={cn(
                              "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                              isDark
                                ? "bg-white text-zinc-950"
                                : "bg-zinc-950 text-white",
                            )}
                          >
                            <Globe className="h-4 w-4 stroke-[1.6]" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <div className="flex items-baseline gap-2">
                        <span
                          className={cn(
                            "text-[12.5px] font-semibold tracking-tight transition-colors",
                            isDark ? "text-white" : "text-zinc-900",
                          )}
                        >
                          {item.title}
                        </span>
                        <span className="text-[11px] font-normal text-zinc-400">
                          {item.year}
                        </span>
                      </div>
                    </div>

                    {!isActive && (
                      <span
                        className={cn(
                          "h-7 w-7 rounded-full border flex items-center justify-center shrink-0 transition-colors",
                          isDark
                            ? "border-white/20 text-zinc-300 group-hover:bg-white/10"
                            : "border-zinc-300 text-zinc-700 group-hover:bg-zinc-100",
                        )}
                      >
                        <ArrowRightIcon
                          ref={(el) => {
                            arrowRefs.current[item.id] = el;
                          }}
                          size={14}
                        />
                      </span>
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pt-2 flex flex-col items-start gap-3">
                          <p className="m-0 text-[11.5px] leading-[1.55] text-zinc-600 dark:text-zinc-400">
                            {item.descriptionLines.map((line, lineIdx) => (
                              <span key={line} className="block">
                                <motion.span
                                  initial={
                                    prefersReducedMotion
                                      ? false
                                      : { x: -36, opacity: 0 }
                                  }
                                  animate={{ x: 0, opacity: 1 }}
                                  transition={{
                                    duration: 1.45,
                                    delay: 0.12 + lineIdx * 0.24,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="block"
                                >
                                  {line}
                                </motion.span>
                              </span>
                            ))}
                          </p>
                          <button
                            type="button"
                            className={cn(
                              "relative z-10 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[10px] font-medium tracking-[0.05em] uppercase transition-colors cursor-pointer overflow-hidden",
                              isDark
                                ? "bg-[#090909] border-white/30 text-white hover:bg-white hover:text-zinc-950"
                                : "bg-white border-zinc-400/80 text-zinc-800 hover:bg-zinc-950 hover:text-white",
                            )}
                          >
                            <motion.span
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { x: -24, opacity: 0 }
                              }
                              animate={{ x: 0, opacity: 1 }}
                              transition={{
                                duration: 0.9,
                                delay: 0.25,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="inline-flex items-center gap-2"
                            >
                              <span>GET STARTED</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </motion.span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface MarvellaLookbookItem {
  id: string;
  brand: string;
  title: string;
  year: string;
  tag: string;
  images: string[];
  alt: string;
}

const MARVELLA_LOOKBOOK_ITEMS: MarvellaLookbookItem[] = [
  {
    id: "ikigai-jacket-momento",
    brand: "©ikigai -",
    title: "jacket momento",
    year: "2024",
    tag: "[Other]",
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/5-1796277046495.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/16-1796277046497.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/15-1796277046498.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/14-1796277046499.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/8-1796277046501.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277051/9-1796277046502.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277051/10-1796277046505.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/11-1796277046507.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/12-1796277046508.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277048/13-1796277046509.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277049/7-1796277046510.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277049/6-1796277046511.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/4-1796277046512.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277049/1-1796277046513.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/2-1796277046514.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277048/3-1796277046515.jpg",
    ],
    alt: "Ikigai jacket momento look",
  },
  {
    id: "marvella-cargo-utility",
    brand: "©marvella -",
    title: "cargo utility",
    year: "2024",
    tag: "[Other]",
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277867/1-1796277865192.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277867/2-1796277865193.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277868/8-1796277865195.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277871/7-1796277865197.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277872/6-1796277865199.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277871/5-1796277865200.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277868/3-1796277865201.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277869/4-1796277865202.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277868/9-1796277865204.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277869/10-1796277865205.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277870/11-1796277865206.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277870/12-1796277865207.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277870/13-1796277865208.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277869/14-1796277865209.jpg",
    ],
    alt: "Marvella cargo utility look",
  },
  {
    id: "studio-relaxed-tee",
    brand: "©studio -",
    title: "relaxed tee",
    year: "2025",
    tag: "[Other]",
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278563/10-1796278559596.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278561/9-1796278559599.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278561/8-1796278559601.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278562/7-1796278559602.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278562/6-1796278559603.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278562/5-1796278559604.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278562/4-1796278559605.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278563/3-1796278559606.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278563/2-1796278559607.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796278563/1-1796278559608.jpg",
    ],
    alt: "Studio relaxed tee look",
  },
  {
    id: "marvella-street-parka",
    brand: "©marvella -",
    title: "street parka",
    year: "2024",
    tag: "[Other]",
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280069/11-1796280065254.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280069/10-1796280065255.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280069/9-1796280065256.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280071/8-1796280065257.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280070/7-1796280065258.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280067/6-1796280065261.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280067/5-1796280065266.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280068/4-1796280065267.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280068/3-1796280065268.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280069/2-1796280065269.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280068/1-1796280065270.jpg",
    ],
    alt: "Marvella street parka look",
  },
  {
    id: "studio-urban-drape",
    brand: "©studio -",
    title: "urban drape",
    year: "2025",
    tag: "[Other]",
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280984/12-1796280982079.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280987/11-1796280982080.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280987/10-1796280982082.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280986/9-1796280982083.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280986/8-1796280982084.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280984/7-1796280982085.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280984/6-1796280982087.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280985/5-1796280982088.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280984/4-1796280982089.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280985/3-1796280982090.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280985/2-1796280982092.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796280986/1-1796280982093.jpg",
    ],
    alt: "Studio urban drape look",
  },
  {
    id: "ikigai-utility-vest",
    brand: "©ikigai -",
    title: "utility vest",
    year: "2025",
    tag: "[Other]",
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279195/3-1796279192538.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279194/4-1796279192541.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279195/5-1796279192543.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279196/11-1796279192545.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279196/10-1796279192547.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279196/9-1796279192549.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279197/8-1796279192550.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279197/7-1796279192552.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279197/6-1796279192553.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279198/12-1796279192555.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279199/13-1796279192559.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279199/14-1796279192561.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279199/15-1796279192563.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279200/2-1796279192565.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796279199/1-1796279192567.jpg",
    ],
    alt: "Ikigai utility vest look",
  },
];

function MarvellaLookbookCardImage({
  images,
  alt,
  isInView,
  prefersReducedMotion,
  className,
}: {
  images: string[];
  alt: string;
  isInView: boolean;
  prefersReducedMotion: boolean | null;
  className: string;
}) {
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion || !isInView || images.length <= 1) return;

    let rafId = 0;
    let currentIdx = 0;
    let lastSwap = 0;
    const total = images.length;

    const tick = (now: number) => {
      if (now - lastSwap >= 360) {
        lastSwap = now;
        const next = (currentIdx + 1) % total;

        const prevEl = imgRefs.current[currentIdx];
        const nextEl = imgRefs.current[next];
        if (nextEl && nextEl.complete && nextEl.naturalWidth > 0) {
          if (prevEl) prevEl.style.opacity = "0";
          nextEl.style.opacity = "1";
          currentIdx = next;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [images, isInView, prefersReducedMotion]);

  if (images.length <= 1) {
    return (
      <img
        src={images[0]}
        alt={alt}
        className={cn(
          "w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]",
          className,
        )}
      />
    );
  }

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      {images.map((src, idx) => (
        <img
          key={`${idx}-${src}`}
          ref={(el) => {
            imgRefs.current[idx] = el;
          }}
          src={src}
          alt={idx === 0 ? alt : ""}
          aria-hidden={idx !== 0}
          loading="eager"
          decoding="sync"
          style={{ opacity: idx === 0 ? 1 : 0 }}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
        />
      ))}
    </div>
  );
}

function MarvellaLookbookCarouselSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [visibleCount, setVisibleCount] = useState<1 | 2 | 4>(4);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const updateVisibleCount = (width: number) => {
      if (width < 520) {
        setVisibleCount(1);
      } else if (width < 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisibleCount(el.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateVisibleCount(entry.contentRect.width);
      }
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const findScrollParent = (node: HTMLElement | null): HTMLElement | Window => {
      let current = node?.parentElement ?? null;
      while (current) {
        const style = window.getComputedStyle(current);
        if (/(auto|scroll)/.test(style.overflowY)) {
          return current;
        }
        current = current.parentElement;
      }
      return window;
    };

    const scrollParent = findScrollParent(el);

    const updateScrollState = () => {
      const rect = el.getBoundingClientRect();
      const viewportTop =
        scrollParent === window
          ? 0
          : (scrollParent as HTMLElement).getBoundingClientRect().top;
      const viewportHeight =
        scrollParent === window
          ? window.innerHeight
          : (scrollParent as HTMLElement).clientHeight;

      const relativeTop = rect.top - viewportTop;
      const triggerPoint = viewportHeight * 0.42;
      setIsExpanded(relativeTop <= triggerPoint);
    };

    updateScrollState();
    scrollParent.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      scrollParent.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    return MARVELLA_LOOKBOOK_ITEMS[
      (activeIndex + offset) % MARVELLA_LOOKBOOK_ITEMS.length
    ];
  });

  const progressPercent =
    ((activeIndex + 1) / MARVELLA_LOOKBOOK_ITEMS.length) * 100;

  const handleNext = () => {
    setHasInteracted(true);
    setActiveIndex((prev) => (prev + 1) % MARVELLA_LOOKBOOK_ITEMS.length);
  };

  const staggerOffset = visibleCount === 2 ? 52 : visibleCount === 4 ? 64 : 0;

  return (
    <section
      ref={sectionRef}
      aria-label="Marvella Lookbook Carousel"
      className={cn(
        "not-prose relative w-full overflow-hidden transition-colors duration-300",
        isDark ? "bg-[#090909] text-zinc-100" : "bg-white text-zinc-950",
      )}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1020px] px-5 py-12 @md:px-8 @2xl:py-20 @4xl:px-10">
        {/* Asymmetric Rounded-Chamfer SVG ClipPath for Lookbook Cards */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <clipPath id="marvella-lookbook-card" clipPathUnits="objectBoundingBox">
              <path d="M 0.34,0 L 0.88,0 Q 1,0 1,0.12 L 1,0.68 Q 1,0.76 0.95,0.82 L 0.80,0.96 Q 0.74,1 0.65,1 L 0.12,1 Q 0,1 0,0.88 L 0,0.38 Q 0,0.30 0.06,0.23 L 0.23,0.05 Q 0.28,0 0.34,0 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Mobile Header Row when 1 card is visible & scrolled */}
        <AnimatePresence>
          {visibleCount === 1 && isExpanded && (
            <div className="mb-4 flex items-center justify-between">
              <motion.span
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.68 }
                }
                transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "center center" }}
                className={cn(
                  "inline-block text-[11px] font-medium tracking-tight",
                  isDark ? "text-zinc-300" : "text-zinc-700",
                )}
              >
                {visibleItems[0].tag}
              </motion.span>
              <motion.button
                type="button"
                onClick={handleNext}
                aria-label={`Explore ${visibleItems[0].brand} ${visibleItems[0].title}`}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.68 }
                }
                transition={{
                  duration: 1.25,
                  delay: 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "center center" }}
                className="h-7 w-7 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 stroke-[2.2]" />
              </motion.button>
            </div>
          )}
        </AnimatePresence>

        {/* Responsive Single-Row Editorial Track (1 on mobile, 2 on md, 4 on desktop) */}
        <div
          className={cn(
            "relative grid gap-4 @2xl:gap-5 items-start",
            visibleCount === 1 && "grid-cols-1",
            visibleCount === 2 && "grid-cols-2",
            visibleCount === 4 && "grid-cols-4",
          )}
        >
          {/* Fixed 2nd-column [Other] + Orange + (never slides left; hides & zooms back in on Next) */}
          {visibleCount >= 2 && (
            <div
              className={cn(
                "pointer-events-none absolute top-0 z-20",
                visibleCount === 2
                  ? "left-[calc(50%+8px)] @2xl:left-[calc(50%+10px)]"
                  : "left-[calc(25%+5px)]",
              )}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {isExpanded && (
                  <motion.div
                    key={activeIndex}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, scale: 0.68 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 0.68,
                      transition: { duration: 0.2 },
                    }}
                    transition={{
                      duration: 1.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ transformOrigin: "center center" }}
                    className="pointer-events-auto flex flex-col items-start gap-2"
                  >
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 0.68 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 1.35,
                        delay: 1.0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: "center center" }}
                      className={cn(
                        "inline-block text-[11px] font-medium tracking-tight",
                        isDark ? "text-zinc-300" : "text-zinc-700",
                      )}
                    >
                      {visibleItems[1]?.tag ?? "[Other]"}
                    </motion.span>
                    <motion.button
                      type="button"
                      onClick={handleNext}
                      aria-label={`Explore ${visibleItems[1]?.brand ?? ""} ${visibleItems[1]?.title ?? ""}`}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 0.68 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 1.35,
                        delay: 1.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: "center center" }}
                      className="h-7 w-7 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[2.2]" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((item, idx) => {
              const isSecond = idx === 1;

              return (
                <motion.div
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? false
                      : hasInteracted
                        ? { opacity: 0, x: 90 }
                        : { opacity: 0, x: 110 }
                  }
                  animate={
                    isSectionInView || hasInteracted
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: 110 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -90 }
                  }
                  transition={{
                    duration: !hasInteracted ? 1.75 : 1.15,
                    delay: !hasInteracted ? idx * 0.24 : 0,
                    ease: [0.16, 1, 0.3, 1],
                    layout: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className="relative flex flex-col"
                >
                  {/* Chamfered Card Image (2nd card steps down on scroll for md/desktop) */}
                  <motion.div
                    animate={{
                      y: isSecond && isExpanded ? staggerOffset : 0,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 1.35, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="relative w-full"
                  >
                    <div
                      style={{
                        clipPath: "url(#marvella-lookbook-card)",
                      }}
                      className={cn(
                        "w-full overflow-hidden",
                        isDark ? "bg-zinc-900" : "bg-[#E9ECEE]",
                      )}
                    >
                      <MarvellaLookbookCardImage
                        images={item.images}
                        alt={item.alt}
                        isInView={isSectionInView || hasInteracted}
                        prefersReducedMotion={prefersReducedMotion}
                        className={
                          visibleCount === 1
                            ? "h-[280px]"
                            : visibleCount === 2
                              ? "h-[240px]"
                              : "h-[268px]"
                        }
                      />
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Fixed 1st-column Title & Year (stays in place; zooms in/out on Next) */}
        <div
          className={cn(
            "relative",
            visibleCount === 1 && "w-full",
            visibleCount === 2 && "w-[calc(50%-8px)] @2xl:w-[calc(50%-10px)]",
            visibleCount === 4 && "w-[calc(25%-15px)]",
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {isExpanded && (
              <motion.div
                key={visibleItems[0].id}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.18 } }}
                transition={{ duration: 0.25 }}
                className="mt-3.5 flex items-start justify-between gap-2 pr-1"
              >
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.68, transition: { duration: 0.18 } }
                  }
                  transition={{
                    duration: 1.35,
                    delay: 1.0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: "left center" }}
                  className={cn(
                    "text-[15px] @2xl:text-[16px] font-medium leading-[1.18] tracking-[-0.02em]",
                    isDark ? "text-white" : "text-zinc-950",
                  )}
                >
                  <div>{visibleItems[0].brand}</div>
                  <div>{visibleItems[0].title}</div>
                </motion.div>
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.68, transition: { duration: 0.18 } }
                  }
                  transition={{
                    duration: 1.35,
                    delay: 1.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: "center center" }}
                  className="inline-block pt-0.5 text-[10px] font-normal text-zinc-400"
                >
                  {visibleItems[0].year}
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Progress Bar & Next Pill Button */}
        <div
          className={cn(
            "relative z-20 flex items-center w-full transition-[margin] duration-500",
            visibleCount === 4 && "w-[calc(50%-10px)] ml-auto",
            visibleCount === 1
              ? "mt-8"
              : visibleCount === 2
                ? isExpanded
                  ? "mt-10"
                  : "mt-10"
                : isExpanded
                  ? "-mt-4"
                  : "mt-12",
          )}
        >
          <div
            className={cn(
              "relative h-[1.5px] w-full overflow-hidden",
              isDark ? "bg-white/15" : "bg-zinc-200",
            )}
          >
            <motion.div
              className={cn(
                "absolute inset-y-0 left-0",
                isDark ? "bg-white" : "bg-zinc-900",
              )}
              animate={{ width: `${progressPercent}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.15, ease: [0.16, 1, 0.3, 1] }
              }
            />
          </div>

          <button
            type="button"
            onClick={handleNext}
            className={cn(
              "absolute left-1/2 -translate-x-1/2 rounded-full border px-4 py-1 text-[11px] font-medium shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-colors cursor-pointer",
              isDark
                ? "border-white/15 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50",
            )}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

function FourPointStarGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

function MarvellaBrandRibbonMarquee({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const ribbonRef = useRef<HTMLElement>(null);
  const isRibbonInView = useInView(ribbonRef, { once: true, amount: 0.25 });
  const items = Array.from({ length: 10 });

  const renderTrackGroup = (
    prefix: string,
    variant: "extra-bold" | "bold",
    ariaHidden?: boolean,
  ) => (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-6 @2xl:gap-8 pr-6 @2xl:pr-8"
    >
      {items.map((_, idx) => (
        <React.Fragment key={`${prefix}-${variant}-${idx}`}>
          <span
            className={cn(
              "font-serif italic tracking-[-0.02em] text-[18px] @2xl:text-[22px] whitespace-nowrap",
              variant === "extra-bold" ? "font-black" : "font-semibold",
              isDark ? "text-white" : "text-zinc-950",
            )}
          >
            marvella.
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className={cn(
              "inline-flex shrink-0",
              isDark ? "text-zinc-100" : "text-zinc-950",
            )}
          >
            <FourPointStarGlyph
              className={
                variant === "extra-bold"
                  ? "h-[18px] w-[18px] @2xl:h-5 @2xl:w-5"
                  : "h-4 w-4 @2xl:h-4.5 @2xl:w-4.5"
              }
            />
          </motion.span>
        </React.Fragment>
      ))}
    </div>
  );

  const diagonalWipeMask =
    "linear-gradient(132deg, black 48.5%, transparent 51.5%)";

  return (
    <section
      ref={ribbonRef}
      aria-label="Marvella brand ticker"
      className={cn(
        "not-prose relative w-full overflow-hidden border-y transition-colors duration-300",
        isDark
          ? "border-white/10 bg-[#090909] text-white"
          : "border-zinc-200/80 bg-white text-zinc-950",
      )}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1020px] overflow-hidden py-4 @2xl:py-5">
        {prefersReducedMotion ? (
          <div className="flex items-center justify-center gap-6 px-4 overflow-hidden">
            {renderTrackGroup("static", "bold")}
          </div>
        ) : (
          <div className="relative">
            {/* Base Layer (Before wipe): Extra bold */}
            <motion.div
              className="flex w-max will-change-transform"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 90,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {renderTrackGroup("a", "extra-bold")}
              {renderTrackGroup("b", "extra-bold", true)}
            </motion.div>

            {/* Single Left-to-Right Diagonal Wipe on In-View (Transitions to bold & stays) */}
            <motion.div
              aria-hidden="true"
              initial={{ maskPosition: "100% 0%" }}
              animate={
                isRibbonInView
                  ? { maskPosition: "0% 0%" }
                  : { maskPosition: "100% 0%" }
              }
              transition={{
                duration: 4,
                ease: "easeInOut",
              }}
              style={{
                maskImage: diagonalWipeMask,
                WebkitMaskImage: diagonalWipeMask,
                maskSize: "260% 100%",
                WebkitMaskSize: "260% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
              className={cn(
                "pointer-events-none absolute inset-0 z-10",
                isDark ? "bg-[#090909]" : "bg-white",
              )}
            >
              <motion.div
                className="flex w-max will-change-transform"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 90,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {renderTrackGroup("bold-a", "bold", true)}
                {renderTrackGroup("bold-b", "bold", true)}
              </motion.div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

const MARVELLA_FOOTER_COLUMNS = [
  {
    title: "MENU",
    links: ["About", "Industries", "Product", "Categories"],
  },
  {
    title: "SHOP",
    links: ["Jacket", "Totebag", "Hat", "Blouse"],
  },
  {
    title: "CART",
    links: ["Blog", "Contact", "Terms", "Tutorials"],
  },
];

function MarvellaFooter({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean | null;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const isFooterInView = useInView(footerRef, { once: true, amount: 0.1 });
  const isDividerInView = useInView(dividerRef, { once: true, amount: 0.6 });
  const isMarqueeInView = useInView(marqueeRef, { once: true, amount: 0.5 });
  const marqueePhrase = "marvella. - marvella. - marvella. - ";

  return (
    <footer
      ref={footerRef}
      aria-label="Marvella Footer"
      className="not-prose relative z-10 w-full bg-[#090909] text-white overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1020px] px-5 pt-12 @md:px-8 @2xl:pt-16 @4xl:px-10">
        {/* Top Row: Left Socials + Contact, Right 3 Link Columns */}
        <div className="flex flex-col @3xl:flex-row justify-between gap-10">
          {/* Left: Social Circles & Address/Contact */}
          <div className="max-w-[230px]">
            <motion.div
              initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
              animate={
                isFooterInView ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }
              }
              transition={{
                duration: 1.25,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-center gap-2"
            >
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="h-8 w-8 rounded-full border border-white/35 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <InstagramOutlineGlyph className="h-3.5 w-3.5" />
              </a>
              <a
                href="#x"
                onClick={(e) => e.preventDefault()}
                aria-label="X"
                className="h-8 w-8 rounded-full border border-white/35 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <XOutlineGlyph className="h-3 w-3" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="YouTube"
                className="h-8 w-8 rounded-full border border-white/35 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <YouTubeOutlineGlyph className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            <div className="mt-6 space-y-3 text-[11.5px] leading-[1.55] text-zinc-300">
              <motion.p
                initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
                animate={
                  isFooterInView ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }
                }
                transition={{
                  duration: 1.25,
                  delay: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="m-0"
              >
                9 Pearse Street, Kinsale,
                <br />
                Cork, China
              </motion.p>
              <motion.a
                href="mailto:info@marvella.com"
                onClick={(e) => e.preventDefault()}
                initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
                animate={
                  isFooterInView ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }
                }
                transition={{
                  duration: 1.25,
                  delay: 0.26,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block hover:text-white transition-colors"
              >
                info@marvella.com
              </motion.a>
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: 28, opacity: 0, scale: 0.68 }
                }
                animate={
                  isFooterInView
                    ? { y: 0, opacity: 1, scale: 1 }
                    : { y: 28, opacity: 0, scale: 0.68 }
                }
                transition={{
                  duration: 1.35,
                  delay: 0.34,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "center center" }}
                className="w-fit text-zinc-300"
              >
                (+12) 808 130 1190
              </motion.div>
            </div>
          </div>

          {/* Right: MENU, SHOP, CART */}
          <div className="grid grid-cols-3 gap-8 @2xl:gap-14 @3xl:w-[52%]">
            {MARVELLA_FOOTER_COLUMNS.map((col, colIdx) => (
              <motion.div
                key={col.title}
                initial={prefersReducedMotion ? false : { x: 32, opacity: 0 }}
                animate={
                  isFooterInView
                    ? { x: 0, opacity: 1 }
                    : { x: 32, opacity: 0 }
                }
                transition={{
                  duration: 1.25,
                  delay: 0.15 + colIdx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="text-[10.5px] font-medium tracking-[0.06em] uppercase text-white mb-2.5">
                  {col.title}
                </div>
                <ul className="m-0 list-none p-0 space-y-1.5">
                  {col.links.map((label) => (
                    <li key={label} className="leading-tight">
                      <a
                        href={`#${label.toLowerCase()}`}
                        onClick={(e) => e.preventDefault()}
                        className="text-[11.5px] leading-tight text-zinc-300 hover:text-white transition-colors"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Middle Divider + White Get Started Pill */}
        <div
          ref={dividerRef}
          className="relative mt-8 @2xl:mt-10 flex items-center justify-end"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={isDividerInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{
              duration: 2.8,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ transformOrigin: "right center" }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/40"
          />
          <motion.button
            type="button"
            initial={prefersReducedMotion ? false : { x: 48, opacity: 0 }}
            animate={
              isDividerInView ? { x: 0, opacity: 1 } : { x: 48, opacity: 0 }
            }
            transition={{
              duration: 1.25,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 shrink-0 rounded-full bg-white text-zinc-950 px-4 py-1.5 text-[11px] font-medium hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Get Started
          </motion.button>
        </div>

        {/* Bottom Legal & Description Row */}
        <div className="mt-4 flex flex-col @2xl:flex-row @2xl:items-start justify-between gap-4">
          <motion.p
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
            }
            animate={
              isFooterInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.68 }
            }
            transition={{
              duration: 1.35,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ transformOrigin: "center center" }}
            className="m-0 max-w-[320px] @md:max-w-[350px] text-[10.5px] leading-[1.55] text-zinc-400"
          >
            From branding to digital marketing, our expert team is here to
            elevate your brand and connect you with your audience.
          </motion.p>

          <div className="flex items-center gap-8 @2xl:gap-14 text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-300">
            <motion.a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
              }
              animate={
                isFooterInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.68 }
              }
              transition={{
                duration: 1.35,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "center center" }}
              className="inline-block hover:text-white transition-colors"
            >
              TERMS &amp; CONDITIONS
            </motion.a>
            <motion.a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }
              }
              animate={
                isFooterInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.68 }
              }
              transition={{
                duration: 1.35,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "center center" }}
              className="inline-block hover:text-white transition-colors"
            >
              PRIVACY POLICY
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bottom Oversized Left-to-Right Marquee (Starts when marquee enters view) */}
      <div
        ref={marqueeRef}
        className="mt-8 @2xl:mt-10 w-full overflow-hidden select-none"
      >
        {prefersReducedMotion ? (
          <div className="whitespace-nowrap text-[64px] @md:text-[96px] @3xl:text-[132px] font-normal leading-[0.86] tracking-[-0.045em] text-white px-5">
            {marqueePhrase}
          </div>
        ) : (
          <motion.div
            className="flex w-max will-change-transform"
            initial={{ x: "-50%" }}
            animate={isMarqueeInView ? { x: ["-50%", "0%"] } : { x: "-50%" }}
            transition={{
              duration: 55,
              delay: 0.2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="shrink-0 whitespace-nowrap text-[64px] @md:text-[96px] @3xl:text-[132px] font-normal leading-[0.86] tracking-[-0.045em] text-white">
              {marqueePhrase}
            </div>
            <div
              aria-hidden="true"
              className="shrink-0 whitespace-nowrap text-[64px] @md:text-[96px] @3xl:text-[132px] font-normal leading-[0.86] tracking-[-0.045em] text-white"
            >
              {marqueePhrase}
            </div>
          </motion.div>
        )}
      </div>
    </footer>
  );
}

function MarvellaHeroPreview({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const isDark = theme === "dark";
  const prefersReducedMotion = useReducedMotion();
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion || MARVELLA_MODEL_IMAGES.length <= 1) return;

    let rafId = 0;
    let currentIdx = 0;
    let lastSwap = 0;
    const lastIdx = MARVELLA_MODEL_IMAGES.length - 1;

    const tick = (now: number) => {
      if (now - lastSwap >= 360) {
        lastSwap = now;
        const next = currentIdx + 1;

        const prevEl = imgRefs.current[currentIdx];
        const nextEl = imgRefs.current[next];
        if (nextEl && nextEl.complete && nextEl.naturalWidth > 0) {
          if (prevEl) prevEl.style.opacity = "0";
          nextEl.style.opacity = "1";
          currentIdx = next;
        }

        if (currentIdx >= lastIdx) {
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 120 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.9, ease: [0.16, 1, 0.3, 1] }}
      className="not-prose @container relative w-full overflow-x-clip"
    >
      {/* Continuous Top-to-Bottom Vertical Dashed Grid Lines Across All Sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1020px] z-[5]"
      >
        {[
          { pos: "left-5 @md:left-8 @4xl:left-10", mobileHidden: false },
          { pos: "left-[34%]", mobileHidden: true },
          { pos: "left-[71%]", mobileHidden: true },
        ].map((line, idx) => (
          <span
            key={idx}
            className={cn(
              "absolute inset-y-0 w-[1px]",
              line.pos,
              line.mobileHidden && "hidden @3xl:block",
            )}
            style={{
              backgroundImage: isDark
                ? "repeating-linear-gradient(to bottom, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 7px, transparent 7px, transparent 13px)"
                : "repeating-linear-gradient(to bottom, rgba(0,0,0,0.035) 0px, rgba(0,0,0,0.035) 7px, transparent 7px, transparent 13px)",
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          "w-full transition-colors duration-300",
          isDark ? "bg-[#0D0D0D] text-zinc-100" : "bg-[#F3F3F1] text-zinc-950",
        )}
      >
        <div
          className={cn(
            "relative mx-auto w-full max-w-[1020px] overflow-hidden",
            "min-h-[540px] @2xl:min-h-[560px] @4xl:min-h-[580px] flex flex-col justify-between",
          )}
        >

      {/* Top Editorial Header */}
      <header className="relative z-20 flex flex-col gap-3 px-5 pt-4 @md:flex-row @md:items-start @md:justify-between @md:px-8 @md:pt-6 @4xl:px-10 @4xl:pt-7">
        {/* Mobile Top Row: Brand left + Icons right */}
        <div className="flex items-center justify-between @md:contents">
          {/* Desktop Left: Contact Info */}
          <div className="hidden @md:flex flex-col gap-1.5 pl-2 text-[10.5px] @2xl:text-[11px] leading-tight text-zinc-600 dark:text-zinc-400">
            <motion.a
              href="mailto:info@marvella.com"
              onClick={(e) => e.preventDefault()}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center center" }}
              className="block w-fit hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              info@marvella.com
            </motion.a>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center center" }}
              className="block w-fit"
            >
              (+12) 808 130 1190
            </motion.span>
          </div>

          {/* Brand Wordmark (Left on mobile, Center on @md+) */}
          <motion.a
            href="#home"
            onClick={(e) => e.preventDefault()}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "center center" }}
            className={cn(
              "inline-block text-[18px] @2xl:text-[19px] font-normal tracking-[-0.02em]",
              isDark ? "text-white" : "text-zinc-950",
            )}
          >
            marvella.
          </motion.a>

          {/* Top Right: Social Icons + Follow us + Theme Toggle */}
          <div className="flex items-center gap-1.5 @2xl:gap-2.5">
            {onToggleTheme && (
              <motion.button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.35 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 1.65,
                  delay: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "center center" }}
                className={cn(
                  "h-6.5 w-6.5 @md:h-7 @md:w-7 rounded-full border flex items-center justify-center transition-colors",
                  isDark
                    ? "border-white/20 text-zinc-300 hover:bg-white/10"
                    : "border-zinc-400/70 text-zinc-700 hover:bg-zinc-900/5",
                )}
              >
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.4 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 1.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-flex items-center justify-center"
                >
                  {isDark ? (
                    <Sun className="h-3.5 w-3.5" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                </motion.span>
              </motion.button>
            )}

            <div className="relative z-10 flex items-center gap-1.5">
              {[
                {
                  href: "#instagram",
                  label: "Instagram",
                  icon: <InstagramOutlineGlyph className="h-3.5 w-3.5" />,
                },
                {
                  href: "#x",
                  label: "X",
                  icon: <XOutlineGlyph className="h-3 w-3" />,
                },
                {
                  href: "#youtube",
                  label: "YouTube",
                  icon: <YouTubeOutlineGlyph className="h-3.5 w-3.5" />,
                },
              ].map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => e.preventDefault()}
                  aria-label={item.label}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.35 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 1.15,
                    delay: 0.45 + idx * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: "center center" }}
                  className={cn(
                    "h-6.5 w-6.5 @md:h-7 @md:w-7 rounded-full border flex items-center justify-center transition-colors",
                    isDark
                      ? "border-white/25 text-zinc-200 hover:bg-white/10"
                      : "border-zinc-400/75 text-zinc-800 hover:bg-zinc-900/5",
                  )}
                >
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.4 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 1.15 + idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-flex items-center justify-center"
                  >
                    {item.icon}
                  </motion.span>
                </motion.a>
              ))}
            </div>

            <span className="hidden @md:inline-block overflow-hidden ml-0.5">
              <motion.span
                initial={
                  prefersReducedMotion ? false : { x: -40, opacity: 0 }
                }
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  duration: 1.25,
                  delay: 1.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
              >
                Follow us
              </motion.span>
            </span>
          </div>
        </div>

        {/* Mobile Sub-row: Contact Info cleanly split left/right */}
        <div
          className={cn(
            "flex @md:hidden items-center justify-between border-b pb-2.5 text-[10px] leading-none",
            isDark
              ? "border-white/10 text-zinc-400"
              : "border-black/[0.06] text-zinc-600",
          )}
        >
          <a
            href="mailto:info@marvella.com"
            onClick={(e) => e.preventDefault()}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            info@marvella.com
          </a>
          <span>(+12) 808 130 1190</span>
        </div>
      </header>

      {/* Main Editorial Stage */}
      <div className="relative flex-1 flex flex-col justify-between px-5 pb-0 @3xl:pb-5 pt-4 @md:px-8 @4xl:px-10 @4xl:pb-7">
        {/* Top-Right [SCROLL DOWN] Tag aligned after the 71% dashed line */}
        <div className="relative z-20 flex items-center justify-end">
          <div className="w-auto @3xl:w-[27%] @3xl:pl-3 @4xl:pl-4">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center center" }}
              className="inline-block text-[10px] font-medium tracking-[0.04em] uppercase text-zinc-500 dark:text-zinc-400"
            >
              [SCROLL DOWN]
            </motion.span>
          </div>
        </div>

        {/* Oversized Background Display Typography (Behind model on all screen sizes) */}
        <div
          aria-hidden="true"
          className="absolute bottom-[170px] @md:bottom-[155px] inset-x-5 @md:inset-x-8 @3xl:static @3xl:inset-auto z-[6] @3xl:mt-2 select-none pointer-events-none"
        >
          <div
            className={cn(
              "w-full text-right whitespace-nowrap pr-2.5 @md:pr-[30px] @3xl:pr-10",
              "text-[11.2cqw] @md:text-[11.8cqw] @3xl:text-[122px]",
              "font-medium leading-[0.86] tracking-[-0.055em]",
              isDark ? "text-white" : "text-zinc-950",
            )}
          >
            <div>
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: 54, scale: 0.78 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  duration: 1.65,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "right center" }}
                className="inline-block mr-4 @md:mr-10 @3xl:mr-[60px]"
              >
                where
              </motion.span>
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -54, scale: 0.78 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  duration: 1.65,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="inline-block"
              >
                - a style
              </motion.span>
            </div>
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: -54, scale: 0.78 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 1.65,
                delay: 0.48,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "left center" }}
              className="mt-1 inline-block"
            >
              moment
            </motion.div>
          </div>
        </div>

        {/* Mobile/Tablet Editorial Info Strip (< @3xl) */}
        <div className="relative z-20 @3xl:hidden mt-4 grid grid-cols-2 gap-4 items-start">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center -space-x-2">
              {MARVELLA_AVATARS.map((avatar) => (
                <img
                  key={avatar.name}
                  src={avatar.src}
                  alt={avatar.name}
                  className={cn(
                    "h-7 w-7 rounded-full object-cover ring-2",
                    isDark ? "ring-[#0D0D0D]" : "ring-[#F3F3F1]",
                  )}
                />
              ))}
              <button
                type="button"
                aria-label="Quick add"
                className={cn(
                  "relative z-10 h-7 w-7 rounded-full bg-[var(--primary)] text-white flex items-center justify-center ring-2 shadow-sm cursor-pointer",
                  isDark ? "ring-[#0D0D0D]" : "ring-[#F3F3F1]",
                )}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="m-0 text-[10.5px] leading-[1.45] text-zinc-700 dark:text-zinc-300">
              From everyday essentials to statement pieces, curated to celebrate
              your style.
            </p>
          </div>

          <div className="flex flex-col items-end text-right gap-2">
            <div>
              <div
                className={cn(
                  "text-[24px] font-normal tracking-[-0.03em] leading-none tabular-nums",
                  isDark ? "text-white" : "text-zinc-950",
                )}
              >
                <MarvellaCountUp
                  target={320}
                  suffix="K"
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block text-[8.5px] font-medium tracking-[0.06em] uppercase text-zinc-500 dark:text-zinc-400"
              >
                INFLUENCED PEOPLE
              </motion.span>
            </div>
          </div>
        </div>

        {/* Central Editorial Model Reel (Bottom-anchored on all sizes, slightly enlarged & bottom-cropped) */}
        <div className="pointer-events-none relative mt-auto pt-3 @3xl:pt-0 @3xl:absolute @3xl:bottom-0 @3xl:left-1/2 @3xl:-translate-x-1/2 z-10 flex justify-center">
          <div
            className={cn(
              "relative overflow-hidden",
              "h-[325px] @md:h-[395px] @3xl:h-[495px] @5xl:h-[545px]",
              "w-[285px] @md:w-[355px] @3xl:w-[440px] @5xl:w-[490px]",
            )}
          >
            {MARVELLA_MODEL_IMAGES.map((src, idx) => (
              <img
                key={`${idx}-${src}`}
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={src}
                alt={idx === 0 ? "Marvella streetwear fashion model" : ""}
                aria-hidden={idx !== 0}
                loading="eager"
                decoding="sync"
                style={{ opacity: idx === 0 ? 1 : 0 }}
                className="absolute inset-0 h-full w-full object-contain object-bottom scale-[1.15] translate-y-[11%]"
              />
            ))}
          </div>
        </div>

        {/* Mobile & md Bottom-Left // FASHION & [©2026] (< @3xl) */}
        <div className="@3xl:hidden absolute bottom-5 left-5 @md:left-8 z-20 flex flex-col gap-1.5">
          <span className="text-[9.5px] font-medium tracking-[0.06em] uppercase text-zinc-500 dark:text-zinc-400">
            {"// FASHION"}
          </span>
          <div className="flex items-center gap-2">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center center" }}
              className="inline-block text-[9.5px] font-medium text-zinc-500 dark:text-zinc-400"
            >
              [©2026]
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center center" }}
              className="inline-flex"
            >
              <OrangeStarburstGlyph className="h-4 w-4 text-[var(--primary)]" />
            </motion.span>
          </div>
        </div>

        {/* Floating Chamfered [CHECK] CTA Card */}
        <motion.button
          type="button"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Check collection"
          style={{
            transformOrigin: "center center",
            clipPath:
              "polygon(22% 0, 100% 0, 100% 78%, 78% 100%, 0 100%, 0 22%)",
          }}
          className={cn(
            "group absolute right-5 @md:right-8 @3xl:right-[32%] @4xl:right-[33%] bottom-5 @3xl:bottom-12 z-30",
            "h-[62px] w-[62px] @2xl:h-[74px] @2xl:w-[74px] @4xl:h-[82px] @4xl:w-[82px] flex flex-col items-center justify-center gap-1",
            "shadow-[0_14px_32px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1 cursor-pointer",
            isDark ? "bg-zinc-900 text-white" : "bg-white text-zinc-950",
          )}
        >
          <ArrowUpRight className="h-4 w-4 @2xl:h-5 @2xl:w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="text-[8px] @2xl:text-[8.5px] font-medium tracking-[0.06em] uppercase opacity-75">
            [CHECK]
          </span>
        </motion.button>

        {/* Desktop Lower Left & Right Editorial Metadata + Copy (@3xl+) */}
        <div className="hidden @3xl:flex relative z-20 mt-auto flex-row items-end justify-between gap-4 pt-3">
          {/* Left Column: Avatar Stack + Orange +, [©2026], Orange Starburst, Editorial Copy */}
          <div className="flex flex-col gap-12 w-[29%] max-w-[270px]">
            <div className="flex items-center -space-x-2 pl-14">
              {MARVELLA_AVATARS.map((avatar) => (
                <img
                  key={avatar.name}
                  src={avatar.src}
                  alt={avatar.name}
                  className={cn(
                    "h-8 w-8 rounded-full object-cover ring-2",
                    isDark ? "ring-[#0D0D0D]" : "ring-[#F3F3F1]",
                  )}
                />
              ))}
              <button
                type="button"
                aria-label="Quick add"
                className={cn(
                  "relative z-10 h-8 w-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center ring-2 shadow-sm hover:scale-105 transition-transform cursor-pointer",
                  isDark ? "ring-[#0D0D0D]" : "ring-[#F3F3F1]",
                )}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between pl-2 pr-2">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "center center" }}
                className="inline-block text-[10px] font-medium tracking-wide text-zinc-500 dark:text-zinc-400"
              >
                [©2026]
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.68 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "center center" }}
                className="inline-flex"
              >
                <OrangeStarburstGlyph className="h-5 w-5 text-[var(--primary)]" />
              </motion.span>
            </div>

            <p className="m-0 ml-12 max-w-[205px] text-[10.5px] leading-[1.5] text-zinc-700 dark:text-zinc-300">
              {[
                "From everyday essentials to statement",
                "pieces, our curated collection is",
                "designed to celebrate your style,",
                "wherever life takes you.",
              ].map((line, idx) => (
                <span key={line} className="block">
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { y: 36, opacity: 0 }
                    }
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 1.85,
                      delay: 0.35 + idx * 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </p>
          </div>

          {/* Right Column: // FASHION, 320K INFLUENCED PEOPLE, Bottom Caption */}
          <div className="flex flex-col items-end gap-12 w-[27%]">
            <div className="flex flex-col w-full items-start pl-3 @4xl:pl-4">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -54, scale: 0.78 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  duration: 1.65,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="inline-block text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-500 dark:text-zinc-400 self-end mb-2 pr-10"
              >
                {"// FASHION"}
              </motion.span>
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -54, scale: 0.78 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  duration: 1.65,
                  delay: 0.42,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className={cn(
                  "text-[34px] font-normal tracking-[-0.03em] leading-none tabular-nums",
                  isDark ? "text-white" : "text-zinc-950",
                )}
              >
                <MarvellaCountUp
                  target={320}
                  suffix="K"
                  prefersReducedMotion={prefersReducedMotion}
                />
              </motion.div>
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -54, scale: 0.78 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  duration: 1.65,
                  delay: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="inline-block text-[9px] font-medium tracking-[0.06em] uppercase text-zinc-500 dark:text-zinc-400 mt-1 text-left"
              >
                INFLUENCED PEOPLE
              </motion.span>
            </div>

            <p className="m-0 text-[11px] leading-[1.45] text-zinc-700 dark:text-zinc-300 text-left max-w-[165px]">
              {[
                "Step into effortless",
                "elegance with Marvella",
              ].map((line, idx) => (
                <span key={line} className="block">
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { y: 36, opacity: 0 }
                    }
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 1.85,
                      delay: 0.35 + idx * 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </p>
          </div>
        </div>
        </div>
      </div>
      </div>

      {/* Ultra-slow Infinite Right-to-Left Partner Logo Marquee */}
      <MarvellaPartnerMarquee
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Moments & Interactive Categories Showcase */}
      <MarvellaMomentsAndCategoriesSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Editorial Testimonial & Brand Statement */}
      <MarvellaTestimonialSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Editorial Lookbook Carousel */}
      <MarvellaLookbookCarouselSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Brand Ribbon Marquee with Rotating Stars & Diagonal Sheen */}
      <MarvellaBrandRibbonMarquee
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Editorial Collections Showcase */}
      <MarvellaCollectionsSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Editorial Black Footer with In-View Left-to-Right Marquee */}
      <MarvellaFooter prefersReducedMotion={prefersReducedMotion} />
    </motion.div>
  );
}

const MARVELLA_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <MarvellaHeroPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function MarvellaTemplateView() {
  return (
    <TemplatePage
      category="Fashion & Editorial"
      tier="Free"
      isNew
      title="Marvella"
      description="An editorial fashion and streetwear hero template built on a 4-column dashed architectural grid with oversized background typography, layered studio portrait, orange micro-accents, and a chamfered [CHECK] CTA."
      demoDomain="https://marvella.avaraui.com"
      defaultPrimaryColor="#F97316"
      defaultFont={{
        className: cn(inter.className, dmSans.className),
        fontFamily: inter.style.fontFamily,
        headingFontFamily: dmSans.style.fontFamily,
      }}
      pages={MARVELLA_PAGES}
      whatYouGet={{
        description:
          "The full source code of the Marvella hero template in the preview, built as a clean Next.js project you can customize and deploy.",
        techStack: [
          { name: "Next.js", version: "16", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "v4", iconKey: "tailwind" },
          { name: "TypeScript", iconKey: "typescript" },
          { name: "Motion", iconKey: "motion" },
          { name: "MDX", iconKey: "mdx" },
        ],
        features: [
          "4-column dashed architectural grid with Swiss editorial spacing",
          "Top bar with contact info, centered marvella. wordmark, and circular social icons",
          "Oversized layered background display typography behind a studio portrait",
          "Orange circular + and starburst micro-accents with 320K social proof metric",
          "Floating chamfered-corner [CHECK] action card in light and dark themes",
        ],
      }}
      pagesOverview={{
        subtitle:
          "A high-fashion editorial hero layout designed for both light and dark themes.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#header",
            title: "Editorial Top Bar",
            description:
              "Contact details on the left, lowercase marvella. wordmark in the center, and circular social links on the right.",
          },
          {
            id: "home",
            number: "02",
            path: "/#hero",
            title: "Layered Portrait & Typography",
            description:
              "Oversized tight-tracked display headline layered behind a studio streetwear portrait.",
          },
          {
            id: "home",
            number: "03",
            path: "/#highlights",
            title: "Metrics & Chamfered CTA",
            description:
              "Orange micro-accents, 320K influenced people stat, and floating corner-cut [CHECK] action card.",
          },
        ],
      }}
      pricingSection={{
        subtitle:
          "Both are one payment, with every update to this template included.",
        options: [
          {
            label: "This template",
            badge: "Single license",
            price: "$80",
            description:
              "The Marvella template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 16 & React 19 source code",
              "Editorial dashed-grid hero in light & dark themes",
              "Commercial license for unlimited projects",
              "Lifetime updates for this template",
            ],
            ctaLabel: "Buy for $80",
          },
          {
            label: "All Access",
            badge: "Best value",
            price: "$120",
            description:
              "This template, every template to come, and every Pro block and component.",
            features: [
              "Everything in This template",
              "Every future website template included",
              "All Pro UI components & marketing blocks",
              "Priority support & early-access drops",
              "Unlimited commercial & client projects",
            ],
            ctaLabel: "Get All Access",
            featured: true,
          },
        ],
      }}
      afterYouBuy={{
        subtitle:
          "You're taken to your downloads right after checkout. Come back any time with the email you bought with.",
        steps: [
          "Download the zip and unpack it.",
          "Install and start it (Node.js 20.9 or newer).",
          <span key="step-3">
            Customize your brand in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              lib/site.ts
            </code>{" "}
            and copy in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              content/
            </code>
            .
          </span>,
        ],
        terminalCommand: "npm install\nnpm run dev",
      }}
    />
  );
}
