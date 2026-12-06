"use client";

import React, { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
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
    "https://images.unsplash.com/photo-1691397758438-80ca34650935?auto=format&fit=crop&w=1000&q=85",
  cardPhone:
    "https://images.unsplash.com/photo-1763541398640-05768e2aa404?auto=format&fit=crop&w=1000&q=85",
};

const ORBIQUE_AVATARS = [
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces&q=80",
    alt: "Client leader portrait 1",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&crop=faces&q=80",
    alt: "Client leader portrait 2",
  },
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&h=160&fit=crop&crop=faces&q=80",
    alt: "Client leader portrait 3",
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

function OrbiqueHeroPreview({
  theme: _theme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className={cn(
        "@container relative w-full overflow-hidden bg-[#070709] text-white select-none",
        inter.className,
      )}
    >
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
      <div className="relative z-10 mx-auto flex min-h-[580px] @md:min-h-[630px] @lg:min-h-[660px] w-full flex-col justify-between px-5 @sm:px-8 @md:px-10 @lg:px-14 pt-6 @md:pt-8 pb-8 @md:pb-12">
        {/* Top Navigation Bar */}
        <header className="flex items-start justify-between gap-4">
          <a
            href="#orbique-studio"
            className={cn(
              "text-[15px] @md:text-[17px] font-semibold tracking-[-0.025em] text-white transition-opacity hover:opacity-85",
              plusJakartaSans.className,
            )}
          >
            Orbique
          </a>

          <div className="flex items-start gap-6 @lg:gap-12 @xl:gap-14">
            {/* Desktop 3-column stacked nav */}
            <nav
              aria-label="Primary"
              className="hidden @md:grid grid-cols-3 gap-x-8 @lg:gap-x-12 text-[11px] leading-[1.65]"
            >
              {ORBIQUE_NAV_COLUMNS.map((col, colIdx) => (
                <ul key={colIdx} className="space-y-0.5">
                  {col.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-white/75 transition-colors hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </nav>

            {/* Right CTA Button + Mobile Menu Trigger */}
            <div className="flex items-center gap-2.5">
              <a
                href="#orbique-connect"
                className="group inline-flex items-center gap-3 rounded-[3px] bg-white pl-3.5 pr-1.5 py-1.5 text-[11px] font-medium tracking-[-0.01em] text-[#09090b] shadow-sm transition-all hover:bg-white/90"
              >
                <span>Let&apos;s Talk</span>
                <span className="flex size-6 items-center justify-center rounded-[2px] bg-[#111114] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="size-3" strokeWidth={2} />
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="flex size-9 items-center justify-center rounded-[3px] border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 @md:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="size-4" />
                ) : (
                  <Menu className="size-4" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="@md:hidden mt-4 grid grid-cols-3 gap-4 rounded-[4px] border border-white/10 bg-[#0d0d10]/95 p-4 text-[12px] backdrop-blur-md"
          >
            {ORBIQUE_NAV_COLUMNS.map((col, colIdx) => (
              <ul key={colIdx} className="space-y-1.5">
                {col.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-white/75 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        )}

        {/* Bottom Hero Cluster */}
        <div className="mt-20 @md:mt-28 @lg:mt-36 space-y-6 @md:space-y-7">
          {/* Social Proof & Location Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center">
                {ORBIQUE_AVATARS.map((avatar, idx) => (
                  <img
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    className={cn(
                      "size-7 @md:size-8 rounded-full object-cover grayscale contrast-125 ring-[1.5px] ring-[#070709]",
                      idx > 0 && "-ml-2",
                    )}
                  />
                ))}
              </div>
              <p className="text-[10.5px] @md:text-[11px] leading-[1.35] text-white/70">
                Backed by visionary founders
                <br />
                shaping modern digital craft.
              </p>
            </div>

            <span className="text-[11px] @md:text-[11.5px] font-normal tracking-[0.02em] text-white/80">
              LDN - 2026
            </span>
          </div>

          {/* Headline + Dual Visual Showcase Cards */}
          <div className="flex flex-col @lg:flex-row @lg:items-end justify-between gap-8 @lg:gap-10">
            {/* Left Typography */}
            <div className="max-w-[560px]">
              <h1
                className={cn(
                  "text-[30px] @sm:text-[36px] @md:text-[42px] @lg:text-[46px] font-medium leading-[1.08] tracking-[-0.03em] text-white",
                  plusJakartaSans.className,
                )}
              >
                Shaping Future Brands
                <br />
                Through Pure Design.
              </h1>

              <p className="mt-5 @md:mt-6 max-w-[395px] text-[11.5px] @md:text-[12.5px] leading-[1.6] text-white/50">
                From visual identity and interactive products to motion systems
                and digital launches, we craft cohesive experiences that turn
                curiosity into lasting customer loyalty.
              </p>
            </div>

            {/* Right Two Square/Landscape Preview Cards */}
            <div className="grid w-full @sm:max-w-[420px] @lg:w-[360px] @xl:w-[400px] shrink-0 grid-cols-2 gap-3">
              <div className="group relative aspect-[1.08/1] overflow-hidden rounded-[2px] bg-[#e9e9eb]">
                <img
                  src={ORBIQUE_IMAGES.cardHand}
                  alt="Minimalist brand identity card held in hand"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="group relative aspect-[1.08/1] overflow-hidden rounded-[2px] bg-[#d9dade]">
                <img
                  src={ORBIQUE_IMAGES.cardPhone}
                  alt="Closeup of mobile digital product interface"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trusted By Infinite Right-to-Left Marquee + Dark-to-White Fade */}
      <OrbiqueTrustedByMarquee />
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

function OrbiqueTrustedByMarquee() {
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
        .orbique-marquee-track {
          animation: orbique-marquee-rtl 65s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .orbique-marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* Top Dark Zone with Centered Label & Infinite Logos */}
      <div className="relative z-10 pt-14 @md:pt-20 pb-4 @md:pb-6">
        <p className="text-center text-[11px] @md:text-[12px] font-normal tracking-[0.01em] text-white/75">
          Trusted by
        </p>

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

      {/* Smooth Dark-to-White Fade */}
      <div
        aria-hidden
        className="h-20 @md:h-28 w-full bg-gradient-to-b from-[#070709] via-[#070709]/45 via-45% to-white"
      />
    </section>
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
      category="Agency"
      tier="Free"
      isNew
      title="Orbique"
      description="A dark atmospheric brand strategy and performance agency hero template with curved metallic light ribbons, stacked 3-column navigation, monochrome client proof, and dual case-study preview cards."
      demoDomain="https://orbique.avaraui.com"
      defaultPrimaryColor="#ffffff"
      defaultFont={{
        className: plusJakartaSans.className,
        fontFamily: plusJakartaSans.style.fontFamily,
        headingFontFamily: plusJakartaSans.style.fontFamily,
      }}
      pages={ORBIQUE_PAGES}
      whatYouGet={{
        description:
          "The full source code of the Orbique agency hero template in the preview, built as a responsive Next.js component ready to customize and deploy.",
        techStack: [
          { name: "Next.js", version: "15", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "v4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
        ],
        features: [
          "Atmospheric dark metallic ribbon backdrop with iridescent ambient glow",
          "Stacked 3-column top navigation with mobile drawer and crisp Let's Talk CTA",
          "Monochrome overlapping client avatars with social proof and location badge",
          "Responsive container-query typography and dual side-by-side showcase cards",
        ],
      }}
      pagesOverview={{
        subtitle: "Included section architecture in the Orbique hero template.",
        items: [
          {
            id: "hero",
            number: "01",
            path: "/",
            title: "Agency Hero Section",
            description:
              "Dark curved metallic backdrop, 3-column header navigation, monochrome social proof row, bold 3-line display headline, and dual visual preview cards.",
          },
        ],
      }}
    />
  );
}
