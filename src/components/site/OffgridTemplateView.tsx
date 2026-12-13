"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
import { geistMono, inter } from "@/assets/fonts";
import { cn } from "@/lib/utils";

const OFFGRID_HERO_IMAGE =
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=85";

const OFFGRID_MANIFESTO_PORTRAIT =
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85";

const OFFGRID_MANIFESTO_LANDSCAPE =
  "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1000&q=85";

const OFFGRID_NAV_LINKS = [
  { label: "Black Friday", href: "#offgrid-hero" },
  { label: "Men", href: "#offgrid-hero" },
  { label: "Women", href: "#offgrid-hero" },
  { label: "Explore", href: "#offgrid-hero" },
];

function OffgridLandingPreview({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isDark = theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  void onToggleTheme;

  return (
    <div
      className={cn(
        "@container relative min-h-full w-full overflow-x-clip transition-colors",
        inter.className,
        isDark ? "bg-[#0d0d0f] text-white" : "bg-white text-[#111111]",
      )}
    >
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#09090b] px-3 py-1.5 text-center text-[9.5px] leading-snug tracking-[-0.01em] text-white/90 @sm:text-[10.5px] @md:py-2 @md:text-[11px]">
        <span>
          Sign up now and enjoy a discount of up to 35% on your first purchase!{" "}
        </span>
        <a
          href="#offgrid-hero"
          className="font-semibold text-white underline-offset-2 hover:underline"
        >
          Shop Now
        </a>
      </div>

      {/* Header */}
      <header className="relative z-30 px-3 @sm:px-4 @md:px-5">
        <div className="mx-auto grid h-12 w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center @md:h-14">
          {/* Left Nav Links */}
          <div className="flex items-center justify-start gap-4 @4xl:gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md @lg:hidden"
            >
              {menuOpen ? (
                <X className="size-4" strokeWidth={1.8} />
              ) : (
                <Menu className="size-4" strokeWidth={1.8} />
              )}
            </button>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-4 @lg:flex @xl:gap-5 @4xl:gap-6"
            >
              {OFFGRID_NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @4xl:text-[12px]",
                    isDark
                      ? "text-white/80 hover:text-white"
                      : "text-[#111111]/85 hover:text-black",
                  )}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Brand Wordmark */}
          <a
            href="#offgrid-hero"
            className="justify-self-center whitespace-nowrap text-[14.5px] font-extrabold tracking-[-0.04em] uppercase @md:text-[17px]"
          >
            OFFGRID
            <sup className="ml-0.5 text-[8.5px] font-bold">®</sup>
          </a>

          {/* Right Utility Links */}
          <div className="flex items-center justify-end gap-3 @md:gap-5">
            <a
              href="#offgrid-hero"
              className={cn(
                "hidden whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @md:inline-block @4xl:text-[12px]",
                isDark
                  ? "text-white/80 hover:text-white"
                  : "text-[#111111]/85 hover:text-black",
              )}
            >
              Search
            </a>
            <a
              href="#offgrid-hero"
              className={cn(
                "hidden whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @md:inline-block @4xl:text-[12px]",
                isDark
                  ? "text-white/80 hover:text-white"
                  : "text-[#111111]/85 hover:text-black",
              )}
            >
              Account
            </a>
            <button
              type="button"
              onClick={() => setCartCount((c) => c + 1)}
              className={cn(
                "cursor-pointer whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @4xl:text-[12px]",
                isDark
                  ? "text-white/90 hover:text-white"
                  : "text-[#111111]/90 hover:text-black",
              )}
            >
              Cart ({cartCount})
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {menuOpen && (
          <div
            className={cn(
              "border-t py-3 @lg:hidden",
              isDark ? "border-white/10" : "border-black/10",
            )}
          >
            <div className="flex flex-col gap-2.5">
              {OFFGRID_NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[12.5px] font-medium"
                >
                  {item.label}
                </a>
              ))}
              <div
                className={cn(
                  "mt-1 flex items-center gap-4 border-t pt-2.5 @md:hidden",
                  isDark ? "border-white/10" : "border-black/10",
                )}
              >
                <a
                  href="#offgrid-hero"
                  onClick={() => setMenuOpen(false)}
                  className="text-[12px] opacity-80"
                >
                  Search
                </a>
                <a
                  href="#offgrid-hero"
                  onClick={() => setMenuOpen(false)}
                  className="text-[12px] opacity-80"
                >
                  Account
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="offgrid-hero"
        className="px-2 pb-3 @sm:px-3 @md:px-4 @md:pb-6"
      >
        <div className="relative mx-auto flex min-h-[390px] w-full max-w-[1440px] flex-col justify-between overflow-hidden rounded-[14px] bg-[#161618] p-4 text-white @sm:min-h-[460px] @sm:p-6 @md:min-h-[540px] @md:rounded-[20px] @md:p-8 @4xl:min-h-[640px] @4xl:p-10">
          {/* Background Editorial Streetwear Image */}
          <img
            src={OFFGRID_HERO_IMAGE}
            alt="OFFGRID streetwear editorial portrait"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/70"
          />

          {/* Top Row: Editorial Manifesto + Scroll Down */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-3 @sm:flex-row @sm:gap-4">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[290px] text-[1rem] leading-[1.2] font-medium tracking-[-0.025em] text-white @sm:max-w-[340px] @sm:text-[1.2rem] @md:max-w-[390px] @md:text-[1.4rem] @4xl:max-w-[420px] @4xl:text-[1.65rem]"
            >
              Late nights, loud music, and the{" "}
              <br className="hidden @sm:inline" />
              restless spirit of a generation that{" "}
              <br className="hidden @sm:inline" />
              <span className="font-normal italic">refuses</span> to be defined.
            </motion.p>

            <a
              href="#offgrid-manifesto"
              className="inline-flex shrink-0 items-center gap-2 text-[10px] font-medium tracking-[-0.01em] text-white/90 transition-opacity hover:opacity-100 @md:text-[11.5px]"
            >
              <span>Scroll down</span>
              <span className="inline-flex size-4 items-center justify-center rounded-[4px] border border-white/65">
                <ArrowDown className="size-2.5" strokeWidth={2} />
              </span>
            </a>
          </div>

          {/* Lower Hero: 3-Column Metadata + Giant Headline */}
          <div className="relative z-10 mt-auto pt-16 @sm:pt-20 @md:pt-28 @4xl:pt-32">
            <div
              className={cn(
                "mb-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[8.5px] tracking-[0.08em] text-white/90 uppercase @sm:mb-3.5 @sm:text-[9.5px] @sm:tracking-[0.12em] @md:mb-5 @md:text-[10.5px] @md:tracking-[0.14em]",
                geistMono.className,
              )}
            >
              <span>STREETWEAR CLOTHING.</span>
              <span className="hidden @sm:inline">COPYRIGHT © 2026</span>
              <a
                href="#offgrid-manifesto"
                className="group inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>EXPLORE NOW</span>
                <ArrowUpRight
                  className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
            </div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full whitespace-nowrap text-[clamp(2.05rem,11.2cqi,9.1rem)] leading-[0.88] font-bold tracking-[-0.045em] text-white select-none"
            >
              Own the Moment.
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Brand Manifesto Section */}
      <section
        id="offgrid-manifesto"
        className="px-3 py-10 @sm:px-4 @md:px-5 @md:py-14 @4xl:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Top Eyebrow Row */}
          <div
            className={cn(
              "flex items-center justify-between gap-4 text-[9px] tracking-[0.14em] uppercase opacity-75 @md:text-[10.5px]",
              geistMono.className,
            )}
          >
            <span>DON&apos;T CHASE TRENDS.</span>
            <span>MAKE YOUR OWN.</span>
          </div>

          {/* Main 2-Column Editorial Grid */}
          <div className="mt-4 grid grid-cols-1 gap-6 @md:mt-6 @lg:grid-cols-12 @lg:items-stretch @lg:gap-8">
            {/* Left Column: Tall Portrait Card */}
            <div className="@lg:col-span-4">
              <div className="group relative aspect-[4/4.9] h-full w-full overflow-hidden rounded-[14px] bg-[#c7bdb1] @md:rounded-[18px]">
                <img
                  src={OFFGRID_MANIFESTO_PORTRAIT}
                  alt="OFFGRID Initial '26 editorial portrait"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 @md:p-5">
                  <span className="text-[13px] font-medium tracking-[-0.02em] text-white @md:text-[15px]">
                    Initial &rsquo;26
                  </span>
                  <a
                    href="#offgrid-manifesto"
                    aria-label="Explore Initial '26 lookbook"
                    className="inline-flex size-7 items-center justify-center rounded-full border border-white/65 bg-black/25 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-black @md:size-8"
                  >
                    <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Indented Statement + Split Bottom Row */}
            <div className="flex flex-col justify-between gap-8 @lg:col-span-8">
              <h2 className="text-[1.4rem] leading-[1.12] font-medium tracking-[-0.03em] @sm:text-[1.75rem] @md:text-[2.1rem] @md:[text-indent:28%] @4xl:text-[2.55rem]">
                Built for people who live without waiting for permission —{" "}
                <span className="font-normal italic">
                  who dress to express, not impress.
                </span>
              </h2>

              <div className="grid grid-cols-1 items-end gap-6 @sm:grid-cols-12">
                {/* Editorial Copy + Pill CTA */}
                <div className="@sm:col-span-6">
                  <p className="text-[11px] font-semibold italic tracking-[-0.01em] @md:text-[12px]">
                    Not lost — just moving differently.
                  </p>
                  <p className="mt-3 max-w-[300px] text-[11px] leading-[1.55] tracking-[-0.01em] opacity-75 @md:text-[11.5px]">
                    From street corners, underground shows, unfinished art, and
                    stories written in the dark. Our fashion designed for those
                    who stand between chaos and creativity — and choose both.
                  </p>
                  <a
                    href="#offgrid-hero"
                    className={cn(
                      "group mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium tracking-[-0.01em] transition-colors @md:px-5 @md:py-2.5",
                      isDark
                        ? "bg-white text-[#111111] hover:bg-white/90"
                        : "bg-[#111111] text-white hover:bg-black/85",
                    )}
                  >
                    <span>Explore the Lookbook</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.9}
                    />
                  </a>
                </div>

                {/* Landscape Dark Feature Card */}
                <div className="@sm:col-span-6">
                  <div className="group relative aspect-[16/10.5] w-full overflow-hidden rounded-[14px] bg-[#141416] @md:rounded-[16px]">
                    <img
                      src={OFFGRID_MANIFESTO_LANDSCAPE}
                      alt="OFFGRID x Studio capsule showcase"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/35"
                    />
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-[9.5px] tracking-[0.22em] text-white/95 uppercase @md:text-[10.5px]",
                        geistMono.className,
                      )}
                    >
                      OFFGRID X STUDIO
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Giant Manifesto Headline Row */}
          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pt-2 @md:mt-10">
            <span className="text-[clamp(1.85rem,5.3cqi,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">
              We are
            </span>
            <span
              className={cn(
                "text-[8.5px] tracking-[0.14em] uppercase opacity-65 @md:text-[10px]",
                geistMono.className,
              )}
            >
              [BRAND MANIFESTO]
            </span>
            <span className="text-[clamp(1.85rem,5.3cqi,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">
              Offgrid Youth.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

