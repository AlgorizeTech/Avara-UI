"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Plus, X } from "lucide-react";
import { DataMaps, type DataPoint } from "@/components/custom/blocks/DataMapsBlock";
import { MonitorIcon, SmartphoneIcon, UsersIcon, PlusIcon, MoreHorizontalIcon } from "@/components/custom/ui/animated-icons";
import { AnimatedCounter, LoopingAnimatedIcon, m, useIsDark, useReducedMotion } from "@/components/custom/ui/platform-grid-kit";

const MAP_DATA: DataPoint[] = [
  {
    id: "USA",
    name: "United States",
    flag: "🇺🇸",
    active: 11.2,
    activeTrend: "up",
    new: 0.5,
    newTrend: "up",
    color: "var(--primary)",
  },
  {
    id: "BRA",
    name: "Brazil",
    flag: "🇧🇷",
    active: 5.1,
    activeTrend: "up",
    new: 0.2,
    newTrend: "down",
    color: "var(--primary)",
  },
  {
    id: "GBR",
    name: "United Kingdom",
    flag: "🇬🇧",
    active: 2.8,
    activeTrend: "up",
    new: 0.05,
    newTrend: "up",
    color: "var(--primary)",
  },
  {
    id: "DEU",
    name: "Germany",
    flag: "🇩🇪",
    active: 3.4,
    activeTrend: "up",
    new: 0.1,
    newTrend: "up",
    color: "var(--primary)",
  },
  {
    id: "IND",
    name: "India",
    flag: "🇮🇳",
    active: 8.4,
    activeTrend: "up",
    new: 0.3,
    newTrend: "up",
    color: "var(--primary)",
  },
  {
    id: "CHN",
    name: "China",
    flag: "🇨🇳",
    active: 13.7,
    activeTrend: "up",
    new: 0.1,
    newTrend: "down",
    color: "var(--primary)",
  },
];
const MAP_CENTER: [number, number] = [12, 5];

const DotMap = React.memo(function DotMap() {
  const [readyId, setReadyId] = useState<string | null>(null);
  useEffect(() => {
    setReadyId(`platform-grid-map-${Math.random().toString(36).slice(2, 9)}`);
    return () => setReadyId(null);
  }, []);
  if (!readyId) return <div className="h-full w-full" />;
  return (
    <DataMaps
      key={readyId}
      mapId={readyId}
      variant="dots"
      dataPoints={MAP_DATA}
      zoom={1}
      minZoom={0}
      center={MAP_CENTER}
      zoomable={false}
      scrollWheelZoom={false}
      highlightColor="var(--primary)"
      className="h-full w-full min-h-0 sm:min-h-0"
    />
  );
});

export type PlatformGridSegmentsProps = React.HTMLAttributes<HTMLDivElement>;

