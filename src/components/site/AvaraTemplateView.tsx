"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
import { audiowide, inter } from "@/assets/fonts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/custom/ui/avatar";
import { cn } from "@/lib/utils";

const AVARA_IMAGES = {
  heroPortrait:
    "https://images.unsplash.com/photo-1729075510531-bed3ee89bc6c?auto=format&fit=crop&w=900&q=85",
  founderAvatar:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  tulipAccent:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
};

const AVARA_HERO_PORTRAITS = [
  {
    src: "https://images.unsplash.com/photo-1729075510531-bed3ee89bc6c?auto=format&fit=crop&w=900&q=85",
    alt: "Editorial studio portrait on warm orange backdrop",
    tint: false,
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    alt: "Editorial motion portrait in warm amber light",
    tint: true,
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
    alt: "Creative director portrait study",
    tint: true,
  },
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
    alt: "Warm studio portrait study",
    tint: true,
  },
];

const AVARA_NAV_LINKS = [
  { label: "Crafted Work", href: "#avara-creations" },
  { label: "Spatial Houses", href: "#avara-creations" },
  { label: "Design Hub", href: "#avara-hero" },
  { label: "Roots", href: "#avara-hero" },
  { label: "Chronicle", href: "#avara-hero" },
];

interface AvaraCreationTab {
  label: string;
  image: string;
  alt: string;
}

interface AvaraCreationItem {
  id: string;
  title: string;
  tags: [AvaraCreationTab, AvaraCreationTab];
}

const AVARA_CREATIONS: AvaraCreationItem[] = [
  {
    id: "prototypes",
    title: "Sculpted Editions",
    tags: [
      {
        label: "HAND-TURNED STONE",
        image:
          "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=85",
        alt: "Handcrafted sculptural product edition on neutral studio backdrop",
      },
      {
        label: "KILN-FIRED",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimalist conceptual industrial object study",
      },
    ],
  },
  {
    id: "artworks",
    title: "Monochrome Paintings",
    tags: [
      {
        label: "CHARCOAL",
        image:
          "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimalist industrial desk object on light studio surface",
      },
      {
        label: "LINEN PRINT",
        image:
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
        alt: "Vibrant sculptural 3D studio artwork",
      },
    ],
  },
  {
    id: "interfaces",
    title: "Architectural Studies",
    tags: [
      {
        label: "LIGHT GRIDS",
        image:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimalist hardware and spatial study",
      },
      {
        label: "TRAVERTINE",
        image:
          "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
        alt: "Minimalist dark architectural study",
      },
    ],
  },
  {
    id: "devices",
    title: "Acoustic Pieces",
    tags: [
      {
        label: "BRASS INSTRUMENTS",
        image:
          "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=85",
        alt: "Compact industrial acoustic piece",
      },
      {
        label: "RESONATORS",
        image:
          "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=85",
        alt: "Functional acoustic hardware piece",
      },
    ],
  },
  {
    id: "textures",
    title: "Textured Plastering",
    tags: [
      {
        label: "MINERALS",
        image:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=85",
        alt: "Sculptural material texture study",
      },
      {
        label: "SILKWEAVE",
        image:
          "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=85",
        alt: "Realistic architectural surface texture",
      },
    ],
  },
];

const AVARA_BENTO_FACES = [
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_320,h_320,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    alt: "Studio portrait study 1",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_320,h_320,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
    alt: "Studio portrait study 2",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_320,h_320,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
    alt: "Studio portrait study 3",
  },
];

const AVARA_BENTO_WORDS = [
  "Timber Studio",
  "Light Play",
  "Private Pavilions",
  "Natural Finishes",
  "Bespoke Cabinetry",
  "Bronze Castings",
];

const AVARA_BENTO_IMAGES = {
  modelTrainer:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_320,h_320,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  bottomLeftThumb:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_320,h_320,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
  bottomRightThumb:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_320,h_320,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
};

const AVARA_CURATOR_BG_IMAGES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/5-1796277046495.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/16-1796277046497.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/15-1796277046498.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/14-1796277046499.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/8-1796277046501.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277051/9-1796277046502.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277051/10-1796277046505.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/11-1796277046507.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277052/12-1796277046508.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277048/13-1796277046509.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277049/7-1796277046510.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277049/6-1796277046511.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/4-1796277046512.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277049/1-1796277046513.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277050/2-1796277046514.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796277048/3-1796277046515.jpg",
];

const AVARA_VISION_IMAGES = {
  topSunlit:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85",
  centerObject:
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=85",
  bottomOrange:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
};

const AVARA_VISION_AVATARS = [
  {
    name: "Clara Bell",
    initials: "CB",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  },
  {
    name: "Julian Ward",
    initials: "JW",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  },
  {
    name: "Nora Klein",
    initials: "NK",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg",
  },
];

const AVARA_VISION_AVATAR_DELAYS = [0.34, 0.08, 0.48];

function AvaraCuratorBgSequence({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let rafId = 0;
    let currentIdx = 0;
    let lastSwap = 0;
    const total = AVARA_CURATOR_BG_IMAGES.length;

    const tick = (now: number) => {
      if (now - lastSwap >= 360) {
        lastSwap = now;
        const next = (currentIdx + 1) % total;

        const prevEl = imgRefs.current[currentIdx];
        const nextEl = imgRefs.current[next];
        if (nextEl && nextEl.complete && nextEl.naturalWidth > 0) {
          if (prevEl) prevEl.style.opacity = "0";
          nextEl.style.opacity = "1";
          currentIdx = next;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {AVARA_CURATOR_BG_IMAGES.map((src, idx) => (
        <img
          key={src}
          ref={(el) => {
            imgRefs.current[idx] = el;
          }}
          src={src}
          alt={idx === 0 ? "Fine Art Archive editorial sequence" : ""}
          aria-hidden={idx !== 0}
          loading="eager"
          decoding="sync"
          style={{ opacity: idx === 0 ? 1 : 0 }}
          className="absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply contrast-115"
        />
      ))}
    </div>
  );
}

function AvaraCountUp({
  target,
  suffix,
  delay = 0,
}: {
  target: number;
  suffix: string;
  delay?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.35 });
  const [value, setValue] = useState(() => (prefersReducedMotion ? target : 0));

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }
    if (!inView) {
      setValue(0);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.5,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, target, delay, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

function AvaraSocialIcon({ id }: { id: "instagram" | "youtube" | "discord" | "tiktok" }) {
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="size-4">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "youtube") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8L15.6 12 10 15.2Z" />
      </svg>
    );
  }
  if (id === "discord") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M19.5 5.4A16 16 0 0 0 15.6 4a11 11 0 0 0-.5 1 14.8 14.8 0 0 0-6.2 0 11 11 0 0 0-.5-1 16 16 0 0 0-3.9 1.4C2 9.1 1.3 12.7 1.7 16.3a16.2 16.2 0 0 0 4.8 2.4c.4-.5.7-1.1 1-1.7-.6-.2-1.1-.5-1.6-.8.1-.1.3-.2.4-.3 3.1 1.4 6.5 1.4 9.6 0 .1.1.3.2.4.3-.5.3-1 .6-1.6.8.3.6.6 1.2 1 1.7a16.2 16.2 0 0 0 4.8-2.4c.5-4.1-.8-7.7-2.6-10.9ZM8.7 14.1c-.9 0-1.7-.8-1.7-1.9 0-1 .7-1.9 1.7-1.9s1.7.8 1.7 1.9c0 1.1-.8 1.9-1.7 1.9Zm6.6 0c-.9 0-1.7-.8-1.7-1.9 0-1 .7-1.9 1.7-1.9s1.7.8 1.7 1.9c0 1.1-.8 1.9-1.7 1.9Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path d="M19.6 8.1a4.7 4.7 0 0 1-3.3-1.4v6.6a5.4 5.4 0 1 1-4.6-5.3v2.7a2.8 2.8 0 1 0 1.9 2.6V2h2.7a4.7 4.7 0 0 0 3.3 3.4v2.7Z" />
    </svg>
  );
}

function AvaraSparkleMark({ className }: { className?: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const uid = useId().replace(/:/g, "");
  const glowId = `avara-sparkle-glow-${uid}`;
  const blurId = `avara-sparkle-blur-${uid}`;

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 10, repeat: Infinity, ease: "linear" }
      }
      className={cn("size-9 text-white @md:size-11", className)}
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="32%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>

      {/* Soft ambient core halo */}
      <circle cx="32" cy="32" r="18" fill={`url(#${glowId})`} />

      {/* Tilted starburst rays */}
      <g transform="rotate(-12 32 32)">
        {/* Blurred glow layer behind crisp rays */}
        <g filter={`url(#${blurId})`} opacity="0.75">
          <path
            d="M32 4L33.6 29.8L60 32L33.6 34.2L32 60L30.4 34.2L4 32L30.4 29.8Z"
            fill="#ffffff"
          />
        </g>

        {/* 4 primary long sharp rays */}
        <path
          d="M32 5L33.35 30.2L59 32L33.35 33.8L32 59L30.65 33.8L5 32L30.65 30.2Z"
          fill="#ffffff"
        />

        {/* 4 shorter diagonal rays */}
        <path
          d="M32 19L33.1 30.4L45 32L33.1 33.6L32 45L30.9 33.6L19 32L30.9 30.4Z"
          fill="#ffffff"
          opacity="0.82"
          transform="rotate(45 32 32)"
        />

        {/* Bright center flare */}
        <circle cx="32" cy="32" r="3.4" fill="#ffffff" />
      </g>
    </motion.svg>
  );
}

