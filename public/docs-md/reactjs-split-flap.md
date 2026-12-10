---
title: "Shadcn Split-Flap Display"
description: "A split-flap (Solari board) display with 3D flipping cards, split creases, hinge notches and synthesised click sounds. Shadcn/ui with GSAP and Motion builds."
url: https://avaraui.com/docs/nextjs/split-flap
---

# Shadcn Split-Flap Display

A Solari-style split-flap display with 3D flips, split creases and synthesized click sounds.

Ships with **3 skins** of one board: soft, ivory and flip clock. Characters follow your theme's `--primary` colour, and `clock` turns the board into a live clock with seconds.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/split-flap.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/split-flap
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/split-flap-motion.json
```

### Soft

Borderless cards lit by shadow. Characters take your theme's primary colour.

- Set `variant="soft"` cards on your theme tokens, lit by shadow, no border.
- `color=primary | hex | preset` defaults to --primary; pass a hex or a preset name to override.

```tsx
import SplitFlap from "@/components/custom/split-flap";

export default function Board() {
  return (
    <SplitFlap
      variant="soft"
      messages={[
        "CALM SOFT PREMIUM",
        "LIT BY SHADOW",
        "YOUR THEME COLOR"
      ]}
      interval={3000}
    />
  );
}
```

### Ivory

Cream Solari board with the classic mechanical flip.

- Set `variant="ivory"` warm flap cards and a molded look.
- `sound=true | false` synthesizes flap clicks with Web Audio.

```tsx
import SplitFlap from "@/components/custom/split-flap";

export default function Board() {
  return (
    <SplitFlap
      variant="ivory"
      messages={[
        "SPLIT-FLAP",
        "RETRO MECHANICAL",
        "SOLARI BOARD",
        "VINTAGE CLOCK"
      ]}
      interval={3000}
    />
  );
}
```

### Flip clock

A live clock with seconds on large rounded dark cards. Only the digits that change turn.

- Set `clock=true` shows the local time as HH:MM:SS and ticks every second.

```tsx
import SplitFlap from "@/components/custom/split-flap";

export default function Board() {
  return (
    <SplitFlap
      variant="flip-clock"
      size="lg"
      clock
    />
  );
}
```

## About Shadcn Split-Flap Display

**What it is.** **Shadcn Split-Flap Display** (`SplitFlap`) is a retro-mechanical Solari board display component with 3D `rotateX` flap flips, split creases, hinge notches, and optional synthesized Web Audio click sound effects.

**How it is built.** `SplitFlap` cycles through `text` or `messages` at a configurable `interval` and animates each character tile independently with 3D perspective folds. Three `variant` skins restyle the same tiles from one lookup table, `clock` shows the live local time, and the characters take the `--primary` token unless you pass `color`. The GSAP build uses `gsap`, the Motion twin uses `motion`; both honour theme tokens and ship the shared `split-flap-shared` helper.

**When to use it.** Use it for hero arrival boards, live status tickers, event schedules, and tactile retro-modern landing page displays.

## For AI agents

**When to use**

- Hero arrival boards, live status tickers
- Event schedules, tactile retro-modern landing page displays

**When not to use**

- A smooth numeric counter or stepper: use [Counter](https://avaraui.com/docs/reactjs/counter)
- Typewriter-style headline text: use [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography)

**Agent notes**

- `SplitFlap` accepts `variant` (`"soft" | "ivory" | "flip-clock"`), `text`, `messages` (`string[]`), `clock`, `color`, `autoPlay`, `interval`, `sound`, and `size`.
- There are 3 variants. Ask the user which look they want; `soft` (the default) follows the shadcn theme tokens.
- `clock` ignores `text` and `messages` and shows `HH:MM:SS` in the visitor's local time.
- Characters use `var(--primary)` by default. Pass `color` (a hex, a preset name or any CSS colour) only to override it.
- Enable `sound={true}` to synthesize mechanical flap clicks using the Web Audio API with zero external audio assets.
- Keep `messages` concise so character tiles fit cleanly across mobile and desktop viewports.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/split-flap

**When to use it.** A split-flap (Solari board) display with 3D flipping cards, a horizontal crease and synthesised click sounds, in three skins: soft, ivory and flip clock. Characters follow the theme's --primary colour, and `clock` shows the live time.

**Gotchas:**

- All three are looks of the one `split-flap` item: install it once and set `variant` from the index.
- Characters use the `--primary` token unless `color` is passed.
- `clock` ignores `text` and `messages` and shows the visitor's local time as HH:MM:SS.
- The click sounds are synthesised with the Web Audio API, so no audio files are needed.

### The 3 variants

1. **Soft** (`soft`): Borderless cards on your theme tokens, lit by shadow. The default.
   - Live: https://avaraui.com/view/split-flap/soft
   - Best for: products that follow the Avara or shadcn theme
   - Avoid if: you want a strong retro feel
   - Traits: theme tokens, no border, soft shadow
   - Install: `npx shadcn@latest add @avara-ui/split-flap`
   - Set these props: `{"variant":"soft"}`
   - Docs: https://avaraui.com/docs/nextjs/split-flap#split-flap-soft
2. **Ivory, classic mechanical** (`ivory`): Warm off-white flap cards in a retro Solari style.
   - Live: https://avaraui.com/view/split-flap/ivory
   - Best for: a retro, travel or departures-board feel
   - Avoid if: your brand is clean and modern
   - Traits: warm off-white flaps, click sounds
   - Install: `npx shadcn@latest add @avara-ui/split-flap`
   - Set these props: `{"variant":"ivory"}`
   - Docs: https://avaraui.com/docs/nextjs/split-flap#split-flap-ivory
3. **Flip clock** (`flip-clock`): Large rounded dark cards. With `clock` it shows the live time with seconds.
   - Live: https://avaraui.com/view/split-flap/flip-clock
   - Best for: clocks, countdown-style numbers and big digits
   - Avoid if: long sentences
   - Traits: big rounded cards, dark tiles, live clock
   - Install: `npx shadcn@latest add @avara-ui/split-flap`
   - Set these props: `{"variant":"flip-clock"}`
   - Docs: https://avaraui.com/docs/nextjs/split-flap#split-flap-flip-clock

## Props Reference

### SplitFlap

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"soft" \| "ivory" \| "flip-clock"` | `"soft"` | Skin of the board: `soft` (default), `ivory` or `flip-clock`. |
| `clock` | `boolean` | `false` | Shows the local time as `HH:MM:SS` and turns only the digits that change each second. Ignores `text` and `messages`. |
| `messages` | `string[]` | `[]` | Array of text strings to cycle through with cascading flip transitions. |
| `text` | `string` | `undefined` | Direct string to display. Can also contain pipe-separated strings (e.g. `"HELLO \| WORLD"`) to cycle through automatically. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Dimension preset for the flap cards. |
| `columns` | `number` | `auto` | Total flap character slots. If omitted, automatically fits the longest message. |
| `autoPlay` | `boolean` | `true` | Whether to automatically cycle through messages at the specified interval. |
| `interval` | `number` | `3000` | Duration in milliseconds the message stays fully visible and stationary before flipping to the next message. |
| `sound` | `boolean` | `false` | Whether to play realistic mechanical split-flap click sounds via Web Audio API. Can also be toggled interactively in the toolbar. |
| `color` | `string` | `"primary"` | Character colour. `"primary"` follows your theme's `--primary` token. Also takes a preset (`"lavender"`, `"indigo"`, `"rose"`, `"emerald"`) or any CSS colour. |
| `speed` | `number` | `60` | Milliseconds per half-flip. Lower is faster. |

