"use client";

import * as React from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import {
  gEase,
  SPRING_TWIRL,
  TWIRL_FROM,
  usePrefersReducedMotion,
  useInViewOnce,
  PopIn,
} from "@/components/custom/ui/action-button-kit";

/* -------------------------------------------------------------------------- */
/* 4 & 5. StarButton & UpvoteButton (icon="star" | "upvote")                 */
/* -------------------------------------------------------------------------- */

export type StarButtonProps = {
  icon?: "star" | "upvote";
  label?: string;
  count?: number;
  repo?: string;
  href?: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  className?: string;
};

/**
 * Height of one digit row, in whole CSS pixels. A row taller than the 13px
 * text leaves room above and below the glyph so the clip never shaves it, and
 * a whole-pixel height keeps every row on the device-pixel grid at fractional
 * zoom (an `em` row lands on .25/.5 px there, so digits snap to different
 * baselines).
 */
const STAR_ROW = 16;

function StarWheel({
  digit,
  direction,
  delay,
  hold,
  reduce,
}: {
  digit: number;
  direction: 1 | -1;
  delay: number;
  hold: boolean;
  reduce: boolean;
}) {
  const shown = hold ? 0 : digit;
  const column = React.useRef<HTMLSpanElement>(null);
  // Which digit of the 0–9, 0–9 strip is showing; fractions are mid-roll.
  const index = React.useRef({ v: shown });
  const [startAt] = React.useState(shown);
  const previous = React.useRef(shown);
  const held = React.useRef(hold);

  const paint = React.useCallback(() => {
    if (column.current) {
      column.current.style.transform = `translateY(${-index.current.v * STAR_ROW}px)`;
    }
  }, []);

  React.useEffect(() => {
    const value = index.current;
    return () => {
      gsap.killTweensOf(value);
    };
  }, []);

  React.useEffect(() => {
    const from = previous.current;
    previous.current = shown;
    const releasing = held.current && !hold;
    held.current = hold;
    if (from === shown) return;
    const dir = releasing ? 1 : direction;
    const value = index.current;
    gsap.killTweensOf(value);
    if (reduce) {
      value.v = shown;
      paint();
      return;
    }
    if (dir === 1) {
      value.v = from;
      paint();
      const target = shown > from ? shown : shown + 10;
      gsap.to(value, {
        v: target,
        duration: 0.6,
        delay,
        ease: gEase.out,
        onUpdate: paint,
        onComplete: () => {
          value.v = shown;
          paint();
        },
      });
    } else {
      value.v = shown < from ? from : from + 10;
      paint();
      gsap.to(value, {
        v: shown,
        duration: 0.6,
        delay,
        ease: gEase.out,
        onUpdate: paint,
      });
    }
  }, [shown, hold, direction, delay, reduce, paint]);

  return (
    <span className="relative inline-block h-[16px] overflow-clip leading-[16px]">
      <span
        ref={column}
        className="flex flex-col"
        style={{ transform: `translateY(${-startAt * STAR_ROW}px)` }}
      >
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className="block h-[16px] leading-[16px]">
            {i % 10}
          </span>
        ))}
      </span>
    </span>
  );
}

function keyFromRight(text: string) {
  const out: { char: string; key: string; place: number }[] = [];
  let place = 0;
  for (let i = text.length - 1; i >= 0; i--) {
    const char = text[i];
    const isDigit = char >= "0" && char <= "9";
    out.unshift({ char, key: isDigit ? `d${place}` : `s${place}`, place });
    if (isDigit) place += 1;
  }
  return out;
}

function StarOdometer({
  value,
  hold,
  reduce,
}: {
  value: number;
  hold: boolean;
  reduce: boolean;
}) {
  const [previous, setPrevious] = React.useState(value);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  if (value !== previous) {
    setDirection(value > previous ? 1 : -1);
    setPrevious(value);
  }
  return (
    <span className="inline-flex tabular-nums" aria-hidden>
      {keyFromRight(value.toLocaleString("en-US")).map(({ char, key, place }) =>
        char >= "0" && char <= "9" ? (
          <StarWheel
            key={key}
            digit={Number(char)}
            direction={direction}
            delay={reduce ? 0 : place * 0.05}
            hold={hold}
            reduce={reduce}
          />
        ) : (
          <span key={key} className="inline-block leading-none">
            {char}
          </span>
        ),
      )}
    </span>
  );
}

function StarSvgIcon({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 overflow-visible"
      aria-hidden
    >
      <path
        d="M8 1.6l1.93 3.92 4.32.63-3.13 3.05.74 4.3L8 11.47l-3.86 2.03.74-4.3L1.75 6.15l4.32-.63L8 1.6z"
        strokeWidth={1.4}
        strokeLinejoin="round"
        className={cn(
          "transition-[fill,stroke] duration-200",
          on
            ? "fill-[#f0b429] stroke-[#b7791f] dark:fill-[#f2c94c] dark:stroke-[#f2c94c]"
            : "fill-transparent stroke-current",
        )}
      />
    </svg>
  );
}

