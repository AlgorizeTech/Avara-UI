---
title: "Shadcn Animated Typography"
description: "Shadcn Animated Typography. A highly accessible, semantic typography engine that supports all standard HTML text tags with advanced."
url: https://avaraui.com/docs/nextjs/animated-typography
---

# Shadcn Animated Typography

A highly accessible, semantic typography engine that supports all standard HTML text tags with advanced, staggered visual effects and deep layout controls.

Building animated text that scales responsively and doesn't break screen readers is tricky. Standard staggered character animations often result in screen readers spelling out words letter-by-letter. The three items here (`AnimatedTypographyBlock`, `RotatingText` and `TextEntrance`) automatically wrap your content in an `sr-only` tag for assistive technologies, while orchestrating the visual animations on hidden child spans.

It features a **Smart Sizing Engine**. You can maintain semantic SEO value (like rendering an `h1`) but visually override the size using either a Tailwind class (`3xl`) or a hardcoded CSS value (`24px`, `2rem`).

Previews replay every two seconds. Use the reload button in a preview's header to restart one.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/text-entrance.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/text-entrance
```

## Char Rise

Each letter fades up a few pixels in turn, spread over half a second.

- `effect="char-rise"` fades each letter up into place, one after another.

```tsx
import { TextEntrance } from "@/components/custom/blocks/TextEntranceBlock";

export default function CharRiseShowcase() {
  return (
    <div className="w-full min-h-[350px] relative z-10 overflow-hidden p-3 sm:p-6 md:p-10 flex flex-col justify-center items-center">
      <div className="w-full max-w-3xl flex flex-col gap-6 items-center text-center">
        <TextEntrance as="h3" effect="char-rise" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="h4" effect="char-rise" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="p" effect="char-rise" align="center" text="The quick brown fox jumps over the lazy dog." />
      </div>
    </div>
  );
}
```

## Wave

Each letter springs up from below, one after another.

- `effect="wave"` springs each letter up in a quick ripple.

```tsx
import { TextEntrance } from "@/components/custom/blocks/TextEntranceBlock";

export default function WaveShowcase() {
  return (
    <div className="w-full min-h-[350px] relative z-10 overflow-hidden p-3 sm:p-6 md:p-10 flex flex-col justify-center items-center">
      <div className="w-full max-w-3xl flex flex-col gap-6 items-center text-center">
        <TextEntrance as="h3" effect="wave" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="h4" effect="wave" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="p" effect="wave" align="center" text="The quick brown fox jumps over the lazy dog." />
      </div>
    </div>
  );
}
```

## Spin In

Each letter spins in from nothing.

- `effect="spin-in"` scales each letter up from 0 while it turns.

```tsx
import { TextEntrance } from "@/components/custom/blocks/TextEntranceBlock";

export default function SpinInShowcase() {
  return (
    <div className="w-full min-h-[350px] relative z-10 overflow-hidden p-3 sm:p-6 md:p-10 flex flex-col justify-center items-center">
      <div className="w-full max-w-3xl flex flex-col gap-6 items-center text-center">
        <TextEntrance as="h3" effect="spin-in" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="h4" effect="spin-in" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="p" effect="spin-in" align="center" text="The quick brown fox jumps over the lazy dog." />
      </div>
    </div>
  );
}
```

## Blur In Up

Each word rises out of a blur. Pass `renderWord` to change what a word renders as, keeping its entrance.

- `effect="blur-in-up"` lifts each word in out of a blur.

```tsx
import { TextEntrance } from "@/components/custom/blocks/TextEntranceBlock";

