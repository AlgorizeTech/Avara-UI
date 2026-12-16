---
title: "Shadcn Button"
description: "An animated button with a glowing line that runs around its border, a click ripple, loading states and colours that follow your theme. Free shadcn/ui component."
url: https://avaraui.com/docs/nextjs/button
---

# Shadcn Button

An animated Button component with a spinning conic-gradient border, click ripple physics, 3D press, loading states, and theme-synced variants.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/animated-border-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/animated-border-button
```

## Animated Border Button: six border effects

One button, six borders: a spinning beam, a travelling beam, a chasing light, a laser line, an expanding ring and a radar ping.

- Effect `effect="spin-border" | "border-beam" | "border-chase" | "laser-border" | "border-expand" | "radar-ping"` picks the border animation; "spin-border" is the default look of `Button` itself.

```tsx
import AnimatedBorderButton from "@/components/custom/blocks/AnimatedBorderButtonBlock";
import {
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
} from "@/components/custom/ui/animated-icons";

export default function AnimatedBorderButtonDemo() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <AnimatedBorderButton effect="spin-border" iconRight={<ArrowRightIcon />}>
          Spinning Border
        </AnimatedBorderButton>
        <AnimatedBorderButton effect="border-beam" iconRight={<DownloadIcon />}>
          Border Beam
        </AnimatedBorderButton>
        <AnimatedBorderButton effect="border-chase" iconRight={<ArrowRightIcon />}>
          Border Chase
        </AnimatedBorderButton>
        <AnimatedBorderButton effect="laser-border" iconRight={<ArrowRightIcon />}>
          Laser Border
        </AnimatedBorderButton>
        <AnimatedBorderButton effect="border-expand" iconRight={<CheckIcon />}>
          Border Expand
        </AnimatedBorderButton>
        <AnimatedBorderButton effect="radar-ping" iconRight={<DownloadIcon />}>
          Radar Ping
        </AnimatedBorderButton>
      </div>
    </div>
  );
}
```

## About Shadcn Button

**What it is.** A versatile `Button` component with 20+ visual and motion variants — including a 4-side conic-gradient glowing outline, 3D raised press, sliding icons, vertical text roll, `shards-control` parameter tiles, and auth/glass surfaces. Every button is a pill and is black and white by default.

**How it is built.** Engineered with Tailwind CSS, CSS custom properties (`--btn-primary`, `--btn-primary-foreground`), and GPU-friendly transforms. Continuous animations such as `slide-icon-loop` and `shards-control` effects automatically respect `prefers-reduced-motion`.

**When to use it.** Use `Button` for standard triggers, CTAs, social sign-in buttons, icon-only toolbar actions, and interactive parameter tiles. For async progress, slide-to-confirm, or hold-to-confirm workflows, use [Action Button](https://avaraui.com/docs/reactjs/action-buttons).

**Features.**

- **4-Side Animated Glowing Border**: Conic-gradient spinning line that continuously sweeps around the 4 edges of the button matching Form Engine submitting buttons.
- **Interactive Sliding Icon Physics**: `variant="slide-icon"` provides a rounded background icon on the right that slides out to the right on hover, while a new rounded icon slides in smoothly from the left.
- **Looping Icon Motion**: `variant="slide-icon-loop"` keeps the same rounded icon on the right, but the arrow continuously exits to the right and re-enters from the left inside the circle, without any hover.
- **3D Press**: `variant="3d"` stacks a raised primary face over a darkened edge and a soft ground shadow. Hover lowers the face a step; pressing seats it on the edge, so the click reads as a real push.
- **Vertical Text Roll Animation**: `variant="slide-text"` moves the button text smoothly upwards on hover while another text label rolls up smoothly into position from below.
- **Ripple Click Physics**: Interactive radial ripple expansion on mouse click.

## For AI agents

**When to use**

- Standard actions, form submits, icon-only buttons, and social login triggers
- Animated hover/press buttons (`variant="outline"`, `"3d"`, `"slide-icon"`, `"slide-text"`) or parameter tiles (`variant="shards-control"`)

**When not to use**

- Async progress, slide-to-confirm, or hold-to-confirm buttons — use [Action Button](https://avaraui.com/docs/reactjs/action-buttons)
- One-click clipboard copy with copied confirmation — use [Copy Button](https://avaraui.com/docs/reactjs/copy-button)
- Binary pressed/unpressed state controls — use [Toggle](https://avaraui.com/docs/reactjs/toggle)

**Agent notes**

- Default export: `import Button from "@/components/custom/blocks/Button"`
- Pass `loading` for the built-in spinner and disabled state; omit `children` and pass `iconLeft` for an icon-only square button
- `shards-control` is its own item: `import ShardsControl from "@/components/custom/blocks/ShardsControlBlock"`, with `controlType="color" | "select" | "slider" | "toggle"` and `effect="sparkle" | "orbit" | "beacon" | "shimmer"`. `<Button variant="shards-control">` still works but is deprecated.
- `slide-button` is its own item: `import SlideButton from "@/components/custom/blocks/SlideButtonBlock"`, with `effect="icon" | "icon-loop" | "bg" | "bg-top" | "bg-bottom" | "bg-right" | "text" | "text-down" | "text-bounce"`. `<Button variant="slide-icon">` and the other `slide-*` values still work but are deprecated.
- `icon-button` is its own item: `import IconButton from "@/components/custom/blocks/IconButtonBlock"`, with `effect=\"expand\" | \"rotate\" | \"bounce\" | \"spin\"`. `<Button variant="expand-icon">`, `"icon-rotate"`, `"icon-bounce"` and `"icon-spin"` still work but are deprecated.
- `animated-border-button` is its own item: `import AnimatedBorderButton from "@/components/custom/blocks/AnimatedBorderButtonBlock"`, with `effect=\"spin-border\" | \"border-beam\" | \"border-chase\" | \"laser-border\" | \"border-expand\" | \"radar-ping\"`. `<Button variant="outline">`, `"spin-border"`, `"border-beam"`, `"border-chase"`, `"laser-border"`, `"border-expand"` and `"radar-ping"` still work but are deprecated.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/button

