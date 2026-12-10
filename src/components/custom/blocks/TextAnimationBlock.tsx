"use client";

import React from "react";
import {
  AnimatedTypographyBlock,
  type TypographyTag,
  type TypographyVariant,
} from "./AnimatedTypographyBlock";

/**
 * @deprecated Text Animation is now part of Animated Typography. This file
 * stays for one release so installed projects keep compiling; it maps the old
 * variants onto the Animated Typography ones. Import `AnimatedTypographyBlock`
 * instead.
 */
export interface TextAnimationProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  variant?:
    | "typewriter"
    | "blur-reveal"
    | "wave"
    | "pop-in"
    | "flip"
    | "spin-in"
    | "blur-in-up";
  /** Seconds. */
  duration?: number;
  /** Seconds. */
  delay?: number;
  as?: TypographyTag;
  renderWord?: (word: string, index: number) => React.ReactNode;
}

/** Old variant to its Animated Typography twin. */
const VARIANTS: Record<NonNullable<TextAnimationProps["variant"]>, TypographyVariant> = {
  typewriter: "char-rise",
  "blur-reveal": "blur-rise",
  wave: "wave",
  "pop-in": "elastic-spring",
  flip: "3d-perspective-flip",
  "spin-in": "spin-in",
  "blur-in-up": "blur-in-up",
};

/** @deprecated Use `AnimatedTypographyBlock`. */
export const TextAnimation = React.forwardRef<HTMLDivElement, TextAnimationProps>(
  (
    { text, variant = "blur-reveal", duration = 0.5, delay = 0, as, renderWord, className, ...props },
    ref,
  ) => (
    <div ref={ref} {...props}>
      <AnimatedTypographyBlock
        bare
        as={as}
        text={text}
        variant={VARIANTS[variant]}
        delay={delay * 1000}
        speed={duration / 0.5}
        renderWord={renderWord}
        className={className}
      />
    </div>
  ),
);
TextAnimation.displayName = "TextAnimation";
