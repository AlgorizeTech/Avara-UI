"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  HandCoins,
  Home,
  Landmark,
  Scan,
  ShieldCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface VerificationStepItem {
  id: string;
  label: string;
  badgeColor: string;
  icon: "bank" | "ownership" | "funds" | "identity" | "reps" | "ubo" | "aml";
}

export interface VerificationStackProps {
  steps?: VerificationStepItem[];
  defaultIndex?: number;
  themeColor?: string;
  className?: string;
}

export const DEFAULT_VERIFICATION_STEPS: VerificationStepItem[] = [
  {
    id: "bank-account",
    label: "Bank account",
    badgeColor: "#b88c8c",
    icon: "bank",
  },
  {
    id: "ownership",
    label: "Ownership",
    badgeColor: "#639be6",
    icon: "ownership",
  },
  {
    id: "source-of-funds",
    label: "Source of Funds",
    badgeColor: "#c59868",
    icon: "funds",
  },
  {
    id: "identity-verification",
    label: "Identity verification",
    badgeColor: "#8b3dff",
    icon: "identity",
  },
  {
    id: "representatives",
    label: "Representatives",
    badgeColor: "#68b5e8",
    icon: "reps",
  },
  {
    id: "ubo",
    label: "UBO",
    badgeColor: "#82cf6f",
    icon: "ubo",
  },
  {
    id: "aml-screening",
    label: "AML Screening",
    badgeColor: "#b88c8c",
    icon: "aml",
  },
];

function StepIcon({ kind }: { kind: VerificationStepItem["icon"] }) {
  switch (kind) {
    case "bank":
      return <Landmark className="size-4 text-white" />;
    case "ownership":
      return <Home className="size-4 text-white" />;
    case "funds":
      return <HandCoins className="size-4 text-white" />;
    case "identity":
      return <Scan className="size-4 text-white" />;
    case "reps":
    case "ubo":
      return <Users className="size-4 text-white" />;
    case "aml":
      return <ShieldCheck className="size-4 text-white" />;
  }
}

export function VerificationStack({
  steps = DEFAULT_VERIFICATION_STEPS,
  defaultIndex = 3,
  themeColor,
  className,
}: VerificationStackProps) {
  const [activeIndex, setActiveIndex] = useState(
    Math.min(Math.max(0, defaultIndex), steps.length - 1),
  );

  const stepSlotHeight = 52;
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mountedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    steps.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;
      const offset = idx - activeIndex;
      const dist = Math.abs(offset);
      const scale = Math.max(0.7, 1 - dist * 0.08);
      const opacity =
        dist === 0
          ? 1
          : dist === 1
            ? 0.94
            : dist === 2
              ? 0.82
              : dist === 3
                ? 0.56
                : 0.3;
      const y = offset * stepSlotHeight;

      if (!mountedRef.current || prefersReduced) {
        gsap.set(el, { y, scale, opacity });
      } else {
        gsap.to(el, {
          y,
          scale,
          opacity,
          duration: 0.42,
          ease: "back.out(1.2)",
          overwrite: "auto",
        });
      }
    });

    mountedRef.current = true;
  }, [activeIndex, steps]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 8) return;
    e.preventDefault();
    setActiveIndex((prev) => {
      if (e.deltaY > 0) return Math.min(prev + 1, steps.length - 1);
      return Math.max(prev - 1, 0);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, steps.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  return (
    <section
      aria-label="Verification steps stack"
      className={cn(
        "flex w-full items-center justify-center rounded-[28px] bg-[#f0efec] px-4 py-14 sm:px-10 sm:py-16 dark:bg-[#111216]",
        className,
      )}
    >
      <div
        tabIndex={0}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        className="relative flex h-[390px] w-full max-w-[390px] items-center justify-center outline-none select-none"
      >
        {steps.map((step, idx) => {
          const offset = idx - activeIndex;
          const dist = Math.abs(offset);
          const isCenter = dist === 0;
          const zIndex = 30 - dist;

          return (
            <button
              key={step.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isCenter}
              style={{ zIndex }}
              className={cn(
                "absolute flex h-[64px] w-full max-w-[348px] cursor-pointer items-center gap-3.5 rounded-[18px] px-4 text-left transition-shadow duration-300",
                isCenter
                  ? "bg-white shadow-[0_16px_38px_-10px_rgba(15,23,42,0.12)] dark:bg-[#242429] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.55)]"
                  : "bg-white/90 shadow-[0_4px_18px_-6px_rgba(15,23,42,0.06)] hover:bg-white dark:bg-[#1b1b20]/90 dark:shadow-[0_4px_18px_-6px_rgba(0,0,0,0.35)]",
              )}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-[11px] transition-all duration-300",
                  dist >= 3 && "opacity-45 saturate-50",
                )}
                style={{
                  backgroundColor:
                    isCenter && themeColor ? themeColor : step.badgeColor,
                }}
              >
                <StepIcon kind={step.icon} />
              </span>

              <span
                className={cn(
                  "truncate text-[15px] font-medium tracking-tight transition-colors duration-300",
                  isCenter
                    ? "text-neutral-950 dark:text-white"
                    : dist >= 3
                      ? "text-neutral-400 dark:text-neutral-500"
                      : "text-neutral-700 dark:text-neutral-300",
                )}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
