"use client";

import type { ReactNode } from "react";
import { CircularText, type CircularTextProps } from "@/components/custom/blocks/CircularTextBlock";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  MessageCircleIcon,
  PlayIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";

// Every example is written against the theme tokens: the ring ink follows the
// variant, centres use `bg-primary` / `text-primary-foreground`, and where a
// ring is wrapped in a link it takes `currentColor` — so the preset and the
// docs colour picker reach all of them.

// The badge is the `ct` group, so anything in the centre can answer to its hover
// or focus. Centres keep their colour (each sits in a `bg-primary` chip that
// merges with the flood, so it reads as the button filling the circle) and only
// move: icons roll out one way and in from the other. Each Roll passes
// `animated={false}`, since the roll is the motion.
const ROLL = "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const ROLLS = {
  diag: {
    out: "group-hover/ct:translate-x-[150%] group-hover/ct:-translate-y-[150%] group-focus-within/ct:translate-x-[150%] group-focus-within/ct:-translate-y-[150%]",
    in: "-translate-x-[150%] translate-y-[150%] group-hover/ct:translate-x-0 group-hover/ct:translate-y-0 group-focus-within/ct:translate-x-0 group-focus-within/ct:translate-y-0",
  },
  down: {
    out: "group-hover/ct:translate-y-[150%] group-focus-within/ct:translate-y-[150%]",
    in: "-translate-y-[150%] group-hover/ct:translate-y-0 group-focus-within/ct:translate-y-0",
  },
  right: {
    out: "group-hover/ct:translate-x-[150%] group-focus-within/ct:translate-x-[150%]",
    in: "-translate-x-[150%] group-hover/ct:translate-x-0 group-focus-within/ct:translate-x-0",
  },
};

function Roll({ dir, icon }: { dir: keyof typeof ROLLS; icon: ReactNode }) {
  const r = ROLLS[dir];
  return (
    <span className="relative grid size-5 place-items-center overflow-hidden">
      <span className={`col-start-1 row-start-1 grid place-items-center ${ROLL} ${r.out}`}>{icon}</span>
      <span aria-hidden className={`col-start-1 row-start-1 grid place-items-center ${ROLL} ${r.in}`}>{icon}</span>
    </span>
  );
}

const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const PRESS = "transition-transform duration-200 active:scale-[0.98]";

function Cell({ label, children, ground }: { label: string; children: ReactNode; ground?: string }) {
  return (
    <figure className="flex flex-col items-center gap-3">
      <div className={`grid size-40 place-items-center rounded-[1.75rem] ${ground ?? ""}`}>{children}</div>
      <figcaption className="text-xs text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export default function CircularTextDemo({
  speed = 20,
  direction = "clockwise",
}: {
  speed?: number;
  direction?: "clockwise" | "counterclockwise";
}) {
  // Cells arrive one after another, left to right and top to bottom.
  const base = (i: number): Partial<CircularTextProps> => ({ size: 144, speed, direction, delay: i * 70, hover: "fill" });

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-2xl rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
          <Cell label="Plain">
            <CircularText {...base(0)} text="Learn about us through this video" fontSize={10} tracking={0.12}>
              <button
                type="button"
                aria-label="Play video"
                className={`grid size-12 place-items-center rounded-full bg-primary text-primary-foreground ${PRESS} ${FOCUS}`}
              >
                <Roll dir="right" icon={<PlayIcon animated={false} className="ml-0.5 size-4 fill-current" />} />
              </button>
            </CircularText>
          </Cell>

          <Cell label="Disc">
            <a href="#work" className={`rounded-full ${FOCUS}`}>
              <CircularText {...base(1)} variant="disc" text="See the work" fontSize={10}>
                <span className={`grid size-12 place-items-center rounded-full bg-primary text-primary-foreground`}>
                  <Roll dir="diag" icon={<ArrowUpRightIcon animated={false} className="size-5" />} />
                </span>
              </CircularText>
            </a>
          </Cell>

          <Cell label="Soft">
            <CircularText {...base(2)} variant="soft" text="Est. 2021" separator=" ✦ " fontSize={10}>
              <span className="grid size-12 place-items-center rounded-full bg-primary font-serif text-2xl italic text-primary-foreground">tz</span>
            </CircularText>
          </Cell>

          <Cell label="Solid">
            <CircularText {...base(3)} variant="solid" text="Book a call" fontSize={10} tracking={0.2}>
              <button
                type="button"
                aria-label="Book a call"
                className={`grid size-12 place-items-center rounded-full bg-primary-foreground text-primary ${PRESS} ${FOCUS}`}
              >
                <Roll dir="right" icon={<MessageCircleIcon animated={false} className="size-5" />} />
              </button>
            </CircularText>
          </Cell>

          <Cell label="Glass" ground="bg-gradient-to-br from-primary via-primary/50 to-primary/10">
            <a href="#more" aria-label="Scroll to explore" className={`rounded-full ${FOCUS}`}>
              <CircularText {...base(4)} variant="glass" text="Scroll to explore" fontSize={9.5}>
                <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Roll dir="down" icon={<ArrowDownIcon animated={false} className="size-5" />} />
                </span>
              </CircularText>
            </a>
          </Cell>

          <Cell label="Two rings">
            <CircularText
              {...base(5)}
              variant="disc"
              text="Avara UI studio"
              innerText="Design · Build · Ship"
              fontSize={9.5}
            >
              <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
                <Roll dir="diag" icon={<SparklesIcon animated={false} className="size-5" />} />
              </span>
            </CircularText>
          </Cell>
        </div>
      </div>
    </div>
  );
}
