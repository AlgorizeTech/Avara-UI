"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
import { audiowide, inter } from "@/assets/fonts";
import { cn } from "@/lib/utils";

const NOVERA_IMAGES = {
  heroPortrait:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
  founderAvatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=600&q=85",
  tulipAccent:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
};

const NOVERA_NAV_LINKS = [
  { label: "AI Creations", href: "#novera-creations" },
  { label: "Generative Art", href: "#novera-creations" },
  { label: "Design Lab", href: "#novera-hero" },
  { label: "About", href: "#novera-hero" },
  { label: "Community", href: "#novera-hero" },
];

interface NoveraCreationTab {
  label: string;
  image: string;
  alt: string;
}

interface NoveraCreationItem {
  id: string;
  title: string;
  tags: [NoveraCreationTab, NoveraCreationTab];
}

const NOVERA_CREATIONS: NoveraCreationItem[] = [
  {
    id: "prototypes",
    title: "Product Prototypes",
    tags: [
      {
        label: "GENERATIVE DESIGN",
        image:
          "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=85",
        alt: "Generative design product prototype on neutral studio backdrop",
      },
      {
        label: "CONCEPTUAL",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimalist conceptual industrial object study",
      },
    ],
  },
  {
    id: "artworks",
    title: "AI-Generated Artworks",
    tags: [
      {
        label: "ABSTRACT",
        image:
          "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimalist industrial desk object on light studio surface",
      },
      {
        label: "DIGITAL ART",
        image:
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
        alt: "Vibrant generative 3D digital artwork",
      },
    ],
  },
  {
    id: "interfaces",
    title: "Futuristic Interfaces",
    tags: [
      {
        label: "UI CONCEPTS",
        image:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85",
        alt: "Futuristic hardware and interface concept",
      },
      {
        label: "MINIMALIST",
        image:
          "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
        alt: "Minimalist dark digital interface pattern",
      },
    ],
  },
  {
    id: "devices",
    title: "Imagined Devices",
    tags: [
      {
        label: "INDUSTRIAL DESIGN",
        image:
          "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=85",
        alt: "Compact industrial smart device prototype",
      },
      {
        label: "FUNCTIONAL",
        image:
          "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=85",
        alt: "Functional acoustic hardware prototype",
      },
    ],
  },
  {
    id: "textures",
    title: "Synthetic Textures",
    tags: [
      {
        label: "MATERIAL",
        image:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=85",
        alt: "Synthetic sculptural material texture study",
      },
      {
        label: "REALISTIC",
        image:
          "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=85",
        alt: "Realistic architectural surface texture",
      },
    ],
  },
];

const NOVERA_BENTO_FACES = [
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=600&q=85",
    alt: "AI portrait study 1",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=600&q=85",
    alt: "AI portrait study 2",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=600&q=85",
    alt: "AI portrait study 3",
  },
];

const NOVERA_BENTO_WORDS = [
  "Generative AI",
  "Digital Art",
  "Synthetic Reality",
  "Machine Learning",
  "Conceptual Design",
  "Neural Networks",
];

const NOVERA_BENTO_IMAGES = {
  modelTrainer:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=600&q=85",
  bottomLeftThumb:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=600&q=85",
  bottomRightThumb:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=600&q=85",
};

const NOVERA_VISION_IMAGES = {
  topSunlit:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85",
  centerObject:
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=85",
  bottomOrange:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
};

const NOVERA_VISION_AVATARS = [
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80",
    alt: "Visionary creator 1",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80",
    alt: "Visionary creator 2",
  },
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&h=160&q=80",
    alt: "Visionary creator 3",
  },
];

function NoveraCountUp({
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
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(() => (prefersReducedMotion ? target : 0));

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }
    if (!inView) return;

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

function NoveraSocialIcon({ id }: { id: "instagram" | "youtube" | "discord" | "tiktok" }) {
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

function NoveraSparkleMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("size-5 text-white/90 @md:size-6", className)}
    >
      <path d="M12 0C12.35 8.2 15.8 11.65 24 12C15.8 12.35 12.35 15.8 12 24C11.65 15.8 8.2 12.35 0 12C8.2 11.65 11.65 8.2 12 0Z" />
    </svg>
  );
}

const NOVERA_TOP_PILLS = [
  { label: "Future Creation", active: false },
  { label: "Generative Art", active: false },
  { label: "AI Culture", active: false },
];

