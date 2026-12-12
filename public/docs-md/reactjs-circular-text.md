---
title: "Shadcn Circular Text"
description: "Rotating text on a circle, in six clean styles, with a hover that floods the badge from its centre button. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/circular-text
---

# Shadcn Circular Text

Rotating text on a circle, in six clean styles, with a hover that floods the badge from its centre button.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/circular-text.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/circular-text
```

## Circular Text

Plain, disc, soft, solid and aura surfaces, and a two-ring badge. Hover one: the centre button grows to fill the circle and the ring text blurs over to the contrasting ink.

```tsx
import type { ReactNode } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  MessageCircleIcon,
  PlayIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";
import { CircularText } from "@/components/custom/blocks/CircularTextBlock";

// The badge is the "ct" group, so anything in the centre can answer to its hover
// or focus. Each centre sits in a bg-primary chip and only moves: icons roll out
// one way and in from the other. Each Roll passes animated={false}, since the
// roll is the motion.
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
      <span className={"col-start-1 row-start-1 grid place-items-center " + ROLL + " " + r.out}>{icon}</span>
      <span aria-hidden className={"col-start-1 row-start-1 grid place-items-center " + ROLL + " " + r.in}>{icon}</span>
    </span>
  );
}

const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const PRESS = "transition-transform duration-200 active:scale-[0.98]";

