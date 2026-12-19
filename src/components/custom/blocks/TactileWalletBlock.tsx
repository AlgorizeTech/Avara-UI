"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Hexagon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface WalletContact {
  id: string;
  name: string;
  bgColor: string;
  avatarUrl?: string;
  preset: "c1" | "c2" | "c3" | "c4" | "c5";
}

export interface WalletTransaction {
  id: string;
  title: string;
  timestamp: string;
  amount: string;
}

export interface TactileWalletProps {
  ownerName?: string;
  ownerAvatar?: string;
  balance?: number;
  contacts?: WalletContact[];
  transactions?: WalletTransaction[];
  themeColor?: string;
  className?: string;
}

export const DEFAULT_OWNER_AVATAR =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg";

export const DEFAULT_WALLET_CONTACTS: WalletContact[] = [
  {
    id: "c1",
    name: "Noah",
    bgColor: "#b9f3b4",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    preset: "c1",
  },
  {
    id: "c2",
    name: "Chloe",
    bgColor: "#dfd3fc",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    preset: "c2",
  },
  {
    id: "c3",
    name: "Maya",
    bgColor: "#fcd0da",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    preset: "c3",
  },
  {
    id: "c4",
    name: "Kabir",
    bgColor: "#ebd8ca",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
    preset: "c4",
  },
  {
    id: "c5",
    name: "Leo",
    bgColor: "#bae3fc",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg",
    preset: "c5",
  },
];

export const DEFAULT_WALLET_TRANSACTIONS: WalletTransaction[] = [
  {
    id: "tx-1",
    title: "Dribbble Pro",
    timestamp: "Jan 17 · 20:12",
    amount: "$60.00",
  },
  {
    id: "tx-2",
    title: "Figma Studio",
    timestamp: "Jan 15 · 14:40",
    amount: "$45.00",
  },
  {
    id: "tx-3",
    title: "Cloud Storage",
    timestamp: "Jan 12 · 09:05",
    amount: "$18.00",
  },
];

