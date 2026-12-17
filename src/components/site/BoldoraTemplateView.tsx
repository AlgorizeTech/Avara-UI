"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Phone,
  Plus,
  X as CloseIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AtomIcon } from "@/components/custom/ui/animated-icons";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const NAV_ITEMS = ["START", "WORK", "PROJECTS", "NOTES", "HELLO"] as const;

const SERVICES = [
  {
    id: "digital-media",
    label: "PAID CAMPAIGNS",
    tagline: "Performance-driven ad funnels, targeted outreach & growth scaling.",
  },
  {
    id: "branding",
    label: "IDENTITY",
    tagline:
      "Transform your presence with Boldora — covering core positioning, visuals & expansion.",
  },
  {
    id: "art-direction",
    label: "VISUAL DESIGN",
    tagline:
      "Cohesive graphic frameworks, kinetic storytelling & launch aesthetics.",
  },
  {
    id: "web-development",
    label: "WEB ENGINEERING",
    tagline:
      "Bespoke responsive platforms, digital storefronts & rapid deployments.",
  },
] as const;

const CASE_STUDIES = [
  {
    tag: "iOS App",
    title: "Veltro - Mobile Banking",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1797488336/997f4335935585ec4647ab410e16054a-1797488336002.jpg",
  },
  {
    tag: "Mobile App",
    title: "Kinetix - Smart Tasks",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1797488336/848e356c08c32bc8ec0d39899e0b9b36-1797488336009.jpg",
  },
  {
    tag: "Fintech App",
    title: "Payloom - Instant Wallet",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1797488336/fccf7835b6cabc702c82a9100c64d277-1797488336013.jpg",
  },
  {
    tag: "Health App",
    title: "Pulsea - Daily Fitness",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1797488336/2967b8255b2f4f111786b74e5d154c6b-1797488336018.jpg",
  },
] as const;
const CUSTOMER_AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
];

const OUR_SERVICES_LIST = [
  {
    num: "01",
    title: "Brand Systems",
    description: "Identities built with focus, poise, and impact.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "02",
    title: "Product Craft",
    description:
      "Seamless user flows, tactile prototypes, and modular interface libraries.",
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "03",
    title: "Site Design & Engineering",
    description: "Fast-loading platforms engineered for scale.",
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "04",
    title: "Kinetic & Media Assets",
    description: "Dynamic narratives built to hold focus.",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "05",
    title: "Artistic Leadership",
    description: "Focused creative vision linking aesthetics to revenue targets.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=80",
  },
] as const;

const AWARDS_LIST = [
  {
    num: "01.",
    title: "Awwwards Jury Pick",
    date: "Jan 18, 2025",
    badgeTitle: "Best Launch",
    rank: "1st",
    cardDate: "Jan 18, 2025",
  },
  {
    num: "02.",
    title: "FWA Digital Craft Honors",
    date: "Mar 12, 2025",
    badgeTitle: "Studio of the week",
    rank: "2nd",
    cardDate: "July 22, 2025",
  },
  {
    num: "03.",
    title: "Next-Gen Web Interface Honors",
    date: "Apr 09, 2025",
    badgeTitle: "Top Interface",
    rank: "2nd",
    cardDate: "Apr 09, 2025",
  },
  {
    num: "04.",
    title: "CSSDA Best Interaction",
    date: "May 27, 2025",
    badgeTitle: "Motion Honor",
    rank: "1st",
    cardDate: "May 27, 2025",
  },
  {
    num: "05.",
    title: "Webby Visual Honor",
    date: "Aug 14, 2025",
    badgeTitle: "Design Merit",
    rank: "3rd",
    cardDate: "Aug 14, 2025",
  },
  {
    num: "06.",
    title: "Red Dot Digital Pick",
    date: "Sep 30, 2025",
    badgeTitle: "Jury Choice",
    rank: "1st",
    cardDate: "Sep 30, 2025",
  },
] as const;

const PLATFORM_RECOGNITIONS = [
  {
    id: "dribbble",
    line1: "#1 Agency globally",
    line2: "on Dribbble",
  },
  {
    id: "clutch",
    line1: "Top 50 Verified Studios",
    line2: "on Clutch",
  },
  {
    id: "goodfirms",
    line1: "5.0 Client Rating on",
    line2: "GoodFirms",
  },
  {
    id: "upwork",
    line1: "100% Delivery Score on",
    line2: "Upwork",
  },
] as const;

const MARQUEE_SERVICES = [
  "BRAND STRATEGY",
  "GROWTH AUDITS",
  "PRODUCT ENGINEERING",
  "SYSTEM DESIGN",
  "VISUAL CRAFT",
  "MOTION SYSTEMS",
  "LAUNCH",
] as const;

function FourPointStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn("size-2.5 shrink-0", className)}
      fill="currentColor"
      aria-hidden
    >
      <path d="M8 0L9.9 6.1L16 8L9.9 9.9L8 16L6.1 9.9L0 8L6.1 6.1L8 0Z" />
    </svg>
  );
}

