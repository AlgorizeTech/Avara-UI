---
title: "Command Palette"
description: "An always-open `CommandPalette` with searchable commands, nested drill-down menus and streaming Ask AI answers. Free shadcn/ui Command Palette component."
url: https://avaraui.com/docs/nextjs/command-palette
---

# Command Palette

An always-open `CommandPalette` with searchable commands, nested drill-down menus and streaming Ask AI answers.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/command-palette-ai.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/command-palette-ai
```

### Ask AI

Suggested questions, then a streamed answer with citations and sources.

- Pass `onSelect` to react when a page or source is chosen. Answers come from a built-in knowledge base, not a model.

```tsx
"use client";

import { CommandPaletteAi } from "@/components/custom/blocks/CommandPaletteAiBlock";

export default function HelpSearch() {
  return (
    <CommandPaletteAi
      placeholder="Search or ask a question"
      onSelect={(item) => console.log("Selected:", item.id)}
    />
  );
}
```

## About Command Palette

**What it is.** A command list that sits open in your layout, in three components, each its own item: `CommandPaletteLinear` (grouped commands), `CommandPaletteNested` (sub-menus for one record) and `CommandPaletteAi` (suggested questions and streamed answers with sources).

**How it is built.** One tray with a search field, a list and a row of key hints. A single pill slides to the active row, whether the pointer or the arrow keys moved it, and rows blur in from the top down. The icons are the animated set, and nothing needs an animation library.

**When to use it.** Use it where a command list belongs on the page: a settings sidebar, an app home, a help center. For a `Ctrl+K` overlay, wrap it in your own dialog.

## For AI agents

**When to use**

- A searchable command list, a record's actions with drill-down sub-menus, or a help search that answers questions

**When not to use**

- A plain dropdown of options — use [Select](https://avaraui.com/docs/nextjs/select)

**Agent notes**

- Three items: ask the user which palette they want, then install only that one. `command-palette-linear` renders `CommandPaletteLinear`, `command-palette-nested` renders `CommandPaletteNested` and `command-palette-ai` renders `CommandPaletteAi`. Each is a named export of `@/components/custom/blocks/CommandPalette<Kind>Block`
- The old `command-palette` item and `CommandPalette` with `variant` still work, but they install all three. Do not use them in new code
- The palette is always open. It has no trigger, backdrop or shortcut, so wrap it in your own dialog and `Ctrl+K` listener to overlay it
- Pass `groups` to supply your own commands; only `CommandPaletteLinear` reads it
- Pass `contextId` and `contextTitle` to `CommandPaletteNested` to name the record
- `CommandPaletteAi` does not call a model. Answers are canned entries matched by keyword, so connect your own backend for real answers

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/command-palette

**When to use it.** An always-open command palette in three kinds: a grouped command list, a record's actions with drill-down sub-menus, and an Ask AI search with streamed answers. Find out what the palette should do, then offer the matching kinds.

**Gotchas:**

- Each palette is its own item (`command-palette-linear` renders `CommandPaletteLinear`, `command-palette-nested` renders `CommandPaletteNested`, `command-palette-ai` renders `CommandPaletteAi`): install only the one the user picks. The old `command-palette` item with `variant` still works but installs all three.
- The palette is always open: it has no trigger, overlay or shortcut, so wrap it in the user's own dialog and `Ctrl+K` listener to overlay it.
- `CommandPaletteAi` does not call a model: answers are canned entries matched by keyword, so connect a real backend for real answers.

### The 3 variants

1. **Linear command list** (`linear`): Grouped commands with shortcut keycaps; type to filter, arrow keys to move.
   - Live: https://avaraui.com/view/command-palette/linear
   - Best for: a settings sidebar, app home or quick-actions launcher
   - Avoid if: the commands act on one record with sub-menus; you need answers to questions
   - Traits: grouped commands, shortcut keycaps, groups prop
   - Install: `npx shadcn@latest add @avara-ui/command-palette-linear`
   - Docs: https://avaraui.com/docs/nextjs/command-palette#linear
2. **Nested record actions** (`nested`): Actions for one record, with Status, Assignee, Priority and Project sub-menus.
   - Live: https://avaraui.com/view/command-palette/nested
   - Best for: an issue tracker or CRM record's quick actions
   - Avoid if: there is no record in context; a flat command list is enough
   - Traits: sub-menus, record context, nestedState
   - Install: `npx shadcn@latest add @avara-ui/command-palette-nested`
   - Docs: https://avaraui.com/docs/nextjs/command-palette#nested
3. **Ask AI** (`ai`): Suggested questions, then a streamed answer with citations and sources.
   - Live: https://avaraui.com/view/command-palette/ai
   - Best for: a help center or docs search that answers questions
   - Avoid if: you only need to run commands; you have no answers to show
   - Traits: streamed answer, citations, canned knowledge base
   - Install: `npx shadcn@latest add @avara-ui/command-palette-ai`
   - Docs: https://avaraui.com/docs/nextjs/command-palette#ask-ai

## Props Reference

All three palettes take `placeholder`, `onSelect`, `className` and the standard `div` props. `groups` belongs to `CommandPaletteLinear`, and `contextId`, `contextTitle`, `nestedState` and `onNestedStateChange` to `CommandPaletteNested`. The old `CommandPalette` takes all of them plus the deprecated `variant`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | One per palette | Placeholder in the search field. |
| `groups` | `CommandPaletteGroupType[]` | `DEFAULT_COMMAND_PALETTE_GROUPS` | Grouped commands for `CommandPaletteLinear`. Each item takes `id` and `label`, plus optional `icon`, `tag`, `shortcuts`, `keywords`, `onSelect` and `disabled`. |
| `onSelect` | `(item: CommandPaletteItemType) => void` | `undefined` | Called when a command, page or source is clicked or chosen with `Enter`. |
| `contextId` | `string` | `"AVA-214"` | `CommandPaletteNested`: the record's identifier, shown beside the search field. |
| `contextTitle` | `string` | `"Rewrite the welcome email"` | `CommandPaletteNested`: the heading of the first group. |
| `nestedState` | `NestedPaletteState` | `DEFAULT_NESTED_PALETTE_STATE` | `CommandPaletteNested`: current `status`, `assignee`, `priority` and `project`. When set, it takes precedence over the palette's own copy. |
| `onNestedStateChange` | `(next: NestedPaletteState) => void` | `undefined` | `CommandPaletteNested`: called with the new state when an option is chosen. |
| `className` | `string` | `undefined` | Classes for the outer tray. It is `max-w-xl` by default. |

## Works with other components

- Put a command palette in a [Sidebar](https://avaraui.com/docs/nextjs/sidebar) or on an app home as a launcher.
- Show shortcut hints elsewhere with [Kbd](https://avaraui.com/docs/nextjs/kbd).
- Pair `CommandPaletteAi` with [AI Chat](https://avaraui.com/docs/nextjs/ai-chat) for a full conversation after the first answer.

## How do I open a command palette with Ctrl+K?

It is always open, so it has no trigger and no shortcut. Render it inside your own dialog, listen for `Ctrl+K` or `⌘K` yourself and toggle the dialog. The palette then sits in the overlay like any other content.

## How do I add my own commands?

Pass `groups`, an array of `{ heading, items }`. Each item takes `id` and `label`, plus optional `icon`, `tag`, `shortcuts`, `keywords`, `onSelect` and `disabled`. Typing filters on label, tag and keywords, and `Enter` skips disabled items. The palette-level `onSelect` also receives the chosen item.

## How do I keep the Status or Assignee a user picks?

Pass both `nestedState` and `onNestedStateChange`, and store the value in React state, starting from `DEFAULT_NESTED_PALETTE_STATE`. Without `nestedState` the palette keeps its own copy, which is lost on unmount.

## Does the Ask AI palette call a real AI model?

No. `CommandPaletteAi` is a front-end demo. It matches your question against a built-in `AI_KNOWLEDGE_BASE` by keyword, shows a skeleton for about a second, then types the canned answer with citations. Unmatched questions get a support fallback. Wire your own backend to it if you need real answers.

---

Live previews and every example: https://avaraui.com/docs/nextjs/command-palette
