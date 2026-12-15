"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { LoaderCircleIcon, type IconProps } from "@/components/custom/ui/animated-icons";

/** The loading spinner: always turning, so it takes no hover motion of its own. */
export const Loader2 = ({ className, ...props }: IconProps) => (
  <LoaderCircleIcon animated={false} className={cn("animate-spin", className)} {...props} />
);

export type ButtonSize = "default" | "sm" | "lg";

/** The fill a click ripple is drawn in. */
export const RIPPLE_COLOR = "bg-primary/10 dark:bg-white/10";

const BASE = "relative inline-flex items-center justify-center rounded-full keep-rounded text-sm font-semibold transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer group";
const SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] active:duration-200";

/** The pill every animated button starts from. A white card that fills with the accent on hover. */
export const BASE_PLAIN = `${BASE} bg-card text-foreground hover:bg-primary hover:text-primary-foreground ${SHADOW}`;
/** The same pill with its overflow clipped, for looks that slide something inside it. */
export const BASE_CLIPPED = `${BASE_PLAIN} overflow-hidden`;
/** A clipped pill that stays white: the look fills it itself. */
export const BASE_WIPE = `${BASE} bg-card text-foreground ${SHADOW} overflow-hidden`;

/** Height, padding and type size per `size`; an icon-only button is a square. */
export function buttonSizeClasses(iconOnly: boolean): Record<ButtonSize, string> {
  return {
    default: iconOnly ? "h-12 w-12 p-0" : "h-12 py-2.5 px-6",
    sm: iconOnly ? "h-10 w-10 p-0" : "h-10 px-4 rounded-full keep-rounded text-xs",
    lg: iconOnly ? "h-14 w-14 p-0" : "h-14 px-8 rounded-full keep-rounded text-base",
  };
}

interface Ripple {
  x: number;
  y: number;
  size: number;
  id: number;
}

/**
 * The click ripple: the keyframes go into document.head once, `createRipple` is the
 * button's `onClick`, and `ripples` are drawn inside a clipped layer.
 */
export function useButtonRipples(
  loading: boolean | undefined,
  onClick: React.MouseEventHandler<HTMLButtonElement> | undefined,
) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const styleId = "ripple-animation-style";
    if (document.getElementById(styleId)) return;

    const style = document.createElement("style");
    style.id = styleId;
    style.innerHTML = `
            @keyframes ripple-effect {
                from {
                    transform: scale(0);
                    opacity: 1;
                }
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            .animate-ripple {
                animation: ripple-effect 0.7s ease-out forwards;
            }
        `;
    document.head.appendChild(style);
  }, []);

  const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (loading) return;

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const rippleSize = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - rippleSize / 2;
    const y = event.clientY - rect.top - rippleSize / 2;

    const newRipple: Ripple = { x, y, size: rippleSize, id: Date.now() };

    setRipples((currentRipples) => [...currentRipples, newRipple]);

    setTimeout(() => {
      setRipples((currentRipples) => currentRipples.slice(1));
    }, 700);

    onClick?.(event);
  };

  return { ripples, createRipple };
}