function UpvoteSvgIcon({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 overflow-visible"
      aria-hidden
    >
      <path
        d="M8 2.5l5.5 8.5h-11L8 2.5z"
        strokeWidth={1.4}
        strokeLinejoin="round"
        className={cn(
          "stroke-current transition-[fill] duration-200",
          on ? "fill-current" : "fill-transparent",
        )}
      />
    </svg>
  );
}

function readCachedStars(key: string) {
  try {
    const cached = sessionStorage.getItem(key);
    return cached === null ? null : Number(cached);
  } catch {
    return null;
  }
}

function useRepoStars(repo: string | undefined) {
  const [stars, setStars] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (!repo) return;
    const key = `stars:${repo}`;
    const controller = new AbortController();
    const cached = readCachedStars(key);
    const source: Promise<number | null> =
      cached !== null
        ? Promise.resolve(cached)
        : fetch(`https://api.github.com/repos/${repo}`, {
            signal: controller.signal,
          })
            .then((res) => (res.ok ? res.json() : null))
            .then((data: { stargazers_count?: number } | null) => {
              const n =
                typeof data?.stargazers_count === "number"
                  ? data.stargazers_count
                  : null;
              if (n !== null) {
                try {
                  sessionStorage.setItem(key, String(n));
                } catch {
                  // Ignore storage errors
                }
              }
              return n;
            });
    source
      .then((n) => n !== null && !controller.signal.aborted && setStars(n))
      .catch(() => {});
    return () => controller.abort();
  }, [repo]);
  return stars;
}

export function StarButton({
  icon = "star",
  label,
  count = 0,
  repo,
  href,
  pressed: controlled,
  defaultPressed = false,
  onPressedChange,
  className,
}: StarButtonProps) {
  const reduce = usePrefersReducedMotion();
  const root = React.useRef<HTMLElement>(null);
  const seen = useInViewOnce(root, "-40px");
  const [own, setOwn] = React.useState(defaultPressed);
  const [twirl, setTwirl] = React.useState(0);
  const live = useRepoStars(repo);
  const pressed = controlled ?? own;
  const link = href ?? (repo ? `https://github.com/${repo}` : undefined);
  const text = label ?? (icon === "star" ? "Star" : "Upvote");

  const base = live ?? count;
  const ownDelta =
    controlled === undefined ? Number(pressed) - Number(defaultPressed) : 0;
  const total = link ? base : base + ownDelta;
  const hold = !seen && !reduce;
  const widest = Math.max(total, total + 1).toLocaleString("en-US");

  const toggle = () => {
    const next = !pressed;
    if (controlled === undefined) setOwn(next);
    if (next) setTwirl((n) => n + 1);
    onPressedChange?.(next);
  };

  const content = (
    <>
      <span className="flex items-center gap-1.5 pr-3 pl-8 leading-none">
        <PopIn
          key={twirl}
          skip={twirl === 0}
          reduce={reduce}
          from={TWIRL_FROM}
          spring={SPRING_TWIRL}
          className="grid size-4 place-items-center"
        >
          {icon === "star" ? (
            <StarSvgIcon on={link ? false : pressed} />
          ) : (
            <UpvoteSvgIcon on={link ? false : pressed} />
          )}
        </PopIn>
        {text}
      </span>
      <span
        aria-hidden
        className="h-4 w-px bg-black/[0.1] dark:bg-white/[0.12]"
      />
      <span className="relative grid pr-8 pl-3 tabular-nums">
        <span
          aria-hidden
          className="invisible col-start-1 row-start-1 text-right"
        >
          {widest}
        </span>
        <span className="col-start-1 row-start-1 flex items-center justify-end">
          <StarOdometer value={total} hold={hold} reduce={reduce} />
        </span>
      </span>
    </>
  );

  const surface = cn(
    "inline-flex h-12 cursor-pointer items-center rounded-full keep-rounded border border-black/[0.045] bg-white text-[13px] font-medium text-foreground select-none dark:bg-background",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_1px_rgba(0,0,0,0.05),0_0_1px_rgba(0,0,0,0.03)] dark:border-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_1px_rgba(0,0,0,0.2),0_0_1px_rgba(0,0,0,0.12)]",
    "transition-[background-color,transform,scale] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-black/[0.03] active:scale-[0.97] dark:hover:bg-white/[0.035]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    className,
  );
  const noun =
    icon === "star"
      ? total === 1
        ? "star"
        : "stars"
      : total === 1
        ? "upvote"
        : "upvotes";
  const name = `${text}, ${total.toLocaleString("en-US")} ${noun}`;

  if (link) {
    return (
      <a
        ref={root as React.Ref<HTMLAnchorElement>}
        href={link}
        target="_blank"
        rel="noreferrer"
        aria-label={repo ? `${name} on GitHub` : name}
        className={surface}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={root as React.Ref<HTMLButtonElement>}
      type="button"
      aria-pressed={pressed}
      aria-label={name}
      onClick={toggle}
      className={surface}
    >
      {content}
    </button>
  );
}
