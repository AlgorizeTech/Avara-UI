"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Menu,
  Moon,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import { TemplatePage, type TemplatePreviewTab } from "@/components/site/TemplatePage";
import { inter, plusJakartaSans } from "@/assets/fonts";
import { cn } from "@/lib/utils";

const HERO_VIDEO_URL =
  "https://cdn.pixabay.com/video/2024/02/06/199596-910653729_large.mp4";

function AnimoraLogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6 shrink-0", className)}
    >
      <defs>
        <radialGradient id="animoraOrb" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#99F6E4" />
          <stop offset="55%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
      </defs>
      <circle cx="14" cy="14" r="12" fill="url(#animoraOrb)" />
      <path
        d="M5.5 11.5C8.5 9.2 19.5 9.2 22.5 11.5"
        stroke="white"
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M4.5 15.5C8.5 18 19.5 18 23.5 15.5"
        stroke="white"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WaveHandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M10.5 3.5v6" />
      <path d="M7.5 5v5.5" />
      <path d="M13.5 5.5v5" />
      <path d="M4.8 8.8c0-.9.7-1.6 1.6-1.6.6 0 1.1.3 1.1 1.1v3.2" />
      <path d="M13.5 9.2c0-.8.6-1.4 1.4-1.4s1.4.6 1.4 1.4v2.6a6 6 0 0 1-6 6h-.6a5.4 5.4 0 0 1-5.1-3.6l-.9-2.5a1.3 1.3 0 0 1 .8-1.7c.7-.2 1.4.1 1.7.8l.6 1.3" />
    </svg>
  );
}

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 20l1.4-4.2A8.5 8.5 0 1 1 8.2 19.6L3 20z" />
      <path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.3-1.1a.9.9 0 0 1 1-.1l1.5.7a.8.8 0 0 1 .4 1c-.4 1-1.5 1.6-2.7 1.4-2.8-.5-5.7-3.4-6.2-6.2-.2-1.2.4-2.3 1.4-2.7a.8.8 0 0 1 1 .4l.7 1.5a.9.9 0 0 1-.1 1L9.5 9.5z" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

function YouTubeGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
    </svg>
  );
}

interface PartnerBrand {
  name: string;
  icon: React.ReactNode;
}

const ANIMORA_PARTNERS: PartnerBrand[] = [
  {
    name: "Lumina",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1.2 4.3-4.6 6.4h3.1l-.9 5 4.6-6.4h-3.1l.9-5z"
        />
      </svg>
    ),
  },
  {
    name: "Kinetix",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <rect x="7" y="4.5" width="12" height="3.2" rx="1.6" transform="skewX(-16)" />
        <rect x="6.2" y="10.4" width="10.5" height="3.2" rx="1.6" transform="skewX(-16)" />
        <rect x="5.4" y="16.3" width="9" height="3.2" rx="1.6" transform="skewX(-16)" />
      </svg>
    ),
  },
  {
    name: "Veridian",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M12 2.5v4.2M12 17.3v4.2M2.5 12h4.2M17.3 12h4.2M5.3 5.3l3 3M15.7 15.7l3 3M18.7 5.3l-3 3M8.3 15.7l-3 3M7.8 3.6l1.7 3.8M14.5 16.6l1.7 3.8M3.6 7.8l3.8 1.7M16.6 14.5l3.8 1.7M16.2 3.6l-1.7 3.8M9.5 16.6l-1.7 3.8M20.4 7.8l-3.8 1.7M7.4 14.5l-3.8 1.7" />
      </svg>
    ),
  },
  {
    name: "Synapse",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 3.5a8.5 8.5 0 1 0 5.1 15.3l1.6 1.6a1.4 1.4 0 0 0 2-2l-1.6-1.6A8.5 8.5 0 0 0 12 3.5zm0 4.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6z"
        />
      </svg>
    ),
  },
  {
    name: "Aetheris",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <circle cx="9.5" cy="13.5" r="4.5" fillOpacity="0.65" />
        <circle cx="14.5" cy="12" r="6" />
      </svg>
    ),
  },
];

function AnimoraPartnerMarquee({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const repeatedBrands = [...ANIMORA_PARTNERS, ...ANIMORA_PARTNERS];

  const renderPill = (brand: PartnerBrand, key: string) => (
    <div
      key={key}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full border",
        "h-[58px] @2xl:h-[68px] px-7 @2xl:px-9 transition-colors",
        isDark
          ? "border-white/10 bg-white/[0.03] text-zinc-300"
          : "border-zinc-200/90 bg-white text-zinc-600",
      )}
    >
      <span className="shrink-0 opacity-85">{brand.icon}</span>
      <span className="text-[14.5px] @2xl:text-[16px] font-semibold tracking-[-0.015em] whitespace-nowrap">
        {brand.name}
      </span>
    </div>
  );

  return (
    <section
      aria-label="Trusted partner brands"
      className="relative w-full overflow-hidden py-4 @2xl:py-6"
    >
      {prefersReducedMotion ? (
        <div className="flex flex-wrap items-center justify-center gap-3.5 @2xl:gap-4 px-4">
          {ANIMORA_PARTNERS.map((brand, idx) => renderPill(brand, `static-${idx}`))}
        </div>
      ) : (
        <motion.div
          className="flex w-max will-change-transform"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 90,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="flex shrink-0 items-center gap-3.5 @2xl:gap-4 pr-3.5 @2xl:pr-4">
            {repeatedBrands.map((brand, idx) => renderPill(brand, `a-${idx}`))}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-3.5 @2xl:gap-4 pr-3.5 @2xl:pr-4"
          >
            {repeatedBrands.map((brand, idx) => renderPill(brand, `b-${idx}`))}
          </div>
        </motion.div>
      )}
    </section>
  );
}

const ABOUT_AVATARS = [
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    alt: "Client portrait 1",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
    alt: "Client portrait 2",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
    alt: "Client portrait 3",
  },
];

function StarGlyph({ filled, isDark }: { filled: boolean; isDark: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn(
        "h-4 w-4 shrink-0",
        filled
          ? "text-[#FBBF24]"
          : isDark
            ? "text-zinc-700"
            : "text-zinc-200",
      )}
      fill="currentColor"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.176 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957z" />
    </svg>
  );
}

function AnimoraAboutSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const rawScrollProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawScrollProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.35,
  });
  const ratingX = useTransform(smoothProgress, [0, 1], [0, -160]);
  const titleY = useTransform(smoothProgress, [0, 1], [0, -110]);
  const rightX = useTransform(smoothProgress, [0, 1], [0, 160]);
  const scrollFade = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.5, 0.15]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const aboutEl = sectionRef.current;
    if (!aboutEl) return;

    // Find nearest scrollable ancestor (supports both TemplatePage inline preview & fullscreen)
    let scrollEl: HTMLElement | null = aboutEl.parentElement;
    while (scrollEl) {
      const style = window.getComputedStyle(scrollEl);
      if (
        style.overflowY === "auto" ||
        style.overflowY === "scroll"
      ) {
        break;
      }
      scrollEl = scrollEl.parentElement;
    }

    const updateProgress = () => {
      const servicesEl = aboutEl.nextElementSibling as HTMLElement | null;
      if (!servicesEl) return;

      const containerTop = scrollEl ? scrollEl.getBoundingClientRect().top : 0;
      const aboutHeight = aboutEl.offsetHeight || 400;
      const servicesTop = servicesEl.getBoundingClientRect().top - containerTop;
      const raw = (aboutHeight - servicesTop) / aboutHeight;
      rawScrollProgress.set(Math.max(0, Math.min(1, raw)));
    };

    updateProgress();
    const target: HTMLElement | Window = scrollEl ?? window;
    target.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      target.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [prefersReducedMotion, rawScrollProgress]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="animora-about-heading"
      className={cn(
        "@3xl:sticky @3xl:top-0 z-10 overflow-hidden px-4 py-12 @md:px-6 @md:py-16 @3xl:px-8 @4xl:px-10 @4xl:py-20 transition-colors duration-300",
        isDark ? "bg-[#090B0C]" : "bg-white",
      )}
    >
      {/* Top Row: Label Left + Display Headline Right */}
      <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-4 @3xl:gap-8 items-start">
        <motion.div
          style={
            prefersReducedMotion ? undefined : { x: ratingX, opacity: scrollFade }
          }
          className="@3xl:col-span-4 pt-1.5 will-change-transform"
        >
          <span
            className={cn(
              "inline-block text-[11px] @2xl:text-[11.5px] font-medium tracking-[0.04em] uppercase",
              isDark ? "text-zinc-400" : "text-zinc-500",
            )}
          >
            (01) OUR ETHOS
          </span>
        </motion.div>

        <motion.div
          style={
            prefersReducedMotion ? undefined : { y: titleY, opacity: scrollFade }
          }
          className="@3xl:col-span-8 will-change-transform"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              id="animora-about-heading"
              className={cn(
                "m-0 text-[30px] @md:text-[38px] @3xl:text-[42px] @4xl:text-[48px] @5xl:text-[52px]",
                "leading-[1.06] tracking-[-0.035em] font-normal",
                isDark ? "text-white" : "text-zinc-950",
              )}
            >
              Beyond Surface —
              <br />
              Built for Velocity.
            </h2>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Row: Satisfaction Metric Left + 2 Square Images & Copy/CTA Right */}
      <div className="mt-10 @md:mt-14 @4xl:mt-16 grid grid-cols-1 @3xl:grid-cols-12 gap-8 items-end">
        {/* Bottom Left: 4.9 Rating & Avatars (glides left on scroll) */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: ratingX, opacity: scrollFade }
          }
          className="@3xl:col-span-4 pb-1 will-change-transform"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-end"
          >
          <div
            className={cn(
              "text-[48px] @md:text-[54px] @4xl:text-[60px] font-normal leading-none tracking-[-0.04em] tabular-nums",
              isDark ? "text-white" : "text-zinc-950",
            )}
          >
            4.9
          </div>

          <div
            className="mt-2.5 flex items-center gap-1"
            aria-label="4.9 out of 5 stars"
          >
            <StarGlyph filled isDark={isDark} />
            <StarGlyph filled isDark={isDark} />
            <StarGlyph filled isDark={isDark} />
            <StarGlyph filled isDark={isDark} />
            <StarGlyph filled={false} isDark={isDark} />
          </div>

          <div
            className={cn(
              "mt-3 text-[10px] @2xl:text-[10.5px] font-medium tracking-[0.04em] uppercase",
              isDark ? "text-zinc-400" : "text-zinc-500",
            )}
          >
            CLIENT RETENTION
          </div>

          <div className="mt-2.5 flex items-center">
            {ABOUT_AVATARS.map((avatar, index) => (
              <img
                key={avatar.src}
                src={avatar.src}
                alt={avatar.alt}
                loading="lazy"
                className={cn(
                  "h-8 w-8 rounded-full object-cover ring-2",
                  index > 0 && "-ml-2",
                  isDark ? "ring-[#090B0C]" : "ring-white",
                )}
              />
            ))}
            <span
              className={cn(
                "-ml-2 flex h-8 w-8 items-center justify-center rounded-full ring-2 text-[10.5px] font-medium tabular-nums",
                isDark
                  ? "bg-white text-zinc-950 ring-[#090B0C]"
                  : "bg-zinc-950 text-white ring-white",
              )}
            >
              40+
            </span>
          </div>
          </motion.div>
        </motion.div>

        {/* Bottom Right: Two Square Images + Description & Learn More CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="@3xl:col-span-8 grid grid-cols-1 @md:grid-cols-12 gap-5 @3xl:gap-6 items-start"
        >
          <div className="@md:col-span-7 grid grid-cols-2 gap-3 @2xl:gap-4">
            <div
              className={cn(
                "aspect-square overflow-hidden rounded-[18px] @2xl:rounded-[20px]",
                isDark ? "bg-zinc-900" : "bg-zinc-100",
              )}
            >
              <img
                src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796263448/1-1796263444852.jpg"
                alt="Sculptural glass sphere aesthetic"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div
              className={cn(
                "aspect-square overflow-hidden rounded-[18px] @2xl:rounded-[20px]",
                isDark ? "bg-zinc-900" : "bg-zinc-100",
              )}
            >
              <img
                src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796263496/2-1796263494327.jpg"
                alt="Translucent ice arch aesthetic"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: rightX, opacity: scrollFade }
            }
            className="@md:col-span-5 flex flex-col justify-start pt-0.5 will-change-transform"
          >
            <p
              className={cn(
                "m-0 text-[12.5px] @2xl:text-[13.5px] font-normal leading-[1.55]",
                isDark ? "text-zinc-300" : "text-zinc-600",
              )}
            >
              Built around clarity and craft, our studio turns complex ideas
              into memorable interfaces that earn trust effortlessly.
            </p>

            <div className="mt-5">
              <button
                type="button"
                className="group inline-flex items-center focus:outline-none"
              >
                <span
                  className={cn(
                    "inline-flex items-center justify-center rounded-full px-5 h-10 text-[12.5px] font-normal transition-colors",
                    isDark
                      ? "bg-white text-zinc-950 group-hover:bg-zinc-200"
                      : "bg-zinc-950 text-white group-hover:bg-zinc-800",
                  )}
                >
                  Explore Studio
                </span>
                <span
                  className={cn(
                    "-ml-1.5 inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300",
                    isDark
                      ? "bg-white text-zinc-950 group-hover:bg-zinc-200"
                      : "bg-zinc-950 text-white group-hover:bg-zinc-800",
                  )}
                >
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function CrosshairReticleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <path d="M12 2.5v3.2M12 18.3v3.2M2.5 12h3.2M18.3 12h3.2" />
    </svg>
  );
}

const ABOUT_SERVICE_IMAGE_1 =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796263448/1-1796263444852.jpg";
const ABOUT_SERVICE_IMAGE_2 =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796263496/2-1796263494327.jpg";

function SlidingCharacterText({
  text,
  baseDelay = 0.22,
  prefersReducedMotion,
}: {
  text: string;
  baseDelay?: number;
  prefersReducedMotion: boolean | null;
}) {
  if (prefersReducedMotion) {
    return <>{text}</>;
  }

  let runningCharIndex = 0;
  const words = text.split(" ");

  return (
    <>
      {words.map((word, wordIdx) => {
        const startIdx = runningCharIndex;
        runningCharIndex += word.length + 1;
        return (
          <span
            key={`${wordIdx}-${word}`}
            className="inline-block whitespace-nowrap"
          >
            {Array.from(word).map((char, charIdx) => (
              <motion.span
                key={charIdx}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.28,
                  delay: baseDelay + (startIdx + charIdx) * 0.009,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
            {wordIdx < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </>
  );
}

interface AnimoraServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

const ANIMORA_SERVICES: AnimoraServiceItem[] = [
  {
    id: "branding",
    title: "Brand Architecture",
    description:
      "We craft distinctive identity frameworks, geometric marks, and typographic systems that anchor your market presence.",
    image: ABOUT_SERVICE_IMAGE_1,
    tags: [
      "Type Systems",
      "Mark Design",
      "Identity Kits",
      "Art Direction",
      "Brand Voice",
    ],
  },
  {
    id: "uiux",
    title: "Product & Interface",
    description:
      "Great software is defined by how effortlessly it flows. We engineer tactile, high-clarity interfaces built for daily engagement.",
    image: ABOUT_SERVICE_IMAGE_2,
    tags: [
      "Rapid Prototyping",
      "Interface Systems",
      "User Journeys",
      "Design Tokens",
    ],
  },
  {
    id: "illustration",
    title: "3D & Visual Art",
    description:
      "Bespoke dimensional renders, expressive visual storytelling, and custom icon suites tailored to give your product soul.",
    image: ABOUT_SERVICE_IMAGE_1,
    tags: [
      "3D Renders",
      "Editorial Scenes",
      "Custom Icons",
      "Campaign Art",
      "Visual Worlds",
    ],
  },
  {
    id: "animation",
    title: "Kinetic Motion",
    description:
      "Choreographed UI transitions, expressive typography, and seamless motion loops that turn static screens into living stories.",
    image: ABOUT_SERVICE_IMAGE_2,
    tags: [
      "Launch Films",
      "Interactive Motion",
      "Social Reels",
      "Logo Reveals",
      "Micro-UX",
    ],
  },
];

const OUR_WORK_FILTERS = [
  "Everything",
  "Product & Interface",
  "Kinetic Motion",
  "Brand Architecture",
  "3D & Visual Art",
];

const ANIMORA_WORK_IMAGES = {
  taskmaster:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796530948/1-1796530942404.jpg",
  productivity:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796530945/2-1796530942402.jpg",
  fashion:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796530945/3-1796530942401.jpg",
  cashcraft:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796530945/4-1796530942399.jpg",
  tesseract:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796530945/3-1796530942401.jpg",
};

function ScrollStaggerLine({
  progress,
  range,
  fromX,
  prefersReducedMotion,
  className,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  fromX: number;
  prefersReducedMotion: boolean | null;
  className?: string;
  children: React.ReactNode;
}) {
  const x = useTransform(progress, range, [fromX, 0]);
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x, opacity }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

function AnimoraServicesSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [workQuery, setWorkQuery] = useState("");
  const [workFilter, setWorkFilter] = useState("Everything");
  const workShowcaseRef = useRef<HTMLDivElement>(null);
  const rawWorkProgress = useMotionValue(0);
  const smoothWorkProgress = useSpring(rawWorkProgress, {
    stiffness: 65,
    damping: 24,
    mass: 1.0,
  });

  const leftCardX = useTransform(smoothWorkProgress, [0, 0.42, 0.76, 1], [1250, 210, 210, 0]);
  const leftCardY = useTransform(smoothWorkProgress, [0, 0.42, 0.76, 1], [-780, -520, -180, 0]);
  const rightCardX = useTransform(smoothWorkProgress, [0, 0.42, 0.76, 1], [680, -20, -20, 0]);
  const rightCardY = useTransform(smoothWorkProgress, [0, 0.42, 0.76, 1], [-780, -520, -180, 0]);
  const bottomCardX = useTransform(smoothWorkProgress, [0, 0.42, 0.76, 1], [960, -100, -100, 0]);
  const bottomCardY = useTransform(smoothWorkProgress, [0, 0.42, 0.76, 1], [-780, -520, -180, 0]);
  const topCardsOpacity = useTransform(smoothWorkProgress, [0, 0.08, 1], [0.95, 1, 1]);
  const metaOpacity = useTransform(smoothWorkProgress, [0.86, 0.99], [0, 1]);
  const metaX = useTransform(smoothWorkProgress, [0.86, 1], [-110, 0]);
  const bottomMetaX = useTransform(smoothWorkProgress, [0.86, 1], [110, 0]);
  const workHeaderLeftX = useTransform(smoothWorkProgress, [0.46, 0.8], [-120, 0]);
  const workHeaderRightX = useTransform(smoothWorkProgress, [0.46, 0.8], [120, 0]);
  const workHeaderOpacity = useTransform(smoothWorkProgress, [0.46, 0.76], [0, 1]);

  const segment2Ref = useRef<HTMLDivElement>(null);
  const rawSegment2Progress = useMotionValue(0);
  const smoothSegment2Progress = useSpring(rawSegment2Progress, {
    stiffness: 75,
    damping: 25,
    mass: 0.85,
  });
  const seg2LeftX = useTransform(smoothSegment2Progress, [0, 1], [-120, 0]);
  const seg2RightX = useTransform(smoothSegment2Progress, [0, 1], [120, 0]);
  const seg2Opacity = useTransform(smoothSegment2Progress, [0, 0.35, 1], [0, 0.7, 1]);

  useEffect(() => {
    if (prefersReducedMotion) {
      rawWorkProgress.set(1);
      rawSegment2Progress.set(1);
      return;
    }
    const showcaseEl = workShowcaseRef.current;
    if (!showcaseEl) return;

    let scrollEl: HTMLElement | null = showcaseEl.parentElement;
    while (scrollEl) {
      const style = window.getComputedStyle(scrollEl);
      if (
        (style.overflowY === "auto" || style.overflowY === "scroll") &&
        scrollEl.scrollHeight > scrollEl.clientHeight + 2
      ) {
        break;
      }
      scrollEl = scrollEl.parentElement;
    }

    const updateProgress = () => {
      if (window.innerWidth < 768) {
        rawWorkProgress.set(1);
        rawSegment2Progress.set(1);
        return;
      }
      const containerRect = scrollEl
        ? scrollEl.getBoundingClientRect()
        : { top: 0, height: window.innerHeight };
      const elRect = showcaseEl.getBoundingClientRect();
      const viewportHeight = containerRect.height || window.innerHeight;
      const startTop = containerRect.top + viewportHeight * 1.85;
      const endTop = containerRect.top + viewportHeight * 0.18;
      const raw = (startTop - elRect.top) / (startTop - endTop);
      rawWorkProgress.set(Math.max(0, Math.min(1, raw)));

      const seg2El = segment2Ref.current;
      if (seg2El) {
        const seg2Rect = seg2El.getBoundingClientRect();
        const seg2Start = containerRect.top + viewportHeight * 0.96;
        const seg2End = containerRect.top + viewportHeight * 0.42;
        const seg2Raw = (seg2Start - seg2Rect.top) / (seg2Start - seg2End);
        rawSegment2Progress.set(Math.max(0, Math.min(1, seg2Raw)));
      }
    };

    updateProgress();
    if (scrollEl) {
      scrollEl.addEventListener("scroll", updateProgress, { passive: true });
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      if (scrollEl) {
        scrollEl.removeEventListener("scroll", updateProgress);
      }
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [prefersReducedMotion, rawWorkProgress, rawSegment2Progress]);

  return (
    <section
      id="services"
      aria-labelledby="animora-services-heading"
      className={cn(
        "relative z-20 w-full overflow-hidden rounded-[22px] @md:rounded-[28px] @4xl:rounded-[34px]",
        "px-5 py-10 @md:px-8 @md:py-14 @4xl:px-12 @4xl:py-16 text-white",
        isDark ? "bg-[#111316] border border-white/10" : "bg-[#060608]",
      )}
    >
      {/* Top Header: (02) OUR SERVICES + Precision - Crafted Designs + Reticle Icons */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-block text-[11px] @2xl:text-[11.5px] font-medium tracking-[0.04em] uppercase text-zinc-400">
            (02) CAPABILITIES
          </span>
          <motion.h2
            id="animora-services-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 @md:mt-4 m-0 text-[28px] @md:text-[38px] @3xl:text-[44px] @4xl:text-[50px] leading-[1.08] tracking-[-0.035em] font-normal text-white"
          >
            Systems - Built to Scale
          </motion.h2>
        </div>

        <div
          className="flex items-center gap-2 pt-1 text-zinc-400 shrink-0"
          aria-hidden="true"
        >
          <CrosshairReticleIcon />
          <CrosshairReticleIcon />
        </div>
      </div>

      {/* Divider */}
      <div className="mt-8 @md:mt-11 border-t border-white/10" />

      {/* Service Rows */}
      <div className="divide-y divide-white/10">
        {ANIMORA_SERVICES.map((service, rowIdx) => {
          const isHovered = hoveredService === service.id;
          const repeatedTags = [...service.tags, ...service.tags];

          return (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              onClick={() =>
                setHoveredService((prev) =>
                  prev === service.id ? null : service.id,
                )
              }
              className="group w-full py-8 @md:py-11 @4xl:py-14 flex flex-col gap-5 @md:gap-6 cursor-pointer transition-colors"
            >
              {/* Main Row: Left Center-Zoom Preview Image (on hover) + Title/Description + Right Arrow */}
              <div className="flex items-start justify-between gap-4">
                <div
                  className={cn(
                    "relative flex-1 min-w-0 transition-[min-height] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isHovered && "@md:min-h-[175px] @4xl:min-h-[205px]",
                  )}
                >
                  <AnimatePresence initial={false}>
                    {isHovered && (
                      <motion.div
                        key={`${service.id}-preview`}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { scale: 0.45, opacity: 0 }
                        }
                        animate={{ scale: 1, opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { scale: 0.45, opacity: 0 }
                        }
                        transition={{
                          duration: 0.68,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "center center" }}
                        className="mb-4 @md:mb-0 @md:absolute @md:left-0 @md:top-0 w-full @sm:w-[260px] @md:w-[250px] @4xl:w-[290px] h-[170px] @sm:h-[155px] @md:h-[175px] @4xl:h-[205px] overflow-hidden rounded-[14px] @md:rounded-[18px] bg-zinc-900 pointer-events-none"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div
                    className={cn(
                      "min-w-0 transition-[padding] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isHovered ? "@md:pl-[278px] @4xl:pl-[318px]" : "pl-0",
                    )}
                  >
                    <div className="max-w-[460px]">
                      <span className="block text-[21px] @md:text-[28px] @4xl:text-[32px] font-light tracking-[-0.025em] text-zinc-300 group-hover:text-white transition-colors">
                        {service.title}
                      </span>

                      <AnimatePresence initial={false}>
                        {isHovered && (
                          <motion.p
                            key={`${service.id}-desc`}
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1 }
                                : { opacity: 0, height: 0, marginTop: 0, x: 8 }
                            }
                            animate={{
                              opacity: 1,
                              height: "auto",
                              marginTop: 12,
                              x: 0,
                            }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, height: 0, marginTop: 0, x: 8 }
                            }
                            transition={{
                              duration: 0.68,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="m-0 overflow-hidden text-[12px] @2xl:text-[13px] leading-[1.55] text-zinc-400"
                          >
                            <SlidingCharacterText
                              text={service.description}
                              baseDelay={0.22}
                              prefersReducedMotion={prefersReducedMotion}
                            />
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label={`Explore ${service.title}`}
                  className={cn(
                    "inline-flex h-9 w-9 @md:h-10 @md:w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    isHovered
                      ? "border-white/30 bg-white/10 text-white"
                      : "border-white/12 bg-white/[0.02] text-zinc-400 group-hover:border-white/30 group-hover:bg-white/10 group-hover:text-white",
                  )}
                >
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>

              {/* Bottom Right: Continuous Right-to-Left Tag Marquee */}
              <div className="flex justify-end">
                <div
                  className="relative w-full @md:w-[56%] @3xl:w-[46%] overflow-hidden"
                  style={{
                    maskImage:
                      "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
                  }}
                >
                  {prefersReducedMotion ? (
                    <div className="flex flex-wrap justify-end gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] font-normal text-zinc-300 whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <motion.div
                      className="flex w-max will-change-transform"
                      animate={{ x: ["0%", "-50%"] }}
                      transition={{
                        duration: 42 + rowIdx * 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <div className="flex shrink-0 items-center gap-2 pr-2">
                        {repeatedTags.map((tag, idx) => (
                          <span
                            key={`${service.id}-a-${idx}`}
                            className="inline-flex shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] font-normal text-zinc-300 whitespace-nowrap"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div
                        aria-hidden="true"
                        className="flex shrink-0 items-center gap-2 pr-2"
                      >
                        {repeatedTags.map((tag, idx) => (
                          <span
                            key={`${service.id}-b-${idx}`}
                            className="inline-flex shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] font-normal text-zinc-300 whitespace-nowrap"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* (03) OUR WORK Header + Search & Filter (Staggered Line-by-Line) */}
      <div
        id="project"
        className="mt-14 @md:mt-20 @4xl:mt-24 pt-6 grid grid-cols-1 @3xl:grid-cols-12 gap-8 items-end"
      >
        <div className="@3xl:col-span-6">
          <ScrollStaggerLine
            progress={smoothWorkProgress}
            range={[0.44, 0.72]}
            fromX={-120}
            prefersReducedMotion={prefersReducedMotion}
          >
            <span className="inline-block text-[11px] @2xl:text-[11.5px] font-medium tracking-[0.04em] uppercase text-zinc-400">
              (03) SELECTED WORK
            </span>
          </ScrollStaggerLine>
          <h2 className="mt-3 @md:mt-4 m-0 text-[30px] @md:text-[40px] @3xl:text-[46px] @4xl:text-[52px] leading-[1.06] tracking-[-0.035em] font-normal text-white">
            <ScrollStaggerLine
              progress={smoothWorkProgress}
              range={[0.5, 0.78]}
              fromX={-120}
              prefersReducedMotion={prefersReducedMotion}
            >
              Sharp, Fluid &amp;
            </ScrollStaggerLine>
            <ScrollStaggerLine
              progress={smoothWorkProgress}
              range={[0.56, 0.84]}
              fromX={-120}
              prefersReducedMotion={prefersReducedMotion}
            >
              Memorable.
            </ScrollStaggerLine>
          </h2>
        </div>

        <div className="@3xl:col-span-5 @3xl:col-start-8 flex flex-col gap-5 pb-1">
          {/* Search Input Row */}
          <ScrollStaggerLine
            progress={smoothWorkProgress}
            range={[0.48, 0.76]}
            fromX={120}
            prefersReducedMotion={prefersReducedMotion}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="border-b border-white/15 pb-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <Search className="h-4 w-4 text-zinc-400 shrink-0" />
                <input
                  type="text"
                  value={workQuery}
                  onChange={(e) => setWorkQuery(e.target.value)}
                  placeholder="Filter case studies..."
                  aria-label="Filter case studies"
                  className="w-full bg-transparent text-[13px] text-white placeholder:text-zinc-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-zinc-200 hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <span>Find</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </ScrollStaggerLine>

          {/* Filter Pills Row: Infinite Right-to-Left Marquee (no scrollbar) */}
          <ScrollStaggerLine
            progress={smoothWorkProgress}
            range={[0.56, 0.84]}
            fromX={120}
            prefersReducedMotion={prefersReducedMotion}
          >
            <div className="flex items-center gap-3 min-w-0">
            <span className="text-[11.5px] text-zinc-400 shrink-0">
              Discipline :
            </span>
            <div
              className="relative flex-1 min-w-0 overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 84%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 84%, transparent 100%)",
              }}
            >
              {prefersReducedMotion ? (
                <div className="flex flex-wrap items-center gap-2">
                  {OUR_WORK_FILTERS.map((filter) => {
                    const isSelected = workFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setWorkFilter(filter)}
                        className={cn(
                          "inline-flex shrink-0 items-center rounded-full border px-4 py-1.5 text-[11.5px] font-normal whitespace-nowrap transition-colors cursor-pointer",
                          isSelected
                            ? "border-white/25 bg-white/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                            : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:border-white/20",
                        )}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <motion.div
                  className="flex w-max will-change-transform"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{
                    duration: 42,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {[0, 1].map((dupIdx) => (
                    <div
                      key={dupIdx}
                      aria-hidden={dupIdx === 1}
                      className="flex shrink-0 items-center gap-2 pr-2"
                    >
                      {[...OUR_WORK_FILTERS, ...OUR_WORK_FILTERS].map(
                        (filter, idx) => {
                          const isSelected = workFilter === filter;
                          return (
                            <button
                              key={`${dupIdx}-${filter}-${idx}`}
                              type="button"
                              onClick={() => setWorkFilter(filter)}
                              className={cn(
                                "inline-flex shrink-0 items-center rounded-full border px-4 py-1.5 text-[11.5px] font-normal whitespace-nowrap transition-colors cursor-pointer",
                                isSelected
                                  ? "border-white/25 bg-white/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:border-white/20",
                              )}
                            >
                              {filter}
                            </button>
                          );
                        },
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
            </div>
          </ScrollStaggerLine>
        </div>
      </div>

      {/* (03) OUR WORK Showcase: 2 Images Emerge Over Animation Row & Split Apart on Scroll */}
      <div ref={workShowcaseRef} className="relative z-20 mt-10 @md:mt-14 space-y-8 @md:space-y-10">
        {/* Top Row: Image 1 (Left) + Antonio V. Metadata (Center) + Image 2 (Right) */}
        <div className="grid grid-cols-1 @md:grid-cols-12 gap-6 @3xl:gap-7 items-stretch">
          {/* Left Card: Taskmaster Laptop */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: leftCardX, y: leftCardY, opacity: topCardsOpacity }
            }
            className="@md:col-span-4 relative z-20 will-change-transform"
          >
            <div className="group relative aspect-square min-h-[260px] @md:min-h-[300px] @4xl:min-h-[340px] w-full overflow-hidden rounded-[18px] @md:rounded-[20px] bg-zinc-950 border border-white/10">
              <img
                src={ANIMORA_WORK_IMAGES.taskmaster}
                alt="Taskmaster Landing Page"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Center Metadata Column: Antonio V. (Staggered Line-by-Line from Left) */}
          <div className="@md:col-span-3 relative z-10 flex flex-col justify-between py-1">
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              <ScrollStaggerLine
                progress={smoothWorkProgress}
                range={[0.82, 0.92]}
                fromX={-110}
                prefersReducedMotion={prefersReducedMotion}
                className="col-span-2 grid grid-cols-2 gap-x-4"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                    <User className="h-3 w-3 text-zinc-500" />
                    <span>Founder</span>
                  </div>
                  <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                    Julian Hayes
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                    <Calendar className="h-3 w-3 text-zinc-500" />
                    <span>Launch</span>
                  </div>
                  <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal tabular-nums text-white">
                    2026
                  </div>
                </div>
              </ScrollStaggerLine>

              <ScrollStaggerLine
                progress={smoothWorkProgress}
                range={[0.86, 0.96]}
                fromX={-110}
                prefersReducedMotion={prefersReducedMotion}
                className="col-span-2"
              >
                <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                  <MapPin className="h-3 w-3 text-zinc-500" />
                  <span>Origin</span>
                </div>
                <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                  Zurich, Switzerland
                </div>
              </ScrollStaggerLine>
            </div>

            <ScrollStaggerLine
              progress={smoothWorkProgress}
              range={[0.9, 1]}
              fromX={-110}
              prefersReducedMotion={prefersReducedMotion}
            >
              <div className="mt-6 @md:mt-0 text-[14px] @4xl:text-[15.5px] font-normal tracking-[-0.015em] text-zinc-100">
                Nordic Cloud Suite
              </div>
            </ScrollStaggerLine>
          </div>

          {/* Right Card: Mobile Productivity App */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: rightCardX, y: rightCardY, opacity: topCardsOpacity }
            }
            className="@md:col-span-5 relative z-20 will-change-transform"
          >
            <div className="group relative aspect-square min-h-[260px] @md:min-h-[300px] @4xl:min-h-[340px] w-full overflow-hidden rounded-[18px] @md:rounded-[20px] bg-zinc-950 border border-white/10">
              <img
                src={ANIMORA_WORK_IMAGES.productivity}
                alt="Start Your Day Mobile App"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Centered within Top Row Width (Alex P. Metadata + 3rd Fashion Card with Play Video) */}
        <div className="grid grid-cols-1 @md:grid-cols-12 gap-6 @3xl:gap-7 items-stretch">
          {/* Left Metadata (Staggered Line-by-Line from Behind 3rd Image) */}
          <div className="@md:col-span-3 @md:col-start-3 relative z-10 flex flex-col justify-between py-1">
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              <ScrollStaggerLine
                progress={smoothWorkProgress}
                range={[0.82, 0.92]}
                fromX={110}
                prefersReducedMotion={prefersReducedMotion}
                className="col-span-2 grid grid-cols-2 gap-x-4"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                    <User className="h-3 w-3 text-zinc-500" />
                    <span>Founder</span>
                  </div>
                  <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                    Clara Bennett
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                    <Calendar className="h-3 w-3 text-zinc-500" />
                    <span>Launch</span>
                  </div>
                  <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal tabular-nums text-white">
                    2025
                  </div>
                </div>
              </ScrollStaggerLine>

              <ScrollStaggerLine
                progress={smoothWorkProgress}
                range={[0.86, 0.96]}
                fromX={110}
                prefersReducedMotion={prefersReducedMotion}
                className="col-span-2"
              >
                <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                  <MapPin className="h-3 w-3 text-zinc-500" />
                  <span>Origin</span>
                </div>
                <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                  Toronto, Canada
                </div>
              </ScrollStaggerLine>
            </div>

            <ScrollStaggerLine
              progress={smoothWorkProgress}
              range={[0.9, 1]}
              fromX={110}
              prefersReducedMotion={prefersReducedMotion}
            >
              <div className="mt-6 @md:mt-0 text-[14px] @4xl:text-[15.5px] font-normal tracking-[-0.015em] text-zinc-100">
                Atelier Commerce
              </div>
            </ScrollStaggerLine>
          </div>

          {/* 3rd Image Card Centered Below Top 2 Cards, Shifts Right on Split */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: bottomCardX, y: bottomCardY, opacity: topCardsOpacity }
            }
            className="@md:col-span-6 relative z-20 will-change-transform"
          >
            <div className="group relative aspect-square min-h-[280px] @md:min-h-[320px] @4xl:min-h-[360px] w-full overflow-hidden rounded-[18px] @md:rounded-[20px] bg-zinc-950 border border-white/10">
              <img
                src={ANIMORA_WORK_IMAGES.fashion}
                alt="Kanso Editorial Store"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <button
                type="button"
                aria-label="Watch Reel"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[76px] w-[76px] @md:h-[88px] @md:w-[88px] items-center justify-center rounded-full bg-white text-[11px] @md:text-[11.5px] font-medium text-zinc-950 shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 cursor-pointer"
              >
                Watch Reel
              </button>
            </div>
          </motion.div>
        </div>

        {/* Next Segment: Tall CashCraft App Left + Tesseract & CashCraft Details Right */}
        <div
          ref={segment2Ref}
          className="pt-2 @md:pt-4 grid grid-cols-1 @md:grid-cols-12 gap-6 @3xl:gap-7 items-stretch"
        >
          {/* Left Tall Portrait Card: CashCraft App (scroll-linked from left) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: seg2LeftX, opacity: seg2Opacity }
            }
            className="@md:col-span-5 will-change-transform"
          >
            <div className="relative aspect-[4/4.5] @md:aspect-auto @md:h-full @md:min-h-[430px] @4xl:min-h-[480px] w-full overflow-hidden rounded-[18px] @md:rounded-[22px] bg-zinc-950 border border-white/10">
              <img
                src={ANIMORA_WORK_IMAGES.cashcraft}
                alt="CashCraft App"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column: Top (Tesseract Image + Claire R.) & Bottom (Hirono C. + Editorial Copy) */}
          <div className="@md:col-span-7 flex flex-col justify-between gap-8 @md:gap-10">
            {/* Top-Right Sub-Row (scroll-linked from left) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: seg2LeftX, opacity: seg2Opacity }
              }
              className="grid grid-cols-1 @sm:grid-cols-12 gap-5 @3xl:gap-6 items-stretch will-change-transform"
            >
              <div className="@sm:col-span-6">
                <div className="relative aspect-square min-h-[240px] @sm:min-h-[250px] @4xl:min-h-[280px] w-full overflow-hidden rounded-[18px] @md:rounded-[20px] bg-zinc-950 border border-white/10">
                  <img
                    src={ANIMORA_WORK_IMAGES.tesseract}
                    alt="Tesseract Landing Page"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="@sm:col-span-6 flex flex-col justify-between py-1">
                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                  <ScrollStaggerLine
                    progress={smoothSegment2Progress}
                    range={[0.1, 0.65]}
                    fromX={-100}
                    prefersReducedMotion={prefersReducedMotion}
                    className="col-span-2 grid grid-cols-2 gap-x-4"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                        <User className="h-3 w-3 text-zinc-500" />
                        <span>Founder</span>
                      </div>
                      <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                        Lucas Moreau
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                        <Calendar className="h-3 w-3 text-zinc-500" />
                        <span>Launch</span>
                      </div>
                      <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal tabular-nums text-white">
                        2026
                      </div>
                    </div>
                  </ScrollStaggerLine>

                  <ScrollStaggerLine
                    progress={smoothSegment2Progress}
                    range={[0.2, 0.75]}
                    fromX={-100}
                    prefersReducedMotion={prefersReducedMotion}
                    className="col-span-2"
                  >
                    <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                      <MapPin className="h-3 w-3 text-zinc-500" />
                      <span>Origin</span>
                    </div>
                    <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                      Paris, France
                    </div>
                  </ScrollStaggerLine>
                </div>

                <ScrollStaggerLine
                  progress={smoothSegment2Progress}
                  range={[0.3, 0.85]}
                  fromX={-100}
                  prefersReducedMotion={prefersReducedMotion}
                >
                  <div className="mt-6 @sm:mt-0">
                    <div className="text-[14px] @4xl:text-[15.5px] font-normal tracking-[-0.015em] text-zinc-100">
                      Prism Data Studio
                    </div>
                    <div className="mt-1 text-[11px] text-zinc-500">
                      Product &amp; Interface
                    </div>
                  </div>
                </ScrollStaggerLine>
              </div>
            </motion.div>

            {/* Bottom-Right Sub-Row */}
            <div className="grid grid-cols-1 @sm:grid-cols-12 gap-5 @3xl:gap-6 items-end pt-2">
              <div className="@sm:col-span-6 flex flex-col justify-between gap-8 @md:gap-12">
                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                  <ScrollStaggerLine
                    progress={smoothSegment2Progress}
                    range={[0.25, 0.78]}
                    fromX={-100}
                    prefersReducedMotion={prefersReducedMotion}
                    className="col-span-2 grid grid-cols-2 gap-x-4"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                        <User className="h-3 w-3 text-zinc-500" />
                        <span>Founder</span>
                      </div>
                      <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                        Sora Takahashi
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                        <Calendar className="h-3 w-3 text-zinc-500" />
                        <span>Launch</span>
                      </div>
                      <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal tabular-nums text-white">
                        2026
                      </div>
                    </div>
                  </ScrollStaggerLine>

                  <ScrollStaggerLine
                    progress={smoothSegment2Progress}
                    range={[0.35, 0.88]}
                    fromX={-100}
                    prefersReducedMotion={prefersReducedMotion}
                    className="col-span-2"
                  >
                    <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                      <MapPin className="h-3 w-3 text-zinc-500" />
                      <span>Origin</span>
                    </div>
                    <div className="mt-1 text-[13px] @4xl:text-[14px] font-normal text-white">
                      Osaka, Japan
                    </div>
                  </ScrollStaggerLine>
                </div>

                <ScrollStaggerLine
                  progress={smoothSegment2Progress}
                  range={[0.45, 0.96]}
                  fromX={-100}
                  prefersReducedMotion={prefersReducedMotion}
                >
                  <div>
                    <div className="text-[14px] @4xl:text-[15.5px] font-normal tracking-[-0.015em] text-zinc-100">
                      VaultPay Mobile
                    </div>
                    <div className="mt-1 text-[11px] text-zinc-500">
                      Product &amp; Interface
                    </div>
                  </div>
                </ScrollStaggerLine>
              </div>

              <div className="@sm:col-span-6 pb-0.5 text-[12px] @md:text-[12.5px] leading-[1.6] text-zinc-400">
                <ScrollStaggerLine
                  progress={smoothSegment2Progress}
                  range={[0.32, 0.82]}
                  fromX={110}
                  prefersReducedMotion={prefersReducedMotion}
                >
                  We engineer interfaces that don&apos;t just impress—they
                </ScrollStaggerLine>
                <ScrollStaggerLine
                  progress={smoothSegment2Progress}
                  range={[0.42, 0.91]}
                  fromX={110}
                  prefersReducedMotion={prefersReducedMotion}
                >
                  perform. Sharpen your positioning, accelerate
                </ScrollStaggerLine>
                <ScrollStaggerLine
                  progress={smoothSegment2Progress}
                  range={[0.52, 0.99]}
                  fromX={110}
                  prefersReducedMotion={prefersReducedMotion}
                >
                  growth, and command attention.
                </ScrollStaggerLine>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface AnimoraTestimonialItem {
  id: string;
  author: string;
  quote: string;
  image: string;
}

const ANIMORA_TESTIMONIALS: AnimoraTestimonialItem[] = [
  {
    id: "brenda",
    author: "Camille Dubois",
    quote:
      "From the very first prototype, their team grasped our product vision better than anyone we had ever hired. The resulting experience feels effortless, crisp, and engineered to elevate our brand for years to come.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_480,h_480,c_fill,g_face/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  },
  {
    id: "clarence",
    author: "Ethan Gallagher",
    quote:
      "Every single layout decision carried clear strategic intent behind it. Our onboarding drop-off fell by more than half right after launch, and customers constantly praise how fluid and responsive the platform feels.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_480,h_480,c_fill,g_face/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  },
  {
    id: "marcus",
    author: "Maya Lin",
    quote:
      "Partnering with them gave our entire brand a cohesive voice across both web and mobile. Their engineering handoff was spotless, and our product release velocity doubled almost overnight across every core team.",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_480,h_480,c_fill,g_face/v1790082180/pexels-photo-1520760-1790082180553.jpg",
  },
];

// Non-sequential per-line delays so lines zoom in randomly (e.g., 1st -> 3rd -> 5th -> 2nd -> 4th)
const TESTIMONIAL_LINE_DELAYS: number[][] = [
  [0.0, 0.36, 0.12, 0.48, 0.24],
  [0.2, 0.0, 0.42, 0.1, 0.32],
  [0.1, 0.36, 0.0, 0.46, 0.22],
];

function AnimoraVisualLineQuote({
  id,
  quote,
  activeIndex,
  isDark,
  isInView,
  prefersReducedMotion,
}: {
  id: string;
  quote: string;
  activeIndex: number;
  isDark: boolean;
  isInView: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [visualLines, setVisualLines] = useState<string[]>([quote]);

  useLayoutEffect(() => {
    const measureEl = measureRef.current;
    if (!measureEl) return;

    const computeLines = () => {
      const spans = Array.from(
        measureEl.querySelectorAll<HTMLSpanElement>("[data-word]"),
      );
      if (spans.length === 0) return;

      const lines: string[] = [];
      let currentTop: number | null = null;
      let currentWords: string[] = [];

      for (const span of spans) {
        const top = span.getBoundingClientRect().top;
        const word = span.dataset.word ?? "";
        if (currentTop === null || Math.abs(top - currentTop) <= 6) {
          if (currentTop === null) currentTop = top;
          currentWords.push(word);
        } else {
          lines.push(currentWords.join(" "));
          currentTop = top;
          currentWords = [word];
        }
      }
      if (currentWords.length > 0) {
        lines.push(currentWords.join(" "));
      }
      setVisualLines(lines.length > 0 ? lines : [quote]);
    };

    computeLines();
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) computeLines();
    });

    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(computeLines);
    ro.observe(measureEl);

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [quote]);

  const quoteClasses = cn(
    "m-0 w-full text-[15.5px] @sm:text-[17.5px] @md:text-[22px] @3xl:text-[28px] @4xl:text-[32px]",
    "leading-[1.34] tracking-[-0.03em] font-normal",
    isDark ? "text-white" : "text-zinc-950",
  );

  const lineDelays =
    TESTIMONIAL_LINE_DELAYS[activeIndex % TESTIMONIAL_LINE_DELAYS.length];

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Hidden continuous text measurer to detect natural visual line breaks */}
      <p
        ref={measureRef}
        aria-hidden="true"
        className={cn(
          quoteClasses,
          "pointer-events-none invisible absolute left-0 right-1 top-0",
        )}
      >
        {quote.split(" ").map((word, idx) => (
          <React.Fragment key={idx}>
            <span data-word={word} className="inline-block whitespace-nowrap">
              {word}
            </span>{" "}
          </React.Fragment>
        ))}
      </p>

      <blockquote className={cn(quoteClasses, "space-y-1.5 @md:space-y-2.5")}>
        {visualLines.map((line, lineIdx) => {
          const delay = lineDelays[lineIdx % lineDelays.length];
          return (
            <motion.span
              key={`${id}-line-${lineIdx}`}
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.55 }
              }
              animate={
                prefersReducedMotion || isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.55 }
              }
              transition={{
                duration: 0.95,
                delay: prefersReducedMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "center center" }}
              className="block w-full"
            >
              {line}
            </motion.span>
          );
        })}
      </blockquote>
    </div>
  );
}

function QuoteMarkGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 22"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-5 w-6 @md:h-6 @md:w-7 shrink-0", className)}
    >
      <path d="M2 0h8a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H4.2V13c0 2.5 1.4 4.1 4.1 4.1H10a1.8 1.8 0 0 1 0 3.6H8.1C3.2 20.7 0 17.4 0 12.6V2a2 2 0 0 1 2-2zm16 0h8a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2h-5.8V13c0 2.5 1.4 4.1 4.1 4.1H26a1.8 1.8 0 0 1 0 3.6h-1.9c-4.9 0-8.1-3.3-8.1-8.1V2a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function AnimoraTestimonialSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ANIMORA_TESTIMONIALS[activeIndex];
  const nextIndex = (activeIndex + 1) % ANIMORA_TESTIMONIALS.length;
  const next = ANIMORA_TESTIMONIALS[nextIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + ANIMORA_TESTIMONIALS.length) % ANIMORA_TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ANIMORA_TESTIMONIALS.length);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonial"
      aria-label="Client testimonials"
      className={cn(
        "relative z-20 px-4 py-14 @md:px-6 @md:py-20 @3xl:px-8 @4xl:px-10 @4xl:py-24 transition-colors duration-300",
        isDark ? "bg-[#090B0C]" : "bg-white",
      )}
    >
      <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-8 @3xl:gap-8 items-stretch">
        {/* Left Column: Active Portrait + Label + Prev/Next Buttons */}
        <div className="@3xl:col-span-3 flex flex-row @3xl:flex-col items-end @3xl:items-start justify-between gap-4">
          <div>
            <div
              className={cn(
                "relative w-[104px] @sm:w-[125px] @md:w-[155px] @4xl:w-[170px] aspect-square overflow-hidden rounded-[16px] @md:rounded-[18px]",
                isDark ? "bg-zinc-900" : "bg-zinc-100",
              )}
            >
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.author}
                  initial={
                    prefersReducedMotion ? false : { x: "100%", opacity: 0.4 }
                  }
                  animate={
                    prefersReducedMotion || isInView
                      ? { x: "0%", opacity: 1 }
                      : { x: "100%", opacity: 0.4 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { x: "-100%", opacity: 0.4 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>
            </div>

            <div
              className={cn(
                "mt-3 @md:mt-3.5 text-[10.5px] @2xl:text-[11px] font-medium tracking-[0.04em] uppercase",
                isDark ? "text-zinc-400" : "text-zinc-500",
              )}
            >
              (04) PARTNER FEEDBACK
            </div>
          </div>

          <div className="@3xl:mt-16 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
                isDark
                  ? "border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white"
                  : "border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
              )}
            >
              <ArrowDownLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
                isDark
                  ? "border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white"
                  : "border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
              )}
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right Columns: Quote Mark + Editorial Quote + Author + Next Slide Card */}
        <div className="@3xl:col-span-9 flex flex-col justify-between">
          <div className="flex flex-col @md:flex-row items-start gap-3 @md:gap-7 @4xl:gap-10">
            <QuoteMarkGlyph
              className={cn(
                "@md:mt-1.5",
                isDark ? "text-white" : "text-zinc-950",
              )}
            />

            <div className="flex-1 min-w-0 w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <AnimoraVisualLineQuote
                    id={current.id}
                    quote={current.quote}
                    activeIndex={activeIndex}
                    isDark={isDark}
                    isInView={isInView}
                    prefersReducedMotion={prefersReducedMotion}
                  />

                  <div className="mt-7 w-fit min-w-[180px] overflow-hidden">
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { x: 110, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion || isInView
                          ? { x: 0, opacity: 1 }
                          : { x: 110, opacity: 0 }
                      }
                      transition={{
                        duration: 0.72,
                        delay: prefersReducedMotion ? 0 : 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "text-[15px] @2xl:text-[17px] font-normal",
                        isDark ? "text-zinc-400" : "text-zinc-600",
                      )}
                    >
                      - {current.author}
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom-Right: Next Slide Thumbnail Preview */}
          <div className="mt-10 @md:mt-12 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next slide: ${next.author}`}
              className="group flex items-end gap-3.5 text-right focus:outline-none"
            >
              <div className="pb-1 leading-tight">
                <div
                  className={cn(
                    "inline-flex items-center justify-end gap-1 text-[11px] font-medium",
                    isDark ? "text-zinc-400" : "text-zinc-500",
                  )}
                >
                  <span>Next Story</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-0.5 min-w-0 @sm:min-w-[140px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={next.id}
                      initial={
                        prefersReducedMotion ? false : { x: -110, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion || isInView
                          ? { x: 0, opacity: 1 }
                          : { x: -110, opacity: 0 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { x: 24, opacity: 0 }
                      }
                      transition={{
                        duration: 0.72,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "text-[12px] font-medium transition-colors",
                        isDark
                          ? "text-zinc-200 group-hover:text-white"
                          : "text-zinc-800 group-hover:text-zinc-950",
                      )}
                    >
                      {next.author}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div
                className={cn(
                  "relative w-[125px] @md:w-[150px] @4xl:w-[168px] aspect-[16/11] overflow-hidden rounded-[14px] @md:rounded-[16px]",
                  isDark ? "bg-zinc-900" : "bg-zinc-100",
                )}
              >
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={next.id}
                    src={next.image}
                    alt={next.author}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { x: "100%", opacity: 0.4 }
                    }
                    animate={
                      prefersReducedMotion || isInView
                        ? { x: "0%", opacity: 1 }
                        : { x: "100%", opacity: 0.4 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { x: "-100%", opacity: 0.4 }
                    }
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </AnimatePresence>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINK_COLUMNS = [
  {
    heading: "NAVIGATE",
    links: ["Studio", "Philosophy", "Capabilities", "Showcase", "Reviews"],
  },
  {
    heading: "COMPANY",
    links: ["Retainers", "Open Roles", "Journal"],
  },
  {
    heading: "ARCHIVE",
    links: ["Case Studies", "Design Tokens", "Playbook"],
  },
];

function AnimoraFooterSection({
  isDark,
  prefersReducedMotion,
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.15 });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  const revealProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
          transition: {
            duration: 0.92,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <footer
      ref={footerRef}
      aria-label="Site footer"
      className={cn(
        "relative z-20 w-full overflow-hidden rounded-[22px] @md:rounded-[28px] @4xl:rounded-[34px]",
        "px-5 pt-10 pb-6 @md:px-8 @md:pt-14 @md:pb-8 @4xl:px-12 @4xl:pt-16 @4xl:pb-9 text-white",
        isDark ? "bg-[#111316] border border-white/10" : "bg-[#060608]",
      )}
    >
      {/* Top Row: Headline + Tilted Image Card + Email Input Left | 2x2 Contact Info Right */}
      <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-10 @3xl:gap-8 items-start">
        {/* Left Side */}
        <div className="@3xl:col-span-7">
          <div className="relative flex items-start">
            <motion.h2
              initial={
                prefersReducedMotion ? false : { x: -110, opacity: 0 }
              }
              animate={
                prefersReducedMotion || isInView
                  ? { x: 0, opacity: 1 }
                  : { x: -110, opacity: 0 }
              }
              transition={{
                duration: 1.45,
                delay: prefersReducedMotion ? 0 : 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 m-0 text-[24px] @sm:text-[28px] @md:text-[31px] @3xl:text-[33px] @4xl:text-[37px] leading-[1.08] tracking-[-0.035em] font-normal text-white @md:whitespace-nowrap"
            >
              Ready to Build
              <br />
              What&apos;s Next.
            </motion.h2>

            {/* Stacked Tilted Image Accent */}
            <div
              aria-hidden="true"
              className="relative z-20 hidden @md:block shrink-0 mt-1 -ml-2"
            >
              <motion.div
                initial={
                  prefersReducedMotion ? false : { scale: 0, opacity: 0 }
                }
                animate={
                  prefersReducedMotion || isInView
                    ? { scale: [0, 1.22, 0.89, 1], opacity: [0, 1, 1, 1] }
                    : { scale: 0, opacity: 0 }
                }
                transition={{
                  duration: 1.05,
                  delay: prefersReducedMotion ? 0 : 0.08,
                  times: [0, 0.35, 0.7, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 z-0"
              >
                <div className="h-full w-full -translate-x-4 translate-y-3 -rotate-[16deg] rounded-[14px] @md:rounded-[16px] bg-zinc-600/45 border border-white/10" />
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { scale: 0, opacity: 0 }
                }
                animate={
                  prefersReducedMotion || isInView
                    ? { scale: [0, 1.22, 0.89, 1], opacity: [0, 1, 1, 1] }
                    : { scale: 0, opacity: 0 }
                }
                transition={{
                  duration: 1.15,
                  delay: prefersReducedMotion ? 0 : 0.3,
                  times: [0, 0.35, 0.7, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10"
              >
                <div className="relative h-[104px] w-[100px] @md:h-[124px] @md:w-[118px] rotate-[15deg] overflow-hidden rounded-[14px] @md:rounded-[16px] shadow-xl">
                  <img
                    src={ABOUT_SERVICE_IMAGE_2}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={prefersReducedMotion ? false : { x: -110, opacity: 0 }}
            animate={
              prefersReducedMotion || isInView
                ? { x: 0, opacity: 1 }
                : { x: -110, opacity: 0 }
            }
            transition={{
              duration: 1.45,
              delay: prefersReducedMotion ? 0 : 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-8 @md:mt-10 max-w-[300px] border-b border-white/20 pb-2.5 flex items-center justify-between gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder={
                submitted ? "Got it! We'll reach out soon." : "Drop your email"
              }
              aria-label="Drop your email"
              className="w-full bg-transparent text-[12.5px] @md:text-[13px] text-white placeholder:text-zinc-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit email"
              className="shrink-0 text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.form>
        </div>

        {/* Right Side: 2x2 Contact Grid (aligned with ARCHIVE right edge) */}
        <div className="@3xl:col-span-5 grid grid-cols-1 @sm:grid-cols-2 gap-x-6 @md:gap-x-8 gap-y-6 @md:gap-y-8">
          <div>
            <motion.div
              {...revealProps(0.08)}
              className="text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-500"
            >
              STUDIO
            </motion.div>
            <div className="mt-2 text-[12.5px] @md:text-[13.5px] leading-[1.45] text-zinc-200">
              <motion.div {...revealProps(0.22)}>742 Evergreen Terrace</motion.div>
              <motion.div {...revealProps(0.36)}>Brooklyn, NY 11201</motion.div>
            </div>
          </div>

          <div>
            <motion.div
              {...revealProps(0.08)}
              className="text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-500"
            >
              DIRECT LINE
            </motion.div>
            <motion.div
              {...revealProps(0.22)}
              className="mt-2 text-[12.5px] @md:text-[13.5px] leading-[1.45] text-zinc-200 tabular-nums"
            >
              + (415) 890-4312
            </motion.div>
          </div>

          <div>
            <motion.div
              {...revealProps(0.48)}
              className="text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-500"
            >
              INQUIRIES
            </motion.div>
            <motion.div
              {...revealProps(0.62)}
              className="mt-2 text-[12.5px] @md:text-[13.5px] leading-[1.45] text-zinc-200"
            >
              hello@veltora.studio
            </motion.div>
          </div>

          <div>
            <motion.div
              {...revealProps(0.48)}
              className="text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-500"
            >
              HOURS
            </motion.div>
            <motion.div
              {...revealProps(0.62)}
              className="mt-2 text-[12.5px] @md:text-[13.5px] leading-[1.45] text-zinc-200 tabular-nums"
            >
              09:30am - 06:30pm
            </motion.div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mt-10 @md:mt-14 border-t border-white/10" />

      {/* Middle Row: 3 Navigation Columns + Social Icons */}
      <div className="mt-8 @md:mt-10 grid grid-cols-2 @md:grid-cols-4 gap-8">
        {FOOTER_LINK_COLUMNS.map((col) => (
          <div key={col.heading}>
            <motion.div
              {...revealProps(0.16)}
              className="text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-500"
            >
              {col.heading}
            </motion.div>
            <ul className="mt-3.5 m-0 p-0 list-none space-y-2.5">
              {col.links.map((link, linkIdx) => (
                <motion.li key={link} {...revealProps(0.28 + linkIdx * 0.12)}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={(e) => e.preventDefault()}
                    className="text-[12.5px] @md:text-[13px] text-zinc-300 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <motion.div
            {...revealProps(0.16)}
            className="text-[10px] font-medium tracking-[0.06em] uppercase text-zinc-500"
          >
            CONNECT
          </motion.div>
          <motion.div
            {...revealProps(0.28)}
            className="mt-3.5 flex flex-wrap items-center gap-2 @md:gap-2.5"
          >
            <a
              href="#instagram"
              onClick={(e) => e.preventDefault()}
              aria-label="Instagram"
              className="h-9 w-9 rounded-full border border-white/15 bg-white/[0.02] flex items-center justify-center text-zinc-300 hover:bg-white hover:text-zinc-950 transition-colors"
            >
              <InstagramGlyph className="h-3.5 w-3.5" />
            </a>
            <a
              href="#whatsapp"
              onClick={(e) => e.preventDefault()}
              aria-label="WhatsApp"
              className="h-9 w-9 rounded-full border border-white/15 bg-white/[0.02] flex items-center justify-center text-zinc-300 hover:bg-white hover:text-zinc-950 transition-colors"
            >
              <WhatsAppGlyph className="h-3.5 w-3.5" />
            </a>
            <a
              href="#facebook"
              onClick={(e) => e.preventDefault()}
              aria-label="Facebook"
              className="h-9 w-9 rounded-full border border-white/15 bg-white/[0.02] flex items-center justify-center text-zinc-300 hover:bg-white hover:text-zinc-950 transition-colors"
            >
              <FacebookGlyph className="h-3.5 w-3.5" />
            </a>
            <a
              href="#youtube"
              onClick={(e) => e.preventDefault()}
              aria-label="YouTube"
              className="h-9 w-9 rounded-full border border-white/15 bg-white/[0.02] flex items-center justify-center text-zinc-300 hover:bg-white hover:text-zinc-950 transition-colors"
            >
              <YouTubeGlyph className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Giant Edge-to-Edge Marquee Wordmark */}
      <div className="mt-3.5 @md:mt-7 -mx-5 @md:-mx-8 @4xl:-mx-12 overflow-x-hidden py-1 select-none">
        {prefersReducedMotion ? (
          <div className="px-5 text-[46px] @sm:text-[64px] @md:text-[96px] @3xl:text-[132px] @4xl:text-[152px] leading-[1.18] tracking-[-0.04em] font-normal text-white whitespace-nowrap">
            Digital-Studio-Veltora
          </div>
        ) : (
          <motion.div
            className="flex w-max will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          >
            <span className="pr-10 text-[46px] @sm:text-[64px] @md:text-[96px] @3xl:text-[132px] @4xl:text-[152px] leading-[1.18] tracking-[-0.04em] font-normal text-white whitespace-nowrap">
              Digital-Studio-Veltora-Digital-Studio-Veltora-
            </span>
            <span
              aria-hidden="true"
              className="pr-10 text-[46px] @sm:text-[64px] @md:text-[96px] @3xl:text-[132px] @4xl:text-[152px] leading-[1.18] tracking-[-0.04em] font-normal text-white whitespace-nowrap"
            >
              Digital-Studio-Veltora-Digital-Studio-Veltora-
            </span>
          </motion.div>
        )}
      </div>

      {/* Bottom Legal Bar */}
      <div className="mt-8 @md:mt-11 flex flex-col @md:flex-row items-center justify-between gap-3 text-[11px] text-zinc-400">
        <div>© 2026 Veltora Studio, All rights reserved</div>
        <div className="flex items-center gap-6">
          <a
            href="#terms"
            onClick={(e) => e.preventDefault()}
            className="hover:text-white transition-colors"
          >
            Terms of Use
          </a>
          <a
            href="#privacy"
            onClick={(e) => e.preventDefault()}
            className="hover:text-white transition-colors"
          >
            Privacy Notice
          </a>
        </div>
      </div>
    </footer>
  );
}

function AnimoraExpandableDescription({
  text,
  isDark,
}: {
  text: string;
  isDark: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [truncatedText, setTruncatedText] = useState<string | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measureEl = measureRef.current;
    if (!container || !measureEl) return;

    const computeTruncation = () => {
      const computed = window.getComputedStyle(measureEl);
      const lineHeight = parseFloat(computed.lineHeight) || 20;
      const maxTwoLineHeight = lineHeight * 2 + 2;

      measureEl.textContent = text;
      if (measureEl.scrollHeight <= maxTwoLineHeight) {
        setTruncatedText(null);
        return;
      }

      let lo = 0;
      let hi = text.length;
      let best = 0;

      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const candidate = text.slice(0, mid).trimEnd();
        measureEl.textContent = `${candidate}.. See more`;
        if (measureEl.scrollHeight <= maxTwoLineHeight) {
          best = mid;
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }

      setTruncatedText(text.slice(0, best).trimEnd());
    };

    computeTruncation();
    const observer = new ResizeObserver(computeTruncation);
    observer.observe(container);
    return () => observer.disconnect();
  }, [text]);

  const textClass = cn(
    "text-[12.5px] @2xl:text-[13px] leading-[1.55]",
    isDark ? "text-zinc-300" : "text-zinc-700",
  );

  const toggleBtnClass = cn(
    "inline font-semibold text-[inherit] leading-[inherit] transition-opacity hover:opacity-75 cursor-pointer",
    isDark ? "text-white" : "text-zinc-950",
  );

  return (
    <div ref={containerRef} className="relative">
      <p
        ref={measureRef}
        aria-hidden="true"
        className={cn(textClass, "m-0 pointer-events-none invisible absolute inset-x-0 top-0")}
      />
      <p className={cn(textClass, "m-0")}>
        {expanded || truncatedText === null ? (
          <>
            {text}
            {truncatedText !== null && (
              <>
                {" "}
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className={toggleBtnClass}
                >
                  Collapse
                </button>
              </>
            )}
          </>
        ) : (
          <>
            {truncatedText}
            {".. "}
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className={toggleBtnClass}
            >
              Expand
            </button>
          </>
        )}
      </p>
    </div>
  );
}

function AnimoraHeroPreview({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const isDark = theme === "dark";
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeNav, setActiveNav] = useState("Studio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [offerDismissed, setOfferDismissed] = useState(false);

  const navItems = ["Studio", "Philosophy", "Capabilities", "Showcase", "Reviews"];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.loop = true;

    const ensurePlaying = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Autoplay may be blocked by browser policy until user interaction
        });
      }
    };

    const handleEnded = () => {
      video.currentTime = 0;
      ensurePlaying();
    };

    ensurePlaying();
    video.addEventListener("canplay", ensurePlaying);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("canplay", ensurePlaying);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div
      className={cn(
        "not-prose antialiased @container relative w-full overflow-x-clip transition-colors duration-300",
        "p-2.5 @md:p-3.5 @4xl:p-4",
        isDark ? "bg-[#090B0C] text-zinc-100" : "bg-white text-zinc-950",
      )}
    >
      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="@3xl:hidden absolute inset-0 z-40 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.aside
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: "-100%" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
              }
              className={cn(
                "@3xl:hidden absolute inset-y-0 left-0 z-50 w-64 border-r p-5 flex flex-col justify-between",
                isDark
                  ? "bg-[#0D1314] border-white/10 text-zinc-100"
                  : "bg-[#F2F6F7] border-zinc-200 text-zinc-950",
              )}
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-current/10">
                  <div className="flex items-center gap-2">
                    <AnimoraLogoMark />
                    <span className="text-[16px] font-semibold tracking-tight">
                      Veltora
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-current/10 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1">
                  {navItems.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setActiveNav(item);
                        setMobileMenuOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-3 py-2 rounded-xl text-[14px] font-medium transition-colors",
                        activeNav === item
                          ? isDark
                            ? "bg-white/10 text-white"
                            : "bg-zinc-900/10 text-zinc-950"
                          : "opacity-70 hover:opacity-100",
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </nav>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium",
                  isDark
                    ? "bg-white text-zinc-950"
                    : "bg-zinc-950 text-white",
                )}
              >
                <span>Let&apos;s Talk</span>
                <WaveHandIcon />
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main 4-side-padded Rounded Hero Frame */}
      <section
        aria-label="Animora Hero"
        className={cn(
          "relative w-full min-h-[580px] @2xl:min-h-[640px] @4xl:min-h-[700px]",
          "rounded-[20px] @2xl:rounded-[26px] overflow-hidden",
          "flex flex-col justify-between shadow-[0_20px_60px_-20px_rgba(15,23,42,0.2)]",
          isDark
            ? "bg-gradient-to-b from-[#0A1012] via-[#10282C] to-[#050A0B]"
            : "bg-gradient-to-b from-[#E8F0F2] via-[#7EA7AC] to-[#0B2226]",
        )}
      >
        {/* Background HD Lightweight Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            e.currentTarget.play().catch(() => {});
          }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-[1.02]"
          src={HERO_VIDEO_URL}
        />

        {/* Atmospheric Gradient Overlay for Crisp Top Typography & Bottom Contrast */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            isDark
              ? "bg-[linear-gradient(180deg,rgba(8,12,13,0.72)_0%,rgba(10,16,18,0.42)_30%,rgba(8,14,16,0.08)_55%,rgba(4,8,9,0.45)_100%)]"
              : "bg-[linear-gradient(180deg,rgba(239,244,245,0.75)_0%,rgba(232,240,242,0.45)_28%,rgba(218,231,234,0.05)_52%,rgba(6,18,20,0.28)_100%)]",
          )}
        />

        {/* Top Header Inside Hero */}
        <header className="relative z-20 flex items-center justify-between px-5 pt-4 @md:px-8 @md:pt-6 @4xl:px-10 @4xl:pt-7">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveNav("Home");
            }}
            className="inline-flex items-center gap-2.5 focus:outline-none"
          >
            <AnimoraLogoMark />
            <span
              className={cn(
                "text-[17px] font-semibold tracking-[-0.02em]",
                isDark ? "text-white" : "text-zinc-950",
              )}
            >
              Veltora
            </span>
          </a>

          {/* Center: Minimal Navigation Links (truly centered) */}
          <nav
            aria-label="Primary navigation"
            className="hidden @3xl:flex items-center gap-7 absolute left-1/2 -translate-x-1/2"
          >
            {navItems.map((item) => {
              const isActive = activeNav === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveNav(item)}
                  className={cn(
                    "relative text-[13px] font-medium transition-colors py-1",
                    isDark
                      ? isActive
                        ? "text-white"
                        : "text-zinc-400 hover:text-white"
                      : isActive
                        ? "text-zinc-950"
                        : "text-zinc-600 hover:text-zinc-950",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </nav>

          {/* Right: Say Hello + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-3">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className={cn(
                  "h-7 w-7 rounded-full flex items-center justify-center transition-colors border",
                  isDark
                    ? "border-white/15 bg-white/10 text-zinc-200 hover:bg-white/20"
                    : "border-zinc-900/10 bg-white/60 text-zinc-700 hover:bg-white",
                )}
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>
            )}

            <a
              href="#contact"
              onClick={(e) => e.preventDefault()}
              className={cn(
                "hidden @md:inline-flex items-center gap-1.5 text-[13px] font-medium transition-opacity hover:opacity-75",
                isDark ? "text-zinc-100" : "text-zinc-900",
              )}
            >
              <span>Let&apos;s Talk</span>
              <WaveHandIcon />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className={cn(
                "@3xl:hidden h-8 w-8 rounded-full flex items-center justify-center border transition-colors",
                isDark
                  ? "border-white/15 bg-white/10 text-white"
                  : "border-zinc-900/10 bg-white/70 text-zinc-900",
              )}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Hero Main Content: Left Title & Right Description + CTA */}
        <div className="relative z-20 px-5 pt-9 @md:px-8 @md:pt-12 @2xl:pt-14 @4xl:px-10 @4xl:pt-16 flex flex-col @3xl:flex-row @3xl:items-center @3xl:justify-between gap-6 @3xl:gap-14 @4xl:gap-16">
          {/* Left: Large Display Title */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[540px] @5xl:max-w-[620px] shrink-0"
          >
            <h1
              className={cn(
                "m-0 text-[34px] @md:text-[44px] @3xl:text-[46px] @4xl:text-[50px] @5xl:text-[58px]",
                "leading-[1.03] tracking-[-0.038em] font-normal",
                isDark ? "text-white" : "text-zinc-950",
              )}
            >
              Crafting Digital
              <br />
              Motion &amp; Form.
            </h1>
          </motion.div>

          {/* Right: Description & Connected Pill CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="w-full @3xl:w-[36%] @4xl:w-[38%] @5xl:w-[40%] max-w-[340px] @5xl:max-w-[435px] @3xl:mr-2 @4xl:mr-8 @5xl:mr-[100px]"
          >
            <AnimoraExpandableDescription
              text="Every pixel, motion curve, and interaction is crafted to command attention and turn visitors into loyal advocates for your flagship product."
              isDark={isDark}
            />

            {/* Connected Pill + Circular Arrow Button */}
            <div className="mt-4">
              <button
                type="button"
                className="group inline-flex items-center focus:outline-none"
              >
                <span
                  className={cn(
                    "inline-flex items-center justify-center rounded-full px-5 h-9 text-[12.5px] font-medium transition-colors",
                    isDark
                      ? "bg-white text-zinc-950 group-hover:bg-zinc-200"
                      : "bg-zinc-950 text-white group-hover:bg-zinc-800",
                  )}
                >
                  Book a Call
                </span>
                <span
                  className={cn(
                    "-ml-1.5 inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300",
                    isDark
                      ? "bg-white text-zinc-950 group-hover:bg-zinc-200"
                      : "bg-zinc-950 text-white group-hover:bg-zinc-800",
                  )}
                >
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Lower Section: Floating Special Offer Badge (Right-Bottom-Center) + Bottom Bar */}
        <div className="relative z-20 mt-auto flex flex-col">
          {/* Floating Glassmorphic Offer Badge */}
          <div className="px-5 @md:px-8 flex justify-end pb-5 @3xl:pb-0 @3xl:block">
            <AnimatePresence>
              {!offerDismissed && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "@3xl:absolute @3xl:right-[13%] @5xl:right-[15%] @3xl:bottom-[150px] @4xl:bottom-[175px]",
                    "w-[200px] @2xl:w-[216px] rounded-[18px] p-3",
                    "border border-white/20 bg-white/15 dark:bg-black/30",
                    "backdrop-blur-md shadow-[0_14px_36px_rgba(0,0,0,0.18)]",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-[11.5px] leading-[1.3] font-normal text-white drop-shadow-sm">
                      <div>Tailored Design</div>
                      <div>For Your Brand</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOfferDismissed(true)}
                      aria-label="Dismiss special offer"
                      className="h-5 w-5 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition-colors"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Inner White Pill */}
                  <div className="mt-2.5 flex items-center justify-between gap-2.5 rounded-full bg-white/95 dark:bg-zinc-900/95 p-1.5 shadow-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="h-8 w-8 rounded-full shrink-0 bg-[radial-gradient(circle_at_30%_30%,#CCFBF1_0%,#14B8A6_48%,#0F172A_100%)] shadow-inner"
                      />
                      <div className="min-w-0 leading-tight">
                        <div className="text-[10px] font-medium text-zinc-600 dark:text-zinc-300 truncate">
                          Studio Pass
                        </div>
                        <div className="text-[12.5px] font-bold text-zinc-950 dark:text-white tabular-nums">
                          $1250
                          <span className="text-[9.5px] font-normal text-zinc-400 ml-0.5">
                            /mo
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label="Explore Studio Pass"
                      className="h-8 w-8 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-2 px-1 text-[9px] text-white/75">
                    2 slots remaining
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Bar: Copyright Left, Animated Scroll Down Center, Social Icons Right */}
          <div className="relative flex items-center justify-between px-5 pb-4 @md:px-8 @md:pb-6 @4xl:px-10 @4xl:pb-7">
            {/* Bottom Left: Copyright */}
            <div className="text-[11.5px] font-medium text-white/90 tracking-wide drop-shadow-sm">
              EST. 2026
            </div>

            {/* Bottom Center: Animated Mouse Icon + Explore Work (truly centered) */}
            <button
              type="button"
              aria-label="Explore Work"
              className="hidden @sm:inline-flex @md:absolute @md:left-1/2 @md:-translate-x-1/2 items-center gap-2 text-[11.5px] font-medium text-white/95 hover:text-white transition-colors drop-shadow-sm"
            >
              <span
                aria-hidden="true"
                className="relative inline-flex h-[18px] w-[12px] items-start justify-center rounded-full border border-white/80 p-[2px]"
              >
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, 5, 0], opacity: [1, 0.35, 1] }
                  }
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-[4px] w-[2px] rounded-full bg-white"
                />
              </span>
              <span>Explore Work</span>
            </button>

            {/* Bottom Right: 3 Circular Social Buttons */}
            <div className="flex items-center gap-2">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="h-7 w-7 rounded-full bg-white text-zinc-900 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
              >
                <InstagramGlyph className="h-3.5 w-3.5" />
              </a>
              <a
                href="#whatsapp"
                onClick={(e) => e.preventDefault()}
                aria-label="WhatsApp"
                className="h-7 w-7 rounded-full bg-white text-zinc-900 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
              >
                <WhatsAppGlyph className="h-3.5 w-3.5" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook"
                className="h-7 w-7 rounded-full bg-white text-zinc-900 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
              >
                <FacebookGlyph className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Right-to-Left Partner Logo Marquee */}
      <AnimoraPartnerMarquee
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* (01) ABOUT US Section */}
      <AnimoraAboutSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* (02) OUR SERVICES Section — slides over About on scroll */}
      <AnimoraServicesSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* (04) TESTIMONIAL Section */}
      <AnimoraTestimonialSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Rounded Dark Footer */}
      <AnimoraFooterSection
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />
    </div>
  );
}

const ANIMORA_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <AnimoraHeroPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function AnimoraTemplateView() {
  return (
    <TemplatePage
      category="Creative Studio & Agency"
      tier="Free"
      isNew
      title="Animora"
      description="A minimalist creative studio homepage template framed with subtle 4-sided padding around a full-bleed HD background video, crisp editorial typography, connected pill CTA, glassmorphic offer badge, and animated scroll indicator."
      demoDomain="https://animora.avaraui.com"
      defaultFont={{
        className: cn(inter.className, plusJakartaSans.className),
        fontFamily: inter.style.fontFamily,
        headingFontFamily: plusJakartaSans.style.fontFamily,
      }}
      pages={ANIMORA_PAGES}
      whatYouGet={{
        description:
          "The full source code of the Animora homepage in the preview, built as a clean Next.js project you can customize and deploy.",
        techStack: [
          { name: "Next.js", version: "16", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "v4", iconKey: "tailwind" },
          { name: "TypeScript", iconKey: "typescript" },
          { name: "Motion", iconKey: "motion" },
          { name: "MDX", iconKey: "mdx" },
        ],
        features: [
          "4-sided framed rounded hero container with full-bleed lightweight HD background video",
          "Top header with Animora orb logo, minimal centered nav links, and Say Hello CTA",
          "Asymmetric hero headline on the left with description and connected pill arrow CTA on the right",
          "Dismissible glassmorphic Monthly Plan offer badge in the lower-right-center",
          "Bottom bar with copyright, animated Scroll Down mouse indicator, and circular social icons",
        ],
      }}
      pagesOverview={{
        subtitle:
          "A focused, atmospheric homepage hero designed for creative studios in light and dark themes.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#header",
            title: "Header & Navigation",
            description:
              "Minimal top bar inside the rounded hero frame featuring the Animora orb mark, centered nav links, theme toggle, and Say Hello link.",
          },
          {
            id: "home",
            number: "02",
            path: "/#hero",
            title: "Framed Video Hero",
            description:
              "Full-bleed HD Pexels background video with atmospheric contrast gradient, left display headline, and right description with connected pill CTA.",
          },
          {
            id: "home",
            number: "03",
            path: "/#offer",
            title: "Floating Offer Badge",
            description:
              "Frosted glassmorphic Special Offer card with Monthly Plan pricing pill, quick-action arrow button, and dismiss control.",
          },
          {
            id: "home",
            number: "04",
            path: "/#footer-bar",
            title: "Scroll Indicator & Socials",
            description:
              "Bottom overlay bar with copyright, animated bouncing mouse scroll-down indicator, and circular social links.",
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
              "The Animora template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 16 & React 19 source code",
              "Framed HD video hero with glassmorphic offer badge in light & dark",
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
