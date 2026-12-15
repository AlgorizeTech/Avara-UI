"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import {
  BookOpenIcon,
  MailIcon,
  MessageSquareQuoteIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
} from "@/components/custom/ui/animated-icons";
import {
  SOFT,
  NO_MOTION,
  reveal,
  pinDrop,
  usePostMount,
} from "@/components/custom/ui/pin-board";
import type { ToolkitItem, FooterNote } from "@/components/custom/ui/pin-board";

export interface RoadmapBoardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items?: ToolkitItem[];
  title?: string;
  description?: string;
  showDashedLine?: boolean;
  showLines?: boolean;
  interactive?: boolean;
  animated?: boolean;
  autoStartOnView?: boolean;
  animationDuration?: number;
  animationSpeed?: number;
  footerNote?: FooterNote;
}

const SURFACE_SHADOW =
  "0 1px 2px rgba(0,0,0,0.04), 0 12px 32px -16px rgba(0,0,0,0.18)";

const RAISED_SHADOW =
  "0 1px 2px rgba(0,0,0,0.04), 0 24px 48px -24px rgb(0 0 0 / 0.28)";

export const ROADMAP_TOOLKIT_ITEMS: ToolkitItem[] = [
  {
    id: "testimonials",
    number: "01",
    title: "Testimonials",
    description:
      "The only way to attract new clients, is to show your experience with the previous ones. Include: real photo, position at company, links their profiles",
    icon: <MessageSquareQuoteIcon className="size-5" />,
    accentColor: "orange",
    pinColor: "#ea580c",
    onClick: () => {},
  },
  {
    id: "trust-badges",
    number: "02",
    title: "Trust Badges",
    description:
      "Show all the achievements you have. Awards, certificates, payment protections, etc.",
    icon: <ShieldCheckIcon className="size-5" />,
    accentColor: "blue",
    pinColor: "#3b82f6",
    onClick: () => {},
  },
  {
    id: "add-contacts",
    number: "03",
    title: "Add Contacts",
    description:
      "People need to understand that if something will happen, they can always reach out to you. Leave links to your social media, your email and the phone",
    icon: <MailIcon className="size-5" />,
    accentColor: "purple",
    pinColor: "#8b5cf6",
    onClick: () => {},
  },
  {
    id: "case-studies",
    number: "04",
    title: "Case Studies",
    description:
      "Share detailed examples of how your product or service solved real problems. This helps visitors imagine their own success.",
    icon: <BookOpenIcon className="size-5" />,
    accentColor: "orange",
    pinColor: "#ea580c",
    onClick: () => {},
  },
  {
    id: "refund-policy",
    number: "05",
    title: "Clear Refund Policy",
    description:
      "Offer a transparent money-back guarantee or easy return process",
    icon: <RotateCcwIcon className="size-5" />,
    accentColor: "blue",
    pinColor: "#3b82f6",
    onClick: () => {},
  },
];

