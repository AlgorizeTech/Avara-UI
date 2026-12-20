"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { ArrowRightIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import {
  FOOTER_TRAY,
  FooterLinkList,
  FooterWordmark,
  useFooterReveal,
  type FooterColumn,
} from "@/components/custom/ui/footer-kit";

export interface FooterOffgridProps {
  /** The headline, one entry per line. */
  headline?: string[];
  columns?: FooterColumn[];
  wordmark?: string;
  /** Called with the address when the list is joined. */
  onSubscribe?: (email: string) => void;
  className?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", href: "#" },
      { label: "Layer", href: "#" },
      { label: "Collections", href: "#" },
      { label: "Journal", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Delivery & Refunds", href: "#" },
      { label: "Service & Warranty", href: "#" },
      { label: "Size guide", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Stockists", href: "#" },
      { label: "Legal Notice", href: "#" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Dribbble", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "Threads", href: "#" },
      { label: "Vimeo", href: "#" },
    ],
  },
];

/** A outdoor-brand footer: a community headline with a pill email field, a four-column directory and a giant name. */
export function FooterOffgrid({
  headline = ["Enter the network and", "stay off the grid."],
  columns = DEFAULT_COLUMNS,
  wordmark = "Offgrid",
  onSubscribe,
  className,
}: FooterOffgridProps) {
  const ref = useFooterReveal<HTMLDivElement>();
  const [email, setEmail] = React.useState("");
  const [joined, setJoined] = React.useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    onSubscribe?.(email.trim());
    setJoined(true);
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
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 data-reveal className="text-3xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-4xl md:col-span-7 lg:text-5xl">
            {headline.map((line, i) => (
              <React.Fragment key={line}>
                {i > 0 ? <br /> : null}
                <span className={i > 0 ? "text-muted-foreground" : undefined}>{line}</span>
              </React.Fragment>
            ))}
          </h2>
          <form
            data-reveal
            onSubmit={submit}
            className="flex w-full max-w-md items-center rounded-full bg-[#F7F7F6] dark:bg-background/50 p-1.5 pl-5 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30 md:col-span-5 md:justify-self-end"
          >
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (joined) setJoined(false);
              }}
              placeholder={joined ? "Your spot is reserved." : "Enter your email"}
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {joined ? "Joined" : "Join list"}
              {joined ? <CheckIcon className="size-4" animateOnMount /> : <ArrowRightIcon className="size-4" />}
            </button>
          </form>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title} data-reveal aria-label={column.title}>
              <p className="mb-2 text-xs text-muted-foreground">{column.title}</p>
              <FooterLinkList links={column.links} linkClassName="text-foreground/85" pillClassName="bg-foreground/10" />
            </nav>
          ))}
        </div>

        <div className="mt-12 flex items-start">
          <FooterWordmark text={wordmark} className="uppercase" />
          <span aria-hidden className="-ml-2 mt-3 text-xl text-muted-foreground">
            ®
          </span>
        </div>
      </div>
    </footer>
  );
}

export default FooterOffgrid;
