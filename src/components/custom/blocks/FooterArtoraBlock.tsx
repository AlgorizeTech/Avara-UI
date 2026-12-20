"use client";


import { cn } from "@/lib/utils";
import { ArrowUpIcon } from "@/components/custom/ui/animated-icons";
import {
  FOOTER_TRAY,
  FooterLinkList,
  useFooterReveal,
  type FooterColumn,
} from "@/components/custom/ui/footer-kit";

export interface FooterArtoraProps {
  brandName?: string;
  /** Small line above the email. */
  invitation?: string;
  email?: string;
  columns?: FooterColumn[];
  /** The mono line and the temperature-style reading beside it. */
  note?: string;
  reading?: string;
  address?: string[];
  hours?: string[];
  copyright?: string;
  legal?: { label: string; href: string }[];
  className?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Studio",
    links: [
      { label: "Overview", href: "#" },
      { label: "Projects", href: "#" },
      { label: "Process", href: "#" },
      { label: "Journal", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Architecture", href: "#" },
      { label: "Interiors", href: "#" },
      { label: "Landscape", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Dribbble", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
];

const DEFAULT_LEGAL = [
  { label: "Terms of Service", href: "#" },
  { label: "Privacy Notice", href: "#" },
];

/** A editorial footer: link columns beside a large email with a drawn underline, then a wordmark row. */
export function FooterArtora({
  brandName = "Artora",
  invitation = "Let’s shape your next launch",
  email = "contact@artorastudio.co",
  columns = DEFAULT_COLUMNS,
  note = "// Shaping ideas into enduring form.",
  reading = "24–26°",
  address = ["812 Mercer Street, Suite 4B", "Austin, 78701"],
  hours = ["Monday – Friday", "09.00 – 18.00"],
  copyright = "© 2026 Artora Studio. All rights reserved.",
  legal = DEFAULT_LEGAL,
  className,
}: FooterArtoraProps) {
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
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {columns.map((column) => (
              <nav key={column.title} data-reveal aria-label={column.title}>
                <p className="mb-2 text-xs uppercase tracking-[0.08em] text-muted-foreground">{column.title}</p>
                <FooterLinkList links={column.links} linkClassName="text-foreground/85" pillClassName="bg-foreground/10" />
              </nav>
            ))}
          </div>

          <div data-reveal className="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
            <p className="text-xs uppercase tracking-[0.08em] text-muted-foreground">{invitation}</p>
            <a
              href={`mailto:${email}`}
              className="group relative mt-3 inline-block rounded pb-2 text-2xl font-medium tracking-[-0.035em] outline-none transition-colors duration-500 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-4xl"
            >
              {email}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-current opacity-50 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>

        <div data-reveal className="mt-16 flex items-center justify-between gap-4 font-mono text-[11px] text-muted-foreground">
          <span>{note}</span>
          <span className="flex items-center gap-3">
            {reading}
            <span aria-hidden className="flex h-3 items-end gap-[2px]">
              {[10, 6, 12, 4, 9, 12, 5, 8, 12, 6, 10, 4].map((height, i) => (
                <i key={i} className="block w-[2px] bg-current" style={{ height }} />
              ))}
            </span>
          </span>
        </div>

        <div
          data-reveal
          className="mt-6 grid gap-6 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50 p-5 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-center"
        >
          <a
            href="#"
            className="inline-flex w-fit items-start gap-0.5 rounded text-3xl font-extrabold uppercase leading-none tracking-[-0.04em] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {brandName}
            <span className="mt-0.5 text-[10px] font-semibold tracking-normal text-muted-foreground">®</span>
          </a>
          <p className="text-[11px] uppercase leading-relaxed tracking-[0.04em] text-muted-foreground">
            {address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="text-[11px] uppercase leading-relaxed tracking-[0.04em] text-muted-foreground">
            {hours.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex size-10 items-center justify-center justify-self-start rounded-full bg-foreground/10 outline-none transition-colors duration-500 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:justify-self-end"
          >
            <ArrowUpIcon className="size-4" />
          </button>
        </div>

        <div data-reveal className="mt-5 flex flex-col gap-3 px-1 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{copyright}</p>
          <div className="flex items-center gap-6">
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
        </div>
      </div>
    </footer>
  );
}

export default FooterArtora;