export default function BlurInUpShowcase() {
  return (
    <div className="w-full min-h-[350px] relative z-10 overflow-hidden p-3 sm:p-6 md:p-10 flex flex-col justify-center items-center">
      <div className="w-full max-w-3xl flex flex-col gap-6 items-center text-center">
        <TextEntrance as="h3" effect="blur-in-up" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="h4" effect="blur-in-up" align="center" text="The quick brown fox jumps over the lazy dog." />
        <TextEntrance as="p" effect="blur-in-up" align="center" text="The quick brown fox jumps over the lazy dog." />
      </div>
    </div>
  );
}
```

## About Shadcn Animated Typography

**What it is.** Three items, one per kind of motion. `AnimatedTypographyBlock` plays one of ten `variant` effects over the text: `matrix-scramble`, `color-reveal`, `wavy-float`, `3d-perspective-flip`, `elastic-spring`, `spotlight-reveal`, `split-stagger`, `underline-draw`, `blur-rise` and `color-wipe`. `RotatingText` cycles a `words` list inside a line with `letter-bounce`, `typewriter`, `word-flip` or `blur-swap`. `TextEntrance` brings letters or words in once with `char-rise`, `wave`, `spin-in` or `blur-in-up`. The old rotating and entrance `variant` values still work on `AnimatedTypographyBlock`, which forwards them, so installing it also installs the other two.

**How it is built.** Each renders the real tag you choose with `as`, puts a plain-text copy in an `sr-only` span, and marks the animated copy `aria-hidden`. Motion comes from CSS keyframes and a few timers, with no animation library. `size` sets the visual size separately from the tag, and the base styles keep the text on one line.

**When to use it.** Use it for hero headlines, rotating value propositions, callouts and section titles where the wording itself should move.

## For AI agents

**When to use**

- Hero headlines, rotating value propositions
- Interactive callouts, kinetic section titles

**When not to use**

- Text set along a rotating circle: use [Circular Text](https://avaraui.com/docs/reactjs/circular-text)

**Agent notes**

- Ask which kind of motion the user wants, then install only that item: `animated-typography` (ten per-text effects, `AnimatedTypographyBlock`, `variant`), `rotating-text` (`RotatingText` from `@/components/custom/blocks/RotatingTextBlock`, `effect`) or `text-entrance` (`TextEntrance` from `@/components/custom/blocks/TextEntranceBlock`, `effect`). `as` defaults to `"p"`; `variant` defaults to `"matrix-scramble"`, `effect` to `"letter-bounce"` and `"char-rise"`.
- `text` is what screen readers announce. For `RotatingText` pass the words in `words` and set `text` to the first word.
- `prefixPosition` is `"fixed"` or `"fluid"`. It defaults to `"fluid"` for `typewriter` and `"fixed"` for the others; use `"fixed"` when the text before the word must stay still.
- Do not pass `variant="typewriter"` to `AnimatedTypographyBlock` in new code: it works, but it is the deprecated route to `RotatingText`.
- `size` takes a Tailwind key such as `"3xl"` or a CSS length such as `"2rem"`. `color` takes `indigo`, `rose`, `emerald`, `zinc`, `primary` or a hex string; left out, the text uses the foreground color.
- `delay` is in milliseconds and `speed` multiplies the stagger and animation times. Set `play={false}` to hold the text at rest until it should start.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/animated-typography

**When to use it.** Headings and paragraphs whose wording moves: a per-text effect that plays once, words that rotate inside a line, or letters and words that enter one after another.

**Gotchas:**

- Each kind is its own item: `animated-typography` renders `AnimatedTypographyBlock` (`variant`), `rotating-text` renders `RotatingText` (`effect`, `words`) and `text-entrance` renders `TextEntrance` (`effect`). Install only the one the user picks.
- Passing `variant="typewriter"` or `variant="char-rise"` to `AnimatedTypographyBlock` still works but forwards to the other two items, which installing `animated-typography` also pulls in.
- `text` is what screen readers announce: for rotating words set it to the first word and pass the list in `words`.

### The 3 variants

1. **Per-text effects** (`text-effects`): One effect plays over the whole text: scramble, colour reveal, flip, spring, spotlight, underline, blur rise and more.
   - Live: https://avaraui.com/view/animated-typography/text-effects
   - Best for: a section title or callout that should draw the eye once; text that animates in as a whole line
   - Avoid if: a word in the middle of a line should change over time
   - Traits: ten effects, plays once, rich children for blur-rise and color-wipe
   - Install: `npx shadcn@latest add @avara-ui/animated-typography`
   - Set these props: `{"variant":"matrix-scramble"}`
   - Docs: https://avaraui.com/docs/nextjs/animated-typography#matrix-scramble-decryption
2. **Rotating words** (`rotating-text`): A list of words cycles inside a line, with the text before it fixed or following the word.
   - Live: https://avaraui.com/view/animated-typography/rotating-text
   - Best for: a value proposition such as "Build beautiful interfaces" where the last word changes
   - Avoid if: the text is a single fixed sentence
   - Traits: letter-bounce, typewriter, word-flip, blur-swap, words list, prefix fixed or fluid
   - Install: `npx shadcn@latest add @avara-ui/rotating-text`
   - Set these props: `{"effect":"letter-bounce"}`
   - Docs: https://avaraui.com/docs/nextjs/animated-typography#letter-bounce-word-rotator
3. **Letter and word entrances** (`text-entrance`): Each letter or word enters in turn from a small offset, a turn or a blur, once.
   - Live: https://avaraui.com/view/animated-typography/text-entrance
   - Best for: a headline that arrives letter by letter or word by word
   - Avoid if: the wording changes over time
   - Traits: char-rise, wave, spin-in, blur-in-up, per-token stagger, renderWord for blur-in-up
   - Install: `npx shadcn@latest add @avara-ui/text-entrance`
   - Set these props: `{"effect":"char-rise"}`
   - Docs: https://avaraui.com/docs/nextjs/animated-typography#char-rise

## Props Reference

### AnimatedTypographyBlock

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `AnimatedTypographyBlock` | `text` | `string` | — | The text content to render, and what screen readers announce. Staggered variants split this string to animate word-by-word or character-by-character. |
| `AnimatedTypographyBlock` | `as` | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "p" \| "span" \| "blockquote"` | `"p"` | The semantic HTML tag to render. |
| `AnimatedTypographyBlock` | `variant` | `"matrix-scramble" \| "color-reveal" \| "wavy-float" \| "3d-perspective-flip" \| "elastic-spring" \| "spotlight-reveal" \| "split-stagger" \| "underline-draw" \| "blur-rise" \| "color-wipe"` | `"matrix-scramble"` | The ten effects. The old rotating and entrance values (`letter-bounce`, `typewriter`, `word-flip`, `blur-swap`, `char-rise`, `wave`, `spin-in`, `blur-in-up`) still work here and forward to `RotatingText` and `TextEntrance`; use those items for them. |
| `AnimatedTypographyBlock` | `children` | `ReactNode` | — | Rich content for `blur-rise` and `color-wipe` in place of `text`, such as a heading with an `<em>` in it. |
| `AnimatedTypographyBlock` | `play` | `boolean` | `true` | `false` renders the text at rest; the animation starts when it turns `true`. For reveals that wait on scrolling into view. |
| `AnimatedTypographyBlock` | `bare` | `boolean` | `false` | Drops the block's own weight, size, colour, alignment and padding, so `className` and the parent set the type — for composing it into a section heading. |
| `AnimatedTypographyBlock` | `titlePrefix` / `titleSuffix` | `string` | — | Static text either side of the animated part, e.g. `titlePrefix="Build "` before a rotating word. |
| `AnimatedTypographyBlock` | `align` | `"left" \| "center" \| "right" \| "justify"` | `"left"` | Controls the CSS text alignment of the underlying container. |
| `AnimatedTypographyBlock` | `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| "default" \| (hex string)` | `"default"` | Text colour; `"default"` is the theme foreground, black in light mode and white in dark. Not applied when `bare` is set unless you pass it. |
| `AnimatedTypographyBlock` | `size` | `string` | Per tag | A Tailwind size key such as `"3xl"` (scaled down on small screens) or a CSS length such as `"2rem"`, which is clamped from 10px up to that value. |
| `AnimatedTypographyBlock` | `delay` | `number` | `0` | Base delay in milliseconds before the animation starts. |
| `AnimatedTypographyBlock` | `speed` | `number` | `1` | Multiplier for the stagger and animation times. Higher is slower. |

