"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import { prefersReducedMotion, useInView } from "@/lib/animate";
import { SocialLinks, type SocialLink } from "@/components/custom/blocks/SocialLinksBlock";
import { FOOTER_TRAY, FooterLinkList } from "@/components/custom/ui/footer-kit";
import { CURRENT_YEAR, DEFAULT_SOCIAL_LINKS, DEFAULT_FOOTER_TAGLINE, BrandLogo, FooterLegalBar, type FooterLinkSection } from "@/components/custom/ui/footer-brand-kit";

/** Default link columns. */
const QUANTUM_SECTIONS: FooterLinkSection[] = [
  { title: "UI Components", links: [{ label: "Globe 3D", href: "#" }, { label: "Hero Showcase", href: "#" }, { label: "Marquee", href: "#" }, { label: "Scroll Stack", href: "#" }] },
  { title: "Documentation", links: [{ label: "Quickstart", href: "#" }, { label: "Installation", href: "#" }, { label: "Tailwind Setup", href: "#" }, { label: "Changelog", href: "#" }] },
  { title: "Community", links: [{ label: "GitHub Repo", href: "#" }, { label: "Discord Chat", href: "#" }, { label: "Twitter News", href: "#" }, { label: "YouTube", href: "#" }] },
  { title: "Company", links: [{ label: "About Team", href: "#" }, { label: "Careers", href: "#" }, { label: "Privacy Policy", href: "#" }, { label: "Security", href: "#" }] },
  ];

/** A soft beam of the theme colour that sweeps along the top edge. It stops off screen and under reduced motion. */
export function FooterBeam() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const visible = useInView(wrapRef);

  useEffect(() => {
    const beam = beamRef.current;
    if (!beam || prefersReducedMotion() || typeof beam.animate !== "function") return;
    const animation = beam.animate(
      [{ transform: "translateX(-100%)" }, { transform: "translateX(400%)" }],
      { duration: 5200, iterations: Infinity, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    animation.pause();
    animationRef.current = animation;
    return () => {
      animation.cancel();
      animationRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (visible) animationRef.current?.play();
    else animationRef.current?.pause();
  }, [visible]);

  return (
    <div ref={wrapRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden">
      <span
        ref={beamRef}
        className="block h-px w-1/4 bg-primary/70 blur-[1px] [box-shadow:0_0_24px_6px_color-mix(in_oklab,var(--primary)_35%,transparent)]"
      />
    </div>
  );
}

export interface FooterQuantumParticleBeamProps {
  /** Active accent color from the theme or color picker (e.g. "lavender", "indigo", "rose", "emerald", hex). */
  color?: string;
  brandName?: string;
  logo?: React.ReactNode | string;
  tagline?: string;
  copyrightText?: string;
  /** Link columns. */
  sections?: FooterLinkSection[];
  /** The social row. Defaults to X, GitHub, LinkedIn, YouTube and Instagram pointing at `#`. */
  socialLinks?: SocialLink[];
  className?: string;
}

/** High-energy footer: a beam of light sweeps along the top edge above the brand, link columns and socials. */
export function FooterQuantumParticleBeam({
  color,
  brandName = "Avara UI",
  logo,
  tagline = DEFAULT_FOOTER_TAGLINE,
  copyrightText,
  sections = QUANTUM_SECTIONS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  className,
}: FooterQuantumParticleBeamProps) {
  const copyright = copyrightText ?? `© ${CURRENT_YEAR} ${brandName}. All rights reserved.`;

  return (
    <footer style={accentStyle(color)} className={cn("w-full p-2 text-foreground sm:p-3", className)}>
      <div
        className={cn(
          "relative mx-auto w-full max-w-6xl overflow-hidden rounded-[1.75rem] ring-1 ring-[#F7F7F6] dark:ring-border/60",
          FOOTER_TRAY,
          "bg-card",
        )}
      >
        <FooterBeam />
        <div className="relative flex flex-col gap-8 p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <BrandLogo logo={logo} brandName={brandName} />
              <p className="max-w-md text-sm text-muted-foreground">{tagline}</p>
            </div>
            <SocialLinks links={socialLinks} tone="mono" variant="ghost" />
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {sections.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="mb-2 text-xs font-medium text-foreground">{col.title}</p>
                <FooterLinkList links={col.links} />
              </nav>
            ))}
          </div>
          <FooterLegalBar copyright={copyright} note="Built for modern web applications." />
        </div>
      </div>
    </footer>
  );
}
