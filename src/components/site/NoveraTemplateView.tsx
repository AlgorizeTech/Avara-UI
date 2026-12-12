"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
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
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=85",
  tulipAccent:
    "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=85",
};

const NOVERA_NAV_LINKS = [
  { label: "AI Creations", href: "#novera-hero" },
  { label: "Generative Art", href: "#novera-hero" },
  { label: "Design Lab", href: "#novera-hero" },
  { label: "About", href: "#novera-hero" },
  { label: "Community", href: "#novera-hero" },
];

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
                href="#novera-hero"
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
        ],
      }}
    />
  );
}
