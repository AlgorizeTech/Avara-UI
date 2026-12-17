"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, Copy, Flag, MoreVertical, TrendingUp, Wand2 } from "lucide-react";
import { TrendingUpIcon } from "@/components/custom/ui/animated-icons";
import {
  AnimatedEyeIcon,
  AnimatedTransactionalIcon,
  RollingOpensCounter,
  m,
  useIsDark,
  useReducedMotion,
} from "@/components/custom/ui/platform-grid-kit";

export type PlatformGridComposeProps = React.HTMLAttributes<HTMLDivElement>;

export function PlatformGridCompose({ className, ...props }: PlatformGridComposeProps) {
  const [rootRef, isDark] = useIsDark();
  const prefersReducedMotion = useReducedMotion();
  const [subjectIndex, setSubjectIndex] = useState(0);
  const generatedSubjects = [
    "Your launch checklist is ready — go live in 5 minutes",
    "Quick tip: double your weekly engagement with smart triggers",
    "Don't miss your 30-day performance audit report",
  ];
  return (
    <div
      ref={rootRef}
      className={cn(
        "@container relative w-full overflow-x-clip px-4 py-8 @sm:px-6 @lg:px-8 transition-colors duration-300",
        isDark ? "bg-[#0B0D12] text-zinc-100" : "bg-white text-zinc-900",
        className,
      )}
      {...props}
    >
      <section
        className={cn(
          "relative z-10 -mx-4 @sm:-mx-6 @lg:-mx-8 mt-6 @4xl:mt-10 px-4 @sm:px-6 @lg:px-8 py-10 @4xl:py-20 transition-colors",
          isDark ? "bg-white/[0.03]" : "bg-[#F9F9F9]",
        )}
      >
        <div className="mx-auto max-w-md @lg:max-w-xl @4xl:max-w-5xl">
        {/* Top Tag Pill */}
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
          }
          className={cn(
            "inline-flex items-center rounded-full border px-5 py-1 text-[11px] font-medium",
            isDark
              ? "border-white/10 bg-white/[0.05] text-zinc-300"
              : "border-zinc-200/80 bg-white text-zinc-600",
          )}
        >
          Content Studio
        </m.div>

        {/* Heading + Overlapping Action Badges */}
        <div className="mt-4 flex flex-col gap-5 @4xl:flex-row @4xl:items-center @4xl:justify-between">
          <m.h3
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }
            }
            className="text-[26px] @sm:text-[34px] @lg:text-[38px] font-semibold tracking-tight leading-[1.15]"
          >
            Craft messages
            <br />
            <span className={isDark ? "text-zinc-500" : "text-[#C1C1C1]"}>
              that land in minutes.
            </span>
          </m.h3>

          <div className="hidden @4xl:flex items-center -space-x-3.5 self-start @md:self-auto">
            <span
              className={cn(
                "flex size-16 items-center justify-center rounded-full border",
                isDark
                  ? "border-white/10 bg-[#141720] text-primary"
                  : "border-zinc-200/70 bg-white text-primary",
              )}
            >
              <TrendingUpIcon size={24} />
            </span>
            <span className="relative z-10 flex size-16 items-center justify-center rounded-full bg-gradient-to-b from-primary to-[color-mix(in_oklab,var(--primary)_94%,black)] text-white">
              <AnimatedTransactionalIcon
                size={24}
                className="text-white"
              />
            </span>
          </div>
        </div>

        {/* 2-Column Service Cards */}
        <div className="mt-9 grid grid-cols-1 @4xl:grid-cols-2 gap-5 items-stretch">
          {/* Left Card: Create high performing subject line */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "rounded-3xl p-4 @sm:p-5 flex flex-col",
              isDark ? "bg-[#141720]" : "bg-white",
            )}
          >
            <h4 className="text-center text-[25px] @sm:text-[30px] font-semibold tracking-tight">
              Write headlines that get clicked
            </h4>

            <div className="mt-4 flex-1 flex flex-col justify-center">
              {/* Inner AI Generator Card */}
              <div
                className={cn(
                  "rounded-2xl p-4",
                  isDark ? "bg-white/[0.03]" : "bg-[#F9F9F9]",
                )}
              >
                <p
                  className={cn(
                    "text-[11px] font-medium",
                    isDark ? "text-zinc-400" : "text-zinc-600",
                  )}
                >
                  AI Writing Assistant
                </p>

                {/* Launch Sequence Box */}
                <div
                  className={cn(
                    "mt-3 rounded-xl p-3.5",
                    isDark ? "bg-white/[0.04]" : "bg-white",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium">Launch Sequence</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
                      <TrendingUp className="size-3" aria-hidden />
                      <span>+22.4%</span>
                    </span>
                  </div>
                  <div
                    className={cn(
                      "mt-2.5 h-1.5 w-3/4 rounded-full",
                      isDark ? "bg-white/10" : "bg-zinc-100",
                    )}
                  />
                </div>

                {/* Orange CTA Button */}
                <button
                  type="button"
                  onClick={() =>
                    setSubjectIndex((i) => (i + 1) % generatedSubjects.length)
                  }
                  className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[11.5px] font-medium text-white transition-colors hover:bg-primary/90 active:scale-[0.99] cursor-pointer"
                >
                  <Wand2 className="size-3.5" aria-hidden />
                  <span>Suggest New Headline</span>
                </button>

                {/* Pill Tags Row */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "rounded-lg px-2.5 py-1.5 text-[10px] font-medium",
                      isDark
                        ? "bg-white/[0.05] text-zinc-300"
                        : "bg-white text-zinc-700",
                    )}
                  >
                    Boost Clarity
                  </span>
                  {[48, 56, 44].map((w, idx) => (
                    <span
                      key={idx}
                      style={{ width: `${w}px` }}
                      className={cn(
                        "h-6 rounded-lg",
                        isDark ? "bg-white/[0.03]" : "bg-white/80",
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Floating Subject Result Card */}
              <div
                className={cn(
                  "relative z-10 -mt-3 rounded-xl p-3.5",
                  isDark
                    ? "bg-[#181C27] shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                    : "bg-white shadow-[0_12px_28px_rgba(15,23,42,0.06)]",
                )}
              >
                <p className="text-[11.5px] font-medium leading-snug">
                  {generatedSubjects[subjectIndex]}
                </p>

                <div
                  className={cn(
                    "mt-3 flex items-center justify-between border-t pt-2.5 text-[10px]",
                    isDark ? "border-white/[0.07]" : "border-zinc-100",
                  )}
                >
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span className="flex size-3.5 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <CheckCircle2 className="size-2.5" aria-hidden />
                    </span>
                    <span className={isDark ? "text-zinc-200" : "text-zinc-700"}>
                      Approved
                    </span>
                  </span>

                  <div
                    className={cn(
                      "flex items-center gap-2.5",
                      isDark ? "text-zinc-400" : "text-zinc-400",
                    )}
                  >
                    <Copy className="size-3" aria-hidden />
                    <Flag className="size-3" aria-hidden />
                    <MoreVertical className="size-3" aria-hidden />
                  </div>
                </div>
              </div>

              {/* Subtle Faded Bottom Input Hint */}
              <div
                className={cn(
                  "mt-2 mx-4 flex items-center justify-between rounded-lg px-3 py-1.5 text-[9.5px] opacity-45",
                  isDark
                    ? "bg-white/[0.02] text-zinc-400"
                    : "bg-[#F9F9F9] text-zinc-400",
                )}
              >
                <span>+ Insert into Draft</span>
                <div className="flex items-center gap-2">
                  <Flag className="size-2.5" aria-hidden />
                  <MoreVertical className="size-2.5" aria-hidden />
                </div>
              </div>
            </div>
          </m.div>

          {/* Right Card: Connect with your audience */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "relative rounded-3xl p-4 @sm:p-5 overflow-hidden flex flex-col",
              isDark ? "bg-[#141720]" : "bg-white",
            )}
          >
            <h4 className="text-center text-[25px] @sm:text-[30px] font-semibold tracking-tight">
              Collaborate before you publish
            </h4>

            <div className="relative mt-4 flex-1 min-h-[295px]">
              {/* Top-Right Floating Pills: 2,450 Opens & 1.4m+ Members */}
              <div className="flex flex-col items-end gap-2.5 @sm:absolute @sm:right-0 @sm:top-2 @sm:z-10 mb-4 @sm:mb-0">
                <div
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium",
                    isDark
                      ? "bg-[#1B2030] text-zinc-200 shadow-md"
                      : "bg-white text-zinc-800 shadow-[0_4px_16px_rgba(15,23,42,0.04)]",
                  )}
                >
                  <AnimatedEyeIcon
                    size={14}
                    className="text-primary"
                  />
                  <span className="inline-flex items-center gap-1">
                    <RollingOpensCounter
                      start={2450}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                    <span>Views</span>
                  </span>
                </div>

                <div
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-2.5 py-1.5",
                    isDark
                      ? "bg-[#1B2030] shadow-md"
                      : "bg-white shadow-[0_4px_16px_rgba(15,23,42,0.04)]",
                  )}
                >
                  <div className="flex items-center -space-x-1.5">
                    <img
                      src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg"
                      alt="Follower 1"
                      className="size-5 rounded-full object-cover ring-1 ring-white dark:ring-[#141720]"
                    />
                    <img
                      src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg"
                      alt="Follower 2"
                      className="size-5 rounded-full object-cover ring-1 ring-white dark:ring-[#141720]"
                    />
                    <span className="flex size-5 items-center justify-center rounded-full bg-[#8B7CFF] text-[7px] font-semibold text-white ring-1 ring-white dark:ring-[#141720]">
                      16k+
                    </span>
                  </div>
                  <div className="leading-tight pr-1">
                    <p className="text-[9.5px] font-semibold">1.4m+</p>
                    <p
                      className={cn(
                        "text-[8px]",
                        isDark ? "text-zinc-400" : "text-zinc-400",
                      )}
                    >
                      Members
                    </p>
                  </div>
                </div>
              </div>

              {/* Left Back Card: Live Preview + Team Photo */}
              <div
                className={cn(
                  "w-full @sm:w-[58%] rounded-2xl p-3.5",
                  isDark ? "bg-white/[0.03]" : "bg-[#F9F9F9]",
                )}
              >
                <p
                  className={cn(
                    "text-[11px] font-medium",
                    isDark ? "text-zinc-400" : "text-zinc-600",
                  )}
                >
                  Live Preview
                </p>

                <div className="mt-2.5 overflow-hidden rounded-xl">
                  <img
                    src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1795848272/gemini_generated_image_rjovsfrjovsfrjov-1795848268642.jpg"
                    alt="Team collaborating on a launch"
                    className="h-32 w-full object-cover"
                  />
                </div>

                <p className="mt-2.5 text-[12px] font-medium leading-snug">
                  Live notes from your product team
                </p>

                <div className="mt-2 space-y-1.5">
                  <div
                    className={cn(
                      "h-1.5 w-full rounded-full",
                      isDark ? "bg-white/10" : "bg-zinc-200/60",
                    )}
                  />
                  <div
                    className={cn(
                      "h-1.5 w-3/4 rounded-full",
                      isDark ? "bg-white/10" : "bg-zinc-200/60",
                    )}
                  />
                </div>

                <div className="mt-3 flex items-center gap-2 pt-2">
                  <img
                    src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_80,h_80,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg"
                    alt="Nadia Rahman"
                    className="size-4 rounded-full object-cover"
                  />
                  <span
                    className={cn(
                      "text-[9.5px]",
                      isDark ? "text-zinc-400" : "text-zinc-500",
                    )}
                  >
                    Nadia Rahman
                  </span>
                </div>
              </div>

              {/* Overlapping Front-Right Comment Thread Card */}
              <div
                className={cn(
                  "mt-4 @sm:mt-0 @sm:absolute @sm:right-0 @sm:bottom-0 @sm:w-[60%] z-10 rounded-2xl p-3.5",
                  isDark
                    ? "bg-[#181C27] shadow-[0_14px_32px_rgba(0,0,0,0.5)]"
                    : "bg-white shadow-[0_14px_32px_rgba(15,23,42,0.07)]",
                )}
              >
                {/* Comment 1 */}
                <div>
                  <div className="flex items-center gap-2">
                    <img
                      src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_80,h_80,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg"
                      alt="David Chen"
                      className="size-5 rounded-full object-cover"
                    />
                    <span className="text-[11px] font-semibold">David Chen</span>
                  </div>
                  <p
                    className={cn(
                      "mt-1.5 text-[10px] leading-relaxed",
                      isDark ? "text-zinc-300" : "text-zinc-600",
                    )}
                  >
                    <span className="rounded bg-blue-500/15 px-1 py-0.5 font-medium text-blue-600 dark:text-blue-400">
                      @Sarah
                    </span>{" "}
                    the new headline tested 18% higher in this morning's rollout
                  </p>
                  <div
                    className={cn(
                      "mt-1.5 flex items-center gap-3 text-[8.5px] font-medium",
                      isDark ? "text-zinc-400" : "text-zinc-500",
                    )}
                  >
                    <span className="cursor-pointer hover:underline">Like</span>
                    <span className="cursor-pointer hover:underline">Reply</span>
                  </div>
                </div>

                {/* Comment 2 (Faded) */}
                <div
                  className={cn(
                    "mt-3 border-t pt-2.5 opacity-60",
                    isDark ? "border-white/[0.07]" : "border-zinc-100",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_80,h_80,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg"
                      alt="Claire Bennett"
                      className="size-5 rounded-full object-cover"
                    />
                    <span className="text-[10.5px] font-semibold">
                      Claire Bennett
                    </span>
                  </div>
                  <div className="mt-1.5 space-y-1">
                    <div
                      className={cn(
                        "h-1.5 w-full rounded-full",
                        isDark ? "bg-white/10" : "bg-zinc-100",
                      )}
                    />
                    <div
                      className={cn(
                        "h-1.5 w-2/3 rounded-full",
                        isDark ? "bg-white/10" : "bg-zinc-100",
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          </m.div>
        </div>
        </div>
      </section>
    </div>
  );
}

export default PlatformGridCompose;
