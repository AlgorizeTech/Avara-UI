"use client";

import type { ReactNode } from "react";
import { Eye, Play, TrendingUp, Wand2, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CtaSectionTabletProps {
  /** Headline. Use `\n` for a line break; everything after the first break is muted. */
  heading?: string;
  subheading?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  /** Text of the outlined button with the play mark. Pass an empty string to hide it. */
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  /** Photo shown in the tablet's "Live Preview" card. */
  previewImage?: string;
  /** Faces shown in the tablet's collaboration card. */
  avatars?: string[];
  className?: string;
}

const DEFAULT_PREVIEW_IMAGE =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1795848272/gemini_generated_image_rjovsfrjovsfrjov-1795848268642.jpg";

const DEFAULT_AVATARS = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_80,h_80,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_80,h_80,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_80,h_80,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
];

function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-background/70 px-1.5 py-0.5 text-[6.5px] text-muted-foreground">
      {children}
    </span>
  );
}

function TabletScreen({
  previewImage,
  avatars,
}: {
  previewImage: string;
  avatars: string[];
}) {
  return (
    <div className="min-h-[330px] overflow-hidden rounded-[13px] bg-muted px-4 pb-4 pt-2.5 @sm:px-5 @sm:pb-5 @sm:pt-3 @4xl:min-h-[380px]">
      <span className="inline-flex items-center rounded-full bg-card px-1.5 py-px text-[5.5px] font-medium text-muted-foreground">
        Smart Studio
      </span>

      <div className="mt-2 flex items-center justify-between gap-3 pr-3 @sm:pr-5 @4xl:pr-8">
        <p className="text-[17.5px] font-semibold leading-[1.18] tracking-tight text-foreground @sm:text-[19px]">
          Craft high-converting emails
          <br />
          <span className="mt-[3px] inline-block text-muted-foreground">in minutes.</span>
        </p>
        <div className="flex shrink-0 -space-x-1.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-background text-primary">
            <TrendingUp className="size-2.5" />
          </span>
          <span className="relative z-10 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Zap className="size-2.5 fill-current" />
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-card p-3">
          <p className="text-[8.5px] font-semibold tracking-tight text-foreground">
            Write subject lines that get opened
          </p>
          <div className="mt-2 rounded-lg bg-muted/70 p-2">
            <div className="flex items-center justify-between text-[7px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Wand2 className="size-2.5 text-primary" />
                AI Copy Assistant
              </span>
              <span className="font-semibold text-emerald-500">+22.4%</span>
            </div>
            <p className="mt-1.5 text-[8px] font-medium text-foreground">Welcome Series</p>
            <div className="mt-2 flex items-center justify-center gap-1 rounded-full bg-primary py-1 text-[7.5px] font-medium text-primary-foreground">
              <Zap className="size-2.5 fill-current" />
              Suggest New Line
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <Pill>Onboarding</Pill>
            <Pill>Retention</Pill>
          </div>
          <div className="mt-2 rounded-md bg-muted/70 px-2 py-1.5 text-[6.5px] text-muted-foreground">
            <p className="truncate">Your onboarding checklist is ready — launch in 5 minutes</p>
            <div className="mt-1.5 flex items-center justify-between text-[6px]">
              <span className="inline-flex items-center gap-1 font-medium text-emerald-500">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Approved
              </span>
              <span>99.1% score</span>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-md bg-muted/70 px-2 py-1.5 text-[6.5px] text-muted-foreground">
            <span>Click rate lift</span>
            <span className="font-semibold text-emerald-500">+31.2%</span>
          </div>
        </div>

        <div className="rounded-xl bg-card p-3">
          <p className="text-center text-[8.5px] font-semibold tracking-tight text-foreground">
            Collaborate before you hit send
          </p>
          <div className="mt-2.5 grid grid-cols-12 items-start gap-2">
            <div className="col-span-7 rounded-lg bg-muted/70 p-2">
              <p className="text-[6px] font-medium text-muted-foreground">Live Preview</p>
              <div className="mt-1.5 h-16 overflow-hidden rounded-md">
                <img src={previewImage} alt="" className="size-full object-cover" />
              </div>
              <p className="mt-2 text-[6.5px] leading-snug text-muted-foreground">
                Real-time feedback from your growth team
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                {avatars[0] && (
                  <img src={avatars[0]} alt="" className="size-3.5 shrink-0 rounded-full object-cover" />
                )}
                <span className="text-[6px] font-medium text-muted-foreground">Nadia Rahman</span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col items-start">
              <div className="inline-flex items-center gap-1 rounded-full bg-muted/70 px-2 py-1 text-[6px] font-medium text-muted-foreground">
                <Eye className="size-2.5" />
                <span>2,450 Opens</span>
              </div>
              <div className="mt-2.5 flex items-center -space-x-1">
                {avatars.slice(0, 3).map((src, i) => (
                  <img key={i} src={src} alt="" className="size-4 rounded-full object-cover" />
                ))}
                <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[5px] font-semibold text-primary-foreground">
                  16+
                </span>
              </div>
              <div className="relative z-10 -ml-5 mt-2.5 w-[calc(100%+20px)] rounded-xl bg-background p-2">
                <div className="flex items-center gap-1.5">
                  {avatars[2] && (
                    <img src={avatars[2]} alt="" className="size-3.5 shrink-0 rounded-full object-cover" />
                  )}
                  <span className="text-[6.5px] font-semibold text-foreground">David Chen</span>
                </div>
                <p className="mt-1 text-[5.5px] leading-snug text-muted-foreground">
                  <span className="rounded bg-primary/15 px-0.5 font-medium text-primary">@Sarah</span>{" "}
                  the new subject line tested 18% higher in our morning batch
                </p>
                <div className="mt-1 flex items-center gap-2 text-[5px] text-muted-foreground">
                  <span>Like</span>
                  <span>Reply</span>
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  {avatars[1] && (
                    <img src={avatars[1]} alt="" className="size-3.5 shrink-0 rounded-full object-cover" />
                  )}
                  <div>
                    <p className="text-[6px] font-semibold leading-none text-foreground">Claire Bennett</p>
                    <span className="mt-1 block h-1 w-10 rounded-full bg-border" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Closing call to action: headline and two buttons beside a tablet, tilted, showing the product. */
export function CtaSectionTablet({
  heading = "Ship better email flows\nstarting today",
  subheading = "Connect your product events, personalize every message, and scale without limits.",
  primaryCtaText = "Get Started Free",
  primaryCtaHref = "#",
  secondaryCtaText = "Tour the Product",
  secondaryCtaHref = "#",
  previewImage = DEFAULT_PREVIEW_IMAGE,
  avatars = DEFAULT_AVATARS,
  className,
}: CtaSectionTabletProps) {
  const [first, ...rest] = heading.split("\n");

  return (
    <section className={cn("@container w-full", className)}>
      <div className="relative mx-auto max-w-md overflow-hidden rounded-[24px] border border-border bg-card text-card-foreground @lg:max-w-xl @4xl:max-w-5xl @4xl:rounded-[28px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative grid grid-cols-1 items-stretch gap-6 px-6 @sm:px-8 @4xl:grid-cols-12 @4xl:gap-4 @4xl:px-12">
          <div className="relative z-10 pb-3 pt-7 @4xl:col-span-6 @4xl:py-20">
            <h3 className="text-[32px] font-medium leading-[1.12] tracking-tight @sm:text-[38px] @4xl:text-[48px]">
              {first}
              {rest.map((line, i) => (
                <span key={i}>
                  <br />
                  <span className="text-muted-foreground">{line}</span>
                </span>
              ))}
            </h3>

            {subheading && (
              <p className="mt-5 max-w-md text-[12px] leading-relaxed text-muted-foreground @4xl:text-[13px]">
                {subheading}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={primaryCtaHref}
                className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-[12.5px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {primaryCtaText}
              </a>
              {secondaryCtaText && (
                <a
                  href={secondaryCtaHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-border bg-background px-6 py-3.5 text-[12.5px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <span className="flex size-[18px] items-center justify-center rounded-full bg-foreground text-background">
                    <Play className="ml-px size-2.5 fill-current" aria-hidden />
                  </span>
                  <span>{secondaryCtaText}</span>
                </a>
              )}
            </div>
          </div>

          <div className="relative h-[280px] @sm:h-[300px] @4xl:col-span-6 @4xl:h-auto @4xl:self-stretch">
            <div
              aria-hidden
              className="absolute left-2 top-14 w-[420px] origin-top-left -rotate-[9.5deg] rounded-[24px] bg-gradient-to-br from-zinc-300 via-zinc-500 to-zinc-400 p-[2px] @sm:left-4 @sm:w-[450px] @4xl:left-6 @4xl:top-[142px] @4xl:w-[520px] dark:from-zinc-600 dark:via-zinc-800 dark:to-zinc-700"
            >
              <div className="relative rounded-[22px] bg-[#111215] p-[11px] @sm:p-[13px]">
                <span className="absolute left-[4.5px] top-1/2 size-[4px] -translate-y-1/2 rounded-full bg-zinc-700 ring-1 ring-zinc-600/50 @sm:left-[5.5px]" />
                <TabletScreen previewImage={previewImage} avatars={avatars} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
