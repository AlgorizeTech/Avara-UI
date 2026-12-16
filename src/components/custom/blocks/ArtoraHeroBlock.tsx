import React from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon, GlobeIcon } from "../ui/animated-icons";
import { HeroRevealStyles, Reveal } from "../ui/hero-reveal";

// ==========================================
// ARTORA HERO
// A monochrome agency hero on a Swiss grid: a studio card with its metadata
// beside a huge tight-tracked headline, a hairline, then an editorial
// statement next to a three-card strip where one tile is the accent call to
// action. Crosshairs mark the strip's corners.
// ==========================================

export interface ArtoraHeroProps extends React.HTMLAttributes<HTMLElement> {
  badge?: string;
  /** Lines of the headline; each is its own line. */
  heading?: string[];
  year?: string;
  studio?: { src: string; alt: string; caption: string; meta: string };
  proof?: { label: string; avatars: { src: string; alt?: string }[] };
  statement?: string;
  /** Two image tiles; the third tile is the call to action. */
  tiles?: { src: string; alt: string; label: string }[];
  cta?: { label: string; href: string };
  linkComponent?: React.ElementType;
}

const SOFT = "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

function Crosshair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("absolute size-4 text-foreground/70", className)} aria-hidden>
      <path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function ArtoraHero({
  badge = "Incredible agency",
  heading = ["We shape", "bold brands"],
  year = "©2026",
  studio = {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85",
    alt: "A bright, minimal studio space",
    caption: "Our studio",
    meta: "Brand, print and motion",
  },
  proof = {
    label: "1K+ people trust us",
    avatars: [
      { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&h=160&q=80", alt: "" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80", alt: "" },
      { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80", alt: "" },
    ],
  },
  statement = "We believe great design is a conversation between structure and surprise. Every project starts with a grid and ends somewhere it could not have started.",
  tiles = [
    { src: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=85", alt: "Editorial print and packaging", label: "Print" },
    { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85", alt: "A sculptural 3D identity study", label: "Identity" },
  ],
  cta = { label: "Let's collaborate", href: "#" },
  linkComponent,
  className,
  ...props
}: ArtoraHeroProps) {
  const Link = linkComponent ?? "a";
  return (
    <section className={cn("@container w-full bg-background px-5 py-10 text-foreground @2xl:px-10 @2xl:py-14", className)} {...props}>
      <HeroRevealStyles />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 @3xl:grid-cols-[minmax(0,17rem)_1fr] @3xl:gap-12">
          <Reveal from="left" className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={studio.src}
                alt={studio.alt}
                className="size-full object-cover grayscale transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between text-xs">
              <span className="font-medium">{studio.caption}</span>
              <span className="text-muted-foreground">{studio.meta}</span>
            </div>
          </Reveal>

          <div className="flex flex-col justify-between gap-10">
            <Reveal step={1} className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.14em]">
              <span className="rounded-full bg-[#F7F7F6] px-3.5 py-2 dark:bg-background/50">[ {badge} ]</span>
              <span className="flex items-center gap-2.5">
                <span className="flex -space-x-2">
                  {proof.avatars.map((a, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={a.src} alt={a.alt ?? ""} className="size-7 rounded-full object-cover ring-2 ring-background grayscale" />
                  ))}
                </span>
                [ {proof.label} ]
              </span>
            </Reveal>

            <h1 className="text-[clamp(3rem,9.5vw,8.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.05em]">
              {heading.map((line, i) => (
                <Reveal key={line} as="span" step={2 + i} className="block">
                  {line}
                </Reveal>
              ))}
            </h1>
            <Reveal step={4} className="text-right text-xs tracking-[0.14em] text-muted-foreground">
              {year}
            </Reveal>
          </div>
        </div>

        <Reveal as="hr" step={5} className="my-10 h-px w-full border-0 bg-foreground/15" />

        <div className="grid gap-8 @3xl:grid-cols-[minmax(0,17rem)_1fr] @3xl:gap-12">
          <Reveal step={6} className="flex gap-4">
            <GlobeIcon className="mt-1 size-5 shrink-0" />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{statement}</p>
          </Reveal>

          <Reveal step={7} className="relative grid grid-cols-1 gap-3 @xl:grid-cols-3">
            <Crosshair className="-left-2 -top-2" />
            <Crosshair className="-right-2 -top-2" />
            <Crosshair className="-bottom-2 -left-2" />
            <Crosshair className="-bottom-2 -right-2" />
            {tiles.slice(0, 2).map((tile) => (
              <div key={tile.src} className="group relative aspect-[4/5] overflow-hidden rounded-[1.25rem] @xl:aspect-[3/4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt={tile.alt}
                  className="size-full object-cover grayscale transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:grayscale-0"
                />
                <span className="absolute left-3 top-3 rounded-full bg-card px-3 py-1.5 text-[11px] font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
                  {tile.label}
                </span>
              </div>
            ))}
            <Link
              href={cta.href}
              className={cn("group flex aspect-[4/3] flex-col justify-between rounded-[1.25rem] bg-primary p-5 text-primary-foreground @xl:aspect-[3/4]", SOFT, "hover:opacity-95 active:scale-[0.99]")}
            >
              <ArrowUpRightIcon className="size-7 self-end" />
              <span className="text-2xl font-semibold uppercase leading-[0.95] tracking-[-0.03em]">{cta.label}</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ArtoraHero;
