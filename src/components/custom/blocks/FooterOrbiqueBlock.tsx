"use client";


import { cn } from "@/lib/utils";
import {
  FOOTER_TRAY,
  FooterLinkList,
  FooterWordmark,
  useFooterReveal,
  type FooterColumn,
} from "@/components/custom/ui/footer-kit";

export interface FooterOrbiqueProps {
  wordmark?: string;
  invitation?: string;
  email?: string;
  columns?: FooterColumn[];
  hours?: string[];
  address?: string[];
  directEmail?: string;
  phone?: string;
  legal?: { label: string; href: string }[];
  className?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Collection", href: "#" },
      { label: "Objects", href: "#" },
      { label: "Commissions", href: "#" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Story", href: "#" },
      { label: "Materials", href: "#" },
      { label: "Journal", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", href: "#" },
      { label: "Care", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
];

const DEFAULT_LEGAL = [
  { label: "Data Notice", href: "#" },
  { label: "Service Terms", href: "#" },
];

/** A footer under an arch: link columns, a "start a conversation" email, three facts and the brand name filling the base. */
export function FooterOrbique({
  wordmark = "Orbique",
  invitation = "Start a conversation",
  email = "contact@orbique.com",
  columns = DEFAULT_COLUMNS,
  hours = ["Sunday – Thursday", "10:00am – 7:00pm"],
  address = ["Shoreditch Creative Quarter", "88 Redchurch St, London"],
  directEmail = "team@orbique.com",
  phone = "+44 (20) 7123 4580",
  legal = DEFAULT_LEGAL,
  className,
}: FooterOrbiqueProps) {
  const ref = useFooterReveal<HTMLDivElement>();

  return (
    <footer className={cn("w-full p-2 sm:p-3", className)}>
      <div
        ref={ref}
        data-reveal-root
        className={cn(
          "mx-auto w-full max-w-7xl overflow-hidden rounded-[1.75rem] bg-card px-6 pb-8 pt-16 text-foreground sm:rounded-t-[10rem] sm:px-10 sm:pt-28",
          FOOTER_TRAY,
        )}
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((column) => (
              <nav key={column.title} data-reveal aria-label={column.title}>
                <p className="mb-2 text-xs text-muted-foreground">{column.title}</p>
                <FooterLinkList links={column.links} linkClassName="text-foreground/85" pillClassName="bg-foreground/10" />
              </nav>
            ))}
          </div>
          <div data-reveal className="lg:col-span-5 lg:text-right">
            <p className="text-xs text-muted-foreground">{invitation}</p>
            <a
              href={`mailto:${email}`}
              className="mt-2 inline-block rounded text-xl font-medium tracking-tight outline-none transition-colors duration-500 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-2xl"
            >
              {email}
            </a>
          </div>
        </div>

        <div data-reveal className="mt-14 grid gap-5 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50 p-5 text-xs leading-relaxed text-muted-foreground sm:grid-cols-3">
          <p>
            {hours.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p>
            {address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="sm:text-right">
            <a
              href={`mailto:${directEmail}`}
              className="block rounded outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {directEmail}
            </a>
            <a
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              className="block rounded outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {phone}
            </a>
          </p>
        </div>

        <div className="mt-10">
          <FooterWordmark text={wordmark} className="font-medium" />
        </div>

        <div data-reveal className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground">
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
    </footer>
  );
}

export default FooterOrbique;
