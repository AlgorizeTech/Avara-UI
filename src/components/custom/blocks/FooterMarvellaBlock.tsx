"use client";


import { cn } from "@/lib/utils";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import {
  FOOTER_TRAY,
  FooterLinkList,
  FooterMarquee,
  FooterSocials,
  useFooterReveal,
  type FooterColumn,
  type FooterSocial,
} from "@/components/custom/ui/footer-kit";

export interface FooterMarvellaProps {
  address?: string[];
  email?: string;
  socials?: FooterSocial[];
  columns?: FooterColumn[];
  blurb?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** The word that drifts across the bottom. */
  marquee?: string;
  legal?: { label: string; href: string }[];
  className?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Menu",
    links: [
      { label: "Home", href: "#" },
      { label: "Lookbook", href: "#" },
      { label: "Atelier", href: "#" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "New in", href: "#" },
      { label: "Capsules", href: "#" },
      { label: "Tailoring", href: "#" },
    ],
  },
  {
    title: "Cart",
    links: [
      { label: "Bag", href: "#" },
      { label: "Orders", href: "#" },
      { label: "Returns", href: "#" },
    ],
  },
];

const DEFAULT_SOCIALS: FooterSocial[] = [
  { network: "instagram", href: "#" },
  { network: "facebook", href: "#" },
  { network: "x", href: "#" },
];

const DEFAULT_LEGAL = [
  { label: "Terms of service", href: "#" },
  { label: "Privacy notice", href: "#" },
];

/** A fashion footer: address and socials, three shop columns, one call to action and an oversized drifting name. */
export function FooterMarvella({
  address = ["4 Mercer Street, Soho", "New York, USA"],
  email = "info@marvella.com",
  socials = DEFAULT_SOCIALS,
  columns = DEFAULT_COLUMNS,
  blurb = "From tailoring to seasonal capsules, our design house is here to refine your wardrobe and connect you with your craft.",
  ctaLabel = "Explore now",
  ctaHref = "#",
  marquee = "Marvella — Marvella —",
  legal = DEFAULT_LEGAL,
  className,
}: FooterMarvellaProps) {
  const ref = useFooterReveal<HTMLDivElement>();

  return (
    <footer className={cn("w-full p-2 sm:p-3", className)}>
      <div
        ref={ref}
        data-reveal-root
        className={cn(
          "mx-auto w-full max-w-7xl overflow-hidden rounded-[1.75rem] bg-card pt-10 text-foreground sm:pt-14",
          FOOTER_TRAY,
        )}
      >
        <div className="grid gap-10 px-6 sm:px-10 lg:grid-cols-12">
          <div data-reveal className="flex flex-col gap-6 lg:col-span-5">
            <FooterSocials links={socials} />
            <address className="text-sm not-italic leading-relaxed text-muted-foreground">
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a
                href={`mailto:${email}`}
                className="mt-3 inline-block rounded text-foreground outline-none transition-colors duration-300 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {email}
              </a>
            </address>
          </div>
          <div className="grid grid-cols-3 gap-6 lg:col-span-7 lg:pl-10">
            {columns.map((column) => (
              <nav key={column.title} data-reveal aria-label={column.title}>
                <p className="mb-2 text-xs uppercase tracking-[0.08em] text-muted-foreground">{column.title}</p>
                <FooterLinkList links={column.links} linkClassName="text-foreground/85" pillClassName="bg-foreground/10" />
              </nav>
            ))}
          </div>
        </div>

        <div
          data-reveal
          className="mx-6 mt-12 flex flex-col gap-5 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50 p-5 sm:mx-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">{blurb}</p>
          <a
            href={ctaHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary py-2.5 pl-5 pr-4 text-sm font-medium text-primary-foreground outline-none transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {ctaLabel}
            <ArrowUpRightIcon className="size-4" />
          </a>
        </div>

        <div data-reveal className="mt-6 flex items-center gap-6 px-6 text-xs uppercase tracking-[0.06em] text-muted-foreground sm:px-10">
          {legal.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {item.label}
            </a>
          ))}
        </div>

        <FooterMarquee reverse duration={80} className="pb-2 pt-4 text-[clamp(3.5rem,10vw,8rem)] font-light uppercase leading-[1.05] tracking-[-0.04em]">
          {marquee}
        </FooterMarquee>
      </div>
    </footer>
  );
}

export default FooterMarvella;
