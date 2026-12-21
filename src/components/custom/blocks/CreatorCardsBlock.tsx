"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bookmark, BookmarkCheck, Clock, Flag, Star } from "lucide-react";
import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";
import { cn } from "@/lib/utils";

export interface CreatorCardStat {
  icon: "star" | "flag" | "clock";
  value: string;
  label: string;
}

export interface CreatorCardData {
  id: string;
  name: string;
  role: string;
  avatar: string;
  avatarBg?: string;
  toolLabel: string;
  toolIcon: "things" | "sketch";
  bannerKind?: "auto" | "cosmic" | "aurora";
  stats: CreatorCardStat[];
  ctaLabel?: string;
}

export interface CreatorCardsProps {
  card?: CreatorCardData;
  themeColor?: string;
  className?: string;
}

export const DEFAULT_CREATOR_CARD: CreatorCardData = {
  id: "liam-oconnor",
  name: "Liam O'Connor",
  role: "Visual Artist",
  avatar:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
  avatarBg: "#c7f0ea",
  toolLabel: "Things",
  toolIcon: "things",
  bannerKind: "auto",
  stats: [
    { icon: "star", value: "5.0", label: "Rating" },
    { icon: "flag", value: "$99", label: "hours" },
    { icon: "clock", value: "12", label: "Month" },
  ],
  ctaLabel: "Get In Touch",
};

function ToolBadgeIcon({ kind }: { kind: "things" | "sketch" }) {
  if (kind === "things") {
    return (
      <svg viewBox="0 0 20 20" className="size-4 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="16" height="16" rx="4" fill="#3b82f6" />
        <path
          d="M6.5 10.3 L9 12.8 L14 7.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className="size-4 shrink-0" aria-hidden="true">
      <polygon points="10,2 18,7.5 10,18 2,7.5" fill="#f59e0b" />
      <polygon points="10,2 14.5,7.5 5.5,7.5" fill="#fde047" />
      <polygon points="5.5,7.5 14.5,7.5 10,18" fill="#fbbf24" />
    </svg>
  );
}

function BannerArtwork({
  kind = "auto",
}: {
  kind?: "auto" | "cosmic" | "aurora";
}) {
  const cosmicBanner = (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(125deg, #0f172a 0%, #1e293b 32%, #312e81 55%, #db2777 76%, #f97316 90%, #3b82f6 100%)",
      }}
    >
      <svg
        viewBox="0 0 320 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <path
          d="M 20 10 L 180 110 M 70 0 L 210 120 M 140 5 L 250 115 M 0 65 L 150 20 M 110 95 L 280 30"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.8"
        />
        <circle cx="52" cy="34" r="1.3" fill="#ffffff" />
        <circle cx="118" cy="22" r="1" fill="#ffffff" />
        <circle cx="195" cy="48" r="1.5" fill="#ffffff" />
      </svg>
    </div>
  );

  const auroraBanner = (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 38% 45%, #fde047 0%, #f97316 28%, #dc2626 54%, #111827 80%, #10b981 100%)",
      }}
    >
      <div
        className="absolute -top-6 left-10 size-36 rounded-full opacity-75 blur-xl"
        style={{
          background:
            "radial-gradient(circle, #fef08a 0%, #fb7185 55%, transparent 80%)",
        }}
      />
      <div
        className="absolute -right-4 -bottom-6 size-32 rounded-full opacity-60 blur-lg"
        style={{
          background:
            "radial-gradient(circle, #34d399 0%, #0f172a 65%, transparent 85%)",
        }}
      />
    </div>
  );

  if (kind === "cosmic") return cosmicBanner;
  if (kind === "aurora") return auroraBanner;

  return (
    <>
      <div className="h-full w-full dark:hidden">{auroraBanner}</div>
      <div className="hidden h-full w-full dark:block">{cosmicBanner}</div>
    </>
  );
}

/** Animates a formatted stat string (e.g. "5.0", "$99", "12") from 0 on first view. */
function AnimatedStatValue({
  value,
  duration = 1100,
}: {
  value: string;
  duration?: number;
}) {
  const match = value.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(value);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const startCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      setDisplay(`${prefix}${(0).toFixed(decimals)}${suffix}`);
      rafId = requestAnimationFrame(tick);
    };

    const node = elRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      startCount();
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  return <span ref={elRef}>{display}</span>;
}

