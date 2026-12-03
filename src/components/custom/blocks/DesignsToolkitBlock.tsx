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
  CodeIcon,
  DatabaseIcon,
  GitBranchIcon,
  GlobeIcon,
  ImageIcon,
  LayersIcon,
  MailIcon,
  MessageSquareQuoteIcon,
  PaletteIcon,
  RotateCcwIcon,
  ShapesIcon,
  ShieldCheckIcon,
  SparklesIcon,
  WindIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

export interface ToolkitItem {
  id?: string;
  number: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  iconName?: string;
  logoBg?: string;
  logoColor?: string;
  accentColor: "blue" | "red" | "green" | "pink" | "mint" | "cyan" | "orange" | "purple" | string;
  pinColor?: string;
  onClick?: () => void;
}

export interface FooterNote {
  avatar?: string;
  text?: React.ReactNode;
  highlightText?: string;
}

export interface DesignsToolkitProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "grid" | "roadmap";
  items?: ToolkitItem[];
  title?: string;
  description?: string;
  showDashedLine?: boolean;
  showGrid?: boolean;
  showLines?: boolean;
  interactive?: boolean;
  animated?: boolean;
  autoStartOnView?: boolean;
  animationDuration?: number;
  animationSpeed?: number;
  footerNote?: FooterNote;
}

// Soft settle: the one curve every transition here uses.
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const SURFACE_SHADOW =
  "0 1px 2px rgba(0,0,0,0.04), 0 12px 32px -16px rgba(0,0,0,0.18)";
const RAISED_SHADOW =
  "0 1px 2px rgba(0,0,0,0.04), 0 24px 48px -24px rgb(0 0 0 / 0.28)";
// Inline transitions beat classes, so reduced motion needs the important flag.
const NO_MOTION = "motion-reduce:transition-none!";

/**
 * Blur-in for one part of a card: it enters from blur and 14px away, and the
 * filter is dropped (not left at blur(0)) once it has settled. `index` is its
 * place in the left-to-right, top-to-bottom order of arrival.
 */
function reveal(
  on: boolean,
  index: number,
  duration: number,
  axis: "x" | "y" = "y",
): React.CSSProperties {
  const ms = Math.round(duration * 0.3);
  return {
    opacity: on ? 1 : 0,
    transform: on
      ? "none"
      : axis === "x"
        ? "translate3d(-14px, 0, 0)"
        : "translate3d(0, 14px, 0)",
    filter: on ? "none" : "blur(10px)",
    transition: `opacity ${ms}ms ease-out, transform ${ms}ms ${SOFT}, filter ${ms}ms ease-out`,
    transitionDelay: on
      ? `${Math.round(duration * 0.14 + index * duration * 0.035)}ms`
      : "0ms",
  };
}

/** The pushpin lands first: it drops in from above, then the card fills in. */
function pinDrop(on: boolean, duration: number): React.CSSProperties {
  const ms = Math.round(duration * 0.45);
  return {
    opacity: on ? 1 : 0,
    transform: on ? "none" : "translate3d(0, -10px, 0) scale(1.5)",
    filter: on ? "none" : "blur(6px)",
    transition: `opacity ${ms}ms ease-out, transform ${ms}ms ${SOFT}, filter ${ms}ms ease-out`,
  };
}

/** True one frame after mount, so a card that starts visible still plays its entrance. */
function usePostMount() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return ready;
}

// Realistic 3D pushpin with highlights and depth shadow
function PushPin({
  color = "#2563eb",
  className,
}: {
  color?: string;
  className?: string;
}) {
  const pinId = useId();

  return (
    <div
      className={cn(
        "relative flex items-center justify-center pointer-events-none select-none z-20",
        className,
      )}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 motion-reduce:transition-none"
      >
        <defs>
          <radialGradient
            id={`pin-grad-${pinId}`}
            cx="35%"
            cy="30%"
            r="65%"
            fx="35%"
            fy="30%"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="25%" stopColor={color} />
            <stop offset="100%" stopColor="#050505" stopOpacity="0.8" />
          </radialGradient>
          <radialGradient id={`pin-rim-${pinId}`} cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor={color} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.6" />
          </radialGradient>
        </defs>

        {/* Pin base ring shadow */}
        <circle cx="16" cy="16.5" r="11" fill="rgba(0, 0, 0, 0.25)" />

        {/* Lower rim */}
        <circle cx="16" cy="16" r="10.5" fill={`url(#pin-rim-${pinId})`} />

        {/* Inner top dome */}
        <circle cx="16" cy="15.5" r="8.5" fill={`url(#pin-grad-${pinId})`} />

        {/* Specular glass highlight reflection */}
        <ellipse
          cx="13.5"
          cy="12.5"
          rx="3"
          ry="1.8"
          transform="rotate(-25 13.5 12.5)"
          fill="#ffffff"
          opacity="0.8"
        />
        <circle cx="17.5" cy="11.5" r="1" fill="#ffffff" opacity="0.6" />
      </svg>
    </div>
  );
}

