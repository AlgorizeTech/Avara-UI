"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Calendar,
  Check,
  ChefHat,
  ChevronRight,
  Flame,
  LineChart,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface CalorieGoalCardProps {
  dateLabel?: string;
  greeting?: string;
  avatar?: string;
  goalKcal?: number;
  burnedKcal?: number;
  themeColor?: string;
  className?: string;
}

type NavTab = "home" | "analyze" | "food" | "plans";

interface DaySnapshot {
  date: string;
  goal: number;
  initialBurned: number;
  points: Array<[number, number]>;
}

const DAY_SNAPSHOTS: DaySnapshot[] = [
  {
    date: "October 20, 2025",
    goal: 413,
    initialBurned: 163,
    points: [
      [0, 14],
      [18, 14],
      [26, 22],
      [40, 22],
      [52, 34],
      [76, 34],
      [90, 28],
      [116, 28],
      [128, 22],
      [144, 22],
      [156, 36],
      [174, 28],
      [208, 28],
      [224, 20],
      [244, 24],
      [262, 38],
      [272, 46],
      [292, 46],
      [306, 56],
    ],
  },
  {
    date: "October 19, 2025",
    goal: 480,
    initialBurned: 320,
    points: [
      [0, 18],
      [22, 18],
      [38, 28],
      [62, 24],
      [88, 36],
      [118, 32],
      [142, 42],
      [176, 38],
      [204, 46],
      [238, 40],
      [266, 52],
      [288, 50],
      [306, 60],
    ],
  },
  {
    date: "October 18, 2025",
    goal: 360,
    initialBurned: 245,
    points: [
      [0, 12],
      [28, 20],
      [54, 18],
      [82, 30],
      [112, 26],
      [146, 34],
      [180, 30],
      [212, 40],
      [248, 44],
      [278, 54],
      [306, 58],
    ],
  },
];

const WEEKLY_BARS = [
  { day: "M", kcal: 310 },
  { day: "T", kcal: 380 },
  { day: "W", kcal: 290 },
  { day: "T", kcal: 420 },
  { day: "F", kcal: 360 },
  { day: "S", kcal: 480 },
  { day: "S", kcal: 413 },
];

const INITIAL_MEALS = [
  { id: "breakfast", name: "Greek Yogurt Bowl", time: "08:30 AM", kcal: 240, logged: true },
  { id: "lunch", name: "Avocado Quinoa Salad", time: "01:15 PM", kcal: 380, logged: true },
  { id: "snack", name: "Matcha Oat Latte", time: "04:00 PM", kcal: 110, logged: false },
];

const INITIAL_PLANS = [
  { id: "walk", title: "Morning Brisk Walk", duration: "20 min", kcal: 90, done: true },
  { id: "core", title: "Core & Mobility", duration: "15 min", kcal: 73, done: true },
  { id: "run", title: "Evening Cardio Run", duration: "30 min", kcal: 250, done: false },
];

const QUICK_ACTIVITIES = [
  { label: "Walk", kcal: 50 },
  { label: "Cycling", kcal: 110 },
  { label: "HIIT", kcal: 180 },
];

function AnimatedNumber({
  value,
  duration = 700,
}: {
  value: number;
  duration?: number;
}) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }

    const startVal = prevRef.current;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (value - startVal) * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevRef.current = value;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return <>{display}</>;
}

