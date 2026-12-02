---
title: "Shadcn Color Picker"
description: "Shadcn Color Picker. A short pill that blurs open into a colour picker: a studio with area, hue and opacity sliders."
url: https://avaraui.com/docs/nextjs/color-picker
---

# Shadcn Color Picker

A pill that blurs open into a full colour picker, in three styles: studio, palette and gradient.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/color-picker.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/color-picker
```

## Studio

A saturation and brightness area, hue and opacity sliders, a typed value you can copy, presets and the colours you used last.

- Use `variant="studio"` for the full picker. It is the default.

```tsx
import { ColorPicker } from "@/components/custom/color-picker";
import { useState } from "react";

export default function BrandColor() {
  const [color, setColor] = useState("#8b5cf6");

  return <ColorPicker label="Brand color" value={color} onChange={setColor} />;
}
```

## Palette

A grid of eight hue families in five tones, plus a neutral column, with a field for an exact value.

- Use `variant="palette"` when people should pick a good colour fast, not mix one.

```tsx
import { ColorPicker } from "@/components/custom/color-picker";
import { useState } from "react";

export default function TagColor() {
  const [color, setColor] = useState("#3b82f6");

  return <ColorPicker variant="palette" label="Tag color" value={color} onChange={setColor} />;
}
```

## Gradient

Drag stops along a bar, edit each one with the same area and hue slider, then copy the CSS.

- Use `variant="gradient"` for a two to four stop gradient. onChange receives the CSS string.

```tsx
import { ColorPicker } from "@/components/custom/color-picker";
import { useState } from "react";