export function RoadmapBoard({
  items,
  title,
  description,
  showDashedLine = true,
  showLines = true,
  interactive = true,
  animated = true,
  autoStartOnView = true,
  animationDuration,
  animationSpeed,
  footerNote,
  className,
  ...props
}: RoadmapBoardProps) {
  const activeItems = items ?? ROADMAP_TOOLKIT_ITEMS;
  // Not animated: zero-length transitions, so the end state shows at once.
  const duration = animated ? (animationDuration ?? animationSpeed ?? 1150) : 0;
  const [animStep, setAnimStep] = useState<number>(animated ? 0 : 11);
  const containerRef = useRef<HTMLDivElement>(null);
  const ready = usePostMount();
  const hasStartedRef = useRef<boolean>(!autoStartOnView);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
  }, []);

  // Choreographed animation sequence tailored for each breakpoint, scaled by duration
  const startAnimation = useCallback(() => {
    clearAllTimeouts();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAnimStep(11);
      return;
    }

    setAnimStep(0);

    const factor = duration / 1150;

    // Sequential: Card 01 -> Line 1 -> Card 02 -> Line 2 -> Card 03 -> Line 3 -> Card 04 -> Line 4 -> Card 05 -> Line 5 (with arrow) -> Partner Note
    const cardDur = Math.round(550 * factor);
    const lineDur = Math.round(650 * factor);

    const t1 = setTimeout(() => setAnimStep(1), 100);
    const t2 = setTimeout(() => setAnimStep(2), 100 + cardDur);
    const t3 = setTimeout(() => setAnimStep(3), 100 + cardDur + lineDur);
    const t4 = setTimeout(() => setAnimStep(4), 100 + 2 * cardDur + lineDur);
    const t5 = setTimeout(() => setAnimStep(5), 100 + 2 * cardDur + 2 * lineDur);
    const t6 = setTimeout(() => setAnimStep(6), 100 + 3 * cardDur + 2 * lineDur);
    const t7 = setTimeout(() => setAnimStep(7), 100 + 3 * cardDur + 3 * lineDur);
    const t8 = setTimeout(() => setAnimStep(8), 100 + 4 * cardDur + 3 * lineDur);
    const t9 = setTimeout(() => setAnimStep(9), 100 + 4 * cardDur + 4 * lineDur);
    const t10 = setTimeout(() => setAnimStep(10), 100 + 5 * cardDur + 4 * lineDur);
    const t11 = setTimeout(() => setAnimStep(11), 100 + 5 * cardDur + 5 * lineDur);

    timeoutsRef.current.push(t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11);
  }, [clearAllTimeouts, duration]);

  useEffect(() => {
    if (!animated) {
      setAnimStep(11);
      return;
    }

    if (!autoStartOnView) {
      startAnimation();
      // Clear the scheduled steps if the component unmounts (or restarts) mid-sequence.
      return clearAllTimeouts;
    }

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStartedRef.current) {
          hasStartedRef.current = true;
          startAnimation();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearAllTimeouts();
    };
  }, [animated, autoStartOnView, startAnimation, clearAllTimeouts]);

  // Re-trigger animation when duration changes so user immediately sees the effect of slider
  useEffect(() => {
    if (!animated) return;
    if (!hasStartedRef.current) return;

    const timer = setTimeout(() => {
      startAnimation();
    }, 100);

    return () => clearTimeout(timer);
  }, [duration, animated, startAnimation]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden flex flex-col p-6 sm:p-10 md:p-14 select-none rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        "p-6 sm:p-10 lg:p-12",
        className,
      )}
      {...props}
    >
      {/* Background ruled lines (note paper) */}
      {showLines && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent, transparent 33px, color-mix(in oklab, var(--foreground) 5%, transparent) 33px, color-mix(in oklab, var(--foreground) 5%, transparent) 34px)",
          }}
        />
      )}

      {showDashedLine && (
        <RoadmapConnectors animStep={animStep} duration={duration} />
      )}

      {/* Optional Section Title & Description */}
      {(title || description) && (
        <div className="relative z-10 mb-8 sm:mb-12 text-center max-w-xl mx-auto">
          {title && (
            <h3
              style={reveal(ready, 0, duration)}
              className={cn(
                "text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-serif",
                NO_MOTION,
              )}
            >
              {title}
            </h3>
          )}
          {description && (
            <p
              style={reveal(ready, 1, duration)}
              className={cn(
                "text-sm text-muted-foreground mt-2 leading-relaxed",
                NO_MOTION,
              )}
            >
              {description}
            </p>
          )}
        </div>
      )}

      {/* LAYOUT */}
      <RoadmapLayout
          items={activeItems}
          animStep={animStep}
          duration={duration}
          interactive={interactive}
          footerNote={footerNote}
        />
    </div>
  );
}