export function PlatformGridSegments({ className, ...props }: PlatformGridSegmentsProps) {
  const [rootRef, isDark] = useIsDark();
  const prefersReducedMotion = useReducedMotion();
  const [targetName, setTargetName] = useState("Q3 Launch");
  const [customerTypes, setCustomerTypes] = useState(["Startups", "Agencies", "Retail", "Fintech"]);
  const [audienceReachStep, setAudienceReachStep] = useState(5);
  const [animatedReachStep, setAnimatedReachStep] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion) {
      setAnimatedReachStep(audienceReachStep);
      return;
    }
    let step = 0;
    let direction: 1 | -1 = 1;
    let pauseTicks = 0;
    setAnimatedReachStep(0);
    const id = setInterval(() => {
      if (pauseTicks > 0) {
        pauseTicks -= 1;
        return;
      }
      step += direction;
      if (step >= audienceReachStep) {
        step = audienceReachStep;
        direction = -1;
        pauseTicks = 5;
      } else if (step <= 0) {
        step = 0;
        direction = 1;
        pauseTicks = 2;
      }
      setAnimatedReachStep(step);
    }, 450);
    return () => clearInterval(id);
  }, [audienceReachStep, prefersReducedMotion]);
  const displayReachStep = prefersReducedMotion ? audienceReachStep : animatedReachStep;
  const extraCustomerTypes = ["Media", "Health", "Education", "Travel"];
  const handleAddCustomerType = () => {
    const next = extraCustomerTypes.find((t) => !customerTypes.includes(t));
    if (next) setCustomerTypes((prev) => [...prev, next]);
  };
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
      <section className="relative z-10 mx-auto max-w-md @lg:max-w-xl @4xl:max-w-5xl pt-8 @4xl:pt-16 pb-4 @4xl:pb-6">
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
          className="inline-flex items-center rounded-full border border-zinc-200/80 bg-white px-5 py-1 text-[11px] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
        >
          Platform Overview
        </m.div>

        {/* Heading + Right Subtitle */}
        <div className="mt-4 flex flex-col gap-4 @lg:flex-row @lg:items-end @lg:justify-between">
          <m.h3
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }
            }
            className="text-[26px] @sm:text-[30px] @4xl:text-[38px] font-semibold tracking-tight leading-[1.14]"
          >
            Reach every{" "}
            <span className={isDark ? "text-zinc-500" : "text-zinc-400"}>
              market
            </span>
            <br />
            <span className={isDark ? "text-zinc-500" : "text-zinc-400"}>
              without
            </span>{" "}
            extra headcount.
          </m.h3>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "max-w-[260px] text-[11.5px] @sm:text-[12px] leading-relaxed",
              isDark ? "text-zinc-400" : "text-zinc-500",
            )}
          >
            Launch localized campaigns from live account activity and smart audience rules.
          </m.p>
        </div>

        {/* Bento Container */}
        <div
          className={cn(
            "mt-8 rounded-3xl p-4 @sm:p-6 transition-colors",
            isDark ? "bg-white/[0.04]" : "bg-[#F5F5F5]",
          )}
        >
          <div className="grid grid-cols-1 @4xl:grid-cols-12 gap-4 @sm:gap-5 items-stretch">
            {/* Left Card: Audience + World Map */}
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
                "@4xl:col-span-5 rounded-2xl p-5 flex flex-col justify-between",
                isDark ? "bg-[#141720]" : "bg-white",
              )}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-[15px] font-semibold tracking-tight">
                      Active Accounts
                    </h4>
                    <p
                      className={cn(
                        "mt-0.5 text-[10.5px]",
                        isDark ? "text-zinc-400" : "text-zinc-400",
                      )}
                    >
                      Updated 5 minutes ago
                    </p>
                  </div>

                  <button
                    type="button"
                    className="inline-flex h-8 items-center justify-center rounded-full bg-gradient-to-b from-primary to-[color-mix(in_oklab,var(--primary)_94%,black)] px-4 text-[11px] font-medium text-white transition-colors hover:to-[color-mix(in_oklab,var(--primary)_88%,black)] cursor-pointer"
                  >
                    Open Report
                  </button>
                </div>

                {/* Big Metric + Country Pill */}
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[28px] @sm:text-[32px] font-semibold tracking-tight leading-none">
                    <AnimatedCounter
                      target={28450}
                      useLocale
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium",
                      isDark
                        ? "bg-white/[0.07] text-zinc-200"
                        : "bg-zinc-100 text-zinc-700",
                    )}
                  >
                    <span className="flex size-3.5 items-center justify-center rounded-full bg-[#E11D48] text-[7px] font-bold text-white">
                      ★
                    </span>
                    <span>United States</span>
                  </span>
                </div>

                {/* Device Breakdown Rows */}
                <div
                  className={cn(
                    "mt-5 divide-y border-t",
                    isDark
                      ? "divide-white/[0.07] border-white/[0.07]"
                      : "divide-zinc-100 border-zinc-100",
                  )}
                >
                  {[
                    {
                      icon: (
                        <MonitorIcon size={15} />
                      ),
                      iconClassName: "text-emerald-500",
                      label: "Desktop",
                      amount: 18920,
                      deltaPrefix: "+",
                      delta: 8.4,
                      positive: true,
                    },
                    {
                      icon: (
                        <SmartphoneIcon size={15} />
                      ),
                      iconClassName: "text-primary",
                      label: "Mobile",
                      amount: 9530,
                      deltaPrefix: "-",
                      delta: 1.2,
                      positive: false,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between py-2.5 text-[11.5px]"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "flex items-center justify-center",
                            row.iconClassName,
                          )}
                        >
                          {row.icon}
                        </span>
                        <span
                          className={cn(
                            "font-medium",
                            isDark ? "text-zinc-200" : "text-zinc-700",
                          )}
                        >
                          {row.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="font-semibold tabular-nums">
                          <AnimatedCounter
                            target={row.amount}
                            useLocale
                            prefersReducedMotion={prefersReducedMotion}
                          />
                        </span>
                        <span
                          className={cn(
                            "w-11 text-right font-medium tabular-nums",
                            row.positive ? "text-emerald-500" : "text-primary",
                          )}
                        >
                          <AnimatedCounter
                            target={row.delta}
                            prefix={row.deltaPrefix}
                            suffix="%"
                            decimals={1}
                            prefersReducedMotion={prefersReducedMotion}
                          />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* World Map Preview (DataMaps Dots Variant) */}
              <div
                onMouseDownCapture={(e) => e.stopPropagation()}
                onPointerDownCapture={(e) => e.stopPropagation()}
                onTouchStartCapture={(e) => e.stopPropagation()}
                className={cn(
                  "platform-dot-map relative mt-4 h-44 @sm:h-48 w-full overflow-hidden rounded-xl",
                  isDark ? "bg-white/[0.03]" : "bg-[#F8F8F8]",
                )}
              >
                <style>{`
                  .platform-dot-map .leaflet-grab,
                  .platform-dot-map .leaflet-dragging .leaflet-grab {
                    cursor: default !important;
                  }
                  .platform-dot-map .map-pulse-dot::after {
                    box-shadow: none !important;
                    background-color: var(--pulse-color, var(--primary));
                    will-change: transform, opacity;
                    animation: platform-map-pulse 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite !important;
                  }
                  @keyframes platform-map-pulse {
                    0% {
                      transform: translate(-50%, -50%) scale(1);
                      opacity: 0.7;
                    }
                    75% {
                      transform: translate(-50%, -50%) scale(3.6);
                      opacity: 0;
                    }
                    100% {
                      transform: translate(-50%, -50%) scale(3.6);
                      opacity: 0;
                    }
                  }
                  @media (prefers-reduced-motion: reduce) {
                    .platform-dot-map .map-pulse-dot::after {
                      animation: none !important;
                      opacity: 0;
                    }
                  }
                `}</style>
                <DotMap />
              </div>
            </m.div>

            {/* Right Column: 2 Stacked Cards */}
            <div className="@4xl:col-span-7 flex flex-col gap-4 @sm:gap-5">
              {/* Top Card: Our Team */}
              <m.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
                }
                className={cn(
                  "rounded-2xl p-5",
                  isDark ? "bg-[#141720]" : "bg-white",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-full border",
                        isDark
                          ? "border-white/10 bg-white/[0.04] text-zinc-300"
                          : "border-zinc-200/80 bg-zinc-50 text-zinc-600",
                      )}
                    >
                      <LoopingAnimatedIcon icon={UsersIcon} size={16} delay={0.3} color="currentColor" prefersReducedMotion={prefersReducedMotion} />
                    </span>

                    <div
                      className={cn(
                        "flex items-center -space-x-2 rounded-full p-1",
                        isDark ? "bg-white/[0.05]" : "bg-zinc-100/90",
                      )}
                    >
                      {[
                        {
                          src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
                          alt: "Team member 1",
                        },
                        {
                          src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
                          alt: "Team member 2",
                        },
                        {
                          src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
                          alt: "Team member 3",
                        },
                        {
                          src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
                          alt: "Team member 4",
                        },
                      ].map((avatar, idx) => (
                        <img
                          key={idx}
                          src={avatar.src}
                          alt={avatar.alt}
                          className={cn(
                            "size-7 rounded-full object-cover ring-2",
                            isDark ? "ring-[#141720]" : "ring-white",
                          )}
                        />
                      ))}
                      <button
                        type="button"
                        aria-label="Invite team member"
                        className="flex size-7 items-center justify-center rounded-full bg-[#8B7CFF] text-white ring-2 ring-white dark:ring-[#141720] hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <LoopingAnimatedIcon icon={PlusIcon} size={14} delay={0.7} color="currentColor" prefersReducedMotion={prefersReducedMotion} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label="Team options"
                    className={cn(
                      "p-1.5 rounded-lg transition-colors cursor-pointer",
                      isDark
                        ? "text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200"
                        : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800",
                    )}
                  >
                    <LoopingAnimatedIcon icon={MoreHorizontalIcon} size={16} delay={1.1} color="currentColor" prefersReducedMotion={prefersReducedMotion} />
                  </button>
                </div>

                <h4 className="mt-5 text-[14px] font-semibold tracking-tight">
                  Shared Workspace
                </h4>
                <p
                  className={cn(
                    "mt-1 text-[11px] leading-relaxed",
                    isDark ? "text-zinc-400" : "text-zinc-500",
                  )}
                >
                  Assign approvals, review drafts, and manage access
                  permissions together.
                </p>
              </m.div>

              {/* Bottom Card: Target Name / Customer Type / Choose Location */}
              <m.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }
                }
                className={cn(
                  "flex-1 rounded-2xl p-5 flex flex-col justify-between gap-4",
                  isDark ? "bg-[#141720]" : "bg-white",
                )}
              >
                {/* Rollout Name */}
                <div>
                  <label
                    htmlFor="platform-target-name"
                    className="block text-[11.5px] font-semibold tracking-tight"
                  >
                    Rollout Name
                  </label>
                  <input
                    id="platform-target-name"
                    type="text"
                    value={targetName}
                    onChange={(e) => setTargetName(e.target.value)}
                    className={cn(
                      "mt-2 w-full rounded-xl border px-3.5 py-2 text-[11.5px] outline-none transition-colors",
                      isDark
                        ? "border-white/10 bg-white/[0.03] text-zinc-100 focus:border-primary/60"
                        : "border-zinc-200/80 bg-white text-zinc-800 focus:border-primary/60",
                    )}
                  />
                </div>

                {/* Target Segments */}
                <div>
                  <p className="text-[11.5px] font-semibold tracking-tight">
                    Target Segments
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {customerTypes.map((tag) => (
                      <span
                        key={tag}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-medium",
                          isDark
                            ? "border-white/10 bg-white/[0.04] text-zinc-300"
                            : "border-zinc-200/80 bg-zinc-50 text-zinc-700",
                        )}
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${tag}`}
                          onClick={() =>
                            setCustomerTypes((prev) =>
                              prev.filter((item) => item !== tag),
                            )
                          }
                          className="opacity-60 hover:opacity-100 cursor-pointer"
                        >
                          <X className="size-2.5" />
                        </button>
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddCustomerType}
                      className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/[0.06] px-2.5 py-1 text-[10.5px] font-medium text-primary hover:bg-primary/[0.12] transition-colors cursor-pointer"
                    >
                      <span>Add Tag</span>
                      <Plus className="size-2.5" />
                    </button>
                  </div>
                </div>

                {/* Rollout Coverage */}
                <div>
                  <p className="text-[11.5px] font-semibold tracking-tight">
                    Rollout Coverage
                  </p>
                  <div
                    className={cn(
                      "mt-2 flex flex-wrap @sm:flex-nowrap items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5",
                      isDark ? "bg-[#FACC15]/10" : "bg-[#FEF3C7]/75",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[10.5px] font-medium shrink-0",
                        isDark ? "text-zinc-200" : "text-zinc-700",
                      )}
                    >
                      Global Rollout
                    </span>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: 10 }).map((_, idx) => {
                        const active = idx < displayReachStep;
                        return (
                          <button
                            key={idx}
                            type="button"
                            aria-label={`Set audience reach to ${(idx + 1) * 10}%`}
                            onClick={() => setAudienceReachStep(idx + 1)}
                            className={cn(
                              "size-2.5 rounded-[3px] transition-all duration-150 cursor-pointer",
                              active
                                ? "bg-primary scale-100"
                                : isDark
                                  ? "bg-white/20 hover:bg-white/35 scale-95"
                                  : "bg-white hover:bg-white/80 scale-95",
                            )}
                          />
                        );
                      })}
                    </div>

                    <span className="text-[10.5px] font-semibold tabular-nums shrink-0 min-w-[2.25rem] text-right">
                      {displayReachStep * 10}%
                    </span>
                  </div>
                </div>
              </m.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PlatformGridSegments;