### RotatingText

Takes the same `as`, `text`, `titlePrefix`, `titleSuffix`, `color`, `align`, `size`, `delay`, `speed`, `bare` and `play` props as `AnimatedTypographyBlock`, plus these.

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `RotatingText` | `effect` | `"letter-bounce" \| "typewriter" \| "word-flip" \| "blur-swap"` | `"letter-bounce"` | How the words change. |
| `RotatingText` | `words` | `ReactNode[]` | `[text]` | The words the rotating variants cycle through. Plain strings animate letter by letter; other nodes move whole. `text` is still what screen readers announce, so set it to the first word. |
| `RotatingText` | `interval` | `number` | `2400` | Milliseconds each word stays on the rotating variants. The typewriter holds a finished word this long instead, `1800` by default. |
| `RotatingText` | `prefixPosition` | `"fixed" \| "fluid"` | `"fluid"` for typewriter, `"fixed"` otherwise | Whether the text before the rotating words holds still. `fixed` reserves the longest word's width; `fluid` follows the word on show, so a centred line re-centres as the word types, deletes or swaps. |
| `RotatingText` | `index` | `number` | — | Shows `words[index]` instead of stepping on a timer — for words kept in step with something else, like a carousel's slides. The typewriter keeps its own time. |

### TextEntrance