function JellyPushPin({
  accent = "orange",
  isHovered = false,
  className,
}: {
  accent?: string;
  isHovered?: boolean;
  className?: string;
}) {
  const pinId = useId();

  const configs: Record<
    string,
    {
      glow: string;
      domeGrad: [string, string, string];
      rimGrad: [string, string];
    }
  > = {
    orange: {
      glow: "rgba(249, 115, 22, 0.45)",
      domeGrad: ["#ffedd5", "#f97316", "#9a3412"],
      rimGrad: ["#ea580c", "#7c2d12"],
    },
    blue: {
      glow: "rgba(59, 130, 246, 0.45)",
      domeGrad: ["#dbeafe", "#3b82f6", "#1e40af"],
      rimGrad: ["#2563eb", "#172554"],
    },
    purple: {
      glow: "rgba(168, 85, 247, 0.45)",
      domeGrad: ["#f3e8ff", "#a855f7", "#6b21a8"],
      rimGrad: ["#9333ea", "#3b0764"],
    },
  };

  const c = configs[accent] || configs.orange;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center pointer-events-none select-none z-30",
        className,
      )}
    >
      {/* Ambient soft glow on the paper */}
      <div
        className="absolute w-12 h-12 rounded-full blur-md opacity-80 pointer-events-none"
        style={{ backgroundColor: c.glow }}
      />

      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "relative z-10 drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isHovered ? "scale-110" : "scale-100",
        )}
      >
        <defs>
          <radialGradient
            id={`jelly-dome-${pinId}`}
            cx="32%"
            cy="30%"
            r="68%"
            fx="32%"
            fy="30%"
          >
            <stop offset="0%" stopColor={c.domeGrad[0]} stopOpacity="0.95" />
            <stop offset="35%" stopColor={c.domeGrad[1]} stopOpacity="0.9" />
            <stop offset="100%" stopColor={c.domeGrad[2]} stopOpacity="0.85" />
          </radialGradient>
          <radialGradient id={`jelly-rim-${pinId}`} cx="50%" cy="50%" r="50%">
            <stop offset="65%" stopColor={c.rimGrad[0]} />
            <stop offset="100%" stopColor={c.rimGrad[1]} />
          </radialGradient>
        </defs>

        {/* Soft shadow under base */}
        <ellipse cx="17" cy="18.5" rx="10.5" ry="10.5" fill="rgba(0,0,0,0.22)" />

        {/* Outer flange ring */}
        <circle cx="17" cy="17" r="10.5" fill={`url(#jelly-rim-${pinId})`} />

        {/* Inner translucent dome */}
        <circle cx="17" cy="16.5" r="8.5" fill={`url(#jelly-dome-${pinId})`} />

        {/* Glossy top-left specular reflection */}
        <ellipse
          cx="14.5"
          cy="13.5"
          rx="3"
          ry="1.8"
          transform="rotate(-25 14.5 13.5)"
          fill="#ffffff"
          fillOpacity="0.9"
        />

        {/* Subtle rim highlight */}
        <ellipse
          cx="20"
          cy="19"
          rx="1.5"
          ry="0.8"
          transform="rotate(-20 20 19)"
          fill="#ffffff"
          fillOpacity="0.4"
        />
      </svg>
    </div>
  );
}

const ZERO_GLYPH =
  "M 20 6 C 11 7, 5 16, 6 25 C 7 33, 14 36, 20 34 C 26 32, 28 23, 27 15 C 26 9, 23 6, 19 6";

// Second digit of a handwritten "0N" number (the leading 0 is shared).
const DIGIT_GLYPHS: Record<string, string> = {
  "1": "M 37 17 C 40 15, 45 12, 48 9 L 48 35",
  "2": "M 36 15 C 37 10, 42 7, 47 9 C 52 11, 52 17, 47 22 L 37 34 L 54 34",
  "3": "M 37 12 C 40 8, 48 7, 50 12 C 52 17, 46 20, 42 20 C 47 21, 52 24, 51 29 C 50 34, 43 36, 38 34",
  "4": "M 47 8 L 36 24 L 54 24 M 47 8 L 47 35",
  "5": "M 50 9 L 39 9 L 38 21 C 41 18, 48 18, 51 22 C 54 26, 51 33, 46 35 C 41 36, 36 33, 36 29",
};

