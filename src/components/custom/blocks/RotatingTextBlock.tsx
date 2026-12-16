"use client";

import { cn } from "@/lib/utils";
import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from "react";
import { TypographyFrame, type TypographyBaseProps } from "@/components/custom/ui/typography-frame";

// ==========================================
// THEME & CONFIGURATION
// ==========================================
export type RotatingTextEffect = "letter-bounce" | "typewriter" | "word-flip" | "blur-swap";

// ==========================================
// ROTATING WORDS
// ==========================================
/** How long each word stays before the next one comes in. */
const WORD_INTERVAL_MS = 2400;
/** How long the typewriter holds a finished word before deleting it. */
const TYPEWRITER_HOLD_MS = 1800;
/** The quick fade used for a word's opacity: 0.3s. */
const FADE_EASE = "cubic-bezier(0.25, 0.1, 0.35, 1)";
/** A spring of stiffness 350, damping 25, as a CSS easing; it settles in 558ms. */
const BOUNCE_SPRING =
  "linear(0, 0.041, 0.1419, 0.2747, 0.4185, 0.5586, 0.6853, 0.7936, 0.8813, 0.9485, 0.9971, 1.0295, 1.0488, 1.0578, 1.0594, 1.0558, 1.0492, 1.041, 1.0324, 1.0243, 1.017, 1.0108, 1.0059, 1.0022, 0.9996, 0.9979, 0.9969, 0.9965, 0.9965, 0.9968, 0.9972, 0.9977, 0.9982, 0.9987, 1)";
const BOUNCE_SPRING_MS = 558;
/** When that spring counts as at rest (within half a pixel), and the next word may come in. */
const BOUNCE_REST_MS = 450;
const FLIP_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const SWAP_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** A rotating word: plain text animates letter by letter; any other node moves whole. */
type Word = React.ReactNode;
const asString = (w: Word) =>
  typeof w === "string" || typeof w === "number" ? String(w) : null;

/**
 * `fixed` reserves the longest word's width, so the text around the words
 * holds still; `fluid` follows the word on show, so a centred line re-centres.
 */
export type PrefixPosition = "fixed" | "fluid";

/** The word on show: `index` when controlled, otherwise one every `interval` ms. */
function useActiveIndex(count: number, interval: number, index?: number) {
  const [auto, setAuto] = useState(0);
  const controlled = index !== undefined;
  useEffect(() => {
    if (controlled || count < 2) return;
    const id = setInterval(() => setAuto((i) => (i + 1) % count), interval);
    return () => clearInterval(id);
  }, [controlled, count, interval]);
  const n = Math.max(count, 1);
  return (((controlled ? index : auto) % n) + n) % n;
}

/** "start" when the words sit in a line of text; "inherit" when they are the whole line. */
type WordAlign = "start" | "inherit";

const clipLine = (clip?: boolean): React.CSSProperties | undefined =>
  clip ? { clipPath: "inset(0 -100vw)" } : undefined;

