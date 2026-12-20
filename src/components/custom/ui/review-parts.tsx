"use client";

import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon, StarIcon } from "@/components/custom/ui/animated-icons";
import { SETTLE, SETTLE_CLASS } from "@/components/custom/ui/overlay";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Surfaces, a face, a star row and the blur-in arrival shared by the newer reviews items. */

/** The tray: one large rounded container on the stone stage. */
export const REVIEW_TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** A card or pill that sits inside a section. */
export const REVIEW_SURFACE =
  "rounded-[1.75rem] bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

/** Initials on a stable hue per name, so a face keeps its colour everywhere. */
function hueOf(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

export function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** A round photo, or initials when there is none. Size it with `className` (default size-10). */
export function Face({ name, src, className }: { name: string; src?: string; className?: string }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" loading="lazy" className={cn("size-10 shrink-0 rounded-full bg-muted object-cover", className)} />
    );
  }
  return (
    <span
      aria-hidden
      style={{ background: `oklch(0.62 0.15 ${hueOf(name)})` }}
      className={cn("flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white", className)}
    >
      {initialsOf(name)}
    </span>
  );
}

/** Five stars, filled to the nearest whole star. Read as one image by screen readers. */
export function Stars({ rating, className }: { rating: number; className?: string }) {
  const filled = Math.round(Math.max(0, Math.min(5, rating)));
  return (
    <span role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`} className={cn("inline-flex items-center gap-0.5", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon
          key={i}
          animated={false}
          aria-hidden
          className={cn("size-3.5", i < filled ? "fill-current text-amber-500" : "fill-current text-muted-foreground/25")}
        />
      ))}
    </span>
  );
}

/**
 * Content arrives from `blur + 14px down` once it scrolls into view, `delay`
 * ms after its neighbours. The filter is cleared at rest, and reduced motion
 * shows the end state at once.
 */
export function Reveal({
  delay = 0,
  className,
  style,
  children,
}: {
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"hidden" | "shown" | "done">("hidden");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("shown");
        io.disconnect();
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (phase !== "shown") return;
    const t = window.setTimeout(() => setPhase("done"), delay + 700);
    return () => window.clearTimeout(t);
  }, [phase, delay]);

  const hidden = phase === "hidden";
  const resting = phase === "done";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: hidden ? 0 : 1,
        transform: resting ? undefined : hidden ? "translate3d(0,14px,0)" : "translate3d(0,0,0)",
        filter: resting ? undefined : hidden ? "blur(10px)" : "blur(0px)",
        transition: resting
          ? undefined
          : ["opacity", "transform", "filter"].map((p) => `${p} 500ms ${SETTLE} ${delay}ms`).join(", "),
      }}
    >
      {children}
    </div>
  );
}

/** A heading for the newer items: no badge above it, the title carries the weight. */
export function ReviewsIntro({
  title,
  subtitle,
  align = "center",
  className,
}: {
  title?: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  if (!title && !subtitle) return null;
  return (
    <div className={cn("flex flex-col gap-2.5", align === "center" ? "mx-auto items-center text-center" : "items-start text-left", className)}>
      {title && <h2 className="max-w-2xl text-balance text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">{title}</h2>}
      {subtitle && <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">{subtitle}</p>}
    </div>
  );
}

/** Prev / next index that wraps around. */
export function useCycle(length: number, start = 0) {
  const [index, setIndex] = useState(start);
  const safe = length > 0 ? index % length : 0;
  return {
    index: safe,
    set: setIndex,
    next: () => setIndex((v) => (length ? (v + 1) % length : 0)),
    prev: () => setIndex((v) => (length ? (v - 1 + length) % length : 0)),
  };
}

/** A round arrow button for stepping between reviews. */
export function StepButton({
  dir,
  onClick,
  label,
  filled,
  className,
}: {
  dir: "prev" | "next";
  onClick: () => void;
  label: string;
  /** The primary action look. */
  filled?: boolean;
  className?: string;
}) {
  const Icon = dir === "prev" ? ArrowLeftIcon : ArrowRightIcon;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        SETTLE_CLASS,
        filled ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-foreground/[0.06] text-foreground hover:bg-foreground/[0.1]",
        className,
      )}
    >
      <Icon animated={false} className="size-4" />
    </button>
  );
}

/** Keyframes for the swap animations used by the template-style reviews items. */
export function ReviewsKeyframes() {
  return (
    <style>{`
@keyframes rv-rise{from{opacity:0;transform:translateY(14px);filter:blur(10px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes rv-slide{from{opacity:.3;transform:translateX(40%)}to{opacity:1;transform:none}}
@keyframes rv-line{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}
@keyframes rv-fade{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
@keyframes rv-pulse{0%,100%{opacity:.55;transform:translateY(0)}50%{opacity:1;transform:translateY(-1.5px)}}
@keyframes rv-marquee{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){[data-rv]{animation:none!important}}
`}</style>
  );
}

/** Splits a quote into roughly even chunks so each can arrive on its own beat. */
export function quoteChunks(text: string, count = 4) {
  const words = text.trim().split(/\s+/);
  const per = Math.max(1, Math.ceil(words.length / count));
  const out: string[] = [];
  for (let i = 0; i < words.length; i += per) out.push(words.slice(i, i + per).join(" "));
  return out;
}
