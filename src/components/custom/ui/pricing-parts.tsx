"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shared by every pricing item: the animated price counter. It counts from the
// value on screen (not from zero), so flipping Monthly/Annual rolls the number.
export const AnimatedPrice = ({
  value,
  counting = true,
}: {
  value: number | string;
  counting?: boolean;
}) => {
  const cleanValue = String(value);
  const numericValue = parseFloat(cleanValue.replace(/[^0-9.]/g, ""));
  const [displayValue, setDisplayValue] = useState(counting ? 0 : numericValue);
  const shown = useRef(counting ? 0 : numericValue);

  useEffect(() => {
    if (!counting || isNaN(numericValue)) return;
    if (prefersReducedMotion()) {
      shown.current = numericValue;
      setDisplayValue(numericValue);
      return;
    }
    let startTime: number | undefined;
    let frame = 0;
    const duration = 650;
    const startValue = shown.current;

    const animate = (time: number) => {
      if (startTime === undefined) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const next = startValue + (numericValue - startValue) * easeProgress;
      shown.current = next;
      setDisplayValue(next);
      if (progress < 1) frame = requestAnimationFrame(animate);
      else {
        shown.current = numericValue;
        setDisplayValue(numericValue);
      }
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [numericValue, value, counting]);

  if (isNaN(numericValue)) return <span>{cleanValue}</span>;
  if (!counting) return <span>{cleanValue.replace(/[^0-9.]/g, "")}</span>;

  const isDecimal = cleanValue.includes(".");
  return (
    <span className="tabular-nums">
      {isDecimal
        ? displayValue.toFixed(2)
        : Math.round(displayValue).toLocaleString()}
    </span>
  );
};

/**
 * Blur-in entrance: content arrives from `blur + 8px down` (or `x` px sideways)
 * the first time it scrolls into view. Uses the Web Animations API, so it needs
 * no animation library and no global CSS. Honours prefers-reduced-motion.
 */
export const Reveal = ({
  children,
  delay = 0,
  x = 0,
  y = 10,
  duration = 700,
  blur = true,
  className,
  style,
}: {
  children: ReactNode;
  /** Milliseconds before this element starts, for staggering siblings. */
  delay?: number;
  /** Horizontal travel in px (a slide-in); 0 for a rise. */
  x?: number;
  y?: number;
  duration?: number;
  /** Set false for text that slides inside an overflow mask. */
  blur?: boolean;
  className?: string;
  style?: CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof el.animate !== "function") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.animate(
          [
            { opacity: blur ? 0 : 1, filter: blur ? "blur(8px)" : "blur(0px)", transform: `translate(${x}px, ${y}px)` },
            { opacity: 1, filter: "blur(0px)", transform: "translate(0, 0)" },
          ],
          { duration, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        );
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, x, y, duration, blur]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};
