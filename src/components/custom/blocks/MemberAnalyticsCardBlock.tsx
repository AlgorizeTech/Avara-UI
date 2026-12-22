"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Check,
  FileText,
  Home,
  MessageCircle,
  Plus,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface MemberAnalyticsCardProps {
  dateLabel?: string;
  greeting?: string;
  avatar?: string;
  themeColor?: string;
  className?: string;
}

type SegmentFilter = "all" | "active" | "enrolled";
type DockTab = "home" | "chat" | "team" | "tasks";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"] as const;

const SEGMENT_DATA: Record<
  SegmentFilter,
  {
    total: number;
    monthValues: number[];
    points: Array<[number, number]>;
  }
> = {
  all: {
    total: 2480,
    monthValues: [310, 395, 460, 445, 580, 745, 690],
    points: [
      [0, 58],
      [26, 56],
      [48, 52],
      [74, 48],
      [102, 42],
      [130, 44],
      [158, 36],
      [184, 38],
      [212, 28],
      [242, 22],
      [266, 26],
      [294, 32],
      [318, 28],
    ],
  },
  active: {
    total: 1540,
    monthValues: [220, 270, 315, 305, 410, 518, 485],
    points: [
      [0, 66],
      [26, 62],
      [52, 60],
      [78, 54],
      [106, 52],
      [134, 48],
      [162, 50],
      [190, 42],
      [218, 38],
      [244, 30],
      [272, 34],
      [298, 38],
      [318, 36],
    ],
  },
  enrolled: {
    total: 1930,
    monthValues: [265, 340, 412, 398, 520, 632, 595],
    points: [
      [0, 62],
      [18, 63],
      [36, 58],
      [54, 56],
      [72, 52],
      [92, 48],
      [112, 45],
      [130, 46],
      [148, 44],
      [166, 48],
      [186, 42],
      [206, 36],
      [228, 34],
      [248, 32],
      [268, 34],
      [290, 38],
      [318, 42],
    ],
  },
};

const MONTH_X = [18, 68, 118, 168, 218, 268, 304];

const INITIAL_CHATS = [
  {
    id: "c1",
    name: "Elena Vance",
    msg: "Uploaded the Module 4 worksheet",
    time: "2m",
    unread: true,
  },
  {
    id: "c2",
    name: "Marcus Chen",
    msg: "Completed cohort onboarding",
    time: "18m",
    unread: false,
  },
];

const INITIAL_TASKS = [
  { id: "t1", title: "Review 14 new enrollments", done: false },
  { id: "t2", title: "Publish June progress digest", done: true },
  { id: "t3", title: "Send mentor feedback invites", done: false },
];

function AnimatedCounter({ value }: { value: number }) {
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
      const progress = Math.min((now - startTime) / 650, 1);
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
  }, [value]);

  return <>{display.toLocaleString()}</>;
}

