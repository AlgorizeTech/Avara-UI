"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  Bell,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  LayoutGrid,
  Menu,
  Mic,
  Moon,
  Search,
  Share,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  ThermometerSnowflake,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import { TemplatePage, type TemplatePreviewTab } from "@/components/site/TemplatePage";
import { Iphone16ProMockup } from "@/components/custom/blocks/MobileMockupBlock";
import { plusJakartaSans, poppins } from "@/assets/fonts";
import { cn } from "@/lib/utils";

function HomioAnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
  useLocale = false,
  prefersReducedMotion,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  useLocale?: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }
    if (!inView) return;

    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, prefersReducedMotion]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : useLocale
        ? Math.round(value).toLocaleString("en-US")
        : String(Math.round(value));

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 * Inline SVG Store Icons & Technician Avatars (zero external dependencies)
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

function PhoneStatusIcons({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center",
        compact ? "gap-0.5" : "gap-1",
      )}
      aria-hidden
    >
      {/* 4-bar cellular signal */}
      <svg
        viewBox="0 0 16 12"
        fill="currentColor"
        className={compact ? "h-2 w-2.5" : "h-2.5 w-3"}
      >
        <rect x="1" y="8" width="2.2" height="3" rx="0.6" />
        <rect x="4.8" y="6" width="2.2" height="5" rx="0.6" />
        <rect x="8.6" y="3.5" width="2.2" height="7.5" rx="0.6" />
        <rect x="12.4" y="1" width="2.2" height="10" rx="0.6" />
      </svg>
      {/* Wi-Fi */}
      <svg
        viewBox="0 0 16 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={compact ? "h-2 w-2.5" : "h-2.5 w-3"}
      >
        <path d="M2 4.5a8.5 8.5 0 0 1 12 0" />
        <path d="M4.6 7.2a4.8 4.8 0 0 1 6.8 0" />
        <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
      </svg>
      {/* Battery */}
      <svg
        viewBox="0 0 22 12"
        fill="none"
        className={compact ? "h-2 w-3.5" : "h-2.5 w-4.5"}
      >
        <rect
          x="1"
          y="1.5"
          width="17"
          height="9"
          rx="2.4"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <rect x="2.8" y="3.3" width="13.4" height="5.4" rx="1.2" fill="currentColor" />
        <path d="M19.5 4.2v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.77 1.77 0 01-.41-1.14V2.954c0-.43.153-.826.409-1.14z" fill="#32BBFF" />
      <path d="M17.203 8.589L13.792 12l3.411 3.411 3.854-2.18c.697-.395.697-1.067 0-1.462l-3.854-2.18z" fill="#FFCE00" />
      <path d="M3.61 22.186L13.792 12l3.411 3.411-11.98 6.774c-.587.332-1.246.277-1.613 0z" fill="#F04A44" />
      <path d="M3.609 1.814c.367-.277 1.026-.332 1.614 0l11.98 6.775L13.792 12 3.609 1.814z" fill="#00F076" />
    </svg>
  );
}

const PARTNER_LOGOS = [
  {
    name: "Dropbox",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 22" fill="currentColor" className="size-5 shrink-0" aria-hidden>
          <path d="M6.02 0L0 3.84l6.02 3.84L12 3.84 6.02 0zm11.96 0L12 3.84l5.98 3.84L24 3.84 17.98 0zM0 11.52l6.02 3.84L12 11.52 6.02 7.68 0 11.52zm17.98-3.84L12 11.52l5.98 3.84L24 11.52l-6.02-3.84zM6.02 16.64L12 20.48l5.98-3.84L12 12.8l-5.98 3.84z" />
        </svg>
        <span className="text-[16px] font-bold tracking-tight">Dropbox</span>
      </span>
    ),
  },
  {
    name: "Leadpages",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 22" fill="currentColor" className="size-5 shrink-0" aria-hidden>
          <path d="M12 1L2 6.5 12 12l10-5.5L12 1zm0 8.8L4.2 5.5 2 6.7 12 12.2l10-5.5-2.2-1.2L12 9.8zm0 4.4L4.2 9.9 2 11.1 12 16.6l10-5.5-2.2-1.2-7.8 4.3zm0 4.4L4.2 14.3 2 15.5 12 21l10-5.5-2.2-1.2-7.8 4.3z" />
        </svg>
        <span className="text-[16px] font-semibold tracking-tight">
          Leadpages<sup className="text-[8px] ml-0.5">®</sup>
        </span>
      </span>
    ),
  },
  {
    name: "Framer",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 16 24" fill="currentColor" className="h-5 w-3.5 shrink-0" aria-hidden>
          <path d="M0 0h16v8H8L0 0zm0 8h8l8 8H0V8zm0 8h8v8l-8-8z" />
        </svg>
        <span className="text-[16px] font-semibold tracking-tight">Framer</span>
      </span>
    ),
  },
  {
    name: "Stacker",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5 shrink-0" aria-hidden>
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
          <polyline points="3,7 12,12 21,7" />
          <polyline points="3,17 12,12 21,17" />
          <line x1="12" y1="2" x2="12" y2="12" />
        </svg>
        <span className="text-[16px] font-semibold tracking-tight">Stacker</span>
      </span>
    ),
  },
  {
    name: "unbounce",
    render: () => (
      <span className="inline-flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0" aria-hidden>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2.4 14.2c-1.8 0-3.1-1.3-3.1-3.4V8.5h2.2v4.1c0 1 .5 1.6 1.3 1.6.9 0 1.4-.6 1.4-1.6V8.5h2.2v4.3c0 2.1-1.3 3.4-4 3.4zm6.3-1.1l-1.9 1.9v-8.5l1.9-1.9v8.5z" />
        </svg>
        <span className="text-[16px] font-bold tracking-tight">unbounce</span>
      </span>
    ),
  },
];

const HOMIO_AVATAR_URLS: Record<
  "orange-helmet" | "yellow-helmet" | "white-helmet" | "blue-vest" | "john",
  string
> = {
  "orange-helmet":
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  "yellow-helmet":
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  "white-helmet":
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  "blue-vest":
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
  john: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
};

function TechnicianAvatar({
  variant = "orange-helmet",
  className,
}: {
  variant?: "orange-helmet" | "yellow-helmet" | "white-helmet" | "blue-vest" | "john";
  className?: string;
}) {
  return (
    <img
      src={HOMIO_AVATAR_URLS[variant]}
      alt=""
      aria-hidden="true"
      className={cn("rounded-[14px] object-cover", className)}
    />
  );
}

function TestimonialQuoteIcon({
  active,
  isDark,
  prefersReducedMotion,
}: {
  active: boolean;
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const strokeColor = active
    ? "var(--primary)"
    : isDark
      ? "rgba(255,255,255,0.16)"
      : "#D4D4D8";

  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      className="h-7 w-9 shrink-0 select-none"
      aria-hidden
    >
      {/* Left quote mark (0% -> 100% -> 0% smooth drawing loop) */}
      <motion.path
        d="M14 5C9.5 5 6 8.5 6 13.5V22H14V14H9.5C9.5 11.2 11.4 9.2 14 9V5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={
          active && !prefersReducedMotion
            ? { pathLength: [0, 1, 0], opacity: [0.3, 1, 0.3] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          active && !prefersReducedMotion
            ? {
                duration: 3.8,
                ease: "easeInOut",
                repeat: Infinity,
              }
            : { duration: 0.3 }
        }
      />
      {/* Right quote mark (staggered 0% -> 100% -> 0% loop) */}
      <motion.path
        d="M30 5C25.5 5 22 8.5 22 13.5V22H30V14H25.5C25.5 11.2 27.4 9.2 30 9V5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={
          active && !prefersReducedMotion
            ? { pathLength: [0, 1, 0], opacity: [0.3, 1, 0.3] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          active && !prefersReducedMotion
            ? {
                duration: 3.8,
                delay: 0.25,
                ease: "easeInOut",
                repeat: Infinity,
              }
            : { duration: 0.3 }
        }
      />
    </svg>
  );
}

function HomioAnimatedLogo({
  isDark,
  prefersReducedMotion,
  className = "text-[24px] @sm:text-[26px]",
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
  className?: string;
}) {
  const baseGray = isDark ? "#52525B" : "#D4D4D8";
  const circlePath = "M12 3.5 A8.5 8.5 0 1 1 11.99 3.5 Z";

  const shimmerStyle = {
    backgroundImage: isDark
      ? "linear-gradient(110deg, var(--primary) 0%, var(--primary) 38%, color-mix(in oklab, var(--primary) 42%, white) 50%, var(--primary) 62%, var(--primary) 100%)"
      : "linear-gradient(110deg, var(--primary) 0%, var(--primary) 38%, color-mix(in oklab, var(--primary) 45%, white) 50%, var(--primary) 62%, var(--primary) 100%)",
    backgroundSize: "220% 100%",
  };

  const shimmerAnimate = prefersReducedMotion
    ? undefined
    : { backgroundPosition: ["120% 0%", "-120% 0%"] };

  const shimmerTransition = prefersReducedMotion
    ? undefined
    : { duration: 4.5, ease: "easeInOut" as const, repeat: Infinity };

  return (
    <span
      aria-label="HOMIO"
      className={cn(
        "inline-flex items-center shrink-0 font-extrabold tracking-tight select-none leading-none",
        className,
      )}
    >
      <motion.span
        animate={shimmerAnimate}
        transition={shimmerTransition}
        style={shimmerStyle}
        className="bg-clip-text text-transparent"
      >
        H
      </motion.span>
      {/* Middle "O" with gray base + orange stroke drawing animation */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="mx-[0.02em] h-[0.76em] w-[0.76em] shrink-0"
        aria-hidden
      >
        <path
          d={circlePath}
          stroke={baseGray}
          strokeWidth={3.8}
          strokeLinecap="round"
        />
        <motion.path
          d={circlePath}
          stroke="var(--primary)"
          strokeWidth={3.8}
          strokeLinecap="round"
          initial={false}
          animate={
            prefersReducedMotion
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: [0, 1, 0], opacity: [0, 1, 0] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 3.6, ease: "easeInOut", repeat: Infinity }
          }
        />
      </svg>
      <motion.span
        animate={shimmerAnimate}
        transition={shimmerTransition}
        style={shimmerStyle}
        className="bg-clip-text text-transparent"
      >
        MIO
      </motion.span>
    </span>
  );
}

function AnimatedGridIcon({
  isDark,
  prefersReducedMotion,
  className = "size-4",
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
  className?: string;
}) {
  const baseGray = isDark ? "rgba(255,255,255,0.22)" : "color-mix(in oklab, var(--primary) 45%, white)";
  const cells = [
    "M4 3 H9 A1 1 0 0 1 10 4 V9 A1 1 0 0 1 9 10 H4 A1 1 0 0 1 3 9 V4 A1 1 0 0 1 4 3 Z",
    "M15 3 H20 A1 1 0 0 1 21 4 V9 A1 1 0 0 1 20 10 H15 A1 1 0 0 1 14 9 V4 A1 1 0 0 1 15 3 Z",
    "M15 14 H20 A1 1 0 0 1 21 15 V20 A1 1 0 0 1 20 21 H15 A1 1 0 0 1 14 20 V15 A1 1 0 0 1 15 14 Z",
    "M4 14 H9 A1 1 0 0 1 10 15 V20 A1 1 0 0 1 9 21 H4 A1 1 0 0 1 3 20 V15 A1 1 0 0 1 4 14 Z",
  ];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {cells.map((d, idx) => (
        <path key={`base-${idx}`} d={d} stroke={baseGray} />
      ))}
      {cells.map((d, idx) => (
        <motion.path
          key={`draw-${idx}`}
          d={d}
          stroke="var(--primary)"
          initial={false}
          animate={
            prefersReducedMotion
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: [0, 1, 0], opacity: [0, 1, 0] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 3.4,
                  delay: idx * 0.22,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
          }
        />
      ))}
    </svg>
  );
}