function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="grid size-40 place-items-center">{children}</div>
      <figcaption className="text-xs text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export default function Badges() {
  // Cells arrive one after another, left to right and top to bottom (delay = index * 70).
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
          <Cell label="Plain">
            <CircularText size={144} speed={20} direction="clockwise" delay={0} hover="fill" text="Learn about us through this video" fontSize={10} tracking={0.12}>
              <button
                type="button"
                aria-label="Play video"
                className={"grid size-12 place-items-center rounded-full bg-primary text-primary-foreground " + PRESS + " " + FOCUS}
              >
                <Roll dir="right" icon={<PlayIcon animated={false} className="ml-0.5 size-4 fill-current" />} />
              </button>
            </CircularText>
          </Cell>

          <Cell label="Disc">
            <a href="#work" className={"rounded-full " + FOCUS}>
              <CircularText size={144} speed={20} direction="clockwise" delay={70} hover="fill" variant="disc" text="See the work" fontSize={10}>
                <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Roll dir="diag" icon={<ArrowUpRightIcon animated={false} className="size-5" />} />
                </span>
              </CircularText>
            </a>
          </Cell>

          <Cell label="Soft">
            <CircularText size={144} speed={20} direction="clockwise" delay={140} hover="fill" variant="soft" text="Est. 2021" separator=" ✦ " fontSize={10}>
              <span className="grid size-12 place-items-center rounded-full bg-primary font-serif text-2xl italic text-primary-foreground">tz</span>
            </CircularText>
          </Cell>

          <Cell label="Solid">
            <CircularText size={144} speed={20} direction="clockwise" delay={210} hover="fill" variant="solid" text="Book a call" fontSize={10} tracking={0.2}>
              <button
                type="button"
                aria-label="Book a call"
                className={"grid size-12 place-items-center rounded-full bg-primary-foreground text-primary " + PRESS + " " + FOCUS}
              >
                <Roll dir="right" icon={<MessageCircleIcon animated={false} className="size-5" />} />
              </button>
            </CircularText>
          </Cell>

          <Cell label="Aura">
            <a href="#more" aria-label="Scroll to explore" className={"rounded-full " + FOCUS}>
              <CircularText size={144} speed={20} direction="clockwise" delay={280} hover="fill" variant="aura" text="Scroll to explore" fontSize={9.5}>
                <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Roll dir="down" icon={<ArrowDownIcon animated={false} className="size-5" />} />
                </span>
              </CircularText>
            </a>
          </Cell>

          <Cell label="Two rings">
            <CircularText
              size={144}
              speed={20}
              direction="clockwise"
              delay={350}
              hover="fill"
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
```

## About Shadcn Circular Text

**What it is.** **Shadcn Circular Text** (`CircularText`) sets text along a rotating SVG `textPath` circle around any centered `children` mark, play button, or icon link. `variant` picks what the ring sits on: `plain`, `disc`, `soft`, `solid` or `aura`. `hover="fill"` grows a disc out of the centre until it fills the ring.

**How it is built.** The ring is an SVG `textPath` that spins with a Tailwind `animate-[spin_...]` class, so the project needs Tailwind and nothing else: the item has no npm dependencies. Surfaces are lit by shadow and tone, never outlined, and the badge blurs in on mount. The hover fill swaps the ring ink with a blur crossfade of two rings, never a colour transition. Short phrases repeat automatically around the ring with `separator`, screen readers read a single `sr-only` copy rather than individual characters, and rotation stops under `prefers-reduced-motion` (or when `speed={0}`).

**When to use it.** Use it for hero video badges, studio stamps, rotating CTA buttons, and editorial decorative seals.

## For AI agents

**When to use**

- Hero video badges, studio stamps
- Rotating CTA buttons, editorial decorative seals
- Glowing scroll cues and highlight badges (`variant="aura"`)

**When not to use**

- A headline or paragraph of normal text: use [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography)
- A clickable call to action with its own states: use [Button](https://avaraui.com/docs/reactjs/button)

**Agent notes**

- `CircularText` is a named export (also the default) of `@/components/custom/blocks/CircularTextBlock`. It accepts `text`, `separator`, `repeat`, `variant` (`"plain" | "disc" | "soft" | "solid" | "aura"`), `innerText`, `hover` (`"none" | "fill"`), `size`, `fontSize`, `tracking`, `speed`, `direction` (`"clockwise" | "counterclockwise"`), `radius`, `innerRing`, `reveal`, `delay`, and `color` (follows the variant), plus standard `div` props such as `className`.
- `fontSize` and `tracking` are relative to the ring, not pixels, so the same values look the same at any `size`.
- Keep `text` short. About 30 characters, separator included, fit one turn at the defaults, and anything past the end of the path is not drawn.
- With `hover="fill"`, give the centre its own `bg-primary` chip (`bg-primary-foreground text-primary` on `solid`) so it merges with the flood, and style it with `group-hover/ct:` classes. Keep colours still and move things instead (roll an icon out and in).
- `aura` lets a soft glow spill about 8px past `size`, so leave a little room around it. `solid` puts the ring text in `--primary-foreground`, so give its centre `bg-primary-foreground text-primary`.
- Pass `color="currentColor"` inside an anchor or `group` link so the ring inherits hover and focus ink colors.
- Accessible by default via an `sr-only` text copy and `prefers-reduced-motion` pause.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | Required | The words on the ring. |
| `separator` | `string` | `" · "` | Placed between repeats of `text`. |
| `repeat` | `number` | fill | How many times the text goes round. Unset, enough repeats to fill the circumference. |
| `variant` | `"plain" \| "disc" \| "soft" \| "solid" \| "aura"` | `"plain"` | What the ring sits on: nothing, a white disc, a gray well, a theme-colour disc or a white disc with a slow primary glow. |
| `innerText` | `string` | — | Words for a smaller second ring that turns the other way. |
| `size` | `number` | `128` | Outer size in pixels. |
| `speed` | `number` | `22` | Seconds per full turn; `0` holds still. |
| `direction` | `"clockwise" \| "counterclockwise"` | `"clockwise"` | Which way it turns. |
| `fontSize`, `tracking` | `number` | `9.5`, `0.18` | Ring text size (units of a 100-wide circle) and letter spacing (em). |
| `color` | `string` | by variant | Ring text colour: `var(--primary)` on `plain`, foreground on discs and aura, `--primary-foreground` on `solid`. `"currentColor"` follows the parent's text. |
| `radius` | `number` | `38` | Radius of the text path, out of 50. |
| `innerRing` | `boolean` | `false` | A hairline circle just inside the text. |
| `hover` | `"none" \| "fill"` | `"none"` | `"fill"` floods the badge from the centre on hover or focus; the ring text blurs over to the contrasting ink. |
| `reveal`, `delay` | `boolean`, `number` | `true`, `0` | Blur in on mount (ring first, centre just after), and milliseconds to wait first so several can stagger. |
| `children` | `ReactNode` | — | What sits in the middle. |

## Works with other components

- Pair `CircularText` with [Video Player](https://avaraui.com/docs/reactjs/video-player) for rotating video CTA badges, [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography) for kinetic headlines, and [Button](https://avaraui.com/docs/reactjs/button) for circular icon triggers.
- See it as the badge in the [Hero](https://avaraui.com/docs/reactjs/hero) collection's collage and fashion layouts.

## How do I make the ring inherit its parent link's hover color?

Pass `color="currentColor"` so the ring text takes the colour of the nearest text-colour ancestor, such as an anchor with `text-primary`. Change that ancestor's colour on hover or focus and the ring follows. The default on `plain`, `var(--primary)`, follows your theme preset but not the link's own hover state.

## How do I put a button or icon in the middle of CircularText?

Pass it as `children`. It is centred in the ring, and the SVG is `aria-hidden`, so a play button, logo or number there is what assistive tech reaches, along with one `sr-only` copy of `text`. To make the whole badge a link, wrap `CircularText` in an anchor.

## How do I control how often the text repeats around the ring?

Leave `repeat` unset and `CircularText` picks the whole number of copies of `text` plus `separator` closest to the circumference, estimated from `fontSize` and `tracking`, then adjusts the spacing so the line closes the circle. Pass `repeat` to force an exact count. `separator` defaults to ` · `, and `radius` (out of 50) moves the text path inward or outward.

## How do I resize CircularText and its lettering?

`size` sets the outer diameter in pixels, 128 by default. `fontSize` (9.5) and `tracking` (0.18 em) are measured against the 100-unit ring, so they scale with `size` and the lettering keeps its proportions. To fit more text, lower `fontSize` or `tracking`; raising `size` only scales the whole ring.

## How do I stop the ring from spinning?

Set `speed={0}` to render a static stamp, which removes the spin animation entirely. `speed` is the number of seconds per full turn, so larger values turn slower. Visitors who enable `prefers-reduced-motion` get a still ring automatically, whatever `speed` is, and `direction` sets which way it turns.

---

Live previews and every example: https://avaraui.com/docs/nextjs/circular-text
