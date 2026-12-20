"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import { WordmarkGlowCanvas } from "@/components/custom/blocks/WordmarkGlowCanvasBlock";
import { CURRENT_YEAR, DefaultBrandIcon } from "@/components/custom/ui/footer-brand-kit";

export interface WordmarkFooterColumnItem {
  title: string;
  link: string;
}

export interface WordmarkFooterColumn {
  title: string;
  children: WordmarkFooterColumnItem[];
}

export interface WordmarkFooterContact {
  email?: string;
  location?: string;
}

export interface WordmarkFooterLabels {
  contact?: string;
  location?: string;
  social?: string;
}

export interface WordmarkFooterProps {
  logo?: React.ReactNode | string;
  logoDark?: string;
  logoHref?: string;
  tagline?: string;
  columns?: WordmarkFooterColumn[];
  contact?: WordmarkFooterContact;
  social?: { title: string; link: string }[];
  legal?: { title: string; link: string }[];
  labels?: WordmarkFooterLabels;
  copyright?: string;
  bottomLine?: string;
  wordmark?: string;
  color?: string;
  className?: string;
}

export const DEFAULT_WORDMARK_COLUMNS: WordmarkFooterColumn[] = [
  {
    title: "Solutions",
    children: [
      { title: "Enterprise", link: "#" },
      { title: "Business Process Outsourcing (BPO)", link: "#" },
      { title: "Staffing Agencies", link: "#" },
      { title: "Customer Service", link: "#" },
      { title: "Software Engineering", link: "#" },
      { title: "Consulting", link: "#" },
      { title: "Retail", link: "#" },
    ],
  },
  {
    title: "Product",
    children: [
      { title: "Product", link: "#" },
      { title: "Pricing", link: "#" },
      { title: "Case Studies", link: "#" },
      { title: "See Sample", link: "#" },
      { title: "Become a Partner", link: "#" },
      { title: "API", link: "#" },
    ],
  },
];

export const DEFAULT_WORDMARK_CONTACT: WordmarkFooterContact = {
  email: "hello@example.com",
  location: "Remote-first team",
};

export const DEFAULT_WORDMARK_SOCIAL = [
  { title: "Threads", link: "#" },
  { title: "LinkedIn", link: "#" },
  { title: "YouTube", link: "#" },
];

export const DEFAULT_WORDMARK_LEGAL = [
  { title: "Legal Center", link: "#" },
];

/* -------------------------------------------------------------------------- */
/*  Wordmark variant (Giant rising wordmark with pointer glow)               */
/* -------------------------------------------------------------------------- */

export const wordmarkHeadingClass = "mb-3 text-[0.8125rem] font-medium text-muted-foreground";

export const wordmarkLinkClass = "text-[0.9375rem] text-foreground/80 hover:text-primary transition-colors";

