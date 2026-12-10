"use client";

import React, { useEffect, useRef } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BellIcon,
  CalendarIcon,
  ChartLineIcon,
  HeartIcon,
  HomeIcon,
  MessageSquareIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UserRoundIcon,
  WalletIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

/**
 * Ready-made app screens for the phone and tablet mockups. Each one fills its
 * frame (`h-full w-full`), uses a fixed type scale rather than responsive
 * prefixes (those key off the browser, not the frame), and blurs its parts in
 * top to bottom when it mounts.
 */

const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SOFT_SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const HIDE_SCROLLBAR = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/** Blur-in every `[data-arrive]` descendant, in DOM order (top to bottom, left to right). */
function useArrive<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = Array.from(root.querySelectorAll<HTMLElement>("[data-arrive]")).map((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 500, delay: 80 + i * 45, easing: SOFT_SETTLE, fill: "backwards" },
      ),
    );
    return () => animations.forEach((a) => a.cancel());
  }, []);
  return ref;
}

/** Initials on a hue that is stable per name, so a face keeps its colour everywhere. */
function Face({ name, className }: { name: string; className?: string }) {
  const hue = Array.from(name).reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white",
        className,
      )}
      style={{ background: `oklch(0.62 0.15 ${hue})` }}
    >
      {name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)}
    </span>
  );
}

