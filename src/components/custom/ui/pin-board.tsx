/**
 * Shared parts of the two pin boards (designs-toolkit-grid and roadmap-board): the item and
 * footer-note types, the soft-settle easing and the reveal and pin-drop helpers.
 */
"use client";

import React, {
  useEffect,
  useState,
} from "react";

export interface ToolkitItem {
  id?: string;
  number: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  iconName?: string;
  logoBg?: string;
  logoColor?: string;
  accentColor: "blue" | "red" | "green" | "pink" | "mint" | "cyan" | "orange" | "purple" | string;
  pinColor?: string;
  onClick?: () => void;
}

export interface FooterNote {
  avatar?: string;
  text?: React.ReactNode;
  highlightText?: string;
}

// Soft settle: the one curve every transition here uses.
export const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

// Inline transitions beat classes, so reduced motion needs the important flag.
export const NO_MOTION = "motion-reduce:transition-none!";

/**
 * Blur-in for one part of a card: it enters from blur and 14px away, and the
 * filter is dropped (not left at blur(0)) once it has settled. `index` is its
 * place in the left-to-right, top-to-bottom order of arrival.
 */
export function reveal(
  on: boolean,
  index: number,
  duration: number,
  axis: "x" | "y" = "y",
): React.CSSProperties {
  const ms = Math.round(duration * 0.3);
  return {
    opacity: on ? 1 : 0,
    transform: on
      ? "none"
      : axis === "x"
        ? "translate3d(-14px, 0, 0)"
        : "translate3d(0, 14px, 0)",
    filter: on ? "none" : "blur(10px)",
    transition: `opacity ${ms}ms ease-out, transform ${ms}ms ${SOFT}, filter ${ms}ms ease-out`,
    transitionDelay: on
      ? `${Math.round(duration * 0.14 + index * duration * 0.035)}ms`
      : "0ms",
  };
}

/** The pushpin lands first: it drops in from above, then the card fills in. */
export function pinDrop(on: boolean, duration: number): React.CSSProperties {
  const ms = Math.round(duration * 0.45);
  return {
    opacity: on ? 1 : 0,
    transform: on ? "none" : "translate3d(0, -10px, 0) scale(1.5)",
    filter: on ? "none" : "blur(6px)",
    transition: `opacity ${ms}ms ease-out, transform ${ms}ms ${SOFT}, filter ${ms}ms ease-out`,
  };
}

/** True one frame after mount, so a card that starts visible still plays its entrance. */
export function usePostMount() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return ready;
}
