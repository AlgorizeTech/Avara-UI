"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { InputBlock } from "./InputBlock";

// ==========================================
// WAITLIST ECLIPSE
// A full-bleed "coming soon" scene: a black stage with silk ridges, a few drifting stars, a pill badge, a
// large gradient headline, a frosted glass panel holding the sign-up form, and
// a row of round social links. The scene is always dark, so it is drawn with
// fixed colours rather than theme tokens. The form becomes a thank-you when
// `onJoin` resolves; one blurred, staggered arrival, and nothing else moves
// except the stars.
// ==========================================

export interface WaitlistSocial {
  /** Accessible name, e.g. "Instagram". */
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface WaitlistEclipseProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  /** The pill over the headline: an icon and a word. */
  badge?: React.ReactNode;
  /** The large headline. */
  title?: React.ReactNode;
  /** The heading inside the glass panel. */
  heading?: React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  /** Button label. */
  action?: string;
  /**
   * Called with the email on submit. Resolve with a number to show it as the
   * reader's place in line; throw an Error to stay on the form with its
   * message under the field.
   */
  onJoin?: (email: string) => void | number | Promise<void | number>;
  successTitle?: string;
  successText?: string;
  /** Round links under the panel. */
  socials?: WaitlistSocial[];
  reveal?: "in-view" | "immediate";
}

const STYLES = `
@keyframes wle-in { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
@keyframes wle-twinkle { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.9; } }
@media (prefers-reduced-motion: no-preference) {
  .wle:not([data-shown]) .wle-item { opacity: 0; }
  .wle[data-shown] .wle-item {
    animation: wle-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) calc(0.05s + var(--i, 0) * 0.09s) backwards;
  }
  .wle-star { animation: wle-twinkle 4s ease-in-out infinite; }
}
`;

const seq = (i: number) => ({ "--i": i }) as React.CSSProperties;
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const RING = "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

// Small stars: x, y (in the 1606 x 807 scene), radius, twinkle delay.
const STARS: [number, number, number, number][] = [
  [498, 146, 1.6, 0], [412, 220, 1.4, 1.2], [461, 236, 1.2, 2.4], [838, 238, 1.5, 0.6],
  [1096, 280, 1.3, 1.8], [1218, 268, 1.2, 3], [406, 421, 1.8, 0.9], [1380, 479, 1.6, 2.1],
  [1480, 410, 1.2, 0.3], [250, 330, 1.1, 2.7], [1000, 120, 1.1, 1.5], [620, 90, 1, 3.3],
];