const NOVERA_BOTTOM_PILLS = [
  { label: "Creativity", active: false },
  { label: "Machine Learning", active: true },
  { label: "Synthetic Design", active: true },
];

const NOVERA_WORD_STACK = [
  "Imagine",
  "Generate",
  "Iterate",
  "Imagine",
  "Creator",
  "Create",
  "Powered by AI",
];

function NoveraCopyrightMark({ className }: { className?: string }) {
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

function NoveraLandingPreview({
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
    NOVERA_CREATIONS[activeCreationTab.rowIdx].tags[activeCreationTab.tagIdx];
  const currentCreationKey = `${NOVERA_CREATIONS[activeCreationTab.rowIdx].id}-${activeCreationTab.tagIdx}`;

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
          <a
            href="#novera-hero"
            className={cn(
              "text-[15px] tracking-[0.04em] text-white uppercase @md:text-[17px]",
              audiowide.className,
            )}
          >
            NOVERA
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 @lg:flex @4xl:gap-10"
          >
            {NOVERA_NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] font-normal tracking-[-0.01em] text-white/80 transition-colors hover:text-white @4xl:text-[12px]"
              >
                {item.label}
              </a>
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
              <>
                <span className="h-[1.25px] w-7 bg-current" />
                <span className="h-[1.25px] w-7 bg-current" />
                <span className="h-[1.25px] w-7 bg-current" />
                <span className="h-[1.25px] w-7 bg-current" />
              </>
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
                {NOVERA_NAV_LINKS.map((item) => (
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
        id="novera-hero"
        className="relative z-10 px-4 pt-6 pb-10 @md:px-8 @md:pt-8 @md:pb-14 @4xl:px-10 @4xl:pt-10 @4xl:pb-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Upper Grid: Left Meta + Mark | Center Pills + Portrait | Right Word Stack */}
          <div className="relative z-20 grid grid-cols-1 gap-8 @lg:grid-cols-12 @lg:items-start @lg:gap-4">
            {/* Left Column */}
            <div className="flex flex-col justify-between gap-8 @lg:col-span-3 @lg:min-h-[300px] @4xl:min-h-[350px]">
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-0.5 text-[11px] leading-[1.45] font-medium tracking-[-0.01em] text-white/90 @4xl:text-[12px]"
              >
                <span>Generate</span>
                <span>Iterate</span>
                <span>Elevate</span>
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="self-start @lg:self-end @lg:pr-6"
              >
                <NoveraCopyrightMark />
              </motion.div>

              <motion.p
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[13.5px] font-medium tracking-[-0.025em] text-white/95 @md:text-[15px] @4xl:text-[16.5px]"
              >
                Your Next Big Idea Starts Here
              </motion.p>
            </div>

            {/* Center Column: Pill Clusters + Overlapping Portrait Card */}
            <div className="flex flex-col items-start @lg:col-span-5 @lg:items-start @lg:pl-2">
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_TOP_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className="rounded-full border border-white/25 bg-white/[0.03] px-3 py-1 text-[10px] font-normal tracking-[-0.01em] text-white/85 @4xl:text-[11px]"
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_BOTTOM_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className={cn(
                        "rounded-full px-3 py-1 text-[10px] tracking-[-0.01em] @4xl:text-[11px]",
                        pill.active
                          ? "bg-[#F5F5F7] font-medium text-[#131315]"
                          : "border border-white/25 bg-white/[0.03] font-normal text-white/85",
                      )}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Center Portrait Card (overlaps down onto giant NOVERA wordmark) */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 24, scale: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-20 mt-6 aspect-[1.04/1] w-full max-w-[330px] overflow-hidden rounded-[22px] bg-[#1e1e22] shadow-[0_24px_60px_rgba(0,0,0,0.45)] @md:mt-7 @4xl:max-w-[365px] @lg:-mb-20 @4xl:-mb-24"
              >
                <img
                  src={NOVERA_IMAGES.heroPortrait}
                  alt="Editorial motion portrait wearing tinted glasses"
                  className="h-full w-full object-cover contrast-110 saturate-90"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#131315]/40 via-transparent to-orange-500/10"
                />
              </motion.div>
            </div>

            {/* Right Column: Interactive Typographic Stack */}
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, x: 16 }
              }
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-start @lg:col-span-4 @lg:pl-10 @4xl:pl-16"
            >
              {NOVERA_WORD_STACK.map((word, idx) => {
                const isActive = idx === activeStackIdx;
                return (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    onMouseEnter={() => setActiveStackIdx(idx)}
                    onClick={() => setActiveStackIdx(idx)}
                    className={cn(
                      "cursor-pointer text-left text-[1.3rem] leading-[1.16] tracking-[-0.03em] transition-colors duration-200 @md:text-[1.55rem] @4xl:text-[1.85rem]",
                      isActive
                        ? "font-medium text-white"
                        : "font-normal text-white/35 hover:text-white/70",
                    )}
                  >
                    {word}
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Giant Display Wordmark (N bright, OVE muted behind portrait, RA bright) */}
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label="NOVERA"
            className="relative z-10 mt-6 w-full select-none @lg:mt-2"
          >
            <h1
              className={cn(
                "flex w-full items-center justify-between text-center text-[clamp(3.3rem,17.2cqi,15.5rem)] leading-[0.84] font-normal tracking-[0.01em] uppercase",
                audiowide.className,
              )}
            >
              <span className="text-[#F5F5F7]">N</span>
              <span className="text-white/[0.13]">O</span>
              <span className="text-white/[0.13]">V</span>
              <span className="text-white/[0.13]">E</span>
              <span className="text-[#F5F5F7]">R</span>
              <span className="text-[#F5F5F7]">A</span>
            </h1>
          </motion.div>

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
              <div className="size-11 overflow-hidden rounded-full border border-white/15 bg-[#202024]">
                <img
                  src={NOVERA_IMAGES.founderAvatar}
                  alt="Novera creative director"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="max-w-[220px] text-[10.5px] leading-[1.48] tracking-[-0.01em] text-white/65 @4xl:text-[11px]">
                Design and technology aren&apos;t just tools—they&apos;re the
                architects of tomorrow. Shape the future with AI.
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
              <div
                className="relative size-[116px] overflow-hidden rounded-[22px] @md:size-[132px] @4xl:size-[144px]"
                style={{
                  background:
                    "linear-gradient(155deg, #ff512f 0%, #f0380f 55%, #b8250a 100%)",
                }}
              >
                <img
                  src={NOVERA_IMAGES.tulipAccent}
                  alt="Vibrant tulip bloom on warm orange backdrop"
                  className="h-full w-full object-cover mix-blend-luminosity contrast-125 brightness-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#ff4500]/40 via-transparent to-[#ff6a00]/30"
                />
              </div>
            </motion.div>

            {/* Bottom-Right: Pill CTA Button */}
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex justify-start @lg:col-span-4 @lg:justify-end"
            >
              <a
                href="#novera-creations"
                className="group inline-flex items-center gap-4 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-[11.5px] font-medium tracking-[-0.01em] text-[#131315] transition-all duration-200 hover:bg-white @4xl:px-6 @4xl:py-3 @4xl:text-[12.5px]"
              >
                <span>Start Exploring</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.9}
                />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Creations Interactive Showcase Section */}
      <section
        id="novera-creations"
        className="relative z-10 px-4 pt-12 pb-16 @md:px-8 @md:pt-16 @md:pb-24 @4xl:px-10 @4xl:pt-20 @4xl:pb-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="grid grid-cols-1 gap-10 @lg:grid-cols-12 @lg:items-end @lg:gap-8">
            {/* Left Column: 5 Interactive Divider Rows */}
            <div className="@lg:col-span-9">
              <div className="divide-y divide-white/[0.12] border-b border-white/[0.12]">
                {NOVERA_CREATIONS.map((item, idx) => {
                  const isRowActive = idx === activeCreationTab.rowIdx;
                  return (
                    <motion.div
                      key={item.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 16 }
                      }
                      whileInView={
                        prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.05,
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
                            <button
                              key={tag.label}
                              type="button"
                              onClick={() =>
                                setActiveCreationTab({ rowIdx: idx, tagIdx })
                              }
                              className={cn(
                                "relative cursor-pointer rounded-full border px-3.5 py-1 text-[9px] font-medium tracking-[0.04em] uppercase transition-colors duration-200 @4xl:px-4 @4xl:py-1.5 @4xl:text-[9.5px]",
                                isTabActive
                                  ? "border-[#F5F5F7] text-[#131315]"
                                  : "border-white/25 bg-transparent text-white/75 hover:border-white/45 hover:text-white",
                              )}
                            >
                              {isTabActive && (
                                <motion.span
                                  layoutId="novera-creation-active-pill"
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
                            </button>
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
        id="novera-bento"
        className="relative z-10 px-4 pt-6 pb-16 @md:px-8 @md:pt-8 @md:pb-20 @4xl:px-10 @4xl:pb-24"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="grid grid-cols-1 gap-5 @lg:grid-cols-3 @lg:gap-6">
            {/* Top-Left Card: Warm Taupe NOVERA FACES */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex aspect-[1/0.92] flex-col justify-start rounded-[20px] bg-[#b8b1a9] p-5 @md:p-6 @4xl:p-7"
            >
              <h2
                className={cn(
                  "text-[1.4rem] leading-[1.08] font-normal tracking-[0.01em] text-[#131315] uppercase @md:text-[1.65rem] @4xl:text-[1.95rem]",
                  audiowide.className,
                )}
              >
                NOVERA
                <br />
                FACES
              </h2>
            </motion.div>

            {/* Top-Center Cell: Pill Tags + 3 Face Thumbnails */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-6 py-1 @lg:aspect-[1/0.92]"
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_TOP_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className="rounded-full border border-white/25 bg-white/[0.03] px-3 py-1 text-[9.5px] font-normal tracking-[-0.01em] text-white/85 @4xl:text-[10.5px]"
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_BOTTOM_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className={cn(
                        "rounded-full px-3 py-1 text-[9.5px] tracking-[-0.01em] @4xl:text-[10.5px]",
                        pill.active
                          ? "bg-[#F5F5F7] font-medium text-[#131315]"
                          : "border border-white/25 bg-white/[0.03] font-normal text-white/85",
                      )}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 @md:gap-3">
                {NOVERA_BENTO_FACES.map((face) => (
                  <div
                    key={face.alt}
                    className="aspect-square overflow-hidden rounded-[14px] bg-neutral-200 @4xl:rounded-[16px]"
                  >
                    <img
                      src={face.src}
                      alt={face.alt}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top-Right Card: Terracotta Orange AI MODEL TRAINER */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex aspect-[1/0.92] flex-col justify-between overflow-hidden rounded-[20px] bg-[#d86a27] p-5 @md:p-6 @4xl:p-7"
            >
              <img
                src={NOVERA_BENTO_IMAGES.modelTrainer}
                alt="AI Portrait Series model trainer profile"
                className="absolute inset-0 h-full w-full object-cover object-center mix-blend-multiply contrast-115"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#b54810]/70 via-transparent to-[#e87932]/35"
              />

              <span className="relative z-10 text-[9.5px] font-medium tracking-[0.04em] text-white/90 uppercase @4xl:text-[10.5px]">
                AI PORTRAIT SERIES
              </span>

              <h3
                className={cn(
                  "relative z-10 text-[1.4rem] leading-[1.06] font-normal tracking-[0.01em] text-white uppercase @md:text-[1.65rem] @4xl:text-[1.95rem]",
                  audiowide.className,
                )}
              >
                AI MODEL
                <br />
                TRAINER
              </h3>
            </motion.div>

            {/* Bottom-Left Cell: Interactive Keyword List + Small Expressive Portrait */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-6 py-2 @lg:aspect-[1/0.92]"
            >
              <div className="flex flex-col items-start">
                {NOVERA_BENTO_WORDS.map((word, idx) => {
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
              </div>

              <div className="size-[74px] self-end overflow-hidden rounded-[14px] bg-[#202024] @md:size-[84px] @4xl:size-[92px] @4xl:rounded-[16px]">
                <img
                  src={NOVERA_BENTO_IMAGES.bottomLeftThumb}
                  alt="Expressive studio portrait thumbnail"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            {/* Bottom-Center Card: Off-White MORPHING OBJECTS */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex aspect-[1/0.92] flex-col justify-between rounded-[20px] bg-[#f4f3f1] p-5 text-[#131315] @md:p-6 @4xl:p-7"
            >
              <span className="text-[9.5px] font-medium tracking-[0.04em] text-[#131315]/85 uppercase @4xl:text-[10.5px]">
                PRODUCT CONCEPTS
              </span>

              <div className="flex items-end justify-between gap-4">
                <h3
                  className={cn(
                    "text-[1.4rem] leading-[1.06] font-normal tracking-[0.01em] text-[#131315] uppercase @md:text-[1.65rem] @4xl:text-[1.95rem]",
                    audiowide.className,
                  )}
                >
                  MORPHING
                  <br />
                  OBJECTS
                </h3>
                <ArrowUpRight
                  className="size-4 shrink-0 text-[#131315] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </div>
            </motion.div>

            {/* Bottom-Right Cell: Centered Small Portrait Thumbnail */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center justify-center py-6 @lg:aspect-[1/0.92]"
            >
              <div className="size-[94px] overflow-hidden rounded-[16px] bg-neutral-200 @md:size-[108px] @4xl:size-[118px] @4xl:rounded-[18px]">
                <img
                  src={NOVERA_BENTO_IMAGES.bottomRightThumb}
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
        id="novera-vision"
        className="relative z-10 overflow-x-clip px-4 pt-12 pb-16 @md:px-8 @md:pt-16 @md:pb-24 @4xl:px-10 @4xl:pt-20 @4xl:pb-28"
      >
        <div className="relative mx-auto w-full max-w-[1440px] py-8 @md:py-12">
          {/* 4 Corner Sparkle Marks */}
          <NoveraSparkleMark className="pointer-events-none absolute top-0 left-0" />
          <NoveraSparkleMark className="pointer-events-none absolute top-0 right-0" />
          <NoveraSparkleMark className="pointer-events-none absolute bottom-0 left-0" />
          <NoveraSparkleMark className="pointer-events-none absolute right-0 bottom-0" />

          <div className="mx-auto w-full max-w-[1080px]">
            {/* Top Floating Photo + Pill Tags */}
            <div className="flex flex-col gap-6 @md:flex-row @md:items-center @md:justify-between">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.92, y: 12 }
                }
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="ml-8 size-[78px] overflow-hidden rounded-[18px] bg-[#2a1a12] @md:ml-[10%] @md:size-[88px] @4xl:size-[96px]"
              >
                <img
                  src={NOVERA_VISION_IMAGES.topSunlit}
                  alt="Warm sunlit architectural interior"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 10 }
                }
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-wrap items-center gap-1.5 @md:pr-[16%]"
              >
                {NOVERA_TOP_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className="rounded-full border border-white/25 bg-white/[0.03] px-3.5 py-1 text-[9.5px] font-normal tracking-[-0.01em] text-white/85 @4xl:text-[10.5px]"
                  >
                    {pill.label}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Giant 4-Line Manifesto Typography with Overlapping Object Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mt-6 @md:mt-8"
            >
              <h2
                className={cn(
                  "text-[clamp(2.2rem,8.4cqi,6.4rem)] leading-[1.03] font-normal tracking-[-0.01em] text-[#F5F5F7] uppercase select-none",
                  audiowide.className,
                )}
              >
                <span className="flex flex-wrap items-center gap-4 @md:gap-7">
                  <span>FOR THE</span>
                  <NoveraCopyrightMark className="size-8 shrink-0 @md:size-10" />
                </span>
                <span className="block">VISIONARIES</span>
                <span className="block">FUELING THE</span>
              </h2>

              {/* Overlapping Floating Center Card */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.9, y: 16 }
                }
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none relative z-20 my-4 size-[118px] overflow-hidden rounded-[20px] bg-[#d8d3c9] shadow-[0_22px_50px_rgba(0,0,0,0.5)] @md:absolute @md:top-[36%] @md:left-[26%] @md:my-0 @md:size-[136px] @4xl:size-[156px]"
              >
                <img
                  src={NOVERA_VISION_IMAGES.centerObject}
                  alt="Tactile woven object in warm natural light"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* Line 4: WAVE. + Inline Editorial Copy + Bottom-Right Orange Card */}
              <div className="relative flex flex-col gap-5 @md:flex-row @md:items-end @md:gap-8">
                <span
                  className={cn(
                    "text-[clamp(2.2rem,8.4cqi,6.4rem)] leading-[1.03] font-normal tracking-[-0.01em] text-[#F5F5F7] uppercase select-none",
                    audiowide.className,
                  )}
                >
                  WAVE.
                </span>

                <p className="max-w-[240px] pb-2 text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:pb-3 @4xl:text-[11px]">
                  Creation isn&apos;t just about making—it&apos;s about
                  transforming possibilities. Join the evolution of AI-powered
                  creativity.
                </p>

                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.9, y: 16 }
                  }
                  whileInView={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="size-[92px] shrink-0 overflow-hidden rounded-[20px] bg-[#d9480f] @md:ml-auto @md:-mb-12 @md:size-[104px] @4xl:size-[116px]"
                >
                  <img
                    src={NOVERA_VISION_IMAGES.bottomOrange}
                    alt="Sculptural glowing amber vessel"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Bottom-Center Avatar Row + Plus Button */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-12 flex items-center justify-center gap-2 @md:mt-16"
            >
              {NOVERA_VISION_AVATARS.map((avatar) => (
                <div
                  key={avatar.alt}
                  className="size-10 overflow-hidden rounded-full border border-white/15 bg-[#202024] @md:size-11"
                >
                  <img
                    src={avatar.src}
                    alt={avatar.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
              <a
                href="#novera-hero"
                aria-label="Join the Novera community"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white/80 transition-colors hover:bg-white/[0.16] hover:text-white @md:size-11"
              >
                <Plus className="size-4" strokeWidth={1.75} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics & Final CTA Section */}
      <section
        id="novera-metrics"
        className="relative z-10 px-4 pt-6 pb-16 @md:px-8 @md:pt-8 @md:pb-24 @4xl:px-10 @4xl:pb-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Row 1: (Creations Launched) | 45K+ | Copy */}
          <div className="border-t border-white/[0.14] py-8 @md:py-10">
            <div className="grid grid-cols-1 gap-5 @lg:grid-cols-12 @lg:items-start @lg:gap-6">
              <div className="@lg:col-span-4">
                <span className="text-[11px] tracking-[-0.01em] text-white/75 @md:text-[12px]">
                  (Creations Launched)
                </span>
              </div>

              <div className="@lg:col-span-4">
                <div
                  className={cn(
                    "text-[clamp(2.4rem,4.6cqi,4.2rem)] leading-none font-normal tracking-[0.01em] text-[#F5F5F7]",
                    audiowide.className,
                  )}
                >
                  <NoveraCountUp target={45} suffix="K+" />
                </div>
              </div>

              <div className="@lg:col-span-4">
                <p className="max-w-[235px] text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:text-[10.5px]">
                  Creativity amplified. Ideas redefined. Welcome to a new era of
                  AI-generated possibilities.
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: (Iterations Explored) | 120M+ | Pill Tags */}
          <div className="border-t border-white/[0.14] py-8 @md:py-10">
            <div className="grid grid-cols-1 gap-5 @lg:grid-cols-12 @lg:items-start @lg:gap-6">
              <div className="@lg:col-span-4">
                <span className="text-[11px] tracking-[-0.01em] text-white/75 @md:text-[12px]">
                  (Iterations Explored)
                </span>
              </div>

              <div className="@lg:col-span-4">
                <div
                  className={cn(
                    "text-[clamp(2.4rem,4.6cqi,4.2rem)] leading-none font-normal tracking-[0.01em] text-[#F5F5F7]",
                    audiowide.className,
                  )}
                >
                  <NoveraCountUp target={120} suffix="M+" delay={0.1} />
                </div>
              </div>

              <div className="flex flex-col gap-2 @lg:col-span-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_TOP_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className="rounded-full border border-white/25 bg-white/[0.03] px-3 py-1 text-[9.5px] font-normal tracking-[-0.01em] text-white/85 @4xl:text-[10.5px]"
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_BOTTOM_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className={cn(
                        "rounded-full px-3 py-1 text-[9.5px] tracking-[-0.01em] @4xl:text-[10.5px]",
                        pill.active
                          ? "bg-[#F5F5F7] font-medium text-[#131315]"
                          : "border border-white/25 bg-white/[0.03] font-normal text-white/85",
                      )}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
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
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start @lg:col-span-4"
            >
              <h3 className="text-[13.5px] font-medium tracking-[-0.02em] text-white/95 @md:text-[15px]">
                Ready to Generate Your Next Big Idea
              </h3>
              <p className="mt-5 max-w-[235px] text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:mt-6 @md:text-[10.5px]">
                Join a growing community of creators redefining what&apos;s
                possible with AI.
              </p>
              <a
                href="#novera-creations"
                className="group mt-6 inline-flex items-center gap-4 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-[11.5px] font-medium tracking-[-0.01em] text-[#131315] transition-all duration-200 hover:bg-white @md:mt-7 @4xl:px-6 @4xl:py-3 @4xl:text-[12.5px]"
              >
                <span>Start Exploring</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.9}
                />
              </a>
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
              viewport={{ once: true, amount: 0.25 }}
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
        id="novera-footer"
        className="relative z-10 px-4 pt-12 pb-10 @md:px-8 @md:pt-16 @md:pb-12 @4xl:px-10"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Top Footer Showcase: Giant NOVERA Wordmark + 2 Editorial Paragraphs */}
          <div className="grid grid-cols-1 gap-8 pb-10 @lg:grid-cols-12 @lg:items-end @md:pb-12">
            <div className="@lg:col-span-7">
              <p className="mb-3 text-[13px] font-medium tracking-[-0.02em] text-white/95 @md:text-[15px]">
                Crafted by Curiosity. Powered by AI.
              </p>
              <div
                aria-label="NOVERA"
                className={cn(
                  "flex w-full items-center justify-between text-[clamp(2.6rem,8.4cqi,7rem)] leading-[0.84] font-normal tracking-[0.01em] uppercase select-none",
                  audiowide.className,
                )}
              >
                <span className="text-[#F5F5F7]">N</span>
                <span className="text-white/[0.13]">O</span>
                <span className="text-white/[0.13]">V</span>
                <span className="text-white/[0.13]">E</span>
                <span className="text-[#F5F5F7]">R</span>
                <span className="text-[#F5F5F7]">A</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 @lg:col-span-5 @lg:pl-12">
              <p className="max-w-[330px] text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:text-[10.5px]">
                Using prompts can spark creativity and innovation. Explore how
                AI can help you create amazing projects and improve your
                workflow.
              </p>
              <p className="max-w-[330px] text-[10px] leading-[1.48] tracking-[-0.01em] text-white/65 @md:text-[10.5px]">
                Whether you&apos;re looking to streamline processes or create
                something entirely new, the potential of AI is at your
                fingertips, ready to help you realize your vision.
              </p>
            </div>
          </div>

          {/* Middle Hairline Nav Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.14] py-4">
            <a
              href="#novera-hero"
              className={cn(
                "text-[13px] tracking-[0.04em] text-white uppercase @md:text-[14px]",
                audiowide.className,
              )}
            >
              NOVERA
            </a>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-5 @md:gap-8"
            >
              {NOVERA_NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[10.5px] font-normal tracking-[-0.01em] text-white/80 transition-colors hover:text-white @md:text-[11px]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Main Footer Body */}
          <div className="grid grid-cols-1 gap-12 py-10 @lg:grid-cols-12 @md:py-12">
            {/* Left Column: Statement + Legal + Pill Cluster */}
            <div className="flex flex-col justify-between gap-14 @lg:col-span-6 @md:gap-20">
              <div>
                <h2 className="text-[1.4rem] leading-[1.04] font-bold tracking-[-0.03em] text-[#F5F5F7] uppercase @md:text-[1.75rem] @4xl:text-[2rem]">
                  GENERATED FOR THE
                  <br />
                  NEXT WAVE OF
                  <br />
                  CREATORS
                </h2>
                <div className="mt-3 flex items-center gap-2.5 text-[9.5px] tracking-[-0.01em] text-white/55 @md:text-[10px]">
                  <a
                    href="#novera-footer"
                    className="transition-colors hover:text-white"
                  >
                    Term And Condition
                  </a>
                  <span aria-hidden="true" className="text-white/30">
                    |
                  </span>
                  <a
                    href="#novera-footer"
                    className="transition-colors hover:text-white"
                  >
                    Privacy and Policy
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_TOP_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className="rounded-full border border-white/25 bg-white/[0.03] px-3 py-1 text-[9.5px] font-normal tracking-[-0.01em] text-white/85 @4xl:text-[10.5px]"
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {NOVERA_BOTTOM_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className={cn(
                        "rounded-full px-3 py-1 text-[9.5px] tracking-[-0.01em] @4xl:text-[10.5px]",
                        pill.active
                          ? "bg-[#F5F5F7] font-medium text-[#131315]"
                          : "border border-white/25 bg-white/[0.03] font-normal text-white/85",
                      )}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Social Icon Circles + Vertical Keyword Stack */}
            <div className="flex flex-col items-start gap-10 @lg:col-span-6 @lg:pl-16 @md:gap-12">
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
                        <NoveraSocialIcon id={socialId} />
                      </button>
                    );
                  },
                )}
              </div>

              <div className="flex flex-col items-start">
                {NOVERA_WORD_STACK.map((word, idx) => {
                  const isActive = idx === activeFooterWordIdx;
                  return (
                    <button
                      key={`footer-${word}-${idx}`}
                      type="button"
                      onMouseEnter={() => setActiveFooterWordIdx(idx)}
                      onClick={() => setActiveFooterWordIdx(idx)}
                      className={cn(
                        "cursor-pointer text-left text-[1.25rem] leading-[1.16] tracking-[-0.03em] transition-colors duration-200 @md:text-[1.5rem] @4xl:text-[1.75rem]",
                        isActive
                          ? "font-medium text-white"
                          : "font-normal text-white/35 hover:text-white/70",
                      )}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Social Links Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.14] pt-5 text-[10px] tracking-[-0.01em]">
            <p className="text-white/55">
              Blending imagination and intelligence. Together, we craft the
              future.
            </p>
            <div className="flex items-center gap-5 text-white/75">
              <a
                href="#novera-footer"
                className="transition-colors hover:text-white"
              >
                Instagram
              </a>
              <a
                href="#novera-footer"
                className="transition-colors hover:text-white"
              >
                Facebook
              </a>
              <a
                href="#novera-footer"
                className="transition-colors hover:text-white"
              >
                Twitter
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const NOVERA_PREVIEW_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <NoveraLandingPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function NoveraTemplateView() {
  return (
    <TemplatePage
      category="AI & Creative Lab"
      tier="Free"
      isNew
      title="Novera"
      description="A bold dark-mode AI creative studio template featuring Audiowide display typography, an overlapping editorial portrait over a giant NOVERA wordmark, interactive keyword stack, and tactile pill controls."
      demoDomain="novera.ai"
      defaultPrimaryColor="#F5F5F7"
      defaultFont={{
        className: inter.className,
        fontFamily: inter.style.fontFamily,
        headingFontFamily: audiowide.style.fontFamily,
      }}
      pages={NOVERA_PREVIEW_PAGES}
      whatYouGet={{
        description:
          "Built with Audiowide display typography, Inter UI copy, responsive container queries, and smooth Motion entrance choreography for AI studios and generative design labs.",
        techStack: [
          { name: "Next.js", version: "15", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
          { name: "Motion", version: "12", iconKey: "motion" },
        ],
        features: [
          "Minimalist dark header with Audiowide NOVERA wordmark, centered links, and 4-bar drawer toggle",
          "Asymmetric hero grid pairing pill badges, overlapping editorial portrait, and interactive keyword stack",
          "Full-width giant NOVERA display wordmark with depth-layered letter contrast",
          "Bottom editorial triad with founder avatar quote, vibrant floral accent card, and Start Exploring pill CTA",
        ],
      }}
      pagesOverview={{
        subtitle:
          "Focused, high-contrast AI studio hero composition built for immediate visual impact.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#novera-hero",
            title: "Header & Editorial AI Hero",
            description:
              "Audiowide wordmark, pill cluster, overlapping motion portrait, interactive word stack, and Start Exploring CTA.",
          },
          {
            id: "home",
            number: "02",
            path: "/#novera-creations",
            title: "AI Creations Showcase",
            description:
              "Five interactive capability rows with aligned uppercase pill tags, square bullet markers, and a synchronized studio preview frame.",
          },
          {
            id: "home",
            number: "03",
            path: "/#novera-bento",
            title: "Bento Showcase Grid",
            description:
              "2x3 asymmetric bento grid combining NOVERA FACES, AI MODEL TRAINER, MORPHING OBJECTS cards, pill cluster, and interactive keyword list.",
          },
          {
            id: "home",
            number: "04",
            path: "/#novera-vision",
            title: "Visionaries Manifesto",
            description:
              "Four-corner sparkle stage with giant Audiowide manifesto statement, overlapping tactile object cards, and community avatar row.",
          },
          {
            id: "home",
            number: "05",
            path: "/#novera-metrics",
            title: "Metrics & CTA Stage",
            description:
              "Animated count-up metrics (45K+ and 120M+), pill cluster, Start Exploring CTA, and warm sunlit feature card.",
          },
          {
            id: "home",
            number: "06",
            path: "/#novera-footer",
            title: "Footer & Brand Navigation",
            description:
              "Display NOVERA wordmark, hairline navigation strip, creator manifesto, social icon circles, and interactive keyword stack.",
          },
        ],
      }}
    />
  );
}