// Custom authentic brand icons
export function FreepikLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M4 4h16v4.5H9.5v2.8H18v4.2H9.5V20H4V4z" />
    </svg>
  );
}

export function PinterestLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.64 7.86 6.38 9.3-.09-.78-.17-1.98.04-2.83.19-.77 1.25-5.3 1.25-5.3s-.32-.64-.32-1.58c0-1.48.86-2.59 1.93-2.59.91 0 1.35.68 1.35 1.5 0 .91-.58 2.28-.88 3.55-.25 1.06.53 1.93 1.58 1.93 1.9 0 3.36-2 3.36-4.89 0-2.56-1.84-4.35-4.47-4.35-3.05 0-4.84 2.29-4.84 4.65 0 .92.35 1.91.79 2.45.09.11.1.2.07.31-.08.33-.26 1.05-.29 1.2-.05.2-.16.24-.37.15-1.38-.64-2.24-2.66-2.24-4.28 0-3.48 2.53-6.68 7.3-6.68 3.83 0 6.81 2.73 6.81 6.38 0 3.81-2.4 6.87-5.73 6.87-1.12 0-2.17-.58-2.53-1.27l-.69 2.63c-.25.96-.93 2.16-1.38 2.9A9.97 9.97 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}

export function EnvatoLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M19.4 3.6C16.8 1.2 11.2 2 8.3 4.2 4.6 7 3.3 12.3 5.4 16.6c2 4 6.8 6.2 11.2 5 4.3-1.2 7.1-5.6 6.4-10-.4-2.7-1.8-6-3.6-8zm-3.5 13.9c-2.4 1.7-6 .9-7.2-1.6-.9-1.9-.3-4.3 1.3-5.6 1.8-1.5 4.4-1.8 6.5-.8 1.2.6 1.9 1.7 1.9 3.1 0 2-1 3.8-2.5 4.9z" />
    </svg>
  );
}

export function DribbbleLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm7.65 7.42a15.82 15.82 0 0 1-5.18-.89c-.16-.38-.33-.76-.52-1.14 3.03-1.42 5.09-1.21 5.7.03zm-7.65-5.42c2.25 0 4.3.93 5.78 2.43-.87-.79-2.76-.87-5.32.33-.85-1.57-1.8-2.92-2.81-3.95.74-.52 1.51-.81 2.35-.81zm-4.39 1.63c.96 1 1.87 2.3 2.68 3.8-2.87.89-5.96.95-7.53.94 1-2.2 2.76-3.95 4.85-4.74zM3.99 12c0-.12.01-.25.02-.37 1.92.01 5.44-.06 8.59-1.07.23.48.44.96.63 1.45-3.8 1.15-7.23 3.65-8.8 6.13-.28-.68-.44-1.42-.44-2.14zm4.4 7.02c1.47-2.3 4.67-4.66 8.35-5.74.88 2.27 1.25 4.54 1.34 5.25A7.95 7.95 0 0 1 8.39 19.02zm11.23-2.16c-.19-.77-.66-2.95-1.56-5.11 1.71.28 3.25.9 3.51 1.02-.32 1.55-1.03 2.95-1.95 4.09z" />
    </svg>
  );
}

export function FlaticonLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2L3 8v8l9 6 9-6V8l-9-6zm0 3.3L18.3 9 12 12.7 5.7 9 12 5.3zM5 10.3l6 3.6v6.8l-6-4v-6.4zm8 10.4v-6.8l6-3.6v6.4l-6 4z" />
    </svg>
  );
}

export function MockupWorldLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M4 6h3.5l2.5 5 2.5-5H16l-3.5 7.5L16 21h-3.5L10 16l-2.5 5H4l3.5-7.5L4 6zm10 0h2.5l2 4 2-4H23l-3 6 3 6h-2.5l-2-4-2 4H14l3-6-3-6z" />
    </svg>
  );
}

