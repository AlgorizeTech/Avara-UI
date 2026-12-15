"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";

/**
 * What the overlay items (dialog-style panels such as the drawer) share: the well and focus
 * classes, the settle curve, the controlled-or-not state hook, the bottom-sheet test and the
 * dismiss thresholds. Shared by drawer.
 */

export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
export const SETTLE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** One value that is either owned by the parent (controlled) or by the component. */
export function useControllable<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState(initial);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [controlled ? value : inner, set] as const;
}

export const DISMISS_DISTANCE = 110;
export const DISMISS_VELOCITY = 0.6;
export const isSheet = () => !window.matchMedia("(min-width: 640px)").matches;

export const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