function MarqueeRibbonTrack({
  direction,
  duration = 42,
  prefersReducedMotion,
  className,
  style,
}: {
  direction: "left" | "right";
  duration?: number;
  prefersReducedMotion: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const fromX = direction === "left" ? "0%" : "-50%";
  const toX = direction === "left" ? "-50%" : "0%";

  return (
    <div className={cn("w-full overflow-hidden py-3 @md:py-3.5", className)} style={style}>
      <motion.div
        className="flex w-max items-center"
        animate={prefersReducedMotion ? undefined : { x: [fromX, toX] }}
        transition={
          prefersReducedMotion
            ? undefined
            : {
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration,
                  ease: "linear",
                },
              }
        }
      >
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex shrink-0 items-center gap-5 pr-5 @sm:gap-7 @sm:pr-7"
          >
            {MARQUEE_SERVICES.map((label) => (
              <React.Fragment key={`${copyIdx}-${label}`}>
                <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.06em] @sm:text-[12px]">
                  {label}
                </span>
                <FourPointStar className="opacity-90" />
              </React.Fragment>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function LaurelHalf({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 44"
      className={cn("h-7 w-4 shrink-0", flip && "-scale-x-100", className)}
      fill="none"
      aria-hidden
    >
      <path
        d="M17 39C10 34 6 26 7 16C7.5 11 10 6 14 3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M12 35C7 34 4 31 4 27C8 27 11 30 12 35Z" fill="currentColor" opacity="0.9" />
      <path d="M9 28C4 27 2 23 3 19C7 20 9 23 9 28Z" fill="currentColor" opacity="0.9" />
      <path d="M9 20C4 18 3 14 5 10C8 12 10 15 9 20Z" fill="currentColor" opacity="0.9" />
      <path d="M11 12C7 9 7 5 10 2C12 5 13 8 11 12Z" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

function PlatformBadgeIcon({
  id,
  isLight,
}: {
  id: (typeof PLATFORM_RECOGNITIONS)[number]["id"];
  isLight: boolean;
}) {
  if (id === "dribbble") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
      </svg>
    );
  }
  if (id === "clutch") {
    return (
      <span className="text-[13px] font-extrabold leading-none tracking-tight">C</span>
    );
  }
  if (id === "goodfirms") {
    return (
      <span
        className={cn(
          "inline-flex size-4 items-center justify-center rounded-[4px] text-[10px] font-black leading-none",
          isLight ? "bg-[#09090b] text-white" : "bg-white text-[#0b0b0d]",
        )}
      >
        F
      </span>
    );
  }
  return (
    <span className="text-[11px] font-bold leading-none tracking-tight">Up</span>
  );
}

function LeftRibbonFlowerBadge() {
  return (
    <svg
      viewBox="0 0 116 116"
      className="size-8 @sm:size-9 @md:size-12 @5xl:size-18"
      aria-hidden
    >
      <defs>
        <linearGradient id="boldora-cream" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f5e6b3" />
          <stop offset="100%" stopColor="#d4b483" />
        </linearGradient>
        <linearGradient id="boldora-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="boldora-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="55%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#fbcfe8" />
        </linearGradient>
        <linearGradient id="boldora-petal-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="55%" stopColor="#ddd6fe" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>

      {/* Back Cream Textured Torus */}
      <circle
        cx="46"
        cy="42"
        r="21"
        fill="none"
        stroke="url(#boldora-cream)"
        strokeWidth="13"
      />
      <circle
        cx="46"
        cy="42"
        r="21"
        fill="none"
        stroke="#92754c"
        strokeWidth="12.5"
        strokeDasharray="1.8 3.2"
        opacity="0.28"
      />
      <circle
        cx="46"
        cy="42"
        r="15"
        fill="none"
        stroke="#000000"
        strokeWidth="2.5"
        opacity="0.18"
      />

      {/* Bottom Golden Torus */}
      <circle
        cx="65"
        cy="70"
        r="20"
        fill="none"
        stroke="url(#boldora-gold)"
        strokeWidth="12"
      />
      <circle
        cx="65"
        cy="70"
        r="20"
        fill="none"
        stroke="#fef08a"
        strokeWidth="3"
        strokeDasharray="24 90"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle
        cx="65"
        cy="70"
        r="14.5"
        fill="none"
        stroke="#78350f"
        strokeWidth="2.5"
        opacity="0.25"
      />

      {/* Wavy Pastel Purple-to-Blush Ribbon */}
      <path
        d="M21 82 C25 68, 37 68, 43 60 C49 52, 57 52, 62 59 L55 70 C50 64, 43 66, 38 74 C33 82, 26 88, 19 85 Z"
        fill="url(#boldora-ribbon)"
      />
      <path
        d="M21 82 C25 75, 32 75, 38 71 C34 80, 26 86, 19 85 Z"
        fill="#fda4af"
        opacity="0.75"
      />

      {/* Top-Right Sculpted 5-Petal 3D Flower */}
      <g transform="translate(65 36)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path
              d="M0 -3 C-7 -9, -7 -21, 0 -22 C7 -21, 7 -9, 0 -3 Z"
              fill="url(#boldora-petal-light)"
              stroke="#7c3aed"
              strokeWidth="0.6"
              strokeOpacity="0.25"
            />
            <path
              d="M0 -5 L0 -15"
              stroke="#5b21b6"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.35"
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="5" fill="#fbbf24" />
        <circle cx="-1.5" cy="-1.5" r="1.8" fill="#fef3c7" opacity="0.8" />
      </g>
    </svg>
  );
}

function RightMemojiBadge() {
  return (
    <svg
      viewBox="0 0 96 104"
      className="size-8 @sm:size-9 @md:size-12 @5xl:size-18"
      aria-hidden
    >
      <defs>
        <radialGradient id="boldora-skin" cx="45%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#fde2c8" />
          <stop offset="100%" stopColor="#e6b08a" />
        </radialGradient>
        <linearGradient id="boldora-hair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#27272a" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>
      {/* Head */}
      <ellipse cx="48" cy="50" rx="26" ry="30" fill="url(#boldora-skin)" />
      {/* Ears */}
      <circle cx="21" cy="52" r="5.5" fill="#eab895" />
      <circle cx="75" cy="52" r="5.5" fill="#eab895" />
      {/* Hair */}
      <path
        d="M22 44 C22 20, 74 18, 74 44 C70 32, 60 28, 48 30 C36 28, 26 33, 22 44 Z"
        fill="url(#boldora-hair)"
      />
      <path
        d="M28 28 C34 15, 64 15, 68 30 C58 24, 38 24, 28 28 Z"
        fill="#18181b"
      />
      {/* Brows & Eyes */}
      <path
        d="M33 43 Q38 40 43 43"
        fill="none"
        stroke="#18181b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M53 43 Q58 40 63 43"
        fill="none"
        stroke="#18181b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="38" cy="49" r="3" fill="#18181b" />
      <circle cx="58" cy="49" r="3" fill="#18181b" />
      <circle cx="39" cy="48" r="1" fill="#ffffff" />
      <circle cx="59" cy="48" r="1" fill="#ffffff" />
      {/* Smile */}
      <path
        d="M39 60 Q48 68 57 60"
        fill="#ffffff"
        stroke="#c97a63"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Peace hand */}
      <g transform="translate(56 64)">
        <rect x="6" y="10" width="14" height="16" rx="7" fill="#f3c5a2" />
        <rect
          x="5"
          y="-2"
          width="5.5"
          height="16"
          rx="2.75"
          transform="rotate(-10 5 -2)"
          fill="#fde2c8"
        />
        <rect
          x="13"
          y="-3"
          width="5.5"
          height="16"
          rx="2.75"
          transform="rotate(12 13 -3)"
          fill="#fde2c8"
        />
      </g>
    </svg>
  );
}

function AnimatedCounterStat({
  target,
  suffix,
  label,
  delay = 0,
  isLight,
  prefersReducedMotion,
}: {
  target: number;
  suffix: string;
  label: string;
  delay?: number;
  isLight: boolean;
  prefersReducedMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }
    if (!isInView) {
      setCount(0);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.4,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target, delay, prefersReducedMotion]);

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.35 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.75,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="origin-center"
    >
      <p
        className={cn(
          "text-[22px] font-medium leading-none tracking-[-0.02em] tabular-nums @md:text-[26px]",
          oswald.className,
        )}
      >
        {count}
        {suffix}
      </p>
      <p
        className={cn(
          "mt-1 text-[10px]",
          isLight ? "text-black/55" : "text-white/55",
        )}
      >
        {label}
      </p>
    </motion.div>
  );
}

function BoldoraHeroPreview({
  theme: _theme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isLight = false;

  const [activeNav, setActiveNav] = useState<(typeof NAV_ITEMS)[number]>("START");
  const [activeService, setActiveService] = useState<string>("branding");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customerCount, setCustomerCount] = useState(18);
  const [startedPulse, setStartedPulse] = useState(false);
  const [activeServiceRow, setActiveServiceRow] = useState<string>("02");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<string | null>(null);
  const [activeAwardNum, setActiveAwardNum] = useState<string>("02.");

  const selectedAward =
    AWARDS_LIST.find((a) => a.num === activeAwardNum) ?? AWARDS_LIST[1];

  const selectedService =
    SERVICES.find((s) => s.id === activeService) ?? SERVICES[1];

  return (
    <div
      className={cn(
        "@container relative w-full overflow-hidden antialiased transition-colors duration-300",
        "[[data-color-mode='default']_&]:[--primary:#FF4D24]",
        isLight
          ? "bg-[#f8f7f4] text-[#09090b]"
          : "bg-[#070708] text-white",
        plusJakartaSans.className,
      )}
    >
      {/* Hero Section */}
      <section className="relative min-h-[380px] w-full overflow-hidden @sm:min-h-[430px] @md:min-h-[420px] @5xl:min-h-[640px]">
      {/* Layered Diagonal Geometric Architectural Facets */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={cn(
            "absolute right-[26%] -top-24 h-[140%] w-[30%] -rotate-[26deg]",
            isLight
              ? "bg-gradient-to-br from-black/[0.025] via-black/[0.04] to-transparent border-l border-black/[0.05]"
              : "bg-gradient-to-br from-white/[0.04] via-[#0b0b0e]/85 to-transparent border-l border-white/[0.06] shadow-[-24px_0_48px_rgba(0,0,0,0.7)]",
          )}
        />
        <div
          className={cn(
            "absolute right-[12%] -top-12 h-[135%] w-[34%] -rotate-[26deg]",
            isLight
              ? "bg-gradient-to-br from-black/[0.03] via-black/[0.05] to-transparent border-l border-black/[0.06]"
              : "bg-gradient-to-br from-white/[0.055] via-[#0d0d10]/85 to-transparent border-l border-white/[0.07] shadow-[-24px_0_48px_rgba(0,0,0,0.75)]",
          )}
        />
        <div
          className={cn(
            "absolute -right-12 top-[8%] h-[125%] w-[36%] -rotate-[26deg]",
            isLight
              ? "bg-gradient-to-b from-black/[0.04] to-transparent border-l border-black/[0.05]"
              : "bg-gradient-to-b from-white/[0.05] via-black/60 to-transparent border-l border-white/[0.06] shadow-[-24px_0_48px_rgba(0,0,0,0.75)]",
          )}
        />
        <div
          className={cn(
            "absolute -bottom-24 right-[-8%] h-[78%] w-[42%] -rotate-[26deg]",
            isLight
              ? "bg-gradient-to-tl from-black/[0.05] to-transparent border-l border-black/[0.05]"
              : "bg-gradient-to-tl from-white/[0.045] via-[#0b0b0d]/80 to-transparent border-l border-white/[0.06] shadow-[-20px_0_40px_rgba(0,0,0,0.7)]",
          )}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[340px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[110px]"
          style={{
            background: isLight
              ? "radial-gradient(circle, rgba(255,77,36,0.16), transparent 70%)"
              : "radial-gradient(circle, rgba(254,240,138,0.14), transparent 70%)",
          }}
        />
      </div>

      {/* Top Navigation Bar */}
      <header
        className={cn(
          "relative z-20 w-full border-b",
          isLight ? "border-black/[0.06]" : "border-white/[0.07]",
        )}
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-4 py-3.5 @md:px-10 @md:py-4.5"
        >
        {/* Left: Brand Mark */}
        <a
          href="#boldora-home"
          onClick={(e) => {
            e.preventDefault();
            setActiveNav("START");
          }}
          className="flex items-center gap-2"
        >
          <AtomIcon
            className="size-5 shrink-0"
            style={{ color: "var(--primary)" }}
            animateOnMount
            aria-hidden
          />
          <span className="text-[15px] font-bold tracking-[-0.02em]">
            Boldora
          </span>
        </a>

        {/* Center: Uppercase Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3 @md:flex @5xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setActiveNav(item)}
                style={isActive ? { color: "var(--primary)" } : undefined}
                className={cn(
                  "text-[8.5px] font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer @5xl:text-[10.5px]",
                  !isActive &&
                    (isLight
                      ? "text-black/70 hover:text-black"
                      : "text-white/75 hover:text-white"),
                )}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Right: Phone + Pill Hamburger Menu */}
        <div className="flex items-center gap-3 @md:gap-4">
          <a
            href="tel:+14158903419"
            onClick={(e) => e.preventDefault()}
            className={cn(
              "hidden items-center gap-1.5 text-[11px] font-medium tabular-nums @sm:inline-flex",
              isLight
                ? "text-black/75 hover:text-black"
                : "text-white/80 hover:text-white",
            )}
          >
            <Phone className="size-3 opacity-75" />
            <span>+(415) 890-3419</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className={cn(
              "flex h-7 w-11 flex-col items-center justify-center gap-1 rounded-full border transition-colors cursor-pointer",
              isLight
                ? "border-black/25 hover:border-black/60"
                : "border-white/30 hover:border-white/70",
            )}
          >
            <span className="h-[1.5px] w-4 rounded-full bg-current" />
            <span className="h-[1.5px] w-4 rounded-full bg-current" />
          </button>
        </div>
        </motion.div>
      </header>

      {/* Mobile / Quick Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "absolute inset-x-4 top-16 z-30 mx-auto max-w-[360px] rounded-2xl border p-4 shadow-2xl backdrop-blur-md @md:left-auto @md:right-10 @md:w-[260px]",
              isLight
                ? "border-black/10 bg-white/95 text-black"
                : "border-white/15 bg-[#121215]/95 text-white",
            )}
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-current/10">
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase opacity-60">
                Quick Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="rounded-md p-1 opacity-70 hover:opacity-100 cursor-pointer"
              >
                <CloseIcon className="size-3.5" />
              </button>
            </div>
            <ul className="mt-2 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveNav(item);
                        setMobileMenuOpen(false);
                      }}
                      style={isActive ? { color: "var(--primary)" } : undefined}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[11.5px] font-medium tracking-[0.06em] uppercase hover:bg-current/5 cursor-pointer"
                    >
                      <span>{item}</span>
                      {isActive && (
                        <span
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: "var(--primary)" }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Canvas */}
      <main className="relative z-10 mx-auto flex max-w-[1220px] flex-col justify-between px-4 pb-8 pt-6 @md:px-8 @md:pb-8 @md:pt-6 @5xl:px-16 @5xl:pb-14 @5xl:pt-14">
        {/* Width-matched Hero Title + Top Row Wrapper */}
        <div className="mx-auto flex w-full max-w-full flex-col @md:w-fit">
        {/* Top Row: Sub-headline Left + Get Started Pill Right */}
        <div className="mb-3 flex w-full flex-wrap items-end justify-between gap-4 @5xl:mb-[15px]">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "text-[14px] font-normal leading-[1.12] tracking-[-0.01em] @sm:text-[16px] @md:text-[14px] @5xl:text-[24px]",
              oswald.className,
              isLight ? "text-black/85" : "text-white/90",
            )}
          >
            We craft high-impact web
            <br />
            Brands &amp;
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-center gap-2.5"
          >
            <span
              className={cn(
                "text-[11px] font-medium",
                isLight ? "text-black/75" : "text-white/80",
              )}
            >
              {startedPulse ? "Ready to go" : "Start today"}
            </span>
            <button
              type="button"
              onClick={() => setStartedPulse((prev) => !prev)}
              aria-label="Get started"
              className={cn(
                "group inline-flex h-8 w-14 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer",
                isLight
                  ? "border-black/35 text-black hover:border-transparent hover:text-white"
                  : "border-white/35 text-white hover:border-transparent hover:text-white",
              )}
              style={
                startedPulse
                  ? {
                      backgroundColor: "var(--primary)",
                      borderColor: "var(--primary)",
                      color: "#ffffff",
                    }
                  : undefined
              }
            >
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Centerpiece: Massive Condensed Display Headline + Side Badges */}
        <div className="relative mb-3 mt-1 flex items-center justify-center @md:mb-4 @md:mt-1.5">
          {/* Soft Reddish Radial Glow Behind Title */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-1/2 h-32 -translate-y-1/2 rounded-full blur-3xl @md:h-44"
            style={{
              background: isLight
                ? "radial-gradient(ellipse at center, color-mix(in srgb, var(--primary) 18%, transparent) 0%, transparent 72%)"
                : "radial-gradient(ellipse at center, color-mix(in srgb, var(--primary) 28%, transparent) 0%, rgba(255, 77, 36, 0.08) 45%, transparent 75%)",
            }}
          />

          {/* Left 3D Ribbon/Flower */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.75,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute -left-12 -top-[7px] z-20 hidden @md:block @5xl:-left-18"
          >
            <LeftRibbonFlowerBadge />
          </motion.div>

          {/* Giant Display Title */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 170 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn(
              "relative z-10 select-none whitespace-nowrap text-center font-medium leading-[0.86] tracking-[-0.03em] [text-box-trim:trim-both] [text-box-edge:cap_text]",
              "text-[clamp(2rem,11cqw,8.4rem)] @md:text-[clamp(2.4rem,10.5cqw,7.6rem)] @5xl:text-[clamp(3.2rem,11.5cqw,9.2rem)]",
              oswald.className,
              isLight
                ? "bg-gradient-to-r from-[#18181b] via-[#3f3f46] to-[#09090b] bg-clip-text text-transparent"
                : "bg-gradient-to-r from-[#fffdf5] via-[#fef08a] to-[#ffffff] bg-clip-text text-transparent",
            )}
          >
            Creative Strategy
          </motion.h1>

          {/* Right 3D Character Sticker */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.75,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute -right-12 -top-[7px] z-20 hidden @md:block @5xl:-right-18"
          >
            <RightMemojiBadge />
          </motion.div>

        </div>

        {/* Bottom 3-Column Strip */}
        <div className="mt-6 grid w-full grid-cols-1 items-end gap-5 @md:mt-6 @md:grid-cols-12 @md:gap-4 @5xl:mt-12 @5xl:gap-6">
          {/* Bottom Left: Overlapping Avatars + + Button + 18k+ */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.35 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex origin-left items-center gap-2.5 @md:col-span-4 @5xl:gap-3"
          >
            <div className="flex items-center -space-x-2">
              {CUSTOMER_AVATARS.map((src, i) => (
                <motion.img
                  key={src}
                  src={src}
                  alt={`Client ${i + 1}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                  }
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: prefersReducedMotion ? 0 : i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cn(
                    "size-7 rounded-full object-cover ring-2 @md:size-6 @5xl:size-9",
                    isLight ? "ring-[#f8f7f4]" : "ring-[#070708]",
                  )}
                />
              ))}
              <motion.button
                type="button"
                onClick={() => setCustomerCount((c) => c + 1)}
                aria-label="Add customer highlight"
                style={{ backgroundColor: "var(--primary)" }}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                }
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "flex size-7 items-center justify-center rounded-full text-white ring-2 transition-transform hover:scale-105 cursor-pointer @md:size-6 @5xl:size-9",
                  isLight ? "ring-[#f8f7f4]" : "ring-[#070708]",
                )}
              >
                <Plus className="size-3.5 @md:size-3 @5xl:size-4" />
              </motion.button>
            </div>
            <div>
              <p
                className={cn(
                  "text-[16px] font-semibold leading-none tabular-nums @md:text-[14px] @5xl:text-[19px]",
                  oswald.className,
                )}
              >
                {customerCount}k+
              </p>
              <p
                className={cn(
                  "mt-1 text-[9px] @md:text-[8.5px] @5xl:text-[10px]",
                  isLight ? "text-black/60" : "text-white/60",
                )}
              >
                partners globally
              </p>
            </div>
          </motion.div>

          {/* Bottom Center: Agency Copy */}
          <div className="@md:col-span-5 @md:flex @md:justify-end @md:pr-3 @5xl:pr-6">
            <p
              key={selectedService.id}
              className={cn(
                "max-w-full text-[11px] leading-[1.55] @md:max-w-[180px] @md:text-[9px] @md:leading-[1.45] @5xl:max-w-[235px] @5xl:text-[11px] @5xl:leading-[1.55]",
                isLight ? "text-black/70" : "text-white/70",
              )}
            >
              {(() => {
                const words = selectedService.tagline.split(" ");
                const chunkSize = Math.ceil(words.length / 3);
                return [
                  words.slice(0, chunkSize).join(" "),
                  words.slice(chunkSize, chunkSize * 2).join(" "),
                  words.slice(chunkSize * 2).join(" "),
                ]
                  .filter(Boolean)
                  .map((line, idx) => (
                    <motion.span
                      key={idx}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 48 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{
                        duration: 0.6,
                        delay: prefersReducedMotion ? 0 : idx * 0.13,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  ));
              })()}
            </p>
          </div>

          {/* Bottom Right: Interactive Vertical Service List */}
          <div className="flex flex-col @md:col-span-3 @md:items-end">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 @md:block @md:space-y-1">
              {SERVICES.map((srv, idx) => {
                const isActive = srv.id === activeService;
                return (
                  <motion.li
                    key={srv.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 180 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveService(srv.id)}
                      className={cn(
                        "flex items-center gap-2 text-[9.5px] tracking-[0.07em] uppercase transition-colors cursor-pointer @md:text-[8.5px] @5xl:text-[10.5px]",
                        isActive
                          ? isLight
                            ? "font-semibold text-black"
                            : "font-semibold text-white"
                          : isLight
                            ? "text-black/45 hover:text-black/80"
                            : "text-white/50 hover:text-white/85",
                      )}
                    >
                      <span
                        className="size-1.5 rounded-full transition-opacity"
                        style={{
                          backgroundColor: "var(--primary)",
                          opacity: isActive ? 1 : 0,
                        }}
                      />
                      <span>{srv.label}</span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </div>

        </div>
        </div>
      </main>

      {/* Far-Right Vertical Social Rail */}
      <aside
        aria-label="Social links"
        className="absolute right-2.5 top-[42%] z-20 hidden -translate-y-1/2 flex-col items-center gap-3 @md:right-4 @md:flex"
      >
        <button
          type="button"
          aria-label="Facebook"
          className="text-[11px] font-semibold opacity-55 transition-opacity hover:opacity-100 cursor-pointer"
        >
          f
        </button>
        <button
          type="button"
          aria-label="Website"
          className="opacity-55 transition-opacity hover:opacity-100 cursor-pointer"
        >
          <Globe className="size-3" />
        </button>
        <button
          type="button"
          aria-label="X"
          style={{ backgroundColor: "var(--primary)" }}
          className="flex size-5 items-center justify-center rounded-full text-[9px] font-bold text-white shadow-sm transition-transform hover:scale-110 cursor-pointer"
        >
          𝕏
        </button>
        <button
          type="button"
          aria-label="Instagram"
          className="opacity-55 transition-opacity hover:opacity-100 cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3"
            aria-hidden
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </button>
      </aside>
      </section>

      {/* About Us Section */}
      <section
        id="about-us"
        className={cn(
          "relative w-full overflow-hidden px-4 py-10 @md:px-10 @md:py-16",
          isLight
            ? "bg-[#efeee9] text-[#09090b]"
            : "bg-[#141414] text-white",
        )}
      >
        <div className="mx-auto max-w-[1220px] @md:px-8">
          {/* Top Row: • About Us | Description + CTA | Large Display Statement */}
          <div className="grid grid-cols-1 items-start gap-6 @md:grid-cols-12 @5xl:gap-8">
            {/* Left Label */}
            <div className="@md:col-span-2">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: -220 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: "var(--primary)" }}
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.02em]"
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: "var(--primary)" }}
                />
                <span>Our Story</span>
              </motion.span>
            </div>

            {/* Center Description + Get Started Pill */}
            <div className="@md:col-span-4">
              <p
                className={cn(
                  "max-w-[260px] text-[11.5px] leading-[1.65]",
                  isLight ? "text-black/65" : "text-white/60",
                )}
              >
                {[
                  "We blend research, craftsmanship, and",
                  "engineering to help ventures scale across",
                  "evolving online markets. Each engagement we",
                  "lead is driven by precision",
                ].map((line, idx) => (
                  <motion.span
                    key={idx}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 56 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ))}
              </p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 64 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : 0.52,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-5 flex items-center gap-2.5"
              >
                <span
                  className={cn(
                    "text-[11px] font-medium",
                    isLight ? "text-black/80" : "text-white/85",
                  )}
                >
                  Start today
                </span>
                <button
                  type="button"
                  onClick={() => setStartedPulse((prev) => !prev)}
                  aria-label="Get started from about section"
                  className={cn(
                    "group inline-flex h-7 w-12 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer",
                    isLight
                      ? "border-black/30 text-black hover:border-transparent hover:bg-black hover:text-white"
                      : "border-white/35 text-white hover:border-transparent hover:bg-white hover:text-black",
                  )}
                >
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            </div>

            {/* Right Condensed Headline */}
            <div className="@md:col-span-6">
              <h2
                className={cn(
                  "text-[20px] font-medium leading-[1.08] tracking-[-0.02em] @sm:text-[23px] @md:text-[25px] @5xl:text-[38px]",
                  oswald.className,
                )}
              >
                {[
                  <span key="l1">
                    We are a results-oriented product &amp;
                  </span>,
                  <span key="l2">
                    <span
                      className={isLight ? "text-black/40" : "text-white/45"}
                    >
                      engineering
                    </span>{" "}
                    studio dedicated to
                  </span>,
                  <span key="l3">
                    crafting tailored{" "}
                    <span
                      className={isLight ? "text-[#b45309]" : "text-[#fef08a]"}
                    >
                      modern platforms
                    </span>
                  </span>,
                ].map((line, idx) => (
                  <motion.span
                    key={idx}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 260 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.75,
                      delay: prefersReducedMotion ? 0 : idx * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ))}
              </h2>
            </div>
          </div>

          {/* Bottom Row: Brand Mark + 3 Stats | 2 Studio Photos */}
          <div className="mt-10 grid grid-cols-1 items-center gap-6 @md:mt-12 @md:grid-cols-12 @5xl:mt-16 @5xl:gap-8">
            {/* Left: Geometric Brand Mark + Vertical Divider + Stats */}
            <div className="flex items-center gap-5 @sm:gap-7 @md:col-span-4 @5xl:gap-10">
              {/* Animated Brand Mark */}
              <div className="flex shrink-0 items-center justify-center">
                <AtomIcon
                  className="size-12 @5xl:size-20"
                  style={{ color: "var(--primary)" }}
                  strokeWidth={1.6}
                  animateOnMount
                  aria-hidden
                />
              </div>

              {/* Vertical Divider + 3 Stacked Metrics */}
              <div
                className={cn(
                  "space-y-4 border-l pl-6 @sm:pl-8",
                  isLight ? "border-black/10" : "border-white/10",
                )}
              >
                {[
                  { target: 340, suffix: "+", label: "Launches delivered" },
                  { target: 12, suffix: "+", label: "Years in industry" },
                  { target: 98, suffix: "%", label: "Partner retention" },
                ].map((stat, idx) => (
                  <AnimatedCounterStat
                    key={stat.label}
                    target={stat.target}
                    suffix={stat.suffix}
                    label={stat.label}
                    delay={idx * 0.14}
                    isLight={isLight}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ))}
              </div>
            </div>

            {/* Right: 2 Side-by-Side Studio Photos */}
            <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2 @md:col-span-8">
              {[
                {
                  src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80",
                  alt: "Creative studio workspace",
                },
                {
                  src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80",
                  alt: "Agency team collaboration",
                },
              ].map((photo, idx) => (
                <motion.div
                  key={photo.alt}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 190 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.9,
                    delay: prefersReducedMotion ? 0 : idx * 0.16,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group overflow-hidden rounded-sm bg-black/20"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-[160px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] @md:h-[140px] @5xl:h-[235px]"
                  />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Dual Crossed Service Marquee Ribbons */}
      <div
        className={cn(
          "relative w-full overflow-hidden border-t py-6 @md:py-8",
          isLight
            ? "border-black/[0.06] bg-[#efeee9]"
            : "border-white/[0.06] bg-[#141414]",
        )}
      >
        {/* Back Strip: Left to Right */}
        <div
          className={cn(
            "-mx-4 border-y",
            isLight
              ? "border-black/10 bg-[#e9e8e3] text-[#09090b]"
              : "border-white/[0.08] bg-[#111114] text-white",
          )}
        >
          <MarqueeRibbonTrack
            direction="right"
            duration={44}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>

        {/* Front Tilted Accent Strip: Right to Left */}
        <div
          className="relative z-10 -mx-6 -mt-4 -rotate-[1.8deg] text-[#09090b] shadow-[0_14px_34px_rgba(0,0,0,0.45)] @md:-mt-5"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <MarqueeRibbonTrack
            direction="left"
            duration={40}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </div>

      {/* Our Services Accordion Section */}
      <section
        id="our-services"
        className={cn(
          "relative w-full overflow-hidden border-t px-4 py-10 @md:px-8 @md:py-12 @5xl:px-10 @5xl:py-20",
          isLight
            ? "border-black/[0.06] bg-[#efeee9] text-[#09090b]"
            : "border-white/[0.06] bg-[#141414] text-white",
        )}
      >
        <div className="mx-auto max-w-[1060px] @md:px-6">
          {/* Centered Section Header */}
          <div className="text-center">
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: -44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "text-[clamp(1.85rem,6cqw,4.6rem)] font-medium uppercase leading-[0.94] tracking-[-0.02em]",
                oswald.className,
                isLight
                  ? "bg-gradient-to-r from-[#18181b] via-[#3f3f46] to-[#71717a] bg-clip-text text-transparent"
                  : "bg-gradient-to-r from-[#ffffff] via-[#fef9c3] to-[#fde68a] bg-clip-text text-transparent",
              )}
            >
              CORE SERVICES
            </motion.h2>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: -28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0 : 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "mt-2 text-[12px] font-medium tracking-[0.02em] @md:text-[13px]",
                oswald.className,
                isLight ? "text-[#b45309]" : "text-[#fef08a]",
              )}
            >
              Services That Defines Brands
            </motion.p>
          </div>

          {/* Interactive Service Rows */}
          <div className="mt-12 @md:mt-16">
            {OUR_SERVICES_LIST.map((srv, idx) => {
              const isActive = activeServiceRow === srv.num;
              return (
                <motion.div
                  key={srv.num}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: prefersReducedMotion ? 0 : idx * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActiveServiceRow(srv.num)}
                  onClick={() => setActiveServiceRow(srv.num)}
                  className={cn(
                    "relative cursor-pointer transition-colors duration-200",
                    isActive
                      ? isLight
                        ? "z-10 border-y border-black/15 bg-black/[0.06]"
                        : "z-10 border-y border-white/15 bg-white/[0.07]"
                      : isLight
                        ? "border-b border-black/[0.08] hover:bg-black/[0.025]"
                        : "border-b border-white/[0.08] hover:bg-white/[0.025]",
                  )}
                >
                  <div className="flex flex-col justify-between gap-3 px-4 py-5 @md:flex-row @md:items-center @md:px-6 @md:py-6">
                    {/* Left: Index + Service Title */}
                    <div className="flex items-center gap-4 @md:w-[34%] @md:gap-5">
                      <span
                        className={cn(
                          "text-[11px] font-medium tabular-nums transition-colors",
                          isActive
                            ? isLight
                              ? "text-black"
                              : "text-white"
                            : isLight
                              ? "text-black/40"
                              : "text-white/40",
                        )}
                      >
                        {srv.num}
                      </span>
                      <span
                        className={cn(
                          "text-[15px] tracking-[-0.01em] transition-colors @md:text-[17px]",
                          isActive
                            ? isLight
                              ? "font-semibold text-black"
                              : "font-semibold text-white"
                            : isLight
                              ? "font-normal text-black/55"
                              : "font-normal text-white/55",
                        )}
                      >
                        {srv.title}
                      </span>
                    </div>

                    {/* Right: Description + Arrow */}
                    <div className="flex items-center justify-between gap-4 @md:w-[34%]">
                      <p
                        className={cn(
                          "max-w-[235px] text-[11px] leading-[1.45] transition-colors",
                          isActive
                            ? isLight
                              ? "text-black/85"
                              : "text-white/90"
                            : isLight
                              ? "text-black/45"
                              : "text-white/45",
                        )}
                      >
                        {srv.description}
                      </p>
                      <ArrowRight
                        className={cn(
                          "size-4 shrink-0 transition-transform duration-200",
                          isActive
                            ? isLight
                              ? "translate-x-0.5 text-black"
                              : "translate-x-0.5 text-white"
                            : isLight
                              ? "text-black/40"
                              : "text-white/40",
                        )}
                      />
                    </div>
                  </div>

                  {/* Center Floating Preview Card (Desktop / Tablet) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, scale: 0.92, y: 8 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, scale: 0.94, y: 4 }
                        }
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className={cn(
                          "pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-[110px] w-[150px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border shadow-[0_24px_50px_rgba(0,0,0,0.65)] @xl:block @2xl:h-[125px] @2xl:w-[170px] @5xl:h-[195px] @5xl:w-[270px]",
                          isLight ? "border-black/15" : "border-white/20",
                        )}
                      >
                        <img
                          src={srv.image}
                          alt={srv.title}
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Inline Preview Card (Small Screens) */}
                  {isActive && (
                    <div className="px-4 pb-4 @xl:hidden">
                      <div
                        className={cn(
                          "overflow-hidden rounded-xl border",
                          isLight ? "border-black/12" : "border-white/15",
                        )}
                      >
                        <img
                          src={srv.image}
                          alt={srv.title}
                          className="h-[150px] w-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Case Study Section */}
      <section
        id="case-study"
        className={cn(
          "relative w-full overflow-hidden border-t",
          isLight
            ? "border-black/[0.06] bg-[#efeee9] text-[#09090b]"
            : "border-white/[0.06] bg-[#141414] text-white",
        )}
      >
        {/* Silky Satin Header Backdrop */}
        <div className="relative overflow-hidden px-4 pb-8 pt-10 @md:px-8 @md:pb-10 @md:pt-12 @5xl:px-10 @5xl:pb-14 @5xl:pt-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: isLight
                ? "radial-gradient(ellipse 80% 70% at 50% 20%, rgba(0,0,0,0.04), transparent 70%)"
                : "radial-gradient(ellipse 90% 60% at 60% 25%, rgba(255,255,255,0.08), transparent 65%), linear-gradient(155deg, rgba(255,255,255,0.03) 0%, transparent 45%, rgba(255,255,255,0.04) 75%, transparent 100%)",
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-[1140px] grid-cols-1 items-start gap-6 @md:grid-cols-12 @md:px-4">
            {/* Left Label */}
            <div className="@md:col-span-3">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: -120 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: "var(--primary)" }}
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.02em]"
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: "var(--primary)" }}
                />
                <span>Selected Work</span>
              </motion.span>
            </div>

            {/* Right: Giant WORK INDEX + Built Bold + Copy */}
            <div className="@md:col-span-9">
              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, y: -48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: prefersReducedMotion ? 0 : 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "text-[clamp(1.9rem,6.5cqw,5.2rem)] font-medium uppercase leading-[0.9] tracking-[-0.025em]",
                  oswald.className,
                )}
              >
                WORK INDEX
              </motion.h2>

              <div className="mt-4 flex flex-col gap-4 @md:flex-row @md:items-start @md:gap-10">
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: prefersReducedMotion ? 0 : 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cn(
                    "shrink-0 text-[18px] font-medium leading-none @md:text-[22px]",
                    oswald.className,
                  )}
                >
                  Built Bold
                </motion.p>
                <p
                  className={cn(
                    "max-w-[330px] text-[10.5px] leading-[1.6]",
                    isLight ? "text-black/60" : "text-white/55",
                  )}
                >
                  {[
                    "We unite insight, visual craft, and modern code to ship standout",
                    "web apps, high-velocity launch pages, and cohesive identities that",
                    "help growing teams win.",
                  ].map((line, idx) => (
                    <motion.span
                      key={idx}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 18 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{
                        duration: 0.65,
                        delay: prefersReducedMotion ? 0 : 0.35 + idx * 0.14,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  ))}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* 2x2 Case Study Grid */}
        <div className="relative z-10 mx-auto max-w-[1140px] px-4 pb-10 @md:px-10 @5xl:px-14 @5xl:pb-20">
          <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2 @md:gap-5 @5xl:gap-8">
            {CASE_STUDIES.map((cs, idx) => (
              <motion.article
                key={cs.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: prefersReducedMotion ? 0 : idx * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedCaseStudy(cs.title)}
                className={cn(
                  "group relative flex h-[280px] flex-col justify-between overflow-hidden rounded-xl border transition-colors duration-200 cursor-pointer @sm:h-[320px] @md:h-[380px] @5xl:h-[500px]",
                  isLight
                    ? "border-black/10 text-white hover:border-black/30"
                    : "border-white/[0.08] text-white hover:border-white/25",
                )}
              >
                {/* Full-Bleed Background Image */}
                <img
                  src={cs.image}
                  alt={cs.title}
                  className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />

                {/* Bottom Readability Gradient Overlay */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-black/30 to-black/15"
                />

                {/* Top-Left Tag */}
                <div className="relative z-10 p-4">
                  <span className="inline-flex rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                    {cs.tag}
                  </span>
                </div>

                {/* Bottom Content Overlay */}
                <div className="relative z-10 flex items-center justify-between px-4 pb-4 pt-2">
                  <h3 className="text-[14px] font-medium text-white">
                    {cs.title}
                  </h3>
                  <ArrowRight className="size-4 text-white/85 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" />
                </div>
              </motion.article>
            ))}
          </div>

          {/* Centered View More Pill + Circle Arrow Button */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 90 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.8,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-10 flex justify-center @md:mt-12"
          >
            <button
              type="button"
              onClick={() => setSelectedCaseStudy(CASE_STUDIES[0].title)}
              className="group inline-flex items-center cursor-pointer"
            >
              <span
                className={cn(
                  "inline-flex h-10 items-center justify-center rounded-full px-6 text-[11.5px] font-medium transition-colors duration-200",
                  isLight
                    ? "bg-[#09090b] text-white group-hover:bg-black/85"
                    : "bg-white text-[#09090b] group-hover:bg-white/90",
                )}
              >
                View More
              </span>
              <span
                className={cn(
                  "-ml-0.5 inline-flex size-10 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5",
                  isLight
                    ? "bg-[#09090b] text-white group-hover:bg-black/85"
                    : "bg-white text-[#09090b] group-hover:bg-white/90",
                )}
              >
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Interactive Case Study Quick View Modal */}
        <AnimatePresence>
          {selectedCaseStudy && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
              onClick={() => setSelectedCaseStudy(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[360px] rounded-2xl border border-white/15 bg-[#141416] p-5 text-white shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: "var(--primary)" }}
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  >
                    Project Quick View
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(null)}
                    aria-label="Close case study"
                    className="rounded-md p-1 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <CloseIcon className="size-3.5" />
                  </button>
                </div>
                <h3 className={cn("mt-2 text-[22px] font-medium", oswald.className)}>
                  {selectedCaseStudy}
                </h3>
                <p className="mt-2 text-[11.5px] leading-relaxed text-white/65">
                  Complete discovery, interface architecture, sharp art
                  direction, and production front-end engineering shipped by
                  Boldora.
                </p>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(null)}
                    style={{ backgroundColor: "var(--primary)" }}
                    className="rounded-full px-4 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    Exit Preview
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Editorial Typography Marquee & Awards Section */}
      <section
        id="awards"
        className={cn(
          "relative w-full overflow-hidden",
          isLight
            ? "bg-[#efeee9] text-[#09090b]"
            : "bg-[#141414] text-white",
        )}
      >
        {/* Giant Outlined Marquee (Right to Left) with Fixed Center Active Zone */}
        <div className="overflow-hidden pb-8 pt-4 @md:pb-12 @md:pt-6 @5xl:pb-24 @5xl:pt-10">
          <div className="relative flex items-center overflow-hidden">
          {[
            { isHighlightLayer: false },
            { isHighlightLayer: true },
          ].map(({ isHighlightLayer }) => (
            <div
              key={isHighlightLayer ? "highlight" : "outline"}
              aria-hidden={isHighlightLayer}
              className={cn(
                isHighlightLayer
                  ? "pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden"
                  : "relative z-0 flex items-center overflow-hidden",
              )}
              style={
                isHighlightLayer
                  ? {
                      maskImage:
                        "linear-gradient(to right, transparent 31%, black 33%, black 67%, transparent 69%)",
                      WebkitMaskImage:
                        "linear-gradient(to right, transparent 31%, black 33%, black 67%, transparent 69%)",
                    }
                  : undefined
              }
            >
              <motion.div
                className="flex w-max items-center"
                animate={
                  prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: {
                          repeat: Infinity,
                          repeatType: "loop",
                          duration: 44,
                          ease: "linear",
                        },
                      }
                }
              >
                {[0, 1].map((copyIdx) => (
                  <div
                    key={copyIdx}
                    className={cn(
                      "flex shrink-0 items-center gap-5 pr-5 whitespace-nowrap font-semibold leading-none tracking-[-0.025em] @5xl:gap-10 @5xl:pr-10",
                      "text-[clamp(1.75rem,7.8cqw,6.6rem)]",
                      oswald.className,
                    )}
                  >
                    {[
                      "creative",
                      "studio.",
                      "architecture",
                      "creative",
                      "studio.",
                      "architecture",
                    ].map((word, idx) => (
                      <span
                        key={`${copyIdx}-${idx}`}
                        className={cn(
                          "select-none",
                          !isHighlightLayer && "text-transparent",
                        )}
                        style={
                          isHighlightLayer
                            ? { color: "var(--primary)" }
                            : {
                                WebkitTextStroke: isLight
                                  ? "1px rgba(9,9,11,0.18)"
                                  : "1px rgba(255,255,255,0.18)",
                              }
                        }
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          ))}
          </div>
        </div>

        {/* Bottom 2-Column Awards & Recognition */}
        <div className="mx-auto max-w-[1140px] px-4 pb-10 pt-4 @md:px-10 @5xl:px-14 @5xl:pb-20 @5xl:pt-6">
          <div className="grid grid-cols-1 items-start gap-6 @md:grid-cols-12 @5xl:gap-8">
            {/* Left: Label + Condensed Headline */}
            <div className="@md:col-span-6">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: -120 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: "var(--primary)" }}
                className="inline-flex items-center gap-2 text-[10.5px] font-medium tracking-[0.02em]"
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: "var(--primary)" }}
                />
                <span>honors &amp; accolades</span>
              </motion.span>

              <h2
                className={cn(
                  "mt-3 max-w-[440px] text-[24px] font-medium leading-[1.14] tracking-[-0.02em] @sm:text-[28px] @5xl:text-[32px]",
                  oswald.className,
                )}
              >
                {[
                  <span key="l1">
                    Celebrated for Craftsmanship{" "}
                    <span className={isLight ? "text-[#b45309]" : "text-[#fef08a]"}>
                      Our
                    </span>
                  </span>,
                  <span
                    key="l2"
                    className={isLight ? "text-[#b45309]" : "text-[#fef08a]"}
                  >
                    projects are backed and honored by
                  </span>,
                  <span
                    key="l3"
                    className={isLight ? "text-[#b45309]" : "text-[#fef08a]"}
                  >
                    pioneers.
                  </span>,
                ].map((line, idx) => (
                  <motion.span
                    key={idx}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: prefersReducedMotion ? 0 : 0.22 + idx * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ))}
              </h2>
            </div>

            {/* Right: Copy + Get Started Pill */}
            <div className="@md:col-span-6 @md:pl-4 @md:pt-4 @5xl:pl-8 @5xl:pt-6">
              <p
                className={cn(
                  "max-w-[340px] text-[11px] leading-[1.65]",
                  isLight ? "text-black/65" : "text-white/60",
                )}
              >
                {[
                  "We unite research, artistry, and engineering to help ambitious",
                  "teams clarify their edge through crisp design, focused rollouts,",
                  "and lasting traction.",
                ].map((line, idx) => (
                  <motion.span
                    key={idx}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : idx * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ))}
              </p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: prefersReducedMotion ? 0 : 0.95,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-5 flex items-center gap-2.5"
              >
                <span
                  className={cn(
                    "text-[10.5px] font-medium",
                    isLight ? "text-black/80" : "text-white/85",
                  )}
                >
                  Start today
                </span>
                <button
                  type="button"
                  onClick={() => setStartedPulse((prev) => !prev)}
                  aria-label="Get started from awards section"
                  className={cn(
                    "group inline-flex h-7 w-12 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer",
                    isLight
                      ? "border-black/30 text-black hover:border-transparent hover:bg-black hover:text-white"
                      : "border-white/35 text-white hover:border-transparent hover:bg-white hover:text-black",
                  )}
                >
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            </div>
          </div>

          {/* Interactive Awards Showcase: Tilted Card + Numbered List */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 @md:mt-12 @md:grid-cols-12 @md:gap-6 @5xl:mt-16 @5xl:gap-8">
            {/* Left: Tilted Award Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -90 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center @md:col-span-5"
            >
              <motion.div
                key={selectedAward.num}
                initial={prefersReducedMotion ? false : { opacity: 0.7, scale: 0.97, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative flex h-[180px] w-[145px] flex-col items-center justify-center overflow-hidden rounded-2xl border p-4 text-center shadow-[0_28px_70px_-15px_rgba(0,0,0,0.75)] @sm:h-[200px] @sm:w-[160px] @md:h-[165px] @md:w-[130px] @md:p-3 @5xl:h-[295px] @5xl:w-[230px] @5xl:p-6",
                  isLight
                    ? "border-black/15 bg-[#121215] text-white"
                    : "border-white/[0.1] bg-[#0b0b0d] text-white",
                )}
              >
                {/* Abstract Mesh Glow Backdrop */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 75% 65% at 78% 48%, rgba(255, 77, 36, 0.42), transparent 65%), radial-gradient(ellipse 65% 70% at 38% 72%, rgba(216, 180, 254, 0.38), transparent 68%), radial-gradient(ellipse 60% 50% at 25% 22%, rgba(255, 255, 255, 0.06), transparent 60%)",
                  }}
                />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex items-center gap-2 text-white">
                    <LaurelHalf />
                    <div className="flex flex-col items-center leading-tight">
                      <span className="text-[9.5px] font-medium text-white/85">
                        {selectedAward.badgeTitle}
                      </span>
                      <span
                        className={cn(
                          "mt-1 text-[17px] font-bold tracking-tight text-white",
                          oswald.className,
                        )}
                      >
                        {selectedAward.rank}
                      </span>
                    </div>
                    <LaurelHalf flip />
                  </div>

                  <span className="mt-4 text-[9px] font-medium tracking-[0.04em] text-white/55">
                    {selectedAward.cardDate}
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Numbered Awards List */}
            <div className="flex flex-col gap-1 @md:col-span-7">
              {AWARDS_LIST.map((award, idx) => {
                const isActive = activeAwardNum === award.num;
                return (
                  <motion.button
                    key={award.num}
                    type="button"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 70 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      duration: 0.7,
                      delay: prefersReducedMotion ? 0 : idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onMouseEnter={() => setActiveAwardNum(award.num)}
                    onClick={() => setActiveAwardNum(award.num)}
                    style={
                      isActive ? { backgroundColor: "var(--primary)" } : undefined
                    }
                    className={cn(
                      "group flex w-full items-center justify-between gap-2 rounded-[10px] px-3 py-2.5 text-left transition-all duration-200 cursor-pointer @5xl:px-5 @5xl:py-3.5",
                      isActive
                        ? "text-white shadow-[0_12px_30px_-8px_rgba(255,77,36,0.45)]"
                        : isLight
                          ? "text-[#09090b]/80 hover:bg-black/[0.04]"
                          : "text-white/85 hover:bg-white/[0.04]",
                    )}
                  >
                    <div className="flex items-center gap-4 @sm:gap-7">
                      <span
                        className={cn(
                          "w-5 text-[10px] font-medium tabular-nums",
                          isActive
                            ? "text-white/90"
                            : isLight
                              ? "text-black/45"
                              : "text-white/45",
                        )}
                      >
                        {award.num}
                      </span>
                      <span
                        className={cn(
                          "text-[12.5px] font-medium tracking-[-0.01em] @sm:text-[13.5px] @md:text-[12px] @5xl:text-[17px]",
                          oswald.className,
                        )}
                      >
                        {award.title}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "shrink-0 text-[10px] font-medium tabular-nums",
                        isActive
                          ? "text-white/90"
                          : isLight
                            ? "text-black/45"
                            : "text-white/50",
                      )}
                    >
                      {award.date}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Bottom 4-Column Platform Recognition Cards */}
          <div className="mt-8 grid grid-cols-2 gap-3 @md:grid-cols-4 @5xl:mt-12 @5xl:gap-3.5">
            {PLATFORM_RECOGNITIONS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: prefersReducedMotion ? 0 : idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "flex flex-col items-center justify-center rounded-xl border px-4 py-6 text-center transition-colors duration-200",
                  isLight
                    ? "border-black/10 bg-white/80 text-[#09090b] hover:border-black/25"
                    : "border-white/[0.07] bg-[#0b0b0d]/95 text-white hover:border-white/20",
                )}
              >
                <div className="flex items-center gap-2">
                  <LaurelHalf className="h-6 w-3.5 opacity-80" />
                  <div className="flex size-6 items-center justify-center">
                    <PlatformBadgeIcon id={item.id} isLight={isLight} />
                  </div>
                  <LaurelHalf flip className="h-6 w-3.5 opacity-80" />
                </div>

                <p
                  className={cn(
                    "mt-3 text-[10.5px] font-medium leading-[1.45]",
                    isLight ? "text-black/75" : "text-white/75",
                  )}
                >
                  {item.line1}
                  <br />
                  {item.line2}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Footer Section */}
      <footer
        id="footer"
        className={cn(
          "relative w-full overflow-hidden border-t pt-12 @md:pt-16",
          isLight
            ? "border-black/[0.06] bg-[#efeee9] text-[#09090b]"
            : "border-white/[0.06] bg-[#141414] text-white",
        )}
      >
        <div className="mx-auto max-w-[1140px] px-5 @md:px-10 @5xl:px-14">
          <div className="flex flex-col justify-between gap-8 @md:flex-row @md:items-start @5xl:gap-10">
            {/* Left: Brand Mark, Tagline, Copyright & Legal */}
            <div className="max-w-[300px]">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -120 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2.5"
              >
                {/* Animated Studio Mark */}
                <AtomIcon
                  className="size-6 shrink-0"
                  animateOnMount
                  aria-hidden
                />
                <span className="text-[16px] font-bold tracking-[-0.02em]">
                  Boldora Studio
                </span>
              </motion.div>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: prefersReducedMotion ? 0 : 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "mt-4 text-[11.5px] leading-[1.6]",
                  isLight ? "text-black/70" : "text-white/75",
                )}
              >
                Insight-driven creative team building digital products that
                spark momentum.
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: prefersReducedMotion ? 0 : 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "mt-6 text-[10px] @md:mt-10",
                  isLight ? "text-black/45" : "text-white/45",
                )}
              >
                © 2026 Boldora Studio. Every right reserved.
              </motion.p>

              <div className="mt-3 flex items-center gap-5 @md:mt-5">
                {["Terms of Service", "Data Privacy"].map((legal, idx) => (
                  <motion.a
                    key={legal}
                    href="#footer"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 16 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: prefersReducedMotion ? 0 : 0.75 + idx * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(
                      "inline-block text-[10px] transition-colors",
                      isLight
                        ? "text-black/60 hover:text-black"
                        : "text-white/60 hover:text-white",
                    )}
                  >
                    {legal}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Right: 2-Column Nav Links, Divider & Social Icons */}
            <div className="w-full max-w-[260px] @md:ml-auto">
              <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[11px]">
                {[
                  { label: "Studio", href: "#about-us" },
                  { label: "Method", href: "#about-us" },
                  { label: "Offerings", href: "#our-services" },
                  { label: "Reviews", href: "#awards" },
                  { label: "Portfolio", href: "#case-study" },
                  { label: "Connect", href: "#footer" },
                ].map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(
                      "inline-block transition-colors",
                      isLight
                        ? "text-black/75 hover:text-black"
                        : "text-white/80 hover:text-white",
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <div
                className={cn(
                  "my-7 h-px w-full",
                  isLight ? "bg-black/15" : "bg-white/20",
                )}
              />

              <div className="flex items-center gap-3.5 overflow-hidden">
                {[
                  {
                    name: "Dribbble",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
                      </svg>
                    ),
                  },
                  {
                    name: "Instagram",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                      </svg>
                    ),
                  },
                  {
                    name: "LinkedIn",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <rect x="3" y="3" width="18" height="18" rx="4" />
                        <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                  },
                  {
                    name: "YouTube",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <rect x="2.5" y="5" width="19" height="14" rx="4" />
                        <path d="M10 9.5l5 2.5-5 2.5v-5z" fill="currentColor" stroke="none" />
                      </svg>
                    ),
                  },
                  {
                    name: "Twitter",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.6.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.5 4.7a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4-.3.1-.7.1-1.1.1-.3 0-.5 0-.8-.1.5 1.6 2 2.8 3.8 2.8A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.2Z" />
                      </svg>
                    ),
                  },
                  {
                    name: "Pinterest",
                    icon: (
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M10.5 19l1.8-7.2M9.5 13.5c-.7-.8-.8-2.2-.1-3.4.8-1.4 2.6-2 4.1-1.4 1.6.6 2.3 2.5 1.6 4.2-.6 1.5-2.2 2.2-3.5 1.5" />
                      </svg>
                    ),
                  },
                ].map((social, idx) => (
                  <motion.a
                    key={social.name}
                    href="#footer"
                    aria-label={social.name}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: prefersReducedMotion ? 0 : 1.2 + idx * 0.11,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(
                      "inline-flex transition-colors",
                      isLight
                        ? "text-black/65 hover:text-black"
                        : "text-white/75 hover:text-white",
                    )}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Full-Bleed Giant Bottom Wordmark (Infinite Left-to-Right Marquee) */}
        <div className="mt-10 w-full overflow-hidden @md:mt-14">
          <motion.div
            aria-hidden
            className="flex w-max items-center"
            animate={prefersReducedMotion ? undefined : { x: ["-50%", "0%"] }}
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    x: {
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 44,
                      ease: "linear",
                    },
                  }
            }
          >
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                className="flex shrink-0 items-center gap-6 pr-6 @5xl:gap-12 @5xl:pr-12"
              >
                {["Boldora Studio", "Boldora Studio"].map((word, idx) => (
                  <span
                    key={`${copyIdx}-${idx}`}
                    className={cn(
                      "select-none whitespace-nowrap text-[clamp(1.75rem,9cqw,9rem)] font-normal leading-[0.84] tracking-[-0.03em]",
                      isLight ? "text-[#09090b]" : "text-white",
                    )}
                  >
                    {word}
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

const BOLDORA_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <BoldoraHeroPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function BoldoraTemplateView() {
  return (
    <TemplatePage
      category="Creative Agency"
      tier="Free"
      isNew
      title="Boldora"
      description="A bold, high-contrast digital marketing & creative agency template featuring condensed display typography, floating 3D-style accents, geometric dark facets, and an interactive service switcher."
      demoDomain="https://boldora.avaraui.com"
      defaultPrimaryColor="#FF4D24"
      defaultFont={{
        className: cn(plusJakartaSans.className, oswald.className),
        fontFamily: plusJakartaSans.style.fontFamily,
        headingFontFamily: oswald.style.fontFamily,
      }}
      pages={BOLDORA_PAGES}
      whatYouGet={{
        description:
          "The full source code of the Boldora agency hero template in the preview, built with Next.js 16, React 19, and Tailwind CSS v4.",
        techStack: [
          { name: "Next.js", version: "16", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "v4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
          { name: "Motion", iconKey: "motion" },
          { name: "MDX", iconKey: "mdx" },
        ],
        features: [
          "Full-bleed obsidian geometric backdrop with light & dark mode support",
          "Giant condensed Oswald display typography with warm cream gradient",
          "Floating 3D-style SVG ribbon & character accents with motion-safe float",
          "Interactive service switcher (Digital Media, Branding, Art Direction, Web Development)",
          "Overlapping customer avatars counter & vertical right-edge social rail",
          "Theme Color picker support wired to --primary",
        ],
      }}
      pagesOverview={{
        subtitle:
          "A high-impact agency hero layout crafted for creative studios and digital marketing teams.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#navbar",
            title: "Agency Navbar",
            description:
              "Geometric triangle brand mark, uppercase nav links with active accent highlight, phone link, and pill drawer trigger.",
          },
          {
            id: "home",
            number: "02",
            path: "/#hero",
            title: "Display Hero & 3D Accents",
            description:
              "Condensed sub-headline, oval Get started CTA, giant Digital Marketing display headline, and floating 3D SVG stickers.",
          },
          {
            id: "home",
            number: "03",
            path: "/#footer-strip",
            title: "Metrics & Service Switcher",
            description:
              "18k+ customer avatars stack, dynamic agency copy, interactive service list, and vertical social rail.",
          },
          {
            id: "home",
            number: "04",
            path: "/#about-us",
            title: "About Us & Studio Showcase",
            description:
              "Condensed agency statement, 280+ projects & satisfaction metrics, geometric mark, and dual studio photography grid.",
          },
          {
            id: "home",
            number: "05",
            path: "/#our-services",
            title: "Our Services Accordion",
            description:
              "Centered OUR SERVICES header with interactive 01–05 service showcase, floating preview card, and hover transitions.",
          },
          {
            id: "home",
            number: "06",
            path: "/#case-study",
            title: "Case Study Showcase",
            description:
              "Silky satin CASE STUDY header with 2×2 project grid (Tarbid, Osciloc, Anarisk, Flowpay) and interactive case study modal.",
          },
          {
            id: "home",
            number: "07",
            path: "/#awards",
            title: "Awards & Recognition",
            description:
              "Partner strip, outlined marketing agency. advertisement band, interactive tilted award card, numbered awards list, and 4-column platform badges.",
          },
          {
            id: "home",
            number: "08",
            path: "/#footer",
            title: "Studio Footer",
            description:
              "Two-column agency footer with geometric mark, legal links, navigation grid, social row, and full-bleed giant wordmark.",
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
            price: "$40",
            description:
              "The Boldora agency template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 16 & React 19 source code",
              "Obsidian geometric hero in light & dark modes",
              "Custom 3D-style SVG accents & interactive service list",
              "Commercial license for unlimited projects",
              "Lifetime updates for this template",
            ],
            ctaLabel: "Buy for $40",
          },
          {
            label: "All Access",
            badge: "Best value",
            price: "$80",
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
            Customize your brand, services, and colors in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              BoldoraTemplateView.tsx
            </code>
            .
          </span>,
        ],
        terminalCommand: "npm install\nnpm run dev",
      }}
    />
  );
}
