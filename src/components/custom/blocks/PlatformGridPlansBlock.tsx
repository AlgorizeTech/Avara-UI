"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Check, ChevronRight } from "lucide-react";
import {
  ChartNoAxesColumnIcon,
  CoinsIcon,
  CopyCheckIcon,
  GlobeIcon,
  HeartIcon,
  MailIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";
import { LoopingAnimatedIcon, RadarIconBadge, m, useIsDark, useReducedMotion } from "@/components/custom/ui/platform-grid-kit";

export type PlatformGridPlansProps = React.HTMLAttributes<HTMLDivElement>;

export function PlatformGridPlans({ className, ...props }: PlatformGridPlansProps) {
  const [rootRef, isDark] = useIsDark();
  const prefersReducedMotion = useReducedMotion();
  const [hoveredSegBar, setHoveredSegBar] = useState<number | null>(null);
  const [hoveredAvgBar, setHoveredAvgBar] = useState<number | null>(null);
  const [mgmtStep, setMgmtStep] = useState(0);
  const selectedMgmtOption = ([0, 1, 2, 1] as const)[mgmtStep % 4];
  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => setMgmtStep((prev) => (prev + 1) % 4), 1600);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);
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
      <section className="mx-auto max-w-[560px] @4xl:max-w-5xl pt-16 pb-14">
        {/* Centered Header */}
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
          }
          className="text-center"
        >
          <h3 className="text-2xl @sm:text-[34px] font-semibold tracking-tight leading-[1.16]">
            One Platform
            <br />
            Built to Scale
          </h3>
          <p
            className={cn(
              "mx-auto mt-3 max-w-md text-[11.5px] @sm:text-[12.5px] leading-relaxed",
              isDark ? "text-zinc-500" : "text-[#ACACAC]",
            )}
          >
            At <span className="font-medium text-primary">Avara</span>, we build
            flexible workflows tailored to how modern product and ops teams
            actually work.
          </p>
        </m.div>

        {/* Asymmetric 2-Column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 @4xl:grid-cols-2 gap-4 @sm:gap-5 items-stretch">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-4 @sm:gap-5">
            {/* Card 1: Flexible Workspaces */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "rounded-3xl p-5 @sm:p-6 overflow-hidden",
                isDark ? "bg-white/[0.04]" : "bg-[#F8F8F8]",
              )}
            >
              {/* Brand Icon Badge */}
              <RadarIconBadge
                isDark={isDark}
                prefersReducedMotion={prefersReducedMotion}
                delay={0}
                variant="radio"
              />

              <h4 className="mt-4 text-[17px] @sm:text-[19px] font-semibold tracking-tight">
                Flexible Workspaces
              </h4>
              <p
                className={cn(
                  "mt-2 text-[11px] @sm:text-[11.5px] leading-relaxed",
                  isDark ? "text-zinc-500" : "text-[#ACACAC]",
                )}
              >
                Every team ships at a different pace. Pick modular workspaces designed to
                adapt cleanly as your goals evolve.
              </p>

              {/* 4 Stacked Pill Rows */}
              <div className="mt-5 space-y-2.5">
                {[
                  {
                    title: "Guided Onboarding",
                    subtitle: "Set up every team in minutes",
                    bar: "bg-primary",
                  },
                  {
                    title: "Usage Alerts",
                    subtitle: "Know costs before they land",
                    bar: "bg-amber-400",
                  },
                  {
                    title: "Beta Programs",
                    subtitle: "Try releases before rollout",
                    bar: "bg-emerald-500",
                  },
                  {
                    title: "One-click Admin",
                    subtitle: "Manage seats and access fast",
                    bar: "bg-blue-500",
                  },
                ].map((item, idx) => (
                  <m.div
                    key={item.title}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: -16, scale: 0.97 }
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.55,
                            delay: 0.15 + idx * 0.18,
                            ease: [0.16, 1, 0.3, 1],
                          }
                    }
                    className={cn(
                      "group relative flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-shadow duration-200 cursor-pointer",
                      isDark
                        ? "bg-white/[0.05] hover:bg-white/[0.08]"
                        : "bg-white shadow-[0_2px_10px_rgb(0_0_0/0.025)] hover:shadow-[0_6px_18px_rgb(0_0_0/0.05)]",
                    )}
                    style={{ zIndex: 4 - idx }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={cn("w-[3px] h-7 rounded-full shrink-0", item.bar)} />
                      <div className="min-w-0">
                        <p className="text-[11.5px] @sm:text-[12px] font-semibold tracking-tight truncate">
                          {item.title}
                        </p>
                        <p
                          className={cn(
                            "text-[9.5px] @sm:text-[10px] truncate",
                            isDark ? "text-zinc-500" : "text-[#ACACAC]",
                          )}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="size-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5" />
                  </m.div>
                ))}
              </div>
            </m.div>

            {/* Card 3: Live Analytics */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "relative flex-1 flex flex-col rounded-3xl p-5 @sm:p-6 pb-0 @sm:pb-0 overflow-hidden min-h-[260px]",
                isDark ? "bg-white/[0.04]" : "bg-[#F8F8F8]",
              )}
            >
              <div>
                {/* Brand Icon Badge */}
                <RadarIconBadge
                  isDark={isDark}
                  prefersReducedMotion={prefersReducedMotion}
                  delay={0.4}
                  variant="radar"
                />

                <h4 className="mt-4 text-[17px] @sm:text-[19px] font-semibold tracking-tight">
                  Live Analytics
                </h4>
                <p
                  className={cn(
                    "mt-2 text-[11px] @sm:text-[11.5px] leading-relaxed",
                    isDark ? "text-zinc-500" : "text-[#ACACAC]",
                  )}
                >
                  Live event streams and clean audit trails give your team full
                  visibility, faster reporting and sharper decisions across every
                  product.
                </p>
              </div>

              {/* Bottom Tilted Mini-Cards Collage */}
              <div className="relative mt-2 pt-2 -mx-6 flex items-end justify-center gap-2.5 select-none">
                {/* Soft bottom fade */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t to-transparent",
                    isDark
                      ? "from-[#141720] via-[#141720]/70"
                      : "from-[#F8F8F8] via-[#F8F8F8]/70",
                  )}
                />

                {/* 1. Left 80% Donut Card */}
                <div
                  className={cn(
                    "-ml-8 @sm:-ml-6 translate-y-5 w-24 @sm:w-28 shrink-0 rounded-2xl p-3 pb-6 text-center",
                    isDark ? "bg-[#151821]" : "bg-white",
                  )}
                >
                  <div className="relative mx-auto size-12 flex items-center justify-center">
                    <svg viewBox="0 0 48 48" className="size-12 -rotate-90" aria-hidden>
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                        className={isDark ? "text-white/10" : "text-primary/15"}
                      />
                      <m.circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="var(--primary)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 19}
                        initial={
                          prefersReducedMotion
                            ? { strokeDashoffset: 2 * Math.PI * 19 * 0.2 }
                            : { strokeDashoffset: 2 * Math.PI * 19 }
                        }
                        whileInView={{ strokeDashoffset: 2 * Math.PI * 19 * 0.2 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }
                        }
                      />
                    </svg>
                    <span className="absolute text-[10px] font-semibold text-primary">
                      80%
                    </span>
                  </div>
                </div>

                {/* 2. Center-left tilted Weekly Growth Card */}
                <div
                  className={cn(
                    "z-10 translate-y-1 w-32 @sm:w-36 shrink-0 rotate-3 rounded-2xl p-3 pb-4",
                    isDark ? "bg-[#151821]" : "bg-white",
                  )}
                >
                  <div className="flex items-start gap-1.5">
                    <span className="mt-0.5 size-2.5 shrink-0 rounded-full bg-primary" />
                    <div>
                      <span className="block text-[9px] font-semibold leading-tight tracking-tight">
                        Weekly Growth
                      </span>
                      <div className="mt-1 flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-0.5">
                          <span className="size-1 rounded-full bg-primary" />
                          <span
                            className={cn(
                              "h-0.5 w-3.5 rounded-full",
                              isDark ? "bg-white/15" : "bg-zinc-200",
                            )}
                          />
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <span className="size-1 rounded-full bg-primary/35" />
                          <span
                            className={cn(
                              "h-0.5 w-3.5 rounded-full",
                              isDark ? "bg-white/15" : "bg-zinc-200",
                            )}
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    className="relative mt-2 flex items-end justify-between gap-1.5 h-16"
                    onMouseLeave={() => setHoveredSegBar(null)}
                  >
                    {[28, 42, 58, 76, 95].map((h, i) => {
                      const isHovered = hoveredSegBar === i;
                      const isAnyHovered = hoveredSegBar !== null;
                      return (
                        <m.div
                          key={i}
                          onMouseEnter={() => setHoveredSegBar(i)}
                          initial={
                            prefersReducedMotion
                              ? { height: `${h}%` }
                              : { height: "0%" }
                          }
                          whileInView={{ height: `${h}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.65,
                                  delay: 0.2 + i * 0.08,
                                  ease: [0.16, 1, 0.3, 1],
                                }
                          }
                          className={cn(
                            "flex-1 rounded-[4px] cursor-pointer transition-colors duration-200",
                            isAnyHovered
                              ? isHovered
                                ? "bg-primary"
                                : isDark
                                  ? "bg-white/10"
                                  : "bg-zinc-200/80"
                              : i === 4
                                ? "bg-primary/80"
                                : i === 3
                                  ? "bg-primary/55"
                                  : isDark
                                    ? "bg-primary/25"
                                    : "bg-primary/25",
                          )}
                        />
                      );
                    })}
                    {/* Curved coral trendline overlay */}
                    <svg
                      viewBox="0 0 120 60"
                      fill="none"
                      aria-hidden
                      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                    >
                      <path
                        d="M 10 46 Q 48 44, 72 30 T 108 12"
                        stroke="var(--primary)"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                      />
                      <circle cx="108" cy="12" r="2.2" fill="var(--primary)" />
                    </svg>
                  </div>
                </div>

                {/* 3. Center-right Ad Channels Card */}
                <div
                  className={cn(
                    "translate-y-4 w-28 @sm:w-32 shrink-0 rounded-2xl p-2.5 pb-6",
                    isDark ? "bg-[#151821]" : "bg-white",
                  )}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={cn(
                        "flex size-5 items-center justify-center rounded-md",
                        isDark ? "bg-white/10" : "bg-zinc-100/90",
                      )}
                    >
                      <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden>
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
                        "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[7px] font-medium",
                        isDark
                          ? "bg-white/10 text-zinc-200"
                          : "bg-zinc-100/90 text-zinc-700",
                      )}
                    >
                      <span className="flex size-2.5 items-center justify-center rounded-full bg-green-500 text-white">
                        <Check className="size-1.5 stroke-[3]" />
                      </span>
                      Active!
                    </span>
                  </div>
                  <p className="mt-4 text-[12px] @sm:text-[13px] font-medium tracking-tight truncate">
                    Ad Channels
                  </p>
                </div>

                {/* 4. Far-right peek Average Increase Card */}
                <div
                  className={cn(
                    "-mr-6 translate-y-6 hidden @sm:block w-24 shrink-0 rounded-2xl p-2.5 pb-5",
                    isDark ? "bg-[#151821]" : "bg-white",
                  )}
                >
                  <p className="text-[8px] font-semibold truncate">Average Uplift</p>
                  <div className="mt-2 flex items-end gap-1 h-10">
                    <span
                      className={cn(
                        "self-start text-[6.5px] font-medium",
                        isDark ? "text-zinc-400" : "text-zinc-600",
                      )}
                    >
                      30
                    </span>
                    <div
                      className="flex flex-1 items-end gap-1 h-full"
                      onMouseLeave={() => setHoveredAvgBar(null)}
                    >
                    {[40, 70, 55].map((h, i) => {
                      const isHovered = hoveredAvgBar === i;
                      const isAnyHovered = hoveredAvgBar !== null;
                      return (
                        <m.div
                          key={i}
                          onMouseEnter={() => setHoveredAvgBar(i)}
                          initial={
                            prefersReducedMotion
                              ? { height: `${h}%` }
                              : { height: "0%" }
                          }
                          whileInView={{ height: `${h}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.65,
                                  delay: 0.3 + i * 0.09,
                                  ease: [0.16, 1, 0.3, 1],
                                }
                          }
                          className={cn(
                            "flex-1 rounded-t-xs cursor-pointer transition-colors duration-200",
                            isAnyHovered
                              ? isHovered
                                ? "bg-primary"
                                : isDark
                                  ? "bg-white/10"
                                  : "bg-zinc-200/80"
                              : "bg-primary/40",
                          )}
                        />
                      );
                    })}
                    </div>
                  </div>
                </div>
              </div>
            </m.div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-4 @sm:gap-5">
            {/* Card 2: Targeted Reach */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "rounded-3xl p-5 @sm:p-6 overflow-hidden",
                isDark ? "bg-white/[0.04]" : "bg-[#F8F8F8]",
              )}
            >
              {/* Brand Icon Badge */}
              <RadarIconBadge
                isDark={isDark}
                prefersReducedMotion={prefersReducedMotion}
                delay={0.2}
                variant="target"
              />

              <h4 className="mt-4 text-[17px] @sm:text-[19px] font-semibold tracking-tight">
                Targeted Reach
              </h4>
              <p
                className={cn(
                  "mt-2 text-[11px] @sm:text-[11.5px] leading-relaxed",
                  isDark ? "text-zinc-500" : "text-[#ACACAC]",
                )}
              >
                Win attention and stay top-of-mind with precise campaigns powered by{" "}
                <span className="font-medium text-primary">Avara</span>. Standing out
                isn&apos;t about impressions—it&apos;s about lasting recall.
              </p>

              {/* 5 Square Icon Tiles */}
              <div className="mt-5 grid grid-cols-5 gap-2 @sm:gap-2.5">
                {[
                  {
                    key: "globe",
                    icon: GlobeIcon,
                    delay: 0,
                    badge: "+",
                    badgePos: "-bottom-0.5 -right-0.5 rounded-full",
                  },
                  {
                    key: "coins",
                    icon: CoinsIcon,
                    delay: 0.2,
                    badge: "$",
                    badgePos: "-bottom-0.5 -right-0.5 rounded-sm",
                  },
                  {
                    key: "wallet",
                    icon: WalletIcon,
                    delay: 0.4,
                    badge: "+",
                    badgePos: "-bottom-0.5 -left-0.5 rounded-full",
                  },
                  {
                    key: "mail",
                    icon: MailIcon,
                    delay: 0.6,
                    badge: "-",
                    badgePos: "-bottom-0.5 -left-0.5 rounded-full",
                  },
                  {
                    key: "heart",
                    icon: HeartIcon,
                    delay: 0.8,
                    badge: "check",
                    badgePos: "-bottom-0.5 -right-0.5 rounded-full",
                  },
                ].map((tile) => (
                  <div
                    key={tile.key}
                    className={cn(
                      "aspect-square rounded-2xl flex items-center justify-center transition-transform hover:-translate-y-0.5",
                      isDark
                        ? "bg-white/[0.05]"
                        : "bg-white shadow-[0_4px_14px_rgb(0_0_0/0.03)]",
                    )}
                  >
                    <div className="relative flex items-center justify-center">
                      <LoopingAnimatedIcon
                        icon={tile.icon}
                        size={28}
                        duration={2.2}
                        delay={tile.delay}
                        color="color-mix(in oklab, var(--primary) 72%, transparent)"
                        prefersReducedMotion={prefersReducedMotion}
                      />
                      <span
                        className={cn(
                          "absolute flex size-3 items-center justify-center bg-primary text-primary-foreground text-[7.5px] font-bold",
                          tile.badgePos,
                        )}
                      >
                        {tile.badge === "check" ? (
                          <Check className="size-2 stroke-[3]" />
                        ) : (
                          tile.badge
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </m.div>

            {/* Card 4: Team Delivery */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "relative flex-1 flex flex-col rounded-3xl p-5 @sm:p-6 pb-0 @sm:pb-0 overflow-hidden",
                isDark ? "bg-white/[0.04]" : "bg-[#F8F8F8]",
              )}
            >
              <div>
                {/* Brand Icon Badge */}
                <RadarIconBadge
                  isDark={isDark}
                  prefersReducedMotion={prefersReducedMotion}
                  delay={0.6}
                  variant="compass"
                />

                <h4 className="mt-4 text-[17px] @sm:text-[19px] font-semibold tracking-tight">
                  Team Delivery
                </h4>
                <p
                  className={cn(
                    "mt-2 text-[11px] @sm:text-[11.5px] leading-relaxed",
                    isDark ? "text-zinc-500" : "text-[#ACACAC]",
                  )}
                >
                  Keep projects, owners and deadlines aligned in one shared workspace
                  built for calm, focused delivery.
                </p>
              </div>

              {/* Bottom Inner Mockup + Floating Popovers */}
              <div className="relative mt-auto pt-8">
                {/* Main Inner List Card */}
                <div
                  className={cn(
                    "mx-auto w-[92%] rounded-t-2xl p-4 pb-12",
                    isDark ? "bg-[#12151d]" : "bg-white",
                  )}
                >
                  {/* Item 1 */}
                  <div className="pb-3.5 border-b border-current/5">
                    <div className="flex items-center gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <LoopingAnimatedIcon
                          icon={ChartNoAxesColumnIcon}
                          size={11}
                          duration={2.0}
                          delay={0.1}
                          color="var(--primary)"
                          prefersReducedMotion={prefersReducedMotion}
                        />
                      </span>
                      <span className="text-[11.5px] @sm:text-[12px] font-semibold tracking-tight">
                        Roadmaps & OKRs
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 pl-7 text-[8.5px] leading-relaxed max-w-[78%]",
                        isDark ? "text-zinc-500" : "text-[#ACACAC]",
                      )}
                    >
                      Tie every sprint to measurable outcomes that keep your whole
                      organization moving.
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className="py-3.5 border-b border-current/5">
                    <div className="flex items-center gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <LoopingAnimatedIcon
                          icon={CopyCheckIcon}
                          size={11}
                          duration={1.8}
                          delay={0.3}
                          color="var(--primary)"
                          prefersReducedMotion={prefersReducedMotion}
                        />
                      </span>
                      <span className="text-[11.5px] @sm:text-[12px] font-semibold tracking-tight">
                        Capacity Planning
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 pl-7 text-[8.5px] leading-relaxed",
                        isDark ? "text-zinc-500" : "text-[#ACACAC]",
                      )}
                    >
                      Balance headcount, budgets and timelines to deliver key
                      initiatives on schedule.
                    </p>
                  </div>

                  {/* Item 3 (faded) */}
                  <div className="pt-3.5 opacity-60">
                    <p className="pl-7 text-[10.5px] font-semibold tracking-tight">
                      Async Updates
                    </p>
                    <p
                      className={cn(
                        "mt-1 pl-7 text-[8px] leading-relaxed",
                        isDark ? "text-zinc-500" : "text-zinc-400",
                      )}
                    >
                      Keep everyone informed with short updates and shared context.
                    </p>
                  </div>
                </div>

                {/* Top-Right Overlapping Radio Popover */}
                <>
                  <div
                    className={cn(
                      "absolute right-0 top-2 z-10 w-40 @sm:w-44 overflow-hidden rounded-xl p-1.5 space-y-1.5",
                      floatingSurface,
                    )}
                  >
                    {[0, 1, 2].map((idx) => {
                      const selected = selectedMgmtOption === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMgmtStep(idx)}
                          className="relative flex w-full items-center gap-1.5 text-left cursor-pointer"
                        >
                          <span
                            className={cn(
                              "relative flex size-2.5 shrink-0 items-center justify-center rounded-full border transition-colors",
                              selected
                                ? "border-primary"
                                : isDark
                                  ? "border-zinc-600"
                                  : "border-zinc-300",
                            )}
                          >
                            {selected && (
                              <m.span
                                initial={prefersReducedMotion ? false : { scale: 0.4, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute inset-0 flex items-center justify-center rounded-full bg-primary text-primary-foreground"
                              >
                                <Check className="size-1.5 stroke-[3]" />
                              </m.span>
                            )}
                          </span>

                          <div
                            className={cn(
                              "relative z-10 flex flex-1 items-center justify-between gap-1.5 rounded-md px-1.5 py-1 min-w-0 transition-colors",
                              !selected &&
                                (isDark
                                  ? "bg-white/[0.04] hover:bg-white/[0.07]"
                                  : "bg-[#F8F8F8] hover:bg-zinc-100"),
                            )}
                          >
                            {selected && (
                              <m.span
                                initial={prefersReducedMotion ? false : { opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                className={cn(
                                  "absolute inset-0 -z-10 rounded-md",
                                  isDark ? "bg-primary/15" : "bg-primary/10",
                                )}
                              />
                            )}
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                aria-hidden
                                className="w-[2px] h-4 rounded-full bg-primary shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-[7px] font-semibold truncate">
                                  Guided Onboarding
                                </p>
                                <p className="text-[5.5px] text-zinc-400 truncate">
                                  Set up every team in minutes
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="size-2.5 shrink-0 text-zinc-400" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>

                {/* Bottom-Left Overlapping Create Form Popover */}
                <div
                  className={cn(
                    "absolute left-0 bottom-0 z-10 w-44 @sm:w-48 rounded-t-xl p-3 pb-5",
                    isDark
                      ? "bg-[#151821] shadow-[8px_0_18px_-6px_rgba(0,0,0,0.45)]"
                      : "bg-white shadow-[8px_0_18px_-6px_rgba(0,0,0,0.08)]",
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="flex size-4 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <LoopingAnimatedIcon
                        icon={ChartNoAxesColumnIcon}
                        size={9}
                        duration={2.0}
                        delay={0.35}
                        color="var(--primary)"
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    </span>
                    <span className="text-[8px] font-semibold tracking-tight">
                      New Roadmap Goal!
                    </span>
                  </div>
                  <p className="mt-1 text-[5.5px] text-zinc-400 leading-snug">
                    Outline target outcomes and key deliverables.
                  </p>
                  <div
                    className={cn(
                      "mt-1.5 rounded-md border px-2 py-1 text-[6px] text-zinc-400",
                      isDark
                        ? "border-white/10 bg-white/[0.03]"
                        : "border-zinc-200/80 bg-zinc-50/70",
                    )}
                  >
                    Project title
                  </div>
                  <p className="mt-1.5 text-[6px] font-medium">Description</p>
                  <div
                    className={cn(
                      "mt-0.5 h-6 rounded-md border px-2 py-1 text-[5.5px] text-zinc-400",
                      isDark
                        ? "border-white/10 bg-white/[0.03]"
                        : "border-zinc-200/80 bg-zinc-50/70",
                    )}
                  >
                    Describe your goal...
                  </div>
                </div>

                {/* Soft bottom fade */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t to-transparent",
                    isDark
                      ? "from-[#141720] via-[#141720]/70"
                      : "from-[#F8F8F8] via-[#F8F8F8]/70",
                  )}
                />
              </div>
            </m.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PlatformGridPlans;
