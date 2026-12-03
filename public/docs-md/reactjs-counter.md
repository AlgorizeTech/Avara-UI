---
title: "Shadcn Counter"
description: "Four animated counters, each its own component: a scale picker, a countdown, a quantity stepper and circular progress. Free shadcn/ui Counter component."
url: https://avaraui.com/docs/nextjs/counter
---

# Shadcn Counter

Four animated counters on soft shadowed surfaces: a scale picker, a countdown, a quantity stepper and circular progress. Each is its own component with its own install command, so you add only the one you need.

The `slide` countdown is the same one the [Waitlist](https://avaraui.com/docs/reactjs/waitlist) launch panel uses.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/circular-progress.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/circular-progress
```

## Circular progress

An animated SVG ring that fills to the value while the figure counts up inside it.

- `value` is a percentage, clamped to 0–100 for the ring; `suffix` such as `"%"` sits beside the figure.

```tsx
import { CircularProgress } from "@/components/custom/blocks/CircularProgressBlock";

export default function StorageMeter() {
  return <CircularProgress label="Storage Used" value={78} suffix="%" />;
}
```

## About Shadcn Counter

**What it is.** **Shadcn Counter** is four separate components that share a look: `ScalePicker` (scroll, drag or arrow-key through a range), `Countdown` (a tray of cells or compact `slide` tiles), `QuantityStepper` (plus and minus in four layouts) and `CircularProgress` (an animated ring).

**How it is built.** Each one installs on its own and takes only the props it needs. They share a small theme helper (`counter-theme.ts`) and, for the rolling figure, `counter-roll.ts`, which install alongside. Icons come from the bundled `ui-animated-icons` component, so there is no extra npm dependency.

**When to use it.** Use `ScalePicker` for age or size pickers, `QuantityStepper` for cart quantities, `CircularProgress` for goal rings, and `Countdown` for product launch or event deadlines.

## For AI agents

**When to use**

- Age, size or value pickers (`scale-picker`), cart quantity controls (`quantity-stepper`)
- Goal progress rings (`circular-progress`), product launch or event countdowns (`countdown`)

**When not to use**

- A retro flip-board display: use [Split Flap](https://avaraui.com/docs/reactjs/split-flap)
- A plain linear progress bar: use [Progress](https://avaraui.com/docs/reactjs/progress)

**Agent notes**

- These are four registry items, not one: `scale-picker` (`ScalePicker`), `countdown` (`Countdown`), `quantity-stepper` (`QuantityStepper`) and `circular-progress` (`CircularProgress`). Install only the one the job needs.
- `ScalePicker` takes `min`, `max`, `initialValue`, `label` and `suffix`; one scroll gesture moves one notch.
- `Countdown` takes `targetDate` and `doneLabel`; `variant="slide"` is the tile design the Waitlist uses.
- `QuantityStepper` takes `variant` (`default`, `soft`, `vertical`, `card`) and clamps to `min` and `max`, disabling the buttons at each end.
- `ScalePicker` and `QuantityStepper` keep their count in internal state and expose it through `onChange(value)`; there is no controlled `value` prop.
- `CircularProgress` reads `value` as a percentage from 0 to 100.
- Every one takes `color`; use `color="inherit"` to take the surrounding text colour.

**Ask before you pick.** This page has 8 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 8 options as live previews: https://avaraui.com/view/counter

**When to use it.** Four animated counters, each its own component: a scale picker, a countdown, a quantity stepper or a circular progress ring. First find out which job it must do, then offer only the designs for that job.

**When to use something else:**

- [Counter Section](https://avaraui.com/docs/reactjs/counter-section): for a whole statistics section of several numbers rather than one counter.

**Gotchas:**

- Each job is its own item: `scale-picker`, `countdown`, `quantity-stepper` or `circular-progress`. Install only the one the variant names, and set `variant` where the index lists one.
- The user's job decides the group: a quantity control, a countdown, or a number that counts up. Do not offer a stepper for a countdown.
- A countdown's figures read `--` until the first tick so server and client paint the same.

### The 8 variants

1. **Scale picker** (`scale-picker`): A big figure over a scale: scroll down to raise it, up to lower it, or drag or use the arrow keys. Light and dark.
   - Live: https://avaraui.com/view/counter/scale-picker
   - Best for: picking an age, size, weight or any number in a range
   - Avoid if: you need a plus and minus control or a deadline
   - Traits: scroll or drag, needle on a scale, min and max, onChange
   - Install: `npx shadcn@latest add @avara-ui/scale-picker`
   - Docs: https://avaraui.com/docs/nextjs/counter#scale-picker
2. **Countdown** (`countdown`): Ticks down to a target date: a tray with one gray cell per unit under a pill with a clock. The default countdown.
   - Live: https://avaraui.com/view/counter/countdown
   - Best for: a sale, launch or event deadline
   - Avoid if: you are counting up or choosing a quantity
   - Traits: cell per unit, clock pill, target date or three days from mount
   - Install: `npx shadcn@latest add @avara-ui/countdown`
   - Docs: https://avaraui.com/docs/nextjs/counter#countdown-tray
3. **Slide countdown** (`slide-countdown`): A countdown in the sliding tile design.
   - Live: https://avaraui.com/view/counter/slide-countdown
   - Best for: a countdown that should feel like flipping tiles
   - Avoid if: you prefer the tray-of-cells look
   - Traits: tile design
   - Install: `npx shadcn@latest add @avara-ui/countdown`
   - Set these props: `{"variant":"slide"}`
   - Docs: https://avaraui.com/docs/nextjs/counter#slide-countdown
4. **Stepper** (`stepper`): A white pill with a gray minus and an accent plus; the figure rolls with a blur. `min` and `max` clamp the value.
   - Live: https://avaraui.com/view/counter/stepper
   - Best for: a quantity selector in a shop or cart
   - Avoid if: you need a countdown or a statistic
   - Traits: pill, plus and minus buttons, min and max, default stepper
   - Install: `npx shadcn@latest add @avara-ui/quantity-stepper`
   - Docs: https://avaraui.com/docs/nextjs/counter#stepper
5. **Soft stepper** (`soft-stepper`): A gray well holding white round buttons.
   - Live: https://avaraui.com/view/counter/soft-stepper
   - Best for: a gentle stepper inside a card or sidebar
   - Avoid if: it must stand out as the main call to action
   - Traits: gray well, low contrast
   - Install: `npx shadcn@latest add @avara-ui/quantity-stepper`
   - Set these props: `{"variant":"soft"}`
   - Docs: https://avaraui.com/docs/nextjs/counter#soft-stepper
6. **Card stepper** (`card-stepper`): A quantity card: a large figure, an `n of max` chip and a meter that fills with the count.
   - Live: https://avaraui.com/view/counter/card-stepper
   - Best for: seats, guests or units where the quantity is the main thing on the surface
   - Avoid if: it must fit inline in a cart row
   - Traits: large figure, meter, own surface
   - Install: `npx shadcn@latest add @avara-ui/quantity-stepper`
   - Set these props: `{"variant":"card"}`
   - Docs: https://avaraui.com/docs/nextjs/counter#card-stepper
7. **Vertical stepper** (`vertical-stepper`): The controls are stacked, for tight sidebars.
   - Live: https://avaraui.com/view/counter/vertical-stepper
   - Best for: a narrow column where a horizontal stepper will not fit
   - Avoid if: you have room for the usual horizontal control
   - Traits: stacked controls
   - Install: `npx shadcn@latest add @avara-ui/quantity-stepper`
   - Set these props: `{"variant":"vertical"}`
   - Docs: https://avaraui.com/docs/nextjs/counter#vertical-stepper
8. **Circular progress** (`circular`): The value drawn as an animated SVG ring instead of a number alone.
   - Live: https://avaraui.com/view/counter/circular
   - Best for: a goal or completion figure that reads well as a ring
   - Avoid if: you want a plain number
   - Traits: animated ring
   - Install: `npx shadcn@latest add @avara-ui/circular-progress`
   - Docs: https://avaraui.com/docs/nextjs/counter#circular-progress

## Props Reference

### ScalePicker

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min / max` | `number` | `0` / `100` | The ends of the scale. |
| `initialValue` | `number` | `50` | Where it starts, clamped into the range. |
| `label` | `string` | — | The caption above the figure. |
| `suffix` | `string` | — | The unit under the figure, e.g. `"years old"`. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| "inherit" \| string` | `"primary"` | A theme name or a valid hex code (e.g. `"#00FF00"`). `inherit` takes the surrounding text colour, for a counter inside a section that sets its own. |
| `onChange` | `(value: number) => void` | — | Fires with the new figure each time it changes. |

### Countdown

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "slide"` | `"default"` | `default` is a tray with one cell per unit under a clock pill; `slide` is compact tiles where only the figure that changed rolls. |
| `targetDate` | `Date \| string \| number` | `3 days from now` | When the timer reaches zero — a `Date`, an ISO string or a timestamp. |
| `label` | `string` | — | The caption above the figures. |
| `doneLabel` | `string` | `"Time's up"` | What the label becomes once the date has passed. Both variants drop their figures then. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| "inherit" \| string` | `"primary"` | A theme name or a valid hex code (e.g. `"#00FF00"`). `inherit` takes the surrounding text colour, for a counter inside a section that sets its own. |

### QuantityStepper

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "soft" \| "vertical" \| "card"` | `"default"` | `default` is a pill, `soft` a gray well, `vertical` stacks the controls and `card` adds an `n of max` chip and a meter. |
| `min / max` | `number` | `0` / `100` | Clamp the value; the buttons disable at each end. |
| `initialValue` | `number` | `1` | Where it starts; the count is internal from then on. |
| `label` | `string` | — | Captions the control. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| "inherit" \| string` | `"primary"` | A theme name or a valid hex code (e.g. `"#00FF00"`). `inherit` takes the surrounding text colour, for a counter inside a section that sets its own. |
| `onChange` | `(value: number) => void` | — | Fires with the new figure each time it changes. |

### CircularProgress

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `100` | A percentage, clamped to 0–100 for the ring. The figure counts up to it. |
| `suffix` | `string` | — | Shown beside the figure, e.g. `"%"`. |
| `label` | `string` | — | The caption under the ring. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| "inherit" \| string` | `"primary"` | A theme name or a valid hex code (e.g. `"#00FF00"`). `inherit` takes the surrounding text colour, for a counter inside a section that sets its own. |

## Works with other components

- Combine `Countdown` and `QuantityStepper` with [Split-Flap Display](https://avaraui.com/docs/reactjs/split-flap) for mechanical counters.
- Pair `CircularProgress` with [Progress](https://avaraui.com/docs/reactjs/progress) for linear goal bars and [Card](https://avaraui.com/docs/reactjs/card) for KPI metric tiles.
- Use the `slide` countdown in [Waitlist](https://avaraui.com/docs/reactjs/waitlist)-style launch panels, or see [Counter Section](https://avaraui.com/docs/reactjs/counter-section) for full-width stats layouts.

## Which counter do I install?

Each one is its own item: `scale-picker` for a scrollable range, `countdown` for a deadline, `quantity-stepper` for plus and minus, and `circular-progress` for a ring. Add the one you need; they do not depend on each other.

## How does the slide countdown avoid SSR hydration mismatches?

`Countdown` only reads the clock inside an effect, so every cell and tile renders `--` until the first client tick. Server HTML and the first client paint then match.

## What happens when the countdown reaches targetDate?

`doneLabel` (default `"Time's up"`) replaces `label`. The figures are removed and only that text remains. Pass `targetDate` as a `Date`, ISO string or timestamp; without it, the timer counts down three days from mount.

## How do I get the current value out of the stepper or scale picker?

Pass `onChange`. It fires with the new figure each time `QuantityStepper` or `ScalePicker` changes, so a cart or form can keep its own copy. The count itself is internal, starting at `initialValue`; there is no controlled `value` prop.

## How does the scale picker change its figure?

One scroll gesture moves it one notch, and a harder scroll steps one number at a time rather than jumping. Scrolling down raises the figure and scrolling up lowers it. Dragging the scale or pressing the arrow keys (`Home`, `End`, `PageUp` and `PageDown` too) does the same. Once it reaches `min` or `max`, the wheel scrolls the page again, so it never traps a visitor. It is a `role="slider"` and follows the theme, so it is dark in dark mode.

## Do the counters respect prefers-reduced-motion?

Mostly. The stepper, scale picker and countdown figures swap without the blur roll. The circular ring's fill animation does not check the preference. The countdown is a `role="timer"` with `aria-live="off"`, so screen readers are not told every second.

## How do I use CircularProgress and what range does it take?

Pass `value` and an optional `suffix` such as `"%"`. The ring is drawn from the value as a percentage, so it is clamped between 0 and 100 for the arc, and the centre shows the animated whole number. Use `color` to recolour the stroke.

---

Live previews and every example: https://avaraui.com/docs/nextjs/counter