const OFFGRID_PREVIEW_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <OffgridLandingPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function OffgridTemplateView() {
  return (
    <TemplatePage
      category="Fashion & Streetwear"
      tier="Free"
      isNew
      title="Offgrid"
      description="A bold streetwear e-commerce template featuring a full-width promo strip, clean centered OFFGRID® navbar, rounded editorial hero frame, monospace metadata bar, and giant Own the Moment display headline."
      demoDomain="offgrid.store"
      defaultPrimaryColor="#111111"
      defaultFont={{
        className: inter.className,
        fontFamily: inter.style.fontFamily,
        headingFontFamily: inter.style.fontFamily,
      }}
      pages={OFFGRID_PREVIEW_PAGES}
      whatYouGet={{
        description:
          "Built with tight-tracked Inter display typography, Geist Mono metadata accents, responsive container queries, and interactive product filtering for modern streetwear brands.",
        techStack: [
          { name: "Next.js", version: "15", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
          { name: "Motion", version: "12", iconKey: "motion" },
        ],
        features: [
          "Full-width black announcement bar with inline Shop Now CTA",
          "Centered OFFGRID® header with left category links and live Cart counter",
          "Rounded editorial hero card with italic accent copy and Scroll down cue",
          "Monospace 3-column metadata strip paired with giant Own the Moment headline",
        ],
      }}
      pagesOverview={{
        subtitle:
          "High-impact streetwear hero composition built for seasonal drops and editorial campaigns.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#offgrid-hero",
            title: "Announcement Bar & Navbar",
            description:
              "Top promo strip, left category navigation, centered OFFGRID® wordmark, and right utility controls.",
          },
          {
            id: "home",
            number: "02",
            path: "/#offgrid-hero",
            title: "Editorial Streetwear Hero",
            description:
              "Rounded full-bleed campaign frame with top-left manifesto, Scroll down badge, metadata bar, and Own the Moment display type.",
          },
          {
            id: "home",
            number: "03",
            path: "/#offgrid-manifesto",
            title: "Brand Manifesto",
            description:
              "Asymmetric portrait and landscape cards paired with indented editorial copy, Lookbook CTA, and We are Offgrid Youth headline.",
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
              "The complete Offgrid streetwear template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 15 & React 19 source code",
              "Announcement bar, OFFGRID® header & rounded campaign hero",
              "Filterable product drops grid with live cart counter",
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
            Customize your store in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              lib/site.ts
            </code>{" "}
            and catalog in{" "}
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
