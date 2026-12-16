import React from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "../ui/animated-icons";
import { HeroRevealStyles, Reveal } from "../ui/hero-reveal";

// ==========================================
// ORBIQUE HERO
// A studio hero on a near-black ground: an atmospheric photograph fading into
// the page, a proof row (faces and a line) and, at the foot, a large headline
// on the left with two preview cards on the right.
// ==========================================

export interface OrbiqueHeroProps extends React.HTMLAttributes<HTMLElement> {
  /** The atmospheric photograph behind everything. */
  backdrop?: string;
  heading?: string;
  /** The second headline line, in a softer tone. */
  headingAccent?: string;
  description?: string;
  proof?: { label: string; location?: string };
  avatars?: { src: string; name: string }[];
  /** Two preview cards, left and right. */
  cards?: { src: string; alt: string; href?: string }[];
  cta?: { label: string; href: string };
  linkComponent?: React.ElementType;
}

const SOFT = "transition-[background-color,color,transform,box-shadow,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

export function OrbiqueHero({
  backdrop = "https://images.unsplash.com/photo-1768979121229-392fce4957ab?auto=format&fit=crop&w=2400&q=85",
  heading = "Shaping future brands",
  headingAccent = "through pure design.",
  description = "An independent studio for identity, product and motion. We turn early sketches into brands people remember, and ship them.",
  proof = { label: "Backed by visionary founders", location: "Lisbon · Remote" },
  avatars = [
    { name: "Ana Watson", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" },
    { name: "Tom Hardy", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg" },
    { name: "Mara Jade", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,h_160,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  ],
  cards = [
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1497366216548-37526070297c-1796645137230.avif", alt: "A hand sketching a layout" },
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796645138/photo-1581291518633-83b4ebd1d83e-1796645137240.avif", alt: "A phone showing a finished interface" },
  ],
  cta = { label: "Let's talk", href: "#" },
  linkComponent,
  className,
  ...props
}: OrbiqueHeroProps) {
  const Link = linkComponent ?? "a";
  return (
    <section
      className={cn("@container relative w-full overflow-hidden bg-[#070709] text-white", className)}
      {...props}
    >
      <HeroRevealStyles />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={backdrop} alt="" className="h-[78%] w-full scale-105 object-cover object-center opacity-70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 42% at 62% 28%, rgba(214,152,92,0.22) 0%, rgba(110,148,196,0.14) 45%, transparent 78%), radial-gradient(45% 36% at 24% 34%, rgba(120,152,190,0.16) 0%, transparent 72%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-[#070709]/45 to-[#070709]" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#070709] via-[#070709]/95 to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-[34rem] flex-col justify-end px-5 pb-10 pt-24 @sm:px-8 @4xl:min-h-[42rem] @4xl:px-14 @4xl:pb-14">
        <div className="space-y-8">
          <Reveal className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {avatars.map((a, i) => (
                  <Reveal key={a.name} as="span" from="pop" step={i} className="group relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={a.src}
                      alt={a.name}
                      className="size-9 rounded-full object-cover ring-2 ring-[#070709] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
                    />
                  </Reveal>
                ))}
              </div>
              <span className="text-xs text-white/70">{proof.label}</span>
            </div>
            {proof.location && <span className="text-xs text-white/50">{proof.location}</span>}
          </Reveal>

          <div className="grid items-end gap-8 @4xl:grid-cols-[1.15fr_1fr] @4xl:gap-14">
            <div>
              <h1 className="text-balance text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.035em] @lg:text-6xl @4xl:text-[4.25rem]">
                <Reveal as="span" step={1} className="block">{heading}</Reveal>
                <Reveal as="span" step={2} className="block text-white/55">{headingAccent}</Reveal>
              </h1>
              <Reveal as="p" step={3} className="mt-6 max-w-[27rem] text-sm leading-relaxed text-white/60">
                {description}
              </Reveal>
              <Reveal step={4} className="mt-8">
                <Link
                  href={cta.href}
                  className={cn("group inline-flex h-11 items-center gap-3 rounded-full bg-primary pl-5 pr-1.5 text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.98]", SOFT)}
                >
                  {cta.label}
                  <span className="flex size-8 items-center justify-center rounded-full bg-black/20">
                    <ArrowRightIcon className="size-4" />
                  </span>
                </Link>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {cards.slice(0, 2).map((card, i) => (
                <Reveal key={card.src} from="right" step={4 + i} className="group relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-white/5 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrbiqueHero;