/** A hand-drawn "0N" that writes itself in when `drawn` turns true. */
function HandwrittenNumber({
  num,
  color,
  drawn = true,
  duration = 1150,
  className,
}: {
  num: string;
  color: string;
  drawn?: boolean;
  duration?: number;
  className?: string;
}) {
  const digit = num.length === 2 && num[0] === "0" ? DIGIT_GLYPHS[num[1]] : undefined;
  if (!digit) {
    return (
      <span className={cn("text-2xl font-bold italic", className)} style={{ color }}>
        {num}
      </span>
    );
  }

  const stroke = (delay: number): React.CSSProperties => ({
    strokeDashoffset: drawn ? 0 : 1,
    opacity: drawn ? 1 : 0,
    transition: `stroke-dashoffset ${Math.round(duration * 0.55)}ms ${SOFT} ${Math.round(
      duration * (0.16 + delay),
    )}ms, opacity 120ms linear ${Math.round(duration * (0.16 + delay))}ms`,
  });

  return (
    <svg
      viewBox="0 0 65 38"
      className={cn("w-14 h-8 select-none", className)}
      fill="none"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={ZERO_GLYPH}
        pathLength={1}
        strokeDasharray={1}
        style={stroke(0)}
        className={NO_MOTION}
      />
      <path
        d={digit}
        pathLength={1}
        strokeDasharray={1}
        style={stroke(0.12)}
        className={NO_MOTION}
      />
    </svg>
  );
}

const ROADMAP_PADS: Record<
  string,
  { padBg: string; color: string; pinAccent: "orange" | "blue" | "purple" }
> = {
  orange: {
    padBg: "bg-[#fef3ee] dark:bg-[#251712]",
    color: "#ff6a3d",
    pinAccent: "orange",
  },
  blue: {
    padBg: "bg-[#eef2ff] dark:bg-[#121c2d]",
    color: "#3b82f6",
    pinAccent: "blue",
  },
  purple: {
    padBg: "bg-[#f5eefc] dark:bg-[#211530]",
    color: "#9333ea",
    pinAccent: "purple",
  },
};