/** Tab bar on a well: one lighter pill marks the active tab. */
function TabBar({ items, active }: { items: React.ReactNode[]; active: number }) {
  return (
    <div data-arrive className={cn("mx-auto flex w-fit items-center gap-1 rounded-full p-1.5", WELL)}>
      {items.map((icon, i) => (
        <span
          key={i}
          className={cn(
            "flex h-9 w-12 items-center justify-center rounded-full transition-colors duration-500 [&_svg]:size-[18px]",
            i === active ? "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {icon}
        </span>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------- Wallet */

const PEOPLE = [
  { name: "Ava Laurent", note: "Dinner split", amount: "-$42.00" },
  { name: "Noah Kim", note: "Rent share", amount: "+$650.00" },
  { name: "Studio Plus", note: "Subscription", amount: "-$18.99" },
  { name: "Mila Rossi", note: "Concert tickets", amount: "-$96.00" },
];

const ACTIONS = [
  { label: "Send", icon: <ArrowUpRightIcon className="size-[18px]" /> },
  { label: "Request", icon: <ArrowDownIcon className="size-[18px]" /> },
  { label: "Top up", icon: <PlusIcon className="size-[18px]" /> },
];

/** A money app: balance, quick actions and recent activity. */
export function WalletScreen({ className }: { className?: string }) {
  const ref = useArrive<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("flex h-full w-full flex-col gap-4 overflow-y-auto bg-background px-4 pb-4 pt-12", HIDE_SCROLLBAR, className)}
    >
      <div data-arrive className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground">Good morning</p>
          <p className="text-sm font-semibold text-foreground">Maya Chen</p>
        </div>
        <span className={cn("flex size-8 items-center justify-center rounded-full text-muted-foreground", WELL)}>
          <BellIcon className="size-4" />
        </span>
      </div>

      <div data-arrive className="py-1">
        <p className="text-[10px] text-muted-foreground">Total balance</p>
        <p className="mt-1 text-[30px] font-bold leading-none tracking-tight tabular-nums text-foreground">$12,480.50</p>
        <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          +2.4% this month
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {ACTIONS.map((a) => (
          <button
            key={a.label}
            type="button"
            data-arrive
            className={cn(
              "flex h-14 flex-col items-center justify-center gap-1 rounded-[1.25rem] text-[9px] font-medium text-foreground",
              "transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
              "hover:bg-[#EFEFED] dark:hover:bg-background/70",
              WELL,
            )}
          >
            {a.icon}
            {a.label}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        <p data-arrive className="px-1 text-[10px] text-muted-foreground">
          Recent · {PEOPLE.length}
        </p>
        {PEOPLE.map((p) => (
          <div
            key={p.name}
            data-arrive
            className="flex items-center gap-2.5 rounded-2xl px-1.5 py-1.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50"
          >
            <Face name={p.name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-foreground">{p.name}</p>
              <p className="truncate text-[10px] text-muted-foreground">{p.note}</p>
            </div>
            <span className="text-xs font-medium tabular-nums text-foreground">{p.amount}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-1">
        <TabBar
          active={0}
          items={[<HomeIcon key="h" />, <ChartLineIcon key="c" />, <WalletIcon key="w" />, <UserRoundIcon key="u" />]}
        />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Health */

const WEEK = [
  { day: "M", value: 46 },
  { day: "T", value: 72 },
  { day: "W", value: 58 },
  { day: "T", value: 90 },
  { day: "F", value: 66 },
  { day: "S", value: 38 },
  { day: "S", value: 80 },
];

const STATS = [
  { label: "Steps", value: "8,420" },
  { label: "Active kcal", value: "512" },
  { label: "Sleep", value: "7h 42m" },
];

const RING_RADIUS = 46;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const RING_PROGRESS = 0.72;

/** A fitness app: a progress ring, three stats and the week at a glance. */
export function HealthScreen({ className }: { className?: string }) {
  const ref = useArrive<HTMLDivElement>();
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fill = ring.animate(
      [{ strokeDashoffset: RING_LENGTH }, { strokeDashoffset: RING_LENGTH * (1 - RING_PROGRESS) }],
      { duration: 1200, delay: 250, easing: SOFT_SETTLE, fill: "backwards" },
    );
    return () => fill.cancel();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("flex h-full w-full flex-col gap-4 overflow-y-auto bg-background px-4 pb-4 pt-11", HIDE_SCROLLBAR, className)}
    >
      <div data-arrive className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground">Tuesday</p>
          <p className="text-sm font-semibold text-foreground">Today</p>
        </div>
        <span className={cn("flex size-8 items-center justify-center rounded-full text-muted-foreground", WELL)}>
          <HeartIcon className="size-4" />
        </span>
      </div>

      <div data-arrive className="flex items-center gap-4 py-1">
        <div className="relative size-[104px] shrink-0">
          <svg viewBox="0 0 104 104" className="size-full -rotate-90">
            <circle cx="52" cy="52" r={RING_RADIUS} fill="none" strokeWidth="9" className="stroke-[#F0F0EE] dark:stroke-background/60" />
            <circle
              ref={ringRef}
              cx="52"
              cy="52"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="9"
              strokeLinecap="round"
              className="stroke-primary"
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={RING_LENGTH * (1 - RING_PROGRESS)}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold leading-none tabular-nums text-foreground">72%</span>
            <span className="mt-0.5 text-[8px] text-muted-foreground">of goal</span>
          </div>
        </div>
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold text-foreground">Nearly there</p>
          <p className="text-[10px] leading-snug text-muted-foreground">A 20 minute walk closes your ring.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {STATS.map((s) => (
          <div key={s.label} data-arrive className={cn("rounded-[1.25rem] px-2 py-2.5", WELL)}>
            <p className="text-xs font-semibold tabular-nums text-foreground">{s.value}</p>
            <p className="mt-0.5 text-[8px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div data-arrive>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[10px] font-medium text-foreground">This week</p>
          <span className="flex items-center gap-1 text-[9px] text-muted-foreground">
            <ZapIcon className="size-3" />5 day streak
          </span>
        </div>
        <div className="flex h-14 items-end gap-1.5">
          {WEEK.map((d, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={cn("w-full rounded-md", i === 3 ? "bg-primary" : "bg-primary/25")}
                style={{ height: `${d.value}%` }}
              />
              <span className="text-[8px] text-muted-foreground">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-1">
        <TabBar
          active={0}
          items={[<HomeIcon key="h" />, <HeartIcon key="e" />, <CalendarIcon key="c" />, <UserRoundIcon key="u" />]}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Dashboard */

const KPIS = [
  { label: "Revenue", value: "$48.2k", delta: "+12%" },
  { label: "Orders", value: "1,284", delta: "+6%" },
  { label: "Visitors", value: "32.9k", delta: "+18%" },
];

const BARS = [34, 52, 44, 68, 58, 82, 64, 90, 72, 96, 78, 100];

const ORDERS = [
  { name: "Ava Laurent", note: "Order #4821 · 2 items", amount: "$128.00" },
  { name: "Noah Kim", note: "Order #4820 · 1 item", amount: "$64.50" },
  { name: "Mila Rossi", note: "Order #4819 · 4 items", amount: "$342.00" },
];

/** A tablet admin view: icon rail, three metrics, a chart and recent orders. */
export function DashboardScreen({ className }: { className?: string }) {
  const ref = useArrive<HTMLDivElement>();
  const rail = [HomeIcon, ChartLineIcon, MessageSquareIcon, CalendarIcon, SettingsIcon];
  return (
    <div ref={ref} className={cn("flex h-full w-full gap-3 bg-background p-3", className)}>
      <div data-arrive className={cn("flex w-11 shrink-0 flex-col items-center gap-1 self-start rounded-full py-2", WELL)}>
        {rail.map((Icon, i) => (
          <span
            key={i}
            className={cn(
              "flex size-8 items-center justify-center rounded-full transition-colors duration-500",
              i === 0 ? "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
          </span>
        ))}
      </div>

      <div className={cn("flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto", HIDE_SCROLLBAR)}>
        <div data-arrive className="flex items-center justify-between gap-2 pt-1">
          <div>
            <p className="text-[10px] text-muted-foreground">Store overview</p>
            <p className="text-sm font-semibold text-foreground">Good morning, Maya</p>
          </div>
          <span className={cn("flex h-8 w-28 items-center gap-1.5 rounded-full px-2.5 text-[10px] text-muted-foreground", WELL)}>
            <SearchIcon className="size-3.5" />
            Search
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {KPIS.map((k) => (
            <div key={k.label} data-arrive className="py-1">
              <p className="text-[9px] text-muted-foreground">{k.label}</p>
              <p className="mt-1 text-base font-bold leading-none tabular-nums text-foreground">{k.value}</p>
              <span className="mt-1.5 inline-block rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-600 dark:text-emerald-400">
                {k.delta}
              </span>
            </div>
          ))}
        </div>

        <div data-arrive>
          <p className="mb-2 text-[10px] font-medium text-foreground">Sales, last 12 weeks</p>
          <div className="flex h-24 items-end gap-1.5">
            {BARS.map((h, i) => (
              <span
                key={i}
                className={cn("flex-1 rounded-md", i === BARS.length - 1 ? "bg-primary" : "bg-primary/25")}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="space-y-1 pb-1">
          <p data-arrive className="px-1 text-[10px] text-muted-foreground">
            Recent orders · {ORDERS.length}
          </p>
          {ORDERS.map((o) => (
            <div
              key={o.name}
              data-arrive
              className="flex items-center gap-2.5 rounded-2xl px-1.5 py-1.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50"
            >
              <Face name={o.name} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground">{o.name}</p>
                <p className="truncate text-[10px] text-muted-foreground">{o.note}</p>
              </div>
              <span className="text-xs font-medium tabular-nums text-foreground">{o.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
