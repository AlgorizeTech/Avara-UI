---
title: "Shadcn Cursor Animation"
description: "Shadcn Cursor Animation. A soft custom cursor component with eight effects: an image trail, a label pill, a frosted disc, a pixel trail, a name tag."
url: https://avaraui.com/docs/nextjs/cursor-animation
---

# Shadcn Cursor Animation

Seven soft, blurred cursor effects for any region: an image trail, a label pill, a frosted disc, a pixel trail, a name tag, a magnetic frame and a glow trail.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/cursor-animation.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/cursor-animation
```

## Image Trail

- `images` swaps the eight bundled photos for your own URLs, spawned in order.
- `distance` is the pointer travel in px between photos (96 by default); lower is denser.

```tsx
import { CursorAnimation } from "@/components/custom/blocks/CursorAnimationBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <CursorAnimation />
    </div>
  );
}
```

## Label Pill

- Use `variant="label"` for a soft pointer that opens into a pill over any element marked with data-cursor-label.

```tsx
import { CursorAnimation } from "@/components/custom/blocks/CursorAnimationBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <CursorAnimation variant="label" />
    </div>
  );
}
```

## Frosted Disc

- Use `variant="cursor"` for a spring-follow dot that scales up and blends over any element marked data-cursor-grow.

```tsx
import { CursorAnimation } from "@/components/custom/blocks/CursorAnimationBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <CursorAnimation variant="cursor" />
    </div>
  );
}
```

## Pixel Trail

- Use `variant="pixel-trail"` for a card where hard squares in the theme colour strike under the pointer and fade out in a blur.
- `columns` sets the squares across the frame (20 by default); rows follow the height.

```tsx
import { CursorAnimation } from "@/components/custom/blocks/CursorAnimationBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <CursorAnimation variant="pixel-trail" columns={20} />
    </div>
  );
}
```

## Name Tag

- Use `variant="name-tag"` for a pointer with a tag that trails a beat behind, like a shared editor.
- `name` is the text on the tag.

```tsx
import { CursorAnimation } from "@/components/custom/blocks/CursorAnimationBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <CursorAnimation variant="name-tag" name="Maya" />
    </div>
  );
}
```

## Magnetic

- Use `variant="magnetic"` for a dot that opens into a frame around any element marked data-cursor-magnet, which leans toward the pointer.

```tsx
import { CursorAnimation } from "@/components/custom/blocks/CursorAnimationBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <CursorAnimation variant="magnetic" />
    </div>
  );
}
```

## Glow Trail

- Use `variant="glow-trail"` for a comet of soft dots that chase the pointer and fade to nothing.

```tsx
import { CursorAnimation } from "@/components/custom/blocks/CursorAnimationBlock";

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <CursorAnimation variant="glow-trail" />
    </div>
  );
}
```

## About Shadcn Cursor Animation

**What it is.** **Shadcn Cursor Animation** (`CursorAnimation`) turns a region into a pointer playground with seven effects: `image-trail` leaves photos along your path, `label` swaps the pointer for a pill that names what you hover, `cursor` is a spring-follow dot that inverts what is under it and scales up over a heading, `pixel-trail` strikes a grid of squares, `name-tag` adds a trailing tag to the pointer, `magnetic` frames and pulls the element you hover, and `glow-trail` drags a comet of dots.

**How it is built.** GSAP moves everything imperatively, so pointer movement causes no React re-renders. Content blurs and scales in and out, positions lag with long ease-out curves, and the surface is the library's borderless tray. Over anything that sets its own cursor, such as a link or a field, the custom cursor steps aside and the system one shows. Only mouse and pen input is read, and under `prefers-reduced-motion` the system cursor stays and the trails fade without blur.

**When to use it.** Use it for portfolio and agency heroes, project grids and any showcase where the pointer should feel designed.

## For AI agents

**When to use**

- Portfolio and agency heroes, gallery intros, project grids
- Large-type menus or lists that should react to the pointer

**When not to use**

- Text that forms from particles: use [Particle Canvas](https://avaraui.com/docs/reactjs/particle-canvas)
- A static bounding box around a phrase: use [Selection Frame](https://avaraui.com/docs/reactjs/selection-frame)

**Agent notes**

- `CursorAnimation` is the only export. `variant` is `"image-trail"` (default), `"label"`, `"cursor"`, `"pixel-trail"`, `"name-tag"`, `"magnetic"` or `"glow-trail"`.
- `label` reads `data-cursor-label="View project"`. `cursor` reads `data-cursor-grow`, `magnetic` reads `data-cursor-magnet`. All hide the system cursor except over elements that set their own.
- `images`, `distance` and `label` only affect `image-trail`; `columns` only `pixel-trail`; `name` only `name-tag`.
- Without `children` each variant renders its own demo content. The root is `min-h-[420px] sm:min-h-[520px]`; override it with `className`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"image-trail" \| "label" \| "cursor" \| "pixel-trail" \| "name-tag" \| "magnetic" \| "glow-trail"` | `"image-trail"` | Which cursor effect the region shows. |
| `images` | `string[]` | `8 bundled photo URLs` | Photo URLs spawned in order by `image-trail`, repeated when the list runs out. |
| `distance` | `number` | `96` | Pointer travel in px between photos (`image-trail`). |
| `label` | `string` | `"Explore"` | Text in the pill beside the pointer (`image-trail`). Empty hides it. |
| `name` | `string` | `"Maya"` | Text on the trailing tag (`name-tag`). |
| `columns` | `number` | `20` | Squares across the frame (`pixel-trail`). |
| `className` | `string` | `""` | Classes for the root surface, for example a height or radius. |
| `children` | `React.ReactNode` | `undefined` | Replaces the default content of the chosen variant. |

