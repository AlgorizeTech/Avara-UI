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
npx shadcn@latest add https://avaraui.com/r/glow-trail-cursor.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/glow-trail-cursor
```

### Glow Trail

- Pass `children` to replace the default content; the comet draws above it and ignores pointer events.

```tsx
import { GlowTrailCursor } from "@/components/custom/blocks/GlowTrailCursorBlock";

export default function Example() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <GlowTrailCursor />
      </div>
    </div>
  );
}
```

## About Shadcn Cursor Animation

**What it is.** **Shadcn Cursor Animation** turns a region into a pointer playground with seven effects, each its own item (`ImageTrailCursor`, `LabelCursor`, `DiscCursor`, `PixelTrailCursor`, `NameTagCursor`, `MagneticCursor`, `GlowTrailCursor`): `image-trail` leaves photos along your path, `label` swaps the pointer for a pill that names what you hover, `cursor` is a spring-follow dot that inverts what is under it and scales up over a heading, `pixel-trail` strikes a grid of squares, `name-tag` adds a trailing tag to the pointer, `magnetic` frames and pulls the element you hover, and `glow-trail` drags a comet of dots.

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

- Seven items: ask the user which effect they want, then install only that one. `image-trail-cursor` renders `ImageTrailCursor`, `label-cursor` renders `LabelCursor`, `disc-cursor` renders `DiscCursor`, `pixel-trail-cursor` renders `PixelTrailCursor`, `name-tag-cursor` renders `NameTagCursor`, `magnetic-cursor` renders `MagneticCursor` and `glow-trail-cursor` renders `GlowTrailCursor`. Each is a named export of `@/components/custom/blocks/<Effect>CursorBlock`.
- The old `cursor-animation` item and `CursorAnimation` with `variant` still work, but they install all seven. Do not use them in new code.
- `LabelCursor` reads `data-cursor-label="View project"`, `DiscCursor` reads `data-cursor-grow`, `MagneticCursor` reads `data-cursor-magnet`. All hide the system cursor except over elements that set their own.
- `images`, `distance` and `label` exist only on `ImageTrailCursor`; `columns` only on `PixelTrailCursor`; `name` only on `NameTagCursor`.
- Without `children` each effect renders its own demo content. The root is `min-h-[420px] sm:min-h-[520px]`; override it with `className`.

**Ask before you pick.** This page has 7 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 7 options as live previews: https://avaraui.com/view/cursor-animation

**When to use it.** Seven soft, blurred cursor effects for any region, each its own component. Find out whether the effect should leave a trail, label what is under the pointer or pull toward it, then offer the matching looks.

**Gotchas:**

- Each look is its own item (for example `label-cursor` renders `LabelCursor`): install only the one the user picks. The old `cursor-animation` item with `variant` still works but installs all seven.
- `label`, `cursor` and `magnetic` react to elements marked `data-cursor-label`, `data-cursor-grow` and `data-cursor-magnet`; without those marks the effect has nothing to act on.
- Without `children` each look renders its own demo content. The root is `min-h-[420px] sm:min-h-[520px]`; override it with `className`.

### The 7 variants

1. **Image trail** (`image-trail`): Images are left behind the pointer and fade away as it moves. The default look.
   - Live: https://avaraui.com/view/cursor-animation/image-trail
   - Best for: a portfolio, gallery or creative studio hero
   - Avoid if: you have no images to trail
   - Traits: image trail, default
   - Install: `npx shadcn@latest add @avara-ui/image-trail-cursor`
   - Docs: https://avaraui.com/docs/nextjs/cursor-animation#image-trail
2. **Pixel trail** (`pixel-trail`): Hard squares in the theme colour strike under the pointer and fade out in a blur.
   - Live: https://avaraui.com/view/cursor-animation/pixel-trail
   - Best for: a playful or retro card or hero
   - Avoid if: you want a smooth, soft pointer
   - Traits: squares, theme colour, columns prop
   - Install: `npx shadcn@latest add @avara-ui/pixel-trail-cursor`
   - Docs: https://avaraui.com/docs/nextjs/cursor-animation#pixel-trail
3. **Glow trail** (`glow-trail`): A comet of soft dots chases the pointer and fades to nothing.
   - Live: https://avaraui.com/view/cursor-animation/glow-trail
   - Best for: a dark, atmospheric hero or product page
   - Avoid if: you need to label or highlight elements
   - Traits: soft dots, comet
   - Install: `npx shadcn@latest add @avara-ui/glow-trail-cursor`
   - Docs: https://avaraui.com/docs/nextjs/cursor-animation#glow-trail
4. **Label pill** (`label`): A soft pointer that opens into a pill over any element marked `data-cursor-label`.
   - Live: https://avaraui.com/view/cursor-animation/label
   - Best for: captions like View or Drag over cards and media
   - Avoid if: nothing on the page needs a hover label
   - Traits: pill, data-cursor-label
   - Install: `npx shadcn@latest add @avara-ui/label-cursor`
   - Docs: https://avaraui.com/docs/nextjs/cursor-animation#label-pill
5. **Frosted disc** (`cursor`): A spring-follow dot that scales up and blends over any element marked `data-cursor-grow`.
   - Live: https://avaraui.com/view/cursor-animation/cursor
   - Best for: a custom cursor that grows over links and buttons
   - Avoid if: you want a trail instead of a single dot
   - Traits: spring follow, blend, data-cursor-grow
   - Install: `npx shadcn@latest add @avara-ui/disc-cursor`
   - Docs: https://avaraui.com/docs/nextjs/cursor-animation#frosted-disc
6. **Name tag** (`name-tag`): A pointer with a tag that trails a beat behind, like a shared editor. Set `name`.
   - Live: https://avaraui.com/view/cursor-animation/name-tag
   - Best for: collaboration or multiplayer-style pages
   - Avoid if: there is no person or name to show
   - Traits: tag, name prop, lagging
   - Install: `npx shadcn@latest add @avara-ui/name-tag-cursor`
   - Docs: https://avaraui.com/docs/nextjs/cursor-animation#name-tag
7. **Magnetic** (`magnetic`): A dot opens into a frame around any element marked `data-cursor-magnet`, which leans toward the pointer.
   - Live: https://avaraui.com/view/cursor-animation/magnetic
   - Best for: buttons and links that should feel pulled toward the pointer
   - Avoid if: nothing on the page is a target to snap to
   - Traits: frame, leans toward pointer, data-cursor-magnet
   - Install: `npx shadcn@latest add @avara-ui/magnetic-cursor`
   - Docs: https://avaraui.com/docs/nextjs/cursor-animation#magnetic

## Props Reference

Every component takes `className`, `children` and the standard `div` props. `images`, `distance` and `label` belong to `ImageTrailCursor`, `columns` to `PixelTrailCursor` and `name` to `NameTagCursor`. The old `CursorAnimation` takes all of them plus the deprecated `variant`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `string[]` | `8 bundled photo URLs` | Photo URLs spawned in order by `ImageTrailCursor`, repeated when the list runs out. |
| `distance` | `number` | `96` | Pointer travel in px between photos (`ImageTrailCursor`). |
| `label` | `string` | `"Explore"` | Text in the pill beside the pointer (`ImageTrailCursor`). Empty hides it. |
| `name` | `string` | `"Maya"` | Text on the trailing tag (`NameTagCursor`). |
| `columns` | `number` | `20` | Squares across the frame (`PixelTrailCursor`). |
| `className` | `string` | `""` | Classes for the root surface, for example a height or radius. |
| `children` | `React.ReactNode` | `undefined` | Replaces the effect's default content. |

## Works with other components

- Pair any cursor effect with [Particle Canvas](https://avaraui.com/docs/reactjs/particle-canvas) for interactive dot-field heroes.
- Use [Selection Frame](https://avaraui.com/docs/reactjs/selection-frame) for design-tool callouts and [Hover Peek](https://avaraui.com/docs/reactjs/hover-peek) for pointer-driven photo reveals.

## How do I use my own pictures in the image trail?

Pass an `images` array of URLs to `ImageTrailCursor`. Photos spawn in order each time the pointer travels `distance` pixels (96 by default) and the list repeats when it runs out. Each photo is 128 by 176 px and cropped to cover, so portrait images look best.

## How do I set the text of the label pill?

Put `data-cursor-label="Your text"` on any element inside a `LabelCursor` region. The pointer opens into a pill with that text while it is over the element and returns to the arrow elsewhere. Nested elements use the closest ancestor that has the attribute.

## How do I make the dot grow over a heading?

Inside a `DiscCursor` region, add `data-cursor-grow` to any element, such as a heading, and the dot scales up 6× over it, so the text inside turns the opposite colour.

## Which elements keep the system cursor?

Anything that sets its own cursor, such as links, buttons and fields. Over them the custom cursor fades out and the system one shows, then it returns when the pointer moves back onto plain content.

## How do I make an element lean toward the pointer?

Inside a `MagneticCursor` region, add `data-cursor-magnet` to any element. The dot opens into a soft frame around it and the element is pulled about a third of the way toward the pointer, then springs back when the pointer leaves.

## Does it work on touch screens or with reduced motion?

It reacts to mouse and pen only, so touch screens show the surface with no cursor effect. With `prefers-reduced-motion` set, the system cursor stays for `label`, `cursor`, `name-tag`, `magnetic` and `glow-trail`, and photos and pixels fade without blur, tilt, drift or scaling.

## Can I put my own content inside a cursor effect?

Yes. Pass `children` to replace the default content. The cursor layers draw above your content but ignore pointer events, so buttons and links underneath stay clickable.

---

Live previews and every example: https://avaraui.com/docs/nextjs/cursor-animation
