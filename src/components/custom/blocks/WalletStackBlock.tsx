"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { blurIn, useBlurReveal, useSwapBlur } from "@/lib/animate";
import { LockIcon, PlusIcon } from "@/components/custom/ui/animated-icons";
import { WALLET_FOCUS, WALLET_LIQUID_FILL, WALLET_LIQUID_PRIMARY, WALLET_LIQUID_WELL, WALLET_TRAY } from "@/components/custom/ui/wallet-parts";
import { LiquidFillButton } from "./LiquidFillButton";

// ==========================================
// TYPES & DATA
// ==========================================
export interface WalletStackActivity {
  id: string;
  label: string;
  date: string;
  /** Shown as written, for example "-$42.10". */
  amount: string;
}

export interface WalletStackCard {
  id: string;
  /** The product name on the card, for example "Everyday". */
  name: string;
  /** Current balance in major units. Top ups add to it. */
  balance: number;
  /** ISO currency code used to format the balance. Defaults to "USD". */
  currency?: string;
  /** The last four digits. The rest are shown masked. */
  last4: string;
  /** The name printed on the card. */
  holder: string;
  expiry: string;
  /** The mark in the bottom right corner, for example "DEBIT". */
  tag?: string;
  /** Tailwind gradient classes for the card face, for example "from-zinc-800 to-black". */
  gradient: string;
  /** Text colour on the face: `light` text for dark cards, `dark` text for bright ones. */
  tone?: "light" | "dark";
  activity?: WalletStackActivity[];
}

export type WalletStackAction = "top-up" | "freeze";

export interface WalletStackProps extends React.HTMLAttributes<HTMLDivElement> {
  cards?: WalletStackCard[];
  /** The card that starts open. Leave out to start with the stack closed. */
  defaultActiveId?: string | null;
  /** The brand wordmark printed top left on every card. */
  issuer?: string;
  /** How much one tap on Top up adds, in major units. */
  topUpAmount?: number;
  onActiveChange?: (id: string | null) => void;
  onAction?: (action: WalletStackAction, card: WalletStackCard) => void;
  /** Prompt under the closed stack. Pass "" to hide it. */
  hint?: string;
}

export const DEFAULT_STACK_CARDS: WalletStackCard[] = [
  {
    id: "everyday",
    name: "Everyday",
    balance: 4820.4,
    last4: "9142",
    holder: "ALEX MORGAN",
    expiry: "08/29",
    tag: "DEBIT",
    gradient: "from-zinc-700 via-zinc-900 to-black",
    tone: "light",
    activity: [
      { id: "a1", label: "Blue Bottle Coffee", date: "Today", amount: "-$6.50" },
      { id: "a2", label: "Salary", date: "Yesterday", amount: "+$3,200.00" },
      { id: "a3", label: "Trainline", date: "Mon", amount: "-$41.80" },
    ],
  },
  {
    id: "savings",
    name: "Savings",
    balance: 18240,
    last4: "3058",
    holder: "ALEX MORGAN",
    expiry: "11/28",
    tag: "SAVINGS",
    gradient: "from-amber-300 via-amber-400 to-orange-400",
    tone: "dark",
    activity: [
      { id: "b1", label: "Monthly transfer", date: "Today", amount: "+$500.00" },
      { id: "b2", label: "Interest", date: "Dec 1", amount: "+$38.20" },
      { id: "b3", label: "Holiday fund", date: "Nov 24", amount: "-$300.00" },
    ],
  },
  {
    id: "travel",
    name: "Travel",
    balance: 2310.75,
    currency: "EUR",
    last4: "4829",
    holder: "ALEX MORGAN",
    expiry: "09/30",
    tag: "DEBIT",
    gradient: "from-sky-500 via-blue-600 to-indigo-700",
    tone: "light",
    activity: [
      { id: "c1", label: "Air Lisboa", date: "Today", amount: "-€212.00" },
      { id: "c2", label: "Hotel Alma", date: "Sat", amount: "-€486.40" },
      { id: "c3", label: "Top up", date: "Nov 28", amount: "+€1,000.00" },
    ],
  },
  {
    id: "business",
    name: "Business",
    balance: 9640.1,
    last4: "7716",
    holder: "ALEX MORGAN",
    expiry: "02/31",
    tag: "CREDIT",
    gradient: "from-emerald-500 via-emerald-600 to-teal-700",
    tone: "light",
    activity: [
      { id: "d1", label: "Figma", date: "Today", amount: "-$45.00" },
      { id: "d2", label: "Invoice #1042", date: "Fri", amount: "+$2,400.00" },
      { id: "d3", label: "AWS", date: "Thu", amount: "-$187.31" },
    ],
  },
];