## Works with other components

Pair `SplitFlap` with [Counter](https://avaraui.com/docs/reactjs/counter) for numeric countdowns, [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography) for kinetic headlines, and [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel) for frosted dashboard headers.

## How do I build a Solari-style split-flap display in React?

Render `SplitFlap` and pass `text` or a `messages` array. It animates each character with a 3D `rotateX` flip and cascades the flips across the board. Pick `variant="soft"` for theme-token cards, `"ivory"` for the retro casing, or `"flip-clock"` for big rounded dark cards.

## How do I show a live clock?

Set `clock`, ideally with `variant="flip-clock"` and `size="lg"`. It shows the visitor's local time as `HH:MM:SS` and flips only the tiles whose digit changed. `text` and `messages` are ignored in this mode.

## How do I cycle through multiple phrases?

Pass an array of strings to `messages`, keep `autoPlay` on, and set the delay with `interval` in milliseconds. It defaults to `3000`. You can also give `text` pipe-separated strings such as `"HELLO | WORLD"` to cycle through them automatically.

## Does the Split-Flap sound effect require audio files?

No. With `sound={true}` it synthesizes mechanical flap clicks through the browser Web Audio API, so there is nothing to host or download. `sound` is `false` by default, and sound can also be toggled from the toolbar in the live demo.

## How do I control the number of character slots and the flip speed?

`columns` sets the number of flap slots. If you omit it, the board is exactly as wide as the longest message, with no spare tiles. `speed` is the milliseconds per half-flip (default `60`, lower is faster). `size` offers `"sm"`, `"md"` and `"lg"` flap cards.

## How do I change the character colour?

Characters follow your theme's `--primary` token by default, so the docs colour picker and every Themes preset restyle the board. Pass `color` with a hex, a preset name such as `"emerald"`, or `"var(--foreground)"` to override it.

## Does SplitFlap need an animation library?

The GSAP build uses `gsap` and the `split-flap-motion` twin uses `motion`; the shadcn CLI installs whichever you pick. The sound uses the Web Audio API with no library. There are no `next/*` imports, so it also runs in Vite projects.

---

Live previews and every example: https://avaraui.com/docs/nextjs/split-flap
