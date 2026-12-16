"use client";


import { cn } from "@/lib/utils";
import { ArrowRightIcon, ArrowUpIcon, RadioIcon } from "@/components/custom/ui/animated-icons";
import {
  FOOTER_TRAY,
  FOOTER_WELL,
  FooterLinkList,
  useFooterReveal,
  type FooterColumn,
  type FooterSocial,
} from "@/components/custom/ui/footer-kit";
import { NETWORKS } from "@/components/custom/ui/social-links-base";

export interface FooterMailoraProps {
  brandName?: string;
  /** The short list under the brand, each row with an arrow. */
  quickLinks?: { label: string; href: string }[];
  columns?: FooterColumn[];
  socials?: FooterSocial[];
  copyright?: string;
  className?: string;
}

const DEFAULT_QUICK_LINKS = [
  { label: "Product Tour", href: "#" },
  { label: "AI Studio", href: "#" },
  { label: "Templates", href: "#" },
  { label: "API & Webhooks", href: "#" },
  { label: "Changelog", href: "#" },
];

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#" },
      { label: "Automation", href: "#" },
      { label: "Deliverability", href: "#" },
      { label: "Customer Stories", href: "#" },
    ],
  },
  {
    title: "Navigate",
    links: [
      { label: "Home", href: "#" },
      { label: "Capabilities", href: "#" },
      { label: "Analytics", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "SaaS Onboarding", href: "#" },
      { label: "E-commerce Flows", href: "#" },
      { label: "Creator Newsletters", href: "#" },
      { label: "A/B Testing", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Open Roles", href: "#" },
      { label: "Trust Center", href: "#" },
      { label: "Playbooks", href: "#", badge: "New" },
    ],
  },
];

const DEFAULT_SOCIALS: FooterSocial[] = [
  { network: "email", href: "#" },
  { network: "x", href: "#" },
  { network: "instagram", href: "#" },
];

/** A product footer: a soft inner panel with the brand, quick links and socials beside four link columns. */
export function FooterMailora({
  brandName = "Mailora",
  quickLinks = DEFAULT_QUICK_LINKS,
  columns = DEFAULT_COLUMNS,
  socials = DEFAULT_SOCIALS,
  copyright = `© 2026 ${brandName} Inc. All rights reserved.`,
  className,
}: FooterMailoraProps) {
  const ref = useFooterReveal<HTMLDivElement>();

  return (
    <footer className={cn("w-full p-2 sm:p-3", className)}>
      <div
        ref={ref}
        data-reveal-root
        className={cn(
          "mx-auto w-full max-w-7xl rounded-[1.75rem] bg-card p-3 text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:p-4",
          FOOTER_TRAY,
        )}
      >
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2.4fr)]">
          <div data-reveal className={cn("flex flex-col justify-between gap-8 rounded-[1.25rem] p-6", FOOTER_WELL)}>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-[0.7rem] bg-primary text-primary-foreground">
                  <RadioIcon className="size-5" />
                </span>
                <span className="text-xl font-semibold tracking-tight">{brandName}</span>
              </div>
              <ul className="mt-6 flex flex-col gap-1">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group -mx-2 flex items-center justify-between rounded-lg px-2 py-1.5 text-sm outline-none transition-colors duration-300 hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {link.label}
                      <ArrowRightIcon className="size-4 text-muted-foreground transition-colors duration-300 group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {socials.map((item) => {
                const { label, Mark } = NETWORKS[item.network];
                return (
                  <a
                    key={`${item.network}-${item.href}`}
                    href={item.href}
                    aria-label={item.label ?? label}
                    className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary outline-none transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Mark className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 px-3 py-4 sm:px-6 sm:py-6 md:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.title} data-reveal aria-label={column.title}>
                <p className="mb-2 text-xs font-medium text-muted-foreground">{column.title}</p>
                <FooterLinkList links={column.links} linkClassName="text-foreground/80" />
              </nav>
            ))}
          </div>
        </div>

        <div data-reveal className="flex items-center justify-between gap-4 px-3 pb-2 pt-5 text-xs text-muted-foreground sm:px-6">
          <p>{copyright}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full bg-foreground/[0.06] py-1.5 pl-3.5 pr-3 text-foreground outline-none transition-colors duration-500 hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Back to top
            <ArrowUpIcon className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default FooterMailora;