/** Where the rotating words sit; see `PrefixPosition`. `clip` cuts off words sliding above or below the line. */
function WordSlot({
  words,
  position,
  align,
  clip,
  children,
}: {
  words: Word[];
  position: PrefixPosition;
  align: WordAlign;
  clip?: boolean;
  children: React.ReactNode;
}) {
  const alignClass = align === "start" ? "text-start" : undefined;
  if (position === "fluid") {
    return (
      <FluidWidth className={alignClass} style={clipLine(clip)}>
        {children}
      </FluidWidth>
    );
  }
  return (
    <span className={cn("relative inline-grid", alignClass)} style={clipLine(clip)}>
      {words.map((w, i) => (
        <span key={i} className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <span className="col-start-1 row-start-1">{children}</span>
    </span>
  );
}

/**
 * As wide as its content, easing between widths as the content changes, so
 * the text beside it glides to its new place rather than jumping there.
 */
function FluidWidth({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const inner = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number>();
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <span
      className={cn("relative inline-block", className)}
      style={{ ...style, width, transition: `width 0.45s ${FLIP_EASE}` }}
    >
      {/* max-content, so the box narrowing around it never wraps what it measures */}
      <span ref={inner} className="relative inline-block w-max">
        {children}
      </span>
    </span>
  );
}

interface RotatorProps {
  words: Word[];
  interval: number;
  index?: number;
  speed: number;
  delay: number;
  position: PrefixPosition;
  align: WordAlign;
}

/**
 * The word on screen leaves letter by letter; the next one comes in only
 * once the last letter has settled.
 */
function LetterBounceWords({ words, interval, index, speed, delay, position, align }: RotatorProps) {
  const active = useActiveIndex(words.length, interval, index);
  const [shown, setShown] = useState(active);
  const latest = useRef(active);
  useEffect(() => {
    latest.current = active;
  });
  const leaving = shown !== active;
  // Only the first word waits for `delay`.
  const [cycled, setCycled] = useState(false);
  if (leaving && !cycled) setCycled(true);
  const lead = cycled ? 0 : delay;
  const word = words[shown] ?? words[0];
  const text = asString(word);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(
      () => setShown(latest.current),
      Math.max(300, ((text?.length ?? 1) - 1) * 20 * speed + BOUNCE_REST_MS),
    );
    return () => window.clearTimeout(t);
  }, [leaving, text, speed]);

  return (
    <WordSlot words={words} position={position} align={align} clip>
      <span
        key={shown}
        className="inline-flex"
        style={{
          animation: leaving
            ? `typo-word-out 0.3s ${FADE_EASE} forwards`
            : `typo-word-in 0.3s ${FADE_EASE} ${lead}ms backwards`,
        }}
      >
        {text === null
          ? word
          : text.split("").map((char, i) => (
              <span
                key={i}
                className="inline-block whitespace-pre"
                style={{
                  animation: leaving
                    ? `typo-char-out ${BOUNCE_SPRING_MS}ms ${BOUNCE_SPRING} ${i * 20 * speed}ms both`
                    : `typo-char-in ${BOUNCE_SPRING_MS}ms ${BOUNCE_SPRING} ${lead + i * 40 * speed}ms backwards`,
                }}
              >
                {char}
              </span>
            ))}
      </span>
    </WordSlot>
  );
}

/** Coloured by `--typo-caret` when set, otherwise the text colour. */
const Caret = () => (
  <span
    className="animate-pulse font-mono font-light ml-px"
    style={{ color: "var(--typo-caret, currentColor)" }}
  >
    |
  </span>
);

/** Types each word, holds it, deletes it, and moves on, behind a blinking caret. */
function TypewriterWords({
  words,
  hold,
  speed,
  delay,
  position,
  align,
}: Omit<RotatorProps, "interval" | "index"> & { hold: number }) {
  const [started, setStarted] = useState(delay <= 0);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[index % words.length];
  const text = asString(word);
  // A node that is not text types as a single stroke.
  const length = text === null ? 1 : text.length;

  useEffect(() => {
    if (!started) {
      const t = setTimeout(() => setStarted(true), delay);
      return () => clearTimeout(t);
    }
    // Reduced motion types and deletes whole words at once.
    const whole = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let wait: number;
    let next: () => void;
    if (!deleting && count < length) {
      wait = whole ? 0 : 100 * speed;
      next = () => setCount(whole ? length : count + 1);
    } else if (!deleting) {
      wait = hold;
      next = () => setDeleting(true);
    } else {
      wait = whole ? 0 : 60 * speed;
      next = () => {
        const left = whole ? 0 : count - 1;
        if (left <= 0) {
          setDeleting(false);
          setIndex((i) => (i + 1) % words.length);
        }
        setCount(Math.max(0, left));
      };
    }
    const t = setTimeout(next, wait);
    return () => clearTimeout(t);
  }, [started, delay, count, deleting, length, words.length, hold, speed]);

  const typed =
    text === null ? (
      count > 0 ? word : null
    ) : (
      <span className="whitespace-pre">{text.slice(0, count)}</span>
    );

  // Fluid is the typed text's own width, so a centred line re-centres a
  // letter at a time.
  if (position === "fluid") {
    return (
      <span className="inline-flex items-baseline">
        {typed}
        <Caret />
      </span>
    );
  }
  return (
    <span className={cn("relative inline-grid", align === "start" && "text-start")}>
      {words.map((w, i) => (
        <span key={i} className="invisible col-start-1 row-start-1">
          {w}
          <Caret />
        </span>
      ))}
      <span className="col-start-1 row-start-1">
        {typed}
        <Caret />
      </span>
    </span>
  );
}

/** The word on screen slides up and out, and only then does the next one slide up in. */
function WordFlipWords({ words, interval, index, speed, position, align }: RotatorProps) {
  const active = useActiveIndex(words.length, interval, index);
  const [shown, setShown] = useState(active);
  const [swapped, setSwapped] = useState(false);
  const latest = useRef(active);
  useEffect(() => {
    latest.current = active;
  });
  const leaving = shown !== active;
  const duration = 0.45 * speed;
  const swapIn = () => {
    setShown(latest.current);
    setSwapped(true);
  };

  // In case the leaving word's animationend never arrives.
  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(swapIn, duration * 1000 + 150);
    return () => window.clearTimeout(t);
  }, [leaving, duration]);

  return (
    <WordSlot words={words} position={position} align={align} clip>
      <span
        key={shown}
        onAnimationEnd={(e) => {
          if (leaving && e.target === e.currentTarget) swapIn();
        }}
        className="inline-block"
        style={
          leaving
            ? { animation: `typo-flip-out ${duration}s ${FLIP_EASE} forwards` }
            : swapped
              ? { animation: `typo-flip-in ${duration}s ${FLIP_EASE} backwards` }
              : undefined
        }
      >
        {words[shown] ?? words[0]}
      </span>
    </WordSlot>
  );
}