function CreatorProfileCard({
  card,
  themeColor,
}: {
  card: CreatorCardData;
  themeColor?: string;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="mx-auto flex w-full max-w-[325px] flex-col rounded-[36px] bg-white p-3.5 text-neutral-900 shadow-[0_32px_60px_-15px_rgba(15,23,42,0.14)] transition-transform duration-300 hover:-translate-y-1 dark:bg-[#161618] dark:text-white dark:shadow-[0_32px_60px_-15px_rgba(0,0,0,0.45)]">
      {/* Top Banner */}
      <div className="relative h-[112px] w-full overflow-hidden rounded-[24px]">
        <BannerArtwork kind={card.bannerKind} />
      </div>

      {/* Overlapping Avatar & Tool Pill */}
      <div className="relative z-10 -mt-9 flex items-end justify-between px-3.5">
        <div
          className="size-[64px] shrink-0 overflow-hidden rounded-full ring-[3px] ring-white dark:ring-[#161618]"
          style={{ backgroundColor: card.avatarBg ?? "#e5e7eb" }}
        >
          <img
            src={card.avatar}
            alt={card.name}
            className="size-full object-cover"
          />
        </div>

        <div className="mb-0.5 inline-flex items-center gap-1.5 rounded-full border border-neutral-200/75 bg-white px-3 py-1.5 text-[11.5px] font-medium text-neutral-800 shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-white/20 dark:bg-white/15 dark:text-white dark:shadow-sm">
          <ToolBadgeIcon kind={card.toolIcon} />
          <span>{card.toolLabel}</span>
        </div>
      </div>

      {/* Name, Role & Bookmark Button */}
      <div className="mt-4 flex items-center justify-between px-2.5">
        <div>
          <h3 className="text-[16.5px] leading-tight font-semibold tracking-tight">
            {card.name}
          </h3>
          <p className="mt-0.5 text-[12px] text-neutral-500 dark:text-neutral-400">
            {card.role}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSaved((prev) => !prev)}
          aria-pressed={saved}
          aria-label={`Bookmark ${card.name}`}
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200/75 bg-neutral-100/90 text-neutral-500 transition hover:bg-neutral-200/75 active:scale-95 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-white/80 dark:hover:bg-white/[0.12]"
        >
          {saved ? (
            <BookmarkCheck className="size-4 text-blue-500" />
          ) : (
            <Bookmark className="size-4" />
          )}
        </button>
      </div>

      {/* 3-Column Stats */}
      <div className="mt-5 grid grid-cols-3 gap-2 px-2.5">
        {card.stats.map((stat) => (
          <div key={stat.label} className="flex items-start gap-2">
            {stat.icon === "star" && (
              <Star className="mt-0.5 size-3.5 shrink-0 fill-amber-400 text-amber-400" />
            )}
            {stat.icon === "flag" && (
              <Flag className="mt-0.5 size-3.5 shrink-0 fill-blue-500 text-blue-500" />
            )}
            {stat.icon === "clock" && (
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-purple-500 text-white">
                <Clock className="size-2.5" />
              </span>
            )}
            <div className="leading-tight">
              <div className="text-[12.5px] font-semibold tabular-nums">
                <AnimatedStatValue value={stat.value} />
              </div>
              <div className="mt-0.5 text-[10.5px] text-neutral-500 dark:text-neutral-400">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <LiquidFillButton
        action={() => new Promise((resolve) => setTimeout(resolve, 900))}
        loadingText="Sending…"
        doneText="Request Sent"
        resetAfter={1800}
        fillClassName={
          themeColor
            ? "text-[color:var(--creator-fill)] dark:text-[color:color-mix(in_oklab,var(--creator-fill),black_24%)]"
            : "text-neutral-900 dark:text-[#2563eb]"
        }
        style={
          themeColor
            ? ({
                "--creator-cta": themeColor,
                "--creator-fill": themeColor,
              } as React.CSSProperties)
            : undefined
        }
        className="mt-5 h-11 w-full rounded-full border border-neutral-200 bg-white text-[13px] font-medium text-neutral-900 hover:bg-neutral-50 hover:opacity-100 data-[status=done]:border-transparent data-[status=done]:text-white dark:border-transparent dark:bg-[var(--creator-cta,#4b8bf5)] dark:text-white dark:shadow-[0_6px_18px_rgba(75,139,245,0.35)] dark:hover:brightness-110"
      >
        {card.ctaLabel ?? "Get In Touch"}
      </LiquidFillButton>
    </article>
  );
}

export function CreatorCards({
  card = DEFAULT_CREATOR_CARD,
  themeColor,
  className,
}: CreatorCardsProps) {
  return (
    <section
      aria-label="Creator profile card"
      className={cn(
        "flex w-full items-center justify-center rounded-[28px] bg-[#e2e3e5] px-5 py-12 sm:px-10 sm:py-16 dark:bg-[#111216]",
        className,
      )}
    >
      <CreatorProfileCard card={card} themeColor={themeColor} />
    </section>
  );
}
