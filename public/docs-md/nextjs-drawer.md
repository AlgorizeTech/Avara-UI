---
title: "Shadcn Drawer"
description: "A drawer that floats in from any edge: a side panel, a bottom sheet with a drag handle and a navigation menu. Free shadcn/ui Drawer component."
url: https://avaraui.com/docs/nextjs/drawer
---

# Shadcn Drawer

A drawer that floats in from any edge: a side panel, a bottom sheet with a drag handle and a navigation menu.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/drawer.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/drawer
```

## Side panel

A floating panel from the right edge with a list that arrives item by item.

- `side="right"` is the default; `left`, `top` and `bottom` are the other edges.
- `DrawerSection` groups `DrawerItem` rows in a well with one highlight that slides to the row under the pointer.

```tsx
"use client";

import { useState } from "react";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerOverlay,
  DrawerSection,
  DrawerTitle,
} from "@/components/custom/blocks/Drawer";

export default function NotificationsDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open notifications</Button>

      <Drawer open={open} onOpenChange={setOpen} side="right">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader>
            <div>
              <DrawerTitle>Notifications</DrawerTitle>
              <DrawerDescription>3 new since you last looked.</DrawerDescription>
            </div>
            <DrawerClose />
          </DrawerHeader>

          <DrawerBody>
            <DrawerSection title="New">
              <DrawerItem title="Maya replied to your comment" description="Shipping on Friday." trailing="2m" />
              <DrawerItem title="Daniel joined Design Team" trailing="1h" />
            </DrawerSection>
          </DrawerBody>

          <DrawerFooter>
            <Button variant="soft" onClick={() => setOpen(false)}>Mark all as read</Button>
            <Button onClick={() => setOpen(false)}>Done</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}
```

## Bottom sheet

A sheet from the bottom with a handle. Pull it down, or flick it, to dismiss.

- `side="bottom"` adds the drag handle. Drag past 110 px, or flick, to close.

```tsx
"use client";

import { useState } from "react";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerOverlay,
  DrawerSection,
  DrawerTitle,
} from "@/components/custom/blocks/Drawer";

export default function ShareSheet() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Share</Button>

      {/* A bottom drawer shows a handle; pulling it down closes the sheet. */}
      <Drawer open={open} onOpenChange={setOpen} side="bottom">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Share this project</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <DrawerSection>
              <DrawerItem title="Copy link" description="acme.co/p/orbit-redesign" onClick={() => setOpen(false)} />
              <DrawerItem title="Send by email" href="mailto:" />
            </DrawerSection>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}
```

## Navigation menu

A profile header, grouped links and a sign-out action from the left edge.

- `DrawerClose` is the round close button; place it in the header.

```tsx
"use client";

import { useState } from "react";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerOverlay,
  DrawerSection,
  DrawerTitle,
} from "@/components/custom/blocks/Drawer";

export default function MenuDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open menu</Button>

      <Drawer open={open} onOpenChange={setOpen} side="left">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Ava Okafor</DrawerTitle>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>
            <DrawerSection title="Workspace">
              <DrawerItem title="Overview" href="/" />
              <DrawerItem title="Projects" trailing="12" />
            </DrawerSection>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}
```

## About Shadcn Drawer

**What it is.** A controlled panel that floats in from any edge of the screen over a soft veil. `Drawer` and its parts (`DrawerContent`, `DrawerHeader`, `DrawerBody`, `DrawerFooter`, `DrawerSection`, `DrawerItem`, `DrawerClose`) cover side panels, menus and bottom sheets.

**How it is built.** React and CSS, no animation library. The panel rises out of a blur and leaves the same way, its parts arrive top to bottom, and a bottom sheet follows the pointer when dragged. It is a labelled modal dialog: focus moves in, Tab stays inside, Escape closes and focus returns to where it came from.

**When to use it.** Notifications, navigation, filters, share sheets and detail panels that should not take over the page.

## For AI agents

**When to use**

- A side panel, mobile menu, filter panel or bottom sheet that opens over the page

**When not to use**

- A centred confirmation or form: use [Dialog](https://avaraui.com/docs/nextjs/dialog)
- A panel that stays on screen next to the content: use [Sidebar](https://avaraui.com/docs/nextjs/sidebar)

**Agent notes**

- Named exports: `Drawer`, `DrawerOverlay`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerClose`, `DrawerBody`, `DrawerFooter`, `DrawerSection`, `DrawerItem`, `Button`
- Controlled: hold `open` in state and pass `open` and `onOpenChange`. Render `DrawerOverlay` before `DrawerContent`
- `DrawerTitle` and `DrawerDescription` label the dialog, so render both
- `DrawerSection` wraps each child in a list item; `DrawerItem` is a link with `href` and a button without it
- Page scroll is locked while open. `Button` here is a pill for the footer; import your own for the rest of the app
- Honours `prefers-reduced-motion`: the panel appears and leaves without animating

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/drawer