/** The scene: ridges, haze, floor bands. Sliced to fill, anchored to the bottom. */
function Scene() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1606 807"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="wle-ridge-l" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a1a30" />
          <stop offset="1" stopColor="#0d070f" />
        </linearGradient>
        <linearGradient id="wle-ridge-r" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5f66" />
          <stop offset="0.45" stopColor="#4a2d45" />
          <stop offset="1" stopColor="#140b17" />
        </linearGradient>
        <linearGradient id="wle-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1a2f" />
          <stop offset="1" stopColor="#080509" />
        </linearGradient>
        <radialGradient id="wle-haze" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9a679" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d9a679" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wle-arc" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8d8794" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8d8794" stopOpacity="0" />
        </radialGradient>
        <filter id="wle-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* A dim arc behind the panel and the warm haze that drifts across it */}
      <ellipse cx="803" cy="330" rx="330" ry="120" fill="url(#wle-arc)" />
      <ellipse cx="1010" cy="470" rx="300" ry="150" fill="url(#wle-haze)" opacity="0.55" filter="url(#wle-blur)" />

      {/* Left ridge, rising out of the floor and leaning into the corner */}
      <path d="M0 150 C90 230 150 380 420 470 C300 490 130 520 0 570 Z" fill="url(#wle-ridge-l)" />
      <path d="M0 150 C90 230 150 380 420 470" fill="none" stroke="#6f4a73" strokeOpacity="0.55" strokeWidth="1.5" />
      <path d="M0 215 C70 290 170 420 405 480" fill="none" stroke="#5a3a5e" strokeOpacity="0.35" strokeWidth="1" />

      {/* Right ridge, a warm silk wave sweeping off the edge */}
      <path d="M1606 300 C1560 420 1380 520 1180 545 C1330 560 1480 600 1606 640 Z" fill="url(#wle-ridge-r)" />
      <path d="M1606 300 C1560 420 1380 520 1180 545" fill="none" stroke="#d5a88a" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M1606 350 C1540 450 1400 540 1190 560" fill="none" stroke="#c98f7e" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M1606 470 C1500 500 1330 540 1180 575" fill="none" stroke="#e2b79a" strokeOpacity="0.25" strokeWidth="1" />

      {/* Floor bands */}
      <path d="M0 585 C400 560 1200 560 1606 605 L1606 807 L0 807 Z" fill="url(#wle-floor)" />
      <path d="M0 610 C420 590 1180 592 1606 640" fill="none" stroke="#7a5379" strokeOpacity="0.4" strokeWidth="1.2" />
      <path d="M0 672 C500 662 1100 662 1606 690" fill="none" stroke="#6a4770" strokeOpacity="0.45" strokeWidth="1.2" />
      <rect x="0" y="705" width="1606" height="3" fill="#8b5f7c" fillOpacity="0.3" />
      <rect x="0" y="745" width="1606" height="62" fill="#0a060b" />
      <rect x="0" y="745" width="1606" height="1.5" fill="#a07090" fillOpacity="0.4" />

      {STARS.map(([x, y, r, d]) => (
        <circle key={`${x}-${y}`} className="wle-star" cx={x} cy={y} r={r} fill="#f1d9c2" style={{ animationDelay: `${d}s` }} />
      ))}
    </svg>
  );
}

// ------------------------------------------
// Brand marks for the badge and the social links
// ------------------------------------------
type MarkProps = React.SVGProps<SVGSVGElement>;

