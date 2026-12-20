"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import { SocialLinks, type SocialLink } from "@/components/custom/blocks/SocialLinksBlock";
import { FooterLinkList } from "@/components/custom/ui/footer-kit";
import { CURRENT_YEAR, DEFAULT_SOCIAL_LINKS, DEFAULT_FOOTER_TAGLINE, BrandLogo, FooterLegalBar, type FooterLinkSection } from "@/components/custom/ui/footer-brand-kit";

const DEFAULT_FOOTER_SECTIONS: FooterLinkSection[] = [
  {
    title: "Product",
    links: [
      { label: "Components", href: "#" },
      { label: "Templates", href: "#" },
      { label: "Documentation", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "GitHub", href: "#" },
      { label: "Discord", href: "#" },
      { label: "Community", href: "#" },
      { label: "Showcase", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

export interface FooterSimpleCenteredProps {
  /** Active accent color from the theme or color picker (e.g. "lavender", "indigo", "rose", "emerald", hex). */
  color?: string;
  brandName?: string;
  logo?: React.ReactNode | string;
  tagline?: string;
  copyrightText?: string;
  /** Link columns, shown as one row of navigation pills. */
  sections?: FooterLinkSection[];
  /** The social row. Defaults to X, GitHub, LinkedIn, YouTube and Instagram pointing at `#`. */
  socialLinks?: SocialLink[];
  className?: string;
}

/** Clean, spacious footer: a centred brand logo, navigation pills and a social row. */
export function FooterSimpleCentered({
  color,
  brandName = "Avara UI",
  logo,
  tagline = DEFAULT_FOOTER_TAGLINE,
  copyrightText,
  sections = DEFAULT_FOOTER_SECTIONS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  className,
}: FooterSimpleCenteredProps) {
  const copyright = copyrightText ?? `© ${CURRENT_YEAR} ${brandName}. All rights reserved.`;

  return (
    <footer style={accentStyle(color)} className={cn("w-full p-2 text-foreground sm:p-3", className)}>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-4 py-14 text-center sm:py-20">
        <BrandLogo logo={logo} brandName={brandName} />
        <div className="max-w-xl space-y-2">
          <h3 className="text-xl font-semibold tracking-tight">Build faster with modern component building blocks</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{tagline}</p>
        </div>
        <FooterLinkList
          links={sections.flatMap((section) => section.links)}
          className="max-w-2xl flex-row flex-wrap justify-center gap-1 rounded-[1.5rem] p-1.5"
          linkClassName="mx-0 px-3.5"
        />
        <SocialLinks links={socialLinks} tone="mono" variant="ghost" className="justify-center" />
        <div className="w-full">
          <FooterLegalBar copyright={copyright} note="English (US) · USD" />
        </div>
      </div>
    </footer>
  );
}
