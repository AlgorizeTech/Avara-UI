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
    </div>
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
