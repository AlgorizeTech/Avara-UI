"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, BarChart2 } from "lucide-react";
import { AvatarStack } from "@/components/custom/blocks/AvatarStackBlock";
import { ArrowRightIcon, CheckIcon, ChevronRightIcon, GlobeIcon } from "@/components/custom/ui/animated-icons";
import { FlipCounter, LoopingAnimatedIcon, m, useIsDark, useReducedMotion } from "@/components/custom/ui/platform-grid-kit";

const LIKE_BURST_PARTICLES = [
  { x: 0, y: -18 },
  { x: 16, y: -9 },
  { x: 16, y: 9 },
  { x: 0, y: 18 },
  { x: -16, y: 9 },
  { x: -16, y: -9 },
];

export type PlatformGridGrowthProps = React.HTMLAttributes<HTMLDivElement>;

export function PlatformGridGrowth({ className, ...props }: PlatformGridGrowthProps) {
  const [rootRef, isDark] = useIsDark();
  const prefersReducedMotion = useReducedMotion();
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [customerCount, setCustomerCount] = useState(15823);
  const [likePulse, setLikePulse] = useState(0);
  const triggerLike = () => {
    setCustomerCount((prev) => prev + 1);
    setLikePulse((prev) => prev + 1);
  };
  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => {
      setCustomerCount((prev) => prev + 1);
      setLikePulse((prev) => prev + 1);
    }, 3600);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);
  const formattedCustomerCount = customerCount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const cardSurface = isDark ? "bg-[#141720]" : "bg-[#F8F8F8]";
  const floatingSurface = isDark ? "bg-[#151821] shadow-lg" : "bg-white shadow-[0_8px_24px_rgb(0_0_0/0.04)]";
  return (
    <div
      ref={rootRef}
      className={cn(
        "@container relative w-full overflow-hidden px-4 py-8 @sm:px-6 @lg:px-10 transition-colors duration-300",
        isDark ? "bg-[#0b0d12] text-zinc-100" : "bg-white text-zinc-900 [&_h3]:text-[#242427] [&_h4]:text-[#242427]",
        className,
      )}
      {...props}
    >
{/* 3-Column Bento Grid */}
        <div className="mx-auto grid max-w-[560px] @4xl:max-w-5xl grid-cols-1 @4xl:grid-cols-[minmax(0,3.25fr)_minmax(0,4.75fr)_minmax(0,4fr)] gap-3.5 items-stretch">
          {/* Left Card: Mastering the Art of Digital Marketing */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.85, delay: 0.4, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "rounded-2xl p-5 flex flex-col justify-between min-h-[300px]",
              cardSurface,
            )}
          >
            <div>
              <h4 className="text-[13.5px] font-semibold leading-snug">
                Building Software
                <br />
                for Modern Teams
              </h4>
            </div>

            <m.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.85, rotate: -6 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.85, delay: 0.62, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative my-4 flex h-44 items-center justify-center"
            >
              {/* Subtle radial-faded square grid */}
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_center,black_35%,transparent_72%)]",
                  isDark
                    ? "bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:22px_22px]"
                    : "bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:22px_22px]",
                )}
              />

              {/* Outer animated circular ring */}
              <m.div
                aria-hidden
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotate: 360, scale: [1, 1.03, 1] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotate: { duration: 24, repeat: Infinity, ease: "linear" },
                        scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                      }
                }
                className={cn(
                  "pointer-events-none absolute size-40 rounded-full border",
                  isDark ? "border-white/10" : "border-zinc-300/60",
                )}
              />

              {/* Inner pulsing circular ring */}
              <m.div
                aria-hidden
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.96, 1.04, 0.96], opacity: [0.5, 0.9, 0.5] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                }
                className={cn(
                  "pointer-events-none absolute size-28 rounded-full border",
                  isDark ? "border-primary/20" : "border-primary/35",
                )}
              />

              {/* Outward radiating color ripples in all 4 directions */}
              {!prefersReducedMotion &&
                [0, 1.2, 2.4].map((rippleDelay) => (
                  <m.div
                    key={rippleDelay}
                    aria-hidden
                    initial={{ scale: 0.45, opacity: 0 }}
                    animate={{
                      scale: [0.45, 1.85],
                      opacity: [0, 0.42, 0.18, 0],
                    }}
                    transition={{
                      duration: 3.6,
                      delay: rippleDelay,
                      repeat: Infinity,
                      ease: "easeOut",
                      times: [0, 0.2, 0.65, 1],
                    }}
                    className="pointer-events-none absolute size-32 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_22%,transparent)_0%,color-mix(in_oklab,var(--primary)_8%,transparent)_45%,transparent_72%)] blur-[2px]"
                  />
                ))}

              {/* Soft radial glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute size-24 rounded-full bg-primary/12 blur-xl"
              />

              {/* Floating megaphone image */}
              <m.img
                src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1795520794/002-1795520794090.png"
                alt="Digital marketing illustration"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
                }
                className="relative z-10 w-36 h-36 object-contain rounded-xl"
              />
            </m.div>

            <div>
              <p
                className={cn(
                  "text-[10.5px] leading-relaxed",
                  isDark ? "text-zinc-500" : "text-[#ACACAC]",
                )}
              >
                Playbooks that go beyond surface-level tactics, giving your team a clear edge
                in a crowded market.
              </p>
              {/* See How It Works (Bento): Segmented split-pill with right-to-left #f45d5d sweep, text roll, divider-to-dot morph & diagonal arrow launch */}
              <button
                type="button"
                className={cn(
                  "group relative mt-3.5 inline-flex h-9 items-center gap-3 overflow-hidden rounded-full pl-4 pr-3.5 text-[11.5px] font-medium cursor-pointer transition-colors duration-300 active:scale-95",
                  isDark
                    ? "bg-white text-zinc-950 hover:text-white"
                    : "bg-zinc-950 text-white",
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 origin-right scale-x-0 rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <span className="relative z-10 h-[16px] overflow-hidden flex flex-col leading-[16px]">
                  <span className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    See How It Works
                  </span>
                  <span className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    See How It Works
                  </span>
                </span>
                <span
                  aria-hidden
                  className="relative z-10 flex h-4 w-px items-center justify-center"
                >
                  <span
                    className={cn(
                      "absolute h-4 w-px rounded-full opacity-100 transition-all duration-300 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-0 group-hover:opacity-0 group-hover:duration-200 group-hover:delay-0",
                      isDark ? "bg-zinc-950/30" : "bg-white/40",
                    )}
                  />
                  <span className="h-0 w-px rounded-full bg-white opacity-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-4 group-hover:opacity-100 group-hover:duration-400 group-hover:delay-150" />
                </span>
                <span className="relative z-10 flex size-4 items-center justify-center overflow-hidden">
                  <ArrowRight className="size-3.5 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0" />
                  <ArrowRight className="absolute size-3.5 -rotate-45 -translate-x-4 translate-y-4 opacity-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </button>
            </div>
          </m.div>

          {/* Center Card: Portrait + Floating Growth / Ads / Views Badges */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "relative rounded-2xl overflow-hidden min-h-[400px] @sm:min-h-[420px] @4xl:min-h-[420px] flex items-end justify-center",
              cardSurface,
            )}
          >
            {/* Studio Portrait */}
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1795613111/veloce-person-removebg-preview-1795613109297.png"
              alt="Digital marketer peeking over a book"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-[5] h-[86%] w-auto max-w-none object-contain object-bottom"
            />

            {/* Top-left Pill: Let's Growth! */}
            <m.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, x: -16, y: -10 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium",
                floatingSurface,
              )}
            >
              <LoopingAnimatedIcon
                icon={GlobeIcon}
                size={14}
                duration={2.2}
                delay={0.2}
                color={isDark ? "#d4d4d8" : "#52525b"}
                prefersReducedMotion={prefersReducedMotion}
              />
              <span>Grow Faster!</span>
            </m.div>

            {/* Top-right Mini Chart Card: Weekly Growth */}
            <m.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, x: 16, y: -10 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.78, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "flex absolute right-2.5 @sm:right-3.5 top-2.5 @sm:top-3.5 z-[2] flex-col rounded-2xl p-2.5 @sm:p-3 w-36 @sm:w-44",
                floatingSurface,
              )}
            >
              <div className="flex items-start gap-2 pr-6 @sm:pr-8">
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full",
                    isDark ? "bg-primary/15" : "bg-primary/10",
                  )}
                >
                  <BarChart2 className="size-3 text-primary" />
                </span>
                <div className="min-w-0">
                  <span
                    className={cn(
                      "block text-[10px] font-medium leading-tight",
                      isDark ? "text-zinc-100" : "text-zinc-900",
                    )}
                  >
                    Weekly Growth
                  </span>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1">
                      <span className="size-1.5 rounded-full bg-primary/80" />
                      <span
                        className={cn(
                          "h-1 w-4 rounded-full",
                          isDark ? "bg-white/15" : "bg-zinc-200",
                        )}
                      />
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          isDark ? "bg-primary/25" : "bg-primary/20",
                        )}
                      />
                      <span
                        className={cn(
                          "h-1 w-4 rounded-full",
                          isDark ? "bg-white/15" : "bg-zinc-200",
                        )}
                      />
                    </span>
                  </div>
                </div>
              </div>

              <div
                onMouseLeave={() => setHoveredBar(null)}
                className="relative mt-2 flex items-end justify-between gap-1.5 h-20"
              >
                {[
                  { h: 24, cls: "bg-primary/15" },
                  { h: 40, cls: "bg-primary/25" },
                  { h: 56, cls: "bg-primary/35" },
                  { h: 74, cls: "bg-primary/50" },
                  { h: 96, cls: "bg-primary/70" },
                ].map((bar, idx) => {
                  const isDimmed = hoveredBar !== null && hoveredBar !== idx;
                  const isHovered = hoveredBar === idx;
                  return (
                    <m.div
                      key={idx}
                      onMouseEnter={() => setHoveredBar(idx)}
                      initial={
                        prefersReducedMotion
                          ? { height: `${bar.h}%` }
                          : { height: "0%" }
                      }
                      animate={{ height: `${bar.h}%` }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.75,
                              delay: 0.85 + idx * 0.12,
                              ease: [0.16, 1, 0.3, 1],
                            }
                      }
                      className={cn(
                        "flex-1 rounded-md cursor-pointer transition-colors duration-150",
                        isDimmed
                          ? isDark
                            ? "bg-white/15"
                            : "bg-zinc-200"
                          : isHovered
                            ? "bg-primary"
                            : bar.cls,
                      )}
                    />
                  );
                })}

                {/* Curved red trendline overlay */}
                <svg
                  viewBox="0 0 150 72"
                  fill="none"
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <defs>
                    <filter
                      id="segmentation-curve-shadow"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="160%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="4"
                        stdDeviation="2.5"
                        floodColor="var(--primary)"
                        floodOpacity="0.28"
                      />
                    </filter>
                  </defs>
                  <m.path
                    d="M 42 52 C 62 34, 88 46, 108 38 C 122 33, 130 24, 136 16"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    filter="url(#segmentation-curve-shadow)"
                    initial={
                      prefersReducedMotion
                        ? { pathLength: 1 }
                        : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.9, delay: 1.15, ease: [0.16, 1, 0.3, 1] }
                    }
                  />
                  <circle cx="42" cy="52" r="2" fill="var(--primary)" />
                  <circle cx="136" cy="16" r="3.6" fill="var(--primary)" />
                </svg>
              </div>
            </m.div>

            {/* Bottom-left Card: Ad Channels */}
            <m.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, x: -14, y: 12 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.84, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "absolute left-3.5 bottom-24 @sm:bottom-36 z-10 rounded-2xl p-3 w-36 @sm:w-40",
                floatingSurface,
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-lg",
                    isDark ? "bg-white/10" : "bg-zinc-100/90",
                  )}
                >
                  <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-medium",
                    isDark
                      ? "bg-white/10 text-zinc-200"
                      : "bg-zinc-100/90 text-zinc-700",
                  )}
                >
                  <span className="flex size-3.5 items-center justify-center rounded-full bg-green-500 text-white">
                    <LoopingAnimatedIcon
                      icon={CheckIcon}
                      size={9}
                      duration={1.8}
                      delay={0.35}
                      color="#ffffff"
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </span>
                  Active!
                </span>
              </div>
              <p className="mt-5 text-[15px] font-medium leading-tight tracking-tight">
                Ad Channels
              </p>
              <p className="mt-1 text-[10px] leading-none">
                <span
                  className={cn(
                    "font-semibold",
                    isDark ? "text-white" : "text-zinc-900",
                  )}
                >
                  4.9
                </span>
                <span className={isDark ? "text-zinc-500" : "text-[#ACACAC]"}>
                  /5 Client Rating
                </span>
              </p>
            </m.div>

            {/* Bottom-right Pill: 4,820 Sign-ups */}
            <m.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, x: 14, y: 12 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.92, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "absolute right-5 @sm:right-8 bottom-6 @sm:bottom-8 z-10 flex items-center gap-2.5 rounded-full p-1.5 pr-4",
                floatingSurface,
              )}
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <LoopingAnimatedIcon
                  icon={ArrowRightIcon}
                  size={14}
                  duration={1.8}
                  delay={0.5}
                  color="#ffffff"
                  prefersReducedMotion={prefersReducedMotion}
                />
              </span>
              <div>
                <p className="text-[11px] font-medium leading-none">4,820 Sign-ups</p>
                <div className="mt-1.5 flex items-center gap-1">
                  <div
                    className={cn(
                      "h-1.5 w-10 rounded-full",
                      isDark ? "bg-white/15" : "bg-zinc-200",
                    )}
                  />
                  <div
                    className={cn(
                      "h-1.5 w-4 rounded-full",
                      isDark ? "bg-white/15" : "bg-zinc-200",
                    )}
                  />
                </div>
              </div>
            </m.div>
          </m.div>

          {/* Right Column: 2 Stacked Cards */}
          <div className="flex flex-col gap-3.5">
            {/* Top Card: Happy Teams */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn("rounded-2xl p-5 flex-1 flex flex-col justify-between", cardSurface)}
            >
              <h4 className="text-[13.5px] font-semibold">Happy Teams</h4>

              <div className="my-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <m.button
                    type="button"
                    onClick={triggerLike}
                    aria-label="Like"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                    className={cn(
                      "relative flex size-8 items-center justify-center rounded-full shrink-0 cursor-pointer transition-colors",
                      isDark
                        ? "bg-white/10 hover:bg-white/15"
                        : "bg-[#EFEFEF] hover:bg-[#E7E7E7]",
                    )}
                  >
                    {likePulse > 0 && !prefersReducedMotion && (
                      <>
                        <m.span
                          key={`ring-${likePulse}`}
                          initial={{ scale: 0.7, opacity: 0.7 }}
                          animate={{ scale: 1.65, opacity: 0 }}
                          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none absolute inset-0 rounded-full border border-primary/60"
                        />
                        {LIKE_BURST_PARTICLES.map((particle, idx) => (
                          <m.span
                            key={`dot-${likePulse}-${idx}`}
                            initial={{ x: 0, y: 0, scale: 0.5, opacity: 0.95 }}
                            animate={{
                              x: particle.x,
                              y: particle.y,
                              scale: 0,
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.9,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="pointer-events-none absolute size-1 rounded-full bg-primary"
                          />
                        ))}
                      </>
                    )}
                    <m.svg
                      key={`heart-${likePulse}`}
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={false}
                      animate={
                        likePulse > 0 && !prefersReducedMotion
                          ? {
                              scale: [1, 0.78, 1.32, 0.94, 1.06, 1],
                              rotate: [0, -10, 8, -3, 0],
                            }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={{
                        duration: 0.95,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative z-10"
                    >
                      <m.path
                        d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
                        fill="var(--primary)"
                        initial={{ fillOpacity: 0 }}
                        animate={
                          likePulse > 0 && !prefersReducedMotion
                            ? { fillOpacity: [0, 1, 1, 0.85, 0] }
                            : { fillOpacity: 0 }
                        }
                        transition={{
                          duration: 1.2,
                          times: [0, 0.18, 0.55, 0.8, 1],
                          ease: "easeOut",
                        }}
                      />
                    </m.svg>
                  </m.button>
                  <FlipCounter
                    value={formattedCustomerCount}
                    className="text-2xl font-semibold tracking-tight"
                  />
                </div>

                <AvatarStack
                  avatars={[
                    {
                      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
                      alt: "Ana",
                    },
                    {
                      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
                      alt: "Tom",
                    },
                    {
                      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
                      alt: "Mara",
                    },
                  ]}
                  variant="zoom"
                  type="tooltip-arrow"
                  size="sm"
                  className="m-0 p-0"
                  ringClassName={isDark ? "ring-[#151821]" : "ring-[#F8F8F8]"}
                />
              </div>

              <p
                className={cn(
                  "text-[10.5px] leading-relaxed",
                  isDark ? "text-zinc-500" : "text-[#ACACAC]",
                )}
              >
                Our focused systems help ambitious teams stand out and convert
                in crowded markets.
              </p>
            </m.div>

            {/* Bottom Card: Built for Fast-Moving Teams */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.85, delay: 0.66, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn("rounded-2xl p-5 flex-1 flex flex-col justify-between", cardSurface)}
            >
              <div>
                <h4 className="text-[13.5px] font-semibold">
                  Built for Fast-Moving Teams
                </h4>
                <p
                  className={cn(
                    "mt-1.5 text-[10.5px] leading-relaxed",
                    isDark ? "text-zinc-500" : "text-[#ACACAC]",
                  )}
                >
                  Speed, clarity and smart automation come together to power every release
                  your team ships
                </p>
              </div>

              <div
                className={cn(
                  "mt-4 flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5",
                  isDark ? "bg-white/[0.06]" : "bg-white shadow-xs",
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden
                    className="w-[3px] h-7 rounded-full bg-primary shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold truncate">
                      Shared Workspace
                    </p>
                    <p
                      className={cn(
                        "text-[9.5px] truncate",
                        isDark ? "text-zinc-500" : "text-[#ACACAC]",
                      )}
                    >
                      32 Members Online
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <div className="flex -space-x-2">
                    {[
                      {
                        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
                        alt: "Leo Silva",
                      },
                      {
                        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
                        alt: "June Carter",
                      },
                      {
                        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg",
                        alt: "Sam Wilson",
                      },
                    ].map((avatar, i) => (
                      <img
                        key={i}
                        src={avatar.src}
                        alt={avatar.alt}
                        className={cn(
                          "size-7 rounded-full object-cover ring-2",
                          isDark ? "ring-[#151821]" : "ring-white",
                        )}
                      />
                    ))}
                  </div>
                  <LoopingAnimatedIcon
                    icon={ChevronRightIcon}
                    size={14}
                    duration={1.8}
                    delay={0.4}
                    color="#a1a1aa"
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
              </div>
            </m.div>
          </div>
        </div>
    </div>
  );
}

export default PlatformGridGrowth;