/**
 * The incoming word sharpens out of a blur as the outgoing one lifts away
 * into one.
 */
function BlurSwapWords({ words, interval, index, speed, position, align }: RotatorProps) {
  const active = useActiveIndex(words.length, interval, index);
  const [track, setTrack] = useState<{ active: number; leaving: number | null }>({
    active,
    leaving: null,
  });
  if (track.active !== active) setTrack({ active, leaving: track.active });
  const leaving = track.leaving;
  const duration = 700 * speed;

  // The word that just left keeps its "leaving" pose until it has faded.
  useEffect(() => {
    if (leaving === null) return;
    const t = window.setTimeout(() => setTrack((s) => ({ ...s, leaving: null })), duration);
    return () => window.clearTimeout(t);
  }, [leaving, duration]);

  const transition = (lag: number) =>
    ["opacity", "transform", "filter"]
      .map((p) => `${p} ${duration}ms ${SWAP_EASE} ${lag}ms`)
      .join(", ");
  const fluid = position === "fluid";

  const cells = words.map((w, i) => {
    const state = i === active ? "active" : i === leaving ? "leaving" : "idle";
    return (
      <span
        key={i}
        // Fixed stacks every word in one cell, so the widest sizes it; fluid
        // keeps only the word on show in the flow.
        className={
          fluid
            ? state === "active"
              ? "inline-block"
              : "absolute left-0 top-0"
            : "col-start-1 row-start-1"
        }
        style={
          state === "active"
            ? { opacity: 1, transform: "none", filter: "blur(0)", transition: transition(150) }
            : state === "leaving"
              ? { opacity: 0, transform: "translateY(-12px)", filter: "blur(6px)", transition: transition(0) }
              : { opacity: 0, transform: "translateY(16px)", filter: "blur(8px)", transition: "none" }
        }
      >
        {w}
      </span>
    );
  });

  const alignClass = align === "start" ? "text-start" : undefined;
  return fluid ? (
    <FluidWidth className={alignClass}>{cells}</FluidWidth>
  ) : (
    <span className={cn("inline-grid", alignClass)}>{cells}</span>
  );
}

