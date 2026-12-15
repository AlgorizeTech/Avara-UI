"use client";

import React, { forwardRef } from "react";
import { TypographyFrame, type TypographyBaseProps } from "@/components/custom/ui/typography-frame";
import { springLinear } from "./motion-curves";

// ==========================================
// THEME & CONFIGURATION
// ==========================================
export type TextEntranceEffect = "char-rise" | "wave" | "spin-in" | "blur-in-up";

// One-shot entrances for each letter (char-rise, wave, spin-in) or each word
// (blur-in-up). The springs are solved once into CSS `linear()` easings, and a
// spring drives every value of its token, opacity included, where the
// overshoot simply clamps at 1.

const spring = (stiffness: number, damping: number) =>
  springLinear({ stiffness, damping }, 120);

const ENTRANCES: Record<
  TextEntranceEffect,
  { duration: number; easing: string; stagger: number }
> = {
  // Its stagger spreads 500 ms across the text instead (see below).
  "char-rise": { ...spring(100, 12), stagger: 0 },
  wave: { ...spring(200, 10), stagger: 50 },
  "spin-in": { ...spring(200, 12), stagger: 50 },
  "blur-in-up": { duration: 600, easing: "cubic-bezier(0, 0, 0.58, 1)", stagger: 100 },
};

const KEYFRAMES = `
          @keyframes typo-word-in { from { opacity: 0; } }
          @keyframes typo-char-rise { from { opacity: 0; transform: translateY(10px); } }
          @keyframes typo-wave { from { opacity: 0; transform: translateY(15px); } }
          @keyframes typo-spin-in { from { opacity: 0; transform: scale(0) rotate(-180deg); } }
          @keyframes typo-blur-in-up { from { opacity: 0; transform: translateY(20px); filter: blur(8px); } }
`;

// ==========================================
// INTERFACES
// ==========================================
export interface TextEntranceProps extends TypographyBaseProps {
  /** `char-rise`, `wave` and `spin-in` enter per letter; `blur-in-up` per word. */
  effect?: TextEntranceEffect;
  /**
   * What a word renders as on `blur-in-up`, keeping its entrance: return the
   * word with some markup, e.g. a coloured span or a word that later changes.
   */
  renderWord?: (word: string, index: number) => React.ReactNode;
}

// ==========================================
// COMPONENT
// ==========================================
export const TextEntrance = forwardRef<HTMLElement, TextEntranceProps>(
  (
    {
      effect = "char-rise",
      text: textProp,
      children,
      delay = 0,
      speed = 1,
      play = true,
      renderWord,
      ...rest
    },
    ref,
  ) => {
    const text = textProp ?? "";
    const words = text.split(" ");
    // What the text is at rest, and what screen readers hear.
    const still = children ?? text;

    const { duration, easing, stagger } = ENTRANCES[effect];
    const step = (effect === "char-rise" ? 500 / Math.max(text.length, 1) : stagger) * speed;
    const enter = (n: number): React.CSSProperties => ({
      animation: `typo-${effect} ${duration}ms ${easing} ${Math.round((delay + n * step) * 100) / 100}ms backwards`,
    });
    let n = 0;
    // A real space between the word tokens: they sit in a flex line, where
    // it takes up no room, but without it a crawler, a copy or a screen
    // reader gets "Buildinteractiveinterfaces".
    const content = words.map((word, i) => (
      <React.Fragment key={i}>
        {i > 0 && " "}
        {effect === "blur-in-up" ? (
          <span data-typo-token="" className="inline-block" style={enter(i)}>
            {renderWord ? renderWord(word, i) : word}
          </span>
        ) : (
          <span className="inline-flex">
            {word.split("").map((char, c) => (
              <span key={c} data-typo-token="" className="inline-block" style={enter(n++)}>
                {char}
              </span>
            ))}
          </span>
        )}
      </React.Fragment>
    ));

    return (
      <TypographyFrame
        ref={ref}
        still={still}
        css={KEYFRAMES}
        entrance={play}
        body={play ? content : still}
        {...rest}
      />
    );
  },
);
TextEntrance.displayName = "TextEntrance";