export const CREATIVE_TOOLKIT_ITEMS: ToolkitItem[] = [
  {
    id: "freepik",
    number: "01",
    title: "Freepik",
    description:
      "Freepik offers free and premium vectors, photos, PSDs, and mockups for graphic designers.",
    icon: <PaletteIcon className="size-5" />,
    logoBg: "bg-blue-600 text-white",
    accentColor: "blue",
    pinColor: "#2563eb",
    onClick: () => {},
  },
  {
    id: "pinterest",
    number: "02",
    title: "Pinterest",
    description:
      "Pinterest is a visual platform for discovering, saving, and sharing creative ideas.",
    icon: <SparklesIcon className="size-5" />,
    logoBg: "bg-red-600 text-white",
    accentColor: "red",
    pinColor: "#dc2626",
    onClick: () => {},
  },
  {
    id: "envato",
    number: "03",
    title: "Envato",
    description:
      "Envato is a marketplace for premium design assets like templates, graphics, videos, and more.",
    icon: <LayersIcon className="size-5" />,
    logoBg: "bg-[#7cb342] text-zinc-950",
    accentColor: "green",
    pinColor: "#65a30d",
    onClick: () => {},
  },
  {
    id: "dribbble",
    number: "04",
    title: "Dribbble",
    description:
      "Dribbble is a platform for showcasing, discovering, and connecting with creative design work.",
    icon: <DribbbleLogo />,
    logoBg: "bg-pink-500 text-white",
    accentColor: "pink",
    pinColor: "#db2777",
    onClick: () => {},
  },
  {
    id: "flaticon",
    number: "05",
    title: "Flaticon",
    description:
      "Flaticon offers millions of free and premium vector icons, stickers, and UI interface graphics.",
    icon: <ShapesIcon className="size-5" />,
    logoBg: "bg-emerald-500 text-white",
    accentColor: "mint",
    pinColor: "#059669",
    onClick: () => {},
  },
  {
    id: "mockup-world",
    number: "06",
    title: "Mockup World",
    description:
      "Mockup World offers free, high-quality PSD mockups for showcasing designs in realistic settings.",
    icon: <ImageIcon className="size-5" />,
    logoBg: "bg-gradient-to-tr from-cyan-500 to-sky-400 text-white",
    accentColor: "cyan",
    pinColor: "#0891b2",
    onClick: () => {},
  },
];

export const DEVELOPER_TOOLKIT_ITEMS: ToolkitItem[] = [
  {
    id: "nextjs",
    number: "01",
    title: "Next.js",
    description:
      "The React framework for high-performance production web applications.",
    icon: <GlobeIcon className="size-5" />,
    logoBg: "bg-zinc-900 text-white dark:bg-zinc-800",
    accentColor: "blue",
    pinColor: "#2563eb",
    onClick: () => {},
  },
  {
    id: "typescript",
    number: "02",
    title: "TypeScript",
    description:
      "Strongly typed programming language that builds on JavaScript syntax.",
    icon: <CodeIcon className="size-5" />,
    logoBg: "bg-blue-600 text-white",
    accentColor: "red",
    pinColor: "#dc2626",
    onClick: () => {},
  },
  {
    id: "tailwind",
    number: "03",
    title: "Tailwind CSS",
    description:
      "Utility-first CSS framework for rapid and maintainable UI design.",
    icon: <WindIcon className="size-5" />,
    logoBg: "bg-sky-500 text-white",
    accentColor: "green",
    pinColor: "#65a30d",
    onClick: () => {},
  },
  {
    id: "supabase",
    number: "04",
    title: "Supabase",
    description:
      "Open source Firebase alternative with PostgreSQL database and realtime sync.",
    icon: <DatabaseIcon className="size-5" />,
    logoBg: "bg-emerald-600 text-white",
    accentColor: "pink",
    pinColor: "#db2777",
    onClick: () => {},
  },
  {
    id: "github",
    number: "05",
    title: "GitHub",
    description:
      "Cloud-based hosting service for version control, CI/CD, and collaboration.",
    icon: <GitBranchIcon className="size-5" />,
    logoBg: "bg-zinc-950 text-white",
    accentColor: "mint",
    pinColor: "#059669",
    onClick: () => {},
  },
  {
    id: "vercel",
    number: "06",
    title: "Vercel",
    description:
      "Frontend cloud platform for seamless continuous deployment and serverless.",
    icon: <ZapIcon className="size-5" />,
    logoBg: "bg-zinc-900 text-white",
    accentColor: "cyan",
    pinColor: "#0891b2",
    onClick: () => {},
  },
];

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

export const DEFAULT_TOOLKIT_ITEMS: ToolkitItem[] = CREATIVE_TOOLKIT_ITEMS;

// Each accent is a soft tinted frame (no outline); the shadow does the lifting.
const ACCENT_STYLES: Record<
  string,
  { tint: string; numColor: string; pin: string }