function RoadmapCard({
  item,
  tilt = 4,
  interactive = true,
  isSettled,
  emergeStyle,
  duration = 1150,
}: {
  item: ToolkitItem;
  /** Resting rotation in degrees. */
  tilt?: number;
  interactive?: boolean;
  isSettled?: boolean;
  emergeStyle?: React.CSSProperties;
  duration?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const shown = usePostMount();
  const on = !!isSettled && shown;
  const config = ROADMAP_PADS[item.accentColor] || ROADMAP_PADS.orange;

  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={() => {
        if (interactive && isSettled) setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        item.onClick?.();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          item.onClick?.();
        }
      }}
      style={{
        ...emergeStyle,
        transform: isSettled
          ? isHovered
            ? "rotate(0deg) translate3d(0, -10px, 0)"
            : `rotate(${tilt}deg)`
          : emergeStyle?.transform,
        boxShadow: isHovered ? RAISED_SHADOW : SURFACE_SHADOW,
        transition: isSettled
          ? `transform 700ms ${SOFT}, box-shadow 700ms ${SOFT}, opacity 500ms ease, scale 200ms ease`
          : `transform ${duration}ms ${SOFT}, opacity ${Math.round(
              duration * 0.65,
            )}ms ease-out`,
        zIndex: isHovered ? 40 : 10,
      }}
      className={cn(
        "group relative rounded-[1.75rem] bg-card p-2.5 pb-3 sm:p-3 sm:pb-3.5",
        "will-change-transform text-left outline-none select-none w-full max-w-[310px] mx-auto",
        NO_MOTION,
        interactive &&
          isSettled &&
          "cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      )}
    >
      {/* 3D Jelly Pushpin pinned at top center */}
      <div
        className="absolute -top-4 left-1/2 -translate-x-1/2 z-30"
        style={pinDrop(on, duration)}
      >
        <JellyPushPin accent={config.pinAccent} isHovered={isHovered} />
      </div>

      {/* Inner pastel panel */}
      <div
        className={cn(
          "rounded-[1.25rem] p-5 pt-4 flex flex-col justify-start min-h-[195px] sm:min-h-[210px]",
          config.padBg,
        )}
      >
        {/* Handwritten number + icon */}
        <div className="mb-1.5 flex items-center justify-between">
          <HandwrittenNumber
            num={item.number}
            color={config.color}
            drawn={on}
            duration={duration}
          />
          {item.icon && (
            <div
              style={{ ...reveal(on, 1, duration, "x"), color: config.color }}
              className={cn(
                "size-9 rounded-full bg-card/70 shadow-[0_1px_2px_rgba(0,0,0,0.06)] flex items-center justify-center shrink-0",
                NO_MOTION,
              )}
            >
              {item.icon}
            </div>
          )}
        </div>

        {/* Title */}
        <h4
          style={reveal(on, 2, duration)}
          className={cn(
            "text-[17px] sm:text-[18px] font-bold text-foreground tracking-tight leading-snug",
            NO_MOTION,
          )}
        >
          {item.title}
        </h4>

        {/* Description */}
        <p
          style={reveal(on, 3, duration)}
          className={cn(
            "text-[11.5px] sm:text-[12px] text-muted-foreground leading-[1.55] mt-2",
            NO_MOTION,
          )}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}

function RoadmapFooter({
  note,
  on,
  duration,
  size,
}: {
  note?: FooterNote;
  on: boolean;
  duration: number;
  size: "sm" | "md";
}) {
  return (
    <div className="pt-4 flex flex-col items-center justify-center text-center select-none">
      <img
        src={
          note?.avatar ||
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces"
        }
        alt="Design partner"
        width={size === "md" ? 40 : 36}
        height={size === "md" ? 40 : 36}
        decoding="async"
        style={reveal(on, 0, duration)}
        className={cn(
          "rounded-full object-cover ring-2 ring-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
          size === "md" ? "size-10" : "size-9",
          NO_MOTION,
        )}
      />
      <div
        style={reveal(on, 1, duration)}
        className={cn(
          "mt-2 text-xs sm:text-[13px] text-muted-foreground font-medium leading-tight",
          NO_MOTION,
        )}
      >
        {note?.text || (
          <>
            Your{" "}
            <span className="text-[#ea580c] font-semibold">
              {note?.highlightText || "all in one"}
            </span>
            <br />
            design partner.
          </>
        )}
      </div>
    </div>
  );
}

// Which column each roadmap card sits in, the animation step it emerges at,
// and its resting tilt. Even steps are the connector lines between them.
const ROADMAP_SLOTS = [
  { col: 0, step: 1, tilt: 4 },
  { col: 1, step: 3, tilt: 4 },
  { col: 0, step: 5, tilt: 4 },
  { col: 1, step: 7, tilt: -3.5 },
  { col: 0, step: 9, tilt: 3 },
] as const;

const ROADMAP_FOOTER_STEP = 11;

function emerge(on: boolean, x: string, scale = 0.92): React.CSSProperties {
  return {
    opacity: on ? 1 : 0,
    transform: on ? undefined : `translate3d(${x}, -1rem, 0) scale(${scale})`,
    pointerEvents: on ? "auto" : "none",
  };
}

function RoadmapLayout({
  items,
  animStep,
  duration,
  interactive,
  footerNote,
}: {
  items: ToolkitItem[];
  animStep: number;
  duration: number;
  interactive: boolean;
  footerNote?: FooterNote;
}) {
  const footerOn = animStep >= ROADMAP_FOOTER_STEP;

  const column = (col: 0 | 1) =>
    ROADMAP_SLOTS.map((slot, i) => {
      const item = items[i];
      if (!item || slot.col !== col) return null;
      const settled = animStep >= slot.step;
      return (
        <RoadmapCard
          key={item.id ?? i}
          item={item}
          tilt={slot.tilt}
          interactive={interactive}
          isSettled={settled}
          duration={duration}
          emergeStyle={emerge(settled, col === 0 ? "-2rem" : "2rem")}
        />
      );
    });

  return (
    <div className="relative z-10 w-full max-w-3xl mx-auto">
      {/* Desktop & tablet: two staggered columns */}
      <div className="hidden sm:grid grid-cols-2 gap-x-12 md:gap-x-16 gap-y-12 items-start">
        <div className="flex flex-col gap-16 md:gap-20">{column(0)}</div>
        <div className="flex flex-col gap-16 md:gap-20 pt-28 md:pt-32">
          {column(1)}
          <RoadmapFooter
            note={footerNote}
            on={footerOn}
            duration={duration}
            size="md"
          />
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="sm:hidden flex flex-col gap-10 w-full max-w-xs mx-auto">
        {items.map((item, idx) => {
          const settled = animStep >= idx * 2 + 1;
          return (
            <RoadmapCard
              key={item.id ?? idx}
              item={item}
              tilt={idx % 2 === 0 ? 3 : -3}
              interactive={interactive}
              isSettled={settled}
              duration={duration}
              emergeStyle={emerge(settled, "0px", 0.95)}
            />
          );
        })}
        <RoadmapFooter
          note={footerNote}
          on={footerOn}
          duration={duration}
          size="sm"
        />
      </div>
    </div>
  );
}

// Connector segments, drawn in order as each card lands. `step` is the
// animation step at which the segment starts drawing; `mobile` is its
// [from, to] on the straight vertical connector.
const ROADMAP_SEGMENTS = [
  { d: "M 200 140 C 380 140, 440 290, 600 290", step: 2, mobile: [110, 370] },
  { d: "M 600 290 C 440 290, 380 480, 200 480", step: 4, mobile: [370, 630] },
  { d: "M 200 480 C 380 480, 440 660, 600 660", step: 6, mobile: [630, 890] },
  { d: "M 600 660 C 440 660, 380 850, 200 850", step: 8, mobile: [890, 1150] },
  { d: "M 200 850 C 270 980, 400 1030, 495 1030", step: 10, mobile: [1150, 1310] },
] as const;

function RoadmapConnectors({
  animStep,
  duration,
}: {
  animStep: number;
  duration: number;
}) {
  const id = useId().replace(/:/g, "-");
  const drawMs = Math.round(650 * (duration / 1150));
  const last = ROADMAP_SEGMENTS.length - 1;
  const lastStep = ROADMAP_SEGMENTS[last].step;
  const arrowStyle: React.CSSProperties = {
    transitionDelay:
      animStep >= lastStep ? `${Math.round(580 * (duration / 1150))}ms` : "0ms",
  };
  const maskDraw = (step: number): React.SVGProps<SVGPathElement> => ({
    pathLength: 100,
    strokeDasharray: 100,
    strokeDashoffset: animStep >= step ? 0 : 100,
    style: { transition: `stroke-dashoffset ${drawMs}ms ${SOFT}` },
    className: NO_MOTION,
  });
  const dash = "text-foreground/25";
  const arrow = cn(
    "text-foreground/45 transition-opacity duration-300 motion-reduce:transition-none",
    animStep >= lastStep ? "opacity-100" : "opacity-0",
  );

  return (
    <>
      {/* Desktop & tablet: curved connector through the card centres */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden sm:block"
        viewBox="0 0 800 1200"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          {ROADMAP_SEGMENTS.map((seg, i) => (
            <mask key={i} id={`mask-seg-${i}-${id}`}>
              <path
                d={seg.d}
                fill="none"
                stroke="white"
                strokeWidth="20"
                {...maskDraw(seg.step)}
              />
            </mask>
          ))}
        </defs>

        {ROADMAP_SEGMENTS.map((seg, i) => (
          <path
            key={i}
            d={seg.d}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
            className={dash}
            mask={`url(#mask-seg-${i}-${id})`}
          />
        ))}

        <polygon
          points="490,1024 502,1030 490,1036"
          fill="currentColor"
          className={arrow}
          style={arrowStyle}
        />
      </svg>

      {/* Mobile: straight vertical connector */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 sm:hidden"
        viewBox="0 0 100 1450"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          {ROADMAP_SEGMENTS.map((seg, i) => (
            <mask key={i} id={`m-mask-seg-${i}-${id}`}>
              <path
                d={`M 50 ${seg.mobile[0]} L 50 ${seg.mobile[1]}`}
                fill="none"
                stroke="white"
                strokeWidth="30"
                {...maskDraw(seg.step)}
              />
            </mask>
          ))}
        </defs>

        {ROADMAP_SEGMENTS.map((seg, i) => (
          <path
            key={i}
            d={`M 50 ${seg.mobile[0]} L 50 ${seg.mobile[1]}`}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
            className={dash}
            mask={`url(#m-mask-seg-${i}-${id})`}
          />
        ))}

        <polygon
          points="47,1308 50,1316 53,1308"
          fill="currentColor"
          className={arrow}
          style={arrowStyle}
        />
      </svg>
    </>
  );
}