function FooterSocialButton({
  label,
  delaySec,
  prefersReducedMotion,
  isDark,
  children,
}: {
  label: string;
  delaySec: number;
  prefersReducedMotion: boolean | null;
  isDark: boolean;
  children: (drawProps: {
    animate: { pathLength: number | number[]; opacity: number | number[] };
    transition: Record<string, unknown>;
    baseGray: string;
  }) => React.ReactNode;
}) {
  const drawProps = prefersReducedMotion
    ? {
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: 0 },
      }
    : {
        animate: { pathLength: [0, 1, 0], opacity: [0, 1, 0] },
        transition: {
          duration: 3.6,
          delay: delaySec,
          ease: "easeInOut",
          repeat: Infinity,
        },
      };

  const baseGray = isDark ? "#52525B" : "#D4D4D8";

  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer",
        isDark ? "bg-white/10" : "bg-white",
      )}
    >
      {children({ ...drawProps, baseGray })}
    </button>
  );
}

/** Staggered word-by-word bounce wave entrance for CTA copy. */
function BounceWaveText({
  text,
  prefersReducedMotion,
  baseDelay = 0,
  stepDelay = 0.055,
}: {
  text: string;
  prefersReducedMotion: boolean | null;
  baseDelay?: number;
  stepDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 18, scale: 0.9 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 420,
                    damping: 13,
                    mass: 0.75,
                    delay: baseDelay + idx * stepDelay,
                  }
            }
            className="inline-block"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/** Drawing + directional-glide animated arrow icon for slider navigation. */
function AnimatedArrowIcon({
  direction,
  prefersReducedMotion,
  className = "size-4",
}: {
  direction: "left" | "right";
  prefersReducedMotion: boolean | null;
  className?: string;
}) {
  const isLeft = direction === "left";
  const nudge = isLeft ? -2.5 : 2.5;
  const stemD = isLeft ? "M19 12H5" : "M5 12H19";
  const headD = isLeft ? "M12 19l-7-7 7-7" : "M12 5l7 7-7 7";

  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      animate={
        prefersReducedMotion
          ? undefined
          : { x: [0, nudge, 0] }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration: 2,
              delay: isLeft ? 0 : 0.4,
              ease: "easeInOut",
              repeat: Infinity,
            }
      }
    >
      <path d={stemD} opacity={0.28} />
      <path d={headD} opacity={0.28} />
      <motion.path
        d={stemD}
        initial={false}
        animate={
          prefersReducedMotion
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: [0.35, 1, 0.35], opacity: [0.7, 1, 0.7] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 2,
                delay: isLeft ? 0 : 0.4,
                ease: "easeInOut",
                repeat: Infinity,
              }
        }
      />
      <motion.path
        d={headD}
        initial={false}
        animate={
          prefersReducedMotion
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: [0.5, 1, 0.5], opacity: [0.75, 1, 0.75] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 2,
                delay: isLeft ? 0.1 : 0.5,
                ease: "easeInOut",
                repeat: Infinity,
              }
        }
      />
    </motion.svg>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 * Data
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const SPECIALISTS = [
  {
    name: "Nora Halden",
    role: "HVAC Mechanic",
    rating: "5.0",
    variant: "yellow-helmet" as const,
  },
  {
    name: "Maya Lin",
    role: "Repair Expert",
    rating: "5.0",
    variant: "orange-helmet" as const,
  },
  {
    name: "Owen Vance",
    role: "System Expert",
    rating: "5.0",
    variant: "blue-vest" as const,
  },
  {
    name: "Caleb Reid",
    role: "Repair Expert",
    rating: "5.0",
    variant: "white-helmet" as const,
  },
];

