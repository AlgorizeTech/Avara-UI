"use client";

import React, { forwardRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  TypographyFrame,
  type TypographyAlign,
  type TypographyColor,
  type TypographyTag,
} from "@/components/custom/ui/typography-frame";
import { RotatingText, type PrefixPosition, type RotatingTextEffect } from "./RotatingTextBlock";
import { TextEntrance, type TextEntranceEffect } from "./TextEntranceBlock";

export type { TypographyAlign, TypographyColor, TypographyTag, PrefixPosition };

// ==========================================
// THEME & CONFIGURATION
// ==========================================
/** The per-text effects this item owns. */
export type TextEffect =
  | "matrix-scramble"
  | "color-reveal"
  | "wavy-float"
  | "3d-perspective-flip"
  | "elastic-spring"
  | "spotlight-reveal"
  | "split-stagger"
  | "underline-draw"
  | "blur-rise"
  | "color-wipe";

/**
 * Every value `variant` accepts. `letter-bounce`, `typewriter`, `word-flip` and
 * `blur-swap` now live in `rotating-text`; `char-rise`, `wave`, `spin-in` and
 * `blur-in-up` in `text-entrance`. They still work here, forwarded to those items.
 */
export type TypographyVariant = TextEffect | RotatingTextEffect | TextEntranceEffect;

const ROTATING: readonly TypographyVariant[] = ["letter-bounce", "typewriter", "word-flip", "blur-swap"];
const ENTRANCE: readonly TypographyVariant[] = ["char-rise", "wave", "spin-in", "blur-in-up"];

/** A long ease-out, as a CSS easing: the blur-rise lands softly. */
const RISE_EASE =
  "linear(0, .1945, .3591, .4971, .6115, .7052, .7808, .8409, .8877, .9233, .9497, .9686, .9816, .9901, .9952, .998, .9994, .9999, 1, 1)";

// Matrix scramble helper
const MATRIX_CHARS = "ABCDEFGHJKLMNOPQRSTUVWXYZ0123456789@#$%&*!?";

function MatrixScrambleText({
  text,
  speed = 1,
  delay = 0,
}: {
  text: string;
  speed?: number;
  delay?: number;
}) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let iteration = 0;
    let interval: ReturnType<typeof setInterval> | null = null;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < iteration) {
                return text[index];
              }
              return MATRIX_CHARS[
                Math.floor(Math.random() * MATRIX_CHARS.length)
              ];
            })
            .join(""),
        );

        if (iteration >= text.length) {
          if (interval) clearInterval(interval);
        }
        iteration += 1 / 2.5;
      }, 35 * speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, delay]);

  const targetText = displayText || text;
  const words = targetText.split(" ");

  return (
    <span className="inline whitespace-nowrap">
      {words.map((word, i) => (
        <span key={i} className="inline-block whitespace-nowrap mr-[0.2em]">
          {word}
        </span>
      ))}
    </span>
  );
}

// ==========================================
// ROTATING WORDS

const KEYFRAMES = `
          @keyframes typo-color-reveal {
            0% {
              color: color-mix(in oklab, var(--muted-foreground) 40%, transparent);
              opacity: 0.5;
            }
            100% {
              color: inherit;
              opacity: 1;
            }
          }
          @keyframes typo-wavy {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          @keyframes typo-perspective {
            0% { opacity: 0; transform: rotateX(-90deg) scale(0.8); }
            100% { opacity: 1; transform: rotateX(0deg) scale(1); }
          }
          @keyframes typo-elastic {
            0% { opacity: 0; transform: scale(0.3); }
            50% { opacity: 0.8; transform: scale(1.15); }
            100% { opacity: 1; transform: scale(1); }
          }
          @keyframes typo-spotlight {
            0% { opacity: 0; filter: blur(14px); transform: scale(0.9) translateY(6px); }
            100% { opacity: 1; filter: blur(0px); transform: scale(1) translateY(0); }
          }
          @keyframes typo-split-top {
            0% { opacity: 0; transform: translateY(-100%); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes typo-split-bottom {
            0% { opacity: 0; transform: translateY(100%); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes typo-underline-draw {
            0% { stroke-dasharray: 0px 1px; opacity: 0; }
            100% { stroke-dasharray: 1px 1px; opacity: 1; }
          }
          @keyframes typo-fade {
            0% { opacity: 0; transform: translateY(4px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes typo-blur-rise { from { opacity: 0; transform: translateY(18px); filter: blur(8px); } }
          @keyframes typo-wipe-in {
            from { clip-path: inset(-0.2em 100% -0.2em -0.1em); }
            to { clip-path: inset(-0.2em -0.1em -0.2em -0.1em); }
          }
          @keyframes typo-wipe-out {
            from { clip-path: inset(-0.2em -0.1em -0.2em -0.1em); }
            to { clip-path: inset(-0.2em -0.1em -0.2em 100%); }
          }
`;

