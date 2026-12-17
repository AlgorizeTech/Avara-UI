import type { PageVariants } from "./types";

/**
 * Support dashboard family: the classic workspace (the looks of the `support-dashboard`
 * item, chosen with `layout` and `variant`; demo `support`) and the modern
 * `support-desk` item (demo `support-desk`).
 * Claims come from src/app/docs/[framework]/support-dashboard/page.mdx.
 */
export const supportDashboard: PageVariants = {
  slug: "support-dashboard",
  intro:
    "Helpdesk and support dashboards. A modern support desk (urgency-sorted queue, SLA timers, AI reply, customer panel), plus the classic three-pane ticket workspace, a table view and a glass style, all in the same soft look.",
  gotchas: [
    "`support-desk` is its own item with its own data (`DeskTicket[]`); the other three are looks of the one `support-dashboard` item (`SupportData`). Install only the one the user picks.",
    "For the three `support-dashboard` looks, set `layout` and `variant` from the index (the default ticket workspace needs neither).",
    "`color` is a fixed set of presets (`primary`, `indigo`, `rose`, `emerald`, `zinc`), not a hex value. `bgImage` sets the photo behind the glass look.",
  ],
  variants: [
    {
      id: "support-desk",
      group: "Modern desk",
      label: "Support desk",
      summary: "A queue sorted by urgency with SLA timers, a thread with reply and internal-note modes, AI summary and suggested reply, macros and a customer panel.",
      bestFor: ["a SaaS agent inbox working against response targets", "teams that want AI-assisted replies"],
      avoidIf: ["you want a glass look", "you only need a table overview of tickets"],
      traits: ["SLA timers", "internal notes", "AI summary and reply", "macros", "customer panel", "keyboard shortcuts", "uses the `support-desk` item"],
      item: "support-desk",
      demo: "support-desk",
      example: "Support desk",
      props: {},
    },
    {
      id: "ticket-workspace",
      group: "Plain layouts",
      label: "Ticket workspace",
      summary: "A three-pane drill-down: inbox, conversation thread and a details pane, with status, assignee and priority menus.",
      bestFor: ["agents who work through tickets one conversation at a time"],
      avoidIf: ["you want an overview of many tickets at once"],
      traits: ["inbox", "conversation thread", "properties pane", "uses the `support-dashboard` item"],
      item: "support-dashboard",
      demo: "support",
      example: "Ticket workspace",
      props: { layout: "chat", variant: "default" },
    },
    {
      id: "table-view",
      group: "Plain layouts",
      label: "Table view",
      summary: "The same tickets as a list under three totals that are computed from the ticket data. A row opens the conversation.",
      bestFor: ["managers who want an overview of many tickets"],
      avoidIf: ["agents need to read and reply to conversations in place"],
      traits: ["ticket table", "totals", "uses the `support-dashboard` item"],
      item: "support-dashboard",
      demo: "support",
      example: "Table view",
      props: { layout: "table", variant: "default" },
      setProps: { layout: "table" },
    },
    {
      id: "glass",
      group: "Glass styles",
      label: "Glass workspace",
      summary: "The ticket workspace as a frosted card floating over a photo.",
      bestFor: ["an atmospheric dashboard over a gradient or image background"],
      avoidIf: ["you want flat, opaque panes"],
      traits: ["frosted card", "backdrop blur", "photo backdrop", "uses the `support-dashboard` item"],
      item: "support-dashboard",
      demo: "support",
      example: "Glass",
      props: { layout: "chat", variant: "glass" },
      setProps: { variant: "glass" },
    },
  ],
};