export default function Backdrop() {
  const [css, setCss] = useState("linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)");

  return (
    <>
      <div className="h-24 rounded-2xl" style={{ background: css }} />
      <ColorPicker variant="gradient" label="Backdrop" value={css} onChange={setCss} />
    </>
  );
}
```

## About Shadcn Color Picker

**What it is.** `ColorPicker` rests as a short pill with a swatch and the current value. A click grows the same surface into the picker while its parts blur in one after another, and a second click, Escape or a press outside folds it back. It does not float over the page: it takes up space, so the content below makes room.

**How it is built.** The surface grows on `grid-template-rows` and the parts blur in with CSS, so no animation library ships with it. The colour is held as hue, saturation, brightness and opacity, so dragging through grey or black never loses the hue. The only npm dependency is the shipped `ui-animated-icons` set, alongside the shadcn `utils` item and `@/lib/animate`.

**When to use it.** Use it for a brand or theme colour in a settings panel, a tag or label colour, or a gradient for a backdrop.

**Features.**

- **Three styles:** `studio`, `palette` and `gradient`, set with `variant`.
- **Format switch:** HEX, RGB and HSL change what is shown and copied. `format` sets what `onChange` receives.
- **Typed input:** accepts HEX (3, 4, 6 or 8 digits), `rgb()` and `hsl()`, and turns red while the text is not a colour.
- **Opacity:** the value gains an alpha channel once opacity drops below 100%.
- **Recent colours:** the studio keeps the last eight colours you settled on, newest first.
- **Eyedropper:** samples any colour on screen where the browser has one.
- **Keyboard:** the area and every slider move with the arrow keys, 10 times faster with Shift.

## For AI agents

**When to use**

- A single colour field that should stay small until used (`variant="studio"` or `"palette"`)
- A CSS gradient editor with two to four stops (`variant="gradient"`)

**When not to use**

- A choice from a short fixed set of colours that never changes. Use a [Radio Button](https://avaraui.com/docs/reactjs/radio-button) group with swatches.
- Light and dark theme switching. Use [Theme Switcher](https://avaraui.com/docs/reactjs/theme-switcher).

**Agent notes**

- Named export: `import { ColorPicker } from "@/components/custom/color-picker"`.
- `value` and `onChange` are strings. In `studio` and `palette` they are colours in `format` (`#rrggbb`, or `#rrggbbaa` below full opacity). In `gradient` they are a CSS gradient such as `linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)`. Only `#hex` stops are read back from a gradient `value`.
- The HEX / RGB / HSL switch is display and copy only. It never changes what `onChange` receives.
- `swatches`, `showAlpha` apply to `studio` only. `showEyeDropper` applies to `studio` and `palette`. `format` has no effect on `gradient`.
- It opens in the page flow and is not a popover. To float it, put it inside a [Popover](https://avaraui.com/docs/reactjs/popover).
- Pass a stable `onChange` (a state setter or a `useCallback`).

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/color-picker

**When to use it.** A colour field that stays a short pill until it is used, then blurs open in place. Three styles: a full studio, a tone palette and a CSS gradient editor.

**When to use something else:**

- [Popover](https://avaraui.com/docs/reactjs/popover): when the picker should float over a toolbar instead of opening in the page.

**Gotchas:**

- All three are looks of the one `color-picker` item: install it once and set `variant` from the index.
- `onChange` receives a colour string in `format` for studio and palette, and a CSS gradient string for gradient. The HEX / RGB / HSL switch inside the panel only changes what is shown and copied.
- It opens in the page flow and pushes content down. Wrap it in a Popover to float it.

### The 3 variants

1. **Studio** (`studio`): Saturation area, hue and opacity sliders, a typed value, presets and recent colours.
   - Live: https://avaraui.com/view/color-picker/studio
   - Best for: a brand or theme colour where people need any exact colour
   - Avoid if: people should only choose from a fixed set of tones
   - Traits: 2D area, hue and opacity sliders, typed HEX, RGB or HSL, eyedropper, recent colours
   - Install: `npx shadcn@latest add @avara-ui/color-picker`
   - Set these props: `{"variant":"studio"}`
   - Docs: https://avaraui.com/docs/nextjs/color-picker#studio
2. **Palette** (`palette`): Eight hue families in five tones plus neutrals, with a field for an exact value.
   - Live: https://avaraui.com/view/color-picker/palette
   - Best for: tag, label or highlight colours that should always look good
   - Avoid if: you need fine control over saturation and brightness or an opacity value
   - Traits: tone grid, one tap to pick, typed value, no opacity
   - Install: `npx shadcn@latest add @avara-ui/color-picker`
   - Set these props: `{"variant":"palette"}`
   - Docs: https://avaraui.com/docs/nextjs/color-picker#palette
3. **Gradient** (`gradient`): Two to four draggable stops, linear, radial or conic, and one-click CSS copy.
   - Live: https://avaraui.com/view/color-picker/gradient
   - Best for: backdrops, banners and button fills that use a gradient
   - Avoid if: you only need a single flat colour
   - Traits: draggable stops, linear, radial and conic, angle slider, outputs a CSS gradient string
   - Install: `npx shadcn@latest add @avara-ui/color-picker`
   - Set these props: `{"variant":"gradient"}`
   - Docs: https://avaraui.com/docs/nextjs/color-picker#gradient

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"studio" \| "palette" \| "gradient"` | `"studio"` | Which picker opens. |
| `value` | `string` | `undefined` | The colour, or the CSS gradient for `gradient`. Makes the picker controlled. |
| `defaultValue` | `string` | `"#8b5cf6"` | The starting value when uncontrolled. `palette` starts on `#3b82f6` and `gradient` on violet to pink. |
| `onChange` | `(value: string) => void` | `undefined` | Called on every change with the new value in `format`, or the CSS gradient. |
| `format` | `"hex" \| "rgb" \| "hsl"` | `"hex"` | The text `onChange` receives, and the format shown first. |
| `label` | `string` | `"Color"` | The name on the collapsed pill. `palette` defaults to "Palette" and `gradient` to "Gradient". |
| `open`, `defaultOpen`, `onOpenChange` | `boolean` | `false` | Control or seed whether the panel is open. |
| `swatches` | `string[]` | `8 hues` | The studio preset row, as hex strings. Eight fit one row. |
| `showAlpha` | `boolean` | `true` | Shows the studio opacity slider. |
| `showEyeDropper` | `boolean` | `true` | Shows the eyedropper where the browser supports it. |

## Works with other components

- Put `ColorPicker` in a [Popover](https://avaraui.com/docs/reactjs/popover) when it should float over a toolbar instead of opening in the page.
- Pair it with a [Card](https://avaraui.com/docs/reactjs/card) that previews the colour, as in a theme builder.
- Sit the typed value next to an [Input](https://avaraui.com/docs/reactjs/input) if a form needs its own field for the same colour.

## What does onChange return in ColorPicker, and does the format switch change it?

In `studio` and `palette` it returns the colour as text in the `format` prop: `#8b5cf6` by default, `rgb(139 92 246)` or `hsl(258 90% 66%)` otherwise. Below full opacity the text gains an alpha, such as `#8b5cf680` or `rgb(139 92 246 / 0.5)`. The HEX, RGB and HSL switch inside the panel only changes what is shown and copied.

## How do I get a CSS gradient from ColorPicker?

Set `variant="gradient"` and pass an `onChange`. It receives a string such as `linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)`, or the `radial-gradient` and `conic-gradient` forms, whenever a stop, its colour, the type or the angle changes. Pass the same string back as `value` to keep it controlled. The Copy CSS button puts `background: <gradient>;` on the clipboard.

## Does ColorPicker keep an opacity value?

Yes, in `studio`. Drag the opacity slider below 100% and `onChange` returns an eight-digit hex (or `rgb(… / 0.5)`). Hide the slider with `showAlpha={false}` and the value stays opaque.

## Why is the eyedropper missing in ColorPicker?

It renders only where the browser has the `EyeDropper` API, which is mostly Chromium-based browsers, and only after the page has mounted. Hide it everywhere with `showEyeDropper={false}`. The typed field always works.

## Can I type a colour into ColorPicker?

Yes. The field takes HEX with 3, 4, 6 or 8 digits (the `#` is optional), `rgb()` and `hsl()`, whichever format is showing. It applies the colour as soon as the text is valid and turns red while it is not.

## Can I use ColorPicker without Next.js?

Yes. The file has no `next/*` imports. It installs with the shadcn `utils` item, `ui-animated-icons` and `@/lib/animate`, and has no npm dependency of its own, so it works in Vite and any other React app.

---

Live previews and every example: https://avaraui.com/docs/nextjs/color-picker