> = {
  blue: {
    tint: "bg-blue-50/70 dark:bg-blue-950/25",
    numColor: "text-blue-600 dark:text-blue-400",
    pin: "#2563eb",
  },
  red: {
    tint: "bg-rose-50/70 dark:bg-rose-950/25",
    numColor: "text-rose-600 dark:text-rose-400",
    pin: "#dc2626",
  },
  green: {
    tint: "bg-lime-50/70 dark:bg-lime-950/25",
    numColor: "text-lime-600 dark:text-lime-400",
    pin: "#65a30d",
  },
  pink: {
    tint: "bg-pink-50/70 dark:bg-pink-950/25",
    numColor: "text-pink-600 dark:text-pink-400",
    pin: "#db2777",
  },
  mint: {
    tint: "bg-emerald-50/70 dark:bg-emerald-950/25",
    numColor: "text-emerald-600 dark:text-emerald-400",
    pin: "#059669",
  },
  cyan: {
    tint: "bg-cyan-50/70 dark:bg-cyan-950/25",
    numColor: "text-cyan-600 dark:text-cyan-400",
    pin: "#0891b2",
  },
  orange: {
    tint: "bg-orange-50/70 dark:bg-orange-950/25",
    numColor: "text-orange-600 dark:text-orange-500",
    pin: "#ea580c",
  },
  purple: {
    tint: "bg-purple-50/70 dark:bg-purple-950/25",
    numColor: "text-purple-600 dark:text-purple-400",
    pin: "#8b5cf6",
  },
};