function ContactAvatarSvg({ preset }: { preset: WalletContact["preset"] }) {
  const uid = useId().replace(/:/g, "");
  if (preset === "c1") {
    return (
      <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
        <circle cx="32" cy="28" r="14" fill="#5c3d2e" />
        <path d="M18 25 C18 14, 46 14, 46 25 Z" fill="#231f20" />
        <rect x="20" y="29" width="24" height="12" rx="6" fill="#7dd3fc" />
        <circle cx="27" cy="25" r="2" fill="#18181b" />
        <circle cx="37" cy="25" r="2" fill="#18181b" />
        <path d="M16 64 C18 48, 46 48, 48 64 Z" fill="#1e293b" />
      </svg>
    );
  }
  if (preset === "c2") {
    return (
      <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
        <path d="M12 42 C12 16, 52 16, 52 42 L48 54 L16 54 Z" fill="#facc15" />
        <circle cx="32" cy="30" r="13" fill="#fde0c8" />
        <rect x="20" y="25" width="11" height="7" rx="3" fill="#f472b6" opacity="0.85" />
        <rect x="33" y="25" width="11" height="7" rx="3" fill="#f472b6" opacity="0.85" />
        <path d="M29 36 Q32 39 35 36" stroke="#c2410c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (preset === "c3") {
    return (
      <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
        <rect x="16" y="18" width="5" height="30" rx="2.5" fill="#3b261d" />
        <rect x="43" y="18" width="5" height="30" rx="2.5" fill="#3b261d" />
        <circle cx="32" cy="29" r="13" fill="#e8b896" />
        <path d="M20 23 C20 14, 44 14, 44 23 Z" fill="#3b261d" />
        <circle cx="27" cy="28" r="2" fill="#18181b" />
        <circle cx="37" cy="28" r="2" fill="#18181b" />
        <path d="M27 35 Q32 39 37 35" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (preset === "c4") {
    return (
      <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
        <circle cx="32" cy="30" r="13" fill="#d9a17a" />
        <path d="M17 24 C17 10, 47 10, 47 24 C40 20, 24 20, 17 24 Z" fill="#d97706" />
        <path d="M20 33 C20 45, 44 45, 44 33 L40 42 L24 42 Z" fill="#292524" />
        <circle cx="27" cy="28" r="2" fill="#18181b" />
        <circle cx="37" cy="28" r="2" fill="#18181b" />
        <path d="M28 35 Q32 37 36 35" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="30" r="13" fill={`url(#${uid}-skin)`} />
      <path d="M19 24 C20 13, 45 13, 45 24 Z" fill="#38bdf8" />
      <rect x="21" y="26" width="10" height="6" rx="2.5" fill="#fb923c" />
      <rect x="33" y="26" width="10" height="6" rx="2.5" fill="#fb923c" />
      <path d="M28 37 Q32 39 36 37" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function DribbbleBadgeIcon() {
  return (
    <svg viewBox="0 0 36 36" className="size-8" aria-hidden="true">
      <defs>
        <radialGradient id="db-orb" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f5d0fe" />
          <stop offset="55%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#9333ea" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill="url(#db-orb)" opacity="0.35" />
      <circle
        cx="18"
        cy="18"
        r="11"
        fill="none"
        stroke="#a855f7"
        strokeWidth="1.6"
      />
      <path
        d="M11 10 C16 15, 20 21, 23 28 M8 17 C15 17, 22 15, 27 11 M9 24 C14 19, 21 18, 28 20"
        fill="none"
        stroke="#a855f7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TactileWallet({
  ownerName = "Ana",
  ownerAvatar = DEFAULT_OWNER_AVATAR,
  balance: initialBalance = 52002.5,
  contacts = DEFAULT_WALLET_CONTACTS,
  transactions = DEFAULT_WALLET_TRANSACTIONS,
  themeColor,
  className,
}: TactileWalletProps) {
  const [balance, setBalance] = useState(initialBalance);
  const [displayBalance, setDisplayBalance] = useState(0);
  const displayRef = useRef(0);
  const hasMountedRef = useRef(false);
  const [selectedContact, setSelectedContact] = useState<string>(
    contacts[2]?.id ?? "c3",
  );
  const [showInfo, setShowInfo] = useState(false);
  const [showAllTx, setShowAllTx] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      displayRef.current = balance;
      setDisplayBalance(balance);
      return;
    }

    const from = displayRef.current;
    const to = balance;
    const duration = hasMountedRef.current ? 480 : 1150;
    hasMountedRef.current = true;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = from + (to - from) * eased;
      displayRef.current = val;
      setDisplayBalance(val);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        displayRef.current = to;
        setDisplayBalance(to);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [balance]);

  const formattedBalance = displayBalance.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const extraTx = transactions.slice(1);
  const firstTx = transactions[0];

  return (
    <section
      aria-label="Tactile balance wallet"
      className={cn(
        "flex w-full items-center justify-center rounded-[28px] bg-[#eceef1] px-4 py-10 sm:px-8 sm:py-14 dark:bg-[#111216]",
        className,
      )}
    >
      {/* Outer Tactile Squircle Shell */}
      <div
        className={cn(
          "w-full max-w-[430px] rounded-[38px] p-3.5 sm:p-4",
          "bg-gradient-to-b from-[#fafafa] to-[#f0f1f4] ring-1 ring-white/90",
          "shadow-[0_28px_65px_-16px_rgba(15,23,42,0.16),0_4px_14px_rgba(15,23,42,0.05)]",
          "dark:from-neutral-900 dark:to-neutral-950 dark:ring-white/10 dark:shadow-[0_28px_65px_-16px_rgba(0,0,0,0.65)]",
        )}
      >
        {/* Top Recessed Balance Well */}
        <div
          className={cn(
            "relative rounded-[28px] border border-white/80 px-4 pt-3.5 pb-9 sm:px-5",
            "bg-gradient-to-b from-[#f4f5f7] to-[#ebedf1]",
            "dark:border-white/5 dark:from-neutral-800/80 dark:to-neutral-900/90",
          )}
        >
          {/* Top Row: Owner & Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="size-7 overflow-hidden rounded-full bg-[#e8d5c8] ring-2 ring-white dark:ring-neutral-700">
                {ownerAvatar ? (
                  <img
                    src={ownerAvatar}
                    alt={ownerName}
                    className="size-full object-cover"
                  />
                ) : (
                  <ContactAvatarSvg preset="c3" />
                )}
              </div>
              <span className="text-[13px] font-medium text-neutral-700 dark:text-neutral-200">
                {ownerName}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowInfo((prev) => !prev)}
              aria-label="Account details"
              className="flex size-7 items-center justify-center rounded-full bg-neutral-200/75 font-serif text-[12px] text-neutral-500 italic transition hover:bg-neutral-200 dark:bg-neutral-700/70 dark:text-neutral-300 dark:hover:bg-neutral-700"
            >
              i
            </button>
          </div>

          <div
            className={cn(
              "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              showInfo
                ? "mt-2 grid-rows-[1fr] opacity-100"
                : "mt-0 grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <div className="rounded-xl bg-white/90 px-3 py-2 text-center text-[11px] text-neutral-500 shadow-sm dark:bg-neutral-800 dark:text-neutral-300">
                Checking · USD · Instant transfers enabled
              </div>
            </div>
          </div>

          {/* Balance Label & Amount */}
          <div className="mt-2 flex flex-col items-center text-center">
            <span className="rounded-full bg-neutral-200/65 px-3.5 py-1 text-[9.5px] font-medium tracking-[0.08em] text-neutral-500 uppercase dark:bg-neutral-700/70 dark:text-neutral-300">
              YOUR BALANCE
            </span>
            <div className="mt-2.5 text-[32px] leading-none font-semibold tracking-[-0.03em] text-neutral-950 tabular-nums sm:text-[38px] dark:text-white">
              $ {formattedBalance}
            </div>
          </div>
        </div>

        {/* Floating Contact Avatars Row */}
        <div className="relative z-10 -mt-6 flex items-center justify-center gap-2 sm:gap-2.5">
          {contacts.map((contact) => {
            const isSelected = contact.id === selectedContact;
            return (
              <button
                key={contact.id}
                type="button"
                onClick={() => setSelectedContact(contact.id)}
                title={contact.name}
                aria-label={`Select ${contact.name}`}
                style={{ backgroundColor: contact.bgColor }}
                className={cn(
                  "size-11 overflow-hidden rounded-full ring-2 transition-all duration-200 hover:-translate-y-1 hover:scale-105 sm:size-12",
                  isSelected
                    ? "scale-105 ring-neutral-900 shadow-md dark:ring-white"
                    : "ring-white shadow-sm dark:ring-neutral-800",
                )}
              >
                {contact.avatarUrl ? (
                  <img
                    src={contact.avatarUrl}
                    alt={contact.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <ContactAvatarSvg preset={contact.preset} />
                )}
              </button>
            );
          })}
        </div>

        {/* Last Transaction Section */}
        <div
          className={cn(
            "mt-3.5 rounded-[24px] border border-white/85 p-3.5 sm:p-4",
            "bg-gradient-to-b from-[#f6f7f9] to-[#eef0f3]",
            "dark:border-white/5 dark:from-neutral-800/60 dark:to-neutral-900/75",
          )}
        >
          <div className="flex items-center justify-between px-0.5">
            <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
              Last transaction
            </span>
            <button
              type="button"
              onClick={() => setShowAllTx((prev) => !prev)}
              className="text-[11px] font-medium text-neutral-700 underline underline-offset-2 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              {showAllTx ? "Show less" : "View all"}
            </button>
          </div>

          <div className="mt-2.5">
            {firstTx && (
              <div className="flex items-center justify-between rounded-[18px] bg-white/95 px-3 py-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:bg-neutral-800/90">
                <div className="flex items-center gap-3">
                  <DribbbleBadgeIcon />
                  <div>
                    <div className="text-[13px] font-semibold tracking-tight text-neutral-900 dark:text-white">
                      {firstTx.title}
                    </div>
                    <div className="text-[10.5px] text-neutral-400 dark:text-neutral-500">
                      {firstTx.timestamp}
                    </div>
                  </div>
                </div>
                <span className="text-[14.5px] font-semibold text-neutral-900 tabular-nums dark:text-white">
                  {firstTx.amount}
                </span>
              </div>
            )}

            {extraTx.length > 0 && (
              <div
                className={cn(
                  "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  showAllTx
                    ? "mt-2 grid-rows-[1fr] opacity-100"
                    : "mt-0 grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="space-y-2 overflow-hidden">
                  {extraTx.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between rounded-[18px] bg-white/95 px-3 py-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:bg-neutral-800/90"
                    >
                      <div className="flex items-center gap-3">
                        <DribbbleBadgeIcon />
                        <div>
                          <div className="text-[13px] font-semibold tracking-tight text-neutral-900 dark:text-white">
                            {tx.title}
                          </div>
                          <div className="text-[10.5px] text-neutral-400 dark:text-neutral-500">
                            {tx.timestamp}
                          </div>
                        </div>
                      </div>
                      <span className="text-[14.5px] font-semibold text-neutral-900 tabular-nums dark:text-white">
                        {tx.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label="Wallet settings"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white bg-gradient-to-b from-white to-[#f0f2f5] text-neutral-700 shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition hover:scale-[1.03] active:scale-[0.97] sm:size-12 dark:border-neutral-700 dark:from-neutral-800 dark:to-neutral-900 dark:text-neutral-200"
          >
            <Hexagon className="size-4" />
          </button>

          <button
            type="button"
            aria-label="Swap currency"
            onClick={() => setBalance(initialBalance)}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white bg-gradient-to-b from-white to-[#f0f2f5] text-neutral-700 shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition hover:scale-[1.03] active:scale-[0.97] sm:size-12 dark:border-neutral-700 dark:from-neutral-800 dark:to-neutral-900 dark:text-neutral-200"
          >
            <ArrowUpDown className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => setBalance((b) => b + 250)}
            className="flex h-11 flex-1 items-center justify-center gap-1 rounded-full border border-white bg-gradient-to-b from-white to-[#f0f2f5] px-3 text-[13.5px] font-medium text-neutral-900 shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition hover:scale-[1.02] active:scale-[0.98] sm:h-12 sm:text-[14px] dark:border-neutral-700 dark:from-neutral-800 dark:to-neutral-900 dark:text-neutral-100"
          >
            <span>Receive</span>
            <ArrowDown className="size-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setBalance((b) => Math.max(0, b - 60))}
            style={
              themeColor
                ? { background: themeColor }
                : undefined
            }
            className={cn(
              "flex h-11 flex-1 items-center justify-center gap-1 rounded-full px-3 text-[13.5px] font-medium text-white transition hover:scale-[1.02] active:scale-[0.98] sm:h-12 sm:text-[14px]",
              "bg-[radial-gradient(ellipse_at_50%_15%,#52525b_0%,#18181b_55%,#09090b_100%)]",
              "shadow-[0_8px_20px_rgba(0,0,0,0.28),inset_0_1px_1px_rgba(255,255,255,0.35)]",
            )}
          >
            <span>Send</span>
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
