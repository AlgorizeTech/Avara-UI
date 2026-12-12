---
title: "Shadcn Context Menu"
description: "Shadcn Context Menu. A portal-rendered right-click and long-press menu (`ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`."
url: https://avaraui.com/docs/nextjs/context-menu
---

# Shadcn Context Menu

A portal-rendered right-click and long-press menu (`ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`) with viewport collision clamping and shortcut hints.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/context-menu.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/context-menu
```

## Labels, shortcuts & disabled

`ContextMenuLabel` titles a group and `ContextMenuShortcut` right-aligns the hotkey.

- Set `disabled` on an item to fade it, drop its hover state and stop `onClick` firing.
- Set `destructive` on an item to keep it in the destructive colour.

```tsx
"use client";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/custom/blocks/ContextMenuBlock";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";
import {
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  PencilIcon,
  ScissorsIcon,
  Share2Icon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";

export default function DocumentMenu() {
  const run = (action: string) => {
    toast("Action triggered", { description: "You clicked on " + action });
  };

  return (
    <>
      <Toaster position="bottom-right" />
      <div className="mx-auto flex min-h-[420px] w-full max-w-xl items-center justify-center">
        <ContextMenu>
          <ContextMenuTrigger className="w-full max-w-md rounded-[1.75rem] bg-card p-3 text-left ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
            <div className="flex items-center gap-3 px-1.5 pb-3 pt-1.5">
              <span className="grid size-12 shrink-0 place-items-center rounded-[1.25rem] bg-[#F7F7F6] text-muted-foreground dark:bg-background/50">
                <FileTextIcon className="size-5" animated={false} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">Brand guidelines.pdf</p>
                <p className="text-xs text-muted-foreground">2.4 MB · Edited 2 hours ago</p>
              </div>
            </div>
            <div className="grid min-h-28 place-items-center rounded-[1.25rem] bg-[#F7F7F6] px-4 py-8 text-center dark:bg-background/50">
              <p className="text-xs text-muted-foreground">
                Right-click, or press and hold on a touch screen, to open the menu.
              </p>
            </div>
          </ContextMenuTrigger>

          <ContextMenuContent>
            <ContextMenuLabel>Document</ContextMenuLabel>
            <ContextMenuItem onClick={() => run("Edit")}>
              <PencilIcon />
              Edit file
              <ContextMenuShortcut>⌘E</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem onClick={() => run("Download")}>
              <DownloadIcon />
              Download PDF
              <ContextMenuShortcut>⌘S</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem onClick={() => run("Share")}>
              <Share2Icon />
              Share link
            </ContextMenuItem>

            <ContextMenuSeparator />

            <ContextMenuLabel>Clipboard</ContextMenuLabel>
            <ContextMenuItem onClick={() => run("Copy")}>
              <CopyIcon />
              Copy
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>

            {/* disabled dims the row and swallows the click */}
            <ContextMenuItem disabled>
              <ScissorsIcon />
              Cut
              <ContextMenuShortcut>⌘X</ContextMenuShortcut>
            </ContextMenuItem>

            <ContextMenuSeparator />

            {/* destructive keeps the row in the destructive colour */}
            <ContextMenuItem destructive onClick={() => run("Delete")}>
              <Trash2Icon />
              Delete
              <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
    </>
  );
}
```

## About Shadcn Context Menu

**What it is.** `ContextMenu` (`ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`) intercepts `onContextMenu`, a left click and a 500 ms touch long-press to open a cursor-positioned action menu.

**How it is built.** Portals into `document.body` with `createPortal` (zero external dependencies) and clamps coordinates against viewport edges so menus never clip off-screen. It closes on `Escape`, an outside press, a scroll or an item click. The `ContextMenuShortcut` hint is display-only and does not bind a key.

**When to use it.** Use `ContextMenu` for right-click canvas, file-list, or row actions. For left-click dropdown panels, use [Popover](https://avaraui.com/docs/nextjs/popover); for top application menus, use [Menubar](https://avaraui.com/docs/nextjs/menubar).

## For AI agents

**When to use**

- Right-click and touch long-press menus on cards, rows, or canvas areas

**When not to use**

- Left-click trigger panels — use [Popover](https://avaraui.com/docs/nextjs/popover)
- Persistent top-bar menus — use [Menubar](https://avaraui.com/docs/nextjs/menubar)

**Agent notes**

- Named exports from `@/components/custom/blocks/ContextMenuBlock`
- The trigger also opens on a plain left click; pass your own `onClick` to `ContextMenuTrigger` to replace that handler
- `ContextMenuShortcut` only renders a hint, so wire the real hotkey yourself
- Set `color` on `ContextMenu` and `variant` (`"default"`, `"minimal"` or `"glass"`) on `ContextMenuContent`
- Mark Delete-style rows with `destructive`; put animated icons directly inside an item, they are sized and muted for you
- Pass `disabled` on `ContextMenuItem` to dim the row and prevent `onClick`

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `ContextMenu` | `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "blue" \| "zinc" \| string` | `"primary"` | Applies the theme accent color to the text and icon of a hovered or focused item. Accepts the preset names or a custom string starting with `#`, `rgb` or `hsl`. |
| `ContextMenuTrigger` | `className` | `string` | `undefined` | Standard Tailwind CSS overrides for the boundary container that intercepts the right-click event. |
| `ContextMenuContent` | `variant` | `"default" \| "minimal" \| "glass"` | `"default"` | Surface of the floating menu: a ringed card, a lighter card, or frosted glass. |
| `ContextMenuContent` | `className` | `string` | `undefined` | Standard Tailwind CSS overrides for the floating menu card. By default, you usually want to set a width here (e.g., `w-64` ). |
| `ContextMenuItem` | `disabled` | `boolean` | `false` | If true, the item becomes slightly transparent, ignores hover effects, and prevents `onClick` events from firing. |
| `ContextMenuItem` | `destructive` | `boolean` | `false` | Keeps the row, and its icon, in the destructive colour for actions such as Delete. |
| `ContextMenuItem` | `onClick` | `(e: React.MouseEvent) => void` | `undefined` | Event handler fired when the user left-clicks the item. Clicking an item automatically closes the context menu. |
| `ContextMenuItem` | `inset` | `boolean` | `false` | If true, adds left padding to the item. This is incredibly useful when aligning text items with other items that have icons. |
| `ContextMenuLabel` | `inset` | `boolean` | `false` | If true, adds left padding to match the alignment of inset menu items. |
| All Components | `...props` | `HTMLAttributes` | `{}` | Standard HTML attributes for their respective underlying `<div>` elements. |

## Works with other components

- Pair `ContextMenu` with [Table](https://avaraui.com/docs/nextjs/table) rows or [Folder](https://avaraui.com/docs/nextjs/folder) cards for row and file actions.
- Use [Popover](https://avaraui.com/docs/nextjs/popover) for a left-click panel and [Menubar](https://avaraui.com/docs/nextjs/menubar) for a persistent top menu.
- Show hotkey hints next to items with [Kbd](https://avaraui.com/docs/nextjs/kbd) styling.

## How does ContextMenu avoid clipping near screen edges?

`ContextMenuContent` portals into `document.body` and measures itself after opening. If it would pass the right or bottom edge it shifts back inside, keeping a 12 to 16 px margin, and it never opens past the top or left edge. On screens under 640 px wide, a click in the right half opens it leftward.

## Why does ContextMenu open on left click, and how do I limit it to right-click?

`ContextMenuTrigger` has a built-in `onClick` that opens the menu at the click point. Because your props spread after it, passing your own `onClick`, even an empty function, replaces it. The menu then opens only from `onContextMenu` or a touch long-press.

## How do I open ContextMenu on mobile?

Press and hold inside `ContextMenuTrigger` for 500 ms with a single finger; the menu opens at that touch point. Lifting the finger or moving it before 500 ms cancels the timer, so normal scrolling still works. The native browser menu is suppressed on right-click with `preventDefault`.

## What closes the ContextMenu?

Pressing `Escape`, pressing the mouse or touching anywhere outside the menu, scrolling any element in the page, and clicking an enabled `ContextMenuItem` all close it. A `disabled` item ignores clicks, so the menu stays open. Right-clicking inside the open menu only suppresses the browser menu.

## How do I change the ContextMenu color or surface style?

Set `color` on `ContextMenu` to `"primary"`, `"indigo"`, `"rose"`, `"emerald"`, `"blue"` or `"zinc"`, or pass a hex, `rgb` or `hsl` string. It tints the text and icon of the hovered or focused item. Set `variant` on `ContextMenuContent` to `"default"`, `"minimal"` or `"glass"` for the surface.

## Is ContextMenu keyboard accessible?

Yes. `ContextMenuTrigger` is focusable and opens with the Menu key, `Shift+F10`, `Enter` or `Space`. Focus moves into the menu, `ArrowUp` and `ArrowDown` move between enabled items, `Home` and `End` jump to the ends, and `Enter` or `Space` runs the focused item. `Escape` closes it and returns focus to the trigger. The menu has `role="menu"` and items have `role="menuitem"`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/context-menu
