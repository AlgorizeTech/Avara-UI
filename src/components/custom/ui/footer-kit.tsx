"use client";

import * as React from "react";

import { prefersReducedMotion, useBlurReveal, useHoverPill, useInView, usePrefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { NETWORKS, type SocialNetwork } from "@/components/custom/ui/social-links-base";

/**
 * The data model every footer item shares, so one footer can be swapped for
 * another without touching the data, plus the few parts they all use.
 */

export interface FooterLink {
  label: string;
  href: string;
  /** A small pill after the label, such as "New". */
  badge?: string | number;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterSocial {
  network: SocialNetwork;
  href: string;
  /** Accessible name. Defaults to the network's name. */
  label?: string;
}

/** The Tray shadow from DESIGN.md: a 1 px contact shadow and one long, soft drop. */
export const FOOTER_TRAY =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** A soft gray well for things that sit inside a footer surface. */
export const FOOTER_WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** Soft settle, the curve for every hover. */
export const FOOTER_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Marks the element `data-reveal-root`: it and its `[data-reveal]` parts blur in once, top to bottom. */
export function useFooterReveal<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  useBlurReveal(ref);
  return ref;
}

/**
 * A column of links. One soft highlight slides to the link under the pointer
 * (or the focused one), instead of each link lighting up on its own.
 */
export function FooterLinkList({
  links,
  className,
  linkClassName,
  pillClassName = "bg-foreground/[0.06]",
}: {
  links: FooterLink[];
  className?: string;
  linkClassName?: string;
  pillClassName?: string;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  return (
    <ul {...containerProps} className={cn("relative flex flex-col gap-0.5", className)}>
      <span
        ref={pillRef}
        aria-hidden
        className={cn("pointer-events-none absolute left-0 top-0 rounded-lg opacity-0", pillClassName)}
      />
      {links.map((link) => (
        <li key={`${link.label}-${link.href}`} className="flex">
          <a
            href={link.href}
            data-pill
            className={cn(
              "relative z-10 -mx-2.5 inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground outline-none transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              linkClassName,
            )}
          >
            {link.label}
            {link.badge ? (
              <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary-foreground">
                {link.badge}
              </span>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Brand marks as round wells that lift on hover. They take the colour of the text around them. */
export function FooterSocials({
  links,
  className,
  itemClassName,
}: {
  links: FooterSocial[];
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((item) => {
        const { label, Mark } = NETWORKS[item.network];
        return (
          <a
            key={`${item.network}-${item.href}`}
            href={item.href}
            aria-label={item.label ?? label}
            className={cn(
              "flex size-9 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground outline-none transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0",
              itemClassName,
            )}
          >
            <Mark className="size-4" />
          </a>
        );
      })}
    </div>
  );
}

/** The default social row. */
export const DEFAULT_FOOTER_SOCIALS: FooterSocial[] = [
  { network: "x", href: "#" },
  { network: "instagram", href: "#" },
  { network: "linkedin", href: "#" },
  { network: "youtube", href: "#" },
];

/** A line of text drifting sideways, forever. It stops off screen and under reduced motion. */
export function FooterMarquee({
  children,
  duration = 80,
  reverse = false,
  className,
}: {
  children: React.ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const animationRef = React.useRef<Animation | null>(null);
  const visible = useInView(wrapRef);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion() || typeof track.animate !== "function") return;
    const animation = track.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: duration * 1000, iterations: Infinity, easing: "linear", direction: reverse ? "reverse" : "normal" },
    );
    animation.pause();
    animationRef.current = animation;
    return () => {
      animation.cancel();
      animationRef.current = null;
    };
  }, [duration, reverse]);

  React.useEffect(() => {
    const animation = animationRef.current;
    if (!animation) return;
    if (visible) animation.play();
    else animation.pause();
  }, [visible]);

  return (
    <div ref={wrapRef} aria-hidden className="w-full select-none overflow-hidden">
      <div ref={trackRef} className={cn("flex w-max whitespace-nowrap", className)}>
        <span className="pr-[0.4em]">{children}</span>
        <span className="pr-[0.4em]">{children}</span>
      </div>
    </div>
  );
}

/** A giant word that fills the width of its parent. Each letter rises into place once, 60 ms after the one before. */
export function FooterWordmark({ text, className }: { text: string; className?: string }) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<HTMLSpanElement>(null);
  const [size, setSize] = React.useState<number | null>(null);
  const seen = useInView(boxRef, { once: true, amount: 0.3 });
  const reduce = usePrefersReducedMotion();
  const shown = seen || reduce;

  // Size the word so it fills the box exactly: measure it at 100 px, then scale.
  React.useEffect(() => {
    const box = boxRef.current;
    const probe = measureRef.current;
    if (!box || !probe) return;
    const fit = () => {
      const natural = probe.getBoundingClientRect().width;
      if (natural > 0 && box.clientWidth > 0) setSize((98 * box.clientWidth) / natural);
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [text]);

  const letters = [...text];
  const word = cn("whitespace-nowrap font-semibold leading-[0.85] tracking-[-0.04em]", className);

  return (
    <div ref={boxRef} aria-hidden className="relative w-full select-none overflow-hidden">
      <span ref={measureRef} className={cn(word, "invisible absolute left-0 top-0 text-[100px]")}>
        {text}
      </span>
      <p
        className={cn(word, "flex justify-center pb-[0.16em]")}
        style={{ fontSize: size ? `${size}px` : "clamp(2rem, 14vw, 12rem)", opacity: size ? 1 : 0 }}
      >
        {letters.map((letter, i) => (
          <span
            key={i}
            className="inline-block transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: shown ? "none" : "translateY(70%)",
              opacity: shown ? 1 : 0,
              transitionDelay: reduce ? undefined : `${i * 60}ms`,
            }}
          >
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </p>
    </div>
  );
}
