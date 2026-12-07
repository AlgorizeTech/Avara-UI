---
title: "Shadcn Menubar"
description: "A floating pill menu bar for app chrome: click a title to open its menu, then slide across the bar to switch menus. Free shadcn/ui Menubar component."
url: https://avaraui.com/docs/nextjs/menubar
---

# Shadcn Menubar

A floating pill menu bar for app chrome: click a title to open its menu, then slide across the bar to switch menus. Rows carry icons, shortcut chips, checks and submenus.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/menubar.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/menubar
```

## Floating menubar

File, Edit, View and Help in one pill. Once a menu is open, hovering another title switches to it.

- Add `icon` and `shortcut` to an item for the leading icon and the key chip.
- Nest `MenubarSub` inside a menu for a flyout. Under 640 px it opens inline instead.

```tsx
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/custom/blocks/MenubarBlock";
import {
  ArchiveIcon,
  CopyIcon,
  DownloadIcon,
  FileIcon,
  FolderOpenIcon,
  Link2Icon,
  MailIcon,
  PrinterIcon,
  RotateCcwIcon,
  RotateCwIcon,
  ScissorsIcon,
  SearchIcon,
  Share2Icon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";

export default function EditorMenu() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <Menubar defaultValue="file">
        <MenubarMenu value="file">
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={FileIcon} shortcut="⌘N">New document</MenubarItem>
            <MenubarItem icon={FolderOpenIcon} shortcut="⌘O">Open…</MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger icon={Share2Icon}>Share</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem icon={MailIcon}>Email link</MenubarItem>
                <MenubarItem icon={Link2Icon}>Copy link</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem icon={DownloadIcon} shortcut="⇧⌘E">Export as PDF</MenubarItem>
            <MenubarItem icon={PrinterIcon} shortcut="⌘P">Print</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={Trash2Icon} destructive>Move to trash</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="edit">
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={RotateCcwIcon} shortcut="⌘Z">Undo</MenubarItem>
            <MenubarItem icon={RotateCwIcon} shortcut="⇧⌘Z">Redo</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={ScissorsIcon} shortcut="⌘X">Cut</MenubarItem>
            <MenubarItem icon={CopyIcon} shortcut="⌘C">Copy</MenubarItem>
            <MenubarItem icon={SearchIcon} shortcut="⌘F">Find…</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="view">
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem defaultChecked>Show toolbar</MenubarCheckboxItem>
            <MenubarCheckboxItem>Show ruler</MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarLabel>Zoom</MenubarLabel>
            <MenubarRadioGroup defaultValue="100">
              <MenubarRadioItem value="75">75%</MenubarRadioItem>
              <MenubarRadioItem value="100">100%</MenubarRadioItem>
              <MenubarRadioItem value="150">150%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="help">
          <MenubarTrigger>Help</MenubarTrigger>
          <MenubarContent align="end">
            <MenubarItem icon={ArchiveIcon}>What&apos;s new</MenubarItem>
            <MenubarItem icon={SearchIcon} shortcut="⌘/">Search help</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}
