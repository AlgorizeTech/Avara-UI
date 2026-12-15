"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowLeft, ArrowRight, Check, Menu, X } from "lucide-react";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
import { inter, plusJakartaSans } from "@/assets/fonts";
import { cn } from "@/lib/utils";

const ORBIQUE_IMAGES = {
  heroBg:
    "https://images.unsplash.com/photo-1768979121229-392fce4957ab?auto=format&fit=crop&w=2400&q=85",
  cardHand:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1497366216548-37526070297c-1796645137230.avif",
  cardPhone:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1581291518633-83b4ebd1d83e-1796645137240.avif",
};

const ORBIQUE_AVATARS = [
  {
    name: "Ana Watson",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    alt: "Ana Watson portrait",
  },
  {
    name: "Tom Hardy",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
    alt: "Tom Hardy portrait",
  },
  {
    name: "Mara Jade",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
    alt: "Mara Jade portrait",
  },
];

const ORBIQUE_NAV_COLUMNS = [
  [
    { label: "Studio", href: "#orbique-studio" },
    { label: "Culture", href: "#orbique-culture" },
    { label: "Craft", href: "#orbique-craft" },
  ],
  [
    { label: "Projects", href: "#orbique-projects" },
    { label: "Journal", href: "#orbique-journal" },
    { label: "Notes", href: "#orbique-notes" },
  ],
  [
    { label: "Connect", href: "#orbique-connect" },
    { label: "Guide", href: "#orbique-guide" },
  ],
];

const ORBIQUE_INNER = "mx-auto w-full";

