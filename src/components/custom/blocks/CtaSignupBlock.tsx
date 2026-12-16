"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, useInView, usePrefersReducedMotion, useSwapBlur } from "@/lib/animate";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  StarIcon,
  type IconComponent,
} from "@/components/custom/ui/animated-icons";
import { PillTabs } from "@/components/custom/ui/pill-tabs";
import { FOCUS, SETTLE_CLASS, WELL } from "@/components/custom/ui/overlay";
import { AvatarStack, type StackAvatar } from "./AvatarStackBlock";

// ==========================================
// CTA SIGNUP
// A closing call to action built the way people actually convert: one clear
// promise, an email field right where the eye lands, proof beside the button
// and a live peek at the product. A switch above the form re-aims the whole
// pitch at a different audience, and the form turns into a confirmation when
// your `onSubmit` resolves.
// ==========================================

/** The product peek: one headline number, its trend and a few recent events. */
export interface CtaSignupPreview {
  /** Small title on the preview card, e.g. "This week". */
  title: string;
  metric: {
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
    /** Shown next to the number, e.g. "+18%". */
    change?: string;
  };
  /** Oldest first. Drawn as the trend line under the number. */
  series: number[];
  activity: {
    name: string;
    note: string;
    /** A short status chip, e.g. "Shipped". */
    badge?: string;
    /** A photo; initials are drawn when it is missing. */
    avatar?: string;
  }[];
}

/** One pitch. With a single audience the switch is hidden. */
export interface CtaSignupAudience {
  id: string;
  label: string;
  icon?: IconComponent;
  heading: string;
  /** A phrase inside `heading`, set in the accent colour. */
  accent?: string;
  description: string;
  /** Short reasons to say yes, shown as a check list. */
  points: string[];
  /** Button label for this audience. */
  action?: string;
  preview: CtaSignupPreview;
}

export interface CtaSignupProof {
  avatars: StackAvatar[];
  /** Out of five. */
  rating?: number;
  /** e.g. "from 1,200 reviews". */
  label: string;
}

export interface CtaSignupTicker {
  name: string;
  /** e.g. "joined the waitlist". */
  action: string;
  avatar?: string;
}

export interface CtaSignupSubmit {
  email: string;
  audience: string;
}

export interface CtaSignupProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit"> {
  /** One or more pitches; the switch appears from two. */
  audiences?: CtaSignupAudience[];
  defaultAudience?: string;
  onAudienceChange?: (id: string) => void;
  /** The pill above the heading. */
  badge?: string;
  placeholder?: string;
  /** Fine print under the form, e.g. "No credit card · Cancel anytime". */
  note?: string;
  proof?: CtaSignupProof;
  /** Up to three names that drift over the preview, one at a time. */
  ticker?: CtaSignupTicker[];
  /** Resolve to show the confirmation; throw to stay on the form and show the message. */
  onSubmit?: (payload: CtaSignupSubmit) => void | Promise<void>;
  successTitle?: string;
  /** Shown under the title; `{email}` is replaced with the address. */
  successMessage?: string;
}

// ==========================================
// DEFAULTS
// ==========================================
const FACES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-7709208-1790145143489.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790166049/pexels-photo-7658387-1790166052226.jpg",
];

const DEFAULT_AUDIENCES: CtaSignupAudience[] = [
  {
    id: "teams",
    label: "Teams",
    heading: "Ship the work, not the status updates",
    accent: "the work",
    description: "Plans, tasks and docs in one calm workspace, so everyone knows what is next without another meeting.",
    points: ["Set up in under five minutes", "Free for up to 10 people", "Import from Notion, Linear or CSV"],
    action: "Start free",
    preview: {
      title: "This week",
      metric: { label: "Tasks shipped", value: 1284, change: "+18%" },
      series: [12, 18, 15, 24, 22, 31, 38],
      activity: [
        { name: "Maya Chen", note: "Closed 6 tasks in Launch", badge: "Shipped", avatar: FACES[0] },
        { name: "Tom Hardy", note: "Moved Billing to review", badge: "Review", avatar: FACES[1] },
        { name: "Ana Watson", note: "Added a Q3 roadmap doc", badge: "New", avatar: FACES[2] },
      ],
    },
  },
  {
    id: "agencies",
    label: "Agencies",
    heading: "Run every client from one place",
    accent: "every client",
    description: "Share progress with clients, track hours per project and invoice from the same board you plan on.",
    points: ["Client portals with your logo", "Time tracking built in", "One invoice per project"],
    action: "Get the agency plan",
    preview: {
      title: "This month",
      metric: { label: "Billable hours", value: 642, suffix: " h", change: "+9%" },
      series: [20, 26, 24, 30, 36, 34, 44],
      activity: [
        { name: "Northwind", note: "Homepage design approved", badge: "Approved", avatar: FACES[3] },
        { name: "Fernway", note: "Invoice #1042 paid", badge: "Paid", avatar: FACES[4] },
        { name: "Brightpath", note: "3 comments on the brand deck", badge: "Open", avatar: FACES[1] },
      ],
    },
  },
];