```

## Window menubar

A full-width strip at the top of an app window. The open menu is a raised chip on a gray track.

- Set `variant` to `window` for the docked strip. Put it inside your own card.

```tsx
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/custom/blocks/MenubarBlock";
import {
  CopyIcon,
  InfoIcon,
  LogOutIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "@/components/custom/ui/animated-icons";

export default function WindowMenu() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-[1.75rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <Menubar variant="window" defaultValue="profiles">
        <MenubarMenu value="app">
          <MenubarTrigger>Nexus</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={InfoIcon}>About Nexus</MenubarItem>
            <MenubarItem icon={SettingsIcon} shortcut="⌘,">Settings</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={LogOutIcon} shortcut="⌘Q">Quit</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="edit">
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={RotateCcwIcon} shortcut="⌘Z">Undo</MenubarItem>
            <MenubarItem icon={RotateCwIcon} shortcut="⇧⌘Z">Redo</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={CopyIcon} shortcut="⌘C">Copy</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="view">
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={ZoomInIcon} shortcut="⌘+">Zoom in</MenubarItem>
            <MenubarItem icon={ZoomOutIcon} shortcut="⌘−">Zoom out</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="profiles">
          <MenubarTrigger>Profiles</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Switch profile</MenubarLabel>
            <MenubarRadioGroup defaultValue="work">
              <MenubarRadioItem value="personal">Personal</MenubarRadioItem>
              <MenubarRadioItem value="work">Work</MenubarRadioItem>
              <MenubarRadioItem value="guest">Guest</MenubarRadioItem>
            </MenubarRadioGroup>
            <MenubarSeparator />
            <MenubarItem icon={UsersIcon}>Manage profiles…</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-[#F7F7F6] text-muted-foreground dark:bg-background/50">
          <UserIcon className="size-5" />
        </span>
        <p className="text-sm font-medium text-foreground">Workspace</p>
        <p className="max-w-xs text-xs text-muted-foreground">Open a menu, then slide across the bar to switch between them.</p>
      </div>
    </div>
  );
}
```

## About Shadcn Menubar

**What it is.** `Menubar` is the application menu bar from desktop software, rebuilt as a floating pill. A pill slides to the open title, a fainter pill follows the pointer, and each menu blurs in with its rows arriving top to bottom.

**How it is built.** Plain React, Tailwind and the shared animated icons, with no animation library. The pills use CSS transitions on the Soft settle curve, panels and rows use the Web Animations API, and everything reads the shadcn theme tokens. `prefers-reduced-motion` shows the end state at once.

**When to use it.** Use it for command menus in editors, dashboards and tools. For links to pages on a website, take [Navigation Menu](https://avaraui.com/docs/reactjs/navigation) instead. The bar scrolls sideways under 640 px, and panels clamp to the screen.

## For AI agents

**When to use**

- File, Edit and View style command menus for an editor, dashboard or web app
- Grouped actions with shortcuts, checks, radio choices and submenus

**When not to use**

- Site navigation with links and mega panels, use [Navigation Menu](https://avaraui.com/docs/reactjs/navigation)
- A panel on a single button, use [Popover](https://avaraui.com/docs/reactjs/popover)
- Right-click actions, use [Context Menu](https://avaraui.com/docs/reactjs/context-menu)

**Agent notes**

- Installs via `menubar` (`@/components/custom/blocks/MenubarBlock`). `variant` is `floating` (white pill, default) or `window` (full-width strip for the top of an app card); ask the user which one fits.
- Keep the hierarchy `Menubar` → `MenubarMenu` (unique `value`) → `MenubarTrigger` + `MenubarContent` → items. Handle a row with `onSelect`; call `event.preventDefault()` to keep the menu open.
- Icons come from `@/components/custom/ui/animated-icons` and install with the item.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/menubar

**When to use it.** A menu bar with dropdown menus, either a floating white pill or a docked strip for the top of an app window.

**Gotchas:**

- Both are looks of the one `menubar` item: install it once and set `variant`.
- `window` fills its container, so put it inside your own card.

### The 2 variants

1. **Floating menubar** (`floating`): A white pill that floats over the page.
   - Live: https://avaraui.com/view/menubar/floating
   - Best for: editors and tools where the bar sits over content
   - Avoid if: the bar should dock to the top of an app card
   - Traits: white pill, default look
   - Install: `npx shadcn@latest add @avara-ui/menubar`
   - Docs: https://avaraui.com/docs/nextjs/menubar#floating-menubar
2. **Window menubar** (`window`): A full-width strip at the top of an app window, with the open menu as a raised chip.
   - Live: https://avaraui.com/view/menubar/window
   - Best for: desktop-style app mockups and dashboards
   - Avoid if: you want a free-standing bar
   - Traits: full-width strip, docked, gray track
   - Install: `npx shadcn@latest add @avara-ui/menubar`
   - Set these props: `{"variant":"window"}`
   - Docs: https://avaraui.com/docs/nextjs/menubar#window-menubar

## Props Reference

| Part | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Menubar` | `variant` | `"floating" \| "window"` | `"floating"` | Skin of the bar: a floating white pill, or a docked strip that fills its card. |
| `Menubar` | `value` | `string \| null` | `undefined` | The open menu's value. Pass it to control which menu is open. |
| `Menubar` | `defaultValue` | `string \| null` | `null` | The menu that starts open when uncontrolled. |
| `Menubar` | `onValueChange` | `(value: string \| null) => void` | - | Runs when a menu opens, switches or closes. |
| `MenubarMenu` | `value` | `string` | Required | Ties a trigger to its panel and names the menu. |
| `MenubarContent` | `align` | `"start" \| "end"` | `"start"` | Which edge of the trigger the panel lines up with. |
| `MenubarItem` | `icon` | `IconComponent` | - | An animated icon at the start of the row. |
| `MenubarItem` | `shortcut` | `string` | - | A key chip at the end of the row. Hidden under 640 px. |
| `MenubarItem` | `onSelect` | `(event: Event) => void` | - | Runs on click or Enter. `event.preventDefault()` keeps the menu open. |
| `MenubarItem` | `destructive` | `boolean` | `false` | The red tone for deleting or signing out. |
| `MenubarItem` | `inset` | `boolean` | `false` | Indents a row with no icon to line up with rows that have one. |
| `MenubarCheckboxItem` | `checked` | `boolean` | `defaultChecked` | Controlled state, with `onCheckedChange`. |
| `MenubarRadioGroup` | `value` | `string` | `defaultValue` | The chosen radio value, with `onValueChange`. |
| `MenubarRadioItem` | `value` | `string` | Required | This row's value inside the group. |

## Works with other components

- Use [Navigation Menu](https://avaraui.com/docs/reactjs/navigation) for website links and mega panels, and Menubar for in-app commands.
- Pair it with [Command Palette](https://avaraui.com/docs/reactjs/command-palette) so the same actions also answer to a search.
- Use [Context Menu](https://avaraui.com/docs/reactjs/context-menu) for right-click actions on the canvas or a row.

## Why was the name Menubar kept?

It is the standard term for this pattern: the ARIA `menubar` role, and the name used by shadcn/ui, Radix and Base UI. It still means an app command bar, so link navigation lives in [Navigation Menu](https://avaraui.com/docs/reactjs/navigation).

## How does keyboard navigation work?

The bar is one tab stop. `ArrowLeft` and `ArrowRight` move between titles, and `ArrowDown`, `Enter` or `Space` opens a menu with focus on the first row. Inside a menu the arrows, `Home` and `End` move between rows, `ArrowRight` opens a submenu, and `Escape` closes it and returns focus to the title.

## How do I keep a menu open after a click?

Call `event.preventDefault()` inside `onSelect`. Checkbox and radio rows close like any row, so add the call when a user is likely to toggle several in a row.

## How does it behave on small screens?

Titles and rows use smaller type under 640 px, the bar scrolls sideways if the titles do not fit, shortcut chips are hidden, and panels clamp 8 px from each screen edge. Submenus open inline under their row instead of as a flyout.

## Can I put a logo or status in the bar?

Yes. The bar is a flex row, so any element you place beside the `MenubarMenu` blocks sits next to the titles; give a trailing one `ml-auto`.

## Where did `MenubarShortcut` go?

The shortcut is the `shortcut` prop on an item, so it arrives with its row.

---

Live previews and every example: https://avaraui.com/docs/nextjs/menubar
