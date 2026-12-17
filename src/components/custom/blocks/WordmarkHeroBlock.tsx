import React from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "../ui/animated-icons";
import { HeroRevealStyles, Reveal } from "../ui/hero-reveal";

// ==========================================
// WORDMARK HERO
// An interiors and lifestyle hero on a warm dark ground: a giant wordmark
// across the foot of the section, a portrait card that overlaps it and lifts
// on hover, a headline and word stack above, and a foot with a caption, a
// vivid accent tile and a pill action.
// ==========================================

export interface WordmarkHeroProps extends React.HTMLAttributes<HTMLElement> {
  /** The giant word across the section. Keep it short; it is sized to the width. */
  wordmark?: string;
  heading?: string;
  /** A stack of words on the right; each is a link. */
  words?: { label: string; href: string }[];
  /** The pills above the portrait. */
  pills?: string[];
  portrait?: { src: string; alt: string };
  caption?: { avatar: string; name: string; text: string };
  accent?: { src: string; alt: string };
  cta?: { label: string; href: string };
  linkComponent?: React.ElementType;
}

const SOFT = "transition-[background-color,color,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

export function WordmarkHero({
  wordmark = "AVARA",
  heading = "Your next calm room starts now",
  words = [
    { label: "Design hub", href: "#" },
    { label: "Roots", href: "#" },
    { label: "Chronicle", href: "#" },
  ],
  pills = ["Timber", "Linen", "Slow living"],
  portrait = {
    src: "https://images.unsplash.com/photo-1729075510531-bed3ee89bc6c?auto=format&fit=crop&w=900&q=85",
    alt: "A studio portrait on a warm orange backdrop",
  },
  caption = {
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    name: "Founder",
    text: "Timber and linen are not just decor. They are how a room learns to be quiet.",
  },
  accent = {
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
    alt: "A vivid red-orange tulip",
  },
  cta = { label: "View collection", href: "#" },
  linkComponent,
  className,
  ...props
}: WordmarkHeroProps) {
  const Link = linkComponent ?? "a";
  return (
    <section
      className={cn("@container relative w-full overflow-hidden bg-[#0e0d0c] px-5 pt-10 text-[#f5f3ef] @2xl:px-10", className)}
      {...props}
    >
      <HeroRevealStyles />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 @3xl:grid-cols-[1fr_auto_1fr] @3xl:items-start">
          <Reveal as="h1" className="max-w-[16rem] text-balance text-2xl font-medium leading-tight tracking-tight @3xl:text-3xl">
            {heading}
          </Reveal>

          <div className="mx-auto flex flex-col items-center gap-4 @3xl:relative @3xl:z-10">
            <Reveal step={1} className="flex flex-wrap justify-center gap-2">
              {pills.map((p) => (
                <span key={p} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs text-white/80">
                  {p}
                </span>
              ))}
            </Reveal>
            <Reveal
              from="fade"
              step={2}
              className="group relative aspect-[4/5] w-48 overflow-hidden rounded-[1.75rem] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 @3xl:w-56 @3xl:translate-y-10 @3xl:hover:translate-y-6"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={portrait.src} alt={portrait.alt} className="size-full object-cover" />
            </Reveal>
          </div>

          <Reveal as="nav" step={3} aria-label="Sections" className="flex flex-col @3xl:items-end">
            {words.map((w) => (
              <Link
                key={w.label}
                href={w.href}
                className={cn("text-3xl font-medium tracking-tight text-white/45 hover:text-white @3xl:text-4xl", SOFT)}
              >
                {w.label}
              </Link>
            ))}
          </Reveal>
        </div>

        <Reveal
          from="fade"
          step={4}
          aria-hidden
          className="pointer-events-none mt-6 select-none text-center font-semibold leading-[0.8] tracking-[-0.06em] text-[#f5f3ef] @3xl:mt-0"
          style={{ fontSize: "clamp(5rem, 28cqi, 22rem)" }}
        >
          {wordmark}
        </Reveal>

        <div className="relative z-10 -mt-4 grid items-end gap-6 pb-8 @3xl:grid-cols-[1.3fr_auto_1fr]">
          <Reveal step={5} className="flex max-w-sm items-start gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={caption.avatar} alt={caption.name} className="size-11 shrink-0 rounded-full object-cover" />
            <p className="text-xs leading-relaxed text-white/65">{caption.text}</p>
          </Reveal>
          <Reveal step={6} className="hidden size-20 overflow-hidden rounded-[1.25rem] @3xl:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={accent.src} alt={accent.alt} className="size-full object-cover" />
          </Reveal>
          <Reveal step={7} className="@3xl:justify-self-end">
            <Link
              href={cta.href}
              className={cn("group inline-flex h-12 items-center gap-3 rounded-full bg-primary pl-6 pr-2 text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.98]", SOFT)}
            >
              {cta.label}
              <span className="flex size-8 items-center justify-center rounded-full bg-black/20">
                <ArrowRightIcon className="size-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default WordmarkHero;
