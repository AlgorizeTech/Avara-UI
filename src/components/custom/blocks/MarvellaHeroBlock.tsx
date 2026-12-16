import React from "react";
import { cn } from "@/lib/utils";
import { ArrowDownIcon, CheckIcon } from "../ui/animated-icons";
import { HeroRevealStyles, Reveal } from "../ui/hero-reveal";

// ==========================================
// MARVELLA HERO
// An editorial fashion hero: oversized type behind a bottom-anchored model, a
// dashed grid, a scroll tag, a chamfered call-to-action card, and metadata in
// both lower corners. With several models they dissolve into one another in a
// loop, in CSS alone.
// ==========================================

export interface MarvellaHeroProps extends React.HTMLAttributes<HTMLElement> {
  /** The oversized word behind the model. */
  word?: string;
  /** Cut-out models on a transparent background; more than one cross-fade. */
  models?: { src: string; alt: string }[];
  /** Seconds each model stays in front. */
  interval?: number;
  description?: string;
  category?: string;
  stat?: { value: string; label: string };
  avatars?: { src: string; alt?: string }[];
  cta?: { label: string; href: string };
  scrollLabel?: string;
  year?: string;
  linkComponent?: React.ElementType;
}

export function MarvellaHero({
  word = "Marvella",
  models = [
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542058/3-1796542052043.png", alt: "A model in a tailored coat" },
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542056/8-1796542052014.png", alt: "A model in a layered knit" },
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796542055/9-1796542052010.png", alt: "A model in a long dress" },
  ],
  interval = 4,
  description = "From tailored silhouettes to signature layers, crafted to elevate how you dress every day.",
  category = "Apparel",
  stat = { value: "320K", label: "People influenced" },
  avatars = [
    { src: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200", alt: "Liam" },
    { src: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200", alt: "Aria" },
  ],
  cta = { label: "Check the collection", href: "#" },
  scrollLabel = "Scroll down",
  year = "©2026",
  linkComponent,
  className,
  ...props
}: MarvellaHeroProps) {
  const Link = linkComponent ?? "a";
  const total = interval * models.length;
  const slot = 100 / models.length;
  return (
    <section
      className={cn("@container relative isolate flex min-h-[40rem] w-full flex-col overflow-hidden bg-[#f3f1ec] text-neutral-950 dark:bg-[#121110] dark:text-neutral-50 @3xl:min-h-[46rem]", className)}
      {...props}
    >
      <HeroRevealStyles />
      <style>{`
        @keyframes marvella-cycle { 0% { opacity: 0; } ${(slot * 0.15).toFixed(2)}%, ${(slot * 0.9).toFixed(2)}% { opacity: 1; } ${(slot * 1.15).toFixed(2)}%, 100% { opacity: 0; } }
        .marvella-model { animation: marvella-cycle var(--marvella-total) linear infinite backwards; animation-delay: calc(var(--marvella-i) * var(--marvella-gap)); }
        @media (prefers-reduced-motion: reduce) { .marvella-model { animation: none; opacity: 0; } .marvella-model:first-child { opacity: 1; } }
      `}</style>

      {/* dashed grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex justify-around">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-full w-px bg-[repeating-linear-gradient(to_bottom,color-mix(in_oklab,currentColor_22%,transparent)_0_6px,transparent_6px_12px)]" />
        ))}
      </div>

      <Reveal step={1} className="flex justify-end px-6 pt-6 text-[11px] uppercase tracking-[0.2em] text-neutral-500 @3xl:px-10">
        <span className="inline-flex items-center gap-2">
          [ {scrollLabel} ] <ArrowDownIcon className="size-3.5" />
        </span>
      </Reveal>

      <Reveal
        from="fade"
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[12%] -z-[5] select-none text-center font-semibold uppercase leading-none tracking-[-0.05em]"
        style={{ fontSize: "clamp(4rem, 21cqi, 20rem)" }}
      >
        {word}
      </Reveal>

      <div className="relative mx-auto mt-auto flex h-[30rem] w-full max-w-md items-end justify-center @3xl:h-[34rem]">
        {models.map((m, i) => (
          <div
            key={m.src}
            className={cn("absolute inset-x-0 bottom-0 flex justify-center", models.length > 1 && "marvella-model")}
            style={{ "--marvella-total": `${total}s`, "--marvella-i": i, "--marvella-gap": `${interval}s` } as React.CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.src} alt={m.alt} className="h-[30rem] w-auto max-w-none object-contain object-bottom @3xl:h-[34rem]" />
          </div>
        ))}
      </div>

      <Reveal step={4} className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 @3xl:bottom-10">
        <Link
          href={cta.href}
          className="group inline-flex h-12 items-center gap-3 bg-primary px-6 text-xs font-medium uppercase tracking-[0.14em] text-primary-foreground transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,14px_100%,0_calc(100%-14px))] hover:opacity-90 active:scale-[0.98]"
        >
          <CheckIcon className="size-4" />
          {cta.label}
        </Link>
      </Reveal>

      <Reveal from="left" step={5} className="absolute bottom-6 left-6 hidden max-w-[14rem] @3xl:bottom-10 @3xl:left-10 @3xl:block">
        <div className="flex items-center gap-2">
          <span className="flex -space-x-2">
            {avatars.map((a, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={a.src} alt={a.alt ?? ""} className="size-8 rounded-full object-cover ring-2 ring-[#f3f1ec] dark:ring-[#121110]" />
            ))}
          </span>
          <span className="text-xs text-neutral-500">{year}</span>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>
      </Reveal>

      <Reveal from="right" step={5} className="absolute bottom-6 right-6 hidden text-right @3xl:bottom-10 @3xl:right-10 @3xl:block">
        <div className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">{"//"} {category}</div>
        <div className="mt-3 text-4xl font-semibold tracking-tight">{stat.value}</div>
        <div className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">{stat.label}</div>
      </Reveal>
    </section>
  );
}

export default MarvellaHero;
