"use client";

import { createElement, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

// Keyframes ship inline so a counter stays self-contained: no plugin and no
// globals.css entry. `--d` is 1 when a figure rolls up (the new one comes in
// from below) and -1 when it rolls down. Blur is the transition.
export const ROLL_KEYFRAMES = `
@keyframes counter-roll-in {
  from { transform: translateY(calc(var(--d, 1) * 0.55em)); opacity: 0; filter: blur(6px); }
  to { transform: none; opacity: 1; filter: blur(0); }
}
@keyframes counter-roll-out {
  from { transform: none; opacity: 1; filter: blur(0); }
  to { transform: translateY(calc(var(--d, 1) * -0.4em)); opacity: 0; filter: blur(5px); }
}`;

/**
 * A figure that changes keeps its old text mounted for one pass: the old one
 * blurs out while the new one blurs in from `dir` (1 = from below). Nothing
 * moves on the first paint, and the "--" placeholder never animates.
 *
 * Written with createElement because this is a helper module, not a component
 * file: the registry treats every .tsx beside the blocks as an item of its own.
 */
export function Roll({
  text,
  dir = 1,
  className,
}: {
  text: string;
  dir?: 1 | -1;
  className?: string;
}) {
  // One roller per character, keyed by its place from the right, so only the
  // digits that change animate (41 -> 42 rolls the ones, 49 -> 50 rolls both).
  const chars = Array.from(text);
  return createElement(
    "span",
    { className: cn("inline-flex", className), style: { "--d": dir } as CSSProperties },
    chars.map((ch, i) =>
      createElement(Figure, { key: chars.length - i, text: ch }),
    ),
  );
}

function Figure({ text }: { text: string }) {
  const [shown, setShown] = useState({ current: text, previous: null as string | null });
  if (shown.current !== text) {
    const quiet = shown.current === "--" || text === "--";
    setShown({ current: text, previous: quiet ? null : shown.current });
  }
  const rolling = shown.previous !== null;

  return createElement(
    "span",
    {
      className: "relative inline-block tabular-nums",
    },
    rolling &&
      createElement(
        "span",
        {
          key: `out-${shown.previous}`,
          "aria-hidden": true,
          className: cn(
            "absolute inset-0 block text-center motion-reduce:hidden",
            "animate-[counter-roll-out_0.18s_cubic-bezier(0.22,1,0.36,1)_both]",
          ),
          onAnimationEnd: () => setShown((s) => ({ ...s, previous: null })),
        },
        shown.previous,
      ),
    createElement(
      "span",
      {
        className: cn(
          "block text-center",
          rolling &&
            "animate-[counter-roll-in_0.32s_cubic-bezier(0.22,1,0.36,1)_backwards] motion-reduce:animate-none",
        ),
      },
      text,
    ),
  );
}