const KEYFRAMES = `
          @keyframes typo-word-in { from { opacity: 0; } }
          @keyframes typo-word-out { to { opacity: 0; } }
          @keyframes typo-char-in { from { opacity: 0; transform: translateY(24px) scale(0.5); } }
          @keyframes typo-char-out { to { opacity: 0; transform: translateY(-24px) scale(0.5); } }
          @keyframes typo-flip-out { to { transform: translateY(-100%); opacity: 0; } }
          @keyframes typo-flip-in { from { transform: translateY(100%); opacity: 0; } }
`;

// ==========================================
// INTERFACES
// ==========================================
// ==========================================
// INTERFACES
// ==========================================
export interface RotatingTextProps extends TypographyBaseProps {
  /** How the words change. */
  effect?: RotatingTextEffect;
  /**
   * The words to cycle through, between `titlePrefix` and `titleSuffix`.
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
   * Whether the text before the words holds still. `fixed` reserves the
   * longest word's width; `fluid` follows the word on show, so a centred line
   * re-centres as it changes. Defaults to `fluid` for the typewriter and
   * `fixed` for the others.
   */
  prefixPosition?: PrefixPosition;
  /**
   * Shows `words[index]` instead of stepping on a timer, for words kept in
   * step with something else, like a carousel's slides. Not the typewriter,
   * which keeps its own time.
   */
  index?: number;
}

// ==========================================
// COMPONENT
// ==========================================
export const RotatingText = forwardRef<HTMLElement, RotatingTextProps>(
  (
    {
      effect = "letter-bounce",
      text: textProp,
      children,
      titlePrefix,
      titleSuffix,
      as: Tag = "p",
      delay = 0,
      speed = 1,
      words: wordList,
      interval,
      prefixPosition,
      index,
      play = true,
      ...rest
    },
    ref,
  ) => {
    const rotating: React.ReactNode[] = wordList?.length ? wordList : [textProp ?? children];
    const rotator = {
      words: rotating,
      interval: interval ?? WORD_INTERVAL_MS,
      index,
      speed,
      delay,
      position: prefixPosition ?? (effect === "typewriter" ? "fluid" : "fixed"),
      // Words inside a line start where the line leaves off; words that are
      // the whole line align like it.
      align: titlePrefix || titleSuffix || Tag === "span" ? "start" : "inherit",
    } satisfies React.ComponentProps<typeof LetterBounceWords>;
    // What the text is at rest, and what screen readers hear.
    const still = textProp ?? rotating[index ?? 0];

    let content: React.ReactNode = still;
    if (play) {
      switch (effect) {
        case "letter-bounce":
          content = <LetterBounceWords {...rotator} />;
          break;
        case "typewriter":
          // The typewriter paces itself, so it takes neither interval nor index.
          content = (
            <TypewriterWords
              words={rotator.words}
              speed={rotator.speed}
              delay={rotator.delay}
              position={rotator.position}
              align={rotator.align}
              hold={interval ?? TYPEWRITER_HOLD_MS}
            />
          );
          break;
        case "word-flip":
          content = <WordFlipWords {...rotator} />;
          break;
        case "blur-swap":
          content = <BlurSwapWords {...rotator} />;
          break;
      }
    }

    return (
      <TypographyFrame
        ref={ref}
        as={Tag}
        titlePrefix={titlePrefix}
        titleSuffix={titleSuffix}
        still={still}
        css={KEYFRAMES}
        body={content}
        {...rest}
      />
    );
  },
);
RotatingText.displayName = "RotatingText";
