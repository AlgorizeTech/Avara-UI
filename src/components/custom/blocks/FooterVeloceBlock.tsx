"use client";


import { cn } from "@/lib/utils";
import { ArrowUpIcon } from "@/components/custom/ui/animated-icons";
import {
  FOOTER_EASE,
  FOOTER_TRAY,
  FOOTER_WELL,
  FooterLinkList,
  FooterSocials,
  useFooterReveal,
  type FooterColumn,
  type FooterSocial,
} from "@/components/custom/ui/footer-kit";

export interface FooterVeloceProps {
  brandName?: string;
  tagline?: string;
  email?: string;
  columns?: FooterColumn[];
  socials?: FooterSocial[];
  legal?: { label: string; href: string }[];
  copyright?: string;
  className?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "#" },
      { label: "Platform", href: "#" },
      { label: "Insights", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Help Center", href: "#" },
    ],
  },
];

const DEFAULT_SOCIALS: FooterSocial[] = [
  { network: "instagram", href: "#" },
  { network: "facebook", href: "#" },
  { network: "x", href: "#" },
];

const DEFAULT_LEGAL = [
  { label: "Privacy policy", href: "#" },
  { label: "Terms of service", href: "#" },
];

/** A light footer: brand and email on the left, link columns and socials on the right, one soft bar underneath. */
export function FooterVeloce({
  brandName = "Veloce",
  tagline = "Crafted for fast-moving product teams",
  email = "hello@veloce.com",
  columns = DEFAULT_COLUMNS,
  socials = DEFAULT_SOCIALS,
  legal = DEFAULT_LEGAL,
  copyright = `© 2026 ${brandName}. All rights reserved.`,
  className,
}: FooterVeloceProps) {
  const ref = useFooterReveal<HTMLDivElement>();

  return (
    <footer className={cn("w-full p-2 sm:p-3", className)}>
      <div
        ref={ref}
        data-reveal-root
        className={cn(
          "mx-auto w-full max-w-6xl rounded-[1.75rem] bg-card p-6 text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:p-10",
          FOOTER_TRAY,
        )}
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-[0.6rem] bg-primary text-primary-foreground">
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                  <path d="M4.5 5.5L12 19.5L19.5 5.5H15.8L12 12.8L8.2 5.5H4.5Z" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-tight">{brandName}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">{tagline}</p>
            <a
              href={`mailto:${email}`}
              className={cn(
                "mt-3 inline-block rounded-lg text-2xl font-medium tracking-tight outline-none transition-colors duration-500 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                FOOTER_EASE,
              )}
            >
              {email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((column) => (
              <nav key={column.title} data-reveal aria-label={column.title}>
                <p className="mb-2 text-xs font-medium text-foreground">{column.title}</p>
                <FooterLinkList links={column.links} />
              </nav>
            ))}
            <div data-reveal>
              <p className="mb-3 text-xs font-medium text-foreground">Socials</p>
              <FooterSocials links={socials} />
            </div>
          </div>
        </div>

        <div
          data-reveal
          className={cn(
            "mt-10 flex flex-col gap-3 rounded-[1.25rem] px-5 py-3.5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:rounded-full",
            FOOTER_WELL,
          )}
        >
          <p>{copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 rounded outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Back to top
              <ArrowUpIcon className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterVeloce;
