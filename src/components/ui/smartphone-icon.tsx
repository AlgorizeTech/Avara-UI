"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { HTMLAttributes } from "react";

interface SmartphoneIconProps extends Omit<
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

export function SmartphoneIcon({
  className,
  size = 24,
  duration = 1,
  isAnimated = true,
  color,
  ...props
}: SmartphoneIconProps) {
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
            width="14"
            height="20"
            x="5"
            y="2"
            rx="2"
            ry="2"
            fill={color ?? "currentColor"}
            fillOpacity={0.18}
          />
          <path d="M12 18h.01" />
        </g>

        {isAnimated && !reduced && (
          <g stroke={color ?? "currentColor"}>
            <motion.rect
              width="14"
              height="20"
              x="5"
              y="2"
              rx="2"
              ry="2"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: [0, 1, 0], opacity: [0.4, 1, 0.25] }}
              transition={drawTransition}
            />
            <motion.path
              d="M12 18h.01"
              initial={{ opacity: 0.3, scale: 0.8 }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.15, 0.8] }}
              transition={{ ...drawTransition, delay: 0.2 }}
            />
          </g>
        )}
      </svg>
    </div>
  );
}
