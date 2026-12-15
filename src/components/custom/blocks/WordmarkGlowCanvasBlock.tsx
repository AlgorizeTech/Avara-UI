"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";

import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import { springTiming, useInView, usePrefersReducedMotion } from "@/lib/animate";

const LETTER_SPRING = springTiming({ stiffness: 95, damping: 14, mass: 1.25 });

/** A wordmark letter rising into place, each one 80ms after the one before. */
function letterStyle(inView: boolean, index: number): React.CSSProperties {
  if (!inView) return { opacity: 0, transform: "translateY(75%) scale(0.94)", filter: "blur(10px)" };
  const timing = `${LETTER_SPRING.duration}ms ${LETTER_SPRING.easing} ${index * 80}ms`;
  return { opacity: 1, filter: "blur(0px)", transition: `transform ${timing}, opacity ${timing}, filter ${timing}` };
}

export interface WordmarkGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  content?: string;
  color?: string;
  className?: string;
}

/** The wordmark's letters, sized in one place so the resting and lit layers line up exactly. */
function WordmarkLetters({
  content,
  fontSize,
  charRatio,
  inView,
  reduceMotion,
  className,
}: {
  content: string;
  fontSize: number | null;
  charRatio: number;
  inView: boolean;
  reduceMotion: boolean;
  className: string;
}) {
  return (
    <p
      style={{ fontSize: fontSize ? `${fontSize}px` : `clamp(1.75rem, calc(92cqi / ${charRatio}), 19rem)` }}
      className={cn("flex w-full max-w-full select-none justify-center whitespace-nowrap font-semibold leading-[0.82] tracking-[-0.035em]", className)}
    >
      {[...content].map((letter, index) => (
        <span
          key={index}
          style={reduceMotion ? undefined : letterStyle(inView, index)}
          className="inline-block px-[0.02em] last:pr-[0.14em]"
        >
          {letter}
        </span>
      ))}
    </p>
  );
}

export function WordmarkGlowCanvas({
  content = "AlgorizeTech",
  color,
  className,
  style,
  ...props
}: WordmarkGlowProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState<number | null>(null);
  const reduceMotion = usePrefersReducedMotion();
  const lettersRef = useRef<HTMLDivElement>(null);
  const lettersInView = useInView(lettersRef, { amount: 0.25 });

  const updateFontSize = useCallback(() => {
    if (!wrapRef.current || !measureRef.current) return;
    const containerWidth = wrapRef.current.clientWidth;
    const widthAt100 = measureRef.current.offsetWidth;
    if (containerWidth > 0 && widthAt100 > 0) {
      // Fill full width edge-to-edge safely without any clipping on left or right
      const targetWidth = Math.min(containerWidth - 24, containerWidth * 0.95);
      const computedSize = (targetWidth / widthAt100) * 100;
      setFontSize(Math.min(Math.max(computedSize, 16), 340));
    }
  }, []);

  useEffect(() => {
    updateFontSize();
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(updateFontSize);
    }
    const node = wrapRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => updateFontSize());
    observer.observe(node);
    return () => observer.disconnect();
  }, [updateFontSize, content]);

  // Writes pointer position as --mx / --my for the lit-letter mask
  useEffect(() => {
    const node = wrapRef.current;
    if (!node || typeof window === "undefined" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (event: PointerEvent) => {
      // Measured from the letters, because the lit-letter mask is positioned inside them.
      const rect = (lettersRef.current ?? node).getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        node.style.setProperty("--mx", `${x}px`);
        node.style.setProperty("--my", `${y}px`);
      });
    };
    node.addEventListener("pointermove", onMove);
    return () => {
      node.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const dynamicAccent = accentStyle(color);
  const charRatio = content ? Math.max(content.length * 0.58, 2.5) : 4.5;

  return (
    <div
      ref={wrapRef}
      style={{ ...dynamicAccent, ...style }}
      className={cn(
        "group/word relative isolate flex w-full h-full min-h-[240px] items-end justify-center overflow-hidden px-3 pt-10 pb-0 select-none bg-background text-foreground transition-colors [container-type:inline-size]",
        className
      )}
      {...props}
    >
      {/* Invisible measurement element to compute 100% exact full-width font scaling */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="invisible absolute left-0 top-0 pointer-events-none select-none whitespace-nowrap font-semibold leading-[0.82] tracking-[-0.035em]"
        style={{ fontSize: "100px" }}
      >
        {[...content].map((letter, i) => (
          <span key={i} className="inline-block px-[0.02em] last:pr-[0.14em]">
            {letter}
          </span>
        ))}
      </span>

      <div ref={lettersRef} aria-hidden="true" className="pointer-events-none relative mb-[-0.025em] flex w-full max-w-full justify-center">
        {/* Resting letters: the theme colour at low strength, fading out towards the bottom edge */}
        <WordmarkLetters
          content={content}
          fontSize={fontSize}
          charRatio={charRatio}
          inView={lettersInView}
          reduceMotion={reduceMotion}
          className="text-primary/[0.22] [mask-image:linear-gradient(to_bottom,#000_20%,transparent_92%)]"
        />
        {/* Lit letters: the same word at full theme colour, revealed only around the pointer. The glow lives inside the glyphs, never on the ground behind them. */}
        <WordmarkLetters
          content={content}
          fontSize={fontSize}
          charRatio={charRatio}
          inView={lettersInView}
          reduceMotion={reduceMotion}
          className="absolute inset-x-0 top-0 text-primary opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [mask-image:radial-gradient(224px_circle_at_var(--mx,50%)_var(--my,70%),#000_0%,rgb(0_0_0/0.55)_38%,transparent_74%)] group-hover/word:opacity-100 motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}