export function CalorieGoalCard({
  dateLabel,
  greeting = "Welcome Back, Chloe",
  avatar = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  goalKcal: goalOverride,
  burnedKcal: burnedOverride,
  themeColor,
  className,
}: CalorieGoalCardProps) {
  const [dayIndex, setDayIndex] = useState(0);
  const snapshot = DAY_SNAPSHOTS[dayIndex];
  const activeGoal =
    dayIndex === 0 && goalOverride !== undefined ? goalOverride : snapshot.goal;
  const baseBurned =
    dayIndex === 0 && burnedOverride !== undefined
      ? burnedOverride
      : snapshot.initialBurned;

  const [burnedOffset, setBurnedOffset] = useState(0);
  const [activeTab, setActiveTab] = useState<NavTab>("home");
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedDayBar, setSelectedDayBar] = useState(6);
  const [meals, setMeals] = useState(INITIAL_MEALS);
  const [plans, setPlans] = useState(INITIAL_PLANS);
  const [avatarColor, setAvatarColor] = useState(false);
  const innerContentRef = useRef<HTMLDivElement | null>(null);
  const [innerHeight, setInnerHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const el = innerContentRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const update = () => {
      setInnerHeight(el.getBoundingClientRect().height);
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab, quickAddOpen]);

  const accent = themeColor ?? "#f58a24";
  const burnedKcal = Math.max(0, Math.min(activeGoal, baseBurned + burnedOffset));
  const remainingKcal = Math.max(activeGoal - burnedKcal, 0);

  const points = snapshot.points;
  const activePointIdx = hoveredIdx ?? points.length - 1;
  const [dotX, dotY] = points[activePointIdx];
  const inspectedBurned =
    hoveredIdx !== null
      ? Math.round((burnedKcal * (hoveredIdx + 1)) / points.length)
      : burnedKcal;
  const inspectedRemaining = Math.max(activeGoal - inspectedBurned, 0);

  const linePath = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
  const bandPath = [
    ...points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y - 9}`),
    ...[...points].reverse().map(([x, y]) => `L ${x} ${y + 9}`),
    "Z",
  ].join(" ");

  const handleCycleDay = () => {
    setDayIndex((prev) => (prev + 1) % DAY_SNAPSHOTS.length);
    setBurnedOffset(0);
    setHoveredIdx(null);
  };

  const handleAddBurn = (amount: number) => {
    setBurnedOffset((prev) => prev + amount);
  };

  const handleTogglePlan = (id: string) => {
    setPlans((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextDone = !item.done;
        setBurnedOffset((b) => b + (nextDone ? item.kcal : -item.kcal));
        return { ...item, done: nextDone };
      }),
    );
  };

  const handleToggleMeal = (id: string) => {
    setMeals((prev) =>
      prev.map((m) => (m.id === id ? { ...m, logged: !m.logged } : m)),
    );
  };

  const totalMealKcal = meals
    .filter((m) => m.logged)
    .reduce((sum, m) => sum + m.kcal, 0);

  const activeTickIndex = Math.round((dotX / 306) * 27);

  return (
    <section
      aria-label="Calorie goal tracker card"
      className={cn(
        "flex w-full items-center justify-center rounded-[28px] bg-[#ececed] px-4 py-10 sm:px-10 sm:py-14 dark:bg-[#111216]",
        className,
      )}
    >
      <div className="w-full max-w-[390px] rounded-[42px] bg-[#f7f7f8] p-6 shadow-[0_28px_60px_-15px_rgba(15,23,42,0.12)] ring-[6px] ring-white/80 dark:bg-[#18181b] dark:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.5)] dark:ring-white/[0.06]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[12.5px] font-medium text-neutral-500 dark:text-neutral-400">
              {dayIndex === 0 && dateLabel ? dateLabel : snapshot.date}
            </p>
            <h3 className="mt-0.5 text-[19.5px] font-semibold tracking-tight text-neutral-900 dark:text-white">
              {greeting}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setAvatarColor((prev) => !prev)}
            aria-label="Toggle profile avatar filter"
            className="size-10 shrink-0 cursor-pointer overflow-hidden rounded-full bg-neutral-200 ring-2 ring-white transition hover:scale-105 active:scale-95 dark:bg-neutral-800 dark:ring-white/10"
          >
            <img
              src={avatar}
              alt={greeting}
              className={cn(
                "size-full object-cover transition duration-300",
                !avatarColor && "grayscale",
              )}
            />
          </button>
        </div>

        {/* Inner Dynamic Card */}
        <div className="mt-5 rounded-[28px] bg-white p-5 pb-3.5 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.07)] dark:bg-[#222226] dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]">
          <div
            className="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={innerHeight !== undefined ? { height: innerHeight } : undefined}
          >
            <div ref={innerContentRef}>
          {activeTab === "home" && (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12.5px] font-medium text-neutral-500 dark:text-neutral-400">
                    Your Goal
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-[34px] leading-none font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-white">
                      <AnimatedNumber value={activeGoal} />
                    </span>
                    <span className="text-[20px] font-normal text-neutral-700 dark:text-neutral-300">
                      kcal
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCycleDay}
                  aria-label="Switch day snapshot"
                  title="Switch day"
                  className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-100/90 text-neutral-700 transition hover:bg-neutral-200/80 active:scale-95 dark:bg-white/[0.08] dark:text-neutral-200 dark:hover:bg-white/[0.14]"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              {/* Interactive Chart + Burn Summary */}
              <div className="relative mt-2">
                <svg
                  viewBox="0 0 420 88"
                  className="h-[88px] w-full overflow-visible"
                  onMouseLeave={() => setHoveredIdx(null)}
                  aria-label="Daily calorie burn trend"
                >
                  <path d={bandPath} fill={accent} fillOpacity={0.14} />

                  <path
                    d={linePath}
                    fill="none"
                    stroke={accent}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <line
                    x1={dotX}
                    y1={dotY}
                    x2={dotX}
                    y2={84}
                    stroke="currentColor"
                    className="text-neutral-200 dark:text-white/15"
                    strokeWidth={1.25}
                  />

                  <circle
                    cx={dotX}
                    cy={dotY}
                    r={7}
                    fill={accent}
                    fillOpacity={0.22}
                  />
                  <circle cx={dotX} cy={dotY} r={4.5} fill={accent} />

                  {/* Interactive hover hit targets */}
                  {points.map(([px, py], i) => (
                    <circle
                      key={i}
                      cx={px}
                      cy={py}
                      r={10}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(i)}
                      onClick={() => setHoveredIdx(i)}
                    />
                  ))}
                </svg>

                {/* Right callout aligned beside the endpoint dot */}
                <div className="pointer-events-none absolute top-[22px] right-1 text-left leading-tight">
                  <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                    burn{" "}
                    <span className="tabular-nums">{inspectedRemaining}</span>
                    <br />
                    calorie left.
                  </p>
                  <p
                    className="mt-1 text-[12px] font-semibold tabular-nums"
                    style={{ color: accent }}
                  >
                    <AnimatedNumber value={inspectedBurned} duration={400} />{" "}
                    Kcal
                  </p>
                </div>
              </div>

              {/* Bottom Ruler Ticks */}
              <div
                aria-hidden="true"
                className="mt-1 flex items-end justify-between px-0.5"
              >
                {Array.from({ length: 38 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "block w-px rounded-full transition-all",
                      idx === activeTickIndex
                        ? "h-2.5 bg-neutral-400 dark:bg-white/35"
                        : "h-1.5 bg-neutral-200 dark:bg-white/10",
                    )}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === "analyze" && (
            <div className="pb-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
                    Weekly Burn
                  </p>
                  <p className="text-[22px] font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
                    {WEEKLY_BARS[selectedDayBar].kcal}{" "}
                    <span className="text-[13px] font-normal text-neutral-500">
                      kcal
                    </span>
                  </p>
                </div>
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: `${accent}1f`,
                    color: accent,
                  }}
                >
                  7-Day Trend
                </span>
              </div>

              <div className="mt-4 grid h-[106px] grid-cols-7 items-end gap-2">
                {WEEKLY_BARS.map((bar, idx) => {
                  const pct = Math.round((bar.kcal / 480) * 100);
                  const active = idx === selectedDayBar;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedDayBar(idx)}
                      className="flex h-full cursor-pointer flex-col items-center justify-end gap-1.5"
                    >
                      <div className="flex w-full flex-1 items-end justify-center">
                        <span
                          className={cn(
                            "w-5 rounded-full transition-all duration-300",
                            !active && "bg-neutral-200 dark:bg-white/10",
                          )}
                          style={{
                            height: `${pct}%`,
                            backgroundColor: active ? accent : undefined,
                          }}
                        />
                      </div>
                      <span
                        className={cn(
                          "text-[10.5px] font-medium",
                          active
                            ? "text-neutral-900 dark:text-white"
                            : "text-neutral-400",
                        )}
                      >
                        {bar.day}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "food" && (
            <div className="pb-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
                    Meal Intake
                  </p>
                  <p className="text-[20px] font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
                    {totalMealKcal}{" "}
                    <span className="text-[13px] font-normal text-neutral-500">
                      kcal logged
                    </span>
                  </p>
                </div>
                <span className="text-[11px] font-medium text-neutral-400">
                  Tap to toggle
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {meals.map((meal) => (
                  <button
                    key={meal.id}
                    type="button"
                    onClick={() => handleToggleMeal(meal.id)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-neutral-50 px-3 py-2 text-left transition hover:bg-neutral-100 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
                  >
                    <div>
                      <p className="text-[12.5px] font-medium text-neutral-900 dark:text-white">
                        {meal.name}
                      </p>
                      <p className="text-[10.5px] text-neutral-500">
                        {meal.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold text-neutral-700 tabular-nums dark:text-neutral-300">
                        {meal.kcal} kcal
                      </span>
                      <span
                        className={cn(
                          "flex size-5 items-center justify-center rounded-full border transition",
                          meal.logged
                            ? "border-transparent text-white"
                            : "border-neutral-300 text-transparent dark:border-white/20",
                        )}
                        style={
                          meal.logged ? { backgroundColor: accent } : undefined
                        }
                      >
                        <Check className="size-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === "plans" && (
            <div className="pb-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
                    Activity Plans
                  </p>
                  <p className="text-[20px] font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
                    {remainingKcal}{" "}
                    <span className="text-[13px] font-normal text-neutral-500">
                      kcal left
                    </span>
                  </p>
                </div>
                <span className="text-[11px] font-medium text-neutral-400">
                  Syncs goal
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => handleTogglePlan(plan.id)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-neutral-50 px-3 py-2 text-left transition hover:bg-neutral-100 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
                  >
                    <div>
                      <p
                        className={cn(
                          "text-[12.5px] font-medium text-neutral-900 dark:text-white",
                          plan.done && "line-through opacity-60",
                        )}
                      >
                        {plan.title}
                      </p>
                      <p className="text-[10.5px] text-neutral-500">
                        {plan.duration} · +{plan.kcal} kcal
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex size-5 items-center justify-center rounded-full border transition",
                        plan.done
                          ? "border-transparent text-white"
                          : "border-neutral-300 text-transparent dark:border-white/20",
                      )}
                      style={
                        plan.done ? { backgroundColor: accent } : undefined
                      }
                    >
                      <Check className="size-3" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick-Log Drawer triggered by center + FAB */}
          {quickAddOpen && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-neutral-100 pt-3 dark:border-white/[0.08]">
              {QUICK_ACTIVITIES.map((act) => (
                <button
                  key={act.label}
                  type="button"
                  onClick={() => handleAddBurn(act.kcal)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-800 transition hover:bg-neutral-200 active:scale-95 dark:bg-white/[0.08] dark:text-neutral-200 dark:hover:bg-white/[0.14]"
                >
                  <Flame className="size-3" style={{ color: accent }} />
                  <span>
                    {act.label} +{act.kcal}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setBurnedOffset(0)}
                aria-label="Reset burned calories"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-neutral-100 px-2 py-1 text-[11px] font-medium text-neutral-600 transition hover:bg-neutral-200 active:scale-95 dark:bg-white/[0.08] dark:text-neutral-300"
              >
                <RotateCcw className="size-3" />
              </button>
            </div>
          )}
            </div>
          </div>
        </div>

        {/* Bottom Navigation Dock */}
        <nav
          aria-label="Tracker navigation"
          className="mt-5 grid grid-cols-5 items-center"
        >
          <button
            type="button"
            onClick={() => setActiveTab("home")}
            className="flex cursor-pointer flex-col items-center gap-1.5 transition active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              aria-hidden="true"
              style={{
                color: activeTab === "home" ? accent : undefined,
              }}
            >
              <path
                d="M4 10.2 L12 3.5 L20 10.2 V19.5 C20 20.3 19.3 21 18.5 21 H5.5 C4.7 21 4 20.3 4 19.5 Z"
                fill={activeTab === "home" ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={activeTab === "home" ? 0 : 1.75}
                className={
                  activeTab === "home"
                    ? ""
                    : "text-neutral-700 dark:text-neutral-300"
                }
              />
              {activeTab === "home" && (
                <line
                  x1="9.5"
                  y1="15.5"
                  x2="14.5"
                  y2="15.5"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
            <span
              className={cn(
                "text-[11px] font-medium",
                activeTab === "home"
                  ? ""
                  : "text-neutral-600 dark:text-neutral-400",
              )}
              style={activeTab === "home" ? { color: accent } : undefined}
            >
              Home
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("analyze")}
            className="flex cursor-pointer flex-col items-center gap-1.5 transition active:scale-95"
          >
            <LineChart
              className={cn(
                "size-5",
                activeTab === "analyze"
                  ? ""
                  : "text-neutral-700 dark:text-neutral-300",
              )}
              style={activeTab === "analyze" ? { color: accent } : undefined}
            />
            <span
              className={cn(
                "text-[11px] font-medium",
                activeTab === "analyze"
                  ? ""
                  : "text-neutral-600 dark:text-neutral-400",
              )}
              style={activeTab === "analyze" ? { color: accent } : undefined}
            >
              Analyze
            </span>
          </button>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setActiveTab("home");
                setQuickAddOpen((prev) => !prev);
              }}
              aria-expanded={quickAddOpen}
              aria-label="Toggle quick activity logger"
              className="flex size-14 cursor-pointer items-center justify-center rounded-full bg-neutral-950 text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition hover:scale-105 active:scale-95 dark:bg-white dark:text-neutral-950"
            >
              {quickAddOpen ? (
                <X className="size-5 stroke-[2]" />
              ) : (
                <Plus className="size-6 stroke-[1.8]" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("food")}
            className="flex cursor-pointer flex-col items-center gap-1.5 transition active:scale-95"
          >
            <ChefHat
              className={cn(
                "size-5",
                activeTab === "food"
                  ? ""
                  : "text-neutral-700 dark:text-neutral-300",
              )}
              style={activeTab === "food" ? { color: accent } : undefined}
            />
            <span
              className={cn(
                "text-[11px] font-medium",
                activeTab === "food"
                  ? ""
                  : "text-neutral-600 dark:text-neutral-400",
              )}
              style={activeTab === "food" ? { color: accent } : undefined}
            >
              Food
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("plans")}
            className="flex cursor-pointer flex-col items-center gap-1.5 transition active:scale-95"
          >
            <Calendar
              className={cn(
                "size-5",
                activeTab === "plans"
                  ? ""
                  : "text-neutral-700 dark:text-neutral-300",
              )}
              style={activeTab === "plans" ? { color: accent } : undefined}
            />
            <span
              className={cn(
                "text-[11px] font-medium",
                activeTab === "plans"
                  ? ""
                  : "text-neutral-600 dark:text-neutral-400",
              )}
              style={activeTab === "plans" ? { color: accent } : undefined}
            >
              Plans
            </span>
          </button>
        </nav>
      </div>
    </section>
  );
}