const DEFAULT_PROOF: CtaSignupProof = {
  avatars: FACES.map((src, i) => ({ src, alt: `Customer ${i + 1}` })),
  rating: 4.9,
  label: "from 1,200 reviews",
};

const DEFAULT_TICKER: CtaSignupTicker[] = [
  { name: "Sofia", action: "just started a trial", avatar: FACES[3] },
  { name: "Daniel", action: "invited 4 teammates", avatar: FACES[1] },
  { name: "Priya", action: "shipped her first launch", avatar: FACES[0] },
];

// Keyframes live with the component so an install needs no global CSS.
const CSS = `
@keyframes cta-signup-draw { from { stroke-dashoffset: 1; } }
@keyframes cta-signup-fade { from { opacity: 0; } }
@keyframes cta-signup-pulse { from { box-shadow: 0 0 0 0 color-mix(in oklab, var(--primary) 26%, transparent); } to { box-shadow: 0 0 0 12px color-mix(in oklab, var(--primary) 0%, transparent); } }
@keyframes cta-signup-chip {
  0% { opacity: 0; transform: translateY(10px); filter: blur(6px); }
  4%, 28% { opacity: 1; transform: translateY(0); filter: blur(0); }
  33%, 100% { opacity: 0; transform: translateY(-6px); filter: blur(6px); }
}
[data-cta-signup] [data-line] { stroke-dasharray: 1; animation: cta-signup-draw 1.1s cubic-bezier(0.22, 1, 0.36, 1) both; }
[data-cta-signup] [data-area] { animation: cta-signup-fade 0.9s ease 0.3s both; }
[data-cta-signup] [data-dot] { animation: cta-signup-fade 0.4s ease 0.9s both, cta-signup-pulse 2.4s ease-out 1.3s infinite; }
[data-cta-signup] [data-chip] { opacity: 0; animation: cta-signup-chip 12s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
[data-cta-signup][data-live="false"] [data-chip], [data-cta-signup][data-live="false"] [data-dot] { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  [data-cta-signup] [data-line], [data-cta-signup] [data-area], [data-cta-signup] [data-dot] { animation: none; }
  [data-cta-signup] [data-chip] { animation: none; }
  [data-cta-signup] [data-chip="0"] { opacity: 1; }
}
`;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY =
  "ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

// ==========================================
// PARTS
// ==========================================

