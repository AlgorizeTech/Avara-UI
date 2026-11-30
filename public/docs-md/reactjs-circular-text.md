---
title: "Shadcn Circular Text"
description: "Rotating text on a circle, in six clean styles, with room in the middle for a mark, a play button or a link. Free shadcn/ui Circular Text component."
url: https://avaraui.com/docs/nextjs/circular-text
---

# Shadcn Circular Text

Rotating text on a circle, in six clean styles, with room in the middle for a mark, a play button or a link.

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

Plain, disc, soft, solid and glass surfaces, and a two-ring badge. The ring turns once every 20 seconds and holds still under prefers-reduced-motion.

```tsx
import { PlayIcon, ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import { CircularText } from "@/components/custom/blocks/CircularTextBlock";

export default function Badges() {
  return (
    <>
      {/* Bare ring: the colour is the theme's primary by default. */}
      <CircularText text="Learn about us through this video" size={144}>
        <button type="button" aria-label="Play video" className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
          <PlayIcon className="ml-0.5 size-4 fill-current" />
        </button>
      </CircularText>

      {/* On a soft white disc, wrapped in a link. */}
      <a href="/work" className="group rounded-full">
        <CircularText variant="disc" text="See the work" size={144}>
          <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-700 group-hover:scale-110">
            <ArrowUpRightIcon className="size-5" />
          </span>
        </CircularText>
      </a>

      {/* A second ring turning the other way. */}
      <CircularText variant="soft" text="Avara UI studio" innerText="Design · Build · Ship" size={144} />
    </>
  );
}
```

## About Shadcn Circular Text

**What it is.** **Shadcn Circular Text** (`CircularText`) sets text along a rotating SVG `textPath` circle around any centered `children` mark, play button, or icon link. `variant` picks what the ring sits on: `plain`, `disc`, `soft`, `solid` or `glass`.

**How it is built.** The ring is an SVG `textPath` that spins with a Tailwind `animate-[spin_...]` class, so the project needs Tailwind and nothing else: the item has no npm dependencies. Surfaces are lit by shadow and tone, never outlined, and the badge blurs in on mount. Short phrases repeat automatically around the ring with `separator`, screen readers read a single `sr-only` copy rather than individual characters, and rotation stops under `prefers-reduced-motion` (or when `speed={0}`).

**When to use it.** Use it for hero video badges, studio stamps, rotating CTA buttons, and editorial decorative seals.

## For AI agents

**When to use**

- Hero video badges, studio stamps
- Rotating CTA buttons, editorial decorative seals
- Frosted scroll cues over photos (`variant="glass"`)

**When not to use**

- A headline or paragraph of normal text: use [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography)
- A clickable call to action with its own states: use [Button](https://avaraui.com/docs/reactjs/button)

**Agent notes**

- `CircularText` is a named export (also the default) of `@/components/custom/blocks/CircularTextBlock`. It accepts `text`, `separator`, `repeat`, `variant` (`"plain" | "disc" | "soft" | "solid" | "glass"`), `innerText`, `size`, `fontSize`, `tracking`, `speed`, `direction` (`"clockwise" | "counterclockwise"`), `radius`, `innerRing`, `reveal`, `delay`, and `color` (follows the variant), plus standard `div` props such as `className`.
- `fontSize` and `tracking` are relative to the ring, not pixels, so the same values look the same at any `size`.
- Keep `text` short. About 30 characters, separator included, fit one turn at the defaults, and anything past the end of the path is not drawn.
- `glass` blurs what is behind it, so place it over a photo or gradient. `solid` puts the ring text in `--primary-foreground`, so give its centre `bg-primary-foreground text-primary`.
- Pass `color="currentColor"` inside an anchor or `group` link so the ring inherits hover and focus ink colors.
- Accessible by default via an `sr-only` text copy and `prefers-reduced-motion` pause.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | Required | The words on the ring. |
| `separator` | `string` | `" · "` | Placed between repeats of `text`. |
| `repeat` | `number` | fill | How many times the text goes round. Unset, enough repeats to fill the circumference. |
| `variant` | `"plain" \| "disc" \| "soft" \| "solid" \| "glass"` | `"plain"` | What the ring sits on: nothing, a white disc, a gray well, a theme-colour disc or frosted glass. |
| `innerText` | `string` | — | Words for a smaller second ring that turns the other way. |
| `size` | `number` | `128` | Outer size in pixels. |
| `speed` | `number` | `22` | Seconds per full turn; `0` holds still. |
| `direction` | `"clockwise" \| "counterclockwise"` | `"clockwise"` | Which way it turns. |
| `fontSize`, `tracking` | `number` | `9.5`, `0.18` | Ring text size (units of a 100-wide circle) and letter spacing (em). |
| `color` | `string` | by variant | Ring text colour: `var(--primary)` on `plain`, foreground on discs and glass, `--primary-foreground` on `solid`. `"currentColor"` follows the parent's text. |
| `radius` | `number` | `38` | Radius of the text path, out of 50. |
| `innerRing` | `boolean` | `false` | A hairline circle just inside the text. |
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

Leave `repeat` unset and `CircularText` fits as many copies of `text` plus `separator` as the circumference allows, estimated from `fontSize` and `tracking`. Pass `repeat` to force an exact count. `separator` defaults to ` · `, and `radius` (out of 50) moves the text path inward or outward.

## How do I resize CircularText and its lettering?

`size` sets the outer diameter in pixels, 128 by default. `fontSize` (9.5) and `tracking` (0.18 em) are measured against the 100-unit ring, so they scale with `size` and the lettering keeps its proportions. To fit more text, lower `fontSize` or `tracking`; raising `size` only scales the whole ring.

## How do I stop the ring from spinning?

Set `speed={0}` to render a static stamp, which removes the spin animation entirely. `speed` is the number of seconds per full turn, so larger values turn slower. Visitors who enable `prefers-reduced-motion` get a still ring automatically, whatever `speed` is, and `direction` sets which way it turns.

---

Live previews and every example: https://avaraui.com/docs/nextjs/circular-text
