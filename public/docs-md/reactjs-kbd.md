---
title: "Shadcn Kbd"
description: "Soft raised keycaps that know your platform, blur in key by key, and press down when the real keys do. Free shadcn/ui Kbd component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/kbd
---

# Shadcn Kbd

Soft raised keycaps that know your platform, blur in key by key, and press down when the real keys do.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/kbd.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/kbd
```

## Shortcut

A whole combination in one tag. `mod` shows ⌘ on a Mac and Ctrl everywhere else.

- `keys="mod+k"` is the combination, keys joined with `+`.

```tsx
import { Shortcut } from "@/components/custom/blocks/KbdBlock";

export default function SearchHint() {
  return <Shortcut keys="mod+k" size="lg" />;
}
```

## Text legends

The same keys spelled out. Pick whichever suits your product; icons are the default.

- `legend="text"` writes Ctrl, Shift and Enter as words instead of drawing icons.

```tsx
import { Shortcut } from "@/components/custom/blocks/KbdBlock";

export default function TextLegends() {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-4 p-4 sm:p-6 md:p-8">
        <Shortcut keys="mod+k" legend="text" size="lg" />
        <Shortcut keys="mod+shift+enter" legend="text" size="lg" />
      </div>
    </div>
  );
}
```

## Single keys

`Kbd` is the bare keycap. Give it an `icon`, or text as children.

```tsx
import { Kbd } from "@/components/custom/blocks/KbdBlock";

export default function SingleKeys() {
  return (
    <div className="flex items-center gap-3">
      <Kbd icon="command" />
      <Kbd icon="shift" />
      <Kbd icon="tab" />
      <Kbd icon="enter" />
      <Kbd>K</Kbd>
      <Kbd>Esc</Kbd>
    </div>
  );
}
```

## Sizes

- `size="sm" | "md" | "lg"` scales the keycap, and its text steps down a notch on narrow screens.

```tsx
import { Shortcut } from "@/components/custom/blocks/KbdBlock";

export default function Sizes() {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-4 p-4 sm:p-6 md:p-8">
        <Shortcut keys="mod+shift+p" size="sm" />
        <Shortcut keys="mod+shift+p" size="md" />
        <Shortcut keys="mod+shift+p" size="lg" />
      </div>
    </div>
  );
}
```

## Live keys

The caps press down while you hold the real keys.

- `listen` tracks the keyboard while mounted.

```tsx
import { Shortcut } from "@/components/custom/blocks/KbdBlock";

export default function LiveKeys() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Shortcut keys="mod+shift+k" size="lg" listen />
      <p className="text-center text-xs text-muted-foreground sm:text-sm">
        Hold the keys on your keyboard.
      </p>
    </div>
  );
}
```

## Inline in text

```tsx
import { Shortcut } from "@/components/custom/blocks/KbdBlock";

export default function InlineHint() {
  return (
    <p className="text-center text-sm leading-8 text-foreground/80">
      Press <Shortcut keys="mod+k" size="sm" /> to search, or{" "}
      <Shortcut keys="esc" size="sm" /> to close.
    </p>
  );
}
```

## Cheat sheet

A tray of shortcuts with a sliding Mac / Windows switch.

- `items` is the list of `{ label, keys }` rows.

```tsx
import { ShortcutList } from "@/components/custom/blocks/KbdBlock";