## Works with other components

- Pair `CursorAnimation` with [Particle Canvas](https://avaraui.com/docs/reactjs/particle-canvas) for interactive dot-field heroes.
- Use [Selection Frame](https://avaraui.com/docs/reactjs/selection-frame) for design-tool callouts and [Hover Peek](https://avaraui.com/docs/reactjs/hover-peek) for pointer-driven photo reveals.

## How do I use my own pictures in the image trail?

Pass an `images` array of URLs with the default variant. Photos spawn in order each time the pointer travels `distance` pixels (96 by default) and the list repeats when it runs out. Each photo is 128 by 176 px and cropped to cover, so portrait images look best.

## How do I set the text of the label pill?

Put `data-cursor-label="Your text"` on any element inside a `variant="label"` region. The pointer opens into a pill with that text while it is over the element and returns to the arrow elsewhere. Nested elements use the closest ancestor that has the attribute.

## How do I make the dot grow over a heading?

Inside a `variant="cursor"` region, add `data-cursor-grow` to any element, such as a heading, and the dot scales up 6× over it, so the text inside turns the opposite colour.

## Which elements keep the system cursor?

Anything that sets its own cursor, such as links, buttons and fields. Over them the custom cursor fades out and the system one shows, then it returns when the pointer moves back onto plain content.

## How do I make an element lean toward the pointer?

Inside a `variant="magnetic"` region, add `data-cursor-magnet` to any element. The dot opens into a soft frame around it and the element is pulled about a third of the way toward the pointer, then springs back when the pointer leaves.

## Does it work on touch screens or with reduced motion?

It reacts to mouse and pen only, so touch screens show the surface with no cursor effect. With `prefers-reduced-motion` set, the system cursor stays for `label`, `cursor`, `name-tag`, `magnetic` and `glow-trail`, and photos and pixels fade without blur, tilt, drift or scaling.

## Can I put my own content inside CursorAnimation?

Yes. Pass `children` to replace the default content. The cursor layers draw above your content but ignore pointer events, so buttons and links underneath stay clickable.

---

Live previews and every example: https://avaraui.com/docs/nextjs/cursor-animation
