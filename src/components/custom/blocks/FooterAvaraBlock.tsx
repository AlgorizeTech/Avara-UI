"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  FOOTER_TRAY,
  FooterLinkList,
  FooterSocials,
  FooterWordmark,
  useFooterReveal,
  type FooterLink,
  type FooterSocial,
} from "@/components/custom/ui/footer-kit";

export interface FooterAvaraProps {
  wordmark?: string;
  /** The line above the wordmark. */
  lead?: string;
  paragraphs?: string[];
  navLinks?: FooterLink[];
  /** The uppercase statement, one entry per line. */
  statement?: string[];
  statementLinks?: FooterLink[];
  socials?: FooterSocial[];
  /** The big list on the right. */
  keywords?: FooterLink[];
  closing?: string;
  closingLinks?: FooterLink[];
  className?: string;
}

const DEFAULT_PARAGRAPHS = [
  "Natural timber brings warmth and permanence. Explore how raw joinery helps you shape serene interiors and enrich your dwelling.",
  "Whether you are restoring a heritage room or commissioning something deeply personal, the beauty of craft is within reach.",
];

const DEFAULT_NAV: FooterLink[] = [
  { label: "Studio", href: "#" },
  { label: "Collection", href: "#" },
  { label: "Process", href: "#" },
  { label: "Journal", href: "#" },
];

const DEFAULT_STATEMENT = ["Assembled for the", "quiet art of", "dwelling"];

const DEFAULT_STATEMENT_LINKS: FooterLink[] = [
  { label: "Studio Guidelines", href: "#" },
  { label: "Care & Provenance", href: "#" },
];

const DEFAULT_SOCIALS: FooterSocial[] = [
  { network: "instagram", href: "#" },
  { network: "youtube", href: "#" },
  { network: "discord", href: "#" },
  { network: "x", href: "#" },
];

const DEFAULT_KEYWORDS: FooterLink[] = [
  { label: "Timber", href: "#" },
  { label: "Joinery", href: "#" },
  { label: "Heritage", href: "#" },
  { label: "Sanctuary", href: "#" },
];

const DEFAULT_CLOSING_LINKS: FooterLink[] = [
  { label: "Pinterest", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Journal", href: "#" },
];

/** A brand-led footer: a huge wordmark rising into place, a soft nav bar, a statement and a keyword list. */
export function FooterAvara({
  wordmark = "Avara",
  lead = "Shaped by patience. Rooted in earth.",
  paragraphs = DEFAULT_PARAGRAPHS,
  navLinks = DEFAULT_NAV,
  statement = DEFAULT_STATEMENT,
  statementLinks = DEFAULT_STATEMENT_LINKS,
  socials = DEFAULT_SOCIALS,
  keywords = DEFAULT_KEYWORDS,
  closing = "Uniting natural timber and craftsmanship. Together, we shape sanctuary.",
  closingLinks = DEFAULT_CLOSING_LINKS,
  className,
}: FooterAvaraProps) {
  const ref = useFooterReveal<HTMLDivElement>();

  return (
    <footer className={cn("w-full p-2 sm:p-3", className)}>
      <div
        ref={ref}
        data-reveal-root
        className={cn(
          "mx-auto w-full max-w-7xl rounded-[1.75rem] bg-card p-6 text-foreground sm:p-10",
          FOOTER_TRAY,
        )}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p data-reveal className="mb-3 text-sm font-medium">
              {lead}
            </p>
            <FooterWordmark text={wordmark} className="uppercase tracking-[0.01em]" />
          </div>
          <div data-reveal className="flex flex-col gap-4 lg:col-span-4">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div data-reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-full bg-[#F7F7F6] dark:bg-background/50 py-2 pl-6 pr-3">
          <span className="text-sm font-semibold uppercase tracking-[0.04em]">{wordmark}</span>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-3 py-1.5 text-xs text-muted-foreground outline-none transition-colors duration-300 hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="grid gap-12 py-12 lg:grid-cols-12">
          <div data-reveal className="flex flex-col justify-between gap-8 lg:col-span-7">
            <h2 className="text-3xl font-bold uppercase leading-[1.04] tracking-[-0.03em] sm:text-4xl">
              {statement.map((line, i) => (
                <React.Fragment key={line}>
                  {i > 0 ? <br /> : null}
                  {line}
                </React.Fragment>
              ))}
            </h2>
            <div className="flex flex-wrap items-center gap-x-5 text-xs text-muted-foreground">
              {statementLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div data-reveal className="flex flex-col items-start gap-8 lg:col-span-5">
            <FooterSocials links={socials} itemClassName="size-11" />
            <FooterLinkList
              links={keywords}
              linkClassName="text-xl font-medium text-foreground/80 sm:text-2xl"
              pillClassName="bg-foreground/10 rounded-xl"
            />
          </div>
        </div>

        <div data-reveal className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{closing}</p>
          <div className="flex items-center gap-5">
            {closingLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterAvara;