// ==========================================
// INTERFACES
// ==========================================
export interface AnimatedTypographyProps
  extends React.HTMLAttributes<HTMLElement> {
  as?: TypographyTag;
  variant?: TypographyVariant;
  /**
   * The text to animate, and what screen readers announce. The rotating
   * variants announce it in place of the word on show.
   */
  text?: string;
  /**
   * Rich content for the variants that move the text whole (blur-rise,
   * color-wipe), in place of `text` — a heading with an `<em>` in it, say.
   */
  children?: React.ReactNode;
  titlePrefix?: string;
  titleSuffix?: string;
  color?: TypographyColor;
  align?: TypographyAlign;
  size?: string;
  delay?: number; // Base delay in ms
  speed?: number; // Speed multiplier for staggered effects
  /**
   * The words the rotating variants (letter-bounce, typewriter, word-flip,
   * blur-swap) cycle through, between `titlePrefix` and `titleSuffix`.
   * Plain strings animate letter by letter; other nodes move whole.
   * Defaults to `[text]`.
   */
  words?: React.ReactNode[];
  /**
   * Milliseconds each word stays before the next comes in (2400). The
   * typewriter holds a finished word this long instead (1800).
   */
  interval?: number;
  /**
   * Whether the text before the rotating words holds still. `fixed` reserves
   * the longest word's width; `fluid` follows the word on show, so a centred
   * line re-centres as it changes. Defaults to `fluid` for the typewriter and
   * `fixed` for the others.
   */
  prefixPosition?: PrefixPosition;
  /**
   * Shows `words[index]` instead of stepping on a timer, for rotating words
   * kept in step with something else, like a carousel's slides. Not the
   * typewriter, which keeps its own time.
   */
  index?: number;
  /**
   * `false` renders the text at rest, without animating; the animation
   * starts when it turns `true`. For reveals that wait on something, like
   * scrolling into view.
   */
  play?: boolean;
  /**
   * Leaves the typography to `className` and the parent: no weight, size,
   * colour, alignment or padding of its own unless those props are given.
   * For composing it into a section's heading.
   */
  bare?: boolean;
  /**
   * What a word renders as on `blur-in-up`, keeping its entrance: return the
   * word with some markup, e.g. a coloured span or a word that later changes.
   */
  renderWord?: (word: string, index: number) => React.ReactNode;
}

// ==========================================
// COMPONENT

// ==========================================
// COMPONENT
// ==========================================
export const AnimatedTypographyBlock = forwardRef<
  HTMLElement,
  AnimatedTypographyProps