function OrbiqueHeroPreview({
  theme: _theme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredAvatarIdx, setHoveredAvatarIdx] = useState<number | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className={cn(
        "@container w-full overflow-hidden bg-white select-none",
        inter.className,
      )}
    >
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#070709] text-white">
        {/* Background atmospheric curved metallic ribbon */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src={ORBIQUE_IMAGES.heroBg}
          alt=""
          className="h-[78%] w-full object-cover object-center opacity-70 scale-105"
        />
        {/* Iridescent warm-amber & steel-blue specular tint */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 42% at 62% 28%, rgba(214, 152, 92, 0.22) 0%, rgba(110, 148, 196, 0.14) 45%, transparent 78%), radial-gradient(45% 36% at 24% 34%, rgba(120, 152, 190, 0.16) 0%, transparent 72%)",
          }}
        />
        {/* Deep vertical fade into #070709 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-[#070709]/45 to-[#070709]" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#070709] via-[#070709]/95 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex min-h-[580px] @md:min-h-[600px] @4xl:min-h-[660px] w-full flex-col px-5 @sm:px-8 @2xl:px-8 @4xl:px-14 pt-6 @md:pt-8 pb-8 @md:pb-12">
        <div className={cn("flex flex-1 flex-col justify-between", ORBIQUE_INNER)}>
        {/* Top Navigation Bar */}
        <header className="flex items-start justify-between gap-4">
          <motion.a
            href="#orbique-studio"
            initial={
              prefersReducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -24 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "inline-block text-[15px] @md:text-[17px] font-semibold tracking-[-0.025em] text-white transition-opacity hover:opacity-85",
              plusJakartaSans.className,
            )}
          >
            Orbique
          </motion.a>

          <div className="flex items-start gap-5 @2xl:gap-6 @4xl:gap-12 @5xl:gap-14">
            {/* Desktop & Tablet 3-column stacked nav */}
            <nav
              aria-label="Primary"
              className="hidden @2xl:grid grid-cols-3 gap-x-5 @4xl:gap-x-12 text-[10px] @4xl:text-[11px] leading-[1.65]"
            >
              {ORBIQUE_NAV_COLUMNS.map((col, colIdx) => (
                <ul key={colIdx} className="space-y-0.5 overflow-hidden">
                  {col.map((item, itemIdx) => {
                    const order = colIdx * 3 + itemIdx;
                    return (
                      <motion.li
                        key={item.label}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 14 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.42,
                          delay: prefersReducedMotion ? 0 : 0.08 + order * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <a
                          href={item.href}
                          className="inline-block text-white/75 transition-colors hover:text-white"
                        >
                          {item.label}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              ))}
            </nav>

            {/* Right CTA Button + Mobile Menu Trigger */}
            <div className="flex items-center gap-2.5">
              <motion.a
                href="#orbique-connect"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 24 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.55,
                  delay: prefersReducedMotion ? 0 : 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group inline-flex items-center gap-3 rounded-[3px] bg-[var(--primary,#ffffff)] pl-3.5 pr-1.5 py-1.5 text-[11px] font-medium tracking-[-0.01em] text-[#09090b] shadow-sm transition-all hover:opacity-90"
              >
                <span>Let&apos;s Talk</span>
                <span className="flex size-6 items-center justify-center rounded-[2px] bg-[#111114] text-[var(--primary,#ffffff)] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="size-3" strokeWidth={2} />
                </span>
              </motion.a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="flex size-9 items-center justify-center rounded-[3px] border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 @2xl:hidden cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, rotate: -90, scale: 0.8 }
                      }
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, rotate: 90, scale: 0.8 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center justify-center"
                    >
                      <X className="size-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, rotate: 90, scale: 0.8 }
                      }
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, rotate: -90, scale: 0.8 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center justify-center"
                    >
                      <Menu className="size-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </header>

        {/* Mobile / MD Smooth Animated Nav Drawer */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={
                prefersReducedMotion
                  ? { opacity: 1, height: "auto" }
                  : { opacity: 0, height: 0, y: -6 }
              }
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, height: 0 }
                  : { opacity: 0, height: 0, y: -6 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="@2xl:hidden overflow-hidden"
            >
              <div className="mt-4 grid grid-cols-3 gap-4 rounded-[4px] border border-white/10 bg-[#0d0d10]/95 p-4 text-[12px] backdrop-blur-md">
                {ORBIQUE_NAV_COLUMNS.map((col, colIdx) => (
                  <ul key={colIdx} className="space-y-1.5 overflow-hidden">
                    {col.map((item, itemIdx) => {
                      const order = colIdx * 3 + itemIdx;
                      return (
                        <motion.li
                          key={item.label}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1, x: 0 }
                              : { opacity: 0, x: 18 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0, x: 0 }
                              : { opacity: 0, x: 12 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.36,
                            delay: prefersReducedMotion ? 0 : 0.08 + order * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <a
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="inline-block text-white/75 transition-colors hover:text-white"
                          >
                            {item.label}
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Bottom Hero Cluster */}
        <div className="mt-20 @md:mt-24 @4xl:mt-36 space-y-6 @md:space-y-7">
          {/* Social Proof & Location Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-visible">
              {/* Avatar Stack with Name-Only Tooltip (enters from Left) */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -24 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.52,
                  delay: prefersReducedMotion ? 0 : 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center"
              >
                {ORBIQUE_AVATARS.map((avatar, idx) => {
                  const isHovered = hoveredAvatarIdx === idx;
                  return (
                    <div
                      key={avatar.src}
                      onMouseEnter={() => setHoveredAvatarIdx(idx)}
                      onMouseLeave={() => setHoveredAvatarIdx(null)}
                      className={cn(
                        "relative transition-transform duration-200",
                        idx > 0 && "-ml-2",
                        isHovered ? "z-20 -translate-y-0.5 scale-110" : "z-10",
                      )}
                    >
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 5, scale: 0.92 }
                            }
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 4, scale: 0.92 }
                            }
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.18,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#121216] px-2.5 py-1 text-[10px] font-medium text-white shadow-lg"
                          >
                            {avatar.name}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <img
                        src={avatar.src}
                        alt={avatar.alt}
                        className="size-7 @md:size-8 rounded-full object-cover grayscale contrast-125 ring-[1.5px] ring-[#070709] cursor-pointer"
                      />
                    </div>
                  );
                })}
              </motion.div>

              {/* Social Proof Text (enters from Right) */}
              <motion.p
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 24 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.52,
                  delay: prefersReducedMotion ? 0 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[10.5px] @md:text-[11px] leading-[1.35] text-white/70"
              >
                Backed by visionary founders
                <br />
                shaping modern digital craft.
              </motion.p>
            </div>

            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 24 }
              }
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                delay: prefersReducedMotion ? 0 : 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[11px] @md:text-[11.5px] font-normal tracking-[0.02em] text-white/80"
            >
              LDN - 2026
            </motion.span>
          </div>

          {/* Headline + Dual Visual Showcase Cards */}
          <div className="flex flex-col @2xl:flex-row @2xl:items-end justify-between gap-6 @4xl:gap-10">
            {/* Left Typography */}
            <div className="max-w-[560px]">
              <h1
                className={cn(
                  "overflow-x-hidden pb-[0.12em] text-[30px] @sm:text-[32px] @2xl:text-[30px] @4xl:text-[46px] font-medium leading-[1.12] tracking-[-0.03em] text-white",
                  plusJakartaSans.className,
                )}
              >
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -28 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.58,
                    delay: prefersReducedMotion ? 0 : 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  Shaping Future Brands
                </motion.span>
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -28 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.58,
                    delay: prefersReducedMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  Through Pure Design.
                </motion.span>
              </h1>

              <p className="mt-5 @md:mt-6 max-w-[430px] overflow-hidden text-[11.5px] @2xl:text-[10.5px] @4xl:text-[12.5px] leading-[1.6] text-white/50">
                {[
                  "From visual identity and interactive products to motion systems",
                  "and digital launches, we craft cohesive experiences that turn",
                  "curiosity into lasting customer loyalty.",
                ].map((line, idx) => (
                  <motion.span
                    key={line}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 16 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.48,
                      delay: prefersReducedMotion ? 0 : 0.34 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline @4xl:block"
                  >
                    {line}{" "}
                  </motion.span>
                ))}
              </p>
            </div>

            {/* Right Two Square/Landscape Preview Cards */}
            <div className="grid w-full @sm:max-w-[420px] @2xl:w-[235px] @4xl:w-[360px] @5xl:w-[400px] shrink-0 grid-cols-2 gap-2.5 @4xl:gap-3">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: "45vw" }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.72,
                  delay: prefersReducedMotion ? 0 : 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative aspect-[1.08/1] overflow-hidden rounded-[2px] bg-[#e9e9eb]"
              >
                <img
                  src={ORBIQUE_IMAGES.cardHand}
                  alt="Minimalist brand identity card held in hand"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: "45vw" }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.72,
                  delay: prefersReducedMotion ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative aspect-[1.08/1] overflow-hidden rounded-[2px] bg-[#d9dade]"
              >
                <img
                  src={ORBIQUE_IMAGES.cardPhone}
                  alt="Closeup of mobile digital product interface"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </motion.div>
            </div>
          </div>
        </div>
        </div>
      </div>
      </section>

      {/* Trusted By Infinite Right-to-Left Marquee + Dark-to-White Fade */}
      <OrbiqueTrustedByMarquee />

      {/* About Orbique + 4-Card Bento Metrics Section */}
      <OrbiqueAboutSection />

      {/* Featured Case Studies Infinite Right-to-Left Marquee Section */}
      <OrbiqueCaseStudiesSection />

      {/* Capabilities Interactive Showcase Section */}
      <OrbiqueCapabilitiesSection />

      {/* Client Testimonials Interactive Switcher Section */}
      <OrbiqueTestimonialsSection />

      {/* Partnership Models / Pricing Tiers Section */}
      <OrbiqueEngagementSection />

      {/* Dark Atmospheric Footer */}
      <OrbiqueFooter />
    </div>
  );
}

interface OrbiqueBrandLogo {
  id: string;
  label: string;
  render: () => React.ReactNode;
}

const ORBIQUE_TRUSTED_BRANDS: OrbiqueBrandLogo[] = [
  {
    id: "github",
    label: "GitHub",
    render: () => (
      <span className="inline-flex items-center gap-3">
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 shrink-0" aria-hidden>
          <path d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.163 6.837 9.488.5.087.688-.213.688-.475 0-.238-.013-1.025-.013-1.863-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.513 2.337 1.088 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.42 9.42 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.338 4.688-4.563 4.938.363.312.675.912.675 1.85 0 1.337-.012 2.412-.012 2.75 0 .262.187.575.687.475A10.013 10.013 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
        </svg>
        <span className="text-[22px] font-semibold tracking-[-0.03em]">GitHub</span>
      </span>
    ),
  },
  {
    id: "hellosign",
    label: "HELLOSIGN",
    render: () => (
      <span className="inline-flex items-center gap-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="size-6 shrink-0" aria-hidden>
          <path d="M4.5 5.5h15L12 17.5 4.5 5.5Z" />
          <path d="M5 20h14" strokeLinecap="round" />
        </svg>
        <span className="text-[17px] font-semibold tracking-[0.22em]">HELLOSIGN</span>
      </span>
    ),
  },
  {
    id: "monzo",
    label: "monzo",
    render: () => (
      <span className="inline-flex items-center gap-3">
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 shrink-0" aria-hidden>
          <path d="M3 6.5 7.5 3 12 7.5 16.5 3 21 6.5V17.5L16.5 21 16.5 11.2 12 15.6 7.5 11.2V21L3 17.5V6.5Z" />
        </svg>
        <span className="text-[22px] font-bold tracking-[-0.03em]">monzo</span>
      </span>
    ),
  },
  {
    id: "maze",
    label: "maze",
    render: () => (
      <span className="inline-flex items-center gap-3">
        <svg viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-8 shrink-0" aria-hidden>
          <path d="M2.5 15.5 7.8 5.5l4.2 6.8 4.4-7.3 5.2 10.5c1.2 1.8 3.6 1.5 4.2-.6" />
        </svg>
        <span className="text-[22px] font-semibold tracking-[-0.025em]">maze</span>
      </span>
    ),
  },
  {
    id: "notion",
    label: "Notion",
    render: () => (
      <span className="inline-flex items-center gap-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-7 shrink-0" aria-hidden>
          <path d="M5 5.5 15.5 4l3.5 2.2v12.3L8 20l-3-2V5.5Z" strokeLinejoin="round" />
          <path d="M8.5 8.5v7M8.5 8.5l5.5 6.5v-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-[21px] font-semibold tracking-[-0.02em]">Notion</span>
      </span>
    ),
  },
  {
    id: "mailchimp",
    label: "mailchimp",
    render: () => (
      <span className="inline-flex items-center gap-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-7 shrink-0" aria-hidden>
          <circle cx="12" cy="13" r="6.5" />
          <circle cx="5.5" cy="12" r="1.8" />
          <circle cx="18.5" cy="12" r="1.8" />
          <path d="M9.5 7.2c1.5-1.7 4.2-2.2 6-1" strokeLinecap="round" />
          <circle cx="10.2" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
          <path d="M10 15c1.2.9 2.8.9 4 0" strokeLinecap="round" />
        </svg>
        <span className="text-[21px] font-semibold tracking-[-0.025em]">mailchimp</span>
      </span>
    ),
  },
];

function OrbiqueSectionTransition({
  direction,
  className,
}: {
  direction: "dark-to-white" | "white-to-dark";
  className?: string;
}) {
  const isDarkToWhite = direction === "dark-to-white";

  return (
    <div
      aria-hidden
      className={cn(
        "relative w-full overflow-hidden bg-white",
        isDarkToWhite && "-scale-y-100",
        className ?? "h-52 @md:h-64",
      )}
    >
      <svg
        viewBox="0 0 1000 260"
        preserveAspectRatio="none"
        className="absolute -left-12 -right-12 top-0 -bottom-24 h-[calc(100%+96px)] w-[calc(100%+96px)] blur-[38px] @md:blur-[48px]"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 38%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 38%, black 100%)",
        }}
      >
        <path
          d="M 0,125 Q 85,60 210,60 L 790,60 Q 915,60 1000,125 L 1000,260 L 0,260 Z"
          fill="#070709"
        />
      </svg>
    </div>
  );
}

function OrbiqueTrustedByMarquee() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-label="Trusted by partners"
      className="relative w-full overflow-hidden bg-[#070709]"
    >
      <style>{`
        @keyframes orbique-marquee-rtl {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes orbique-marquee-ltr {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        .orbique-marquee-track {
          animation: orbique-marquee-rtl 65s linear infinite;
          will-change: transform;
        }
        .orbique-marquee-track-card-rtl {
          animation: orbique-marquee-rtl 36s linear infinite;
          will-change: transform;
        }
        .orbique-marquee-track-card-ltr {
          animation: orbique-marquee-ltr 38s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .orbique-marquee-track,
          .orbique-marquee-track-card-rtl,
          .orbique-marquee-track-card-ltr {
            animation: none;
          }
        }
      `}</style>

      {/* Top Dark Zone with Centered Label & Infinite Logos */}
      <div className="relative z-10 pt-14 @md:pt-20 pb-4 @md:pb-6">
        <motion.p
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: -18 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-center text-[11px] @md:text-[12px] font-normal tracking-[0.01em] text-white/75"
        >
          Trusted by
        </motion.p>

        {/* Infinite Seamless Right-to-Left Marquee */}
        <div
          className="relative mt-7 @md:mt-9 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div className="orbique-marquee-track flex w-max items-center">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex shrink-0 items-center gap-16 @md:gap-24 pr-16 @md:pr-24"
              >
                {ORBIQUE_TRUSTED_BRANDS.map((brand) => (
                  <div
                    key={`${copyIdx}-${brand.id}`}
                    className="flex shrink-0 items-center text-white/40 transition-colors duration-300 hover:text-white/70"
                  >
                    {brand.render()}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tall Rounded Dark-to-White Arch Transition */}
      <OrbiqueSectionTransition direction="dark-to-white" />
    </section>
  );
}

const ORBIQUE_ABOUT_GALLERY = [
  {
    src: ORBIQUE_IMAGES.cardHand,
    alt: "Minimalist studio identity card",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1517336714731-489689fd1ca8-1796645137235.avif",
    alt: "Minimalist studio laptop and workspace",
  },
  {
    src: ORBIQUE_IMAGES.cardPhone,
    alt: "Mobile product experience mockup",
  },
];

const ORBIQUE_ABOUT_PORTRAITS = [
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_280,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    alt: "Ana Watson portrait",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_280,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
    alt: "Tom Hardy portrait",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_280,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
    alt: "Mara Jade portrait",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_280,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
    alt: "Leo Silva portrait",
  },
];

const ORBIQUE_AWARD_BADGES = [
  { top: "DESIGN", title: "HONOREE", sub: "2025" },
  { top: "STUDIO", title: "AWARD", sub: "2026" },
  { top: "CRAFT", title: "PICK", sub: "2026" },
];