**When to use it.** A panel that floats in from an edge of the screen. Three compositions: a side panel, a bottom sheet with a drag handle and a navigation menu.

**Gotchas:**

- All three are one `drawer` item: install it once and set `side` on `Drawer`; the variants differ in the edge and in what is inside.
- Render `DrawerTitle` and `DrawerDescription` so the dialog is labelled.

### The 3 variants

1. **Side panel** (`side-panel`): A floating panel from the right edge with a grouped list that arrives item by item.
   - Live: https://avaraui.com/view/drawer/side-panel
   - Best for: notifications, filters or detail panels
   - Avoid if: you need a full-width sheet on phones
   - Traits: right edge, grouped items, sliding highlight
   - Install: `npx shadcn@latest add @avara-ui/drawer`
   - Set these props: `{"side":"right"}`
   - Docs: https://avaraui.com/docs/nextjs/drawer#side-panel
2. **Bottom sheet** (`bottom-sheet`): A sheet from the bottom with a handle: pull it down or flick it to dismiss.
   - Live: https://avaraui.com/view/drawer/bottom-sheet
   - Best for: share sheets and action menus on mobile
   - Avoid if: you need a wide side panel
   - Traits: bottom edge, drag handle, pull to dismiss
   - Install: `npx shadcn@latest add @avara-ui/drawer`
   - Set these props: `{"side":"bottom"}`
   - Docs: https://avaraui.com/docs/nextjs/drawer#bottom-sheet
3. **Navigation menu** (`navigation`): A profile header, grouped links and a sign-out action from the left edge.
   - Live: https://avaraui.com/view/drawer/navigation
   - Best for: a mobile or app navigation menu
   - Avoid if: you need a bottom sheet
   - Traits: left edge, profile header, grouped links
   - Install: `npx shadcn@latest add @avara-ui/drawer`
   - Set these props: `{"side":"left"}`
   - Docs: https://avaraui.com/docs/nextjs/drawer#navigation-menu

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Drawer` | `open` | `boolean` | Required | Whether the drawer is open. |
| `Drawer` | `onOpenChange` | `(open: boolean) => void` | Required | Called on Escape, an overlay click, a close button or a bottom-sheet drag. |
| `Drawer` | `side` | `<code>"top" \| "right" \| "bottom" \| "left"` | `"right"` | The edge it comes from. `bottom` shows a drag handle. |
| `DrawerSection` | `title` | `string` | - | Small label above the well. |
| `DrawerItem` | `icon` | `ReactNode` | - | Shown in a round chip. |
| `DrawerItem` | `title / description` | `string` | title required | The row text. |
| `DrawerItem` | `trailing` | `ReactNode` | - | A time, count or badge on the right. |
| `DrawerItem` | `href` | `string` | - | Renders a link with an arrow. Without it the row is a button. |
| `Button` | `variant` | `<code>"default" \| "soft"` | `"default"` | The primary pill or a gray well. |

## Works with other components

- Open a [Form](https://avaraui.com/docs/nextjs/form) inside `DrawerBody` for filters or quick edits.
- Use [Dialog](https://avaraui.com/docs/nextjs/dialog) for a centred prompt and the drawer for a panel.
- Pair the navigation drawer with [Navbar](https://avaraui.com/docs/nextjs/navbar) as its mobile menu.

## How do I open and close the Drawer?

It is controlled. Keep a boolean in state, pass it as `open` with `onOpenChange`, and set it from a button. The drawer calls `onOpenChange(false)` on Escape, an overlay click, `DrawerClose` and a bottom-sheet drag.

## How do I make a bottom sheet?

Set `side="bottom"`. The panel gets a drag handle: pulling it down past 110 px, or flicking it, closes the sheet, and a shorter pull springs back.

## Does the Drawer trap focus and support the keyboard?

Yes. It is a modal dialog labelled by `DrawerTitle`. Focus moves in when it opens, Tab and Shift+Tab cycle inside it, Escape closes it and focus returns to the button that opened it.

## How do I change the Drawer width or add scrolling content?

Pass `className` to `DrawerContent`, for example `w-[32rem]`. Put long content in `DrawerBody`, which scrolls on its own so the header and footer stay put.

## Does the Drawer respect reduced motion?

Yes. With `prefers-reduced-motion` the panel and the veil appear and leave at once, and its parts show without the blur sequence.

---

Live previews and every example: https://avaraui.com/docs/nextjs/drawer
