---
title: "Shadcn Image Compare"
description: "Shadcn Image Compare. A before-and-after image comparison slider with an elastic rope divider or a plain glide, an Original / Enhanced switch, touch."
url: https://avaraui.com/docs/nextjs/image-compare
---

# Shadcn Image Compare

A before-and-after slider whose divider swings like a rope, or glides straight.

`ImageCompare` suits photo edits, redesigns, AI enhancements and product upgrades.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/image-compare.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/image-compare
```

## Elastic

- `variant="elastic"` is the default: the handle leads, the divider bows behind it and swings back when you let go.

```tsx
import { ImageCompare } from "@/components/custom/blocks/ImageCompareBlock";

export default function ElasticImageCompare() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageCompare variant="elastic" />
      </div>
    </div>
  );
}
```

## Plain

- Use `variant="plain"` for a straight divider that glides to the pointer with no swing.

```tsx
import { ImageCompare } from "@/components/custom/blocks/ImageCompareBlock";

export default function PlainImageCompare() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <ImageCompare variant="plain" />
      </div>
    </div>
  );
}
```

## About Shadcn Image Compare

**What it is.** **Shadcn Image Compare** (`ImageCompare`) shows two images in one frame with a draggable divider and a Original / Enhanced switch underneath. It has two looks: `elastic` and `plain`.

**How it is built.** `afterImage` fills the frame and `beforeImage` sits on top, clipped to the divider, so dragging right shows more of the before image. In `elastic` the divider is a curve: the handle follows the pointer first, the ends trail behind and overshoot when you let go. The switch moves the divider all the way to either image, and its pill follows whichever image is mostly showing.

**When to use it.** Use it for AI photo restoration, retouching portfolios, redesign reveals and product upgrade showcases.

## For AI agents

**When to use**

- AI photo restoration demos, retouching portfolios
- Redesign reveals, hardware or product upgrade showcases

**When not to use**

- Browsing many images in sequence: use [Carousel](https://avaraui.com/docs/reactjs/carousel)
- Zooming into one image: use [Image Viewer](https://avaraui.com/docs/reactjs/image-viewer)

**Agent notes**

- `ImageCompare` accepts `variant` (`"elastic" | "plain"`), `beforeImage`, `afterImage`, `beforeLabel`, `afterLabel`, `initialPosition` and `className`.
- The before image is on the left. Both images should share an aspect ratio, because both are cropped to the same frame.
- Pointer, touch and keyboard work: the handle is a slider (arrow keys move 5%, Shift 20%, Home and End jump to the ends).
- The frame is 4:3 on phones and 16:10 from `sm`. It fills its container, so set the width on the parent.
- Under `prefers-reduced-motion` the divider moves without the swing.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/image-compare

**When to use it.** A before-and-after image comparison with a draggable divider and an Original / Enhanced switch. The divider either swings like a rope or glides straight.

**Gotchas:**

- Both are looks of the one `image-compare` item: install it once and set `variant` from the index.
- Both images are cropped to one frame, so they should share an aspect ratio.

### The 2 variants

1. **Elastic** (`elastic`): The divider is a rope: the handle leads, the ends trail and swing back on release.
   - Live: https://avaraui.com/view/image-compare/elastic
   - Best for: a playful, premium reveal that invites dragging
   - Avoid if: you want the divider to stay perfectly straight
   - Traits: rope divider, bounce on release, default look
   - Install: `npx shadcn@latest add @avara-ui/image-compare`
   - Set these props: `{"variant":"elastic"}`
   - Docs: https://avaraui.com/docs/nextjs/image-compare#elastic
2. **Plain** (`plain`): A straight divider that glides to the pointer with no swing.
   - Live: https://avaraui.com/view/image-compare/plain
   - Best for: precise comparisons such as retouching or UI before and after
   - Avoid if: you want the divider to feel physical
   - Traits: straight divider, soft glide
   - Install: `npx shadcn@latest add @avara-ui/image-compare`
   - Set these props: `{"variant":"plain"}`
   - Docs: https://avaraui.com/docs/nextjs/image-compare#plain

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"elastic" \| "plain"` | `"elastic"` | `elastic` bows and swings the divider; `plain` keeps it straight. |
| `beforeImage` | `string` | `built-in sample photo` | URL of the image on the left of the divider. |
| `afterImage` | `string` | `built-in sample photo` | URL of the image on the right of the divider. |
| `beforeLabel` | `string` | `"Original"` | Switch label and alt text for the before image. |
| `afterLabel` | `string` | `"Enhanced"` | Switch label and alt text for the after image. |
| `initialPosition` | `number` | `50` | Where the divider rests, 0 to 100, as the share of the frame showing the before image. |
| `className` | `string` | `""` | Classes for the root card, which fills the width of its parent. |

## Works with other components

- Combine `ImageCompare` with [Carousel](https://avaraui.com/docs/reactjs/carousel) to page through several before-and-after pairs.
- [Image Viewer](https://avaraui.com/docs/reactjs/image-viewer) adds zoom, thumbnails and a lightbox for a set of product photos.

## What is the difference between the elastic and plain ImageCompare variants?

`elastic` treats the divider as a rope held at the handle. The handle follows the pointer first, the top and bottom trail behind so the line bows, and on release the ends swing past and settle. `plain` keeps a straight divider that glides to the pointer.

## Which image shows first, and how do I set the starting position in ImageCompare?

`beforeImage` is on the left and `afterImage` on the right. `initialPosition` is the percentage of the frame showing the before image. The default is 50, and on load the divider swings into place from one side.

## Can I use ImageCompare with the keyboard?

Yes. Focus the handle and use the arrow keys (5% a step, Shift for 20%), Home and End. The Original and Enhanced switch below it is a radio group: click an option, or use the arrow keys, to send the divider to that image.

## How do I change the ImageCompare size?

The card fills its parent, so set the width on a wrapper such as `max-w-3xl`. The frame is 4:3 on phones and 16:10 from `sm`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/image-compare
