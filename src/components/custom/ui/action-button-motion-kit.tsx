"use client";

import * as React from "react";
import {
  motion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/components/custom/ui/action-button-base";

export function SlideSwap({
  children,
  reduce,
  className,
}: {
  children: React.ReactNode;
  reduce: boolean;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: reduce ? 0 : 4 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.24, ease: EASE_OUT } }}
      exit={{
        opacity: 0,
        y: reduce ? 0 : -4,
        transition: { duration: 0.14, ease: EASE_OUT },
      }}
      className={cn("col-start-1 row-start-1", className)}
    >
      {children}
    </motion.span>
  );
}

export function PaymentSwap({
  children,
  reduceMotion,
}: {
  children: React.ReactNode;
  reduceMotion: boolean;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: reduceMotion ? 0 : 4 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.24, ease: EASE_OUT } }}
      exit={{
        opacity: 0,
        y: reduceMotion ? 0 : -4,
        transition: { duration: 0.14, ease: EASE_OUT },
      }}
      className="col-start-1 row-start-1 flex items-center justify-center gap-2 whitespace-nowrap"
    >
      {children}
    </motion.span>
  );
}
