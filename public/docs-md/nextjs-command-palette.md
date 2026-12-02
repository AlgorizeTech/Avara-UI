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
npx shadcn@latest add https://avaraui.com/r/command-palette.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/command-palette
```

## Linear

Grouped commands with shortcut keycaps. Type to filter, arrow keys to move.

- Pass `groups` to supply your own commands.

```tsx
"use client";

import { CommandPalette } from "@/components/custom/blocks/CommandPaletteBlock";

export default function QuickActions() {
  return (
    <CommandPalette
      variant="linear"
      placeholder="Search pages, projects and actions"
      onSelect={(item) => console.log("Selected:", item.id)}
    />
  );
}
```

## Nested

Actions for one record, with Status, Assignee, Priority and Project sub-menus.

- Use `variant="nested"` for drill-down sub-menus. Backspace goes back.
- `nestedState` holds the current values, so keep it in state.

```tsx
"use client";

import { useState } from "react";
import {
  CommandPalette,
  DEFAULT_NESTED_PALETTE_STATE,
  type NestedPaletteState,
} from "@/components/custom/blocks/CommandPaletteBlock";

export default function IssueActions() {
  const [issue, setIssue] = useState<NestedPaletteState>(
    DEFAULT_NESTED_PALETTE_STATE,
  );

  return (
    <CommandPalette
      variant="nested"
      contextId="AVA-214"
      contextTitle="Rewrite the welcome email"
      nestedState={issue}
      onNestedStateChange={setIssue}
    />
  );
}
```

## Ask AI

Suggested questions, then a streamed answer with citations and sources.

- Use `variant="ai"` for Ask AI. Answers come from a built-in knowledge base, not a model.

```tsx
"use client";

import { CommandPalette } from "@/components/custom/blocks/CommandPaletteBlock";

export default function HelpSearch() {
  return (
    <CommandPalette
      variant="ai"
      placeholder="Search or ask a question"
      onSelect={(item) => console.log("Selected:", item.id)}
    />
  );
}
```

## About Command Palette

**What it is.** `CommandPalette` is a command list that sits open in your layout, in three `variant` presets: `linear` (grouped commands), `nested` (sub-menus for one record) and `ai` (suggested questions and streamed answers with sources).

**How it is built.** One tray with a search field, a list and a row of key hints. A single pill slides to the active row, whether the pointer or the arrow keys moved it, and rows blur in from the top down. The icons are the animated set, and nothing needs an animation library.

**When to use it.** Use it where a command list belongs on the page: a settings sidebar, an app home, a help center. For a `Ctrl+K` overlay, wrap it in your own dialog.

## For AI agents

**When to use**

- A searchable command list, a record's actions with drill-down sub-menus, or a help search that answers questions

**When not to use**

- A plain dropdown of options — use [Select](https://avaraui.com/docs/nextjs/select)

**Agent notes**

- Named export: `import { CommandPalette } from "@/components/custom/blocks/CommandPaletteBlock"`
- The palette is always open. It has no trigger, backdrop or shortcut, so wrap it in your own dialog and `Ctrl+K` listener to overlay it
- Pass `groups` to supply your own commands; only `variant="linear"` reads it
- Pass `contextId` and `contextTitle` with `variant="nested"` to name the record
- `variant="ai"` does not call a model. Answers are canned entries matched by keyword, so connect your own backend for real answers

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"linear" \| "nested" \| "ai"` | `"linear"` | The palette: grouped commands, drill-down sub-menus for one record, or Ask AI. |
| `placeholder` | `string` | By variant | Placeholder in the search field. |
| `groups` | `CommandPaletteGroupType[]` | `DEFAULT_COMMAND_PALETTE_GROUPS` | Grouped commands for `linear`. Each item takes `id` and `label`, plus optional `icon`, `tag`, `shortcuts`, `keywords`, `onSelect` and `disabled`. |
| `onSelect` | `(item: CommandPaletteItemType) => void` | `undefined` | Called when a command, page or source is clicked or chosen with `Enter`. |
| `contextId` | `string` | `"AVA-214"` | `nested`: the record's identifier, shown beside the search field. |
| `contextTitle` | `string` | `"Rewrite the welcome email"` | `nested`: the heading of the first group. |
| `nestedState` | `NestedPaletteState` | `DEFAULT_NESTED_PALETTE_STATE` | `nested`: current `status`, `assignee`, `priority` and `project`. When set, it takes precedence over the palette's own copy. |
| `onNestedStateChange` | `(next: NestedPaletteState) => void` | `undefined` | `nested`: called with the new state when an option is chosen. |
| `className` | `string` | `undefined` | Classes for the outer tray. It is `max-w-xl` by default. |

## Works with other components

- Put `CommandPalette` in a [Sidebar](https://avaraui.com/docs/nextjs/sidebar) or on an app home as a launcher.
- Show shortcut hints elsewhere with [Kbd](https://avaraui.com/docs/nextjs/kbd).
- Pair `variant="ai"` with [AI Chat](https://avaraui.com/docs/nextjs/ai-chat) for a full conversation after the first answer.

## How do I open CommandPalette with Ctrl+K?

It is always open, so it has no trigger and no shortcut. Render it inside your own dialog, listen for `Ctrl+K` or `⌘K` yourself and toggle the dialog. The palette then sits in the overlay like any other content.

## How do I add my own commands?

Pass `groups`, an array of `{ heading, items }`. Each item takes `id` and `label`, plus optional `icon`, `tag`, `shortcuts`, `keywords`, `onSelect` and `disabled`. Typing filters on label, tag and keywords, and `Enter` skips disabled items. The palette-level `onSelect` also receives the chosen item.

## How do I keep the Status or Assignee a user picks?

Pass both `nestedState` and `onNestedStateChange`, and store the value in React state, starting from `DEFAULT_NESTED_PALETTE_STATE`. Without `nestedState` the palette keeps its own copy, which is lost on unmount.

## Does the Ask AI variant call a real AI model?

No. `variant="ai"` is a front-end demo. It matches your question against a built-in `AI_KNOWLEDGE_BASE` by keyword, shows a skeleton for about a second, then types the canned answer with citations. Unmatched questions get a support fallback. Wire your own backend to it if you need real answers.

---

Live previews and every example: https://avaraui.com/docs/nextjs/command-palette