// ==========================================
// LAYOUT
// ==========================================
/** ISO/IEC 7810 ID-1, the size of every bank card: 85.60 x 53.98 mm. */
const CARD_RATIO = 85.6 / 53.98;
/** Corner radius of a real card (3.18 mm) as a share of its width. */
const CORNER = 3.18 / 85.6;
const FALLBACK_WIDTH = 420;
/** The share of a card's height that shows while the stack is closed. */
const PEEK = 0.24;
/** How far each card in the pile under the open card sits below the one above it. */
const PILE = 18;
const SHRINK = 0.04;

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const RAISED_SHADOW = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";

const money = (value: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value);

// ==========================================
// PRIVATE PARTS
// ==========================================
/** The gold EMV chip: 11.7 x 8.4 mm on a real card, with its contact pads. */
function Chip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 34" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="wallet-stack-chip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4dc9a" />
          <stop offset="0.5" stopColor="#d6a94c" />
          <stop offset="1" stopColor="#f0cf7e" />
        </linearGradient>
      </defs>
      <rect width="48" height="34" rx="6" fill="url(#wallet-stack-chip)" />
      <g fill="none" stroke="#8a6a22" strokeOpacity="0.55" strokeWidth="1">
        <path d="M0 11h14a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H0M48 11H34a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h14" />
        <path d="M17 17h14M24 0v8M24 26v8" />
        <rect x="17" y="8" width="14" height="18" rx="3" />
      </g>
    </svg>
  );
}

/** The contactless mark: four arcs. */
function Contactless({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <path d="M8 6.5a8 8 0 0 1 0 11" />
      <path d="M12 4a12 12 0 0 1 0 16" />
      <path d="M16 1.5a16 16 0 0 1 0 21" />
    </svg>
  );
}

