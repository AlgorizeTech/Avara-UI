import React from "react";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  ChartNoAxesColumnIcon,
  GlobeIcon,
  RocketIcon,
  TrendingUpIcon,
} from "../ui/animated-icons";
import { HeroRevealStyles, Reveal } from "../ui/hero-reveal";

// ==========================================
// VELOCE HERO
// A SaaS and marketing hero: a loud upper-case headline with three icon chips
// between its words, a line, two actions, and a three-column bento underneath:
// a guide card with a drifting illustration, a portrait with floating figures
// and two stacked proof cards.
// ==========================================

export interface VeloceHeroProps extends React.HTMLAttributes<HTMLElement> {
  /** The first line; the chips sit between `headingStart` and `headingEnd`. */
  headingStart?: string;
  headingEnd?: string;
  /** The second, full-width line. */
  headingLine?: string;
  description?: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  /** The left card. */
  guide?: { title: string; text: string; action: { label: string; href: string }; image?: string };
  /** The centre portrait, ideally a cut-out on a transparent background. */
  portrait?: { src: string; alt: string };
  /** The floating tags on the portrait. */
  floating?: { pill: string; reachLabel: string; reachValue: string; campaigns: string; visits: string };
  /** The two stacked cards on the right. */
  proof?: { title: string; text: string }[];
  /** Faces on the last proof card. */
  avatars?: { src: string; alt?: string }[];
  linkComponent?: React.ElementType;
}