export default function DesignsToolkitBlock({
  variant = "grid",
  items,
  title,
  description,
  showDashedLine = true,
  showGrid = true,
  showLines = variant === "roadmap",
  interactive = true,
  animated = true,
  autoStartOnView = true,
  animationDuration,
  animationSpeed,
  footerNote,
  className,
  ...props
}: DesignsToolkitProps) {
  const resolvedDefaultItems =
    variant === "roadmap" ? ROADMAP_TOOLKIT_ITEMS : CREATIVE_TOOLKIT_ITEMS;
  const activeItems = items ?? resolvedDefaultItems;
  // Not animated: zero-length transitions, so the end state shows at once.
  const duration = animated ? (animationDuration ?? animationSpeed ?? 1150) : 0;
  const [animStep, setAnimStep] = useState<number>(
    animated ? 0 : variant === "roadmap" ? 11 : 6,
  );
  const [breakpoint, setBreakpoint] = useState<"sm" | "md" | "lg">("lg");
  const containerRef = useRef<HTMLDivElement>(null);
  const ready = usePostMount();
  const hasStartedRef = useRef<boolean>(!autoStartOnView);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Track responsive screen size
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w >= 1024) setBreakpoint("lg");
      else if (w >= 768) setBreakpoint("md");
      else setBreakpoint("sm");
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
  }, []);

  // Choreographed animation sequence tailored for each breakpoint, scaled by duration
  const startAnimation = useCallback(() => {
    clearAllTimeouts();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAnimStep(variant === "roadmap" ? 11 : 6);
      return;
    }

    setAnimStep(0);

    const w = window.innerWidth;
    const factor = duration / 1150;

    if (variant === "roadmap") {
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
      return;
    }

    if (w >= 1024) {
      // LG Screen: 2 visible -> 1 emerges -> 3 emerges -> 4 emerges -> 5 emerges -> 6 emerges
      const t1 = setTimeout(() => setAnimStep(1), Math.round(900 * factor)); // Card 01
      const t2 = setTimeout(() => setAnimStep(2), Math.round(2100 * factor)); // Card 03
      const t3 = setTimeout(() => setAnimStep(3), Math.round(3300 * factor)); // Card 04
      const t4 = setTimeout(() => setAnimStep(4), Math.round(4500 * factor)); // Card 05
      const t5 = setTimeout(() => setAnimStep(5), Math.round(5700 * factor)); // Card 06
      const t6 = setTimeout(() => setAnimStep(6), Math.round(7000 * factor)); // Settled
      timeoutsRef.current.push(t1, t2, t3, t4, t5, t6);
    } else if (w >= 768) {
      // MD Screen: Row 1 [01, 02] visible -> Row 2 [03, 04] emerges from under [01, 02] -> Row 3 [05, 06] emerges from under [03, 04]
      const t1 = setTimeout(() => setAnimStep(1), Math.round(1100 * factor)); // [03, 04] emerge
      const t2 = setTimeout(() => setAnimStep(2), Math.round(2400 * factor)); // [05, 06] emerge
      const t3 = setTimeout(() => setAnimStep(3), Math.round(3700 * factor)); // Settled
      timeoutsRef.current.push(t1, t2, t3);
    } else {
      // SM Screen: Card 01 visible -> 02 from under 01 -> 03 from under 02 -> 04 from under 03 -> 05 from under 04 -> 06 from under 05
      const t1 = setTimeout(() => setAnimStep(1), Math.round(800 * factor)); // Card 02
      const t2 = setTimeout(() => setAnimStep(2), Math.round(1900 * factor)); // Card 03
      const t3 = setTimeout(() => setAnimStep(3), Math.round(3000 * factor)); // Card 04
      const t4 = setTimeout(() => setAnimStep(4), Math.round(4100 * factor)); // Card 05
      const t5 = setTimeout(() => setAnimStep(5), Math.round(5200 * factor)); // Card 06
      const t6 = setTimeout(() => setAnimStep(6), Math.round(6400 * factor)); // Settled
      timeoutsRef.current.push(t1, t2, t3, t4, t5, t6);
    }
  }, [clearAllTimeouts, duration, variant]);

  useEffect(() => {
    if (!animated) {
      setAnimStep(variant === "roadmap" ? 11 : 6);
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
  }, [animated, autoStartOnView, variant, startAnimation, clearAllTimeouts]);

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
        variant === "roadmap" && "p-6 sm:p-10 lg:p-12",
        className,
      )}
      {...props}
    >
      {/* Background Ruled Lines for Roadmap or Note paper */}
      {showLines && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent, transparent 33px, color-mix(in oklab, var(--foreground) 5%, transparent) 33px, color-mix(in oklab, var(--foreground) 5%, transparent) 34px)",
          }}
        />
      )}

      {/* Background Grid Pattern (for Grid variant) */}
      {showGrid && variant !== "roadmap" && (
        <div
          className="absolute inset-0 pointer-events-none opacity-60 dark:opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: "44px 44px",
            color: "var(--border)",
            maskImage:
              "radial-gradient(ellipse 90% 90% at 50% 50%, #000 65%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 90% at 50% 50%, #000 65%, transparent 100%)",
          }}
        />
      )}

      {/* Decorative Dashed Wave Line Connecting the Cards across the Corkboard (Grid variant - LG) */}
      {variant === "grid" && showDashedLine && (
        <svg
          className={cn(
            "absolute inset-0 w-full h-full pointer-events-none z-0 hidden lg:block transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            animStep >= 5 ? "opacity-100" : "opacity-0",
          )}
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 600"
        >
          <path
            d="M 20 90 C 90 90, 110 85, 175 80 C 230 75, 380 70, 500 160 C 620 250, 700 85, 825 80 C 890 75, 960 160, 990 190"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="text-foreground/20 dark:text-foreground/25"
          />
          <path
            d="M 10 400 C 60 380, 110 390, 175 390 C 280 390, 360 480, 500 480 C 620 480, 720 380, 825 390 C 890 395, 950 470, 990 510"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="text-foreground/20 dark:text-foreground/25"
          />
          <path
            d="M 500 220 C 500 280, 500 360, 500 430"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="text-foreground/15 dark:text-foreground/20"
          />
        </svg>
      )}

      {/* Dashed Line for MD Screen (2 Columns) */}
      {variant === "grid" && showDashedLine && (
        <svg
          className={cn(
            "absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:max-lg:block transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            animStep >= 2 ? "opacity-100" : "opacity-0",
          )}
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 700 800"
        >
          <path
            d="M 40 80 C 180 80, 350 80, 520 80 C 640 80, 640 340, 520 340 C 350 340, 180 340, 180 600 C 180 600, 350 600, 520 600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="text-foreground/20 dark:text-foreground/25"
          />
        </svg>
      )}

      {variant === "roadmap" && showDashedLine && (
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

      {/* RESPONSIVE LAYOUT DISPATCHER */}
      {variant === "roadmap" ? (
        <RoadmapBoard
          items={activeItems}
          animStep={animStep}
          duration={duration}
          interactive={interactive}
          footerNote={footerNote}
        />
      ) : (
        <>
          {breakpoint === "lg" && (
            /* ========================================================================= */
            /* LG DEVICE: 3 Columns x 2 Rows (Staggered Center)                         */
            /* Sequence: 02 visible -> 01 emerges -> 03 emerges -> 04 -> 05 -> 06        */
            /* ========================================================================= */
            <div className="relative z-10 grid grid-cols-3 gap-8 lg:gap-10 w-full max-w-5xl mx-auto items-start">
              {/* Column 1: Items 01 & 04 */}
              <div className="flex flex-col gap-8 lg:gap-10">
                {/* Card 01: Emerges 1st from beneath Card 02 to the left */}
                {activeItems[0] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[0]}
                    interactive={interactive}
                    isSettled={animStep >= 1}
                    emergeStyle={{
                      transform:
                        animStep >= 1
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(calc(100% + 2rem), 3.5rem, 0) scale(0.92)",
                      opacity: animStep >= 1 ? 1 : 0,
                      pointerEvents: animStep >= 1 ? "auto" : "none",
                      zIndex: animStep >= 3 ? 25 : 15,
                    }}
                  />
                )}
                {/* Card 04: Emerges 3rd downwards from beneath Card 01 */}
                {activeItems[3] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[3]}
                    interactive={interactive}
                    isSettled={animStep >= 3}
                    emergeStyle={{
                      transform:
                        animStep >= 3
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, calc(-100% - 2.5rem), 0) scale(0.92)",
                      opacity: animStep >= 3 ? 1 : 0,
                      pointerEvents: animStep >= 3 ? "auto" : "none",
                      zIndex: 10,
                    }}
                  />
                )}
              </div>

              {/* Column 2: Items 02 & 05 (Offset downwards for organic rhythm) */}
              <div className="flex flex-col gap-8 lg:gap-10 pt-14">
                {/* Card 02: Visible right from the start! */}
                {activeItems[1] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[1]}
                    interactive={interactive}
                    isSettled={true}
                    emergeStyle={{
                      transform: "translate3d(0, 0, 0) scale(1)",
                      opacity: 1,
                      zIndex: 30,
                    }}
                  />
                )}
                {/* Card 05: Emerges 4th downwards from beneath Card 02 */}
                {activeItems[4] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[4]}
                    interactive={interactive}
                    isSettled={animStep >= 4}
                    emergeStyle={{
                      transform:
                        animStep >= 4
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, calc(-100% - 2.5rem), 0) scale(0.92)",
                      opacity: animStep >= 4 ? 1 : 0,
                      pointerEvents: animStep >= 4 ? "auto" : "none",
                      zIndex: 10,
                    }}
                  />
                )}
              </div>

              {/* Column 3: Items 03 & 06 */}
              <div className="flex flex-col gap-8 lg:gap-10">
                {/* Card 03: Emerges 2nd from beneath Card 02 to the right */}
                {activeItems[2] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[2]}
                    interactive={interactive}
                    isSettled={animStep >= 2}
                    emergeStyle={{
                      transform:
                        animStep >= 2
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(calc(-100% - 2rem), 3.5rem, 0) scale(0.92)",
                      opacity: animStep >= 2 ? 1 : 0,
                      pointerEvents: animStep >= 2 ? "auto" : "none",
                      zIndex: animStep >= 5 ? 25 : 15,
                    }}
                  />
                )}
                {/* Card 06: Emerges 5th downwards from beneath Card 03 */}
                {activeItems[5] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[5]}
                    interactive={interactive}
                    isSettled={animStep >= 5}
                    emergeStyle={{
                      transform:
                        animStep >= 5
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, calc(-100% - 2.5rem), 0) scale(0.92)",
                      opacity: animStep >= 5 ? 1 : 0,
                      pointerEvents: animStep >= 5 ? "auto" : "none",
                      zIndex: 10,
                    }}
                  />
                )}
              </div>
            </div>
          )}

          {breakpoint === "md" && (
            /* ========================================================================= */
            /* MD DEVICE: 2 Columns x 3 Rows                                             */
            /* Row 1: [1, 2] visible                                                     */
            /* Row 2: [3, 4] emerges from underneath [1, 2]                              */
            /* Row 3: [5, 6] emerges from underneath [3, 4]                              */
            /* ========================================================================= */
            <div className="relative z-10 grid grid-cols-2 gap-8 w-full max-w-4xl mx-auto items-start">
              {/* Column 1: Items 01, 03, 05 */}
              <div className="flex flex-col gap-8">
                {/* Card 01: Visible right from the start in Row 1 */}
                {activeItems[0] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[0]}
                    interactive={interactive}
                    isSettled={true}
                    emergeStyle={{
                      transform: "translate3d(0, 0, 0) scale(1)",
                      opacity: 1,
                      zIndex: 30,
                    }}
                  />
                )}
                {/* Card 03: Emerges downwards from beneath Card 01 in Row 2 */}
                {activeItems[2] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[2]}
                    interactive={interactive}
                    isSettled={animStep >= 1}
                    emergeStyle={{
                      transform:
                        animStep >= 1
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, calc(-100% - 2rem), 0) scale(0.92)",
                      opacity: animStep >= 1 ? 1 : 0,
                      pointerEvents: animStep >= 1 ? "auto" : "none",
                      zIndex: animStep >= 2 ? 20 : 15,
                    }}
                  />
                )}
                {/* Card 05: Emerges downwards from beneath Card 03 in Row 3 */}
                {activeItems[4] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[4]}
                    interactive={interactive}
                    isSettled={animStep >= 2}
                    emergeStyle={{
                      transform:
                        animStep >= 2
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, calc(-100% - 2rem), 0) scale(0.92)",
                      opacity: animStep >= 2 ? 1 : 0,
                      pointerEvents: animStep >= 2 ? "auto" : "none",
                      zIndex: 10,
                    }}
                  />
                )}
              </div>

              {/* Column 2: Items 02, 04, 06 */}
              <div className="flex flex-col gap-8">
                {/* Card 02: Visible right from the start in Row 1 */}
                {activeItems[1] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[1]}
                    interactive={interactive}
                    isSettled={true}
                    emergeStyle={{
                      transform: "translate3d(0, 0, 0) scale(1)",
                      opacity: 1,
                      zIndex: 30,
                    }}
                  />
                )}
                {/* Card 04: Emerges downwards from beneath Card 02 in Row 2 */}
                {activeItems[3] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[3]}
                    interactive={interactive}
                    isSettled={animStep >= 1}
                    emergeStyle={{
                      transform:
                        animStep >= 1
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, calc(-100% - 2rem), 0) scale(0.92)",
                      opacity: animStep >= 1 ? 1 : 0,
                      pointerEvents: animStep >= 1 ? "auto" : "none",
                      zIndex: animStep >= 2 ? 20 : 15,
                    }}
                  />
                )}
                {/* Card 06: Emerges downwards from beneath Card 04 in Row 3 */}
                {activeItems[5] && (
                  <ToolkitCard
                    duration={duration}
                    item={activeItems[5]}
                    interactive={interactive}
                    isSettled={animStep >= 2}
                    emergeStyle={{
                      transform:
                        animStep >= 2
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, calc(-100% - 2rem), 0) scale(0.92)",
                      opacity: animStep >= 2 ? 1 : 0,
                      pointerEvents: animStep >= 2 ? "auto" : "none",
                      zIndex: 10,
                    }}
                  />
                )}
              </div>
            </div>
          )}

          {breakpoint === "sm" && (
            /* ========================================================================= */
            /* SM DEVICE (Mobile): 1 Column x 6 Rows                                     */
            /* Sequence: 1 visible -> 2 from under 1 -> 3 from under 2 -> 4 -> 5 -> 6     */
            /* ========================================================================= */
            <div className="relative z-10 flex flex-col gap-6 w-full max-w-sm mx-auto items-stretch">
              {/* Card 01: Visible right from the start */}
              {activeItems[0] && (
                <ToolkitCard
                  duration={duration}
                  item={activeItems[0]}
                  interactive={interactive}
                  isSettled={true}
                  emergeStyle={{
                    transform: "translate3d(0, 0, 0) scale(1)",
                    opacity: 1,
                    zIndex: 35,
                  }}
                />
              )}
              {/* Card 02: Emerges downwards from beneath Card 01 */}
              {activeItems[1] && (
                <ToolkitCard
                  duration={duration}
                  item={activeItems[1]}
                  interactive={interactive}
                  isSettled={animStep >= 1}
                  emergeStyle={{
                    transform:
                      animStep >= 1
                        ? "translate3d(0, 0, 0) scale(1)"
                        : "translate3d(0, calc(-100% - 1.5rem), 0) scale(0.92)",
                    opacity: animStep >= 1 ? 1 : 0,
                    pointerEvents: animStep >= 1 ? "auto" : "none",
                    zIndex: animStep >= 2 ? 30 : 25,
                  }}
                />
              )}
              {/* Card 03: Emerges downwards from beneath Card 02 */}
              {activeItems[2] && (
                <ToolkitCard
                  duration={duration}
                  item={activeItems[2]}
                  interactive={interactive}
                  isSettled={animStep >= 2}
                  emergeStyle={{
                    transform:
                      animStep >= 2
                        ? "translate3d(0, 0, 0) scale(1)"
                        : "translate3d(0, calc(-100% - 1.5rem), 0) scale(0.92)",
                    opacity: animStep >= 2 ? 1 : 0,
                    pointerEvents: animStep >= 2 ? "auto" : "none",
                    zIndex: animStep >= 3 ? 25 : 20,
                  }}
                />
              )}
              {/* Card 04: Emerges downwards from beneath Card 03 */}
              {activeItems[3] && (
                <ToolkitCard
                  duration={duration}
                  item={activeItems[3]}
                  interactive={interactive}
                  isSettled={animStep >= 3}
                  emergeStyle={{
                    transform:
                      animStep >= 3
                        ? "translate3d(0, 0, 0) scale(1)"
                        : "translate3d(0, calc(-100% - 1.5rem), 0) scale(0.92)",
                    opacity: animStep >= 3 ? 1 : 0,
                    pointerEvents: animStep >= 3 ? "auto" : "none",
                    zIndex: animStep >= 4 ? 20 : 15,
                  }}
                />
              )}
              {/* Card 05: Emerges downwards from beneath Card 04 */}
              {activeItems[4] && (
                <ToolkitCard
                  duration={duration}
                  item={activeItems[4]}
                  interactive={interactive}
                  isSettled={animStep >= 4}
                  emergeStyle={{
                    transform:
                      animStep >= 4
                        ? "translate3d(0, 0, 0) scale(1)"
                        : "translate3d(0, calc(-100% - 1.5rem), 0) scale(0.92)",
                    opacity: animStep >= 4 ? 1 : 0,
                    pointerEvents: animStep >= 4 ? "auto" : "none",
                    zIndex: animStep >= 5 ? 15 : 10,
                  }}
                />
              )}
              {/* Card 06: Emerges downwards from beneath Card 05 */}
              {activeItems[5] && (
                <ToolkitCard
                  duration={duration}
                  item={activeItems[5]}
                  interactive={interactive}
                  isSettled={animStep >= 5}
                  emergeStyle={{
                    transform:
                      animStep >= 5
                        ? "translate3d(0, 0, 0) scale(1)"
                        : "translate3d(0, calc(-100% - 1.5rem), 0) scale(0.92)",
                    opacity: animStep >= 5 ? 1 : 0,
                    pointerEvents: animStep >= 5 ? "auto" : "none",
                    zIndex: 5,
                  }}
                />
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ToolkitCard({
  item,
  interactive,
  isSettled,
  emergeStyle,
  duration = 1150,
}: {
  item: ToolkitItem;
  interactive?: boolean;
  isSettled?: boolean;
  emergeStyle?: React.CSSProperties;
  duration?: number;
}) {
  const accent = ACCENT_STYLES[item.accentColor] || ACCENT_STYLES.blue;
  const shown = usePostMount();
  const on = !!isSettled && shown;

  return (
    <div
      role="button"
      tabIndex={0}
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
        transition: isSettled
          ? `transform 650ms ${SOFT}, translate 600ms ${SOFT}, scale 200ms ease, box-shadow 600ms ${SOFT}, opacity 400ms ease`
          : `transform ${duration}ms ${SOFT}, opacity ${Math.round(
              duration * 0.65,
            )}ms ease-out`,
      }}
      className={cn(
        "group relative rounded-[1.75rem] p-2.5 sm:p-3 will-change-transform text-left outline-none select-none",
        "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
        NO_MOTION,
        accent.tint,
        interactive &&
          isSettled &&
          "cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-24px_rgb(0_0_0/0.28)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      )}
    >
      {/* 3D Pushpin: lands first, then the card content cascades in */}
      <div
        className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30"
        style={pinDrop(on, duration)}
      >
        <PushPin color={item.pinColor || accent.pin} />
      </div>

      {/* Inner card */}
      <div className="relative z-10 w-full rounded-[1.25rem] bg-card text-card-foreground p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] flex flex-col justify-between min-h-[180px] sm:min-h-[200px]">
        {/* Top Row: Number & Logo */}
        <div className="flex items-center justify-between gap-3">
          <span
            style={reveal(on, 0, duration, "x")}
            className={cn(
              "text-2xl sm:text-3xl font-extrabold tracking-tight font-sans leading-none",
              NO_MOTION,
              accent.numColor,
            )}
          >
            {item.number}
          </span>

          <div
            style={reveal(on, 1, duration, "x")}
            className={cn("shrink-0", NO_MOTION)}
          >
            <div
              className={cn(
                "w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none",
                item.logoBg || "bg-primary text-primary-foreground",
              )}
            >
              {item.icon}
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <div className="mt-4 flex-1">
          <h4
            style={reveal(on, 2, duration)}
            className={cn(
              "text-base sm:text-lg font-bold tracking-tight text-foreground font-sans",
              NO_MOTION,
            )}
          >
            {item.title}
          </h4>
          <p
            style={reveal(on, 3, duration)}
            className={cn(
              "text-xs sm:text-[13px] text-muted-foreground leading-relaxed mt-1.5",
              NO_MOTION,
            )}
          >
            {item.description}
          </p>
        </div>
      </div>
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

function RoadmapBoard({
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