// ==========================================
// MAIN COMPONENT: WALLET STACK
// ==========================================
export function WalletStack({
  cards = DEFAULT_STACK_CARDS,
  defaultActiveId = null,
  issuer = "PINSTACK",
  topUpAmount = 50,
  onActiveChange,
  onAction,
  hint = "Tap a card to open it",
  className,
  onKeyDown,
  ...props
}: WalletStackProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [width, setWidth] = useState(FALLBACK_WIDTH);
  const [activeId, setActiveId] = useState<string | null>(defaultActiveId);
  const [frozen, setFrozen] = useState<Record<string, boolean>>({});
  // What each card has gained from Top up: the amount and the new activity rows.
  const [topUps, setTopUps] = useState<Record<string, { total: number; items: WalletStackActivity[] }>>({});
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  useBlurReveal(rootRef);
  useSwapBlur(panelRef, activeId ?? "none", 280);

  useLayoutEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const measure = () => setWidth(node.clientWidth || FALLBACK_WIDTH);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const cardHeight = width / CARD_RATIO;
  const peek = cardHeight * PEEK;
  const count = cards.length;
  const activeIndex = cards.findIndex((card) => card.id === activeId);
  const open = activeIndex >= 0;
  const active = open ? cards[activeIndex] : null;
  const gained = active ? (topUps[active.id]?.total ?? 0) : 0;

  // The balance and the new row blur in after a top up.
  useEffect(() => {
    if (!lastAdded) return;
    const root = panelRef.current;
    if (!root) return;
    listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-balance], [data-new]")), 55);
  }, [lastAdded, gained]);

  const select = (id: string | null) => {
    setActiveId(id);
    setLastAdded(null);
    onActiveChange?.(id);
  };

  const topUp = (card: WalletStackCard) => {
    const id = `${card.id}-top-${(topUps[card.id]?.items.length ?? 0) + 1}`;
    const row: WalletStackActivity = {
      id,
      label: "Top up",
      date: "Just now",
      amount: `+${money(topUpAmount, card.currency)}`,
    };
    setTopUps((prev) => ({
      ...prev,
      [card.id]: { total: (prev[card.id]?.total ?? 0) + topUpAmount, items: [row, ...(prev[card.id]?.items ?? [])] },
    }));
    setLastAdded(id);
    onAction?.("top-up", card);
  };

  // Closed, the cards overlap like a Wallet pass list, each later card in front.
  // Open, the chosen card lifts to the top and the rest tuck under it as a pile.
  const place = (index: number) => {
    if (!open) return { y: index * peek, scale: 1, z: index + 1 };
    if (index === activeIndex) return { y: 0, scale: 1, z: count + 1 };
    const rank = index < activeIndex ? index : index - 1;
    return { y: (rank + 1) * PILE, scale: 1 - SHRINK * (rank + 1), z: count - rank };
  };
  const stackHeight = cards.reduce((tallest, _, index) => {
    const { y, scale } = place(index);
    return Math.max(tallest, y + cardHeight * scale);
  }, 0);

  const frozenNow = active ? !!frozen[active.id] : false;
  const activity = active ? [...(topUps[active.id]?.items ?? []), ...(active.activity ?? [])] : [];

  return (
    <div
      ref={rootRef}
      data-reveal-root
      className={cn("mx-auto w-full max-w-[420px] select-none", className)}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === "Escape" && open) select(null);
      }}
      {...props}
    >
      <div
        role="group"
        aria-label="Cards"
        className={cn("relative transition-[height] duration-700 motion-reduce:transition-none", SETTLE)}
        style={{ height: stackHeight }}
      >
        {cards.map((card, index) => {
          const { y, scale, z } = place(index);
          const isActive = index === activeIndex;
          const isFrozen = !!frozen[card.id];
          const light = (card.tone ?? "light") === "light";
          const balance = card.balance + (topUps[card.id]?.total ?? 0);
          return (
            <div
              key={card.id}
              className={cn(
                "absolute inset-x-0 top-0 transition-transform duration-700 motion-reduce:transition-none",
                SETTLE,
              )}
              style={{
                height: cardHeight,
                zIndex: z,
                transform: `translateY(${y}px) scale(${scale})`,
                transformOrigin: "top center",
              }}
            >
              <button
                type="button"
                data-reveal
                aria-expanded={isActive}
                aria-label={`${card.name} card ending ${card.last4}, ${money(balance, card.currency)}. ${isActive ? "Close" : "Open"}`}
                onClick={() => select(isActive ? null : card.id)}
                className={cn(
                  "relative block h-full w-full cursor-pointer overflow-hidden bg-gradient-to-br text-left",
                  "transition-[box-shadow,filter] duration-500 motion-reduce:transition-none",
                  SETTLE,
                  WALLET_FOCUS,
                  card.gradient,
                  light ? "text-white" : "text-zinc-900",
                  isActive ? RAISED_SHADOW : SURFACE_SHADOW,
                  isFrozen && "saturate-[0.2]",
                )}
                style={{ borderRadius: width * CORNER, containerType: "inline-size" }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent"
                />
                {/* Everything is placed in shares of the card width, so a narrow card keeps the same proportions. */}
                <span className="absolute inset-x-[6%] top-[9%] flex items-start justify-between">
                  <span className="flex flex-col leading-none">
                    <span className="text-[3.6cqw] font-bold uppercase tracking-[0.18em]">{issuer}</span>
                    <span className="mt-[1.6cqw] text-[3cqw] font-medium opacity-75">
                      {isFrozen ? "Frozen" : card.name}
                    </span>
                  </span>
                  <Contactless className="w-[6cqw] rotate-0 opacity-90" />
                </span>
                <Chip className="absolute left-[6%] top-[38%] w-[13.4cqw]" />
                <span className="absolute inset-x-[6%] top-[62%] text-[5.6cqw] font-medium leading-none tracking-[0.12em] tabular-nums [text-shadow:0_1px_1px_rgba(0,0,0,0.25)]">
                  •••• •••• •••• {card.last4}
                </span>
                <span className="absolute inset-x-[6%] bottom-[9%] flex items-end justify-between leading-none">
                  <span className="flex flex-col gap-[1.2cqw]">
                    <span className="text-[2.2cqw] font-medium uppercase tracking-[0.12em] opacity-70">Valid thru</span>
                    <span className="text-[3.4cqw] font-medium uppercase tracking-[0.1em] tabular-nums">
                      {card.expiry}
                      <span className="ml-[4cqw]">{card.holder}</span>
                    </span>
                  </span>
                  {card.tag && <span className="text-[4.6cqw] font-bold italic tracking-wider">{card.tag}</span>}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div ref={panelRef}>
        {active ? (
          <div className={cn("mt-4 p-4", WALLET_TRAY)}>
            <div data-swap data-reveal className="flex items-end justify-between gap-3 px-1">
              <div>
                <p className="text-xs text-muted-foreground">Available balance</p>
                <p
                  data-balance
                  className="text-3xl font-semibold tabular-nums tracking-tight text-foreground"
                >
                  {money(active.balance + gained, active.currency)}
                </p>
              </div>
              <p className="pb-1 text-xs text-muted-foreground">
                •••• {active.last4} · {active.expiry}
              </p>
            </div>

            <div data-swap data-reveal className="mt-4 grid grid-cols-2 gap-2">
              <LiquidFillButton
                key={`top-${active.id}`}
                fillClassName={WALLET_LIQUID_FILL}
                disabled={frozenNow}
                action={() => topUp(active)}
                loadingText="Adding"
                doneText={`Added ${money(topUpAmount, active.currency).replace(/\.00$/, "")}`}
                holdMs={1500}
                resetAfter={300}
                className={cn("gap-2", WALLET_LIQUID_PRIMARY, "disabled:cursor-not-allowed disabled:opacity-55")}
              >
                <PlusIcon className="size-4" />
                Top up {money(topUpAmount, active.currency).replace(/\.00$/, "")}
              </LiquidFillButton>
              <LiquidFillButton
                key={`freeze-${active.id}`}
                fillClassName={WALLET_LIQUID_FILL}
                aria-pressed={frozenNow}
                action={() => {
                  setFrozen((prev) => ({ ...prev, [active.id]: !prev[active.id] }));
                  onAction?.("freeze", active);
                }}
                // The click commits at once, so `frozenNow` is already the new state while the button works.
                loadingText={frozenNow ? "Freezing" : "Unfreezing"}
                doneText={frozenNow ? "Card frozen" : "Card unfrozen"}
                holdMs={1500}
                resetAfter={300}
                className={cn("gap-2", WALLET_LIQUID_WELL)}
              >
                <LockIcon className="size-4" />
                {frozenNow ? "Unfreeze" : "Freeze"}
              </LiquidFillButton>
            </div>

            {activity.length > 0 && (
              <div className="mt-4">
                <p data-swap data-reveal className="px-1 text-xs text-muted-foreground">
                  Recent · {activity.length}
                </p>
                {/* Five rows show at once; more scroll inside the card instead of growing the preview. The bottom padding
                    gives rows that blur in from below room, so the scrollbar does not flash during the reveal. */}
                <ul
                  ref={listRef}
                  className="-mb-4 mt-1 max-h-60 overscroll-contain pb-4 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:thin]"
                >
                  {activity.map((item) => (
                    <li
                      key={item.id}
                      data-swap={item.id === lastAdded ? undefined : ""}
                      data-new={item.id === lastAdded ? "" : undefined}
                      data-reveal
                      className="flex items-center justify-between gap-3 rounded-2xl px-2 py-1.5"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-foreground">{item.label}</span>
                        <span className="block text-xs text-muted-foreground">{item.date}</span>
                      </span>
                      <span
                        className={cn(
                          "shrink-0 text-sm font-medium tabular-nums",
                          item.amount.startsWith("+") ? "text-emerald-600 dark:text-emerald-400" : "text-foreground",
                        )}
                      >
                        {item.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          hint && (
            <p data-swap data-reveal className="mt-4 text-center text-xs text-muted-foreground">
              {hint}
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default WalletStack;
