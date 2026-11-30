"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { HTMLAttributes } from "react";

interface MonitorIconProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  | "color"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
> {
  size?: number;
  duration?: number;
  isAnimated?: boolean;
  color?: string;
}

export function MonitorIcon({
  className,
  size = 24,
  duration = 1,
  isAnimated = true,
  color,
  ...props
}: MonitorIconProps) {
  const reduced = useReducedMotion();

  const drawTransition = {
    duration: 1.8 * duration,
    repeat: Infinity,
    repeatDelay: 0.35,
    ease: "easeInOut" as const,
  };

  return (
    <div
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g stroke={color ?? "currentColor"} opacity={0.4}>
          <rect
            width="20"
            height="14"
            x="2"
            y="3"
            rx="2"
            fill={color ?? "currentColor"}
            fillOpacity={0.18}
          />
          <line x1="8" x2="16" y1="21" y2="21" />
          <line x1="12" x2="12" y1="17" y2="21" />
        </g>

        {isAnimated && !reduced && (
          <g stroke={color ?? "currentColor"}>
            <motion.rect
              width="20"
              height="14"
              x="2"
              y="3"
              rx="2"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: [0, 1, 0], opacity: [0.4, 1, 0.25] }}
              transition={drawTransition}
            />
            <motion.line
              x1="12"
              x2="12"
              y1="17"
              y2="21"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: [0, 1, 0], opacity: [0.4, 1, 0.25] }}
              transition={{ ...drawTransition, delay: 0.15 }}
            />
            <motion.line
              x1="8"
              x2="16"
              y1="21"
              y2="21"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: [0, 1, 0], opacity: [0.4, 1, 0.25] }}
              transition={{ ...drawTransition, delay: 0.25 }}
            />
          </g>
        )}
      </svg>
    </div>
  );
}