**When to use it.** Pill buttons for triggers and calls to action, and a parameter tile for settings panels.

**When to use something else:**

- [Action Button](https://avaraui.com/docs/reactjs/action-buttons): for an async action with pending, done and failed states, or a confirm gesture.
- [Copy Button](https://avaraui.com/docs/reactjs/copy-button): for one-click clipboard copy with a copied confirmation.

**Gotchas:**

- `slide-button` is its own item with an `effect` prop. `<Button variant="slide-icon">` and the other `slide-*` values still work but are deprecated.
- `icon-button` is its own item with an `effect` prop. `<Button variant="expand-icon">` and the other icon values still work but are deprecated.
- `animated-border-button` is its own item with an `effect` prop. `<Button variant="outline">` and the other border values still work but are deprecated.
- The `shards-control` tile is its own item (`ShardsControl`). `<Button variant="shards-control">` still works but is deprecated.
- Every button is a pill and is black and white by default; pass `color` for an accent.

### The 5 variants

1. **Button** (`button`): A pill button with surfaces and animated looks picked by `variant`, a loading state and icon slots.
   - Live: https://avaraui.com/view/button/button
   - Best for: triggers, calls to action, social sign-in and icon-only toolbar actions
   - Avoid if: you need a settings tile with a slider, select, toggle or colour picker
   - Traits: variant prop, loading state, icon slots, click ripple
   - Install: `npx shadcn@latest add @avara-ui/button`
   - Docs: https://avaraui.com/docs/nextjs/button#4-side-spinning-glowing-line-animated-button
2. **Slide button** (`slide-button`): A pill that slides its icon, a background wipe from any side, or its label on hover.
   - Live: https://avaraui.com/view/button/slide-button
   - Best for: calls to action that should move when pointed at
   - Avoid if: you want a still button or an animated border
   - Traits: nine slides, effect prop, loading state, icon slots
   - Install: `npx shadcn@latest add @avara-ui/slide-button`
   - Docs: https://avaraui.com/docs/nextjs/button#slide-button-icon-background-and-text
3. **Icon button** (`icon-button`): A pill whose icon grows to fill the button, rotates, bounces or spins on hover.
   - Live: https://avaraui.com/view/button/icon-button
   - Best for: actions where the icon carries the meaning
   - Avoid if: the button has no icon, or you want the label to move
   - Traits: four icon motions, effect prop, loading state
   - Install: `npx shadcn@latest add @avara-ui/icon-button`
   - Docs: https://avaraui.com/docs/nextjs/button#icon-button-expand-rotate-bounce-and-spin
4. **Animated border button** (`animated-border-button`): A pill with a spinning, travelling, chasing, laser, expanding or pinging border.
   - Live: https://avaraui.com/view/button/animated-border-button
   - Best for: the one call to action that should draw the eye
   - Avoid if: you want a still button or a hover fill
   - Traits: six border effects, effect prop, loading state
   - Install: `npx shadcn@latest add @avara-ui/animated-border-button`
   - Docs: https://avaraui.com/docs/nextjs/button#animated-border-button-six-border-effects
5. **Control tile** (`shards-control`): A white, shadowed tile for a colour picker, select, slider or toggle, with a sparkle, orbit, beacon or shimmer effect.
   - Live: https://avaraui.com/view/button/shards-control
   - Best for: settings and configurator panels
   - Avoid if: you want a plain clickable button
   - Traits: four control types, landing effects, own state
   - Install: `npx shadcn@latest add @avara-ui/shards-control`
   - Docs: https://avaraui.com/docs/nextjs/button#parameter-control-panel-tiles

## Props Reference

### Button

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"outline" \| "default" \| "secondary" \| "destructive" \| "ghost" \| "link" \| "slide-icon" \| "slide-icon-loop" \| "slide-text" \| "3d" \| "shards-control" \| "auth-social" \| "glass-social" \| "liquid-glass-primary" \| "liquid-glass-social" \| "scenic-primary" \| "scenic-secondary" \| "scenic-option" \| "ribbon-primary" \| "ribbon-social" \| ...` | `"outline"` | Choose between 4-side border glow, sliding/looping icon, vertical text roll, raised 3D press, parameter control tiles, Auth &amp; Glass surfaces (`"auth-social"`, `"glass-social"`, `"liquid-glass-primary"`, `"liquid-glass-social"`, `"scenic-primary"`, `"scenic-secondary"`, `"scenic-option"`, `"ribbon-primary"`, `"ribbon-social"`). |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | Controls the padding and height of the button. |
| `loading` | `boolean` | `false` | If true, replaces the leading icon with a spinner and disables user interaction. |
| `iconLeft` | `React.ReactNode` | `undefined` | Renders an icon or element to the left of the text. |
| `iconRight` | `React.ReactNode` | `undefined` | Renders an icon or element to the right of the text. |
| `showArrow` | `boolean` | `false` | If true, automatically displays an interactive trailing arrow icon (`ArrowRightIcon`) without needing to supply `iconRight`. |

### ShardsControl

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `controlType` | `"color" \| "select" \| "slider" \| "toggle"` | `"select"` | Which control the tile is: a colour picker, a select dropdown, a range slider or a toggle switch. |
| `label` · `value` · `options` | `string \| number \| string[]` | `—` | Label title, active value and option choices of the tile. |
| `effect` | `"none" \| "sparkle" \| "orbit" \| "beacon" \| "shimmer"` | `undefined` | Effect a control tile plays when a slider reaches full, a toggle switches on, or a select / colour pick changes. `sparkle` is a floor glow with twinkling specks, `orbit` runs two beams around the edge, `beacon` pings rings outward, `shimmer` wipes a bright band across. Unset keeps the built-in feedback (slider beacon at full, colour burst); `"none"` turns all of it off. |
| `effectMode` | `"once" \| "continuous"` | `"once"` | `once` plays a single time per change; `continuous` loops while the tile is active. |
| `effectActive` | `boolean` | `—` | Forces a `continuous` effect on or off. By default it runs while the slider is full, the toggle is on, or once a select / colour tile has been picked. |
| `checked` · `colorHex` · `min` · `max` · `step` | `boolean \| string \| number` | `false` · `"#896abd"` · `0` · `10` · `0.1` | The toggle state, the picker colour and the slider range. Report changes with `onCheckedChange`, `onColorChange` and `onValueChange`. |

### SlideButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `effect` | `"icon" \| "icon-loop" \| "bg" \| "bg-top" \| "bg-bottom" \| "bg-right" \| "text" \| "text-down" \| "text-bounce"` | `"icon"` | What slides on hover: the icon, a background fill from one side, or the label. |
| `size · loading · iconLeft · iconRight · color` | `as on Button` | `—` | Work exactly as they do on `Button`. |

### IconButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `effect` | `"expand" \| "rotate" \| "bounce" \| "spin"` | `"expand"` | What the icon does on hover: fill the button from its centre, rotate, bounce or spin. |
| `size · loading · iconLeft · iconRight · color` | `as on Button` | `—` | Work exactly as they do on `Button`. |

### AnimatedBorderButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `effect` | `"spin-border" \| "border-beam" \| "border-chase" \| "laser-border" \| "border-expand" \| "radar-ping"` | `"spin-border"` | The border animation: a spinning conic beam, a travelling beam, a chasing light, a laser line, an expanding ring or a radar ping. |
| `size · loading · iconLeft · iconRight · color` | `as on Button` | `—` | Work exactly as they do on `Button`. |

## Works with other components

- Pair `Button` as the trigger inside [Dialog](https://avaraui.com/docs/reactjs/dialog), [Popover](https://avaraui.com/docs/reactjs/popover), or [Drawer](https://avaraui.com/docs/reactjs/drawer).
- Use `variant="auth-social"` or `"glass-social"` inside [Auth Forms](https://avaraui.com/docs/reactjs/auth-forms).

## How do I create an icon-only Button?

Pass your icon via `iconLeft` (or `iconRight`) and omit `children`. When no text children are provided, `Button` automatically collapses into a square icon target.

## How do the shards-control parameter tiles work?

Install `shards-control` and render `<ShardsControl />` with a `controlType` (`"color"`, `"select"`, `"slider"`, or `"toggle"`). You can attach an interactive completion animation with `effect` (`"sparkle"`, `"orbit"`, `"beacon"`, or `"shimmer"`) and control whether it plays once or loops via `effectMode`.

## How do I choose what a SlideButton slides?

Install `slide-button` and set `effect`: `icon` and `icon-loop` move the icon, `bg`, `bg-top`, `bg-bottom` and `bg-right` wipe the background in from a side, and `text`, `text-down` and `text-bounce` roll the label. Each effect keeps its own hover motion; `icon-loop` runs without hover and holds still under reduced motion.

## How do I pick the icon motion on an IconButton?

Install `icon-button` and set `effect`: `expand` grows a circle from the icon until it fills the button, `rotate` turns the icon, `bounce` hops it and `spin` loops a full turn. Pass the icon with `iconLeft` or `iconRight`.

## How do I pick the border animation?

Install `animated-border-button` and set `effect`: `spin-border` turns a conic beam under the frame, `border-beam` sends a light around it, `laser-border` and `border-chase` draw a travelling line, `border-expand` grows a ring on hover and `radar-ping` pulses outward. All of them sit on the same white pill.

## Does Button respect reduced-motion preferences?

Yes. Continuous animations like `variant="slide-icon-loop"` and `shards-control` effects automatically pause or skip motion when `prefers-reduced-motion: reduce` is enabled.

## Is Button accessible?

Yes. It renders a native `<button>` and forwards its ref, so keyboard activation, focus and form submission work as usual. While `loading` is true it is disabled, and decorative layers such as the glowing border and ripples are hidden from assistive technology. Give icon-only buttons an `aria-label`.

## Does Button need extra dependencies, and does it work without Next.js?

No extra packages. It needs only React and the `cn` helper, with no `next/*` imports and no animation library, so it runs in Next.js, Vite and any other React app.

## How do I change the Button colour?

Pass `color` with a named preset such as `"indigo"` or `"rose"`, or any hex value. Leave it unset and the button follows your theme's `--primary`.

## How is Button different from Action Button?

Button is the general-purpose trigger with 20+ visual variants. [Action Button](https://avaraui.com/docs/reactjs/action-buttons) wraps an async `action` with pending, success and failed states, plus slide-to-confirm and hold-to-confirm gestures. Use Button for plain triggers and Action Button when the click starts something slow or hard to undo.

---

Live previews and every example: https://avaraui.com/docs/nextjs/button
