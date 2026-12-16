import React from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, ArrowDownIcon, HandIcon } from "../ui/animated-icons";
import { HeroRevealStyles, Reveal } from "../ui/hero-reveal";

// ==========================================
// ANIMORA HERO
// A creative studio hero held in a rounded frame with room around it: a
// full-bleed looping video, a display headline on the left, a line and a
// connected pill action on the right, a frosted offer badge and a quiet foot
// with a scroll cue and social links.
// ==========================================

export interface AnimoraHeroProps extends React.HTMLAttributes<HTMLElement> {
  /** A short looping, muted video. */
  video?: string;
  /** Shown while the video loads and under reduced motion. */
  poster?: string;
  /** Two lines; break them with a newline. */
  heading?: string;
  description?: string;
  cta?: { label: string; href: string };
  offer?: { title: string; text: string; label: string; href: string };
  scrollLabel?: string;
  scrollHref?: string;
  copyright?: string;
  socials?: { label: string; href: string; icon: React.ReactNode }[];
  linkComponent?: React.ElementType;
}

const FROST =
  "bg-white/15 backdrop-blur-xl shadow-[0_1px_2px_rgb(0_0_0/0.08),0_18px_40px_-24px_rgb(0_0_0/0.5)]";
const SOFT = "transition-[background-color,color,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

const Dot = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
    <path d={d} />
  </svg>
);

export function AnimoraHero({
  video = "https://cdn.pixabay.com/video/2024/02/06/199596-910653729_large.mp4",
  poster,
  heading = "Crafting digital\nmotion & form.",
  description = "We are an independent studio designing brands, interfaces and the motion that makes them feel alive.",
  cta = { label: "Book a call", href: "#" },
  offer = { title: "Tailored design for your brand", text: "Studio pass", label: "Claim it", href: "#" },
  scrollLabel = "Explore work",
  scrollHref = "#",
  copyright = "© 2026 Animora Studio",
  socials = [
    { label: "Instagram", href: "#", icon: <Dot d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01" /> },
    { label: "Chat", href: "#", icon: <Dot d="M4 20l1.4-4.2A8 8 0 1 1 8.2 18.6L4 20Z" /> },
    { label: "Facebook", href: "#", icon: <Dot d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" /> },
  ],
  linkComponent,
  className,
  ...props
}: AnimoraHeroProps) {
  const Link = linkComponent ?? "a";
  const lines = heading.split("\n");

  return (
    <section className={cn("w-full bg-background p-3 @container sm:p-4", className)} {...props}>
      <HeroRevealStyles />
      <div className="relative isolate flex min-h-[36rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-neutral-950 text-white sm:min-h-[42rem]">
        <video
          className="absolute inset-0 -z-10 size-full object-cover motion-reduce:hidden"
          src={video}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        {poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="" aria-hidden className="absolute inset-0 -z-10 hidden size-full object-cover motion-reduce:block" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/10 to-black/65" />

        <div className="grid flex-1 content-center gap-8 px-6 pt-20 sm:px-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pt-28">
          <h1 className="text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-[0.96] tracking-[-0.04em]">
            {lines.map((line, i) => (
              <Reveal key={i} as="span" step={i} className="block">
                {line}
              </Reveal>
            ))}
          </h1>
          <div className="max-w-sm lg:justify-self-end">
            <Reveal as="p" step={2} className="text-sm leading-relaxed text-white/80">
              {description}
            </Reveal>
            <Reveal step={3} className="mt-6">
              <Link
                href={cta.href}
                className={cn("group inline-flex items-center rounded-full bg-white pl-6 pr-1.5 text-sm font-medium text-neutral-950 active:scale-[0.98]", SOFT, "h-12 gap-4 hover:bg-white/90")}
              >
                {cta.label}
                <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <ArrowRightIcon className="size-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="relative px-6 pb-6 sm:px-10">
          <Reveal
            from="right"
            step={5}
            className={cn("mb-8 ml-auto flex w-full max-w-xs items-center gap-3 rounded-[1.25rem] p-3 sm:mb-0 sm:absolute sm:bottom-24 sm:right-10", FROST)}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/20">
              <HandIcon className="size-5" />
            </span>
            <div className="min-w-0 flex-1 text-xs leading-snug">
              <div className="font-medium">{offer.title}</div>
              <div className="text-white/70">{offer.text}</div>
            </div>
            <Link href={offer.href} className={cn("rounded-full bg-white px-3.5 py-2 text-xs font-medium text-neutral-950 hover:bg-white/90", SOFT)}>
              {offer.label}
            </Link>
          </Reveal>

          <Reveal step={6} className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-xs text-white/75">
            <span className="hidden sm:block">{copyright}</span>
            <Link href={scrollHref} className="group inline-flex items-center gap-2 justify-self-center hover:text-white">
              <ArrowDownIcon className="size-4" />
              {scrollLabel}
            </Link>
            <div className="flex justify-end gap-2">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className={cn("flex size-9 items-center justify-center rounded-full hover:bg-white/25", FROST, SOFT)}
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default AnimoraHero;
