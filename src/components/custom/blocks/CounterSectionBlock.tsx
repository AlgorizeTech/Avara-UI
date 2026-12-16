"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import {
  CounterHeader,
  StatCell,
  TRAY,
  columnsFor,
  type CounterEffect,
  type CounterStat,
} from "@/components/custom/ui/counter-section-parts";

export type { CounterEffect, CounterStat };

export interface CounterSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** How the figures arrive: tick up, roll each digit, or blur each digit in. */
  effect?: CounterEffect;
  eyebrow?: string;
  heading?: string;
  description?: string;
  stats: CounterStat[];
  /** Buttons or links under the description. Shown in the header. */
  children?: React.ReactNode;
}

const CARD = cn(
  TRAY,
  "p-5 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6",
  "hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
);

/**
 * Growth cards: a stats section for a landing page with one card per stat. The
 * figures count up, roll or blur in when the section scrolls into view, and each
 * card lifts on hover.
 */
export function CounterSection({
  effect = "blur",
  eyebrow,
  heading,
  description,
  stats,
  children,
  className,
  ...props
}: CounterSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  useBlurReveal(rootRef);

  return (
    <section
      ref={rootRef}
      data-reveal-root=""
      className={cn("flex flex-col gap-8 sm:gap-10", className)}
      {...props}
    >
      <CounterHeader eyebrow={eyebrow} heading={heading} description={description}>
        {children}
      </CounterHeader>
      <div className={cn("grid gap-3 sm:gap-4", columnsFor(stats.length))}>
        {stats.map((stat, i) => (
          <StatCell key={`${stat.label}-${i}`} stat={stat} effect={effect} className={CARD} />
        ))}
      </div>
    </section>
  );
}

export default CounterSection;