export function WordmarkFooter({
  logo,
  logoDark,
  logoHref = "/",
  tagline = "AI first-round screening for recruiters. Avara UI checks every applicant and runs the first interview, day or night.",
  columns = DEFAULT_WORDMARK_COLUMNS,
  contact = DEFAULT_WORDMARK_CONTACT,
  social = DEFAULT_WORDMARK_SOCIAL,
  legal = DEFAULT_WORDMARK_LEGAL,
  labels = {},
  copyright = "Avara UI",
  bottomLine = "A person makes every hiring decision.",
  wordmark = "Avara UI",
  color,
  className = "",
}: WordmarkFooterProps) {
  const { contact: contactLabel = "Talk to us", location: locationLabel = "Where we work", social: socialLabel = "Follow" } = labels;
  const renderedLogo = logo ? (
    typeof logo === "string" ? (
      <img src={logo} alt="Logo" className={cn("h-8 w-auto object-contain", logoDark ? "dark:hidden" : "")} />
    ) : (
      logo
    )
  ) : (
    <div className="flex items-center gap-2 select-none">
      <div className="relative flex items-center justify-center">
        <DefaultBrandIcon className="size-6" />
      </div>
      <span className="font-extrabold text-xl tracking-tight text-foreground flex items-center gap-1.5">
        Avara{" "}
        <span
          className="font-normal"
          style={{ color: "var(--brand, #9B8AFB)" }}
        >
          UI
        </span>
      </span>
    </div>
  );

  const yearStr = String(CURRENT_YEAR);
  const displayCopyright = copyright.startsWith(yearStr)
    ? copyright
    : `${yearStr} ${copyright}`;

  return (
    <footer
      style={accentStyle(color)}
      className={cn("relative w-full bg-white dark:bg-background pt-[72px] text-foreground transition-colors overflow-hidden", className)}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.3fr_1fr]">
          <div className="grid max-w-[352px] content-start gap-3.5">
            <a href={logoHref} className="inline-flex w-fit items-center rounded-xl p-1.5 -ml-1.5">
              {renderedLogo}
              {logoDark && typeof logoDark === "string" && (
                <img src={logoDark} alt="Logo" className="hidden h-8 w-auto object-contain dark:block" />
              )}
            </a>
            {tagline && <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">{tagline}</p>}
          </div>

          <div className="grid grid-cols-2 gap-8">
            {columns.map((column, index) => (
              <nav key={`${column.title}-${index}`} aria-label={column.title}>
                <p className={wordmarkHeadingClass}>{column.title}</p>
                <ul className="grid gap-2.5">
                  {column.children?.map((item) => (
                    <li key={`${item.title}-${item.link}`}>
                      <a href={item.link} className={wordmarkLinkClass}>
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {(contact || (social && social.length > 0)) && (
            <div>
              {contact?.email && (
                <>
                  <p className={wordmarkHeadingClass}>{contactLabel}</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-xl font-medium underline decoration-current/35 underline-offset-[5px] transition-colors hover:text-primary"
                  >
                    {contact.email}
                  </a>
                </>
              )}
              {contact?.location && (
                <>
                  <p className={cn(wordmarkHeadingClass, "mt-5")}>{locationLabel}</p>
                  <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">{contact.location}</p>
                </>
              )}
              {social && social.length > 0 && (
                <>
                  <p className={cn(wordmarkHeadingClass, "mt-5")}>{socialLabel}</p>
                  <ul className="grid gap-2.5">
                    {social.map((item) => (
                      <li key={item.title}>
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className={wordmarkLinkClass}>
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-border pt-6 text-[0.8125rem] text-muted-foreground">
          <p>
            © {displayCopyright}
          </p>
          <ul className="flex flex-wrap gap-4">
            {legal.map((item) => (
              <li key={`${item.title}-${item.link}`}>
                <a href={item.link} className="transition-colors hover:text-primary">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
          {bottomLine && <p>{bottomLine}</p>}
        </div>
      </div>

      {wordmark && (
        <WordmarkGlowCanvas
          content={wordmark}
          color={color}
          className="mt-6 h-auto min-h-0 bg-transparent"
        />
      )}
    </footer>
  );
}

export interface FooterWordmarkGlowProps {
  /** Active accent color from the theme or color picker (e.g. "lavender", "indigo", "rose", "emerald", hex). */
  color?: string;
  brandName?: string;
  logo?: React.ReactNode | string;
  tagline?: string;
  copyrightText?: string;
  /** Giant wordmark text (default: "Avara UI"). */
  wordmark?: string;
  /** Columns, contact, social, legal, labels and the bottom line. */
  wordmarkFooter?: WordmarkFooterProps;
  className?: string;
}

/** Brand footer with solution columns, contact details, a legal row and a giant wordmark that bounces in on scroll. */
export function FooterWordmarkGlow({
  color,
  brandName = "Avara UI",
  logo,
  tagline,
  copyrightText,
  wordmark,
  wordmarkFooter,
  className,
}: FooterWordmarkGlowProps) {
  return (
    <div style={accentStyle(color)} className={cn("w-full transition-colors", className)}>
      <WordmarkFooter
        color={color}
        logo={logo}
        tagline={
          tagline ??
          wordmarkFooter?.tagline ??
          "AI first-round screening for recruiters. Avara UI checks every applicant and runs the first interview, day or night."
        }
        columns={wordmarkFooter?.columns}
        contact={wordmarkFooter?.contact}
        social={wordmarkFooter?.social}
        legal={wordmarkFooter?.legal}
        labels={wordmarkFooter?.labels}
        copyright={wordmarkFooter?.copyright ?? copyrightText ?? (brandName || "Avara UI")}
        bottomLine={wordmarkFooter?.bottomLine}
        wordmark={wordmark ?? wordmarkFooter?.wordmark ?? "Avara UI"}
      />
    </div>
  );
}