>(
  (
    {
      variant = "matrix-scramble",
      text: textProp,
      children,
      delay = 0,
      speed = 1,
      words: wordList,
      interval,
      prefixPosition,
      index,
      play = true,
      renderWord,
      ...rest
    },
    ref,
  ) => {
    if (ROTATING.includes(variant)) {
      return (
        <RotatingText
          ref={ref}
          effect={variant as RotatingTextEffect}
          text={textProp}
          delay={delay}
          speed={speed}
          words={wordList}
          interval={interval}
          prefixPosition={prefixPosition}
          index={index}
          play={play}
          {...rest}
        >
          {children}
        </RotatingText>
      );
    }
    if (ENTRANCE.includes(variant)) {
      return (
        <TextEntrance
          ref={ref}
          effect={variant as TextEntranceEffect}
          text={textProp}
          delay={delay}
          speed={speed}
          play={play}
          renderWord={renderWord}
          {...rest}
        >
          {children}
        </TextEntrance>
      );
    }

    const text = textProp ?? "";
    const words = text.split(" ");
    // What the text is at rest, and what screen readers hear.
    const still = children ?? text;

    // Render logic based on the effect
    const renderContent = () => {
      if (!play) return still;
      switch (variant) {
        case "matrix-scramble":
          return <MatrixScrambleText text={text} speed={speed} delay={delay} />;

        case "color-reveal": {
          let globalCharIndex = 0;
          return (
            <span className="inline whitespace-nowrap">
              {words.map((word, wordIdx) => {
                const wordChars = word.split("");
                const wordNode = (
                  <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.2em]">
                    {wordChars.map((char) => {
                      const idx = globalCharIndex++;
                      return (
                        <span
                          key={idx}
                          className="inline-block text-muted-foreground animate-[typo-color-reveal_0.7s_cubic-bezier(0.16,1,0.3,1)_both]"
                          style={{
                            animationDelay: `${delay + idx * 45 * speed}ms`,
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                );
                globalCharIndex++;
                return wordNode;
              })}
            </span>
          );
        }

        case "wavy-float": {
          let globalCharIndex = 0;
          return (
            <span className="inline whitespace-nowrap">
              {words.map((word, wordIdx) => {
                const wordChars = word.split("");
                const wordNode = (
                  <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.2em]">
                    {wordChars.map((char) => {
                      const idx = globalCharIndex++;
                      return (
                        <span
                          key={idx}
                          className="inline-block animate-[typo-wavy_2s_ease-in-out_infinite]"
                          style={{
                            animationDelay: `${delay + idx * 80 * speed}ms`,
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                );
                globalCharIndex++;
                return wordNode;
              })}
            </span>
          );
        }

        case "3d-perspective-flip":
          return words.map((word, i) => (
            <span key={i} className="inline-block whitespace-nowrap perspective-[1000px] mr-[0.2em]">
              <span
                className="inline-block origin-bottom animate-[typo-perspective_0.75s_cubic-bezier(0.34,1.56,0.64,1)_both]"
                style={{ animationDelay: `${delay + i * 70 * speed}ms` }}
              >
                {word}
              </span>
            </span>
          ));

        case "elastic-spring":
          return words.map((word, i) => (
            <span
              key={i}
              className="inline-block whitespace-nowrap animate-[typo-elastic_0.8s_cubic-bezier(0.68,-0.55,0.265,1.55)_both] mr-[0.2em]"
              style={{ animationDelay: `${delay + i * 65 * speed}ms` }}
            >
              {word}
            </span>
          ));

        case "spotlight-reveal":
          return words.map((word, i) => (
            <span
              key={i}
              className="inline-block whitespace-nowrap animate-[typo-spotlight_1s_cubic-bezier(0.16,1,0.3,1)_both] mr-[0.2em]"
              style={{ animationDelay: `${delay + i * 80 * speed}ms` }}
            >
              {word}
            </span>
          ));

        case "split-stagger": {
          let globalCharIndex = 0;
          return (
            <span className="inline whitespace-nowrap">
              {words.map((word, wordIdx) => {
                const wordChars = word.split("");
                const wordNode = (
                  <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.2em]">
                    {wordChars.map((char) => {
                      const idx = globalCharIndex++;
                      const isEven = idx % 2 === 0;
                      return (
                        <span
                          key={idx}
                          className={cn(
                            "inline-block",
                            isEven
                              ? "animate-[typo-split-top_0.7s_cubic-bezier(0.16,1,0.3,1)_both]"
                              : "animate-[typo-split-bottom_0.7s_cubic-bezier(0.16,1,0.3,1)_both]",
                          )}
                          style={{
                            animationDelay: `${delay + idx * 35 * speed}ms`,
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                );
                globalCharIndex++;
                return wordNode;
              })}
            </span>
          );
        }

        case "underline-draw":
          return (
            <span className="relative inline-block max-w-full pb-2 whitespace-nowrap">
              <span className="inline-block max-w-full whitespace-nowrap animate-[typo-fade_0.6s_ease-out_both]" style={{ animationDelay: `${delay}ms` }}>
                {text}
              </span>
              <svg
                className="absolute left-0 bottom-0 w-full h-3 overflow-visible pointer-events-none"
                viewBox="0 0 100 12"
                preserveAspectRatio="none"
              >
                {/* Draws itself in: `pathLength="1"` makes the dash pattern
                    a fraction of the curve, so a dash growing 0 → 1 traces it. */}
                <path
                  d="M0,5 Q50,12 100,5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  pathLength={1}
                  className="animate-[typo-underline-draw_0.9s_cubic-bezier(0,0,0.58,1)_backwards]"
                  style={{
                    animationDuration: `${0.9 * speed}s`,
                    animationDelay: `${delay / 1000 + 0.2}s`,
                  }}
                />
              </svg>
            </span>
          );

        case "blur-rise":
          return (
            <span
              className="inline-block"
              style={{
                animation: `typo-blur-rise ${0.8 * speed}s ${RISE_EASE} ${delay}ms backwards`,
              }}
            >
              {children ?? text}
            </span>
          );

        case "color-wipe":
          // Two copies clipped at the same moving edge: the coloured one is
          // uncovered from the left as the foreground one is cut away, so the
          // two never stack and only the coloured copy is left at the end.
          return (
            <span className="relative inline-block">
              <span
                className="inline-block"
                style={{
                  animation: `typo-wipe-in ${1.4 * speed}s ease-in-out ${delay}ms both`,
                }}
              >
                {children ?? text}
              </span>
              <span
                className="absolute inset-0 text-foreground"
                style={{
                  animation: `typo-wipe-out ${1.4 * speed}s ease-in-out ${delay}ms both`,
                }}
              >
                {children ?? text}
              </span>
            </span>
          );

        default:
          return still;
      }
    };

    return (
      <TypographyFrame
        ref={ref}
        still={still}
        css={KEYFRAMES}
        body={renderContent()}
        {...rest}
      />
    );
  },
);
AnimatedTypographyBlock.displayName = "AnimatedTypographyBlock";
