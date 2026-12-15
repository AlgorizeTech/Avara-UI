"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

export function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 850,
}: CountUpNumberProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);
  const prevRef = useRef(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      prevRef.current = value;
      return;
    }

    const from = prevRef.current;
    const to = value;
    prevRef.current = to;

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (to - from) * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, duration, prefersReducedMotion]);

  const current = prefersReducedMotion ? value : display;
  const formatted =
    decimals > 0
      ? current.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(current).toLocaleString("en-US");

  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
}