function OrbiqueCountUp({
  target,
  prefix = "",
  suffix = "",
  formatThousands = false,
  duration = 1400,
  trigger,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  formatThousands?: boolean;
  duration?: number;
  trigger?: boolean;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);
  const hasAnimatedRef = useRef(false);
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    if (trigger !== undefined) {
      if (trigger) {
        startAnimation();
      } else {
        hasAnimatedRef.current = false;
        setValue(0);
      }
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    const el = spanRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [duration, prefersReducedMotion, target, trigger]);

  const formatted = formatThousands ? value.toLocaleString("en-US") : value;

  return (
    <span ref={spanRef} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

function OrbiqueScrollRevealWord({
  word,
  range,
  progress,
  reducedMotion,
  fromColor = "#8e8e93",
  toColor = "#0b0b0e",
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  reducedMotion: boolean;
  fromColor?: string;
  toColor?: string;
}) {
  const color = useTransform(progress, range, [fromColor, toColor]);

  return (
    <motion.span style={{ color: reducedMotion ? toColor : color }}>
      {word}
    </motion.span>
  );
}

const ORBIQUE_ABOUT_LINES = [
  "We partner with ambitious creators,",
  "emerging startups, and digital leaders to",
  "build memorable brand systems through",
  "sharp thinking, expressive visuals, and",
  "seamless delivery.",
];

const ORBIQUE_CASE_STATEMENT_LINES = [
  "Selected digital flagships,",
  "brand identities, and interactive",
  "systems built for lasting impact.",
];

function OrbiqueScrollRevealHeading({
  lines = ORBIQUE_ABOUT_LINES,
  fromColor = "#8e8e93",
  toColor = "#0b0b0e",
  indentFirstLine = true,
  className,
}: {
  lines?: string[];
  fromColor?: string;
  toColor?: string;
  indentFirstLine?: boolean;
  className?: string;
} = {}) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const scrollProgress = useMotionValue(prefersReducedMotion ? 1 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      scrollProgress.set(1);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const updateProgress = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.88;
      const totalDistance = vh * 0.45 + rect.height;
      const raw = (startY - rect.top) / Math.max(totalDistance, 1);
      scrollProgress.set(Math.min(1, Math.max(0, raw)));
    };

    updateProgress();

    // Listen to window and any scrollable ancestor (e.g. fullscreen preview modal)
    const scrollTargets: Array<Window | HTMLElement> = [window];
    let parent = el.parentElement;
    while (parent) {
      const style = window.getComputedStyle(parent);
      if (/(auto|scroll)/.test(style.overflowY)) {
        scrollTargets.push(parent);
      }
      parent = parent.parentElement;
    }

    scrollTargets.forEach((target) =>
      target.addEventListener("scroll", updateProgress, { passive: true }),
    );
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      scrollTargets.forEach((target) =>
        target.removeEventListener("scroll", updateProgress),
      );
      window.removeEventListener("resize", updateProgress);
    };
  }, [prefersReducedMotion, scrollProgress]);

  const allWords = lines.flatMap((line) => line.split(" "));
  const totalWords = allWords.length;
  let runningWordIdx = 0;

  return (
    <h2
      ref={containerRef}
      className={cn(
        "overflow-hidden text-[20px] @sm:text-[22px] @2xl:text-[23px] @4xl:text-[35px] font-medium leading-[1.2] tracking-[-0.025em]",
        plusJakartaSans.className,
        className,
      )}
    >
      {lines.map((line, lineIdx) => {
        const lineWords = line.split(" ");
        return (
          <motion.span
            key={line}
            initial={
              prefersReducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 28 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.52,
              delay: prefersReducedMotion ? 0 : lineIdx * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "inline @4xl:block",
              indentFirstLine &&
                lineIdx === 0 &&
                "pl-10 @md:pl-16 @4xl:pl-0 @4xl:indent-16",
            )}
          >
            {lineWords.map((word, wIdx) => {
              const wordIdx = runningWordIdx++;
              const start = wordIdx / totalWords;
              const end = Math.min(1, (wordIdx + 1) / totalWords);
              return (
                <React.Fragment key={`${wordIdx}-${word}`}>
                  <OrbiqueScrollRevealWord
                    word={word}
                    range={[start, end]}
                    progress={scrollProgress}
                    reducedMotion={prefersReducedMotion}
                    fromColor={fromColor}
                    toColor={toColor}
                  />
                  {wIdx < lineWords.length - 1 ? " " : ""}
                </React.Fragment>
              );
            })}
            {lineIdx < lines.length - 1 ? " " : ""}
          </motion.span>
        );
      })}
    </h2>
  );
}

function OrbiqueAboutSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const cardsContainerRef = useRef<HTMLDivElement | null>(null);
  const cardsScrollProgress = useMotionValue(prefersReducedMotion ? 1 : 0);
  const [arrivedCards, setArrivedCards] = useState<[boolean, boolean, boolean, boolean]>(
    prefersReducedMotion
      ? [true, true, true, true]
      : [false, false, false, false],
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      cardsScrollProgress.set(1);
      setArrivedCards([true, true, true, true]);
      return;
    }

    const el = cardsContainerRef.current;
    if (!el) return;

    const updateProgress = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 1.48;
      const endY = vh * 0.94;
      const raw = (startY - rect.top) / Math.max(startY - endY, 1);
      const clamped = Math.min(1, Math.max(0, raw));
      cardsScrollProgress.set(clamped);

      const nextArrived: [boolean, boolean, boolean, boolean] = [
        clamped >= 0.95,
        clamped >= 0.88,
        clamped >= 0.81,
        clamped >= 0.74,
      ];
      setArrivedCards((prev) =>
        prev[0] === nextArrived[0] &&
        prev[1] === nextArrived[1] &&
        prev[2] === nextArrived[2] &&
        prev[3] === nextArrived[3]
          ? prev
          : nextArrived,
      );
    };

    updateProgress();

    const scrollTargets: Array<Window | HTMLElement> = [window];
    let parent = el.parentElement;
    while (parent) {
      const style = window.getComputedStyle(parent);
      if (/(auto|scroll)/.test(style.overflowY)) {
        scrollTargets.push(parent);
      }
      parent = parent.parentElement;
    }

    scrollTargets.forEach((target) =>
      target.addEventListener("scroll", updateProgress, { passive: true }),
    );
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      scrollTargets.forEach((target) =>
        target.removeEventListener("scroll", updateProgress),
      );
      window.removeEventListener("resize", updateProgress);
    };
  }, [cardsScrollProgress, prefersReducedMotion]);

  const card4X = useTransform(cardsScrollProgress, [0, 0.76], ["-45vw", "0vw"]);
  const card4Opacity = useTransform(cardsScrollProgress, [0, 0.14, 0.76], [0, 1, 1]);

  const card3X = useTransform(cardsScrollProgress, [0.07, 0.83], ["-45vw", "0vw"]);
  const card3Opacity = useTransform(cardsScrollProgress, [0.07, 0.21, 0.83], [0, 1, 1]);

  const card2X = useTransform(cardsScrollProgress, [0.14, 0.9], ["-45vw", "0vw"]);
  const card2Opacity = useTransform(cardsScrollProgress, [0.14, 0.28, 0.9], [0, 1, 1]);

  const card1X = useTransform(cardsScrollProgress, [0.21, 0.97], ["-45vw", "0vw"]);
  const card1Opacity = useTransform(cardsScrollProgress, [0.21, 0.35, 0.97], [0, 1, 1]);

  return (
    <section
      id="orbique-studio"
      aria-label="About Orbique"
      className="w-full overflow-hidden bg-white text-[#0b0b0e] px-5 @sm:px-8 @2xl:px-8 @4xl:px-14 pt-10 @md:pt-14 pb-16 @md:pb-24"
    >
      <div className={ORBIQUE_INNER}>
      {/* Top Two-Column Editorial Intro */}
      <div className="grid grid-cols-1 @2xl:grid-cols-12 gap-6 @4xl:gap-10">
        <div className="@2xl:col-span-4">
          <motion.span
            initial={
              prefersReducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -24 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.52,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block text-[11px] @md:text-[12px] font-normal tracking-[0.01em] text-[#71717a]"
          >
            About Orbique
          </motion.span>
        </div>

        <div className="@2xl:col-span-8">
          <OrbiqueScrollRevealHeading />

          <div className="mt-8 @md:mt-10 grid grid-cols-1 @2xl:grid-cols-2 gap-5 @4xl:gap-10 text-[10.5px] @2xl:text-[10px] @4xl:text-[11.5px] leading-[1.6] text-[#71717a]">
            <p className="overflow-hidden">
              {[
                "Every engagement blends identity, interface design,",
                "motion, and growth into a unified digital foundation—",
                "helping modern teams stand out faster, connect with",
                "core users, and turn moments into measurable momentum.",
              ].map((line, idx) => (
                <motion.span
                  key={line}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline @4xl:block"
                >
                  {line}{idx < 3 ? " " : ""}
                </motion.span>
              ))}
            </p>
            <p className="overflow-hidden">
              {[
                "We align creative direction, interactive engineering,",
                "storytelling, and insights into one agile studio",
                "workflow—giving brands clarity to ship boldly, inspire",
                "loyal communities, and sustain long-term impact.",
              ].map((line, idx) => (
                <motion.span
                  key={line}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : 0.4 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline @4xl:block"
                >
                  {line}{idx < 3 ? " " : ""}
                </motion.span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Alternating Bento Stat Cards (Staggered Scroll-linked Left Slide) */}
      <div
        ref={cardsContainerRef}
        className="mt-12 @md:mt-16 grid grid-cols-1 @2xl:grid-cols-4 gap-2.5 @4xl:gap-4"
      >
        {/* Card 1: Light — 140+ (Infinite RTL Gallery Marquee) */}
        <motion.article
          style={
            prefersReducedMotion ? undefined : { x: card1X, opacity: card1Opacity }
          }
          className="flex min-h-[260px] @2xl:min-h-[205px] @4xl:min-h-[275px] flex-col justify-between overflow-hidden bg-[#f4f4f6] p-5 @2xl:p-3.5 @4xl:p-6"
        >
          <div className="-mx-5 @2xl:-mx-3.5 @4xl:-mx-6 overflow-hidden">
            <div className="orbique-marquee-track-card-rtl flex w-max items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex shrink-0 items-center gap-2 pr-2"
                >
                  {ORBIQUE_ABOUT_GALLERY.map((item) => (
                    <div
                      key={`${copyIdx}-${item.src}`}
                      className="w-[88px] @2xl:w-[70px] @4xl:w-[88px] shrink-0 aspect-[1.15/1] overflow-hidden bg-[#e5e5e7]"
                    >
                      <img
                        src={item.src}
                        alt={copyIdx === 0 ? item.alt : ""}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 @2xl:mt-5 @4xl:mt-8">
            <div
              className={cn(
                "text-[34px] @2xl:text-[25px] @4xl:text-[38px] font-medium leading-none tracking-[-0.03em] text-[#0b0b0e]",
                plusJakartaSans.className,
              )}
            >
              <OrbiqueCountUp target={140} suffix="+" trigger={arrivedCards[0]} />
            </div>
            <p className="mt-3 @2xl:mt-2 @4xl:mt-3 text-[10.5px] @2xl:text-[9.5px] @4xl:text-[11px] leading-[1.45] text-[#71717a]">
              Launches shipped across
              <br />
              identity, web, and product.
            </p>
          </div>
        </motion.article>

        {/* Card 2: Dark â€” 40+ */}
        <motion.article
          style={
            prefersReducedMotion ? undefined : { x: card2X, opacity: card2Opacity }
          }
          className="relative flex min-h-[260px] @2xl:min-h-[205px] @4xl:min-h-[275px] flex-col justify-between overflow-hidden bg-[#08080a] p-5 @2xl:p-3.5 @4xl:p-6 text-white"
        >
          <img
            src={ORBIQUE_IMAGES.heroBg}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-[#08080a]/90"
          />

          {/* Top Staggered Brand Logos (Infinite RTL + LTR Marquees) */}
          <div className="relative z-10 -mx-5 @2xl:-mx-3.5 @4xl:-mx-6 space-y-3 @2xl:space-y-2 @4xl:space-y-3 pt-1 overflow-hidden">
            <div className="orbique-marquee-track-card-rtl flex w-max items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={`r1-${copyIdx}`}
                  aria-hidden={copyIdx === 1}
                  className="flex shrink-0 items-center gap-6 pr-6 text-white/75"
                >
                  {ORBIQUE_TRUSTED_BRANDS.slice(3, 6).map((brand) => (
                    <div
                      key={`row1-${copyIdx}-${brand.id}`}
                      className="shrink-0 scale-[0.72] @2xl:scale-[0.62] @4xl:scale-[0.72] origin-left"
                    >
                      {brand.render()}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="orbique-marquee-track-card-ltr flex w-max items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={`r2-${copyIdx}`}
                  aria-hidden={copyIdx === 1}
                  className="flex shrink-0 items-center gap-6 pr-6 text-white/75"
                >
                  {ORBIQUE_TRUSTED_BRANDS.slice(0, 4).map((brand) => (
                    <div
                      key={`row2-${copyIdx}-${brand.id}`}
                      className="shrink-0 scale-[0.72] @2xl:scale-[0.62] @4xl:scale-[0.72] origin-left"
                    >
                      {brand.render()}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-8 @2xl:mt-5 @4xl:mt-8">
            <div
              className={cn(
                "text-[34px] @2xl:text-[25px] @4xl:text-[38px] font-medium leading-none tracking-[-0.03em] text-white",
                plusJakartaSans.className,
              )}
            >
              <OrbiqueCountUp target={50} suffix="+" trigger={arrivedCards[1]} />
            </div>
            <p className="mt-3 @2xl:mt-2 @4xl:mt-3 text-[10.5px] @2xl:text-[9.5px] @4xl:text-[11px] leading-[1.45] text-white/60">
              Digital brands crafted
              <br />
              from concept to release.
            </p>
          </div>
        </motion.article>

        {/* Card 3: Light — 99% (Infinite LTR Portraits Marquee) */}
        <motion.article
          style={
            prefersReducedMotion ? undefined : { x: card3X, opacity: card3Opacity }
          }
          className="flex min-h-[260px] @2xl:min-h-[205px] @4xl:min-h-[275px] flex-col justify-between overflow-hidden bg-[#f4f4f6] p-5 @2xl:p-3.5 @4xl:p-6"
        >
          <div className="-mx-5 @2xl:-mx-3.5 @4xl:-mx-6 overflow-hidden">
            <div className="orbique-marquee-track-card-ltr flex w-max items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex shrink-0 items-center gap-1.5 pr-1.5"
                >
                  {ORBIQUE_ABOUT_PORTRAITS.map((person) => (
                    <div
                      key={`${copyIdx}-${person.src}`}
                      className="w-[64px] @2xl:w-[54px] @4xl:w-[64px] shrink-0 aspect-[0.88/1] overflow-hidden bg-[#e4e4e7]"
                    >
                      <img
                        src={person.src}
                        alt={copyIdx === 0 ? person.alt : ""}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 @2xl:mt-5 @4xl:mt-8">
            <div
              className={cn(
                "text-[34px] @2xl:text-[25px] @4xl:text-[38px] font-medium leading-none tracking-[-0.03em] text-[#0b0b0e]",
                plusJakartaSans.className,
              )}
            >
              <OrbiqueCountUp target={99} suffix="%" trigger={arrivedCards[2]} />
            </div>
            <p className="mt-3 @2xl:mt-2 @4xl:mt-3 text-[10.5px] @2xl:text-[9.5px] @4xl:text-[11px] leading-[1.45] text-[#71717a]">
              Partner retention across
              <br />
              multi-quarter retainers.
            </p>
          </div>
        </motion.article>

        {/* Card 4: Dark â€” 15M+ */}
        <motion.article
          style={
            prefersReducedMotion ? undefined : { x: card4X, opacity: card4Opacity }
          }
          className="relative flex min-h-[260px] @2xl:min-h-[205px] @4xl:min-h-[275px] flex-col justify-between overflow-hidden bg-[#08080a] p-5 @2xl:p-3.5 @4xl:p-6 text-white"
        >
          <img
            src={ORBIQUE_IMAGES.heroBg}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-35"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-[#08080a]/90"
          />

          {/* Top Laurel Award Badges (Infinite RTL Marquee) */}
          <div className="relative z-10 -mx-5 @2xl:-mx-3.5 @4xl:-mx-6 overflow-hidden pt-1">
            <div className="orbique-marquee-track-card-rtl flex w-max items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex shrink-0 items-center gap-3 pr-3"
                >
                  {ORBIQUE_AWARD_BADGES.map((badge) => (
                    <div
                      key={`${copyIdx}-${badge.title}`}
                      className="relative flex h-16 w-[86px] @2xl:h-12 @2xl:w-[70px] @4xl:h-16 @4xl:w-[86px] shrink-0 flex-col items-center justify-center text-center text-white/80"
                    >
                      <svg
                        viewBox="0 0 80 64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                        aria-hidden
                      >
                        <path d="M18 50C9 42 8 24 18 14M62 50C71 42 72 24 62 14" strokeLinecap="round" />
                        <path d="M23 54C16 49 14 40 16 32M57 54C64 49 66 40 64 32" strokeLinecap="round" strokeDasharray="2 3" />
                      </svg>
                      <span className="text-[6px] tracking-[0.16em] text-white/60">
                        {badge.top}
                      </span>
                      <span className="mt-0.5 text-[8px] font-semibold tracking-[0.06em] text-white">
                        {badge.title}
                      </span>
                      <span className="mt-0.5 text-[6px] tracking-[0.12em] text-white/60">
                        {badge.sub}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-8 @2xl:mt-5 @4xl:mt-8">
            <div
              className={cn(
                "text-[34px] @2xl:text-[25px] @4xl:text-[38px] font-medium leading-none tracking-[-0.03em] text-white",
                plusJakartaSans.className,
              )}
            >
              <OrbiqueCountUp target={20} suffix="M+" trigger={arrivedCards[3]} />
            </div>
            <p className="mt-3 @2xl:mt-2 @4xl:mt-3 text-[10.5px] @2xl:text-[9.5px] @4xl:text-[11px] leading-[1.45] text-white/60">
              Organic views driven
              <br />
              across client campaigns.
            </p>
          </div>
        </motion.article>
      </div>
      </div>
    </section>
  );
}

const ORBIQUE_CASE_STUDIES = [
  {
    id: "aether",
    title: "Aether - Ambient Wrist Interface",
    description:
      "Designed a calm glanceable OS and tactile micro-interactions that turn daily biometric signals into clear actions.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1486746290722-483e8f1e44d2-1796645137224.avif",
    alt: "Aether smart wearable wrist interface",
  },
  {
    id: "sora",
    title: "Sora - Tactile Brand Artifact",
    description:
      "Combined translucent physical packaging with precision typographic rules to unify every customer touchpoint.",
    image: ORBIQUE_IMAGES.cardHand,
    alt: "Sora minimal translucent brand card held in hand",
  },
  {
    id: "kinetik",
    title: "Kinetik - Visual Creator Hub",
    description:
      "Structured around high-contrast editorial layouts, fluid navigation, and rapid mobile curation for modern studios.",
    image: ORBIQUE_IMAGES.cardPhone,
    alt: "Kinetik mobile community app interface",
  },
  {
    id: "monolith",
    title: "Monolith - Quiet Luxury Print",
    description:
      "A stripped-back stationery and unboxing system built with disciplined spacing for global flagship debuts.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1517336714731-489689fd1ca8-1796645137235.avif",
    alt: "Monolith minimal studio print card mockup",
  },
];

function OrbiqueCaseStudiesSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="orbique-projects"
      aria-label="Selected Client Work"
      className="relative w-full overflow-hidden bg-[#070709] text-white"
    >
      {/* Tall Rounded White-to-Dark Arch Transition */}
      <OrbiqueSectionTransition direction="white-to-dark" />

      {/* Subtle Bottom Ambient Specular Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
        style={{
          background:
            "radial-gradient(55% 75% at 50% 100%, rgba(185, 140, 96, 0.14) 0%, rgba(92, 128, 175, 0.08) 45%, transparent 80%)",
        }}
      />

      {/* Header Row */}
      <div className="relative z-10 -mt-8 @md:-mt-10 px-5 @sm:px-8 @2xl:px-8 @4xl:px-14">
        <div className={cn("grid grid-cols-1 @2xl:grid-cols-12 gap-6 @4xl:gap-10 items-start", ORBIQUE_INNER)}>
          <div className="@2xl:col-span-5">
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -24 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block text-[10.5px] @md:text-[11.5px] font-normal tracking-[0.01em] text-white/75"
            >
              Selected Client Work
            </motion.span>
          </div>

          <div className="@2xl:col-span-7">
            <OrbiqueScrollRevealHeading
              lines={ORBIQUE_CASE_STATEMENT_LINES}
              fromColor="#5a5a62"
              toColor="#ffffff"
              indentFirstLine={false}
              className="text-[22px] @sm:text-[24px] @2xl:text-[26px] @4xl:text-[34px] leading-[1.22]"
            />
          </div>
        </div>
      </div>

      {/* Infinite Right-to-Left Case Studies Marquee */}
      <div className="relative z-10 mt-12 @md:mt-16 overflow-hidden">
        <div className="orbique-marquee-track flex w-max items-stretch">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-stretch gap-6 @md:gap-7 pr-6 @md:pr-7"
            >
              {ORBIQUE_CASE_STUDIES.map((study) => (
                <article
                  key={`${copyIdx}-${study.id}`}
                  className="group w-[280px] @sm:w-[340px] @md:w-[410px] @lg:w-[450px] shrink-0 border-l border-white/15 pl-6 @md:pl-7"
                >
                  <div className="aspect-[1.45/1] w-full overflow-hidden rounded-[1px] bg-[#e5e5e7]">
                    <img
                      src={study.image}
                      alt={study.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-4">
                    <h3
                      className={cn(
                        "text-[13px] @md:text-[14px] font-medium tracking-[-0.01em] text-white",
                        plusJakartaSans.className,
                      )}
                    >
                      {study.title}
                    </h3>
                    <p className="mt-1.5 max-w-[380px] text-[10.5px] @md:text-[11px] leading-[1.55] text-white/45">
                      {study.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Centered CTA Button */}
      <div className="relative z-10 mt-12 @md:mt-16 pb-14 @md:pb-20 flex justify-center px-5">
        <motion.a
          href="#orbique-projects"
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.52,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group inline-flex items-center gap-3 rounded-[3px] bg-[var(--primary,#ffffff)] pl-4 pr-1.5 py-1.5 text-[11px] font-medium tracking-[-0.01em] text-[#09090b] shadow-sm transition-all hover:opacity-90"
        >
          <span>Explore All Projects</span>
          <span className="flex size-6 items-center justify-center rounded-[2px] bg-[#111114] text-[var(--primary,#ffffff)] transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight className="size-3" strokeWidth={2} />
          </span>
        </motion.a>
      </div>
    </section>
  );
}

const ORBIQUE_CAPABILITIES = [
  {
    index: "01",
    title: "Identity Systems",
    leftImage: ORBIQUE_IMAGES.cardHand,
    leftAlt: "Identity systems card mockup",
    rightImage:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1517336714731-489689fd1ca8-1796645137235.avif",
    rightAlt: "Minimalist studio identity collateral",
  },
  {
    index: "02",
    title: "Campaign Direction",
    leftImage: ORBIQUE_IMAGES.cardPhone,
    leftAlt: "Mobile campaign showcase",
    rightImage:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1486746290722-483e8f1e44d2-1796645137224.avif",
    rightAlt: "Wearable product telemetry",
  },
  {
    index: "03",
    title: "Web Flagships",
    leftImage:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1517336714731-489689fd1ca8-1796645137235.avif",
    leftAlt: "Laptop flagship interface preview",
    rightImage:
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=85",
    rightAlt: "Modern desktop flagship showcase",
  },
  {
    index: "04",
    title: "Search Architecture",
    leftImage: ORBIQUE_IMAGES.heroBg,
    leftAlt: "Curved metallic 3D ribbon motion",
    rightImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    rightAlt: "Interactive engineering workspace",
  },
  {
    index: "05",
    title: "Growth Intelligence",
    leftImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    leftAlt: "Growth intelligence dashboard on laptop",
    rightImage: ORBIQUE_IMAGES.cardPhone,
    rightAlt: "Mobile metrics screen",
  },
];

function OrbiqueCapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const listRef = useRef<HTMLDivElement | null>(null);
  const [listRevealed, setListRevealed] = useState(prefersReducedMotion);
  const [activeReady, setActiveReady] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setListRevealed(true);
      setActiveReady(true);
      return;
    }

    const el = listRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setListRevealed(true);
          timer = setTimeout(() => setActiveReady(true), 680);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="orbique-craft"
      aria-label="Studio Practice"
      className="relative w-full overflow-hidden bg-[#070709] text-white"
    >
      {/* Subtle Ambient Corner Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(48% 36% at 18% 12%, rgba(196, 150, 108, 0.14) 0%, transparent 72%), radial-gradient(44% 34% at 86% 78%, rgba(188, 146, 104, 0.14) 0%, rgba(92, 128, 175, 0.07) 48%, transparent 78%)",
        }}
      />

      {/* Top Header Row */}
      <div className="relative z-10 px-5 @sm:px-8 @2xl:px-8 @4xl:px-14 pt-12 @md:pt-16">
        <div className={cn("grid grid-cols-1 @2xl:grid-cols-12 gap-6 @4xl:gap-10 items-start", ORBIQUE_INNER)}>
          <div className="@2xl:col-span-7">
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -24 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block text-[10.5px] @md:text-[11.5px] font-normal tracking-[0.01em] text-white/75"
            >
              Studio Practice
            </motion.span>
          </div>

          <div className="@2xl:col-span-5">
            <OrbiqueScrollRevealHeading
              lines={[
                "Tailored Craftsmanship",
                "Engineered to Elevate",
                "Your Next Chapter.",
              ]}
              fromColor="#5a5a62"
              toColor="#ffffff"
              indentFirstLine={false}
              className="text-[21px] @sm:text-[22px] @2xl:text-[22px] @4xl:text-[27px] leading-[1.18]"
            />
          </div>
        </div>
      </div>

      {/* Center Interactive Vertical Capabilities List */}
      <LayoutGroup id="orbique-capabilities">
        <div ref={listRef} className="relative z-10 mt-14 @md:mt-20">
          {ORBIQUE_CAPABILITIES.map((item, idx) => {
            const isActive = activeReady && idx === activeIndex;
            return (
              <motion.div
                key={item.index}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                animate={
                  listRevealed
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.48,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={cn(
                  "relative flex items-center justify-center transition-colors duration-200",
                  isActive ? "text-[#09090b]" : "text-white/40",
                )}
              >
                {/* Smooth Gliding White Highlight Bar */}
                {isActive && (
                  <motion.div
                    layoutId="orbique-capability-highlight"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 340,
                            damping: 34,
                            mass: 0.85,
                          }
                    }
                    className="pointer-events-none absolute inset-0 bg-[var(--primary,#ffffff)]"
                  />
                )}

                {/* Left Preview Thumbnail (Zoom-out -> Zoom-in) */}
                <div className="pointer-events-none absolute left-4 @2xl:left-5 @4xl:left-14 top-1/2 z-20 hidden @2xl:block w-[110px] @4xl:w-[175px] @5xl:w-[205px] -translate-y-1/2">
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        key={`left-${item.index}`}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.72 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0, scale: 1 }
                            : { opacity: 0, scale: 0.82 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.36,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden rounded-[2px] bg-[#e5e5e7] shadow-xl"
                      >
                        <div className="aspect-[1.45/1] w-full">
                          <img
                            src={item.leftImage}
                            alt={item.leftAlt}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Center Interactive Title Button */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "relative z-10 flex items-start justify-center px-6 py-2.5 @md:py-3 text-center transition-colors duration-200 cursor-pointer",
                    !isActive && "hover:text-white/75",
                  )}
                >
                  <span
                    className={cn(
                      "mt-1 @md:mt-1.5 mr-1.5 text-[8px] @md:text-[9px] font-mono tracking-tight transition-colors duration-200",
                      isActive ? "text-[#09090b]/55" : "text-white/30",
                    )}
                  >
                    [{item.index}]
                  </span>
                  <span
                    className={cn(
                      "text-[20px] @sm:text-[24px] @2xl:text-[24px] @4xl:text-[38px] font-medium leading-[1.15] tracking-[-0.03em]",
                      plusJakartaSans.className,
                    )}
                  >
                    {item.title}
                  </span>
                </button>

                {/* Right Preview Thumbnail (Zoom-out -> Zoom-in) */}
                <div className="pointer-events-none absolute right-4 @2xl:right-5 @4xl:right-14 top-1/2 z-20 hidden @2xl:block w-[110px] @4xl:w-[175px] @5xl:w-[205px] -translate-y-1/2">
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        key={`right-${item.index}`}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.72 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0, scale: 1 }
                            : { opacity: 0, scale: 0.82 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.36,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden rounded-[2px] bg-[#e5e5e7] shadow-xl"
                      >
                        <div className="aspect-[1.45/1] w-full">
                          <img
                            src={item.rightImage}
                            alt={item.rightAlt}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </LayoutGroup>

      {/* Centered CTA Button */}
      <div className="relative z-10 mt-14 @md:mt-18 pb-10 @md:pb-14 flex justify-center px-5">
        <motion.a
          href="#orbique-connect"
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.52,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group inline-flex items-center gap-3 rounded-[3px] bg-[var(--primary,#ffffff)] pl-4 pr-1.5 py-1.5 text-[11px] font-medium tracking-[-0.01em] text-[#09090b] shadow-sm transition-all hover:opacity-90"
        >
          <span>Discover More</span>
          <span className="flex size-6 items-center justify-center rounded-[2px] bg-[#111114] text-[var(--primary,#ffffff)] transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight className="size-3" strokeWidth={2} />
          </span>
        </motion.a>
      </div>

      {/* Tall Rounded Dark-to-White Arch Transition */}
      <OrbiqueSectionTransition direction="dark-to-white" />
    </section>
  );
}

const ORBIQUE_TESTIMONIALS = [
  {
    id: "01",
    author: "Ariful Hasan",
    quote:
      "Working with Orbique transformed how customers experience our platform. Their design system gave our entire team speed, consistency, and confidence.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_750,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
    alt: "Portrait of Ariful Hasan",
  },
  {
    id: "02",
    author: "Nadia Rahman",
    quote:
      "From early discovery to launch day, every interaction felt sharp and purposeful. Our sign-up conversion rose noticeably within the first two weeks.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_750,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    alt: "Portrait of Nadia Rahman",
  },
  {
    id: "03",
    author: "Tariq Mahmud",
    quote:
      "Orbique bridged brand storytelling and product UI without compromise. They turned a dense technical roadmap into a clean, memorable web flagship.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_750,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
    alt: "Portrait of Tariq Mahmud",
  },
  {
    id: "04",
    author: "Maya Lin",
    quote:
      "Their attention to typography, pacing, and responsive craft set a new bar for our studio releases across web and mobile.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_750,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
    alt: "Portrait of Maya Lin",
  },
  {
    id: "05",
    author: "Ethan Cole",
    quote:
      "We needed a partner who could think strategically and ship fast. Orbique delivered a modular foundation our team still scales effortlessly.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_750,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg",
    alt: "Portrait of Ethan Cole",
  },
];

function splitOrbiqueQuoteLines(text: string, lineCount = 3): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= lineCount) return words;
  const perLine = Math.ceil(words.length / lineCount);
  const lines: string[] = [];
  for (let i = 0; i < words.length; i += perLine) {
    lines.push(words.slice(i, i + perLine).join(" "));
  }
  return lines;
}

function OrbiqueTestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredAvatarIdx, setHoveredAvatarIdx] = useState<number | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const current = ORBIQUE_TESTIMONIALS[activeIdx];

  const handlePrev = () => {
    setActiveIdx(
      (prev) =>
        (prev - 1 + ORBIQUE_TESTIMONIALS.length) % ORBIQUE_TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % ORBIQUE_TESTIMONIALS.length);
  };

  return (
    <section
      id="orbique-journal"
      aria-label="Client Stories"
      className="w-full bg-white text-[#0b0b0e] px-5 @sm:px-8 @2xl:px-8 @4xl:px-14 pt-12 @md:pt-16 pb-16 @md:pb-24"
    >
      <div className={ORBIQUE_INNER}>
      {/* Top Header Row */}
      <div className="grid grid-cols-1 @2xl:grid-cols-12 gap-6 @4xl:gap-10 items-start">
        <div className="@2xl:col-span-7">
          <motion.span
            initial={
              prefersReducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -24 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.52,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block text-[10.5px] @md:text-[11.5px] font-normal tracking-[0.01em] text-[#71717a]"
          >
            Client Stories
          </motion.span>
        </div>

        <div className="@2xl:col-span-5">
          <OrbiqueScrollRevealHeading
            lines={["Chosen for Clarity", "Across Every Stage."]}
            fromColor="#8e8e93"
            toColor="#0b0b0e"
            indentFirstLine={false}
            className="text-[22px] @sm:text-[24px] @2xl:text-[24px] @4xl:text-[30px] leading-[1.16]"
          />
        </div>
      </div>

      {/* Main Testimonial Content Grid */}
      <div className="mt-14 @md:mt-20 grid grid-cols-1 @2xl:grid-cols-12 gap-8 @4xl:gap-12 items-end">
        {/* Left Quote Column */}
        <div className="@2xl:col-span-7 flex flex-col justify-between">
          {/* Opening Quote Mark + Author Attribution */}
          <div className="flex items-center justify-between gap-4">
            <span
              aria-hidden
              className={cn(
                "text-[26px] @md:text-[30px] font-semibold leading-none text-[#0b0b0e]",
                plusJakartaSans.className,
              )}
            >
              &ldquo;
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={`author-${current.id}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                className="text-[10.5px] @md:text-[11.5px] text-[#71717a]"
              >
                &mdash; {current.author}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Monochrome Avatar Stack + Caption */}
          <div className="mt-10 @md:mt-14 flex items-center gap-3 overflow-visible">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -24 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center"
            >
              {ORBIQUE_AVATARS.map((avatar, idx) => {
                const isHovered = hoveredAvatarIdx === idx;
                return (
                  <div
                    key={avatar.src}
                    onMouseEnter={() => setHoveredAvatarIdx(idx)}
                    onMouseLeave={() => setHoveredAvatarIdx(null)}
                    className={cn(
                      "relative transition-transform duration-200",
                      idx > 0 && "-ml-2",
                      isHovered ? "z-20 -translate-y-0.5 scale-110" : "z-10",
                    )}
                  >
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1, y: 0 }
                              : { opacity: 0, y: 5, scale: 0.92 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 4, scale: 0.92 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.18,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-black/10 bg-[#0b0b0e] px-2.5 py-1 text-[10px] font-medium text-white shadow-lg"
                        >
                          {avatar.name}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <img
                      src={avatar.src}
                      alt={avatar.alt}
                      className="size-7 rounded-full object-cover grayscale contrast-125 ring-[1.5px] ring-white cursor-pointer"
                    />
                  </div>
                );
              })}
            </motion.div>

            <div className="overflow-hidden text-[10px] leading-[1.35] text-[#71717a]">
              {[
                "Trusted by product leaders",
                "building standout digital brands.",
              ].map((line, idx) => (
                <motion.span
                  key={line}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: 24 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.48,
                    delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Quote Body (line-by-line from Left like Hero headline) */}
          <div className="mt-4 @md:mt-5 min-h-[110px] @md:min-h-[126px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={`quote-${current.id}`}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, x: 0 }
                    : { opacity: 0, x: 18 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.22,
                }}
                className={cn(
                  "text-[18px] @sm:text-[20px] @2xl:text-[18px] @4xl:text-[25px] font-medium leading-[1.32] tracking-[-0.02em] text-[#0b0b0e]",
                  plusJakartaSans.className,
                )}
              >
                {splitOrbiqueQuoteLines(`\u201C${current.quote}\u201D`, 3).map(
                  (line, lineIdx) => (
                    <motion.span
                      key={`${current.id}-line-${lineIdx}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -28 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.5,
                        delay: prefersReducedMotion ? 0 : 0.1 + lineIdx * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline @4xl:block"
                    >
                      {line}{" "}
                    </motion.span>
                  ),
                )}
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Bottom Index Counter + Prev/Next Controls */}
          <div className="mt-10 @md:mt-14 flex items-center justify-between">
            <div className="text-[12px] font-medium tabular-nums tracking-[0.02em]">
              <span className="text-[#0b0b0e]">{current.id}</span>
              <span className="text-[#a1a1aa]">
                /0{ORBIQUE_TESTIMONIALS.length}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex size-7 items-center justify-center text-[#0b0b0e]/70 transition-all hover:text-[#0b0b0e] hover:-translate-x-0.5 cursor-pointer"
              >
                <ArrowLeft className="size-3.5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex size-7 items-center justify-center text-[#0b0b0e]/70 transition-all hover:text-[#0b0b0e] hover:translate-x-0.5 cursor-pointer"
              >
                <ArrowRight className="size-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Portrait Image */}
        <div className="@2xl:col-span-5 flex @2xl:justify-end">
          <div className="relative w-full max-w-none @2xl:max-w-[210px] @4xl:max-w-[280px] aspect-[0.95/1] overflow-hidden bg-[#e4e4e7]">
            <AnimatePresence mode="wait">
              <motion.img
                key={`img-${current.id}`}
                src={current.image}
                alt={current.alt}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, scale: 1 }
                    : { opacity: 0, scale: 1.02 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

interface OrbiqueEngagementTier {
  id: string;
  title: string;
  subtitle: string;
  features: string[];
  priceAmount?: number;
  period?: string;
  ctaLabel: string;
  featured?: boolean;
}

const ORBIQUE_ENGAGEMENT_TIERS: OrbiqueEngagementTier[] = [
  {
    id: "blueprint",
    title: "Clarity Blueprint",
    subtitle:
      "Ideal for founders validating direction before full design and engineering sprint.",
    features: [
      "Product & identity audit",
      "Competitor landscape study",
      "Voice & narrative framework",
      "UX opportunity mapping",
      "90-day execution schedule",
      "Leadership summary deck",
    ],
    priceAmount: 2900,
    period: "/Month",
    ctaLabel: "Start Blueprint",
  },
  {
    id: "studio",
    title: "Dedicated Studio",
    subtitle:
      "Designed for scaling teams shipping continuous brand, web, and motion updates.",
    features: [
      "Everything in Clarity Blueprint",
      "Weekly sprint cadence",
      "Design systems & UI polish",
      "Custom web & interaction build",
      "Monthly funnel & speed audit",
      "Direct founder channel",
    ],
    priceAmount: 5800,
    period: "/Month",
    ctaLabel: "Partner With Us",
    featured: true,
  },
  {
    id: "alliance",
    title: "Custom Alliance",
    subtitle:
      "Tailored for multi-product organizations coordinating global launches and teams.",
    features: [
      "Everything in Dedicated Studio",
      "Cross-product design governance",
      "Embedded senior engineering pod",
      "3D & flagship launch campaigns",
      "Conversion experimentation lab",
      "Live telemetry & KPI reporting",
      "12-Month priority support",
    ],
    ctaLabel: "Request Proposal",
  },
];

function OrbiqueEngagementSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const gridRef = useRef<HTMLDivElement | null>(null);
  const tiersScrollProgress = useMotionValue(prefersReducedMotion ? 1 : 0);
  const [arrivedTiers, setArrivedTiers] = useState<[boolean, boolean, boolean]>(
    prefersReducedMotion ? [true, true, true] : [false, false, false],
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      tiersScrollProgress.set(1);
      setArrivedTiers([true, true, true]);
      return;
    }

    const el = gridRef.current;
    if (!el) return;

    const updateProgress = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 1.12;
      const endY = vh * 0.62;
      const raw = (startY - rect.top) / Math.max(startY - endY, 1);
      const clamped = Math.min(1, Math.max(0, raw));
      tiersScrollProgress.set(clamped);

      const nextArrived: [boolean, boolean, boolean] = [
        clamped >= 0.42,
        clamped >= 0.7,
        clamped >= 0.94,
      ];
      setArrivedTiers((prev) =>
        prev[0] === nextArrived[0] &&
        prev[1] === nextArrived[1] &&
        prev[2] === nextArrived[2]
          ? prev
          : nextArrived,
      );
    };

    updateProgress();

    const scrollTargets: Array<Window | HTMLElement> = [window];
    let parent = el.parentElement;
    while (parent) {
      const style = window.getComputedStyle(parent);
      if (/(auto|scroll)/.test(style.overflowY)) {
        scrollTargets.push(parent);
      }
      parent = parent.parentElement;
    }

    scrollTargets.forEach((target) =>
      target.addEventListener("scroll", updateProgress, { passive: true }),
    );
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      scrollTargets.forEach((target) =>
        target.removeEventListener("scroll", updateProgress),
      );
      window.removeEventListener("resize", updateProgress);
    };
  }, [prefersReducedMotion, tiersScrollProgress]);

  const smoothTiersProgress = useSpring(tiersScrollProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });

  const tier1X = useTransform(smoothTiersProgress, [0, 0.45], ["45vw", "0vw"]);
  const tier1Opacity = useTransform(smoothTiersProgress, [0, 0.14, 0.45], [0, 1, 1]);

  const tier2X = useTransform(smoothTiersProgress, [0.25, 0.72], ["45vw", "0vw"]);
  const tier2Opacity = useTransform(smoothTiersProgress, [0.25, 0.38, 0.72], [0, 1, 1]);

  const tier3X = useTransform(smoothTiersProgress, [0.5, 0.96], ["45vw", "0vw"]);
  const tier3Opacity = useTransform(smoothTiersProgress, [0.5, 0.64, 0.96], [0, 1, 1]);

  const tierStyles = [
    { x: tier1X, opacity: tier1Opacity },
    { x: tier2X, opacity: tier2Opacity },
    { x: tier3X, opacity: tier3Opacity },
  ];

  return (
    <section
      id="orbique-connect"
      aria-label="Engagement Tiers"
      className="w-full overflow-hidden bg-white text-[#0b0b0e] px-5 @sm:px-8 @2xl:px-8 @4xl:px-14 pt-12 @md:pt-16 pb-8 @md:pb-12"
    >
      <div className={ORBIQUE_INNER}>
      {/* Top Header Row */}
      <div className="grid grid-cols-1 @2xl:grid-cols-12 gap-6 @4xl:gap-10 items-start">
        <div className="@2xl:col-span-7">
          <motion.span
            initial={
              prefersReducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -24 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.52,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block text-[10.5px] @md:text-[11.5px] font-normal tracking-[0.01em] text-[#71717a]"
          >
            Engagement Tiers
          </motion.span>
        </div>

        <div className="@2xl:col-span-5">
          <OrbiqueScrollRevealHeading
            lines={[
              "Modular Plans Built",
              "For Every Chapter",
              "of Scale.",
            ]}
            fromColor="#8e8e93"
            toColor="#0b0b0e"
            indentFirstLine={false}
            className="text-[22px] @sm:text-[24px] @2xl:text-[24px] @4xl:text-[30px] leading-[1.16]"
          />
        </div>
      </div>

      {/* 3-Column Engagement Tiers (Staggered Scroll-linked Right Slide) */}
      <div
        ref={gridRef}
        className="mt-12 @md:mt-16 grid grid-cols-1 @2xl:grid-cols-3 gap-3.5 @4xl:gap-5 items-stretch"
      >
        {ORBIQUE_ENGAGEMENT_TIERS.map((tier, idx) => {
          const isFeatured = Boolean(tier.featured);

          return (
            <motion.article
              key={tier.id}
              style={prefersReducedMotion ? undefined : tierStyles[idx]}
              className={cn(
                "relative flex flex-col justify-between overflow-hidden p-6 @2xl:p-4 @4xl:p-7",
                isFeatured
                  ? "bg-[#08080a] text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.35)]"
                  : "bg-[#f4f4f6] text-[#0b0b0e]",
              )}
            >
              {/* Curved metallic ribbon background for featured center card */}
              {isFeatured && (
                <>
                  <img
                    src={ORBIQUE_IMAGES.heroBg}
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 scale-110"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(75% 55% at 75% 42%, rgba(214, 152, 92, 0.22) 0%, rgba(110, 148, 196, 0.14) 48%, transparent 80%)",
                    }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-[#08080a]/90"
                  />
                </>
              )}

              {/* Top Content */}
              <div className="relative z-10">
                <h3
                  className={cn(
                    "text-[20px] @2xl:text-[16px] @4xl:text-[22px] font-medium tracking-[-0.025em]",
                    plusJakartaSans.className,
                    isFeatured ? "text-white" : "text-[#0b0b0e]",
                  )}
                >
                  {tier.title}
                </h3>

                <p
                  className={cn(
                    "mt-2.5 text-[10.5px] @2xl:text-[9.5px] @4xl:text-[11px] leading-[1.5]",
                    isFeatured ? "text-white/65" : "text-[#71717a]",
                  )}
                >
                  {tier.subtitle}
                </p>

                <ul className="mt-7 space-y-2.5 @2xl:mt-4 @2xl:space-y-1.5 @4xl:mt-7 @4xl:space-y-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 text-[10.5px] @2xl:text-[9.5px] @4xl:text-[11px]"
                    >
                      <span
                        className={cn(
                          "flex size-3.5 shrink-0 items-center justify-center rounded-full",
                          isFeatured
                            ? "bg-[var(--primary,#ffffff)] text-[#09090b]"
                            : "bg-[#111114] text-[var(--primary,#ffffff)]",
                        )}
                      >
                        <Check className="size-2.5" strokeWidth={2.75} />
                      </span>
                      <span
                        className={
                          isFeatured ? "text-white/85" : "text-[#3f3f46]"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Price + Full-Width CTA */}
              <div className="relative z-10 mt-9">
                {typeof tier.priceAmount === "number" && (
                  <div className="mb-4 flex items-baseline gap-1">
                    <span
                      className={cn(
                        "text-[26px] @2xl:text-[21px] @4xl:text-[28px] font-medium leading-none tracking-[-0.03em] tabular-nums",
                        plusJakartaSans.className,
                        isFeatured ? "text-white" : "text-[#0b0b0e]",
                      )}
                    >
                      <OrbiqueCountUp
                        target={tier.priceAmount}
                        prefix="$"
                        formatThousands
                        trigger={arrivedTiers[idx]}
                      />
                    </span>
                    {tier.period && (
                      <span
                        className={cn(
                          "text-[10px]",
                          isFeatured ? "text-white/55" : "text-[#71717a]",
                        )}
                      >
                        {tier.period}
                      </span>
                    )}
                  </div>
                )}

                <a
                  href="#orbique-connect"
                  className={cn(
                    "group flex w-full items-center justify-between rounded-[2px] pl-4 pr-1.5 py-1.5 text-[10.5px] @md:text-[11px] font-medium tracking-[-0.01em] text-[#09090b] transition-all hover:opacity-90",
                    isFeatured
                      ? "bg-[var(--primary,#ffffff)]"
                      : "border border-black/[0.06] bg-white",
                  )}
                >
                  <span>{tier.ctaLabel}</span>
                  <span className="flex size-6 items-center justify-center rounded-[2px] bg-[#111114] text-[var(--primary,#ffffff)] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="size-3" strokeWidth={2} />
                  </span>
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
      </div>
    </section>
  );
}

const ORBIQUE_FOOTER_COLUMNS = [
  {
    heading: "Explore",
    links: [
      { label: "Overview", href: "#orbique-studio" },
      { label: "Ethos", href: "#orbique-studio" },
      { label: "Practice", href: "#orbique-craft" },
      { label: "Showcase", href: "#orbique-projects" },
      { label: "Stories", href: "#orbique-journal" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Brand Architecture", href: "#orbique-craft" },
      { label: "Launch Strategy", href: "#orbique-craft" },
      { label: "Digital Products", href: "#orbique-craft" },
      { label: "Interactive Craft", href: "#orbique-craft" },
      { label: "Conversion Systems", href: "#orbique-craft" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "X / Twitter", href: "#orbique-footer" },
      { label: "GitHub", href: "#orbique-footer" },
      { label: "Dribbble", href: "#orbique-footer" },
      { label: "Instagram", href: "#orbique-footer" },
      { label: "LinkedIn", href: "#orbique-footer" },
    ],
  },
];

function OrbiqueFooter() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const footerContentRef = useRef<HTMLDivElement | null>(null);
  const [footerVisible, setFooterVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setFooterVisible(true);
      return;
    }

    const el = footerContentRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFooterVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <footer
      id="orbique-footer"
      aria-label="Orbique Footer"
      className="relative w-full overflow-hidden bg-[#070709] text-white"
    >
      {/* Tall Rounded White-to-Dark Arch Transition */}
      <OrbiqueSectionTransition direction="white-to-dark" />

      {/* Bottom-Right Curved Metallic Ribbon Accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-[72%] w-[75%] overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(85% 85% at 85% 90%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(85% 85% at 85% 90%, black 15%, transparent 78%)",
        }}
      >
        <img
          src={ORBIQUE_IMAGES.heroBg}
          alt=""
          className="h-full w-full object-cover object-right-bottom opacity-45 scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 72% 70%, rgba(214, 152, 92, 0.2) 0%, rgba(110, 148, 196, 0.12) 48%, transparent 80%)",
          }}
        />
      </div>

      {/* Main Footer Content */}
      <div
        ref={footerContentRef}
        className="relative z-10 -mt-8 @md:-mt-10 px-5 @sm:px-8 @2xl:px-8 @4xl:px-14 pb-8 @md:pb-10"
      >
        <div className={ORBIQUE_INNER}>
        {/* Top Row: 3 Nav Columns + Get in Touch */}
        <div className="flex flex-col @2xl:flex-row @2xl:items-start justify-between gap-8 @4xl:gap-10">
          <div className="grid grid-cols-2 @sm:grid-cols-3 gap-x-8 @4xl:gap-x-16 gap-y-8">
            {ORBIQUE_FOOTER_COLUMNS.map((col, colIdx) => (
              <div key={col.heading} className="overflow-hidden">
                <motion.p
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -20 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.42,
                    delay: prefersReducedMotion ? 0 : colIdx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mb-3 text-[9.5px] font-normal tracking-[0.01em] text-white/40"
                >
                  {col.heading}
                </motion.p>
                <ul className="space-y-1.5 text-[10.5px] text-white/80">
                  {col.links.map((link, linkIdx) => (
                    <motion.li
                      key={link.label}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -22 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.42,
                        delay: prefersReducedMotion
                          ? 0
                          : 0.06 + colIdx * 0.1 + linkIdx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={link.href}
                        className="inline-block transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="overflow-hidden @2xl:text-left">
            <motion.p
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 26 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.48,
                delay: prefersReducedMotion ? 0 : 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-2 text-[9.5px] font-normal tracking-[0.01em] text-white/40"
            >
              Start a Conversation
            </motion.p>
            <motion.a
              href="mailto:contact@orbique.com"
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 26 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "inline-block text-[22px] @sm:text-[26px] @2xl:text-[26px] @4xl:text-[34px] font-medium tracking-[-0.03em] text-[var(--primary,#ffffff)] underline underline-offset-[5px] decoration-1 transition-opacity hover:opacity-80",
                plusJakartaSans.className,
              )}
            >
              contact@orbique.com
            </motion.a>
          </div>
        </div>

        {/* Middle Info Row: Hours / Address / Direct Contact */}
        <div className="mt-16 @md:mt-24 grid grid-cols-1 @2xl:grid-cols-3 gap-6 text-[10px] leading-[1.6] text-white/75">
          <div className="overflow-hidden">
            {["Sunday - Thursday", "10:00AM - 19:00PM"].map((line, idx) => (
              <motion.p
                key={line}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <div className="overflow-hidden @2xl:text-center">
            {["Shoreditch Creative Quarter,", "88 Redchurch St, London"].map(
              (line, idx) => (
                <motion.p
                  key={line}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : 0.18 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.p>
              ),
            )}
          </div>

          <div className="overflow-hidden @2xl:text-right">
            <motion.p
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href="mailto:team@orbique.com"
                className="transition-colors hover:text-white"
              >
                team@orbique.com
              </a>
            </motion.p>
            <motion.p
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              +44 (20) 7123-4580
            </motion.p>
          </div>
        </div>

        {/* Bottom Wordmark & Copyright */}
        <div className="mt-14 @md:mt-20 overflow-hidden">
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 24 }
            }
            animate={
              footerVisible
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 24 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.54,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "text-[34px] @sm:text-[42px] @md:text-[48px] font-semibold leading-none tracking-[-0.035em] text-[var(--primary,#ffffff)]",
              plusJakartaSans.className,
            )}
          >
            Orbique
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            animate={
              footerVisible
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.48,
              delay: prefersReducedMotion ? 0 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[9.5px] text-white/45"
          >
            <span>&copy; 2026 Orbique Studio. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <a
                href="#orbique-footer"
                className="transition-colors hover:text-white/80"
              >
                Data Notice
              </a>
              <a
                href="#orbique-footer"
                className="transition-colors hover:text-white/80"
              >
                Service Terms
              </a>
            </div>
          </motion.div>
        </div>
        </div>
      </div>
    </footer>
  );
}

const ORBIQUE_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Hero",
    path: "/",
    render: (theme, onToggleTheme) => (
      <OrbiqueHeroPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function OrbiqueTemplateView() {
  return (
    <TemplatePage
      category="Creative Studio & Agency"
      tier="Free"
      isNew
      title="Orbique"
      description="A dark atmospheric brand strategy and digital product agency template featuring curved metallic light ribbons, infinite partner marquees, scroll-reveal editorial typography, interactive studio capabilities, client stories, engagement tiers, and a matching atmospheric footer."
      demoDomain="https://orbique.avaraui.com"
      defaultPrimaryColor="#ffffff"
      defaultFont={{
        className: cn(inter.className, plusJakartaSans.className),
        fontFamily: inter.style.fontFamily,
        headingFontFamily: plusJakartaSans.style.fontFamily,
      }}
      pages={ORBIQUE_PAGES}
      whatYouGet={{
        description:
          "The full source code of the Orbique agency template in the preview, built as a clean Next.js project you can customize and deploy.",
        techStack: [
          { name: "Next.js", version: "16", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "v4", iconKey: "tailwind" },
          { name: "TypeScript", iconKey: "typescript" },
          { name: "Motion", iconKey: "motion" },
          { name: "MDX", iconKey: "mdx" },
        ],
        features: [
          "Atmospheric dark metallic ribbon hero with animated header, name-tooltip avatar stack, and slide-in preview cards",
          "Infinite right-to-left Trusted By partner logo marquee with curved feathered dark-to-white transitions",
          "Scroll-linked word-reveal About section with sequential bento metric cards and count-up animations",
          "Interactive Studio Practice showcase with gliding white highlight bar and zoom-in dual thumbnails",
          "Client Stories testimonial switcher, staggered Engagement Tiers pricing cards, and atmospheric footer",
        ],
      }}
      pagesOverview={{
        subtitle:
          "Complete multi-section architecture designed for brand strategy and digital product studios.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#orbique-studio",
            title: "Hero & Navigation",
            description:
              "Dark curved metallic backdrop with animated 3-column header, mobile drawer, name-tooltip avatar stack, 2-line display headline, and dual showcase cards.",
          },
          {
            id: "home",
            number: "02",
            path: "/#trusted-by",
            title: "Trusted By Marquee",
            description:
              "Seamless infinite right-to-left partner logo strip fading smoothly into the light editorial canvas below.",
          },
          {
            id: "home",
            number: "03",
            path: "/#orbique-studio",
            title: "About & Bento Metrics",
            description:
              "Scroll-linked word-by-word color reveal statement paired with 4 sequentially sliding bento cards and arrival-triggered counters.",
          },
          {
            id: "home",
            number: "04",
            path: "/#orbique-projects",
            title: "Selected Client Work",
            description:
              "Dark showcase with scroll-reveal heading, infinite case-study card marquee, and Explore All Projects CTA.",
          },
          {
            id: "home",
            number: "05",
            path: "/#orbique-craft",
            title: "Studio Practice",
            description:
              "Interactive 5-discipline list with spring-gliding highlight bar and zoom-in dual preview thumbnails.",
          },
          {
            id: "home",
            number: "06",
            path: "/#orbique-journal",
            title: "Client Stories",
            description:
              "Interactive 5-item testimonial switcher with name-tooltip avatar stack, line-staggered quotes, and portrait crossfade.",
          },
          {
            id: "home",
            number: "07",
            path: "/#orbique-connect",
            title: "Engagement Tiers & Footer",
            description:
              "Three scroll-linked retainer cards with live price count-up, followed by an atmospheric dark footer with curved metallic accents.",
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
              "The Orbique template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 16 & React 19 source code",
              "All 7 animated dark & light agency sections with ThemeColorPicker support",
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