/** Counts up to `target` and again whenever it changes; stands still under reduced motion. */
function useCountUp(target: number) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (reduced) return;
    const from = target * 0.55;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 900, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(from + (target - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return Math.round(reduced ? target : value);
}

/** A smooth path through the points, in a 0..100 by 0..100 box. */
function trend(series: number[]) {
  const min = Math.min(...series);
  const span = Math.max(Math.max(...series) - min, 1);
  const pts = series.map((v, i) => [
    (i / Math.max(series.length - 1, 1)) * 100,
    90 - ((v - min) / span) * 78,
  ]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const mx = (pts[i - 1][0] + pts[i][0]) / 2;
    d += ` C${mx},${pts[i - 1][1]} ${mx},${pts[i][1]} ${pts[i][0]},${pts[i][1]}`;
  }
  return { line: d, area: `${d} L100,100 L0,100 Z`, end: pts[pts.length - 1] };
}

function Face({ name, src, className }: { name: string; src?: string; className?: string }) {
  const hue = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 360;
  return src ? (
    <img src={src} alt="" className={cn("shrink-0 rounded-full object-cover", className)} />
  ) : (
    <span
      aria-hidden
      className={cn("flex shrink-0 items-center justify-center rounded-full text-xs font-medium text-white", className)}
      style={{ background: `oklch(0.62 0.15 ${hue})` }}
    >
      {name.slice(0, 1)}
    </span>
  );
}

function Preview({ data, ticker }: { data: CtaSignupPreview; ticker: CtaSignupTicker[] }) {
  const { metric, series, activity } = data;
  const value = useCountUp(metric.value);
  const path = trend(series);

  return (
    <div className="relative min-w-0">
      <div className={cn("rounded-[1.25rem] p-3 sm:p-4", WELL)}>
        <div className={cn("rounded-[1.25rem] bg-card p-4 sm:p-5", SURFACE)}>
          <div data-swap className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{data.title}</p>
              <p className="mt-1 text-xs font-medium text-foreground sm:text-sm">{metric.label}</p>
            </div>
            {metric.change && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <ArrowUpRightIcon className="size-3" animated={false} />
                {metric.change}
              </span>
            )}
          </div>
          <p data-swap className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-foreground sm:text-4xl">
            {metric.prefix}
            {value.toLocaleString("en-US")}
            <span className="text-xl text-muted-foreground sm:text-2xl">{metric.suffix}</span>
          </p>

          <div data-swap key={metric.label + series.join()} className="relative mt-3 h-16 sm:h-20">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="cta-signup-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--primary)" stopOpacity="0.16" />
                  <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path data-area d={path.area} fill="url(#cta-signup-fill)" />
              <path
                data-line
                d={path.line}
                pathLength={1}
                fill="none"
                stroke="var(--primary)"
                strokeWidth={2.5}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span
              data-dot
              aria-hidden
              className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
              style={{ left: `${path.end[0]}%`, top: `${path.end[1]}%` }}
            />
          </div>

          <ul className="mt-4 space-y-1">
            {activity.map((row) => (
              <li
                key={row.name}
                data-swap
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors duration-500 hover:bg-muted/50",
                  SETTLE_CLASS,
                )}
              >
                <Face name={row.name} src={row.avatar} className="size-8 sm:size-9" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-foreground sm:text-sm">{row.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{row.note}</p>
                </div>
                {row.badge && (
                  <span className={cn("hidden shrink-0 rounded-full px-2.5 py-1 text-[0.6875rem] font-medium text-muted-foreground sm:inline-flex", WELL)}>
                    {row.badge}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {ticker.length > 0 && (
        <div className="pointer-events-none absolute -bottom-3 left-3 h-10 w-[calc(100%-1.5rem)] sm:left-6" aria-hidden>
          {ticker.slice(0, 3).map((t, i) => (
            <div
              key={t.name}
              data-chip={i}
              style={{ animationDelay: `${i * 4}s` }}
              className={cn(
                "absolute left-0 top-0 inline-flex max-w-full items-center gap-2 rounded-full bg-card py-1.5 pl-1.5 pr-3.5 text-xs",
                SURFACE,
              )}
            >
              <Face name={t.name} src={t.avatar} className="size-6" />
              <span className="truncate">
                <span className="font-medium text-foreground">{t.name}</span>{" "}
                <span className="text-muted-foreground">{t.action}</span>
              </span>
              <span className="relative ml-0.5 flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================
// COMPONENT
// ==========================================
export function CtaSignup({
  audiences = DEFAULT_AUDIENCES,
  defaultAudience,
  onAudienceChange,
  badge = "Early access · 2,400 teams already in",
  placeholder = "you@company.com",
  note = "No credit card · Cancel anytime",
  proof = DEFAULT_PROOF,
  ticker = DEFAULT_TICKER,
  onSubmit,
  successTitle = "You're on the list",
  successMessage = "We sent a confirmation to {email}. Your invite arrives within a day.",
  className,
  ...props
}: CtaSignupProps) {
  const rootRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.05 });
  const fieldId = useId();

  const [activeId, setActiveId] = useState(defaultAudience ?? audiences[0]?.id);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  const audience = audiences.find((a) => a.id === activeId) ?? audiences[0];

  useBlurReveal(rootRef);
  useSwapBlur(copyRef, audience?.id, 0, 1.4);
  useSwapBlur(previewRef, audience?.id, 120, 1.4);
  useSwapBlur(formRef, status, 0, 1.4);

  if (!audience) return null;

  const pick = (id: string) => {
    setActiveId(id);
    onAudienceChange?.(id);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "loading") return;
    if (!EMAIL.test(email.trim())) {
      setError("Enter a valid email, like you@company.com.");
      return;
    }
    setError("");
    setStatus("loading");
    try {
      await (onSubmit ? onSubmit({ email: email.trim(), audience: audience.id }) : new Promise((r) => setTimeout(r, 800)));
      setStatus("done");
    } catch (e) {
      setStatus("idle");
      setError(e instanceof Error && e.message ? e.message : "Something went wrong. Please try again.");
    }
  };

  const accentIdx = audience.accent ? audience.heading.indexOf(audience.accent) : -1;

  return (
    <section
      ref={rootRef}
      data-cta-signup
      data-live={inView}
      data-reveal-root
      className={cn("relative w-full", className)}
      {...props}
    >
      <style>{CSS}</style>
      <div className={cn("relative overflow-hidden rounded-[1.75rem] bg-card", TRAY)}>
        <div className="relative grid gap-10 p-5 pb-9 sm:p-8 sm:pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:p-12">
          <div className="flex min-w-0 flex-col items-start">
            <span
              data-reveal
              className={cn("inline-flex max-w-full items-center gap-2 rounded-full py-1.5 pl-2.5 pr-3.5 text-xs text-muted-foreground", WELL)}
            >
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{badge}</span>
            </span>

            {audiences.length > 1 && (
              <div data-reveal className="mt-5 max-w-full">
                <PillTabs
                  tabs={audiences.map((a) => ({ value: a.id, label: a.label, icon: a.icon }))}
                  value={audience.id}
                  onValueChange={pick}
                />
              </div>
            )}

            <div ref={copyRef} className="mt-5 w-full">
              <h2
                data-swap
                data-reveal
                className="text-balance text-[1.75rem] font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
              >
                {accentIdx >= 0 ? (
                  <>
                    {audience.heading.slice(0, accentIdx)}
                    <span className="text-primary">{audience.accent}</span>
                    {audience.heading.slice(accentIdx + (audience.accent?.length ?? 0))}
                  </>
                ) : (
                  audience.heading
                )}
              </h2>
              <p data-swap data-reveal className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                {audience.description}
              </p>
              <ul className="mt-5 space-y-2.5">
                {audience.points.map((point) => (
                  <li key={point} data-swap data-reveal className="flex items-center gap-2.5 text-sm text-foreground">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <CheckIcon className="size-3" animated={false} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div ref={formRef} data-reveal className="mt-7 w-full max-w-md">
              <div data-swap>
                {status === "done" ? (
                  <div role="status" className={cn("flex items-start gap-3 rounded-[1.25rem] p-4", WELL)}>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <CheckIcon className="size-4" animateOnMount />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{successTitle}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {successMessage.replace("{email}", email.trim())}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus("idle");
                          setEmail("");
                        }}
                        className={cn("mt-2 rounded-full text-xs font-medium text-foreground underline-offset-4 hover:underline", FOCUS)}
                      >
                        Use a different email
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate>
                    <label htmlFor={fieldId} className="sr-only">
                      Email address
                    </label>
                    <div
                      className={cn(
                        "flex flex-col gap-1.5 rounded-[1.5rem] p-1.5 transition-shadow sm:flex-row sm:items-center sm:rounded-full duration-500 focus-within:ring-2 focus-within:ring-ring/30",
                        SETTLE_CLASS,
                        WELL,
                      )}
                    >
                      <input
                        id={fieldId}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder={placeholder}
                        aria-invalid={!!error}
                        aria-describedby={error ? `${fieldId}-error` : undefined}
                        className="h-11 w-full min-w-0 flex-1 bg-transparent px-4 sm:w-auto sm:pr-0 text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
                      />
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className={cn(
                          "group inline-flex h-11 w-full shrink-0 cursor-pointer sm:w-auto items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98] disabled:opacity-70 sm:px-5",
                          SETTLE_CLASS,
                          FOCUS,
                        )}
                      >
                        {status === "loading" ? (
                          <svg className="size-4 animate-spin motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          </svg>
                        ) : (
                          <>
                            <span className="whitespace-nowrap">{audience.action ?? "Get early access"}</span>
                            <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" animated={false} />
                          </>
                        )}
                      </button>
                    </div>
                    {error ? (
                      <p id={`${fieldId}-error`} role="alert" className="mt-2 pl-4 text-xs text-destructive">
                        {error}
                      </p>
                    ) : (
                      note && <p className="mt-2 pl-4 text-xs text-muted-foreground">{note}</p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {proof && (
              <div data-reveal className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                <AvatarStack
                  avatars={proof.avatars}
                  size="md"
                  max={5}
                  showTooltip={false}
                  ringClassName="ring-card"
                  className="mx-0 w-fit p-0"
                />
                <div className="text-xs text-muted-foreground">
                  {proof.rating !== undefined && (
                    <div className="flex items-center gap-1.5">
                      <span className="flex gap-0.5 text-amber-500" aria-hidden>
                        {[0, 1, 2, 3, 4].map((i) => (
                          <StarIcon key={i} className="size-3.5 fill-current" animated={false} />
                        ))}
                      </span>
                      <span className="font-medium text-foreground">{proof.rating.toFixed(1)}</span>
                    </div>
                  )}
                  <p className="mt-0.5">{proof.label}</p>
                </div>
              </div>
            )}
          </div>

          <div ref={previewRef} data-reveal className="min-w-0">
            <Preview data={audience.preview} ticker={ticker} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSignup;