Takes the same shared props, plus these.

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `TextEntrance` | `effect` | `"char-rise" \| "wave" \| "spin-in" \| "blur-in-up"` | `"char-rise"` | How the text enters: per letter, or per word for `blur-in-up`. |
| `TextEntrance` | `renderWord` | `(word: string, index: number) => ReactNode` | — | What a word renders as on `blur-in-up`, keeping its entrance: a coloured span, say, or a word that changes later. |

## Works with other components

- [Circular Text](https://avaraui.com/docs/reactjs/circular-text) for text set around a rotating ring, such as a badge.
- [Hover Peek](https://avaraui.com/docs/reactjs/hover-peek) for interactive editorial statements, alongside a heading from `AnimatedTypographyBlock`.

## Does AnimatedTypographyBlock break screen readers?

No. It renders your text once in an `sr-only` span, including `titlePrefix` and `titleSuffix`, and wraps the animated copy in a span with `aria-hidden="true"`. Screen readers therefore hear the sentence, not individual letters. For rotating variants they hear `text`, so set it to the first word.

## How do I keep the `titlePrefix` from shifting during typewriter animations?

Pass `prefixPosition="fixed"` to `RotatingText`. The typewriter defaults to `"fluid"`, where the text before the word re-centres as letters are typed and deleted. With `"fixed"` the block reserves the width of the longest entry in `words`, so `titlePrefix` stays where it is for the whole cycle.

## How do I rotate through several words?

Use `RotatingText` with `effect="typewriter"`, `"letter-bounce"`, `"word-flip"` or `"blur-swap"` and pass `words`, for example `words={["Interfaces", "Components"]}` with `titlePrefix="Build "`. Each word stays `interval` ms (2400 by default, 1800 for the typewriter), or pass `index` to choose the word yourself.

## How do I change the size of AnimatedTypographyBlock without changing the heading tag?

Pass `size` and keep `as="h1"`. A Tailwind key such as `"3xl"` maps to a responsive text class, and any other value, such as `"2rem"` or `"24px"`, becomes a clamped font size that shrinks on small screens. The tag, and so the heading outline, does not change.

## How do I start an AnimatedTypographyBlock animation when it scrolls into view?

Control `play` yourself. While `play` is `false` the text renders at rest, and the animation starts the moment it becomes `true`. Set it from an IntersectionObserver or your own in-view hook, since the block does not watch scrolling on its own.

## Does AnimatedTypographyBlock respect reduced motion?

Mostly. A `prefers-reduced-motion: reduce` rule cuts the CSS animations to near zero duration in all three items, and the typewriter types and deletes whole words at once. `matrix-scramble` runs on a timer, so the media rule does not cover it; pass `play={false}` for people who prefer less motion.

---

Live previews and every example: https://avaraui.com/docs/nextjs/animated-typography