export function MemberAnalyticsCard({
  dateLabel = "December 10, 2025",
  greeting = "Good morning",
  avatar = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
  themeColor,
  className,
}: MemberAnalyticsCardProps) {
  const [segment, setSegment] = useState<SegmentFilter>("enrolled");
  const [selectedMonth, setSelectedMonth] = useState(5); // Jun
  const [activeTab, setActiveTab] = useState<DockTab>("team");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [bonusMembers, setBonusMembers] = useState(0);
  const [inviteName, setInviteName] = useState("");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [avatarColor, setAvatarColor] = useState(false);

  const instanceId = useId();
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const tabPanelRef = useRef<HTMLDivElement | null>(null);
  const segmentPillRef = useRef<HTMLSpanElement | null>(null);
  const prevSegmentRectRef = useRef<DOMRect | null>(null);
  const monthPillRef = useRef<HTMLSpanElement | null>(null);
  const prevMonthRectRef = useRef<DOMRect | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const mountedTabRef = useRef(false);
  const mountedTooltipRef = useRef(false);
  const [bodyHeight, setBodyHeight] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    if (activeTab !== "team") {
      prevSegmentRectRef.current = null;
      return;
    }
    const el = segmentPillRef.current;
    if (!el) return;
    const curr = el.getBoundingClientRect();
    const prev = prevSegmentRectRef.current;
    prevSegmentRectRef.current = curr;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prev || prefersReduced) return;

    const dx = prev.left - curr.left;
    const sx = curr.width > 0 ? prev.width / curr.width : 1;
    if (Math.abs(dx) < 0.5 && Math.abs(sx - 1) < 0.01) return;

    gsap.fromTo(
      el,
      { x: dx, scaleX: sx, transformOrigin: "left center" },
      {
        x: 0,
        scaleX: 1,
        duration: 0.35,
        ease: "back.out(1.4)",
        clearProps: "transform",
      },
    );
  }, [segment, activeTab]);

  useLayoutEffect(() => {
    if (activeTab !== "team") {
      prevMonthRectRef.current = null;
      return;
    }
    const el = monthPillRef.current;
    if (!el) return;
    const curr = el.getBoundingClientRect();
    const prev = prevMonthRectRef.current;
    prevMonthRectRef.current = curr;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prev || prefersReduced) return;

    const dx = prev.left - curr.left;
    const sx = curr.width > 0 ? prev.width / curr.width : 1;
    if (Math.abs(dx) < 0.5 && Math.abs(sx - 1) < 0.01) return;

    gsap.fromTo(
      el,
      { x: dx, scaleX: sx, transformOrigin: "left center" },
      {
        x: 0,
        scaleX: 1,
        duration: 0.35,
        ease: "back.out(1.4)",
        clearProps: "transform",
      },
    );
  }, [selectedMonth, activeTab]);

  useEffect(() => {
    if (!mountedTabRef.current) {
      mountedTabRef.current = true;
      return;
    }
    const el = tabPanelRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
      },
    );
  }, [activeTab]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const update = () => {
      setBodyHeight(el.getBoundingClientRect().height);
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab, inviteOpen, tasks.length, chats.length]);

  const current = SEGMENT_DATA[segment];
  const totalMembers = current.total + bonusMembers;
  const activeMonthValue = current.monthValues[selectedMonth];
  const activeX = MONTH_X[selectedMonth];

  // Interpolate approximate Y on the curve at activeX
  const nearestPoint = current.points.reduce((best, pt) =>
    Math.abs(pt[0] - activeX) < Math.abs(best[0] - activeX) ? pt : best,
  );
  const activeY = nearestPoint[1];

  const linePath = current.points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
  const areaPath = `${linePath} L 318 86 L 0 86 Z`;

  useEffect(() => {
    const el = tooltipRef.current;
    if (!el || activeTab !== "team") return;
    const left = `${(activeX / 318) * 100}%`;
    const top = `${Math.max(4, activeY - 22)}px`;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!mountedTooltipRef.current || prefersReduced) {
      mountedTooltipRef.current = true;
      gsap.set(el, { left, top });
      return;
    }

    gsap.to(el, {
      left,
      top,
      duration: 0.35,
      ease: "back.out(1.4)",
      overwrite: "auto",
    });
  }, [activeX, activeY, activeTab]);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim()) return;
    setBonusMembers((prev) => prev + 1);
    setInviteName("");
    setInviteOpen(false);
    setActiveTab("team");
  };

  return (
    <section
      aria-label="Member analytics card"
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
              {dateLabel}
            </p>
            <h3 className="mt-0.5 text-[20.5px] font-semibold tracking-tight text-neutral-950 dark:text-white">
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

        {/* Smooth height-animated inner card */}
        <div className="mt-5 rounded-[28px] bg-white p-4 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.07)] dark:bg-[#222226] dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]">
          <div
            className="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={bodyHeight !== undefined ? { height: bodyHeight } : undefined}
          >
            <div ref={bodyRef}>
              {activeTab === "team" && (
                <div ref={tabPanelRef}>
                    {/* Top Row: Segmented Pills + Total Members */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="inline-flex items-center rounded-full bg-[#f3f3f5] p-1 dark:bg-white/[0.06]">
                        {(
                          [
                            { id: "all", label: "All" },
                            { id: "active", label: "Active" },
                            { id: "enrolled", label: "Enrolled" },
                          ] as const
                        ).map((item) => {
                          const active = segment === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSegment(item.id)}
                              className={cn(
                                "relative cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-200",
                                active
                                  ? "text-neutral-950 dark:text-white"
                                  : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200",
                              )}
                            >
                              {active && (
                                <span
                                  ref={segmentPillRef}
                                  className="absolute inset-0 rounded-full bg-white shadow-xs dark:bg-[#323238]"
                                />
                              )}
                              <span className="relative z-10">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="text-right">
                        <p className="text-[22px] leading-none font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-white">
                          <AnimatedCounter value={totalMembers} />
                        </p>
                        <p className="mt-1 text-[10.5px] text-neutral-400">
                          Total Members
                        </p>
                      </div>
                    </div>

                    {/* Members Copy */}
                    <div className="mt-2">
                      <h4 className="text-[14.5px] font-semibold text-neutral-900 dark:text-white">
                        Members
                      </h4>
                      <p className="mt-0.5 max-w-[190px] text-[11.5px] leading-snug text-neutral-500 dark:text-neutral-400">
                        Manage, total course members and their progress
                      </p>
                    </div>

                    {/* Gradient Area Chart */}
                    <div className="relative mt-2">
                      <svg
                        viewBox="0 0 318 88"
                        className="h-[88px] w-full overflow-visible"
                        aria-label="Course member growth chart"
                      >
                        <defs>
                          <linearGradient
                            id={`${instanceId}-stroke`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop
                              offset="0%"
                              stopColor={themeColor ?? "#fb923c"}
                            />
                            <stop
                              offset="48%"
                              stopColor={themeColor ?? "#ec4899"}
                            />
                            <stop
                              offset="100%"
                              stopColor={themeColor ?? "#60a5fa"}
                            />
                          </linearGradient>
                          <linearGradient
                            id={`${instanceId}-fill`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop
                              offset="0%"
                              stopColor={themeColor ?? "#fb923c"}
                              stopOpacity="0.22"
                            />
                            <stop
                              offset="50%"
                              stopColor={themeColor ?? "#ec4899"}
                              stopOpacity="0.20"
                            />
                            <stop
                              offset="100%"
                              stopColor={themeColor ?? "#60a5fa"}
                              stopOpacity="0.24"
                            />
                          </linearGradient>
                        </defs>

                        <path
                          d={areaPath}
                          fill={`url(#${instanceId}-fill)`}
                        />
                        <path
                          d={linePath}
                          fill="none"
                          stroke={`url(#${instanceId}-stroke)`}
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Mid accent dot */}
                        <circle
                          cx={148}
                          cy={44}
                          r={3.5}
                          fill={themeColor ?? "#ec4899"}
                        />

                        {/* Active vertical guide */}
                        <line
                          x1={activeX}
                          y1={Math.max(12, activeY - 12)}
                          x2={activeX}
                          y2={86}
                          stroke="currentColor"
                          className="text-neutral-700/70 dark:text-white/40"
                          strokeWidth={1.2}
                        />
                      </svg>

                      {/* Floating Black Tooltip Badge */}
                      <div
                        ref={tooltipRef}
                        className="pointer-events-none absolute -translate-x-1/2 rounded-full bg-neutral-950 px-2.5 py-1 text-[11.5px] font-semibold text-white tabular-nums shadow-md dark:bg-white dark:text-neutral-950"
                      >
                        {activeMonthValue}
                      </div>
                    </div>

                    {/* Month Selector Row */}
                    <div className="mt-1 grid grid-cols-7 gap-1 text-center">
                      {MONTHS.map((m, idx) => {
                        const active = idx === selectedMonth;
                        return (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setSelectedMonth(idx)}
                            className={cn(
                              "relative cursor-pointer rounded-lg py-1 text-[11px] font-medium transition-colors duration-200",
                              active
                                ? "font-semibold text-neutral-950 dark:text-white"
                                : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200",
                            )}
                          >
                            {active && (
                              <span
                                ref={monthPillRef}
                                className="absolute inset-0 rounded-lg bg-neutral-100 shadow-2xs dark:bg-white/[0.1]"
                              />
                            )}
                            <span className="relative z-10">{m}</span>
                          </button>
                        );
                      })}
                    </div>
                </div>
              )}

              {activeTab === "home" && (
                <div ref={tabPanelRef} className="space-y-2.5 py-1">
                    <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                      Cohort Overview
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-2xl bg-[#f7f7f8] p-3 dark:bg-white/[0.05]">
                        <p className="text-[11px] text-neutral-500">
                          Completion
                        </p>
                        <p className="mt-1 text-[20px] font-semibold text-neutral-950 tabular-nums dark:text-white">
                          84%
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#f7f7f8] p-3 dark:bg-white/[0.05]">
                        <p className="text-[11px] text-neutral-500">
                          New This Week
                        </p>
                        <p className="mt-1 text-[20px] font-semibold text-neutral-950 tabular-nums dark:text-white">
                          +{68 + bonusMembers}
                        </p>
                      </div>
                    </div>
                </div>
              )}

              {activeTab === "chat" && (
                <div ref={tabPanelRef} className="space-y-2 py-1">
                    <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                      Member Messages
                    </p>
                    {chats.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          setChats((prev) =>
                            prev.map((item) =>
                              item.id === c.id
                                ? { ...item, unread: false }
                                : item,
                            ),
                          )
                        }
                        className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[#f7f7f8] px-3 py-2.5 text-left transition hover:bg-neutral-100 dark:bg-white/[0.05]"
                      >
                        <div>
                          <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                            {c.name}
                          </p>
                          <p className="text-[11px] text-neutral-500">
                            {c.msg}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10.5px] text-neutral-400">
                            {c.time}
                          </span>
                          {c.unread && (
                            <span
                              className="size-2 rounded-full"
                              style={{
                                backgroundColor: themeColor ?? "#ec4899",
                              }}
                            />
                          )}
                        </div>
                      </button>
                    ))}
                </div>
              )}

              {activeTab === "tasks" && (
                <div ref={tabPanelRef} className="space-y-2 py-1">
                    <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                      Team Tasks
                    </p>
                    {tasks.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          setTasks((prev) =>
                            prev.map((item) =>
                              item.id === t.id
                                ? { ...item, done: !item.done }
                                : item,
                            ),
                          )
                        }
                        className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[#f7f7f8] px-3 py-2.5 text-left transition hover:bg-neutral-100 dark:bg-white/[0.05]"
                      >
                        <span
                          className={cn(
                            "text-[12px] font-medium text-neutral-900 dark:text-white",
                            t.done && "line-through opacity-55",
                          )}
                        >
                          {t.title}
                        </span>
                        <span
                          className={cn(
                            "flex size-5 items-center justify-center rounded-full border transition",
                            t.done
                              ? "border-transparent bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                              : "border-neutral-300 text-transparent dark:border-white/20",
                          )}
                        >
                          <Check className="size-3" />
                        </span>
                      </button>
                    ))}
                </div>
              )}

              {inviteOpen && (
                <form
                  onSubmit={handleInviteSubmit}
                  className="mt-3 flex items-center gap-2 border-t border-neutral-100 pt-3 dark:border-white/[0.08]"
                >
                  <input
                    type="text"
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    placeholder="Add member name..."
                    className="h-9 flex-1 rounded-full bg-[#f7f7f8] px-3.5 text-[12px] text-neutral-900 outline-none placeholder:text-neutral-400 dark:bg-white/[0.08] dark:text-white"
                  />
                  <button
                    type="submit"
                    className="h-9 cursor-pointer rounded-full bg-neutral-950 px-4 text-[11.5px] font-semibold text-white transition active:scale-95 dark:bg-white dark:text-neutral-950"
                  >
                    Invite
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Navigation Dock */}
        <nav
          aria-label="Member dashboard navigation"
          className="mt-5 grid grid-cols-5 items-center"
        >
          {(
            [
              { id: "home", label: "Home", icon: Home },
              { id: "chat", label: "Chat", icon: MessageCircle },
              { id: "team", label: "Team", icon: Users },
              { id: "tasks", label: "Tasks", icon: FileText },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="flex cursor-pointer flex-col items-center gap-1.5 transition active:scale-95"
              >
                <Icon
                  className={cn(
                    "size-5 transition-colors duration-200",
                    active
                      ? "text-neutral-950 dark:text-white"
                      : "text-neutral-400 dark:text-neutral-500",
                  )}
                  strokeWidth={active ? 2.2 : 1.75}
                />
                <span
                  className={cn(
                    "text-[11px] transition-colors duration-200",
                    active
                      ? "font-semibold text-neutral-950 dark:text-white"
                      : "font-medium text-neutral-400 dark:text-neutral-500",
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setInviteOpen((prev) => !prev)}
              aria-expanded={inviteOpen}
              aria-label="Toggle invite member"
              className="flex size-13 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-900 shadow-[0_8px_22px_rgba(15,23,42,0.12)] transition hover:scale-105 active:scale-95 dark:bg-white dark:text-neutral-950"
            >
              {inviteOpen ? (
                <X className="size-5 stroke-[2]" />
              ) : (
                <Plus className="size-5 stroke-[1.9]" />
              )}
            </button>
          </div>
        </nav>
      </div>
    </section>
  );
}