export function InstagramIcon(props: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function DiscordIcon(props: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.1.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export function TikTokIcon(props: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export function FigmaIcon(props: MarkProps) {
  return (
    <svg viewBox="0 0 38 57" aria-hidden {...props}>
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" fill="#1ABCFE" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

// ------------------------------------------
// Root
// ------------------------------------------
export function WaitlistEclipse({
  badge,
  title = "Coming soon!",
  heading = "Join our waitlist",
  description,
  placeholder = "Enter email",
  action = "Join waitlist",
  onJoin,
  successTitle = "You're on the list",
  successText = "We'll email you the moment the doors open.",
  socials,
  reveal = "in-view",
  className,
  ...props
}: WaitlistEclipseProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [done, setDone] = useState<{ position?: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    if (reveal === "immediate") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reveal, shown]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    setError(undefined);
    try {
      const result = await onJoin?.(email.trim());
      setDone({ position: typeof result === "number" ? result : undefined });
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please retry.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      ref={ref}
      data-shown={shown || undefined}
      className={cn("wle relative isolate w-full overflow-hidden bg-[#050405] text-white", className)}
      {...props}
    >
      <style>{STYLES}</style>
      <Scene />

      <div className="relative mx-auto flex min-h-[680px] w-full max-w-5xl flex-col items-center px-4 pb-14 pt-12 sm:min-h-[807px] sm:px-6 sm:pt-[84px]">
        {badge && (
          <div
            className={cn(
              "wle-item flex h-11 items-center gap-2.5 rounded-full bg-white/[0.07] px-5 text-sm font-medium backdrop-blur-md sm:h-[58px] sm:px-7 sm:text-base",
              "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),0_10px_30px_-12px_rgba(0,0,0,0.8)]",
            )}
            style={seq(0)}
          >
            {badge}
          </div>
        )}

        <h1
          className="wle-item mt-6 text-balance bg-gradient-to-b from-white via-[#d4d4d8] to-[#71717a] bg-clip-text text-center text-[2.75rem] font-semibold pb-[0.14em] leading-[1.05] tracking-[-0.04em] text-transparent drop-shadow-[0_6px_20px_rgba(255,255,255,0.08)] sm:mt-6 sm:text-7xl md:text-[5.5rem]"
          style={seq(1)}
        >
          {title}
        </h1>

        <div
          className={cn(
            "wle-item mt-8 w-full max-w-[47.875rem] rounded-[2rem] bg-white/[0.035] px-5 py-8 text-center backdrop-blur-xl sm:mt-8 sm:rounded-[3.75rem] sm:px-10 sm:py-14",
            "shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_0_0_1px_rgba(255,255,255,0.1),0_40px_80px_-40px_rgba(0,0,0,0.9)]",
          )}
          style={seq(2)}
        >
          {done ? (
            <div role="status" className="wle-item mx-auto flex min-h-[12.5rem] max-w-md flex-col items-center justify-center sm:min-h-[14rem]">
              <span className="grid size-12 place-items-center rounded-full bg-white text-black">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <p className="mt-5 text-xl font-medium tracking-tight sm:text-[2rem] sm:leading-tight">{successTitle}</p>
              {done.position !== undefined && (
                <p className="mt-2 text-sm tabular-nums text-white/80 sm:text-base">#{done.position.toLocaleString()} in line</p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-white/55 sm:text-[17px]">{successText}</p>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-medium tracking-tight sm:text-[2.125rem] sm:leading-tight">{heading}</h2>
              {description && (
                <p className="mx-auto mt-3 max-w-[28rem] text-pretty text-sm leading-relaxed text-white/50 sm:mt-4 sm:text-[17px] sm:leading-6">
                  {description}
                </p>
              )}
              <form onSubmit={submit} noValidate className="mx-auto mt-6 max-w-[31rem] sm:mt-9">
                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <div
                    className={cn(
                      "flex h-14 min-w-0 flex-1 items-center rounded-full bg-black/45 px-2 transition-shadow duration-500 sm:h-[62px]",
                      SOFT,
                      "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] focus-within:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),0_0_0_3px_rgba(255,255,255,0.14)]",
                      error && "shadow-[inset_0_0_0_1px_rgba(248,113,113,0.5),0_0_0_3px_rgba(248,113,113,0.14)]",
                    )}
                  >
                    <InputBlock
                      type="email"
                      variant="bare"
                      inputSize="md"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(undefined);
                      }}
                      placeholder={placeholder}
                      aria-label="Email address"
                      aria-invalid={error ? true : undefined}
                      autoComplete="email"
                      disabled={busy}
                      className="w-full text-left text-white [&_input]:text-[15px] [&_input]:text-white [&_input]:placeholder:text-white/40 sm:[&_input]:text-base"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className={cn(
                      "h-14 shrink-0 rounded-full bg-white px-7 text-[15px] font-medium text-black transition-[background-color,transform,opacity] duration-500 hover:bg-white/90 active:scale-[0.98] disabled:opacity-70 sm:h-[60px] sm:text-base",
                      SOFT,
                      FOCUS,
                    )}
                  >
                    {busy ? "Joining…" : action}
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-3 text-xs text-red-300 sm:text-sm">
                    {error}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {socials && socials.length > 0 && (
          <ul className="wle-item mt-7 flex items-center gap-3 sm:gap-[18px]" style={seq(3)}>
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "grid size-12 place-items-center rounded-full bg-white/[0.05] backdrop-blur-md transition-[background-color,transform] duration-500 hover:bg-white/[0.12] active:scale-[0.96] sm:size-[62px] [&_svg]:size-5 sm:[&_svg]:size-6",
                    SOFT,
                    RING,
                    FOCUS,
                  )}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default WaitlistEclipse;
