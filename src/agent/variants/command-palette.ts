import type { PageVariants } from "./types";

/**
 * Command palette: 3 palettes, each its own registry item (`command-palette-linear`,
 * `command-palette-nested`, `command-palette-ai`). The old `command-palette` item with
 * `variant` still works but installs all three. Claims come from
 * src/app/docs/[framework]/command-palette/page.mdx.
 */
export const commandPalette: PageVariants = {
  slug: "command-palette",
  intro:
    "An always-open command palette in three kinds: a grouped command list, a record's actions with drill-down sub-menus, and an Ask AI search with streamed answers. Find out what the palette should do, then offer the matching kinds.",
  gotchas: [
    "Each palette is its own item (`command-palette-linear` renders `CommandPaletteLinear`, `command-palette-nested` renders `CommandPaletteNested`, `command-palette-ai` renders `CommandPaletteAi`): install only the one the user picks. The old `command-palette` item with `variant` still works but installs all three.",
    "The palette is always open: it has no trigger, overlay or shortcut, so wrap it in the user's own dialog and `Ctrl+K` listener to overlay it.",
    "`CommandPaletteAi` does not call a model: answers are canned entries matched by keyword, so connect a real backend for real answers.",
  ],
  variants: [
    {
      id: "linear",
      label: "Linear command list",
      summary: "Grouped commands with shortcut keycaps; type to filter, arrow keys to move.",
      bestFor: ["a settings sidebar, app home or quick-actions launcher"],
      avoidIf: ["the commands act on one record with sub-menus", "you need answers to questions"],
      traits: ["grouped commands", "shortcut keycaps", "groups prop"],
      item: "command-palette-linear",
      demo: "command-palette",
      example: "Linear",
    },
    {
      id: "nested",
      label: "Nested record actions",
      summary: "Actions for one record, with Status, Assignee, Priority and Project sub-menus.",
      bestFor: ["an issue tracker or CRM record's quick actions"],
      avoidIf: ["there is no record in context", "a flat command list is enough"],
      traits: ["sub-menus", "record context", "nestedState"],
      item: "command-palette-nested",
      demo: "command-palette",
      example: "Nested",
      props: { variant: "nested" },
    },
    {
      id: "ai",
      label: "Ask AI",
      summary: "Suggested questions, then a streamed answer with citations and sources.",
      bestFor: ["a help center or docs search that answers questions"],
      avoidIf: ["you only need to run commands", "you have no answers to show"],
      traits: ["streamed answer", "citations", "canned knowledge base"],
      item: "command-palette-ai",
      demo: "command-palette",
      example: "Ask AI",
      props: { variant: "ai" },
    },
  ],
};
