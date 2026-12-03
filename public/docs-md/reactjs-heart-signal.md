---
title: "Shadcn Heart Signal"
description: "A heart-rate readout in two designs: a vitals card with a live ECG trace and a compact strip that opens into it. Free shadcn/ui Heart Signal component."
url: https://avaraui.com/docs/nextjs/heart-signal
---

# Shadcn Heart Signal

Heart-rate readouts: a vitals monitor with a live ECG trace, and a compact strip that opens into it.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/heart-signal.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/heart-signal
```

## Vitals monitor

A live reading, its zone, a scrolling ECG trace and the min, average and max so far.

- `bpm` is the rate shown; the reading drifts a few beats around it unless `live={false}`.
- `showStats` toggles the min, average and max wells.

```tsx
import { HeartSignal } from "@/components/custom/blocks/HeartSignalBlock";

export default function Vitals() {
  return <HeartSignal variant="monitor" bpm={72} label="Heart rate" />;
}
```

## Compact strip

The reading and a short trace in one pill. Press it and the same surface grows into the vitals monitor.

- `variant="strip"` for a one-line status that opens on press.

```tsx
import { HeartSignal } from "@/components/custom/blocks/HeartSignalBlock";

export default function Vitals() {
  return <HeartSignal variant="strip" bpm={72} />;
}
```

## About Shadcn Heart Signal

**What it is.** `HeartSignal` shows a heart rate two ways: a vitals card with a live ECG trace, and a compact strip that grows into that card when pressed. It animates the `bpm` you pass and drifts a few beats around it; it does not read a sensor.

**How it is built.** The trace is a canvas drawn with `requestAnimationFrame` that pauses off screen and draws still under reduced motion. The heart beats in time with the Web Animations API, and the figure and zone blur between values. It follows your theme's `--primary`, so the Themes page restyles it.

**When to use it.** Health and fitness dashboards, vital-sign cards, wearable previews, status headers.

## For AI agents

**When to use**

- A vitals card, pulse tile or compact heart-rate pill in a health or fitness UI

**When not to use**

- Time-series history: use [Chart](https://avaraui.com/docs/reactjs/chart)
- A plain live status badge: use [Live Pulse Pill](https://avaraui.com/docs/reactjs/live-pulse-pill)

**Agent notes**

- Named export: `import { HeartSignal } from "@/components/custom/blocks/HeartSignalBlock"`
- `bpm` is a number you supply, not a measured value. Feed it your sensor's latest reading; set `live={false}` to stop the drift
- `monitor` sizes to its container (up to `max-w-md`); `strip` is a fixed-width pill that widens to the same size when opened
- Honours `prefers-reduced-motion`: the trace is drawn still and nothing beats

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/heart-signal

**When to use it.** A heart-rate readout in two designs: a vitals card with a live ECG trace and a compact strip that opens into it. It animates the bpm you pass; it does not read a sensor.

**When to use something else:**

- [Chart](https://avaraui.com/docs/reactjs/chart): you need real history over time rather than a live-looking readout.
- [Live Pulse Pill](https://avaraui.com/docs/reactjs/live-pulse-pill): you only need a small live status badge.

**Gotchas:**

- Both are looks of the one `heart-signal` item: install it once and set `variant` from the index.
- `bpm` is a number you supply, not a measured value.

### The 2 variants

1. **Vitals monitor** (`monitor`): A card with the reading, its zone, a scrolling ECG trace and min, average and max wells.
   - Live: https://avaraui.com/view/heart-signal/monitor
   - Best for: a health or fitness dashboard
   - Avoid if: you need a one-line status
   - Traits: ECG trace, live drift, min avg max, zone chip
   - Install: `npx shadcn@latest add @avara-ui/heart-signal`
   - Set these props: `{"variant":"monitor"}`
   - Docs: https://avaraui.com/docs/nextjs/heart-signal#vitals-monitor
2. **Compact strip** (`strip`): The reading and a short ECG trace in one pill that grows into the vitals card when pressed.
   - Live: https://avaraui.com/view/heart-signal/strip
   - Best for: a header or a watch face
   - Avoid if: you always want the full card showing
   - Traits: one pill, expands on press, mini trace
   - Install: `npx shadcn@latest add @avara-ui/heart-signal`
   - Set these props: `{"variant":"strip"}`
   - Docs: https://avaraui.com/docs/nextjs/heart-signal#compact-strip

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `HeartSignal` | `variant` | `<code>"monitor" \| "strip"` | `"monitor"` | The design. |
| `HeartSignal` | `bpm` | `number` | `72` | The rate shown and animated. |
| `HeartSignal` | `label` | `string` | `"Heart rate"` | Heading of the card, and of the opened strip. |
| `HeartSignal` | `live` | `boolean` | `true` | Lets the reading drift a few beats around `bpm`. |
| `HeartSignal` | `showStats` | `boolean` | `true` | The min, average and max wells. |
| `HeartSignal` | `className` | `string` | - | Merged onto the root. Other `div` attributes are passed through. |

## Works with other components

- Place `HeartSignal` in a [Card](https://avaraui.com/docs/reactjs/card) or beside [Counter](https://avaraui.com/docs/reactjs/counter) metric tiles.
- Pair the `strip` with [Live Pulse Pill](https://avaraui.com/docs/reactjs/live-pulse-pill) for a monitoring header.
- Use [Chart](https://avaraui.com/docs/reactjs/chart) for the history a live trace cannot show.

## Does HeartSignal read real heart-rate data?

No. It draws a synthetic trace from the `bpm` you pass. To show live readings, feed it your sensor's latest value as `bpm`. It is a visual, not a medical instrument.

## How do I change the beat rate?

Change `bpm`. The trace speed and the beat of the heart both follow it, and the zone (Resting, Light, Elevated, Peak) updates with the figure.

## How do I stop the reading from drifting?

Pass `live={false}`. The figure then stays at `bpm`, and the min, average and max wells hold the same value.

## How do I change the HeartSignal colour?

It uses your theme's `--primary` for the trace and the heart, so change the theme or the colour picker above rather than passing a colour.

## Does HeartSignal respect reduced motion?

Yes. The trace is drawn as a still strip, the heart does not beat, the live dot stops pinging.

---

Live previews and every example: https://avaraui.com/docs/nextjs/heart-signal