const AVARA_TOP_PILLS = [
  { label: "Plaster Studies", active: false },
  { label: "Daylight Rooms", active: false },
  { label: "Hand Craft", active: false },
];

const AVARA_BOTTOM_PILLS = [
  { label: "Atmosphere", active: false },
  { label: "Layered Textures", active: true },
  { label: "Honest Materials", active: true },
];

function AvaraPillCluster({
  singleRow = false,
  animateOnMount = false,
  size = "sm",
  className,
}: {
  singleRow?: boolean;
  animateOnMount?: boolean;
  size?: "sm" | "hero";
  className?: string;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: false,
    amount: 0.5,
    margin: "-30px 0px",
  });
  const isRevealed = prefersReducedMotion || animateOnMount || inView;

  const rows = singleRow
    ? [AVARA_TOP_PILLS]
    : [AVARA_TOP_PILLS, AVARA_BOTTOM_PILLS];

  return (
    <div ref={ref} className={cn("flex flex-col gap-2", className)}>
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="flex flex-wrap items-center gap-1.5">
          {row.map((pill, pillIdx) => {
            const delay = (rowIdx * 3 + pillIdx) * 0.1;
            return (
              <span
                key={pill.label}
                className={cn(
                  "relative inline-flex items-center justify-center overflow-hidden rounded-full px-3 py-1 tracking-[-0.01em]",
                  size === "hero"
                    ? "text-[10px] @4xl:text-[11px]"
                    : "text-[9.5px] @4xl:text-[10.5px]",
                )}
              >
                <motion.span
                  aria-hidden="true"
                  initial={
                    prefersReducedMotion ? false : { scaleX: 0.25, opacity: 0 }
                  }
                  animate={
                    isRevealed
                      ? { scaleX: 1, opacity: 1 }
                      : { scaleX: 0.25, opacity: 0 }
                  }
                  transition={{
                    duration: 1.05,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "pointer-events-none absolute inset-0 origin-center rounded-full",
                    pill.active
                      ? "bg-[#F5F5F7]"
                      : "border border-white/25 bg-white/[0.03]",
                  )}
                />
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: "inset(0% 37.5% 0% 37.5% round 9999px)" }
                  }
                  animate={
                    isRevealed
                      ? { clipPath: "inset(0% 0% 0% 0% round 9999px)" }
                      : { clipPath: "inset(0% 37.5% 0% 37.5% round 9999px)" }
                  }
                  transition={{
                    duration: 1.05,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative z-10 inline-flex items-center justify-center overflow-hidden rounded-full"
                >
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { scale: 2.2, opacity: 0 }
                    }
                    animate={
                      isRevealed
                        ? { scale: 1, opacity: 1 }
                        : { scale: 2.2, opacity: 0 }
                    }
                    transition={{
                      duration: 1.15,
                      delay: delay + 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "inline-block origin-center",
                      pill.active
                        ? "font-medium text-[#131315]"
                        : "font-normal text-white/85",
                    )}
                  >
                    {pill.label}
                  </motion.span>
                </motion.span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

const AVARA_WORD_STACK = [
  "Observe",
  "Discover",
  "Arrange",
  "Inhabit",
  "Joinery",
  "Polish",
  "Made by Hands",
];

function AvaraWordStack({
  activeIdx,
  onSelect,
  animateOnMount = false,
  textClassName,
  className,
}: {
  activeIdx: number;
  onSelect: (idx: number) => void;
  animateOnMount?: boolean;
  textClassName?: string;
  className?: string;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const isRevealed = prefersReducedMotion || animateOnMount || inView;

  return (
    <div
      ref={ref}
      className={cn("flex flex-col items-start -space-y-1.5", className)}
    >
      {AVARA_WORD_STACK.map((word, idx) => {
        const isActive = idx === activeIdx;
        return (
          <motion.button
            key={`${word}-${idx}`}
            type="button"
            onMouseEnter={() => onSelect(idx)}
            onClick={() => onSelect(idx)}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={
              isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
            }
            transition={{
              duration: 0.65,
              delay: 0.08 + idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "cursor-pointer py-0 text-left leading-[0.82] tracking-[-0.03em] transition-colors duration-200",
              textClassName,
              isActive
                ? "font-medium text-white"
                : "font-normal text-white/35 hover:text-white/70",
            )}
          >
            {word}
          </motion.button>
        );
      })}
    </div>
  );
}

function AvaraCopyrightMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={cn("size-9 text-white", className)}
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="10"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M21.8 14.8A4.6 4.6 0 1 0 21.8 21.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function findAvaraScrollParent(el: HTMLElement): HTMLElement | Window {
  let current: HTMLElement | null = el.parentElement;
  while (current) {
    const style = window.getComputedStyle(current);
    if (
      style.overflowY === "auto" ||
      style.overflowY === "scroll" ||
      style.overflowY === "overlay"
    ) {
      return current;
    }
    current = current.parentElement;
  }
  return window;
}

function AvaraLandingPreview({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStackIdx, setActiveStackIdx] = useState(1);
  const [activeBentoWordIdx, setActiveBentoWordIdx] = useState(1);
  const [activeSocialIdx, setActiveSocialIdx] = useState(2);
  const [activeFooterWordIdx, setActiveFooterWordIdx] = useState(1);
  const [activeCreationTab, setActiveCreationTab] = useState<{
    rowIdx: number;
    tagIdx: number;
  }>({ rowIdx: 1, tagIdx: 0 });
  const currentCreationTab =
    AVARA_CREATIONS[activeCreationTab.rowIdx].tags[activeCreationTab.tagIdx];
  const currentCreationKey = `${AVARA_CREATIONS[activeCreationTab.rowIdx].id}-${activeCreationTab.tagIdx}`;

  const heroRef = useRef<HTMLElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const heroCardClipRef = useRef<HTMLDivElement>(null);
  const heroWordmarkRef = useRef<HTMLDivElement>(null);
  const heroOutlineRef = useRef<HTMLDivElement>(null);
  const bentoFormsRef = useRef<HTMLHeadingElement>(null);
  const bentoFormsInView = useInView(bentoFormsRef, { once: false, amount: 0.1 });
  const bentoBottomRef = useRef<HTMLDivElement>(null);
  const visionTextRef = useRef<HTMLDivElement>(null);
  const visionTextInView = useInView(visionTextRef, {
    once: false,
    amount: 0.2,
  });
  const visionAvatarsRef = useRef<HTMLDivElement>(null);
  const visionAvatarsInView = useInView(visionAvatarsRef, {
    once: false,
    amount: 0.3,
  });
  const metricsCopyRef = useRef<HTMLParagraphElement>(null);
  const metricsCopyInView = useInView(metricsCopyRef, {
    once: false,
    amount: 0.3,
  });
  const metricsRow1Ref = useRef<HTMLDivElement>(null);
  const metricsRow1InView = useInView(metricsRow1Ref, {
    once: false,
    amount: 0.25,
  });
  const metricsRow2Ref = useRef<HTMLDivElement>(null);
  const metricsRow2InView = useInView(metricsRow2Ref, {
    once: false,
    amount: 0.25,
  });
  const metricsCtaBtnRef = useRef<HTMLDivElement>(null);
  const metricsCtaBtnInView = useInView(metricsCtaBtnRef, {
    once: false,
    amount: 0.1,
  });
  const footerWordmarkRef = useRef<HTMLDivElement>(null);
  const footerWordmarkInView = useInView(footerWordmarkRef, {
    once: false,
    amount: 0.1,
  });
  const footerHeadingRef = useRef<HTMLHeadingElement>(null);
  const footerHeadingInView = useInView(footerHeadingRef, {
    once: false,
    amount: 0.25,
  });
  const footerNavRef = useRef<HTMLDivElement>(null);
  const footerNavInView = useInView(footerNavRef, {
    once: false,
    amount: 0.2,
  });
  const footerBottomRef = useRef<HTMLDivElement>(null);
  const footerBottomInView = useInView(footerBottomRef, {
    once: false,
    amount: 0.2,
  });
  const updateClipRef = useRef<() => void>(() => {});
  const heroScrollProgress = useMotionValue(0);
  const heroPortraitScrollProgress = useMotionValue(0);
  const heroCardTargetY = useMotionValue(0);
  const tulipScrollProgress = useMotionValue(0);
  const bentoBottomScrollProgress = useMotionValue(0);
  const footerWordmarkScrollProgress = useMotionValue(0);
  const visionPointerX = useMotionValue(0);
  const visionPointerY = useMotionValue(0);
  const smoothHeroScroll = useSpring(heroScrollProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });
  const smoothTulipScroll = useSpring(tulipScrollProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.7,
  });
  const smoothBentoBottomScroll = useSpring(bentoBottomScrollProgress, {
    stiffness: 60,
    damping: 24,
    mass: 0.85,
  });
  const smoothFooterWordmarkScroll = useSpring(footerWordmarkScrollProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });
  const footerWordmarkColor = useTransform(
    smoothFooterWordmarkScroll,
    [0, 0.5, 1],
    ["#F5F5F7", "#131315", "#F5F5F7"],
  );
  const footerWordmarkStrokeColor = useTransform(
    smoothFooterWordmarkScroll,
    [0, 0.5, 1],
    [
      "rgba(245, 245, 247, 0)",
      "rgba(245, 245, 247, 0.32)",
      "rgba(245, 245, 247, 0)",
    ],
  );
  const footerWordmarkBeamOpacity = useTransform(
    smoothFooterWordmarkScroll,
    [0.15, 0.5, 0.85],
    [0, 1, 0],
  );
  const smoothVisionX = useSpring(visionPointerX, {
    stiffness: 130,
    damping: 20,
    mass: 0.5,
  });
  const smoothVisionY = useSpring(visionPointerY, {
    stiffness: 130,
    damping: 20,
    mass: 0.5,
  });
  const visionRotateY = useTransform(smoothVisionX, [-0.5, 0.5], [-12, 12]);
  const visionRotateX = useTransform(smoothVisionY, [-0.5, 0.5], [10, -10]);
  const visionStageX = useTransform(smoothVisionX, [-0.5, 0.5], [-18, 18]);
  const visionStageY = useTransform(smoothVisionY, [-0.5, 0.5], [-14, 14]);
  const visionCenterCardX = useTransform(smoothVisionX, [-0.5, 0.5], [-28, 28]);
  const visionCenterCardY = useTransform(smoothVisionY, [-0.5, 0.5], [-22, 22]);
  const visionOrangeCardX = useTransform(smoothVisionX, [-0.5, 0.5], [22, -22]);
  const visionOrangeCardY = useTransform(smoothVisionY, [-0.5, 0.5], [16, -16]);
  const heroCardScrollY = useSpring(heroCardTargetY, {
    stiffness: 190,
    damping: 28,
    mass: 0.35,
  });
  const smoothHeroPortraitScroll = useSpring(heroPortraitScrollProgress, {
    stiffness: 240,
    damping: 28,
    mass: 0.25,
  });
  const heroPortrait1Opacity = useTransform(
    smoothHeroPortraitScroll,
    [0.04, 0.18],
    [0, 1],
  );
  const heroPortrait2Opacity = useTransform(
    smoothHeroPortraitScroll,
    [0.32, 0.48],
    [0, 1],
  );
  const heroPortrait3Opacity = useTransform(
    smoothHeroPortraitScroll,
    [0.62, 0.78],
    [0, 1],
  );
  const tulipCardY = useTransform(smoothTulipScroll, [0, 1], [100, 0]);
  const tulipExtraWidth = useTransform(
    smoothTulipScroll,
    (v) => `${(v * 160).toFixed(2)}px`,
  );
  const bentoLeftExitOpacity = useTransform(
    smoothBentoBottomScroll,
    [0, 0.3, 0.78],
    [0, 1, 0],
  );
  const bentoLeftExitY = useTransform(
    smoothBentoBottomScroll,
    [0, 0.32, 1],
    [70, 0, 0],
  );
  const bentoLeftExitX = useTransform(
    smoothBentoBottomScroll,
    [0, 0.32, 0.95],
    [0, 0, -140],
  );
  const bentoWordsOpacity = useTransform(
    smoothBentoBottomScroll,
    [0.32, 0.85],
    [0, 1],
  );
  const bentoWordsX = useTransform(
    smoothBentoBottomScroll,
    [0.32, 0.85],
    [-28, 0],
  );
  const bentoLeftThumbOpacity = useTransform(
    smoothBentoBottomScroll,
    [0.38, 0.9],
    [0, 1],
  );
  const bentoLeftThumbY = useTransform(
    smoothBentoBottomScroll,
    [0.38, 0.9],
    [72, 0],
  );
  const bentoCardOpacity = useTransform(
    smoothBentoBottomScroll,
    [0, 0.3, 1],
    [0, 1, 1],
  );
  const bentoCardY = useTransform(
    smoothBentoBottomScroll,
    [0, 0.34, 1],
    [70, 0, 0],
  );
  const bentoCardX = useTransform(
    smoothBentoBottomScroll,
    [0, 0.34, 1],
    [-170, -170, 0],
  );
  const bentoRightThumbOpacity = useTransform(
    smoothBentoBottomScroll,
    [0, 0.3, 1],
    [0, 1, 1],
  );
  const bentoRightThumbY = useTransform(
    smoothBentoBottomScroll,
    [0, 0.34, 1],
    [70, 0, 0],
  );
  const bentoRightThumbX = useTransform(
    smoothBentoBottomScroll,
    [0, 0.34, 1],
    [140, 140, 0],
  );
  const midLetterOpacity = useTransform(smoothHeroScroll, [0.15, 0.85], [1, 0.13]);
  const outlineOpacity = useTransform(smoothHeroScroll, [0, 0.72], [1, 0]);

  useEffect(() => {
    if (prefersReducedMotion) {
      heroScrollProgress.set(1);
      heroPortraitScrollProgress.set(0);
      bentoBottomScrollProgress.set(1);
      footerWordmarkScrollProgress.set(1);
      return;
    }

    const heroEl = heroRef.current;
    if (!heroEl) return;

    const scrollParent = findAvaraScrollParent(heroEl);
    let rafId = 0;

    const updateClip = () => {
      const wEl = heroWordmarkRef.current;
      const cEl = heroCardClipRef.current ?? heroCardRef.current;
      const oEl = heroOutlineRef.current;
      if (!wEl || !cEl || !oEl) return;

      const wRect = wEl.getBoundingClientRect();
      const cRect = cEl.getBoundingClientRect();
      if (wRect.width === 0 || wRect.height === 0) return;

      const top = Math.max(0, cRect.top - wRect.top);
      const left = Math.max(0, cRect.left - wRect.left);
      const right = Math.max(0, wRect.right - cRect.right);
      const bottom = Math.max(0, wRect.bottom - cRect.bottom);
      oEl.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round 22px)`;
    };
    updateClipRef.current = updateClip;

    const updateScroll = () => {
      rafId = 0;
      const scrollTop =
        scrollParent instanceof Window ? window.scrollY : scrollParent.scrollTop;
      const clamped = Math.min(1, Math.max(0, scrollTop / 240));
      heroScrollProgress.set(clamped);
      heroPortraitScrollProgress.set(Math.min(1, Math.max(0, scrollTop / 280)));
      tulipScrollProgress.set(Math.min(1, Math.max(0, scrollTop / 480)));
      heroCardTargetY.set(-Math.min(Math.max(0, scrollTop), 650) * 0.45);
      const bEl = bentoBottomRef.current;
      if (bEl) {
        const vh =
          scrollParent instanceof Window
            ? window.innerHeight
            : scrollParent.clientHeight;
        const rect = bEl.getBoundingClientRect();
        const parentTop =
          scrollParent instanceof Window
            ? 0
            : scrollParent.getBoundingClientRect().top;
        const relTop = rect.top - parentTop;
        const raw = (vh * 0.95 - relTop) / (vh * 0.63);
        bentoBottomScrollProgress.set(Math.min(1, Math.max(0, raw)));
      }
      const fwEl = footerWordmarkRef.current;
      if (fwEl) {
        const vh =
          scrollParent instanceof Window
            ? window.innerHeight
            : scrollParent.clientHeight;
        const rect = fwEl.getBoundingClientRect();
        const parentTop =
          scrollParent instanceof Window
            ? 0
            : scrollParent.getBoundingClientRect().top;
        const relTop = rect.top - parentTop;
        const raw = (vh * 0.96 - relTop) / (vh * 0.42);
        footerWordmarkScrollProgress.set(Math.min(1, Math.max(0, raw)));
      }
      updateClip();
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    const unsubSpring = smoothHeroScroll.on("change", updateClip);
    const unsubCardSpring = heroCardScrollY.on("change", updateClip);
    scrollParent.addEventListener("scroll", onScroll, { passive: true });
    if (scrollParent !== window) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      unsubSpring();
      unsubCardSpring();
      scrollParent.removeEventListener("scroll", onScroll);
      if (scrollParent !== window) {
        window.removeEventListener("scroll", onScroll);
      }
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [
    prefersReducedMotion,
    heroScrollProgress,
    heroPortraitScrollProgress,
    smoothHeroScroll,
    tulipScrollProgress,
    bentoBottomScrollProgress,
    footerWordmarkScrollProgress,
    heroCardTargetY,
    heroCardScrollY,
  ]);

  void theme;
  void onToggleTheme;

  return (
    <div
      className={cn(
        "@container relative min-h-full w-full overflow-x-clip bg-[#131315] text-[#F5F5F7] selection:bg-white selection:text-[#131315]",
        inter.className,
      )}
    >
      {/* Top Navigation Bar */}
      <header className="relative z-30 border-b border-white/[0.14] px-4 @md:px-8 @4xl:px-10">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between">
          <motion.a
            href="#avara-hero"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "text-[15px] tracking-[0.04em] text-white uppercase @md:text-[17px]",
              audiowide.className,
            )}
          >
            AVARA
          </motion.a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 @lg:flex @4xl:gap-10"
          >
            {AVARA_NAV_LINKS.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[11px] font-normal tracking-[-0.01em] text-white/80 transition-colors hover:text-white @4xl:text-[12px]"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex size-8 cursor-pointer flex-col items-end justify-center gap-[4.5px] text-white/90 transition-opacity hover:opacity-75"
          >
            {menuOpen ? (
              <X className="size-4" strokeWidth={1.75} />
            ) : (
              [0, 1, 2, 3].map((lineIdx) => (
                <motion.span
                  key={lineIdx}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.14 + lineIdx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-[1.25px] w-7 bg-current"
                />
              ))
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.1] @lg:hidden"
            >
              <div className="flex flex-col gap-3 py-4">
                {AVARA_NAV_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-[13px] font-medium text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section
        ref={heroRef}
        id="avara-hero"
        className="relative z-10 px-4 pt-6 pb-10 @md:px-8 @md:pt-8 @md:pb-14 @4xl:px-10 @4xl:pt-10 @4xl:pb-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Upper Grid: Left Meta + Mark | Center Pills + Portrait | Right Word Stack */}
          <div className="relative z-20 grid grid-cols-1 gap-8 @lg:grid-cols-12 @lg:items-start @lg:gap-4">
            {/* Left Column */}
            <div className="flex flex-col justify-between gap-8 @lg:col-span-3 @lg:min-h-[300px] @4xl:min-h-[350px]">
              <div className="flex flex-col gap-0.5 text-[11px] leading-[1.45] font-medium tracking-[-0.01em] text-white/90 @4xl:text-[12px]">
                {["Silence", "Texture", "Balance"].map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 28 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 96 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="self-start @lg:self-end @lg:pr-6"
              >
                <AvaraCopyrightMark />
              </motion.div>

              <motion.p
                initial={
                  prefersReducedMotion
                    ? false
                    : { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.4 }
                }
                animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[13.5px] font-medium tracking-[-0.025em] text-white/95 @md:text-[15px] @4xl:text-[16.5px]"
              >
                Your Next Calm Room Starts Now
              </motion.p>
            </div>

            {/* Center Column: Pill Clusters + Overlapping Portrait Card */}
            <div className="flex flex-col items-start @lg:col-span-5 @lg:items-start @lg:pl-2">
              <AvaraPillCluster animateOnMount size="hero" />

              {/* Center Portrait Card (overlaps down onto giant AVARA wordmark, rises on scroll) */}
              <motion.div
                ref={heroCardRef}
                style={prefersReducedMotion ? undefined : { y: heroCardScrollY }}
                className="relative z-20 mx-auto mt-10 w-full max-w-[290px] will-change-transform @md:mt-16 @lg:mt-20 @4xl:mt-24 @4xl:max-w-[320px] @lg:-mb-36 @4xl:-mb-44"
              >
                <motion.div
                  ref={heroCardClipRef}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 280, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  onUpdate={() => updateClipRef.current()}
                  transition={{
                    duration: 1.35,
                    delay: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative aspect-[1.04/1] w-full overflow-hidden rounded-[22px] bg-[#1e1e22] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                >
                  {AVARA_HERO_PORTRAITS.map((portrait, idx) => {
                    const opacityStyle =
                      idx === 0
                        ? undefined
                        : idx === 1
                          ? { opacity: heroPortrait1Opacity }
                          : idx === 2
                            ? { opacity: heroPortrait2Opacity }
                            : { opacity: heroPortrait3Opacity };
                    return (
                      <motion.div
                        key={portrait.src}
                        style={prefersReducedMotion ? undefined : opacityStyle}
                        className={cn(
                          "absolute inset-0",
                          portrait.tint && "bg-[#d86a27]",
                        )}
                      >
                        <img
                          src={portrait.src}
                          alt={portrait.alt}
                          className={cn(
                            "h-full w-full object-cover contrast-110",
                            portrait.tint
                              ? "mix-blend-multiply saturate-110"
                              : "saturate-90",
                          )}
                        />
                        {portrait.tint && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#b54810]/35 via-transparent to-[#ff7b00]/30"
                          />
                        )}
                      </motion.div>
                    );
                  })}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#131315]/40 via-transparent to-orange-500/10"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Interactive Typographic Stack */}
            <AvaraWordStack
              activeIdx={activeStackIdx}
              onSelect={setActiveStackIdx}
              animateOnMount
              className="@lg:col-span-4 @lg:pl-10 @4xl:pl-16"
              textClassName="text-[1.05rem] @md:text-[1.2rem] @4xl:text-[1.45rem]"
            />
          </div>

          {/* Giant Display Wordmark (solid white at rest, outlined where overlapped, muted VAR on scroll) */}
          <div ref={heroWordmarkRef} className="relative mt-6 w-full select-none @lg:mt-2">
            {/* Base Solid / Muted Layer (behind portrait card) */}
            <div aria-label="AVARA" className="relative z-10 w-full overflow-hidden">
              <motion.h1
                initial={
                  prefersReducedMotion ? false : { y: "105%", opacity: 0.35 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 1.0,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "flex w-full items-center justify-between text-center text-[clamp(3.3rem,17.2cqi,15.5rem)] leading-[0.84] font-normal tracking-[0.01em] uppercase",
                  audiowide.className,
                )}
              >
                <span className="text-[#F5F5F7]">A</span>
                <motion.span
                  style={prefersReducedMotion ? undefined : { opacity: midLetterOpacity }}
                  className="text-[#F5F5F7]"
                >
                  V
                </motion.span>
                <motion.span
                  style={prefersReducedMotion ? undefined : { opacity: midLetterOpacity }}
                  className="text-[#F5F5F7]"
                >
                  A
                </motion.span>
                <motion.span
                  style={prefersReducedMotion ? undefined : { opacity: midLetterOpacity }}
                  className="text-[#F5F5F7]"
                >
                  R
                </motion.span>
                <span className="text-[#F5F5F7]">A</span>
              </motion.h1>
            </div>

            {/* Outlined Overlay Layer (clipped strictly to portrait card bounds) */}
            {!prefersReducedMotion && (
              <motion.div
                ref={heroOutlineRef}
                aria-hidden="true"
                style={{ opacity: outlineOpacity }}
                className="pointer-events-none absolute inset-0 z-30 hidden overflow-hidden @lg:block"
              >
                <motion.div
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.0,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    WebkitTextStroke: "1.5px rgba(245, 245, 247, 0.92)",
                    color: "transparent",
                  }}
                  className={cn(
                    "flex w-full items-center justify-between text-center text-[clamp(3.3rem,17.2cqi,15.5rem)] leading-[0.84] font-normal tracking-[0.01em] uppercase",
                    audiowide.className,
                  )}
                >
                  <span>A</span>
                  <span>V</span>
                  <span>A</span>
                  <span>R</span>
                  <span>A</span>
                </motion.div>
              </motion.div>
            )}
          </div>

          {/* Bottom Row: Avatar + Quote | Vibrant Tulip Tile | Start Exploring CTA */}
          <div className="relative z-20 mt-8 grid grid-cols-1 items-end gap-8 @md:mt-10 @lg:grid-cols-12 @lg:items-center">
            {/* Bottom-Left: Avatar & Editorial Caption */}
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-start gap-3.5 @lg:col-span-4"
            >
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="size-14 overflow-hidden rounded-full border border-white/15 bg-[#202024] @md:size-16"
              >
                <img
                  src={AVARA_IMAGES.founderAvatar}
                  alt="Avara creative director"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <p className="max-w-[220px] text-[10.5px] leading-[1.48] tracking-[-0.01em] text-white/65 @4xl:text-[11px]">
                Timber and linen aren&apos;t just decor—they&apos;re the
                rhythm of daily life. Shape warm rooms with care.
              </p>
            </motion.div>

            {/* Bottom-Center: Vibrant Red-Orange Tulip Card */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.9, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex justify-start @lg:col-span-4 @lg:justify-center"
            >
              <motion.div
                className="relative h-[116px] overflow-hidden rounded-[22px] will-change-transform [--tulip-base:116px] @md:h-[132px] @md:[--tulip-base:132px] @4xl:h-[144px] @4xl:[--tulip-base:144px]"
                style={
                  {
                    ...(prefersReducedMotion
                      ? {}
                      : {
                          y: tulipCardY,
                          "--tulip-extra": tulipExtraWidth,
                        }),
                    width: "calc(var(--tulip-base) + var(--tulip-extra, 0px))",
                    background:
                      "linear-gradient(155deg, #ff512f 0%, #f0380f 55%, #b8250a 100%)",
                  } as React.CSSProperties
                }
              >
                <img
                  src={AVARA_IMAGES.tulipAccent}
                  alt="Vibrant tulip bloom on warm orange backdrop"
                  className="h-full w-full object-cover mix-blend-luminosity contrast-125 brightness-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#ff4500]/40 via-transparent to-[#ff6a00]/30"
                />
              </motion.div>
            </motion.div>

            {/* Bottom-Right: Pill CTA Button */}
            <div className="flex justify-start @lg:col-span-4 @lg:justify-end">
              <div className="overflow-hidden rounded-full">
                <motion.a
                  href="#avara-creations"
                  initial={
                    prefersReducedMotion ? false : { x: "-105%", opacity: 0.4 }
                  }
                  animate={{ x: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group inline-flex items-center gap-4 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-[11.5px] font-medium tracking-[-0.01em] text-[#131315] transition-colors duration-200 hover:bg-white @4xl:px-6 @4xl:py-3 @4xl:text-[12.5px]"
                >
                  <span>View Collection</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.9}
                  />
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Creations Interactive Showcase Section */}
      <section
        id="avara-creations"
        className="relative z-10 px-4 pt-12 pb-16 @md:px-12 @md:pt-16 @md:pb-24 @4xl:px-20 @4xl:pt-20 @4xl:pb-28"
      >
        <div className="mx-auto w-full max-w-[920px]">
          <div className="grid grid-cols-1 gap-10 @lg:grid-cols-12 @lg:items-end @lg:gap-8">
            {/* Left Column: 5 Interactive Divider Rows */}
            <div className="@lg:col-span-9">
              <div className="divide-y divide-white/[0.12] border-b border-white/[0.12]">
                {AVARA_CREATIONS.map((item, idx) => {
                  const isRowActive = idx === activeCreationTab.rowIdx;
                  return (
                    <motion.div
                      key={item.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 40 }
                      }
                      whileInView={
                        prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.65,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group grid w-full grid-cols-1 items-center gap-3 py-5 text-left transition-colors @md:grid-cols-[minmax(220px,43%)_1fr_auto] @md:gap-4 @md:py-6 @4xl:py-7"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCreationTab({ rowIdx: idx, tagIdx: 0 })
                        }
                        className={cn(
                          "cursor-pointer text-left text-[1.25rem] leading-[1.15] font-medium tracking-[-0.03em] transition-colors duration-200 @md:text-[1.5rem] @4xl:text-[1.8rem]",
                          isRowActive
                            ? "text-white"
                            : "text-white/90 hover:text-white",
                        )}
                      >
                        {item.title}
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.tags.map((tag, tagIdx) => {
                          const isTabActive =
                            isRowActive && tagIdx === activeCreationTab.tagIdx;
                          return (
                            <motion.button
                              key={tag.label}
                              type="button"
                              onClick={() =>
                                setActiveCreationTab({ rowIdx: idx, tagIdx })
                              }
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, x: 40 }
                              }
                              whileInView={
                                prefersReducedMotion
                                  ? undefined
                                  : { opacity: 1, x: 0 }
                              }
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{
                                duration: 0.6,
                                delay: idx * 0.1 + 0.08 + tagIdx * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={cn(
                                "relative cursor-pointer rounded-full border px-3.5 py-1 text-[9px] font-medium tracking-[0.04em] uppercase transition-colors duration-200 @4xl:px-4 @4xl:py-1.5 @4xl:text-[9.5px]",
                                isTabActive
                                  ? "border-[#F5F5F7] text-[#131315]"
                                  : "border-white/25 bg-transparent text-white/75 hover:border-white/45 hover:text-white",
                              )}
                            >
                              {isTabActive && (
                                <motion.span
                                  layoutId="avara-creation-active-pill"
                                  transition={
                                    prefersReducedMotion
                                      ? { duration: 0 }
                                      : {
                                          type: "spring",
                                          stiffness: 380,
                                          damping: 32,
                                        }
                                  }
                                  className="absolute inset-0 rounded-full bg-[#F5F5F7]"
                                />
                              )}
                              <span className="relative z-10">{tag.label}</span>
                            </motion.button>
                          );
                        })}
                      </div>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "hidden size-[5px] shrink-0 transition-transform duration-200 @md:block",
                          isRowActive
                            ? "scale-110 bg-white"
                            : "bg-white/90 group-hover:scale-110 group-hover:bg-white",
                        )}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Studio Object Preview Frame */}
            <div className="flex justify-start @lg:col-span-3 @lg:justify-end">
              <div className="relative aspect-[4/4.6] w-[190px] overflow-hidden bg-[#d8dade] @md:w-[215px] @4xl:w-[235px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentCreationKey}
                    src={currentCreationTab.image}
                    alt={currentCreationTab.alt}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.03 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }
                    }
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Showcase Grid Section */}
      <section
        id="avara-bento"
        className="relative z-10 px-4 pt-6 pb-16 @md:px-8 @md:pt-8 @md:pb-20 @4xl:px-10 @4xl:pb-24"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="grid grid-cols-1 gap-5 @lg:grid-cols-3 @lg:gap-6">
            {/* Top-Left Card: Warm Taupe AVARA FACES */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 56 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.95, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex aspect-[1/0.92] flex-col justify-start rounded-[20px] bg-[#b8b1a9] p-5 @md:p-6 @4xl:p-7"
            >
              <h2
                ref={bentoFormsRef}
                className={cn(
                  "text-[1.4rem] leading-[1.08] font-normal tracking-[0.01em] text-[#131315] uppercase @md:text-[1.65rem] @4xl:text-[1.95rem]",
                  audiowide.className,
                )}
              >
                {["AVARA", "CRAFT"].map((word, wordIdx) => (
                  <motion.span
                    key={word}
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            clipPath: "inset(0% 100% 0% 0%)",
                            opacity: 0,
                            filter: "blur(10px)",
                          }
                    }
                    animate={
                      prefersReducedMotion || bentoFormsInView
                        ? {
                            clipPath: "inset(0% 0% 0% 0%)",
                            opacity: 1,
                            filter: "blur(0px)",
                          }
                        : {
                            clipPath: "inset(0% 100% 0% 0%)",
                            opacity: 0,
                            filter: "blur(10px)",
                          }
                    }
                    transition={{
                      duration: 1.35,
                      delay: 0.12 + wordIdx * 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block w-fit"
                  >
                    {word}
                  </motion.span>
                ))}
              </h2>
            </motion.div>

            {/* Top-Center Cell: Pill Tags + 3 Face Thumbnails */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 56 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.95,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-6 py-1 @lg:aspect-[1/0.92]"
            >
              <AvaraPillCluster />

              <div className="grid w-full max-w-[235px] grid-cols-3 gap-2.5 @md:gap-3 @4xl:max-w-[260px]">
                {AVARA_BENTO_FACES.map((face, idx) => (
                  <motion.div
                    key={face.alt}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 40 }
                    }
                    whileInView={
                      prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.14 + idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="aspect-square overflow-hidden rounded-[12px] bg-neutral-200 @4xl:rounded-[14px]"
                  >
                    <img
                      src={face.src}
                      alt={face.alt}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Top-Right Card: Terracotta Orange AI MODEL TRAINER */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 56 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.95,
                delay: 0.39,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex aspect-[1/0.92] flex-col justify-between overflow-hidden rounded-[20px] bg-[#d86a27] p-5 @md:p-6 @4xl:p-7"
            >
              <AvaraCuratorBgSequence prefersReducedMotion={prefersReducedMotion} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#b54810]/70 via-transparent to-[#e87932]/35"
              />

              <span className="relative z-10 text-[9.5px] font-medium tracking-[0.04em] text-white/90 uppercase @4xl:text-[10.5px]">
                RAW PORTRAIT WORK
              </span>

              <h3
                className={cn(
                  "relative z-10 text-[1.4rem] leading-[1.06] font-normal tracking-[0.01em] text-white uppercase @md:text-[1.65rem] @4xl:text-[1.95rem]",
                  audiowide.className,
                )}
              >
                FINE ART
                <br />
                ARCHIVE
              </h3>
            </motion.div>

            {/* Bottom-Left Cell: Interactive Keyword List + Small Expressive Portrait */}
            <div
              ref={bentoBottomRef}
              className="relative flex flex-col justify-between gap-6 py-2 @lg:aspect-[1/0.92]"
            >
              {/* Initial left-edge portrait that rises with the row, then exits left off-screen */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    opacity: bentoLeftExitOpacity,
                    y: bentoLeftExitY,
                    x: bentoLeftExitX,
                  }}
                  className="pointer-events-none absolute top-1/2 -left-4 z-10 hidden size-[74px] -translate-y-1/2 overflow-hidden rounded-[14px] bg-[#202024] will-change-transform @lg:block @4xl:size-[88px] @4xl:rounded-[16px]"
                >
                  <img
                    src={AVARA_BENTO_IMAGES.bottomRightThumb}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              )}

              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: bentoWordsOpacity, x: bentoWordsX }
                }
                className="flex flex-col items-start will-change-transform"
              >
                {AVARA_BENTO_WORDS.map((word, idx) => {
                  const isActive = idx === activeBentoWordIdx;
                  return (
                    <button
                      key={word}
                      type="button"
                      onMouseEnter={() => setActiveBentoWordIdx(idx)}
                      onClick={() => setActiveBentoWordIdx(idx)}
                      className={cn(
                        "cursor-pointer text-left text-[1.15rem] leading-[1.24] tracking-[-0.03em] transition-colors duration-200 @md:text-[1.35rem] @4xl:text-[1.55rem]",
                        isActive
                          ? "font-medium text-white"
                          : "font-normal text-white/40 hover:text-white/75",
                      )}
                    >
                      {word}
                    </button>
                  );
                })}
              </motion.div>

              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: bentoLeftThumbOpacity, y: bentoLeftThumbY }
                }
                className="size-[74px] self-end overflow-hidden rounded-[14px] bg-[#202024] will-change-transform @md:size-[84px] @4xl:size-[92px] @4xl:rounded-[16px]"
              >
                <img
                  src={AVARA_BENTO_IMAGES.bottomLeftThumb}
                  alt="Expressive studio portrait thumbnail"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            {/* Bottom-Center Card: Off-White MORPHING OBJECTS */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: bentoCardOpacity,
                      y: bentoCardY,
                      x: bentoCardX,
                    }
              }
              className="group flex aspect-[1/0.92] flex-col justify-between rounded-[20px] bg-[#f4f3f1] p-5 text-[#131315] will-change-transform @md:p-6 @4xl:p-7"
            >
              <span className="text-[9.5px] font-medium tracking-[0.04em] text-[#131315]/85 uppercase @4xl:text-[10.5px]">
                CURATED OBJECTS
              </span>

              <div className="flex items-end justify-between gap-4">
                <h3
                  className={cn(
                    "text-[1.4rem] leading-[1.06] font-normal tracking-[0.01em] text-[#131315] uppercase @md:text-[1.65rem] @4xl:text-[1.95rem]",
                    audiowide.className,
                  )}
                >
                  SCULPTED
                  <br />
                  VESSELS
                </h3>
                <ArrowUpRight
                  className="size-4 shrink-0 text-[#131315] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </div>
            </motion.div>

            {/* Bottom-Right Cell: Centered Small Portrait Thumbnail */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: bentoRightThumbOpacity,
                      y: bentoRightThumbY,
                      x: bentoRightThumbX,
                    }
              }
              className="flex items-center justify-center py-6 will-change-transform @lg:aspect-[1/0.92]"
            >
              <div className="size-[94px] overflow-hidden rounded-[16px] bg-neutral-200 @md:size-[108px] @4xl:size-[118px] @4xl:rounded-[18px]">
                <img
                  src={AVARA_BENTO_IMAGES.bottomRightThumb}
                  alt="Minimalist studio portrait"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          <div className="mt-12 border-b border-white/[0.12] @md:mt-16" />
        </div>
      </section>

      {/* Visionaries Manifesto Section */}
      <section
        id="avara-vision"
        onMouseMove={(e) => {
          if (prefersReducedMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          visionPointerX.set((e.clientX - rect.left) / rect.width - 0.5);
          visionPointerY.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          visionPointerX.set(0);
          visionPointerY.set(0);
        }}
        style={prefersReducedMotion ? undefined : { perspective: 750 }}
        className="relative z-10 overflow-x-clip px-4 pt-12 pb-16 @md:px-8 @md:pt-16 @md:pb-24 @4xl:px-10 @4xl:pt-20 @4xl:pb-28"
      >
        <div className="relative mx-auto w-full max-w-[1440px] py-8 @md:py-12">
          {/* 4 Corner Sparkle Marks */}
          <AvaraSparkleMark className="pointer-events-none absolute top-0 left-0" />
          <AvaraSparkleMark className="pointer-events-none absolute top-0 right-0" />
          <AvaraSparkleMark className="pointer-events-none absolute bottom-0 left-0" />
          <AvaraSparkleMark className="pointer-events-none absolute right-0 bottom-0" />

          <div className="mx-auto w-full max-w-[1040px]">
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateX: visionRotateX,
                      rotateY: visionRotateY,
                      x: visionStageX,
                      y: visionStageY,
                      transformStyle: "preserve-3d",
                    }
              }
              className="cursor-pointer will-change-transform"
            >
              {/* Top Pill Tags */}
              <div className="flex justify-center">
                <AvaraPillCluster singleRow />
              </div>

            {/* Giant 4-Line Manifesto Typography with Overlapping Object Card */}
            <div
              ref={visionTextRef}
              className="relative mx-auto mt-6 w-fit max-w-full @md:mt-8"
            >
              <h2
                className={cn(
                  "text-[clamp(2.2rem,8.4cqi,6.2rem)] leading-[1.02] font-normal tracking-[-0.01em] text-[#F5F5F7] uppercase select-none",
                  audiowide.className,
                )}
              >
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                  }
                  animate={
                    prefersReducedMotion || visionTextInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.15 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex w-fit origin-center flex-wrap items-center gap-4 @md:gap-7"
                >
                  <span>BUILT BY</span>
                  <AvaraCopyrightMark className="size-8 shrink-0 @md:size-10" />
                </motion.span>
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                  }
                  animate={
                    prefersReducedMotion || visionTextInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.15 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block w-fit origin-center"
                >
                  COLLECTORS
                </motion.span>
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                  }
                  animate={
                    prefersReducedMotion || visionTextInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.15 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block w-fit origin-center"
                >
                  SEEKING THE
                </motion.span>
              </h2>

              {/* Overlapping Floating Center Card */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: visionCenterCardX, y: visionCenterCardY, z: 32 }
                }
                className="pointer-events-none relative z-20 my-4 will-change-transform @md:absolute @md:top-[30%] @md:left-[24%] @md:my-0"
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.92, y: 180 }
                  }
                  whileInView={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 1.15,
                    delay: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="size-[118px] overflow-hidden rounded-[20px] bg-[#d8d3c9] shadow-[0_22px_50px_rgba(0,0,0,0.5)] @md:size-[136px] @4xl:size-[152px]"
                >
                  <img
                    src={AVARA_VISION_IMAGES.centerObject}
                    alt="Tactile woven object in warm natural light"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </motion.div>

              {/* Line 4: WAVE. + Inline Editorial Copy + Bottom-Right Orange Card */}
              <div className="relative flex flex-col gap-5 @md:flex-row @md:items-end @md:gap-8">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                  }
                  animate={
                    prefersReducedMotion || visionTextInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.15 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "inline-block w-fit origin-center text-[clamp(2.2rem,8.4cqi,6.2rem)] leading-[1.02] font-normal tracking-[-0.01em] text-[#F5F5F7] uppercase select-none",
                    audiowide.className,
                  )}
                >
                  CALM.
                </motion.span>

                <p className="max-w-[260px] pb-2 text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:pb-3 @4xl:text-[11px]">
                  {[
                    "Shelter isn’t just about walls—it’s about",
                    "honoring stillness. Enter a slower rhythm",
                    "of hand-built living.",
                  ].map((line, lineIdx) => (
                    <motion.span
                      key={line}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: -28 }
                      }
                      animate={
                        prefersReducedMotion || visionTextInView
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -28 }
                      }
                      transition={{
                        duration: 0.65,
                        delay: 0.25 + lineIdx * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  ))}
                </p>

                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: visionOrangeCardX, y: visionOrangeCardY, z: 24 }
                  }
                  className="shrink-0 will-change-transform @md:ml-auto @md:-mb-10"
                >
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, scale: 0.92, y: 180 }
                    }
                    whileInView={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 1, scale: 1, y: 0 }
                    }
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      duration: 1.15,
                      delay: 0.68,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="size-[92px] overflow-hidden rounded-[20px] bg-[#d9480f] @md:size-[104px] @4xl:size-[116px]"
                  >
                    <img
                      src={AVARA_VISION_IMAGES.bottomOrange}
                      alt="Sculptural glowing amber vessel"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </div>
            </motion.div>

            {/* Bottom-Center Avatar Row + Plus Button */}
            <div
              ref={visionAvatarsRef}
              className="mt-12 flex items-center justify-center gap-2 @md:mt-16"
            >
              {AVARA_VISION_AVATARS.map((avatar, idx) => (
                <motion.div
                  key={avatar.name}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                  }
                  animate={
                    prefersReducedMotion || visionAvatarsInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.15 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: AVARA_VISION_AVATAR_DELAYS[idx] ?? idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="origin-center"
                >
                  <Avatar
                    title={avatar.name}
                    className="size-10 border border-white/15 bg-[#202024] @md:size-11"
                  >
                    <AvatarImage src={avatar.src} alt={avatar.name} />
                    <AvatarFallback className="bg-[#232329] text-[11px] font-medium tracking-[0.04em] text-white/90">
                      {avatar.initials}
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
              ))}
              <motion.a
                href="#avara-hero"
                aria-label="Join the Avara community"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.15 }
                }
                animate={
                  prefersReducedMotion || visionAvatarsInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.15 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.21,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex size-10 origin-center items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white/80 transition-colors hover:bg-white/[0.16] hover:text-white @md:size-11"
              >
                <Plus className="size-4" strokeWidth={1.75} />
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics & Final CTA Section */}
      <section
        id="avara-metrics"
        className="relative z-10 px-4 pt-6 pb-16 @md:px-8 @md:pt-8 @md:pb-24 @4xl:px-10 @4xl:pb-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Row 1: (Creations Launched) | 45K+ | Copy */}
          <div
            ref={metricsRow1Ref}
            className="border-t border-white/[0.14] py-8 @md:py-10"
          >
            <div className="grid grid-cols-1 gap-5 @lg:grid-cols-12 @lg:items-start @lg:gap-6">
              <div className="@lg:col-span-4">
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  animate={
                    prefersReducedMotion || metricsRow1InView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 28 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block text-[11px] tracking-[-0.01em] text-white/75 @md:text-[12px]"
                >
                  (Editions Crafted)
                </motion.span>
              </div>

              <div className="@lg:col-span-4">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                  animate={
                    prefersReducedMotion || metricsRow1InView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 32 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "text-[clamp(2.4rem,4.6cqi,4.2rem)] leading-none font-normal tracking-[0.01em] text-[#F5F5F7]",
                    audiowide.className,
                  )}
                >
                  <AvaraCountUp target={64} suffix="K+" />
                </motion.div>
              </div>

              <div className="@lg:col-span-4">
                <p
                  ref={metricsCopyRef}
                  className="flex max-w-[235px] flex-wrap gap-x-1 text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:text-[10.5px]"
                >
                  {"Materials aged. Proportions balanced. Step into a quiet world of hand-finished heritage."
                    .split(" ")
                    .map((word, idx) => (
                      <motion.span
                        key={`${word}-${idx}`}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion || metricsCopyInView
                            ? { opacity: 1 }
                            : { opacity: 0 }
                        }
                        transition={{
                          duration: 0.4,
                          delay: idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    ))}
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: (Variations Explored) | 140M+ | Pill Tags */}
          <div
            ref={metricsRow2Ref}
            className="border-t border-white/[0.14] py-8 @md:py-10"
          >
            <div className="grid grid-cols-1 gap-5 @lg:grid-cols-12 @lg:items-start @lg:gap-6">
              <div className="@lg:col-span-4">
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  animate={
                    prefersReducedMotion || metricsRow2InView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 28 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block text-[11px] tracking-[-0.01em] text-white/75 @md:text-[12px]"
                >
                  (Heirlooms Restored)
                </motion.span>
              </div>

              <div className="@lg:col-span-4">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                  animate={
                    prefersReducedMotion || metricsRow2InView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 32 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "text-[clamp(2.4rem,4.6cqi,4.2rem)] leading-none font-normal tracking-[0.01em] text-[#F5F5F7]",
                    audiowide.className,
                  )}
                >
                  <AvaraCountUp target={140} suffix="M+" delay={0.1} />
                </motion.div>
              </div>

              <div className="@lg:col-span-4">
                <AvaraPillCluster size="hero" />
              </div>
            </div>
          </div>

          {/* Bottom CTA + Warm Sunlit Feature Tile */}
          <div className="mt-10 grid grid-cols-1 items-end gap-10 @md:mt-14 @lg:grid-cols-12 @lg:gap-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start @lg:col-span-4"
            >
              <h3 className="text-[13.5px] font-medium tracking-[-0.02em] text-white/95 @md:text-[15px]">
                Ready to Furnish Your Next Quiet Room
              </h3>
              <p className="mt-5 max-w-[235px] text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:mt-6 @md:text-[10.5px]">
                Join a thoughtful circle of patrons celebrating what&apos;s
                timeless in craft.
              </p>
              <div
                ref={metricsCtaBtnRef}
                className="mt-6 overflow-hidden rounded-full @md:mt-7"
              >
                <motion.a
                  href="#avara-creations"
                  initial={
                    prefersReducedMotion ? false : { x: "-105%", opacity: 0.4 }
                  }
                  animate={
                    prefersReducedMotion || metricsCtaBtnInView
                      ? { x: "0%", opacity: 1 }
                      : { x: "-105%", opacity: 0.4 }
                  }
                  transition={{
                    duration: 0.9,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group inline-flex items-center gap-4 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-[11.5px] font-medium tracking-[-0.01em] text-[#131315] transition-colors duration-200 hover:bg-white @4xl:px-6 @4xl:py-3 @4xl:text-[12.5px]"
                >
                  <span>Visit Showroom</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.9}
                  />
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.92, y: 16 }
              }
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }
              }
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex justify-start @lg:col-span-4 @lg:justify-center"
            >
              <div className="relative size-[175px] overflow-hidden rounded-[22px] bg-[#d9480f] @md:size-[205px] @4xl:size-[225px]">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85"
                  alt="Warm sunlit minimalist studio armchair"
                  className="h-full w-full object-cover contrast-115 saturate-150"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#ff4d00]/35 mix-blend-multiply"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer
        id="avara-footer"
        className="relative z-10 px-4 pt-12 pb-10 @md:px-8 @md:pt-16 @md:pb-12 @4xl:px-10"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Top Footer Showcase: Giant AVARA Wordmark + 2 Editorial Paragraphs */}
          <div className="grid grid-cols-1 gap-8 pb-10 @lg:grid-cols-12 @lg:items-end @md:pb-12">
            <div className="@lg:col-span-7">
              <p className="mb-3 text-[13px] font-medium tracking-[-0.02em] text-white/95 @md:text-[15px]">
                Shaped by Patience. Rooted in Earth.
              </p>
              <div
                ref={footerWordmarkRef}
                aria-label="AVARA"
                className="relative overflow-hidden select-none"
              >
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { y: "105%", opacity: 0.35 }
                  }
                  animate={
                    prefersReducedMotion || footerWordmarkInView
                      ? { y: "0%", opacity: 1 }
                      : { y: "105%", opacity: 0.35 }
                  }
                  transition={{
                    duration: 1.0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "relative flex w-full items-center justify-between text-[clamp(2.6rem,8.4cqi,7rem)] leading-[0.84] font-normal tracking-[0.01em] uppercase",
                    audiowide.className,
                  )}
                >
                  {["A", "V", "A", "R", "A"].map((char, idx) => (
                    <span key={`${char}-${idx}`} className="relative inline-block">
                      <span className="invisible">{char}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 84"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                      >
                        <motion.text
                          x="50%"
                          y="52%"
                          dominantBaseline="central"
                          textAnchor="middle"
                          strokeWidth="1.8"
                          fontSize="94"
                          style={
                            prefersReducedMotion
                              ? { fill: "#F5F5F7", stroke: "none" }
                              : {
                                  fill: footerWordmarkColor,
                                  stroke: footerWordmarkStrokeColor,
                                }
                          }
                          className={audiowide.className}
                        >
                          {char}
                        </motion.text>
                        {!prefersReducedMotion && (
                          <motion.text
                            x="50%"
                            y="52%"
                            dominantBaseline="central"
                            textAnchor="middle"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeDasharray="65 130"
                            animate={{ strokeDashoffset: [0, -195] }}
                            transition={{
                              duration: 2.0,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            style={{ opacity: footerWordmarkBeamOpacity }}
                            fontSize="94"
                            className={audiowide.className}
                          >
                            {char}
                          </motion.text>
                        )}
                      </svg>
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>

            <div className="flex flex-col gap-4 @lg:col-span-5 @lg:pl-12">
              <p className="max-w-[330px] text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:text-[10.5px]">
                Natural timber can bring warmth and permanence. Explore how
                raw joinery helps you shape serene interiors and enrich your
                dwelling.
              </p>
              <p className="max-w-[330px] text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:text-[10.5px]">
                Whether you&apos;re seeking to restore heritage rooms or
                commission something deeply personal, the beauty of craft is
                within your reach, ready to anchor your everyday space.
              </p>
            </div>
          </div>

          {/* Middle Hairline Nav Bar */}
          <div
            ref={footerNavRef}
            className="flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.14] py-4"
          >
            <motion.a
              href="#avara-hero"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={
                prefersReducedMotion || footerNavInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.55,
                delay: 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "text-[13px] tracking-[0.04em] text-white uppercase @md:text-[14px]",
                audiowide.className,
              )}
            >
              AVARA
            </motion.a>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-5 @md:gap-8"
            >
              {AVARA_NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 24 }
                  }
                  animate={
                    prefersReducedMotion || footerNavInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[10.5px] font-normal tracking-[-0.01em] text-white/80 transition-colors hover:text-white @md:text-[11px]"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Main Footer Body */}
          <div className="grid grid-cols-1 gap-12 py-10 @lg:grid-cols-12 @md:py-12">
            {/* Left Column: Statement + Legal + Pill Cluster */}
            <div className="flex flex-col justify-between gap-14 @lg:col-span-6 @md:gap-20">
              <div>
                <h2
                  ref={footerHeadingRef}
                  aria-label="ASSEMBLED FOR THE QUIET ART OF DWELLING"
                  className="text-[1.4rem] leading-[1.04] font-bold tracking-[-0.03em] text-[#F5F5F7] uppercase @md:text-[1.75rem] @4xl:text-[2rem]"
                >
                  {["ASSEMBLED FOR THE", "QUIET ART OF", "DWELLING"].map(
                    (line, lineIdx, lines) => {
                      const lineOffset = lines
                        .slice(0, lineIdx)
                        .reduce((acc, item) => acc + item.length, 0);
                      return (
                        <React.Fragment key={line}>
                          {lineIdx > 0 && <br />}
                          <span aria-hidden="true">
                            {line.split(" ").map((word, wordIdx, words) => {
                              const wordOffset =
                                lineOffset +
                                words
                                  .slice(0, wordIdx)
                                  .reduce((acc, w) => acc + w.length + 1, 0);
                              return (
                                <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                                  {wordIdx > 0 && " "}
                                  <span className="inline-block whitespace-nowrap">
                                    {Array.from(word).map((char, charIdx) => {
                                      const globalIdx = wordOffset + charIdx;
                                      const wave =
                                        (globalIdx * 7 + wordIdx * 3) % 4;
                                      const charDelay = Number(
                                        (0.1 + wave * 0.24).toFixed(2),
                                      );
                                      return (
                                        <motion.span
                                          key={`${globalIdx}-${char}`}
                                          initial={
                                            prefersReducedMotion
                                              ? false
                                              : { opacity: 0, scale: 0.15 }
                                          }
                                          animate={
                                            prefersReducedMotion ||
                                            footerHeadingInView
                                              ? { opacity: 1, scale: 1 }
                                              : { opacity: 0, scale: 0.15 }
                                          }
                                          transition={{
                                            duration: 0.95,
                                            delay: charDelay,
                                            ease: [0.16, 1, 0.3, 1],
                                          }}
                                          className="inline-block origin-center will-change-transform"
                                        >
                                          {char}
                                        </motion.span>
                                      );
                                    })}
                                  </span>
                                </React.Fragment>
                              );
                            })}
                          </span>
                        </React.Fragment>
                      );
                    },
                  )}
                </h2>
                <div className="mt-3 flex items-center gap-2.5 text-[9.5px] tracking-[-0.01em] text-white/55 @md:text-[10px]">
                  <a
                    href="#avara-footer"
                    className="transition-colors hover:text-white"
                  >
                    Studio Guidelines
                  </a>
                  <span aria-hidden="true" className="text-white/30">
                    |
                  </span>
                  <a
                    href="#avara-footer"
                    className="transition-colors hover:text-white"
                  >
                    Care &amp; Provenance
                  </a>
                </div>
              </div>

              <AvaraPillCluster />
            </div>

            {/* Right Column: Social Icon Circles + Vertical Keyword Stack */}
            <div className="flex flex-col items-start gap-10 @lg:col-span-6 @lg:pt-2 @lg:pl-24 @md:gap-12">
              <div className="flex items-center gap-2">
                {(["instagram", "youtube", "discord", "tiktok"] as const).map(
                  (socialId, idx) => {
                    const isActive = idx === activeSocialIdx;
                    return (
                      <button
                        key={socialId}
                        type="button"
                        aria-label={socialId}
                        onMouseEnter={() => setActiveSocialIdx(idx)}
                        onClick={() => setActiveSocialIdx(idx)}
                        className={cn(
                          "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 @md:size-11",
                          isActive
                            ? "border-[#F5F5F7] bg-[#F5F5F7] text-[#131315]"
                            : "border-white/10 bg-white/[0.06] text-white/85 hover:border-white/25 hover:bg-white/[0.12]",
                        )}
                      >
                        <AvaraSocialIcon id={socialId} />
                      </button>
                    );
                  },
                )}
              </div>

              <AvaraWordStack
                activeIdx={activeFooterWordIdx}
                onSelect={setActiveFooterWordIdx}
                textClassName="text-[1.25rem] @md:text-[1.5rem] @4xl:text-[1.75rem]"
              />
            </div>
          </div>

          {/* Bottom Copyright & Social Links Row */}
          <div
            ref={footerBottomRef}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.14] pt-5 text-[10px] tracking-[-0.01em]"
          >
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={
                prefersReducedMotion || footerBottomInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.55,
                delay: 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-white/55"
            >
              Uniting natural timber and craftsmanship. Together, we shape
              sanctuary.
            </motion.p>
            <div className="flex items-center gap-5 text-white/75">
              {["Pinterest", "Behance", "Journal"].map((label, idx) => (
                <motion.a
                  key={label}
                  href="#avara-footer"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 24 }
                  }
                  animate={
                    prefersReducedMotion || footerBottomInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="transition-colors hover:text-white"
                >
                  {label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const AVARA_PREVIEW_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <AvaraLandingPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function AvaraTemplateView() {
  return (
    <TemplatePage
      category="Architecture & Craft"
      tier="Free"
      isNew
      title="Avara"
      description="A bold dark-mode design atelier template featuring Audiowide display typography, an overlapping editorial portrait over a giant AVARA wordmark, interactive keyword stack, and tactile pill controls."
      demoDomain="avara.studio"
      defaultPrimaryColor="#F5F5F7"
      defaultFont={{
        className: inter.className,
        fontFamily: inter.style.fontFamily,
        headingFontFamily: audiowide.style.fontFamily,
      }}
      pages={AVARA_PREVIEW_PAGES}
      whatYouGet={{
        description:
          "Built with Audiowide display typography, Inter UI copy, responsive container queries, and smooth Motion entrance choreography for design studios and architectural ateliers.",
        techStack: [
          { name: "Next.js", version: "15", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
          { name: "Motion", version: "12", iconKey: "motion" },
        ],
        features: [
          "Minimalist dark header with Audiowide AVARA wordmark, centered links, and 4-bar drawer toggle",
          "Asymmetric hero grid pairing pill badges, overlapping editorial portrait, and interactive keyword stack",
          "Full-width giant AVARA display wordmark with depth-layered letter contrast",
          "Bottom editorial triad with founder avatar quote, vibrant floral accent card, and View Collection pill CTA",
        ],
      }}
      pagesOverview={{
        subtitle:
          "Focused, high-contrast atelier hero composition built for immediate visual impact.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#avara-hero",
            title: "Header & Editorial Hero",
            description:
              "Audiowide wordmark, pill cluster, overlapping motion portrait, interactive word stack, and View Collection CTA.",
          },
          {
            id: "home",
            number: "02",
            path: "/#avara-creations",
            title: "Crafted Works Showcase",
            description:
              "Five interactive capability rows with aligned uppercase pill tags, square bullet markers, and a synchronized studio preview frame.",
          },
          {
            id: "home",
            number: "03",
            path: "/#avara-bento",
            title: "Bento Showcase Grid",
            description:
              "2x3 asymmetric bento grid combining AVARA CRAFT, FINE ART ARCHIVE, SCULPTED VESSELS cards, pill cluster, and interactive keyword list.",
          },
          {
            id: "home",
            number: "04",
            path: "/#avara-vision",
            title: "Collectors Manifesto",
            description:
              "Four-corner sparkle stage with giant Audiowide manifesto statement, overlapping tactile object cards, and community avatar row.",
          },
          {
            id: "home",
            number: "05",
            path: "/#avara-metrics",
            title: "Metrics & CTA Stage",
            description:
              "Animated count-up metrics (64K+ and 140M+), pill cluster, Visit Showroom CTA, and warm sunlit feature card.",
          },
          {
            id: "home",
            number: "06",
            path: "/#avara-footer",
            title: "Footer & Brand Navigation",
            description:
              "Display AVARA wordmark, hairline navigation strip, atelier manifesto, social icon circles, and interactive keyword stack.",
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
              "The complete Avara design atelier template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 15 & React 19 source code",
              "Audiowide display hero & interactive showcase sections",
              "Bento showcase grid, manifesto stage & count-up metrics",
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
            Customize your studio in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              lib/site.ts
            </code>{" "}
            and copy in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              content/
            </code>
            . The README walks through the rest.
          </span>,
        ],
        terminalCommand: "npm install\nnpm run dev",
      }}
    />
  );
}