const TESTIMONIAL_ITEMS = [
  {
    name: "Elena Vance",
    country: "Portugal",
    variant: "blue-vest" as const,
    quote:
      "Homio keeps ordering home upkeep effortless. From drainage and sweeping to appliance fixing, verified technicians arrive at my threshold within minutes. It's brisk, practical, and gives me assured peace of mind every time.",
  },
  {
    name: "Hannah Morales",
    country: "Ireland",
    variant: "john" as const,
    quote:
      "As a working parent, saving time is critical. Homio makes it simple to arrange services like pest removal and full cleaning in just a few taps. With timely alerts and clear arrival tracking, it's never been simpler to handle home chores without worry. It truly streamlines my routine.",
  },
  {
    name: "Marcus Sterling",
    country: "Switzerland",
    variant: "yellow-helmet" as const,
    quote:
      "I value the clarity inside Homio — from ratings and live-map tracking to certified technicians. I know precisely what is coming, making it my main pick for all home tasks. Dependable every single time.",
  },
  {
    name: "Natalie Brooks",
    country: "Sweden",
    variant: "orange-helmet" as const,
    quote:
      "Clear fixed quotes and live arrival tracking took all the uncertainty out of our annual HVAC visit. Everything looked spotless when our tech wrapped.",
  },
  {
    name: "Julian Fox",
    country: "Czech Republic",
    variant: "white-helmet" as const,
    quote:
      "Calling an urgent plumber on a Sunday morning took within three minutes. The live GPS tracker and instant digital invoice made the whole visit feel effortless.",
  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 * Main Preview Component
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

function HomioHeroPreview({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const isDark = theme === "dark";
  const prefersReducedMotion = useReducedMotion();
  const heroStageRef = useRef<HTMLDivElement>(null);
  const ctaCopyRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaCopyRef, { once: true, amount: 0.1 });
  const [visibleSpecialistsCount, setVisibleSpecialistsCount] = useState(4);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [selectedSpecialist, setSelectedSpecialist] = useState("Maya Lin");
  const [bookedService, setBookedService] = useState<string | null>(null);
  const [activeProcessStep, setActiveProcessStep] = useState<1 | 2 | 3 | 4>(1);
  const [testimonialIndex, setTestimonialIndex] = useState(1);
  const [expandedTestimonial, setExpandedTestimonial] = useState<string | null>(null);

  const navItems = ["Home", "About Us", "Service", "Contact"];

  useEffect(() => {
    const el = heroStageRef.current;
    if (!el) return;

    const updateCount = (width: number) => {
      if (width >= 896) setVisibleSpecialistsCount(4);
      else if (width >= 768) setVisibleSpecialistsCount(3);
      else if (width >= 672) setVisibleSpecialistsCount(2);
      else if (width >= 512) setVisibleSpecialistsCount(1);
      else setVisibleSpecialistsCount(0);
    };

    updateCount(el.clientWidth);
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateCount(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!bookedService) return;
    const t = setTimeout(() => setBookedService(null), 2400);
    return () => clearTimeout(t);
  }, [bookedService]);

  const visibleSpecialists = SPECIALISTS.slice(
    0,
    Math.max(1, visibleSpecialistsCount),
  );
  const activeSpecialist =
    SPECIALISTS.find((s) => s.name === selectedSpecialist) ?? SPECIALISTS[0];
  const activeFirstName = activeSpecialist.name.split(" ")[0];

  useEffect(() => {
    if (prefersReducedMotion || visibleSpecialistsCount <= 1) return;
    const count = Math.max(1, visibleSpecialistsCount);
    const activeList = SPECIALISTS.slice(0, count);
    const id = setInterval(() => {
      setSelectedSpecialist((prev) => {
        const idx = activeList.findIndex((s) => s.name === prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % activeList.length;
        return activeList[nextIdx].name;
      });
    }, 5200);
    return () => clearInterval(id);
  }, [prefersReducedMotion, visibleSpecialistsCount]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => {
      setActiveProcessStep((prev) => ((prev % 4) + 1) as 1 | 2 | 3 | 4);
    }, 7000);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <div
      className={cn(
        "@container relative w-full overflow-x-clip transition-colors duration-300",
        isDark
          ? "bg-[radial-gradient(ellipse_85%_70%_at_50%_75%,color-mix(in_oklab,var(--primary)_10%,#0E0B09)_0%,#0E0B09_100%)] text-zinc-100"
          : "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_3%,white)_0%,color-mix(in_oklab,var(--primary)_6%,white)_100%)] text-zinc-900",
      )}
    >
      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="@4xl:hidden absolute inset-0 z-40 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.aside
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: "-100%" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.32, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "@4xl:hidden absolute inset-y-0 left-0 z-50 w-64 border-r",
                isDark
                  ? "bg-[#16110E] border-white/10 text-zinc-100"
                  : "bg-[color-mix(in_oklab,var(--primary)_3%,white)] border-orange-200/60 text-zinc-900",
              )}
            >
              <div className="sticky top-0 flex h-[500px] max-h-screen flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-current/10">
                    {/* Text-only Homio logo (no icon) */}
                    <HomioAnimatedLogo
                      isDark={isDark}
                      prefersReducedMotion={prefersReducedMotion}
                      className="text-[21px]"
                    />
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-1 rounded-md opacity-70 hover:opacity-100 cursor-pointer"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  <nav className="mt-4 flex flex-col gap-1.5">
                    {navItems.map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          setActiveNav(label);
                          setMobileMenuOpen(false);
                        }}
                        className={cn(
                          "flex items-center justify-between rounded-full px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer",
                          activeNav === label
                            ? "bg-primary font-semibold text-white"
                            : isDark
                              ? "text-zinc-300 hover:bg-white/5"
                              : "text-zinc-700 hover:bg-orange-100/60",
                        )}
                      >
                        <span>{label}</span>
                      </button>
                    ))}
                  </nav>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-10 w-full items-center justify-center rounded-full bg-primary hover:bg-primary/90 text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Download App
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
       * 1. Header & Hero Section (matches reference layout)
       * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div
        className={cn(
          "relative px-4 @sm:px-6 @lg:px-10 pt-5 @lg:pt-7 pb-0 overflow-hidden",
          isDark
            ? "bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_70%)]"
            : "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_3%,white)_0%,color-mix(in_oklab,var(--primary)_6%,white)_100%)]",
        )}
      >
        {/* Header Bar */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
          }
          className="relative z-20 mx-auto max-w-5xl flex items-center justify-between gap-3"
        >
          {/* Left: Mobile Menu Trigger + Text-Only Logo ("Homio", no icon) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
              className={cn(
                "@4xl:hidden flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer",
                isDark
                  ? "bg-white/10 text-white hover:bg-white/15"
                  : "bg-white text-zinc-800 hover:bg-orange-50",
              )}
            >
              <Menu className="size-4" />
            </button>

            <HomioAnimatedLogo
              isDark={isDark}
              prefersReducedMotion={prefersReducedMotion}
              className="text-[24px] @sm:text-[26px]"
            />
          </div>

          {/* Center: Floating Pill Nav with sliding active background */}
          <nav
            aria-label="Homio navigation"
            className={cn(
              "hidden @4xl:flex items-center gap-1 rounded-full p-1 transition-colors",
              isDark ? "bg-[#1A1410]" : "bg-white",
            )}
          >
            {navItems.map((label) => {
              const active = activeNav === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveNav(label)}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer",
                    active
                      ? "text-white"
                      : isDark
                        ? "text-zinc-300 hover:text-white"
                        : "text-zinc-700 hover:text-zinc-950",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="homio-nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Switcher + Download App CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              className={cn(
                "flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer",
                isDark
                  ? "bg-white/10 text-zinc-200 hover:bg-white/20"
                  : "bg-white text-zinc-700 hover:bg-orange-50",
              )}
            >
              {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
            </button>

            <a
              href="#download"
              className="inline-flex h-9 items-center justify-center rounded-full bg-primary hover:bg-primary/90 px-4 @sm:px-5 text-[12px] font-semibold text-white transition-colors"
            >
              Download App
            </a>
          </div>
        </motion.header>

        {/* Hero Copy + Store Badges */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
          }
          className="relative z-10 mx-auto max-w-2xl pt-14 @sm:pt-16 @lg:pt-20 text-center"
        >
          <h1
            className={cn(
              "text-[28px] @sm:text-[36px] @lg:text-[44px] font-medium tracking-tight leading-[1.18]",
              isDark ? "text-white" : "text-[#141414]",
            )}
          >
            Modern Reliable Care for
            <span className="mt-2 block">
              <span className="relative inline-block pr-7 leading-[0.92]">
                {/* Signature flaring orange-to-transparent highlight beam: flush with H on left, flaring out on right */}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -top-1 -bottom-3.5 left-0 right-0 z-0 -translate-y-[4px]",
                    isDark
                      ? "bg-[linear-gradient(90deg,color-mix(in_oklab,var(--primary)_88%,transparent)_0%,color-mix(in_oklab,var(--primary)_42%,transparent)_52%,transparent_96%)]"
                      : "bg-[linear-gradient(90deg,color-mix(in_oklab,var(--primary)_86%,white)_0%,color-mix(in_oklab,var(--primary)_45%,transparent)_48%,transparent_96%)]",
                  )}
                  style={{
                    clipPath: "polygon(0 21%, 100% 0%, 100% 100%, 0 74%)",
                  }}
                />
                <span className="relative z-10">Home Comfort</span>
              </span>
            </span>
          </h1>

          {/* App Store & Google Play Pills */}
          <div className="my-10 @lg:my-12 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer",
                isDark
                  ? "bg-[#1C1815] text-white border border-white/15 hover:bg-[#241E1B]"
                  : "bg-[#111111] text-white hover:bg-zinc-800",
              )}
            >
              <AppleIcon className="size-5 shrink-0" />
              <span className="leading-tight">
                <span className="block text-[9px] text-zinc-300">Download on the</span>
                <span className="block text-[12.5px] font-semibold tracking-tight">
                  App store
                </span>
              </span>
            </button>

            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer",
                isDark
                  ? "bg-[#1C1815] text-white border border-white/15 hover:bg-[#241E1B]"
                  : "bg-[#111111] text-white hover:bg-zinc-800",
              )}
            >
              <GooglePlayIcon className="size-5 shrink-0" />
              <span className="leading-tight">
                <span className="block text-[9px] text-zinc-300">Get it on</span>
                <span className="block text-[12.5px] font-semibold tracking-tight">
                  Google play
                </span>
              </span>
            </button>
          </div>
        </motion.div>

        {/* Hero Visual Stage: Center Phone + Floating UI Cards */}
        <div
          ref={heroStageRef}
          className="relative mx-auto mt-0 mb-6 @4xl:mb-8 max-w-5xl h-[300px] @sm:h-[325px] @4xl:h-[348px]"
        >
          {/* Center iPhone Mockup (iPhone 16 Pro) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }
            }
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, black 69%, rgba(0,0,0,0.28) 82%, transparent 92%)",
              maskImage:
                "linear-gradient(to bottom, black 69%, rgba(0,0,0,0.28) 82%, transparent 92%)",
            }}
            className="relative mx-auto w-[291px] @sm:w-[316px] px-2 pt-2 h-full overflow-hidden"
          >
            <Iphone16ProMockup className="w-full h-[590px] shadow-none">
              <div
                className={cn(
                  "relative h-full w-full p-3.5 pt-2.5",
                  isDark
                    ? "bg-[color-mix(in_oklab,var(--primary)_7%,#120F0D)] text-zinc-100"
                    : "bg-[color-mix(in_oklab,var(--primary)_5%,white)] text-zinc-900",
                )}
              >
                {/* Status Bar (flanking Iphone16ProMockup Dynamic Island) */}
                <div className="flex items-center justify-between px-3 pt-1.5 text-[10px] font-semibold">
                  <span>9:41</span>
                  <PhoneStatusIcons />
                </div>

            {/* App Top Welcome Row */}
            <div className="mt-2.5 flex items-center justify-end gap-2">
              <div
                className={cn(
                  "translate-y-[2px] flex items-center gap-2 rounded-full pl-2 pr-1.5 py-1",
                  isDark ? "bg-white/5" : "bg-white",
                )}
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <AnimatedGridIcon
                    isDark={isDark}
                    prefersReducedMotion={prefersReducedMotion}
                    className="size-3"
                  />
                </span>
                <span className="text-[9px] leading-tight">
                  <span className="block opacity-60">Morning</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeFirstName}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                      className="block font-semibold"
                    >
                      {activeFirstName}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <TechnicianAvatar
                  variant={activeSpecialist.variant}
                  className="size-6 rounded-full"
                />
              </div>
            </div>

            {/* App Heading */}
            <div className="mt-6 px-1">
              <p className="text-[16px] font-semibold leading-snug tracking-tight">
                Every home repair
                <br />
                at your door
              </p>
            </div>

            {/* Search Input */}
            <div className="mt-3 flex items-center gap-1.5">
              <div
                className={cn(
                  "flex flex-1 items-center gap-2 rounded-full px-3 py-2 text-[10px]",
                  isDark
                    ? "bg-white/8 text-zinc-400"
                    : "bg-white text-zinc-500",
                )}
              >
                <Search className="size-3.5 shrink-0 opacity-60" />
                <span className="flex-1 truncate">Search pros</span>
                <Mic className="size-3.5 shrink-0 opacity-60" />
              </div>
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full",
                  isDark
                    ? "bg-white/8 text-zinc-300"
                    : "bg-white text-zinc-700",
                )}
              >
                <SlidersHorizontal className="size-3.5" />
              </span>
            </div>

            {/* Category Row */}
            <div className="mt-2.5 flex items-center justify-between px-1 text-[11px]">
              <span className="font-semibold">Category</span>
              <span className="text-[10px] opacity-60">See all</span>
            </div>

            <div className="mt-2 flex gap-2 overflow-hidden">
              {[
                {
                  label: "Women's salon & spa",
                  src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012955/image_fno289fno289fno2-1796012952366.jpg",
                },
                {
                  label: "AC & appliance repair",
                  src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012963/image_1r8qhe1r8qhe1r8q-1796012961643.jpg",
                },
                {
                  label: "Native water purifier",
                  src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012972/image_d0fynid0fynid0fy-1796012970402.jpg",
                },
              ].map((cat) => (
                <div
                  key={cat.label}
                  className="relative h-20 w-[38%] shrink-0 overflow-hidden rounded-xl"
                >
                  <img
                    src={cat.src}
                    alt={cat.label}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-1 bottom-1 rounded-full bg-white/30 backdrop-blur-md px-1.5 py-0.5 text-center text-[7px] font-medium text-white truncate">
                    {cat.label}
                  </div>
                </div>
              ))}
            </div>

              </div>
            </Iphone16ProMockup>
          </motion.div>

          {/* Floating Card 1 (Top-Left): Camille Anderson Air Cooling specialist */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "hidden @lg:flex items-center gap-3 absolute left-1/2 -translate-x-[295px] @4xl:-translate-x-[355px] top-[49px] @4xl:top-[57px] z-20 w-[265px] rounded-2xl p-2.5",
              isDark
                ? "bg-[#241E1A] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
                : "bg-white shadow-[0_0_12px_color-mix(in_oklab,var(--primary)_2%,transparent)]",
            )}
          >
            <TechnicianAvatar
              variant="orange-helmet"
              className="size-14 shrink-0 rounded-xl"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold">
                    Camille Anderson
                  </p>
                  <p className="truncate text-[9.5px] opacity-65">
                    AC Retrofitting expert
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookedService("Camille Anderson")}
                  className="shrink-0 rounded-full bg-primary hover:bg-primary/90 px-2.5 py-0.5 text-[10px] font-semibold text-white transition-colors cursor-pointer"
                >
                  {bookedService === "Camille Anderson" ? "Added" : "Add"}
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="font-semibold">
                  $90.00{" "}
                  <span className="font-normal opacity-60">(Total)</span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                  5.0{" "}
                  <span className="font-normal opacity-60">(2k Reviews)</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Floating Card 2 (Bottom-Left): 4.9 Rating Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "hidden @lg:flex items-center gap-2.5 absolute left-8 @4xl:left-[12%] bottom-10 z-20 rounded-full px-4 py-2",
              isDark
                ? "bg-[#241E1A] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
                : "bg-white",
            )}
          >
            <span
              className={cn(
                "flex size-7 items-center justify-center rounded-full text-primary",
                isDark
                  ? "bg-primary/20"
                  : "bg-[color-mix(in_oklab,var(--primary)_11%,white)]",
              )}
            >
              <Star className="size-3.5" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] font-bold">4.9</span>
              <span className="block text-[9.5px] opacity-65">Rating</span>
            </span>
          </motion.div>

          {/* Floating Card 3 (Top-Right): Responsive Specialist Avatars Row with slow smooth active background */}
          {visibleSpecialistsCount > 0 && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }
              }
              className="hidden @lg:flex items-center gap-2.5 absolute left-1/2 translate-x-[156px] @sm:translate-x-[168px] @4xl:translate-x-[180px] top-11 @4xl:top-13 z-20"
            >
              {visibleSpecialists.map((sp) => {
                const isSelected = selectedSpecialist === sp.name;
                return (
                  <motion.button
                    key={sp.name}
                    type="button"
                    onClick={() => setSelectedSpecialist(sp.name)}
                    animate={{ scale: isSelected ? 1.05 : 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 1.15, ease: [0.22, 1, 0.36, 1] }
                    }
                    className={cn(
                      "relative flex flex-col items-center rounded-full px-2 py-2.5 w-[64px] text-center cursor-pointer transition-colors",
                      isDark
                        ? "bg-[#241E1A] shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:bg-[#2C2520]"
                        : "bg-white hover:bg-[color-mix(in_oklab,var(--primary)_3%,white)]",
                    )}
                  >
                    <motion.span
                      aria-hidden
                      initial={false}
                      animate={{ opacity: isSelected ? 1 : 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                      }
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-full ring-2 ring-primary",
                        isDark
                          ? "bg-[#2A1A10]"
                          : "bg-gradient-to-b from-[color-mix(in_oklab,var(--primary)_16%,white)] to-white",
                      )}
                    />
                    <TechnicianAvatar
                      variant={sp.variant}
                      className="relative z-10 size-10 rounded-full"
                    />
                    <span className="relative z-10 mt-1.5 text-[8.5px] font-semibold leading-tight truncate w-full">
                      {sp.name}
                    </span>
                    <span className="relative z-10 text-[7px] opacity-60 truncate w-full">
                      {sp.role}
                    </span>
                    <span className="relative z-10 mt-1 inline-flex items-center gap-0.5 text-[7.5px] font-semibold">
                      <Star className="size-2.5 fill-amber-400 text-amber-400" />
                      {sp.rating}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          )}

          {/* Floating Card 4 (Bottom-Right): Welcome John Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }
            }
            className={cn(
              "hidden @lg:flex items-center gap-3 absolute right-6 @4xl:right-[10%] bottom-12 z-20 rounded-full pl-2.5 pr-2 py-1.5",
              isDark
                ? "bg-[#241E1A] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
                : "bg-white",
            )}
          >
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-primary",
                isDark
                  ? "bg-primary/20"
                  : "bg-[color-mix(in_oklab,var(--primary)_11%,white)]",
              )}
            >
              <AnimatedGridIcon
                isDark={isDark}
                prefersReducedMotion={prefersReducedMotion}
                className="size-4"
              />
            </span>
            <span className="leading-tight pr-1">
              <span className="block text-[9.5px] opacity-65">Welcome</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeFirstName}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="block text-[11px] font-semibold"
                >
                  {activeFirstName}
                </motion.span>
              </AnimatePresence>
            </span>
            <TechnicianAvatar
              variant={activeSpecialist.variant}
              className="size-8 rounded-full"
            />
          </motion.div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────
       * 2. Infinite Slow Right-to-Left Partner Logo Marquee
       * ───────────────────────────────────────────────────────────────────── */}
      <section
        aria-label="Trusted partners"
        className={cn(
          "py-16 @lg:py-[74px] overflow-hidden transition-colors",
          isDark ? "bg-[#0E0B09]" : "bg-white",
        )}
      >
        <div className="relative mx-auto max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 56, ease: "linear", repeat: Infinity }
            }
            className={cn(
              "flex w-max items-center",
              isDark ? "text-zinc-400" : "text-[#737373]",
            )}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 || undefined}
                className="flex shrink-0 items-center gap-12 @lg:gap-16 pr-12 @lg:pr-16"
              >
                {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                  <div
                    key={`${dup}-${idx}-${logo.name}`}
                    className="shrink-0 opacity-85 hover:opacity-100 transition-opacity select-none"
                  >
                    {logo.render()}
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
       * 3. About App Section (Orange Frame + My Cart Phone | Right Copy & Steps)
       * ───────────────────────────────────────────────────────────────────── */}
      <section
        id="about"
        className={cn(
          "px-4 @sm:px-6 @lg:px-10 pt-0 pb-14 @lg:pb-20 transition-colors",
          isDark ? "bg-[#0E0B09]" : "bg-white",
        )}
      >
        <div className="mx-auto max-w-5xl grid grid-cols-1 @4xl:grid-cols-[11fr_9fr] gap-10 @4xl:gap-12 items-center">
          {/* Left: Orange Container + Bottom-Anchored My Cart Phone */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
            }
          >
            <div className="rounded-3xl bg-primary pt-8 @lg:pt-10 px-5 @sm:px-8 pb-0 overflow-hidden flex justify-center">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
                }
                className="w-[270px] @sm:w-[300px] h-[410px] @sm:h-[440px] @lg:h-[470px] overflow-visible flex justify-center"
              >
                <div className="origin-top scale-[1.12] @sm:scale-[1.22] @lg:scale-[1.38]">
                  <Iphone16ProMockup className="w-[270px] @sm:w-[300px] h-[540px] shadow-none">
                  <div
                    className={cn(
                      "h-full w-full p-3.5 pt-2.5 pb-4",
                      isDark
                        ? "bg-[color-mix(in_oklab,var(--primary)_7%,#120F0D)] text-zinc-100"
                        : "bg-[color-mix(in_oklab,var(--primary)_5%,white)] text-zinc-900",
                    )}
                  >
                    {/* Status Bar (flanking Iphone16ProMockup Dynamic Island) */}
                    <div className="flex items-center justify-between px-3 pt-1.5 text-[9.5px] font-semibold">
                      <span>9:41</span>
                      <PhoneStatusIcons />
                    </div>

                {/* App Header: < | My list | Share */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <span
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full",
                      isDark ? "bg-white/10" : "bg-white",
                    )}
                  >
                    <ChevronLeft className="size-3.5" />
                  </span>
                  <span className="text-[13px] font-semibold">My cart</span>
                  <span
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full",
                      isDark ? "bg-white/10" : "bg-white",
                    )}
                  >
                    <Share className="size-3" />
                  </span>
                </div>

                {/* Cart Items List */}
                <div className="mt-4 space-y-2.5">
                  {/* Item 1: AC Unit fix (Checked) */}
                  <div
                    className={cn(
                      "rounded-2xl p-2 flex items-center gap-2.5",
                      isDark ? "bg-[#1F1916]" : "bg-white",
                    )}
                  >
                    <img
                      src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012578/gemini_generated_image_mxng0emxng0emxng-1796012576462.jpg"
                      alt="AC Check up"
                      className="size-13 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <p className="text-[11px] font-semibold leading-tight">
                            AC Check up
                          </p>
                          <p className="text-[8.5px] opacity-60">Service</p>
                        </div>
                        <span className="flex size-4 items-center justify-center rounded-full bg-primary text-white shrink-0">
                          <Check className="size-2.5" strokeWidth={3} />
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[9.5px]">
                        <span className="font-semibold">
                          $50.00{" "}
                          <span className="text-[8px] font-normal opacity-55">
                            (Per hour)
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[color-mix(in_oklab,var(--primary)_8%,white)] px-1.5 py-0.5 text-[8.5px] font-semibold text-zinc-900">
                          <Star className="size-2.5 fill-amber-400 text-amber-400" />
                          5.0
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Item 2: AC Routine checkup */}
                  <div
                    className={cn(
                      "rounded-2xl p-2 flex items-center gap-2.5",
                      isDark ? "bg-[#1F1916]" : "bg-white",
                    )}
                  >
                    <img
                      src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012587/gemini_generated_image_sg8n9ssg8n9ssg8n-1796012585479.jpg"
                      alt="AC Regular service"
                      className="size-13 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <p className="text-[11px] font-semibold leading-tight">
                            AC Regular service
                          </p>
                          <p className="text-[8.5px] opacity-60">Repair</p>
                        </div>
                        <Check className="size-3.5 opacity-45 shrink-0" />
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[9.5px]">
                        <span className="font-semibold">
                          $30.00{" "}
                          <span className="text-[8px] font-normal opacity-55">
                            (Per hour)
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[color-mix(in_oklab,var(--primary)_8%,white)] px-1.5 py-0.5 text-[8.5px] font-semibold text-zinc-900">
                          <Star className="size-2.5 fill-amber-400 text-amber-400" />
                          4.7
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Item 3: AC Installation (Swiped right revealing soft delete action) */}
                  <div className="relative rounded-2xl overflow-hidden">
                    {/* Underlying Soft Red Delete Action */}
                    <div
                      className={cn(
                        "absolute inset-0 flex items-center pl-4",
                        isDark ? "bg-red-950/50" : "bg-[#FDECEC]",
                      )}
                    >
                      <Trash2 className="size-4 text-red-500" />
                    </div>

                    {/* Foreground Swiped Card */}
                    <motion.div
                      initial={prefersReducedMotion ? { x: 44 } : { x: 0 }}
                      whileInView={{ x: 44 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }
                      }
                      className={cn(
                        "relative z-10 rounded-2xl p-2 flex items-center gap-2.5",
                        isDark ? "bg-[#1F1916]" : "bg-white",
                      )}
                    >
                      <img
                        src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012594/gemini_generated_image_rk865wrk865wrk86-1796012593535.jpg"
                        alt="AC Installation"
                        className="size-13 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold leading-tight">
                          AC Installation
                        </p>
                        <p className="text-[8.5px] opacity-60">Installation</p>
                        <p className="mt-2 text-[9.5px] font-semibold">
                          $45.00{" "}
                          <span className="text-[8px] font-normal opacity-55">
                            (Per hour)
                          </span>
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
                  </div>
                </Iphone16ProMockup>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: About App Copy & 2 Numbered Features */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
            }
          >
            <span
              className={cn(
                "inline-flex items-center rounded-full px-4 py-1 text-[11px] font-semibold",
                isDark
                  ? "bg-primary/15 text-primary"
                  : "bg-[color-mix(in_oklab,var(--primary)_14%,white)] text-primary",
              )}
            >
              About App
            </span>

            <h2
              className={cn(
                "mt-4 text-[26px] @sm:text-[32px] @lg:text-[36px] font-medium tracking-tight leading-[1.18]",
                isDark ? "text-white" : "text-[#141414]",
              )}
            >
              Quick and simple
              <span className="block">home upgrades</span>
            </h2>

            <p className="mt-3.5 text-[13px] leading-relaxed opacity-70 max-w-md">
              Hire certified local repair specialists for upkeep, fixing, lawns,
              AC tune-ups, and more — all from your phone.
            </p>

            {/* 2 Numbered Feature Blocks */}
            <div className="mt-7 space-y-5 max-w-md">
              {[
                {
                  num: "1",
                  title: "Easy & Quick Access",
                  desc: "Enjoy smooth, mobile-ready scheduling with safe checkouts via Visa, Apple Pay, Google Pay.",
                },
                {
                  num: "2",
                  title: "Always On-Call",
                  desc: "Whether it's early sunrise or late midnight, order technicians when it fits your day.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.45,
                          delay: 0.15 + idx * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white shrink-0">
                      {item.num}
                    </span>
                    <h3 className="text-[15px] font-semibold tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed opacity-65">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
       * 3B & 4. Shared Seamless Glow Wrapper for App Review + Service App
       * ───────────────────────────────────────────────────────────────────── */}
      <div
        style={{
          background: isDark
            ? "linear-gradient(to bottom, #0E0B09 0%, transparent 16%), radial-gradient(ellipse 85% 60% at 50% 26%, color-mix(in oklab, var(--primary) 12%, transparent), transparent 75%), #0E0B09"
            : "linear-gradient(to bottom, #FFFFFF 0%, transparent 18%), radial-gradient(ellipse 90% 65% at 50% 26%, color-mix(in oklab, var(--primary) 9%, white) 0%, color-mix(in oklab, var(--primary) 3.5%, white) 52%, #FFFFFF 90%)",
        }}
        className="transition-colors"
      >
      <section
        id="app-review"
        className="px-4 @sm:px-6 @lg:px-10 py-8 @lg:py-12"
      >
        <div className="mx-auto max-w-5xl grid grid-cols-1 @4xl:grid-cols-12 gap-10 @4xl:gap-10 items-center">
          {/* Left: App Review Copy + Download App CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
            }
            className="@4xl:col-span-5"
          >
            <span
              className={cn(
                "inline-flex items-center rounded-full px-4 py-1 text-[11px] font-semibold",
                isDark
                  ? "bg-primary/15 text-primary"
                  : "bg-[color-mix(in_oklab,var(--primary)_14%,white)] text-primary",
              )}
            >
              App Review
            </span>

            <h2
              className={cn(
                "mt-4 text-[26px] @sm:text-[32px] @lg:text-[36px] font-medium tracking-tight leading-[1.18]",
                isDark ? "text-white" : "text-[#141414]",
              )}
            >
              Smarter living through
              <span className="block">reliable experts</span>
            </h2>

            <p className="mt-4 text-[12.5px] @sm:text-[13px] leading-relaxed opacity-70 max-w-[340px]">
              Our service connects you with trained experts for sweeping,
              upkeep, yards, appliance repairs, and more. Whether it&apos;s
              an instant repair or a planned visit, get expert support delivered to
              your front doorstep in minutes.
            </p>

            <a
              href="#download"
              className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-primary hover:bg-primary/90 px-6 text-[12px] font-semibold text-white transition-colors"
            >
              Download App
            </a>
          </motion.div>

          {/* Right: Photo + Overlapping Floating Stats Card */}
          <div className="@4xl:col-span-7 relative flex justify-end">
            <div className="relative w-full @4xl:w-[81%]">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                }
                className="rounded-3xl overflow-hidden h-[340px] @sm:h-[400px] @lg:h-[430px] bg-[#F5ECE4]"
              >
                <img
                  src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796019370/gemini_generated_image_4yumog4yumog4yum-1796019366179.jpg"
                  alt="Homio technician repairing kitchen plumbing for a homeowner"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* Overlapping Floating Stats Card (Bottom-Left) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }
                }
                className={cn(
                  "mt-4 @sm:mt-0 @sm:absolute @sm:left-4 @4xl:-left-[145px] @sm:-bottom-10 z-10 w-full @sm:w-[195px] rounded-2xl p-4 @sm:p-5 grid grid-cols-3 gap-3 @sm:grid-cols-1 @sm:gap-4",
                  isDark
                    ? "bg-[#1D1714] shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
                    : "bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]",
                )}
              >
                <div>
                  <p className="text-[20px] font-bold tracking-tight leading-none">
                    <HomioAnimatedCounter
                      target={50000}
                      suffix="+"
                      useLocale
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </p>
                  <p className="mt-1 text-[10.5px] opacity-65">Loyal Users</p>
                </div>

                <div>
                  <p className="text-[20px] font-bold tracking-tight leading-none">
                    <HomioAnimatedCounter
                      target={1200}
                      suffix="+"
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </p>
                  <p className="mt-1 text-[10.5px] opacity-65">
                    Certified Home Technicians
                  </p>
                </div>

                <div>
                  <p className="inline-flex items-center gap-1.5 text-[20px] font-bold tracking-tight leading-none">
                    <HomioAnimatedCounter
                      target={4.9}
                      decimals={1}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                    <Star className="size-4 fill-amber-400 text-amber-400" />
                  </p>
                  <p className="mt-1 text-[10.5px] opacity-65">Overall Rating</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
       * 4. Service App 4-Step Showcase ("From booking to payment here's how")
       * ───────────────────────────────────────────────────────────────────── */}
      <section
        id="service"
        className="px-4 @sm:px-6 @lg:px-10 py-16 @lg:py-22"
      >
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
            }
            className="mx-auto max-w-4xl text-center"
          >
            <span
              className={cn(
                "inline-flex items-center rounded-full px-4 py-1 text-[11px] font-semibold",
                isDark
                  ? "bg-primary/15 text-primary"
                  : "bg-[color-mix(in_oklab,var(--primary)_14%,white)] text-primary",
              )}
            >
              Service App
            </span>

            <h2
              className={cn(
                "mt-4 text-[26px] @sm:text-[32px] @lg:text-[38px] font-medium tracking-tight leading-[1.18]",
                isDark ? "text-white" : "text-[#141414]",
              )}
            >
              How Homio runs from request to checkout
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-[13px] @sm:text-[13.5px] opacity-65 leading-relaxed">
              Select a certified technician, choose a slot that fits your routine,
              and track live arrival updates in one screen—with clear fixed
              pricing and effortless digital checkout.
            </p>
          </motion.div>

          {/* 3-Column Interactive Diagram */}
          <div className="mt-10 @lg:mt-12 grid grid-cols-1 @4xl:grid-cols-[1fr_auto_1fr] items-center gap-6 @4xl:gap-0">
            {/* Left Column: Steps 1 & 2 */}
            <div className="flex flex-col gap-5">
              {[
                {
                  step: 1 as const,
                  title: "Pick One Service",
                  desc: "Pick from cleaning, plumbing, repairs, AC, and other tailored solutions crafted to suit your weekly living tasks smoothly.",
                },
                {
                  step: 2 as const,
                  title: "Pick Your Timings",
                  desc: "Choose the date and hour that works for you. Enjoy seamless scheduling with open availability to match your current schedule.",
                },
              ].map((item, idx) => {
                const isActive = activeProcessStep === item.step;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveProcessStep(item.step)}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.45,
                            delay: 0.08 * idx,
                            ease: [0.16, 1, 0.3, 1],
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className={cn(
                      "relative text-left rounded-2xl p-5 border transition-colors cursor-pointer",
                      isActive
                        ? isDark
                          ? "bg-[#1D1612] border-primary/70"
                          : "bg-[color-mix(in_oklab,var(--primary)_3%,white)] border-primary/70"
                        : isDark
                          ? "bg-[#171310] border-white/10 hover:border-white/20"
                          : "bg-white border-zinc-200/80 hover:border-zinc-300",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex size-7 items-center justify-center rounded-full text-[12px] font-bold transition-colors",
                        isActive
                          ? "bg-primary text-white"
                          : isDark
                            ? "bg-primary/20 text-primary"
                            : "bg-primary text-white",
                      )}
                    >
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-[15px] font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed opacity-65">
                      {item.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Center Column: Connector Brackets + Full Phone Mockup */}
            <div className="relative flex items-center justify-center">
              {/* Left Bracket Connector (@4xl+) */}
              <div
                aria-hidden
                className="hidden @4xl:flex items-center w-11 shrink-0"
              >
                <div className="relative h-[240px] w-full">
                  {/* Top horizontal arm (from card 1 edge to vertical spine) */}
                  <span
                    className={cn(
                      "absolute top-0 left-0 right-1/2 h-[1.5px] transition-colors",
                      activeProcessStep === 1 ? "bg-primary" : "bg-primary/45",
                    )}
                  />
                  {/* Bottom horizontal arm (from card 2 edge to vertical spine) */}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 right-1/2 h-[1.5px] transition-colors",
                      activeProcessStep === 2 ? "bg-primary" : "bg-primary/45",
                    )}
                  />
                  {/* Vertical spine */}
                  <span className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-primary/45" />
                  {/* Top corner dot ON vertical spine */}
                  <span
                    className={cn(
                      "absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 size-2.5 rounded-full transition-transform",
                      activeProcessStep === 1
                        ? "bg-primary scale-115"
                        : "bg-primary",
                    )}
                  />
                  {/* Bottom corner dot ON vertical spine */}
                  <span
                    className={cn(
                      "absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 size-2.5 rounded-full transition-transform",
                      activeProcessStep === 2
                        ? "bg-primary scale-115"
                        : "bg-primary",
                    )}
                  />
                  {/* Center stem (from vertical spine to phone left edge) */}
                  <span className="absolute top-1/2 -translate-y-1/2 left-1/2 right-0 h-[1.5px] bg-primary/55" />
                  {/* Center dot ON vertical spine */}
                  <span
                    className={cn(
                      "absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 size-2.5 rounded-full transition-transform",
                      activeProcessStep === 1 || activeProcessStep === 2
                        ? "bg-primary scale-115"
                        : "bg-primary",
                    )}
                  />
                </div>
              </div>

              {/* Center iPhone Frame (iPhone 16 Pro) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                }
                className="relative"
              >
                <Iphone16ProMockup className="w-[260px] @sm:w-[275px] h-[525px]">
                  <div
                    className={cn(
                      "h-full w-full p-3 pt-2.5 flex flex-col justify-between",
                      isDark
                        ? "bg-[color-mix(in_oklab,var(--primary)_7%,#120F0D)] text-zinc-100"
                        : "bg-[color-mix(in_oklab,var(--primary)_5%,white)] text-zinc-900",
                    )}
                  >
                    <div>
                      {/* Status Bar (flanking Iphone16ProMockup Dynamic Island) */}
                      <div className="flex items-center justify-between px-3 pt-1.5 text-[9.5px] font-semibold">
                        <span>9:41</span>
                        <PhoneStatusIcons />
                      </div>

                  {/* Persistent Native App Header (stays fixed, title & right icon cross-fade) */}
                  <div className="mt-3 flex items-center justify-between px-1">
                    <span
                      className={cn(
                        "flex size-6 items-center justify-center rounded-full",
                        isDark ? "bg-white/10" : "bg-zinc-100",
                      )}
                    >
                      <ChevronLeft className="size-3.5" />
                    </span>

                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`title-${activeProcessStep}`}
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                        className="text-[12px] font-semibold"
                      >
                        {activeProcessStep === 1 && "AC"}
                        {activeProcessStep === 2 && "Schedule"}
                        {activeProcessStep === 3 && "Live Updates"}
                        {activeProcessStep === 4 && "Checkout"}
                      </motion.span>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`icon-${activeProcessStep}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                        className={cn(
                          "flex size-6 items-center justify-center rounded-full",
                          isDark ? "bg-white/10" : "bg-zinc-100",
                        )}
                      >
                        {activeProcessStep === 1 && <Share className="size-3" />}
                        {activeProcessStep === 2 && <Clock className="size-3 text-primary" />}
                        {activeProcessStep === 3 && <Bell className="size-3 text-primary" />}
                        {activeProcessStep === 4 && <CreditCard className="size-3 text-primary" />}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Animated Step Screen Body (instant cross-fade with zero blank gap, slow content motion) */}
                  <div className="relative">
                  <AnimatePresence initial={false} mode="popLayout">
                    {activeProcessStep === 1 && (
                      <motion.div
                        key="step-1"
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
                      >
                        {/* Search Bar */}
                        <div className="mt-2.5 flex items-center gap-1.5">
                          <div
                            className={cn(
                              "flex flex-1 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9px]",
                              isDark ? "bg-white/8 text-zinc-400" : "bg-white text-zinc-500",
                            )}
                          >
                            <Search className="size-3 opacity-60" />
                            <span className="flex-1">Your search</span>
                            <Mic className="size-3 opacity-60" />
                          </div>
                          <span
                            className={cn(
                              "flex size-6 items-center justify-center rounded-full",
                              isDark ? "bg-white/8" : "bg-white",
                            )}
                          >
                            <SlidersHorizontal className="size-3" />
                          </span>
                        </div>

                        {/* Title & Rating */}
                        <div className="mt-2.5 px-1">
                          <p className="text-[13px] font-bold">AC</p>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[8.5px] opacity-70">
                            <Star className="size-2.5 fill-amber-400 text-amber-400" />
                            4.89 (10.1 M bookings)
                          </p>
                        </div>

                        {/* AC Cover Card */}
                        <div
                          className={cn(
                            "mt-2 rounded-xl px-2.5 py-2 flex items-center justify-between",
                            isDark ? "bg-white/6" : "bg-white",
                          )}
                        >
                          <div>
                            <span className="block text-[7px] font-semibold opacity-60 uppercase">
                              AC COVER
                            </span>
                            <span className="text-[10px] font-semibold">
                              Upto 30 days warranty
                            </span>
                          </div>
                          <ChevronRight className="size-3.5 opacity-60" />
                        </div>

                        {/* 4 Mini Category Photo Cards */}
                        <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center">
                          {[
                            {
                              label: "Super Saver...",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012963/image_1r8qhe1r8qhe1r8q-1796012961643.jpg",
                            },
                            {
                              label: "Repair & gas...",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012578/gemini_generated_image_mxng0emxng0emxng-1796012576462.jpg",
                            },
                            {
                              label: "Service",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012587/gemini_generated_image_sg8n9ssg8n9ssg8n-1796012585479.jpg",
                            },
                            {
                              label: "Installation/...",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012594/gemini_generated_image_rk865wrk865wrk86-1796012593535.jpg",
                            },
                          ].map((c, idx) => (
                            <motion.div
                              key={c.label}
                              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.9,
                                delay: prefersReducedMotion ? 0 : 0.14 + idx * 0.15,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                            >
                              <div className="h-10 overflow-hidden rounded-lg">
                                <img
                                  src={c.src}
                                  alt={c.label}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <span className="mt-1 block text-[7px] opacity-75 truncate">
                                {c.label}
                              </span>
                            </motion.div>
                          ))}
                        </div>

                        {/* Super Saver Packages Banner + Bottom Add Row */}
                        <div className="mt-2.5">
                          <p className="text-[11px] font-semibold px-0.5">
                            Super saver packages
                          </p>
                          <motion.div
                            initial={prefersReducedMotion ? false : { opacity: 0, x: 22 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 1.05,
                              delay: prefersReducedMotion ? 0 : 0.32,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="relative mt-1.5 overflow-hidden rounded-xl p-2.5 bg-gradient-to-r from-primary via-[color-mix(in_oklab,var(--primary)_75%,white)] to-[#F5D6BE] text-white"
                          >
                            <span className="inline-block rounded bg-white/85 px-1.5 py-0.5 text-[6.5px] font-semibold text-zinc-700">
                              2 ACs PACK
                            </span>
                            <p className="mt-2 text-[10.5px] font-bold leading-tight">
                              Foam-jet AC service
                            </p>
                            <p className="mt-0.5 text-[7.5px] opacity-90 leading-snug max-w-[120px]">
                              Dust-free filters &amp; better airflow
                            </p>
                            <img
                              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012963/image_1r8qhe1r8qhe1r8q-1796012961643.jpg"
                              alt="Foam-jet AC service"
                              className="pointer-events-none absolute right-0 top-0 h-full w-20 object-cover opacity-85 [mask-image:linear-gradient(to_left,black_55%,transparent)]"
                            />
                          </motion.div>

                          {/* Bottom Service Item + Add CTA */}
                          <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                            <div className="min-w-0">
                              <p className="truncate text-[10px] font-semibold leading-tight">
                                Foam-jet AC service
                              </p>
                              <p className="mt-0.5 inline-flex items-center gap-1 text-[8px] opacity-65">
                                <Star className="size-2.5 fill-amber-400 text-amber-400" />
                                4.89 (1.4M reviews)
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-primary px-3.5 py-1 text-[8.5px] font-semibold text-white">
                              Add
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeProcessStep === 2 && (
                      <motion.div
                        key="step-2"
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                      >
                        <p className="mt-4 text-[12px] font-semibold px-1">
                          Select Date
                        </p>
                        {/* Date pills slide in horizontally from right */}
                        <div className="mt-2 grid grid-cols-4 gap-1.5 text-center">
                          {[
                            { day: "Mon", date: "14", active: false },
                            { day: "Tue", date: "15", active: true },
                            { day: "Wed", date: "16", active: false },
                            { day: "Thu", date: "17", active: false },
                          ].map((d, idx) => (
                              <motion.div
                                key={d.date}
                                initial={prefersReducedMotion ? false : { opacity: 0.2, x: 18 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.9,
                                  delay: prefersReducedMotion ? 0 : idx * 0.12,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                              className={cn(
                                "rounded-xl py-2.5 text-[10px]",
                                d.active
                                  ? "bg-primary text-white font-semibold"
                                  : isDark
                                    ? "bg-white/6"
                                    : "bg-[#FAF8F6]",
                              )}
                            >
                              <span className="block text-[8px] opacity-75">{d.day}</span>
                              <span className="text-[12px] font-bold">{d.date}</span>
                            </motion.div>
                          ))}
                        </div>

                        <p className="mt-4 text-[12px] font-semibold px-1">
                          Available Slots
                        </p>
                        {/* Time slots pop in with scale */}
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {["09:00 AM", "10:30 AM", "01:00 PM", "04:30 PM"].map(
                            (slot, idx) => (
                              <motion.div
                                key={slot}
                                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.85,
                                  delay: prefersReducedMotion ? 0 : 0.32 + idx * 0.14,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className={cn(
                                  "rounded-xl py-2.5 text-center text-[10px] font-medium",
                                  idx === 1
                                    ? "bg-primary/15 text-primary font-semibold"
                                    : isDark
                                      ? "bg-white/6"
                                      : "bg-[#FAF8F6]",
                                )}
                              >
                                {slot}
                              </motion.div>
                            ),
                          )}
                        </div>

                        <div className="mt-6 rounded-full bg-primary py-2.5 text-center text-[11px] font-semibold text-white">
                          Confirm Slot
                        </div>
                      </motion.div>
                    )}

                    {activeProcessStep === 3 && (
                      <motion.div
                        key="step-3"
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                      >
                        {/* Push notifications drop down from the top */}
                        <div className="mt-4 space-y-2.5">
                          {[
                            {
                              title: "Pro Assigned",
                              desc: "Camille Anderson accepted your booking.",
                              time: "Just now",
                              active: true,
                            },
                            {
                              title: "On the Way",
                              desc: "Arriving at your doorstep in 8 mins.",
                              time: "Live",
                              active: false,
                            },
                            {
                              title: "Reminder Set",
                              desc: "Service checklist ready for 10:30 AM.",
                              time: "10m ago",
                              active: false,
                            },
                          ].map((n, idx) => (
                            <motion.div
                              key={n.title}
                              initial={prefersReducedMotion ? false : { opacity: 0.2, y: -16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.95,
                                delay: prefersReducedMotion ? 0 : idx * 0.18,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className={cn(
                                "rounded-2xl p-3",
                                n.active
                                  ? isDark
                                    ? "bg-[#241811]"
                                    : "bg-[color-mix(in_oklab,var(--primary)_10%,white)]"
                                  : isDark
                                    ? "bg-white/6"
                                    : "bg-[#FAF8F6]",
                              )}
                            >
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="font-semibold">{n.title}</span>
                                <span className="text-primary font-medium">{n.time}</span>
                              </div>
                              <p className="mt-1 text-[9px] opacity-70">{n.desc}</p>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeProcessStep === 4 && (
                      <motion.div
                        key="step-4"
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                      >
                        {/* Amount card scales in smoothly */}
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.9,
                            delay: 0,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={cn(
                            "mt-4 rounded-2xl p-3.5",
                            isDark ? "bg-white/6" : "bg-[#FAF8F6]",
                          )}
                        >
                          <p className="text-[10px] opacity-65">Total Amount</p>
                          <p className="mt-0.5 text-[20px] font-bold text-primary">
                            $99.00
                          </p>
                          <p className="mt-1 text-[9px] opacity-65">
                            Foam-jet AC service · Flat rate
                          </p>
                        </motion.div>

                        {/* Payment methods slide in from left */}
                        <div className="mt-3 space-y-2">
                          {["Apple Pay", "Google Pay", "Visa •••• 4242"].map(
                            (method, idx) => (
                              <motion.div
                                key={method}
                                initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.9,
                                  delay: prefersReducedMotion ? 0 : 0.22 + idx * 0.18,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className={cn(
                                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-[10.5px] font-medium",
                                  idx === 0
                                    ? "bg-primary/15 text-primary font-semibold"
                                    : isDark
                                      ? "bg-white/6"
                                      : "bg-[#FAF8F6]",
                                )}
                              >
                                <span>{method}</span>
                                <CheckCircle2 className="size-3.5" />
                              </motion.div>
                            ),
                          )}
                        </div>

                        <div className="mt-4 rounded-full bg-primary py-2.5 text-center text-[11px] font-semibold text-white">
                          Pay Securely
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  </div>
                </div>

                {/* Home Indicator */}
                <div className="mx-auto h-1 w-20 rounded-full bg-current opacity-20" />
                  </div>
                </Iphone16ProMockup>
              </motion.div>

              {/* Right Bracket Connector (@4xl+) */}
              <div
                aria-hidden
                className="hidden @4xl:flex items-center w-11 shrink-0"
              >
                <div className="relative h-[240px] w-full">
                  {/* Top horizontal arm (from vertical spine to card 3 edge) */}
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 right-0 h-[1.5px] transition-colors",
                      activeProcessStep === 3 ? "bg-primary" : "bg-primary/45",
                    )}
                  />
                  {/* Bottom horizontal arm (from vertical spine to card 4 edge) */}
                  <span
                    className={cn(
                      "absolute bottom-0 left-1/2 right-0 h-[1.5px] transition-colors",
                      activeProcessStep === 4 ? "bg-primary" : "bg-primary/45",
                    )}
                  />
                  {/* Vertical spine */}
                  <span className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-primary/45" />
                  {/* Top corner dot ON vertical spine */}
                  <span
                    className={cn(
                      "absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 size-2.5 rounded-full transition-transform",
                      activeProcessStep === 3
                        ? "bg-primary scale-115"
                        : "bg-primary",
                    )}
                  />
                  {/* Bottom corner dot ON vertical spine */}
                  <span
                    className={cn(
                      "absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 size-2.5 rounded-full transition-transform",
                      activeProcessStep === 4
                        ? "bg-primary scale-115"
                        : "bg-primary",
                    )}
                  />
                  {/* Center stem (from phone right edge to vertical spine) */}
                  <span className="absolute top-1/2 -translate-y-1/2 left-0 right-1/2 h-[1.5px] bg-primary/55" />
                  {/* Center dot ON vertical spine */}
                  <span
                    className={cn(
                      "absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 size-2.5 rounded-full transition-transform",
                      activeProcessStep === 3 || activeProcessStep === 4
                        ? "bg-primary scale-115"
                        : "bg-primary",
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Steps 3 & 4 */}
            <div className="flex flex-col gap-5">
              {[
                {
                  step: 3 as const,
                  title: "Stay Updated",
                  desc: "Track instant updates, live notices, and timely reminders — right before your verified repair technician approaches your home doorstep.",
                },
                {
                  step: 4 as const,
                  title: "Settle Safely & Rest",
                  desc: "Pay swiftly and securely with Visa, Apple Pay, or Google Pay — providing a clean, card-first checkout every time you order.",
                },
              ].map((item, idx) => {
                const isActive = activeProcessStep === item.step;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveProcessStep(item.step)}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.45,
                            delay: 0.08 * idx,
                            ease: [0.16, 1, 0.3, 1],
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className={cn(
                      "relative text-left rounded-2xl p-5 border transition-colors cursor-pointer",
                      isActive
                        ? isDark
                          ? "bg-[#1D1612] border-primary/70"
                          : "bg-[color-mix(in_oklab,var(--primary)_3%,white)] border-primary/70"
                        : isDark
                          ? "bg-[#171310] border-white/10 hover:border-white/20"
                          : "bg-white border-zinc-200/80 hover:border-zinc-300",
                    )}
                  >
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-white">
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-[15px] font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed opacity-65">
                      {item.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────
       * 5. Testimonial Arc Carousel Section
       * ───────────────────────────────────────────────────────────────────── */}
      <section
        id="testimonial"
        className={cn(
          "px-4 @sm:px-6 @lg:px-10 py-16 @lg:py-22 overflow-hidden transition-colors",
          isDark
            ? "bg-[radial-gradient(ellipse_75%_55%_at_50%_75%,color-mix(in_oklab,var(--primary)_12%,transparent),transparent_70%)] bg-[#0E0B09]"
            : "bg-[radial-gradient(ellipse_85%_60%_at_50%_75%,color-mix(in_oklab,var(--primary)_9%,white)_0%,color-mix(in_oklab,var(--primary)_3%,white)_50%,#FFFFFF_100%)]",
        )}
      >
        <div className="mx-auto max-w-5xl">
          {/* Header Row */}
          <div className="flex flex-col @lg:flex-row @lg:items-end justify-between gap-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
              }
              className="max-w-2xl"
            >
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-4 py-1 text-[11px] font-semibold",
                  isDark
                    ? "bg-primary/15 text-primary"
                    : "bg-[color-mix(in_oklab,var(--primary)_14%,white)] text-primary",
                )}
              >
                Testimonial
              </span>

              <h2
                className={cn(
                  "mt-4 text-[26px] @sm:text-[32px] @lg:text-[36px] font-medium tracking-tight leading-[1.18]",
                  isDark ? "text-white" : "text-[#141414]",
                )}
              >
                Trusted by households globally
              </h2>

              <p className="mt-3 max-w-2xl text-[12.5px] @sm:text-[13px] opacity-65 leading-relaxed">
                Honest reviews from families who rely upon Homio every week for
                skilled technicians, clear fixed pricing, live arrival updates,
                and dependable prompt service in every house.
              </p>
            </motion.div>

            {/* Arrow Navigation Pills */}
            <div className="flex items-center gap-2.5 shrink-0">
              <motion.button
                type="button"
                aria-label="Previous testimonial"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                onClick={() =>
                  setTestimonialIndex(
                    (prev) =>
                      (prev - 1 + TESTIMONIAL_ITEMS.length) %
                      TESTIMONIAL_ITEMS.length,
                  )
                }
                className={cn(
                  "inline-flex h-9 w-14 items-center justify-center rounded-full transition-colors cursor-pointer",
                  isDark
                    ? "bg-[#231B16] text-primary hover:bg-[#2C221C]"
                    : "bg-[color-mix(in_oklab,var(--primary)_12%,white)] text-primary hover:bg-[color-mix(in_oklab,var(--primary)_18%,white)]",
                )}
              >
                <AnimatedArrowIcon
                  direction="left"
                  prefersReducedMotion={prefersReducedMotion}
                  className="size-4"
                />
              </motion.button>

              <motion.button
                type="button"
                aria-label="Next testimonial"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                onClick={() =>
                  setTestimonialIndex(
                    (prev) => (prev + 1) % TESTIMONIAL_ITEMS.length,
                  )
                }
                className="inline-flex h-9 w-14 items-center justify-center rounded-full bg-primary hover:bg-primary/90 text-white transition-colors cursor-pointer"
              >
                <AnimatedArrowIcon
                  direction="right"
                  prefersReducedMotion={prefersReducedMotion}
                  className="size-4"
                />
              </motion.button>
            </div>
          </div>

          {/* 3-Card Tilted Arc Slider (one-by-one smooth directional slide) */}
          <div className="relative mt-10 @lg:mt-14 min-h-[230px] @lg:h-[285px] flex items-center justify-center transition-all duration-500">
            {TESTIMONIAL_ITEMS.map((item, idx) => {
              const total = TESTIMONIAL_ITEMS.length;
              let diff = (idx - testimonialIndex + total) % total;
              if (diff > total / 2) diff -= total;

              const isCenter = diff === 0;
              const isVisible = Math.abs(diff) <= 1;
              const isExpanded = expandedTestimonial === item.name;

              return (
                <motion.div
                  key={item.name}
                  role="button"
                  aria-hidden={!isVisible}
                  tabIndex={isVisible ? 0 : -1}
                  onClick={() => {
                    if (idx !== testimonialIndex) {
                      setExpandedTestimonial(null);
                      setTestimonialIndex(idx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setExpandedTestimonial(null);
                      setTestimonialIndex(idx);
                    }
                  }}
                  initial={false}
                  animate={{
                    x: `calc(${diff * 100}% + ${diff * 20}px)`,
                    y: isCenter ? -8 : isVisible ? 16 : 34,
                    rotate: diff === -1 ? -3.5 : diff === 1 ? 3.5 : diff * 6,
                    scale: isCenter ? 1.02 : isVisible ? 0.96 : 0.9,
                    opacity: isCenter ? 1 : isVisible ? 0.92 : 0,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                  }
                  style={{ zIndex: isCenter ? 10 : isVisible ? 5 : 0 }}
                  className={cn(
                    "absolute w-[225px] @sm:w-[270px] @lg:w-[310px] text-left rounded-2xl p-4 @sm:p-5 @lg:p-6 transition-colors flex flex-col @lg:justify-between @lg:min-h-[250px]",
                    isVisible ? "cursor-pointer" : "pointer-events-none",
                    isCenter
                      ? isDark
                        ? "bg-[#1F1814] shadow-[0_0_12px_color-mix(in_oklab,var(--primary)_4%,transparent)]"
                        : "bg-white shadow-[0_0_12px_color-mix(in_oklab,var(--primary)_2%,transparent)]"
                      : isDark
                        ? "bg-[#171310]"
                        : "bg-[color-mix(in_oklab,var(--primary)_2%,#FAFAFA)]",
                  )}
                >
                  <div>
                    <TestimonialQuoteIcon
                      active={isCenter}
                      isDark={isDark}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                    <p className="mt-2 text-[12px] leading-relaxed opacity-80">
                      <span className="@lg:hidden">
                        {isExpanded || item.quote.length <= 92
                          ? item.quote
                          : `${item.quote.slice(0, 92).replace(/\s+\S*$/, "")}... `}
                        {item.quote.length > 92 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedTestimonial(
                                isExpanded ? null : item.name,
                              );
                            }}
                            className="inline font-normal text-[12px] text-primary cursor-pointer"
                          >
                            {isExpanded ? " See less" : "See more"}
                          </button>
                        )}
                      </span>
                      <span className="hidden @lg:inline">{item.quote}</span>
                    </p>
                  </div>

                  <div className="mt-4 @lg:mt-5 flex items-center gap-3">
                    <TechnicianAvatar
                      variant={item.variant}
                      className="size-9 rounded-full shrink-0"
                    />
                    <div>
                      <p className="text-[12.5px] font-semibold leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[10.5px] opacity-60">{item.country}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
       * 6. Download App CTA Banner Section
       * ───────────────────────────────────────────────────────────────────── */}
      <section
        id="download"
        className={cn(
          "px-4 @sm:px-6 @lg:px-10 py-10 @sm:py-12 @lg:py-14 transition-colors",
          isDark
            ? "bg-[#0E0B09]"
            : "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_3%,white)_0%,#FFFFFF_48%,#FFFFFF_100%)]",
        )}
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
          }
          className="relative mx-auto max-w-5xl rounded-3xl bg-primary px-6 py-10 @sm:px-10 @lg:px-12 @lg:py-12 overflow-hidden"
        >
          <div className="grid grid-cols-1 @4xl:grid-cols-12 items-center gap-8">
            {/* Left Copy & Store Badges */}
            <div ref={ctaCopyRef} className="@4xl:col-span-7 relative z-10 text-white">
              <motion.h2
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -16, clipPath: "inset(0 100% 0 0)" }
                }
                animate={
                  prefersReducedMotion || ctaInView
                    ? { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }
                    : { opacity: 0, x: -16, clipPath: "inset(0 100% 0 0)" }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
                }
                className="text-[24px] @sm:text-[30px] @lg:text-[34px] font-medium tracking-tight leading-[1.18]"
              >
                One click for quick, safe
                <span className="block">house upkeep anytime</span>
              </motion.h2>

              <motion.p
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -14, clipPath: "inset(0 100% 0 0)" }
                }
                animate={
                  prefersReducedMotion || ctaInView
                    ? { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }
                    : { opacity: 0, x: -14, clipPath: "inset(0 100% 0 0)" }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }
                }
                className="mt-3.5 max-w-md text-[12.5px] @sm:text-[13px] leading-relaxed text-white/90"
              >
                Hire skilled nearby experts for AC service, full cleaning,
                plumbing, and fixture repairs. Review clear flat rates, watch
                live arrivals, and pay safely right within the Homio app.
              </motion.p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#111111] hover:bg-zinc-900 px-5 py-2.5 text-left text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <AppleIcon className="size-5 shrink-0" />
                  <span className="leading-tight">
                    <span className="block text-[9px] text-zinc-300">
                      Download on the
                    </span>
                    <span className="block text-[12.5px] font-semibold tracking-tight">
                      App store
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#111111] hover:bg-zinc-900 px-5 py-2.5 text-left text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <GooglePlayIcon className="size-5 shrink-0" />
                  <span className="leading-tight">
                    <span className="block text-[9px] text-zinc-300">
                      Get it on
                    </span>
                    <span className="block text-[12.5px] font-semibold tracking-tight">
                      Google play
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Right: Two Opposite-Anchored Phones */}
            <div className="@4xl:col-span-5 relative hidden @4xl:block h-[240px]">
              {/* Left Phone (Bottom-anchored upright dark screen - iPhone 16 Pro) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
                }
                className="absolute left-0 @4xl:left-2 -bottom-12 w-[168px] h-[265px] overflow-hidden"
              >
                <div className="origin-top-left scale-[0.64] w-[260px] h-[525px]">
                  <Iphone16ProMockup className="w-[260px] h-[525px] shadow-none">
                    <div className="h-full w-full bg-[radial-gradient(ellipse_90%_45%_at_50%_22%,#D9A574_0%,#2E241C_52%,#14110F_100%)] p-3.5 pt-11 text-white">
                      {/* Carousel Dots */}
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1.5">
                        <span className="size-1.5 rounded-full bg-white" />
                        <span className="size-1.5 rounded-full bg-white/45" />
                        <span className="size-1.5 rounded-full bg-white/45" />
                        <span className="size-1.5 rounded-full bg-white/45" />
                      </div>

                      {/* Glowing AC / Home Light Bar */}
                      <div className="mt-8 mx-auto h-7 w-40 rounded-md bg-gradient-to-b from-white via-[#FDE6D0] to-[#B68456] opacity-90" />

                      <div className="mt-12 px-1">
                        <p className="text-[20px] font-semibold leading-tight tracking-tight">
                          Home Care,
                          <span className="block">Always Ready</span>
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-xs px-3 py-1.5">
                          <TechnicianAvatar
                            variant="orange-helmet"
                            className="size-5 rounded-full shrink-0"
                          />
                          <span className="text-[10px] text-white/90 truncate">
                            Trusted pros at doorstep
                          </span>
                        </div>
                      </div>
                    </div>
                  </Iphone16ProMockup>
                </div>
              </motion.div>

              {/* Right Phone (Top-anchored inverted AC service screen - iPhone 16 Pro) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: -26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }
                }
                className="absolute right-0 -top-12 w-[170px] h-[295px] overflow-hidden"
              >
                <div className="absolute bottom-0 left-0 origin-bottom-left scale-[0.65] w-[260px] h-[525px]">
                  <Iphone16ProMockup className="w-[260px] h-[525px] shadow-none rotate-180">
                    <div className="h-full w-full bg-[color-mix(in_oklab,var(--primary)_5%,white)] p-3 pt-2.5 text-zinc-900 flex flex-col justify-between">
                      <div>
                        {/* Status Bar */}
                        <div className="flex items-center justify-between px-3 pt-1.5 text-[9.5px] font-semibold">
                          <span>9:41</span>
                          <PhoneStatusIcons />
                        </div>

                        {/* App Header */}
                        <div className="mt-3 flex items-center justify-between px-1">
                          <span className="flex size-6 items-center justify-center rounded-full bg-zinc-100">
                            <ChevronLeft className="size-3.5" />
                          </span>
                          <span className="text-[12px] font-semibold">AC</span>
                          <span className="flex size-6 items-center justify-center rounded-full bg-zinc-100">
                            <Share className="size-3" />
                          </span>
                        </div>

                        {/* Search Bar */}
                        <div className="mt-2.5 flex items-center gap-1.5">
                          <div className="flex flex-1 items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-[9px] text-zinc-500">
                            <Search className="size-3 opacity-60" />
                            <span className="flex-1">Your search</span>
                            <Mic className="size-3 opacity-60" />
                          </div>
                          <span className="flex size-6 items-center justify-center rounded-full bg-white">
                            <SlidersHorizontal className="size-3" />
                          </span>
                        </div>

                        {/* Title & Rating */}
                        <div className="mt-2.5 px-1">
                          <p className="text-[13px] font-bold">AC</p>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[8.5px] opacity-70">
                            <Star className="size-2.5 fill-amber-400 text-amber-400" />
                            4.89 (10.1 M bookings)
                          </p>
                        </div>

                        {/* AC Cover Card */}
                        <div className="mt-2 rounded-xl bg-white px-2.5 py-2 flex items-center justify-between">
                          <div>
                            <span className="block text-[7px] font-semibold opacity-60 uppercase">
                              AC COVER
                            </span>
                            <span className="text-[10px] font-semibold">
                              Upto 30 days warranty
                            </span>
                          </div>
                          <ChevronRight className="size-3.5 opacity-60" />
                        </div>

                        {/* 4 Mini Category Photo Cards */}
                        <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center">
                          {[
                            {
                              label: "Super Saver...",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012963/image_1r8qhe1r8qhe1r8q-1796012961643.jpg",
                            },
                            {
                              label: "Repair & gas...",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012578/gemini_generated_image_mxng0emxng0emxng-1796012576462.jpg",
                            },
                            {
                              label: "Service",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012587/gemini_generated_image_sg8n9ssg8n9ssg8n-1796012585479.jpg",
                            },
                            {
                              label: "Installation/...",
                              src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012594/gemini_generated_image_rk865wrk865wrk86-1796012593535.jpg",
                            },
                          ].map((c) => (
                            <div key={c.label}>
                              <div className="h-10 overflow-hidden rounded-lg">
                                <img
                                  src={c.src}
                                  alt={c.label}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <span className="mt-1 block text-[7px] opacity-75 truncate">
                                {c.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Super Saver Packages Banner + Bottom Add Row */}
                        <div className="mt-2.5">
                          <p className="text-[11px] font-semibold px-0.5">
                            Super saver packages
                          </p>
                          <div className="relative mt-1.5 overflow-hidden rounded-xl p-2.5 bg-gradient-to-r from-primary via-[color-mix(in_oklab,var(--primary)_75%,white)] to-[#F5D6BE] text-white">
                            <span className="inline-block rounded bg-white/85 px-1.5 py-0.5 text-[6.5px] font-semibold text-zinc-700">
                              2 ACs PACK
                            </span>
                            <p className="mt-2 text-[10.5px] font-bold leading-tight">
                              Foam-jet AC service
                            </p>
                            <p className="mt-0.5 text-[7.5px] opacity-90 leading-snug max-w-[120px]">
                              Dust-free filters &amp; better airflow
                            </p>
                            <img
                              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796012963/image_1r8qhe1r8qhe1r8q-1796012961643.jpg"
                              alt=""
                              className="pointer-events-none absolute right-0 top-0 h-full w-20 object-cover opacity-85 [mask-image:linear-gradient(to_left,black_55%,transparent)]"
                            />
                          </div>

                          {/* Bottom Service Item + Add CTA */}
                          <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                            <div className="min-w-0">
                              <p className="truncate text-[10px] font-semibold leading-tight">
                                Foam-jet AC service
                              </p>
                              <p className="mt-0.5 inline-flex items-center gap-1 text-[8px] opacity-65">
                                <Star className="size-2.5 fill-amber-400 text-amber-400" />
                                4.89 (1.4M reviews)
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-primary px-3.5 py-1 text-[8.5px] font-semibold text-white">
                              Add
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Iphone16ProMockup>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
       * 7. Footer Section (Text-only Homio logo, 4 columns + bottom bar)
       * ───────────────────────────────────────────────────────────────────── */}
      <footer
        className={cn(
          "px-4 @sm:px-6 @lg:px-10 pt-6 @lg:pt-8 pb-8 transition-colors",
          isDark
            ? "bg-[#0E0B09]"
            : "bg-[radial-gradient(ellipse_90%_80%_at_50%_100%,color-mix(in_oklab,var(--primary)_9%,white)_0%,color-mix(in_oklab,var(--primary)_3%,white)_45%,#FFFFFF_100%)]",
        )}
      >
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 @sm:grid-cols-2 @4xl:grid-cols-12 gap-8 @lg:gap-10 pb-10">
            {/* Left: Brand Name (no icon) + Description + Socials */}
            <div className="@4xl:col-span-5 max-w-xs">
              <HomioAnimatedLogo
                isDark={isDark}
                prefersReducedMotion={prefersReducedMotion}
                className="text-[26px]"
              />

              <p className="mt-3 text-[12px] leading-relaxed opacity-70">
                Connect trusted certified technicians for sweeping,
                repairs, and more. Clear transparent pricing, real-time updates, and
                24/7 support—download now for seamless home upkeep.
              </p>

              {/* 4 Modern Drawing-Animated Social Icon Pills (gray base + orange drawing overlay) */}
              <div className="mt-5 flex items-center gap-2.5">
                <FooterSocialButton
                  label="Facebook"
                  delaySec={0}
                  prefersReducedMotion={prefersReducedMotion}
                  isDark={isDark}
                >
                  {({ baseGray, ...draw }) => (
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
                      <path
                        d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                        stroke={baseGray}
                      />
                      <motion.path
                        d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                        stroke="var(--primary)"
                        initial={false}
                        {...draw}
                      />
                    </svg>
                  )}
                </FooterSocialButton>

                <FooterSocialButton
                  label="Instagram"
                  delaySec={0.35}
                  prefersReducedMotion={prefersReducedMotion}
                  isDark={isDark}
                >
                  {({ baseGray, ...draw }) => (
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
                      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z" stroke={baseGray} />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke={baseGray} />
                      <circle cx="17.5" cy="6.5" r="0.8" fill={baseGray} stroke="none" />
                      <motion.path
                        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"
                        stroke="var(--primary)"
                        initial={false}
                        {...draw}
                      />
                      <motion.path
                        d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                        stroke="var(--primary)"
                        initial={false}
                        {...draw}
                      />
                    </svg>
                  )}
                </FooterSocialButton>

                <FooterSocialButton
                  label="X"
                  delaySec={0.7}
                  prefersReducedMotion={prefersReducedMotion}
                  isDark={isDark}
                >
                  {({ baseGray, ...draw }) => (
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
                      <path d="M4 4l16 16" stroke={baseGray} />
                      <path d="M20 4L4 20" stroke={baseGray} />
                      <motion.path d="M4 4l16 16" stroke="var(--primary)" initial={false} {...draw} />
                      <motion.path d="M20 4L4 20" stroke="var(--primary)" initial={false} {...draw} />
                    </svg>
                  )}
                </FooterSocialButton>

                <FooterSocialButton
                  label="LinkedIn"
                  delaySec={1.05}
                  prefersReducedMotion={prefersReducedMotion}
                  isDark={isDark}
                >
                  {({ baseGray, ...draw }) => (
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" stroke={baseGray} />
                      <path d="M2 9h4v12H2z" stroke={baseGray} />
                      <path d="M4 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4z" stroke={baseGray} />
                      <motion.path
                        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
                        stroke="var(--primary)"
                        initial={false}
                        {...draw}
                      />
                      <motion.path
                        d="M2 9h4v12H2z"
                        stroke="var(--primary)"
                        initial={false}
                        {...draw}
                      />
                      <motion.path
                        d="M4 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"
                        stroke="var(--primary)"
                        initial={false}
                        {...draw}
                      />
                    </svg>
                  )}
                </FooterSocialButton>
              </div>
            </div>

            {/* Menu Column */}
            <div className="@4xl:col-span-2">
              <h3 className="text-[13.5px] font-semibold">Menu</h3>
              <ul className="mt-3.5 space-y-2.5 text-[12px] opacity-70">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#service" className="hover:text-primary transition-colors">
                    Service
                  </a>
                </li>
                <li>
                  <a href="#testimonial" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#download" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Services Column */}
            <div className="@4xl:col-span-3">
              <h3 className="text-[13.5px] font-semibold">Services</h3>
              <ul className="mt-3.5 space-y-2.5 text-[12px] opacity-70">
                {[
                  "Cleaning & Maintenance",
                  "AC Repair & Electrical",
                  "Plumbing & Installations",
                  "See all",
                ].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      className="text-left hover:text-primary transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help Column */}
            <div className="@4xl:col-span-2">
              <h3 className="text-[13.5px] font-semibold">Help</h3>
              <ul className="mt-3.5 space-y-2.5 text-[12px] opacity-70">
                {["Privacy Policy", "Contact Us", "FAQ", "Location"].map(
                  (label) => (
                    <li key={label}>
                      <button
                        type="button"
                        className="text-left hover:text-primary transition-colors cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div
            className={cn(
              "pt-6 border-t flex flex-col @sm:flex-row items-center justify-between gap-3 text-[11px] opacity-65",
              isDark ? "border-white/10" : "border-zinc-200/70",
            )}
          >
            <p>&copy; {new Date().getFullYear()} Homio . All rights reserved</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const HOMIO_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <HomioHeroPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function HomioTemplateView() {
  return (
    <TemplatePage
      category="Home Services & App"
      tier="Free"
      isNew
      title="Homio"
      description="A warm, conversion-focused landing page template for an on-demand home service mobile app, featuring a clean text-only logo, pill navbar, highlighted hero headline, and phone mockup with floating specialist cards."
      demoDomain="https://homio.avaraui.com"
      defaultFont={{
        className: cn(poppins.className, plusJakartaSans.className),
        fontFamily: plusJakartaSans.style.fontFamily,
        headingFontFamily: poppins.style.fontFamily,
      }}
      pages={HOMIO_PAGES}
      whatYouGet={{
        description:
          "The full source code of the Homio landing page in the preview, built as a clean Next.js project you can customize and deploy.",
        techStack: [
          { name: "Next.js", version: "16", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "v4", iconKey: "tailwind" },
          { name: "TypeScript", iconKey: "typescript" },
          { name: "Motion", iconKey: "motion" },
          { name: "MDX", iconKey: "mdx" },
        ],
        features: [
          "Warm cream & orange aesthetic with text-only Homio brand header and pill navbar",
          "Hero section with tapered highlight bar, App Store / Google Play badges, and phone mockup",
          "4 floating interactive specialist, booking, rating, and welcome cards",
          "Light and dark theme support with built-in switcher",
          "Motion-safe animations respecting reduced-motion settings",
        ],
      }}
      pagesOverview={{
        subtitle:
          "A focused hero-first layout designed for both light and dark themes.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#navbar",
            title: "Header & Pill Navbar",
            description:
              "Text-only Homio logo, floating pill navigation with active orange indicator, theme toggle, and Download App CTA.",
          },
          {
            id: "home",
            number: "02",
            path: "/#hero",
            title: "Hero & Phone Showcase",
            description:
              "Highlighted headline, App Store & Google Play buttons, central mobile app preview, and floating pro cards.",
          },
          {
            id: "home",
            number: "03",
            path: "/#about",
            title: "Partner Marquee & About",
            description:
              "Slow infinite partner logo marquee followed by the About App My Cart phone showcase and App Review stats section.",
          },
          {
            id: "home",
            number: "04",
            path: "/#service",
            title: "Service App Workflow",
            description:
              "Interactive 4-step booking-to-payment showcase with animated connector lines and a live transitioning mobile app preview.",
          },
          {
            id: "home",
            number: "05",
            path: "/#testimonial",
            title: "User Testimonials",
            description:
              "Three-card tilted arc testimonial carousel with arrow controls and smooth spring transitions.",
          },
          {
            id: "home",
            number: "06",
            path: "/#download",
            title: "Download App CTA",
            description:
              "Vibrant orange CTA banner with App Store & Google Play badges and dual opposite-anchored mobile previews.",
          },
          {
            id: "home",
            number: "07",
            path: "/#footer",
            title: "Footer",
            description:
              "Four-column footer with text-only Homio branding, social badges, Menu, Services, Help, and legal links.",
          },
        ],
      }}
      pricingSection={{
        subtitle:
          "Both are one payment, with every update to this template included.",
        options: [
          {
            label: "This template",
            badge: "Single license",
            price: "$80",
            description:
              "The Homio template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 16 & React 19 source code",
              "Pill Navbar & Hero with floating pro cards in light & dark",
              "Commercial license for unlimited projects",
              "Lifetime updates for this template",
            ],
            ctaLabel: "Buy for $80",
          },
          {
            label: "All Access",
            badge: "Best value",
            price: "$120",
            description:
              "This template, every template to come, and every Pro block and component.",
            features: [
              "Everything in This template",
              "Every future website template included",
              "All Pro UI components & marketing blocks",
              "Priority support & early-access drops",
              "Unlimited commercial & client projects",
            ],
            ctaLabel: "Get All Access",
            featured: true,
          },
        ],
      }}
      afterYouBuy={{
        subtitle:
          "You're taken to your downloads right after checkout. Come back any time with the email you bought with.",
        steps: [
          "Download the zip and unpack it.",
          "Install and start it (Node.js 20.9 or newer).",
          <span key="step-3">
            Customize your brand in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              lib/site.ts
            </code>{" "}
            and copy in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              content/
            </code>
            .
          </span>,
        ],
        terminalCommand: "npm install\nnpm run dev",
      }}
    />
  );
}