export default function EditorShortcuts() {
  return (
    <ShortcutList
      title="Editor shortcuts"
      items={[
        { label: "Command palette", keys: "mod+k" },
        { label: "Quick open", keys: "mod+p" },
        { label: "Toggle sidebar", keys: "mod+b" },
        { label: "Find in files", keys: "mod+shift+f" },
        { label: "Close tab", keys: "mod+w" },
        { label: "Dismiss", keys: "esc" },
      ]}
    />
  );
}
```

## About Shadcn Kbd

**What it is.** Three parts for showing keyboard shortcuts: `Kbd` (one raised keycap), `Shortcut` (a whole combination such as `mod+shift+k`) and `ShortcutList` (a labelled cheat sheet). `Shortcut` swaps `mod` for ⌘ or Ctrl by platform, and `listen` presses the caps down while the real keys are held.

**How it is built.** Native `<kbd>` elements, with hand-drawn icons that draw themselves in and nudge when pressed, on the theme tokens `bg-card` and `text-foreground`, lit by a soft shadow instead of a border. Keys blur in one by one and again when the platform changes, using the Web Animations API, so there is no animation dependency. `ShortcutList` has a sliding pill for the Mac / Windows switch and a hover pill for its rows. Reduced motion shows the end state at once.

**When to use it.** Use it beside menu items, search triggers, tooltips, command palettes and help screens. Pick `size="sm"` inside prose and `lg` for a hero hint.

## For AI agents

**When to use**

- Showing a keyboard shortcut (`⌘ K`, `Esc`, `Ctrl Shift P`) in a menu, tooltip, search trigger or help screen
- A cheat sheet of shortcuts with a Mac / Windows switch

**When not to use**

- A control the user clicks: use [Button](https://avaraui.com/docs/reactjs/button)
- A palette of searchable commands: use [Command Palette](https://avaraui.com/docs/reactjs/command-palette)

**Agent notes**

- Named exports: `import { Kbd, Shortcut, ShortcutList } from "@/components/custom/blocks/KbdBlock"`. There is no default export.
- Prefer `<Shortcut keys="mod+k" />` over several `Kbd`. Keys are joined with `+`, or pass an array to include a literal `+` key.
- `legend` is `"icon"` (default) or `"text"`. Icons exist for command, shift, enter, tab, backspace, space, windows and the arrows. Control, Option/Alt, Esc and letters are always text.
- Components only display shortcuts. Register the real key handler yourself.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Kbd size` | `"sm" \| "md" \| "lg"` | `"md"` | Keycap height, padding and font size. |
| `Kbd pressed` | `boolean` | `false` | Draws the key pushed down. |
| `Shortcut keys` | `string \| string[]` | required | The combination, such as `"mod+shift+k"`. Known names (`mod`, `cmd`, `ctrl`, `shift`, `alt`, `enter`, `esc`, `tab`, `backspace`, `space`, arrows) get platform legends. |
| `Kbd icon` | `KeyIconName` | `undefined` | Draws a key icon instead of `children`. |
| `Shortcut legend` | `"icon" \| "text"` | `"icon"` | Icons for Command, Shift, Enter, Tab, arrows and similar, or words (`Ctrl`, `Shift`). |
| `Shortcut size` | `"sm" \| "md" \| "lg"` | `"md"` | Size of every keycap. |
| `Shortcut platform` | `"auto" \| "mac" \| "windows"` | `"auto"` | Which legends to show. `"auto"` reads the OS after mount. |
| `Shortcut listen` | `boolean` | `false` | Presses keys down while the real keys are held. |
| `Shortcut animate` | `boolean` | `true` | Blurs the keys in on mount and on platform change. |
| `ShortcutList items` | `{ label: string; keys: string \| string[] }[]` | required | The rows of the sheet. |
| `ShortcutList title` | `string` | `"Keyboard shortcuts"` | Heading of the tray. |
| `ShortcutList platform` | `"mac" \| "windows"` | OS, then the visitor's pick | Controls the switch. Pair with `onPlatformChange`. |

## Works with other components

- Put `Shortcut` in [Command Palette](https://avaraui.com/docs/reactjs/command-palette) item rows and search triggers.
- Add it to [Tooltip](https://avaraui.com/docs/reactjs/tooltip) content to surface the shortcut on hover.

## How do I show Cmd+K on Mac and Ctrl+K on Windows?

Write `<Shortcut keys="mod+k" />`. `mod` becomes ⌘ on Mac, iPhone and iPad and Ctrl elsewhere, decided after mount so server and client markup match. Until then the keys are hidden, then blur in.

## Why is the component still called Kbd?

It renders native `<kbd>` elements, and Kbd is the name shadcn/ui, Mantine and HeroUI use, so people find it by that name. `Shortcut` is the part you will use most.

## Does Shortcut run my shortcut?

No. It only draws keys. Register the handler in your own code, then show the same combination with `Shortcut`.

## How does the live press effect work?

With `listen`, the component adds `keydown`, `keyup` and `blur` listeners on `window` while mounted. A key is drawn pressed while its real key or modifier is held, and everything releases when the window loses focus.

## How do I show a literal plus key?

A string splits on `+`, so pass an array instead: `keys={["mod", "+"]}`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/kbd