const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const FLOAT = "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const SOFT = "transition-[background-color,color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

const BARS = [28, 44, 34, 58, 46, 72, 64, 88];

export function VeloceHero({
  headingStart = "New",
  headingEnd = "Pace",
  headingLine = "Scaling faster",
  description = "Accelerate every stage of your brand's growth. One workspace to lift visibility, deepen engagement and turn traffic into lasting revenue.",
  primaryAction = { label: "Start free", href: "#" },
  secondaryAction = { label: "Explore more", href: "#" },
  guide = {
    title: "Scaling the craft of modern growth",
    text: "Playbooks built beyond surface-level tactics, giving your team a clear edge.",
    action: { label: "Explore more", href: "#" },
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1795520794/002-1795520794090.png",
  },
  portrait = {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1795613111/veloce-person-removebg-preview-1795613109297.png",
    alt: "A digital marketer peeking over a book",
  },
  floating = { pill: "Scale smarter", reachLabel: "Audience reach", reachValue: "+38%", campaigns: "Ad campaigns", visits: "4,820 visits" },
  proof = [
    { title: "Happy clients", text: "Focused growth systems that help ambitious teams stand out and convert." },
    { title: "Built for high-growth teams", text: "Speed, clarity and smart automation behind every launch." },
  ],
  avatars = [
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg", alt: "Elena" },
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg", alt: "Tom" },
    { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg", alt: "Mara" },
  ],
  linkComponent,
  className,
  ...props
}: VeloceHeroProps) {
  const Link = linkComponent ?? "a";
  const chips = [
    { Icon: ChartNoAxesColumnIcon, tone: "text-amber-600" },
    { Icon: GlobeIcon, tone: "text-emerald-600" },
    { Icon: RocketIcon, tone: "text-blue-600" },
  ];

  return (
    <section
      className={cn("@container w-full bg-background px-4 py-14 text-foreground @lg:px-10 @lg:py-20", className)}
      {...props}
    >
      <HeroRevealStyles />
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="flex flex-col items-center text-[34px] font-semibold uppercase leading-[1.1] tracking-tight @sm:text-5xl @lg:text-[4rem]">
            <Reveal as="span" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>{headingStart}</span>
              <span className="mx-0.5 inline-flex -space-x-2">
                {chips.map(({ Icon, tone }, i) => (
                  <Reveal
                    key={i}
                    as="span"
                    from="pop"
                    step={2 + i}
                    className={cn("flex size-10 items-center justify-center rounded-full ring-2 ring-background @lg:size-12", WELL, tone)}
                  >
                    <Icon className="size-5" />
                  </Reveal>
                ))}
              </span>
              <span>{headingEnd}</span>
            </Reveal>
            <Reveal as="span" step={1} className="w-full">
              {headingLine}
            </Reveal>
          </h1>
          <Reveal as="p" step={3} className="mx-auto mt-7 max-w-[34rem] text-balance text-sm leading-relaxed text-muted-foreground">
            {description}
          </Reveal>
          <Reveal step={4} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primaryAction.href}
              className={cn("group inline-flex h-11 items-center gap-3 rounded-full bg-primary pl-5 pr-2 text-sm font-medium text-primary-foreground hover:shadow-[0_10px_28px_-10px_var(--primary)] active:scale-[0.98]", SOFT)}
            >
              {primaryAction.label}
              <span className="flex size-7 items-center justify-center rounded-full bg-primary-foreground/15">
                <ArrowRightIcon className="size-4" />
              </span>
            </Link>
            <Link
              href={secondaryAction.href}
              className={cn("inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-foreground hover:bg-[#EFEFED] dark:hover:bg-background/70 active:scale-[0.98]", WELL, SOFT)}
            >
              {secondaryAction.label}
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-3.5 @4xl:grid-cols-[3.25fr_4.75fr_4fr]">
          {/* Guide */}
          <Reveal from="left" step={5} className={cn("flex min-h-[19rem] flex-col justify-between rounded-[1.75rem] p-6", WELL)}>
            <h2 className="max-w-[12rem] text-balance text-base font-semibold leading-snug">{guide.title}</h2>
            <div className="relative my-4 flex h-40 items-center justify-center">
              <span aria-hidden className="absolute size-36 rounded-full bg-primary/10 blur-2xl motion-safe:animate-pulse" />
              <span aria-hidden className="absolute size-32 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]" />
              {guide.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={guide.image} alt="" className="relative z-10 size-32 rounded-xl object-contain motion-safe:animate-[veloce-float_6s_ease-in-out_infinite]" />
              )}
            </div>
            <div>
              <p className="text-xs leading-relaxed text-muted-foreground">{guide.text}</p>
              <Link
                href={guide.action.href}
                className={cn("group mt-4 inline-flex h-10 items-center gap-3 rounded-full bg-foreground pl-4 pr-2 text-xs font-medium text-background hover:bg-primary hover:text-primary-foreground", SOFT)}
              >
                {guide.action.label}
                <span className="flex size-6 items-center justify-center rounded-full bg-background/15">
                  <ArrowRightIcon className="size-3.5" />
                </span>
              </Link>
            </div>
          </Reveal>

          {/* Portrait */}
          <Reveal from="fade" step={6} className={cn("relative flex min-h-[26rem] items-end justify-center overflow-hidden rounded-[1.75rem]", WELL)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={portrait.src} alt={portrait.alt} className="relative z-[5] h-[86%] w-auto max-w-none object-contain object-bottom" />
            <span className={cn("absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium", FLOAT)}>
              <GlobeIcon className="size-3.5 text-muted-foreground" />
              {floating.pill}
            </span>
            <div className={cn("absolute right-3 top-3 z-[2] w-40 rounded-[1.25rem] p-3 @sm:w-44", FLOAT)}>
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ChartNoAxesColumnIcon className="size-3" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[11px] text-muted-foreground">{floating.reachLabel}</span>
                  <span className="text-sm font-semibold">{floating.reachValue}</span>
                </div>
              </div>
              <div className="mt-3 flex h-14 items-end gap-1">
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-sm bg-primary/20 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <span className={cn("absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-[1.25rem] px-3.5 py-2.5 text-xs font-medium", FLOAT)}>
              <TrendingUpIcon className="size-4 text-primary" />
              {floating.campaigns}
            </span>
            <span className={cn("absolute bottom-4 right-4 z-10 rounded-full px-3.5 py-2 text-xs font-medium", FLOAT)}>{floating.visits}</span>
          </Reveal>

          {/* Proof */}
          <div className="grid gap-3.5">
            {proof.map((card, i) => (
              <Reveal key={card.title} from="right" step={7 + i} className={cn("flex flex-col justify-between rounded-[1.75rem] p-6", WELL)}>
                <div>
                  <h2 className="text-base font-semibold">{card.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{card.text}</p>
                </div>
                {i === 0 && (
                  <div className="mt-6 flex -space-x-2">
                    {avatars.map((a, k) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={k} src={a.src} alt={a.alt ?? ""} className="size-9 rounded-full object-cover ring-2 ring-[#F7F7F6] dark:ring-background" />
                    ))}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes veloce-float { 0%, 100% { transform: translateY(0) rotate(-1.5deg); } 50% { transform: translateY(-6px) rotate(1.5deg); } }`}</style>
    </section>
  );
}

export default VeloceHero;
