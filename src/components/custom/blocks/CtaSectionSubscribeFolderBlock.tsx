"use client";

import { useId, useState, useRef, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, usePrefersReducedMotion } from "@/lib/animate";
import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";
import { MarqueeBlock } from "@/components/custom/blocks/MarqueeBlock";
import { roundedPolygon } from "@/components/custom/blocks/rounded-polygon";
import {
  MailIcon,
  PaletteIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import {
  useIsomorphicLayoutEffect,
  resolveThemeColor,
  type CtaHighlight,
  type CtaSponsor,
  type CtaSectionProps,
} from "@/components/custom/ui/cta-section-kit";

// ==========================================
// SUBSCRIBE FOLDER CTA VARIANT
// One dark silhouette inside a white frame: a panel whose bottom edge drops
// into a folder tab on the left. The silhouette is a single smooth path (the
// same `roundedPolygon` the library's folders use), measured from the layout,
// so every curve stays round at every width. The tab carries a logo marquee.
// ==========================================
const FOLDER_DARK = "#33373f";
const FOLDER_TAB_HEIGHT = 52;

const FOLDER_LOGO_URLS: { name: string; src: string }[] = [
  { name: "AI Interview", src: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746179/upload/vvupd-removebg-preview-1775746179435.webp" },
  { name: "ChatBot", src: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746025/upload/screenshot_5-removebg-preview-1775746024681.webp" },
  { name: "TrackCer", src: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775729872/upload/6_tracker-removebg-preview-1775729872125.webp" },
  { name: "Neo Digital", src: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746354/upload/5_neo_digital-removebg-preview-1775746354264.webp" },
  { name: "PreHospitalHalo", src: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771304264/upload/logo-new.png" },
  { name: "Manhattan Suites", src: "https://res.cloudinary.com/dygyhxplr/image/upload/v1763025820/upload/manhattan.png" },
  { name: "Gamehunt", src: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771175425/upload/1%2520transparent%2520bg.png" },
  { name: "TELE DOCTOR", src: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074014/upload/teledoc.png" },
  { name: "Fevafit", src: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074043/upload/fevafit.png" },
  { name: "Lawtio", src: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074056/upload/lawtio.png" },
];

export const DEFAULT_CTA_SPONSORS: CtaSponsor[] = FOLDER_LOGO_URLS.map(({ name, src }) => ({
  name,
  logo: <img src={src} alt="" />,
}));

export const DEFAULT_CTA_HIGHLIGHTS: CtaHighlight[] = [
  {
    title: "Weekly digest",
    description: "Five tools, three reads and one idea worth trying, every Friday.",
    icon: MailIcon,
  },
  {
    title: "Design notes",
    description: "Motion, layout and type notes from interfaces we shipped.",
    icon: PaletteIcon,
  },
  {
    title: "Early access",
    description: "New components and templates a week before they go public.",
    icon: ZapIcon,
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const AUTOPLAY_MS = 4800;

export type CtaSectionSubscribeFolderProps = Omit<CtaSectionProps, "variant">;

/** Subscribe folder: a dark folder-shaped panel with an email form, cycling highlight cards and a sponsor marquee. */
export function CtaSectionSubscribeFolder({
  badge = "Inside every issue",
  heading = "Get The Best Design\nIdeas Every Week",
  subheading = "Short emails on interfaces, motion and shipping. Free for 24,000+ readers.",
  ctaText = "Subscribe",
  placeholder = "Enter your email",
  footnote = "Join 24,000+ readers. Unsubscribe in one click.",
  sponsors = DEFAULT_CTA_SPONSORS,
  highlights = DEFAULT_CTA_HIGHLIGHTS,
  image,
  successText = "You're in",
  onSubscribe,
  color,
  rounded,
  className,
  style,
  ...props
}: CtaSectionSubscribeFolderProps) {
  const revealRef = useRef<HTMLElement>(null);
  useBlurReveal(revealRef);
  const reduced = usePrefersReducedMotion();
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const seen = useRef<number[]>([]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<{ w: number; h: number; mh: number } | null>(null);

  useIsomorphicLayoutEffect(() => {
    const wrap = wrapRef.current;
    const main = mainRef.current;
    if (!wrap || !main) return;
    const measure = () => {
      const next = { w: wrap.offsetWidth, h: wrap.offsetHeight, mh: main.offsetHeight };
      setGeo((prev) => (prev && prev.w === next.w && prev.h === next.h && prev.mh === next.mh ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(main);
    return () => ro.disconnect();
  }, []);

  const accent = resolveThemeColor(color, "#4a35b6");
  const lines = heading.split("\n");
  const count = highlights.length;
  const frameRadius = rounded === undefined ? undefined : typeof rounded === "number" ? `${rounded}px` : rounded;

  // One closed path for panel + tab, so the step is a single smooth S-curve
  // (a convex corner flowing into a concave one) at every width.
  const silhouette = useMemo(() => {
    if (!geo) return undefined;
    const { w, h, mh } = geo;
    const r = w < 640 ? 24 : 28;
    const tabW = Math.max(w * 0.37, 140);
    return roundedPolygon([
      { x: 0, y: 0, r },
      { x: w, y: 0, r },
      { x: w, y: mh, r },
      { x: tabW, y: mh, r: 16 },
      { x: tabW, y: h, r: 16 },
      { x: 0, y: h, r },
    ]);
  }, [geo]);

  useEffect(() => {
    if (reduced || paused || count < 2) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [reduced, paused, count, active]);

  const submit = async () => {
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Enter a valid email, like name@company.com.");
      throw new Error("invalid email");
    }
    setError("");
    try {
      await onSubscribe?.(email.trim());
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "We couldn't save that address. Try again in a moment.");
      throw e;
    }
  };

  const wrapOffset = (index: number) => {
    let offset = (index - active) % count;
    if (offset > count / 2) offset -= count;
    if (offset < -count / 2) offset += count;
    return offset;
  };

  return (
    <section
      ref={revealRef}
      data-reveal-root
      className={cn("relative w-full bg-background px-3 py-10 text-foreground sm:px-6 sm:py-16", className)}
      style={style}
      {...props}
    >
      <style>{`@keyframes cta-folder-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
      <div
        style={{ borderRadius: frameRadius }}
        className="mx-auto w-full max-w-[1080px] rounded-[2rem] bg-card p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_28px_56px_-24px_rgba(0,0,0,0.28)] sm:rounded-[2.25rem] sm:p-2.5"
      >
        <div ref={wrapRef} className="relative">
          {/* the silhouette */}
          <div
            aria-hidden
            style={{
              backgroundColor: FOLDER_DARK,
              clipPath: silhouette ? `path("${silhouette}")` : undefined,
              borderRadius: silhouette ? undefined : "1.75rem",
            }}
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className="absolute inset-y-0 right-0 w-full sm:w-[62%]"
              style={{
                top: 0,
                height: geo ? geo.mh : undefined,
                WebkitMaskImage: "linear-gradient(to right, transparent, #000 60%)",
                maskImage: "linear-gradient(to right, transparent, #000 60%)",
              }}
            >
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt="" className="size-full object-cover opacity-60" />
              ) : (
                <div className="absolute -inset-y-10 -left-[20%] right-[-8%] -skew-x-[14deg] opacity-80 [background-image:repeating-linear-gradient(90deg,rgba(15,22,30,0.3)_0_2px,transparent_2px_46px),repeating-linear-gradient(0deg,rgba(15,22,30,0.28)_0_2px,transparent_2px_52px),linear-gradient(165deg,#6f8795,#2a3743_70%)]" />
              )}
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(51,55,63,0.85),transparent_55%)]" />
            </div>
          </div>

          {/* panel */}
          <div ref={mainRef} className="relative z-10 px-5 pb-10 pt-8 text-white sm:px-[6%] sm:pt-10">
            <div className="relative z-20 lg:max-w-[50%]">
              <div
                data-reveal
                style={{ backgroundColor: accent }}
                className="relative flex h-[3.6rem] w-[9.4rem] items-center overflow-hidden rounded-2xl pl-7"
              >
                <span aria-hidden className="absolute left-[3.1rem] top-2.5 size-[1.15rem] rounded-full bg-[#f08a4b] shadow-[0_2px_4px_rgba(0,0,0,0.25)]" />
                <span aria-hidden className="absolute bottom-0 left-12 h-8 w-[3.6rem] -skew-x-[18deg] rounded-t-[1.2rem] bg-white/90 shadow-[0_6px_10px_rgba(0,0,0,0.2)]" />
              </div>

              <h2 data-reveal className="mt-7 text-[1.9rem] font-bold leading-[1.08] tracking-tight sm:text-[2.9rem]">
                {lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p data-reveal className="mt-5 max-w-[22rem] text-pretty text-sm leading-snug text-white/75">
                {subheading}
              </p>

              <form data-reveal noValidate onSubmit={(e) => e.preventDefault()} className="relative mt-8 max-w-[28rem]">
                <div className="flex items-center gap-2 rounded-2xl bg-white p-2 pl-3.5 text-[#25272d] shadow-[0_1px_2px_rgba(0,0,0,0.12),0_18px_32px_-18px_rgba(0,0,0,0.55)] transition-shadow duration-500 focus-within:shadow-[0_0_0_4px_rgba(255,255,255,0.22),0_18px_32px_-18px_rgba(0,0,0,0.55)]">
                  <label htmlFor={inputId} className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#fbe4dd] text-[#c4654d]">
                      <MailIcon className="size-3.5" />
                    </span>
                    <span className="sr-only">Email address</span>
                    <input
                      id={inputId}
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      placeholder={placeholder}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? `${inputId}-error` : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      className="h-10 w-full min-w-0 bg-transparent text-[14px] font-semibold text-[#25272d] outline-none placeholder:font-medium placeholder:text-[#25272d]/45"
                    />
                  </label>
                  <LiquidFillButton
                    type="submit"
                    action={submit}
                    loadingText="Joining…"
                    doneText={successText}
                    resetAfter={2400}
                    holdMs={1600}
                    onDone={() => setEmail("")}
                    style={{ backgroundColor: accent }}
                    className="h-11 shrink-0 rounded-xl px-5 text-white sm:px-7"
                  >
                    {ctaText}
                  </LiquidFillButton>
                </div>
                <p
                  id={`${inputId}-error`}
                  role="alert"
                  className={cn(
                    "pointer-events-none absolute left-1 top-full mt-1.5 text-xs text-[#ffb4a8] transition-[opacity,filter] duration-500",
                    SOFT,
                    error ? "opacity-100 blur-0" : "opacity-0 blur-[4px]",
                  )}
                >
                  {error}
                </p>
              </form>

              <p data-reveal className="mt-7 text-xs text-white/60">
                {footnote}
              </p>
            </div>

            {/* cards */}
            {count > 0 && (
              <div className="relative -mx-5 mt-2 overflow-hidden px-5 pb-1 pt-[6.4rem] sm:-mx-[6%] sm:px-[6%] lg:pointer-events-none lg:absolute lg:inset-0 lg:m-0 lg:rounded-[1.75rem] lg:p-0">
                <div
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  onFocus={() => setPaused(true)}
                  onBlur={() => setPaused(false)}
                  className="relative mx-auto h-[11rem] w-[min(18rem,78%)] lg:pointer-events-auto lg:absolute lg:left-[55%] lg:top-[31%] lg:mx-0 lg:w-[27%]"
                >
                  <div
                    data-reveal
                    className="absolute -top-[5.4rem] left-[4.5%] z-0 w-[76%] rounded-[1.6rem] rounded-b-none border-[5px] border-b-0 border-white/70 p-1.5 pb-14"
                  >
                    <p
                      style={{ backgroundColor: "#d9857b" }}
                      className="rounded-[1.1rem] px-3.5 py-2 text-[1.15rem] font-medium leading-[1.12] tracking-tight text-white shadow-[0_8px_16px_-8px_rgba(0,0,0,0.4)]"
                    >
                      {badge}
                    </p>
                  </div>

                  {highlights.map((item, index) => {
                    const offset = wrapOffset(index);
                    const jumped = seen.current[index] !== undefined && Math.abs(offset - seen.current[index]) > 1;
                    seen.current[index] = offset;
                    const Icon = item.icon ?? MailIcon;
                    const current = offset === 0;
                    const edge = offset < 0 ? "to right" : "to left";
                    const fade = offset === 0 ? undefined : `linear-gradient(${edge}, transparent 8%, #000 ${offset < 0 ? 75 : 55}%)`;
                    return (
                      <article
                        key={item.title}
                        aria-hidden={!current}
                        style={{
                          transform: `translateX(calc(${offset} * (100% + 0.75rem))) scale(${current ? 1 : 0.94})`,
                          opacity: Math.abs(offset) > 1 ? 0 : current ? 1 : 0.5,
                          filter: current ? "none" : "blur(2.5px)",
                          WebkitMaskImage: fade,
                          maskImage: fade,
                          transitionDuration: jumped || reduced ? "0ms" : "700ms",
                        }}
                        className={cn(
                          "absolute inset-0 z-10 flex flex-col overflow-hidden rounded-[1.6rem] bg-[linear-gradient(160deg,rgba(255,255,255,0.16),rgba(255,255,255,0.05)_60%)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(0,0,0,0.25),0_26px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-[transform,opacity,filter]",
                          SOFT,
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <span aria-hidden className="grid size-10 place-items-center rounded-2xl bg-[linear-gradient(145deg,#b9e56f,#86bd3c)] text-[#22300d] shadow-[0_8px_16px_-6px_rgba(134,189,60,0.6),inset_0_1px_0_rgba(255,255,255,0.5)]">
                            <Icon className="size-[1.1rem]" />
                          </span>
                          <span className="text-[11px] font-medium tabular-nums text-white/45">
                            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-4 text-[1.3rem] font-bold leading-none tracking-tight">{item.title}</h3>
                        <p className="mt-2 text-pretty text-[13px] leading-snug text-white/65">{item.description}</p>
                        {current && count > 1 && (
                          <span aria-hidden className="absolute inset-x-5 bottom-3.5 h-[3px] overflow-hidden rounded-full bg-white/12">
                            <span
                              key={`${active}-${paused}`}
                              className="block h-full origin-left rounded-full bg-[#b9e56f]"
                              style={{
                                animation: reduced ? undefined : `cta-folder-progress ${AUTOPLAY_MS}ms linear forwards`,
                                animationPlayState: paused ? "paused" : "running",
                              }}
                            />
                          </span>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* the folder step: empty dark tab, drawn by the silhouette */}
          <div aria-hidden style={{ height: FOLDER_TAB_HEIGHT }} />
          {/* logos inside the white notch beside the step */}
          {sponsors.length > 0 && geo && (
            <div
              data-reveal
              style={{ left: Math.max(geo.w * 0.37, 140) + 28, height: FOLDER_TAB_HEIGHT }}
              className="absolute bottom-0 right-0 z-10 flex items-center"
            >
              <MarqueeBlock speed="slow" gap="3rem" fade pauseOnHover className="w-full">
                {sponsors.map((sponsor) => (
                  <span
                    key={sponsor.name}
                    data-marquee-item
                    title={sponsor.name}
                    className={cn(
                      "flex h-6 shrink-0 items-center text-foreground opacity-70 transition-opacity duration-500 hover:opacity-100 sm:h-7 [&>img]:h-full [&>img]:w-auto [&>img]:max-w-28 [&>img]:object-contain [&>img]:brightness-0 dark:[&>img]:invert [&>svg]:h-full [&>svg]:w-auto",
                      SOFT,
                    )}
                  >
                    {sponsor.href ? (
                      <a href={sponsor.href} aria-label={sponsor.name} className="flex h-full items-center">
                        {sponsor.logo}
                      </a>
                    ) : (
                      sponsor.logo
                    )}
                  </span>
                ))}
              </MarqueeBlock>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


export default CtaSectionSubscribeFolder;
