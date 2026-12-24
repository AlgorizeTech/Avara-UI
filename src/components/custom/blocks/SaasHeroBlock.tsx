"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/animate";
import { SaasCtaButton } from "@/components/custom/ui/saas-cta-button";
import { HeroRevealStyles, Reveal } from "@/components/custom/ui/hero-reveal";
import {
  ChevronUpIcon,
  MessageSquareIcon,
  PlusIcon,
  SparklesIcon,
  XIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import { GlassPanel } from "@/components/custom/blocks/GlassPanelBlock";
import { AnimatedNumber } from "@/components/custom/blocks/AnimatedNumberBlock";
import { AvatarStack, type StackAvatar } from "@/components/custom/blocks/AvatarStackBlock";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export interface SaasHeroAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface SaasHeroTile {
  /** Names the tile for assistive tech and the hover title. */
  name: string;
  /** Your mark: an icon or an `<img>`. It is centred in a rounded square. */
  logo: React.ReactNode;
}

export interface SaasHeroProps {
  /** A dismissible product-update line above the hero. */
  announcement?: { text: string; linkLabel?: string; href?: string };
  /** The laurel mark above the headline. */
  badge?: { title: string; byline: string; href?: string };
  /** The headline, one string per line. The last line takes the gradient. */
  headline: string[];
  description?: string;
  primaryCta?: SaasHeroAction;
  secondaryCta?: SaasHeroAction;
  /** Up to three tiles per side, joined to the card by dotted connectors from `lg` up. Below that they become one row. */
  tiles?: { left?: SaasHeroTile[]; right?: SaasHeroTile[] };
  /** The card in the middle of the stage. `SaasHero.Card` is the checklist card. */
  children?: React.ReactNode;
  /** In Next.js pass `next/link`. */
  linkComponent?: React.ElementType;
  className?: string;
}

/* ------------------------------------------------------------------ */
/* Laurel badge                                                       */
/* ------------------------------------------------------------------ */

const LAUREL_LEFT =
  "M17.047 36.286C21.267 37.92 22.983 36.372 22.983 35.395C21.488 35.269 17.916 35.064 17.047 36.286ZM11.69 34.95C12.738 35.7202 14.0254 36.093 15.3228 36.0019C16.6201 35.9109 17.8429 35.3619 18.773 34.453C17.333 34.053 13.401 33.579 11.69 34.95ZM18.829 31.774C18.669 33.807 20.751 34.95 22.999 35.115C22.589 33.07 20.49 32.157 18.829 31.774ZM14.798 29.9C14.56 30.769 14.887 33.128 18.121 34.064C17.982 32.471 17.135 30.397 14.798 29.9ZM8.38501 32.265C9.21426 33.0923 10.3074 33.6025 11.4741 33.7069C12.6408 33.8112 13.8071 33.503 14.77 32.836C13.474 32.168 10.362 31.266 8.38501 32.265ZM11.802 27.559C11.359 28.415 11.265 30.854 14.128 32.322C14.294 30.752 13.663 28.067 11.802 27.559ZM4.71901 28.507C4.98853 29.0373 5.36304 29.5073 5.81979 29.8884C6.27655 30.2695 6.80601 30.5538 7.37601 30.724C7.94069 30.8898 8.53367 30.9363 9.11728 30.8605C9.70089 30.7848 10.2624 30.5884 10.766 30.284C8.96101 28.587 6.08101 27.936 4.71901 28.507ZM8.99901 23.96C7.71501 26.2 9.07201 28.758 10.484 29.809C11.112 27.727 10.536 25.458 9.00001 23.96H8.99901ZM2.33701 23.863C2.18201 27.342 5.81501 27.153 7.52101 27.176C6.98401 26.445 3.99901 23.795 2.33701 23.863ZM6.81701 20.613C6.14201 21.356 5.12901 24.212 7.37201 26.542C8.07501 24.857 8.22901 22.27 6.81701 20.613ZM0.433011 19.071C0.317011 21.881 2.68201 23.303 4.96301 23.281C4.27701 21.927 2.44301 19.317 0.433011 19.071ZM5.21801 17.135C3.70601 18.025 3.87801 20.899 4.77001 22.395C5.77201 21.002 6.52001 19.271 5.21801 17.135ZM0.333011 14.502C-0.414989 17.061 1.78301 18.792 3.10201 18.94C2.76401 17.718 2.32101 15.553 0.332011 14.502H0.333011ZM4.94001 13.651C3.27301 14.486 2.48301 16.483 3.10701 18.283C4.27001 17.346 5.67101 15.364 4.94001 13.651ZM0.255011 10.555C-0.774989 13.668 1.59001 14.685 2.47001 14.935C2.36501 13.611 1.52301 10.972 0.255011 10.555ZM4.87401 9.738C4.19801 9.933 2.27101 11.515 2.62001 14.348C3.88801 13.634 5.42801 12.274 4.87401 9.738ZM0.953011 5.838C-0.198989 9.664 1.72301 11.235 2.35401 11.548C2.45401 10.338 2.57601 7.511 0.953011 5.838ZM5.21701 5.934C4.01001 6.271 2.48701 8.487 2.55901 10.618C3.75501 10.07 5.54401 7.791 5.21701 5.934ZM4.85701 0C2.05501 2.896 1.66201 5.18 2.48101 7.996C3.75001 6.854 4.76301 3.427 4.85701 0Z";

const LAUREL_RIGHT =
  "M5.953 36.286C1.733 37.92 0.0169983 36.372 0.0169983 35.395C1.512 35.269 5.084 35.064 5.953 36.286ZM11.309 34.95C10.261 35.7202 8.97358 36.093 7.67625 36.0019C6.37893 35.9109 5.15613 35.362 4.226 34.453C5.666 34.053 9.598 33.579 11.309 34.95ZM4.17 31.774C4.33 33.807 2.248 34.95 0 35.115C0.41 33.07 2.509 32.157 4.17 31.774ZM8.202 29.9C8.44 30.769 8.113 33.128 4.879 34.064C5.018 32.471 5.865 30.397 8.202 29.9ZM14.615 32.265C13.7858 33.0923 12.6926 33.6025 11.5259 33.7069C10.3592 33.8112 9.19288 33.503 8.23 32.836C9.526 32.168 12.638 31.266 14.615 32.265ZM11.198 27.559C11.641 28.415 11.735 30.854 8.872 32.322C8.706 30.752 9.337 28.067 11.198 27.559ZM18.281 28.507C18.0115 29.0373 17.637 29.5073 17.1802 29.8884C16.7235 30.2695 16.194 30.5538 15.624 30.724C15.0593 30.8898 14.4663 30.9363 13.8827 30.8605C13.2991 30.7848 12.7376 30.5884 12.234 30.284C14.039 28.587 16.919 27.936 18.281 28.507ZM14.001 23.96C15.285 26.2 13.928 28.758 12.516 29.809C11.888 27.727 12.465 25.458 14.001 23.96ZM20.663 23.863C20.818 27.342 17.185 27.153 15.479 27.176C16.016 26.445 19.001 23.795 20.663 23.863ZM16.183 20.613C16.858 21.356 17.871 24.212 15.628 26.542C14.925 24.857 14.771 22.27 16.183 20.613ZM22.568 19.071C22.684 21.881 20.319 23.303 18.038 23.281C18.724 21.927 20.558 19.317 22.568 19.071ZM17.783 17.135C19.295 18.025 19.123 20.899 18.231 22.395C17.229 21.002 16.481 19.271 17.783 17.135ZM22.667 14.502C23.415 17.061 21.217 18.792 19.898 18.94C20.236 17.718 20.678 15.553 22.667 14.502ZM18.06 13.651C19.727 14.486 20.517 16.483 19.893 18.283C18.73 17.346 17.329 15.364 18.06 13.651ZM22.745 10.555C23.775 13.668 21.41 14.685 20.53 14.935C20.635 13.611 21.477 10.972 22.745 10.555ZM18.126 9.738C18.802 9.933 20.729 11.515 20.38 14.348C19.112 13.634 17.572 12.274 18.126 9.738ZM22.047 5.838C23.199 9.664 21.277 11.235 20.646 11.548C20.546 10.338 20.424 7.511 22.047 5.838ZM17.783 5.934C18.99 6.271 20.513 8.487 20.441 10.618C19.245 10.07 17.456 7.791 17.783 5.934ZM18.143 0C20.945 2.896 21.338 5.18 20.519 7.996C19.25 6.854 18.237 3.427 18.143 0Z";

const SPRIG = "-mx-2 size-10 shrink-0 stroke-1 md:-mx-3 md:size-13";

function Sprig({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 23 37" fill="none" className={className}>
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/** Two laurel sprigs around a title and a byline. */
function LaurelBadge({ title, byline }: { title: string; byline: string }) {
  return (
    <span className="flex items-center font-medium text-muted-foreground">
      <Sprig d={LAUREL_LEFT} className={SPRIG} />
      <span className="flex flex-col items-center justify-center gap-0.5">
        <span className="text-sm leading-none md:text-lg">{title}</span>
        <span className="text-xs md:text-sm">{byline}</span>
      </span>
      <Sprig d={LAUREL_RIGHT} className={SPRIG} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Announcement bar                                                   */
/* ------------------------------------------------------------------ */

function AnnouncementBar({
  text,
  linkLabel,
  href,
  Link,
}: NonNullable<SaasHeroProps["announcement"]> & { Link: React.ElementType }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="relative flex min-h-10 items-center justify-center gap-2 bg-foreground px-10 py-2 text-center text-[13px] text-background">
      <SparklesIcon animated={false} aria-hidden className="size-3.5 shrink-0" />
      <p>
        {text}{" "}
        {linkLabel && (
          <Link href={href ?? "#"} className="font-medium underline underline-offset-4">
            {linkLabel}
          </Link>
        )}
      </p>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full outline-none hover:bg-background/15 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <XIcon animated={false} className="size-3.5" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stage: tiles joined to the card by dotted connectors               */
/* ------------------------------------------------------------------ */

// Geometry in the reference's units: a 1028 x 330 stage that scales uniformly
// with its width, so lines, arrows and tiles keep their proportions.
const W = 1028;
const H = 330;
const TILE = 32;
const TILE_CENTER_X = 47;
const ROWS = [93, 160, 228] as const;
const MID = 160;
const CARD_EDGE = 202;
const JOIN_X = 135;
const ARROW_X = 85;
const LINE_END = 93;
const R = 10;

type Side = "left" | "right";

const mirror = (x: number, side: Side) => (side === "left" ? x : W - x);
const pct = (value: number, total: number) => `${(value / total) * 100}%`;

/** Card edge, bracket join, row, arrow: the way the dot travels. */
function route(side: Side, y: number): string {
  const x = (value: number) => mirror(value, side);
  if (y === MID) return `M${x(CARD_EDGE)} ${y} H${x(LINE_END)}`;
  const dir = y < MID ? -1 : 1;
  return `M${x(CARD_EDGE)} ${MID} H${x(JOIN_X)} V${y - dir * R} Q${x(JOIN_X)} ${y} ${x(JOIN_X - R)} ${y} H${x(LINE_END)}`;
}

const DOTTED = { strokeDasharray: "0.01 5.5", strokeLinecap: "round" as const, strokeWidth: 2.2 };

function Tile({ tile }: { tile: SaasHeroTile }) {
  return (
    <span
      role="img"
      aria-label={tile.name}
      title={tile.name}
      className="flex aspect-square w-full items-center justify-center rounded-[28%] bg-card shadow-[0_0_14px_color-mix(in_oklab,var(--primary-foreground)_55%,transparent),0_0_46px_color-mix(in_oklab,var(--primary)_40%,transparent)] [&_img]:size-[56%] [&_svg]:size-[56%]"
    >
      {tile.logo}
    </span>
  );
}

function Stage({ tiles, children }: { tiles: NonNullable<SaasHeroProps["tiles"]>; children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const sides: { side: Side; tiles: SaasHeroTile[] }[] = [
    { side: "left", tiles: tiles.left ?? [] },
    { side: "right", tiles: tiles.right ?? [] },
  ];
  return (
    <>
      <div className="relative hidden w-full lg:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
          {sides.map(({ side, tiles: list }, s) =>
            ROWS.map((y, i) =>
              list[i] ? (
                <g key={`${side}-${y}`}>
                  <path d={route(side, y)} fill="none" className="stroke-foreground/45" {...DOTTED} />
                  <path
                    d={`M${mirror(0, side)} ${y} H${mirror(TILE_CENTER_X - TILE / 2 - 1, side)}`}
                    fill="none"
                    className="stroke-foreground/45"
                    {...DOTTED}
                  />
                  <path
                    d={(() => {
                      const x = mirror(ARROW_X, side);
                      const tip = side === "left" ? x - 4 : x + 4;
                      const back = side === "left" ? x + 4 : x - 4;
                      return `M${back} ${y - 4} L${tip} ${y} L${back} ${y + 4}Z`;
                    })()}
                    className="fill-foreground/80"
                  />
                  {!reduced && (
                    <circle r={2.6} className="fill-primary">
                      <animateMotion
                        path={route(side, y)}
                        dur="3s"
                        begin={`${s * 0.4 + i * 0.7}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              ) : null,
            ),
          )}
        </svg>

        {sides.map(({ side, tiles: list }) =>
          ROWS.map((y, i) =>
            list[i] ? (
              <div
                key={`${side}-${list[i].name}`}
                className="absolute"
                style={{
                  [side]: pct(TILE_CENTER_X - TILE / 2, W),
                  top: pct(y - TILE / 2, H),
                  width: pct(TILE, W),
                }}
              >
                <Tile tile={list[i]} />
              </div>
            ) : null,
          ),
        )}

        <div className="absolute" style={{ left: pct(CARD_EDGE, W), right: pct(CARD_EDGE, W), top: pct(44, H) }}>
          {children}
        </div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-2xl px-4 lg:hidden">
        {children}
        <div className="mt-8 flex items-center justify-center gap-3">
          {sides.flatMap(({ tiles: list }) => list).map((tile) => (
            <div key={tile.name} className="w-11">
              <Tile tile={tile} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* The hero                                                           */
/* ------------------------------------------------------------------ */

const GRADIENT_TEXT =
  "bg-[linear-gradient(100deg,color-mix(in_oklab,var(--primary)_55%,#4d8cf0)_0%,var(--primary)_45%,color-mix(in_oklab,var(--primary)_60%,var(--foreground))_100%)] bg-clip-text text-transparent";

/** SaaS Hero: an announcement, laurel badge, blurred-in headline and two calls to action over a stage whose card is fed by dotted connectors from provider tiles. */
export function SaasHero({
  announcement,
  badge,
  headline,
  description,
  primaryCta,
  secondaryCta,
  tiles,
  children,
  linkComponent: Link = "a",
  className,
}: SaasHeroProps) {
  let word = 0;
  return (
    <div className={cn("w-full bg-background text-foreground", className)}>
      <HeroRevealStyles />
      {announcement && <AnnouncementBar {...announcement} Link={Link} />}
      <section className="relative isolate overflow-hidden px-4 pb-12 pt-16 text-center sm:pt-24 lg:pb-[2vw]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_70%)]"
        />
        <div className="mx-auto w-full max-w-6xl">
          {badge && (
            <div className="mb-6 flex justify-center md:mb-8">
              <Link
                href={badge.href ?? "#"}
                className="rounded-md text-muted-foreground/80 outline-none transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <LaurelBadge title={badge.title} byline={badge.byline} />
              </Link>
            </div>
          )}

          <h1 className="mx-auto max-w-[15ch] text-balance text-[clamp(2.6rem,1.4rem+4.6vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.035em]">
            {headline.map((line, lineIndex) => (
              <span
                key={line}
                className={cn("block", lineIndex === headline.length - 1 && headline.length > 1 && GRADIENT_TEXT)}
              >
                {line.split(" ").map((w) => (
                  <React.Fragment key={`${w}-${word}`}>
                    <Reveal as="span" step={word++ * 0.7} className="inline-block">
                      {w}
                    </Reveal>{" "}
                  </React.Fragment>
                ))}
              </span>
            ))}
          </h1>

          {description && (
            <Reveal step={5}>
              <p className="mx-auto mt-[22px] max-w-[40rem] text-pretty text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55] text-muted-foreground">
                {description}
              </p>
            </Reveal>
          )}

          {(primaryCta || secondaryCta) && (
            <Reveal step={6} className="mt-[30px] flex flex-wrap items-center justify-center gap-3">
              {primaryCta && (
                <SaasCtaButton {...primaryCta} linkComponent={Link}>
                  {primaryCta.label}
                </SaasCtaButton>
              )}
              {secondaryCta && (
                <SaasCtaButton {...secondaryCta} variant="secondary" linkComponent={Link}>
                  {secondaryCta.label}
                </SaasCtaButton>
              )}
            </Reveal>
          )}
        </div>

        {children && (
          <Reveal step={8} from="fade" className="mt-12 lg:mt-[2.6vw]">
            <Stage tiles={tiles ?? {}}>{children}</Stage>
          </Reveal>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The checklist card                                                 */
/* ------------------------------------------------------------------ */

export interface SaasHeroCardProps {
  badge: string;
  title: string;
  description: string;
  author: { avatar: string; name: string; time: string };
  /** The number the counter counts up to, shown under the chevron. */
  count: number;
  countLabel?: string;
  /** The line inside the prompt bar. Wrap words in a `text-primary` span to accent them. */
  prompt: React.ReactNode;
  avatars?: StackAvatar[];
  className?: string;
}

/** The card in the middle of the stage: a status chip, a title, an author row, a counter and a prompt bar. Mock UI; nothing is fetched. */
function SaasHeroCard({
  badge,
  title,
  description,
  author,
  count,
  countLabel = "steps",
  prompt,
  avatars,
  className,
}: SaasHeroCardProps) {
  return (
    <div className={cn("relative text-left", className)}>
      {/* Halo: a frosted disc with a dark core, centred on the card's top edge */}
      <GlassPanel
        shape="disc"
        className="absolute left-1/2 top-0 z-10 flex size-[clamp(64px,7.4vw,106px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      >
        <span className="flex size-[60%] items-center justify-center rounded-full border border-primary-foreground/30 bg-background/45 text-foreground shadow-[inset_0_0_14px_color-mix(in_oklab,var(--primary)_30%,transparent)] backdrop-blur-md">
          <ZapIcon animated={false} aria-hidden className="size-[42%] fill-current" />
        </span>
      </GlassPanel>

      <GlassPanel
        variant="solid"
        radius="clamp(18px,2.1vw,30px)"
        className="p-[clamp(16px,1.75vw,26px)] pt-[clamp(44px,4vw,60px)] text-foreground lg:pt-[clamp(16px,1.75vw,26px)]"
      >
        <div className="grid grid-cols-[1fr_auto] items-center">
          <div className="min-w-0 pr-4 lg:pr-[5vw]">
            <span className="inline-flex h-[clamp(24px,2.15vw,31px)] items-center gap-1.5 rounded-md bg-primary px-[clamp(8px,0.9vw,13px)] text-[clamp(11px,0.9vw,13px)] font-medium text-primary-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-primary-foreground" />
              {badge}
            </span>
            <p className="mt-[clamp(10px,1vw,15px)] text-[clamp(17px,1.6vw,23px)] font-medium leading-tight tracking-tight">
              {title}
            </p>
            <p className="mt-[clamp(6px,0.8vw,12px)] text-[clamp(12px,1.02vw,15px)] leading-[1.7] text-muted-foreground">
              {description}
            </p>
            <div className="mt-[clamp(12px,1.3vw,19px)] flex items-center gap-[clamp(8px,0.9vw,13px)]">
              <span className="relative shrink-0">
                <img
                  src={author.avatar}
                  alt=""
                  width={48}
                  height={48}
                  className="size-[clamp(34px,3.3vw,48px)] rounded-full border border-primary-foreground/40 object-cover"
                />
                <span
                  aria-hidden
                  className="absolute -bottom-0.5 -right-0.5 size-[clamp(10px,0.9vw,13px)] rounded-[3px] border-2 border-card bg-primary"
                />
              </span>
              <span className="text-[clamp(13px,1.1vw,16px)] font-semibold">{author.name}</span>
              <span className="text-[clamp(11px,0.85vw,13px)] text-muted-foreground">{author.time}</span>
              <span className="ml-auto inline-flex items-center gap-1.5 text-[clamp(11px,0.9vw,13px)] text-muted-foreground">
                <MessageSquareIcon animated={false} aria-hidden className="size-[1.1em]" />
                {count}
              </span>
            </div>
          </div>

          <div className="relative hidden w-[clamp(72px,9vw,130px)] flex-col items-center justify-center gap-[0.5vw] self-stretch sm:flex">
            <span
              aria-hidden
              className="absolute left-0 top-1/2 h-[clamp(44px,5.3vw,76px)] w-px -translate-y-1/2 bg-linear-to-b from-transparent via-foreground/40 to-transparent"
            />
            <span className="flex size-[clamp(20px,2.1vw,30px)] items-center justify-center rounded-full bg-background text-foreground shadow-[0_0_14px_color-mix(in_oklab,var(--primary)_50%,transparent)] dark:bg-foreground dark:text-background">
              <ChevronUpIcon animated={false} aria-hidden className="size-[70%]" />
            </span>
            <AnimatedNumber value={count} className="text-[clamp(13px,1.2vw,17px)] font-medium" />
            <span className="-mt-1 text-[clamp(10px,0.8vw,12px)] text-muted-foreground">{countLabel}</span>
          </div>
        </div>

        <div className="relative mt-[clamp(14px,1.6vw,24px)] flex h-[clamp(38px,3.1vw,46px)] items-center gap-[clamp(8px,0.9vw,13px)] rounded-full bg-muted pl-[clamp(6px,0.6vw,9px)] pr-[clamp(8px,0.7vw,10px)] text-[clamp(11px,1.02vw,15px)]">
          <span
            aria-hidden
            className="flex size-[clamp(22px,1.9vw,28px)] shrink-0 items-center justify-center rounded-full bg-foreground/10 text-foreground/70"
          >
            <PlusIcon animated={false} className="size-[60%]" />
          </span>
          <p className="min-w-0 flex-1 truncate text-foreground/75">{prompt}</p>
          {avatars && (
            <AvatarStack avatars={avatars} variant="zoom" type="default" size="sm" max={3} className="shrink-0" />
          )}
        </div>
      </GlassPanel>
    </div>
  );
}

SaasHero.Card = SaasHeroCard;

export default SaasHero;
