"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import {
  DEFAULT_FOOTER_SOCIALS,
  FOOTER_TRAY,
  FooterLinkList,
  FooterMarquee,
  FooterSocials,
  useFooterReveal,
  type FooterColumn,
  type FooterSocial,
} from "@/components/custom/ui/footer-kit";

export interface FooterAnimoraProps {
  headline?: string;
  /** The four contact facts beside the headline. */
  contacts?: { label: string; lines: string[] }[];
  columns?: FooterColumn[];
  socials?: FooterSocial[];
  /** The line that drifts across the bottom. */
  marquee?: string;
  copyright?: string;
  legal?: { label: string; href: string }[];
  /** Called with the address when the email form is sent. */
  onSubscribe?: (email: string) => void;
  className?: string;
}

const DEFAULT_CONTACTS = [
  { label: "Studio", lines: ["742 Evergreen Terrace", "Brooklyn, NY 11201"] },
  { label: "Direct line", lines: ["+ (415) 890-4312"] },
  { label: "Inquiries", lines: ["hello@animora.studio"] },
  { label: "Hours", lines: ["09:30am – 06:30pm"] },
];

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "#" },
      { label: "Work", href: "#" },
      { label: "Process", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Brand identity", href: "#" },
      { label: "Web design", href: "#" },
      { label: "Motion", href: "#" },
    ],
  },
  {
    title: "Journal",
    links: [
      { label: "Articles", href: "#" },
      { label: "Case studies", href: "#" },
      { label: "Newsletter", href: "#" },
    ],
  },
];

const DEFAULT_LEGAL = [
  { label: "Terms of Use", href: "#" },
  { label: "Privacy Notice", href: "#" },
];

/** A studio footer: a headline with an email field, four contact facts, link columns and a drifting wordmark. */
export function FooterAnimora({
  headline = "Ready to build what’s next.",
  contacts = DEFAULT_CONTACTS,
  columns = DEFAULT_COLUMNS,
  socials = DEFAULT_FOOTER_SOCIALS,
  marquee = "Animora Digital Studio —",
  copyright = "© 2026 Animora Studio. All rights reserved.",
  legal = DEFAULT_LEGAL,
  onSubscribe,
  className,
}: FooterAnimoraProps) {
  const ref = useFooterReveal<HTMLDivElement>();
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    onSubscribe?.(email.trim());
    setSent(true);
    setEmail("");
  };

  return (
    <footer className={cn("w-full p-2 sm:p-3", className)}>
      <div
        ref={ref}
        data-reveal-root
        className={cn(
          "mx-auto w-full max-w-7xl overflow-hidden rounded-[1.75rem] bg-card px-6 pt-10 text-foreground sm:px-10 sm:pt-14",
          FOOTER_TRAY,
        )}
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 data-reveal className="max-w-md text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              {headline}
            </h2>
            <form
              data-reveal
              onSubmit={submit}
              className="mt-8 flex max-w-sm items-center gap-2 rounded-full bg-[#F7F7F6] dark:bg-background/50 p-1.5 pl-5 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30"
            >
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (sent) setSent(false);
                }}
                placeholder={sent ? "Got it. We’ll be in touch." : "Drop your email"}
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground outline-none transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <ArrowUpRightIcon className="size-4" />
              </button>
            </form>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 lg:col-span-5">
            {contacts.map((item) => (
              <div key={item.label} data-reveal>
                <dt className="text-xs text-muted-foreground">{item.label}</dt>
                {item.lines.map((line) => (
                  <dd key={line} className="mt-1 text-sm tabular-nums">
                    {line}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title} data-reveal aria-label={column.title}>
              <p className="mb-2 text-xs text-muted-foreground">{column.title}</p>
              <FooterLinkList links={column.links} linkClassName="text-foreground/85" pillClassName="bg-foreground/10" />
            </nav>
          ))}
          <div data-reveal>
            <p className="mb-3 text-xs text-muted-foreground">Connect</p>
            <FooterSocials links={socials} />
          </div>
        </div>

        <FooterMarquee duration={90} className="mt-10 text-[clamp(3rem,8vw,6.5rem)] font-normal leading-[1.1] tracking-[-0.04em]">
          {marquee}
        </FooterMarquee>

        <div className="-mx-6 mt-4 flex flex-col gap-3 bg-[#F7F7F6] dark:bg-background/50 px-6 py-4 text-xs text-muted-foreground sm:-mx-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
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

export default FooterAnimora;
