---
title: "Shadcn Support Dashboard"
description: "A helpdesk and support dashboard with a ticket workspace and a table view, in default, glass and liquid-glass styles. Free shadcn/ui Support Dashboard."
url: https://avaraui.com/docs/nextjs/support-dashboard
---

# Shadcn Support Dashboard

A helpdesk dashboard with a chat view and a table view over the same tickets.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/support-dashboard.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/support-dashboard
```

### Table view

- Set `layout="table"` to re-present the same tickets as a sortable list under metric cards — those are computed from `data.tickets`, not passed in.

```tsx
import SupportDashboard, {
  type SupportData,
} from "@/components/custom/blocks/Support-dashboard";

const data: SupportData = {
  header: {
    title: "Sales Tickets",
    subtitle: "All Open",
  },
  filters: [
    { id: "status", label: "Open", count: 99, icon: "Inbox" },
    { id: "sort", label: "Newest", count: null, icon: "Clock" },
  ],
  emptyState: {
    greetingPrefix: "Hey",
    userName: "Agent",
    message: "Time to help the people who need us most",
  },
  replySection: {
    tabs: ["Reply", "Note"],
    placeholder: "Type your message here...",
    buttonText: "Send",
  },
  detailsSection: {
    tabs: ["User", "Company"],
    dropdownOptions: {
      status: ["Open", "Pending", "Resolved", "Closed"],
      group: ["Sales", "Support", "Billing"],
      assignedTo: ["Mark Probert", "Unassigned", "Sarah Jenkins"],
      priority: ["Low", "Medium", "High", "Urgent"],
      type: ["Bug", "Feature Request", "Question", "Billing"],
    },
  },
  tickets: [
    {
      id: "#6493",
      title: "THW - New email template creation",
      author: "Darren Adams",
      company: "Headboard Workshop",
      initials: "DA",
      color: "bg-blue-600",
      status: "open",
      time: "10m ago",
      contact: {
        name: "Darren Adams",
        email: "danadams@gmail.com",
        phone: "Add Phone",
        identifier: "Dan_adam",
      },
      sla: {
        firstResponse: "by Wed, 03 Jul 2019, 10:00 AM",
        resolution: "by Wed, 03 Jul 2019, 01:00 PM",
      },
      properties: {
        status: "Open",
        group: "Sales",
        assignedTo: "Mark Probert",
        priority: "Medium",
        type: "Bug",
      },
      chatHistory: [
        {
          id: 1,
          type: "received",
          sender: "Darren Adams",
          initials: "DA",
          color: "bg-blue-600",
          message: "Graphics Designer Needs...",
          time: "3 days ago",
          showAvatar: true,
        },
        {
          id: 2,
          type: "received",
          sender: "Darren Adams",
          initials: "DA",
          color: "bg-blue-600",
          message:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad",
          time: "3 days ago",
          showAvatar: false,
        },
        {
          id: 3,
          type: "sent",
          sender: "Mark Probert",
          initials: "MP",
          color: "bg-indigo-500",
          message: "We are reviewing the graphic designer needs.",
          time: "2 days ago",
          showAvatar: false,
        },
      ],
    },
    {
      id: "#6494",
      title: "Billing issue with Pro plan upgrade",
      author: "Sarah Jenkins",
      company: "TechFlow Inc.",
      initials: "SJ",
      color: "bg-emerald-600",
      status: "resolved",
      time: "1h ago",
      contact: {
        name: "Sarah Jenkins",
        email: "sarah.j@techflow.inc",
        phone: "+1 555-0198",
        identifier: "sarah_tech",
      },
      sla: {
        firstResponse: "by Mon, 15 Aug 2023, 09:00 AM",
        resolution: "by Tue, 16 Aug 2023, 05:00 PM",
      },
      properties: {
        status: "Resolved",
        group: "Billing",
        assignedTo: "Unassigned",
        priority: "Urgent",
        type: "Billing",
      },
      chatHistory: [
        {
          id: 1,
          type: "received",
          sender: "Sarah Jenkins",
          initials: "SJ",
          color: "bg-emerald-600",
          message: "I was double charged for the Pro plan upgrade.",
          time: "1h ago",
          showAvatar: true,
        },
      ],
    },
  ],
};

export default function TicketTable() {
  return (
    <div className="w-full flex items-center justify-center">
      <SupportDashboard
        variant="default"
        color="primary"
        layout="table"
        data={data}
      />
    </div>
  );
}
```

### Glass

- Set `variant="glass"` for translucent panes with backdrop blur.
- `color` here is a **fixed set** — unlike the other blocks it takes no hex, and unrecognised values fall back to `indigo`.

```tsx
import SupportDashboard, {
  type SupportData,
} from "@/components/custom/blocks/Support-dashboard";

const data: SupportData = {
  header: {
    title: "Sales Tickets",
    subtitle: "All Open",
  },
  filters: [
    { id: "status", label: "Open", count: 99, icon: "Inbox" },
    { id: "sort", label: "Newest", count: null, icon: "Clock" },
  ],
  emptyState: {
    greetingPrefix: "Hey",
    userName: "Agent",
    message: "Time to help the people who need us most",
  },
  replySection: {
    tabs: ["Reply", "Note"],
    placeholder: "Type your message here...",
    buttonText: "Send",
  },
  detailsSection: {
    tabs: ["User", "Company"],
    dropdownOptions: {
      status: ["Open", "Pending", "Resolved", "Closed"],
      group: ["Sales", "Support", "Billing"],
      assignedTo: ["Mark Probert", "Unassigned", "Sarah Jenkins"],
      priority: ["Low", "Medium", "High", "Urgent"],
      type: ["Bug", "Feature Request", "Question", "Billing"],
    },
  },
  tickets: [
    {
      id: "#6493",
      title: "THW - New email template creation",
      author: "Darren Adams",
      company: "Headboard Workshop",
      initials: "DA",
      color: "bg-blue-600",
      status: "open",
      time: "10m ago",
      contact: {
        name: "Darren Adams",
        email: "danadams@gmail.com",
        phone: "Add Phone",
        identifier: "Dan_adam",
      },
      sla: {
        firstResponse: "by Wed, 03 Jul 2019, 10:00 AM",
        resolution: "by Wed, 03 Jul 2019, 01:00 PM",
      },
      properties: {
        status: "Open",
        group: "Sales",
        assignedTo: "Mark Probert",
        priority: "Medium",
        type: "Bug",
      },
      chatHistory: [
        {
          id: 1,
          type: "received",
          sender: "Darren Adams",
          initials: "DA",
          color: "bg-blue-600",
          message: "Graphics Designer Needs...",
          time: "3 days ago",
          showAvatar: true,
        },
        {
          id: 2,
          type: "received",
          sender: "Darren Adams",
          initials: "DA",
          color: "bg-blue-600",
          message:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad",
          time: "3 days ago",
          showAvatar: false,
        },
        {
          id: 3,
          type: "sent",
          sender: "Mark Probert",
          initials: "MP",
          color: "bg-indigo-500",
          message: "We are reviewing the graphic designer needs.",
          time: "2 days ago",
          showAvatar: false,
        },
      ],
    },
    {
      id: "#6494",
      title: "Billing issue with Pro plan upgrade",
      author: "Sarah Jenkins",
      company: "TechFlow Inc.",
      initials: "SJ",
      color: "bg-emerald-600",
      status: "resolved",
      time: "1h ago",
      contact: {
        name: "Sarah Jenkins",
        email: "sarah.j@techflow.inc",
        phone: "+1 555-0198",
        identifier: "sarah_tech",
      },
      sla: {
        firstResponse: "by Mon, 15 Aug 2023, 09:00 AM",
        resolution: "by Tue, 16 Aug 2023, 05:00 PM",
      },
      properties: {
        status: "Resolved",
        group: "Billing",
        assignedTo: "Unassigned",
        priority: "Urgent",
        type: "Billing",
      },
      chatHistory: [
        {
          id: 1,
          type: "received",
          sender: "Sarah Jenkins",
          initials: "SJ",
          color: "bg-emerald-600",
          message: "I was double charged for the Pro plan upgrade.",
          time: "1h ago",
          showAvatar: true,
        },
      ],
    },
  ],
};

export default function GlassDashboard() {
  return (
    <div className="w-full flex items-center justify-center">
      <SupportDashboard
        variant="glass"
        color="primary"
        layout="chat"
        data={data}
      />
    </div>
  );
}
```

### Liquid glass

- Set `variant="liquid-glass"` for an interactive multi-layered liquid glass stack with dynamic SVG displacement waves, specular edge highlights, and high-contrast styling.

```tsx
import SupportDashboard, {
  type SupportData,
} from "@/components/custom/blocks/Support-dashboard";

const data: SupportData = {
  header: {
    title: "Sales Tickets",
    subtitle: "All Open",
  },
  filters: [
    { id: "status", label: "Open", count: 99, icon: "Inbox" },
    { id: "sort", label: "Newest", count: null, icon: "Clock" },
  ],
  emptyState: {
    greetingPrefix: "Hey",
    userName: "Agent",
    message: "Time to help the people who need us most",
  },
  replySection: {
    tabs: ["Reply", "Note"],
    placeholder: "Type your message here...",
    buttonText: "Send",
  },
  detailsSection: {
    tabs: ["User", "Company"],
    dropdownOptions: {
      status: ["Open", "Pending", "Resolved", "Closed"],
      group: ["Sales", "Support", "Billing"],
      assignedTo: ["Mark Probert", "Unassigned", "Sarah Jenkins"],
      priority: ["Low", "Medium", "High", "Urgent"],
      type: ["Bug", "Feature Request", "Question", "Billing"],
    },
  },
  tickets: [
    {
      id: "#6493",
      title: "THW - New email template creation",
      author: "Darren Adams",
      company: "Headboard Workshop",
      initials: "DA",
      color: "bg-blue-600",
      status: "open",
      time: "10m ago",
      contact: {
        name: "Darren Adams",
        email: "danadams@gmail.com",
        phone: "Add Phone",
        identifier: "Dan_adam",
      },
      sla: {
        firstResponse: "by Wed, 03 Jul 2019, 10:00 AM",
        resolution: "by Wed, 03 Jul 2019, 01:00 PM",
      },
      properties: {
        status: "Open",
        group: "Sales",
        assignedTo: "Mark Probert",
        priority: "Medium",
        type: "Bug",
      },
      chatHistory: [
        {
          id: 1,
          type: "received",
          sender: "Darren Adams",
          initials: "DA",
          color: "bg-blue-600",
          message: "Graphics Designer Needs...",
          time: "3 days ago",
          showAvatar: true,
        },
        {
          id: 2,
          type: "received",
          sender: "Darren Adams",
          initials: "DA",
          color: "bg-blue-600",
          message:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad",
          time: "3 days ago",
          showAvatar: false,
        },
        {
          id: 3,
          type: "sent",
          sender: "Mark Probert",
          initials: "MP",
          color: "bg-indigo-500",
          message: "We are reviewing the graphic designer needs.",
          time: "2 days ago",
          showAvatar: false,
        },
      ],
    },
    {
      id: "#6494",
      title: "Billing issue with Pro plan upgrade",
      author: "Sarah Jenkins",
      company: "TechFlow Inc.",
      initials: "SJ",
      color: "bg-emerald-600",
      status: "resolved",
      time: "1h ago",
      contact: {
        name: "Sarah Jenkins",
        email: "sarah.j@techflow.inc",
        phone: "+1 555-0198",
        identifier: "sarah_tech",
      },
      sla: {
        firstResponse: "by Mon, 15 Aug 2023, 09:00 AM",
        resolution: "by Tue, 16 Aug 2023, 05:00 PM",
      },
      properties: {
        status: "Resolved",
        group: "Billing",
        assignedTo: "Unassigned",
        priority: "Urgent",
        type: "Billing",
      },
      chatHistory: [
        {
          id: 1,
          type: "received",
          sender: "Sarah Jenkins",
          initials: "SJ",
          color: "bg-emerald-600",
          message: "I was double charged for the Pro plan upgrade.",
          time: "1h ago",
          showAvatar: true,
        },
      ],
    },
  ],
};

export default function LiquidGlassDashboard() {
  return (
    <div className="w-full flex items-center justify-center">
      <SupportDashboard
        variant="liquid-glass"
        color="primary"
        layout="chat"
        data={data}
      />
    </div>
  );
}
```

## About Shadcn Support Dashboard

**What it is.** A complete helpdesk interface. The `chat` layout is a three-pane workspace with a sortable inbox, a chat thread and a collapsible details pane. The `table` layout is a ticket list with totals for all, open and high-priority tickets. Both read the same `data` object, so swapping `layout` re-presents the same tickets and you can route `/inbox` to the table and `/inbox/[id]` to the chat. Every preview is live: open a ticket, reply or create a new one.

**How it is built.** Plain React and CSS with theme tokens and `lucide-react` icons, plus the library's Select and Liquid Glass surface. `variant` chooses `default`, `minimal`, `glass` or `liquid-glass`, and `color` sets the accent. It has no animation library.

**When to use it.** Use it as the support inbox of a SaaS product or as a demo of a helpdesk. Use `table` for an overview page and `chat` for resolving one ticket.

## For AI agents

**When to use**

- An in-app support inbox where agents read and reply to tickets
- A ticket overview table with totals for open and high-priority tickets

**When not to use**

- A customer-facing chat widget: use [AI Chat](https://avaraui.com/docs/reactjs/ai-chat)
- An analytics overview: use [Dashboard](https://avaraui.com/docs/reactjs/dashboard)

**Agent notes**

- Import the default export `SupportDashboard` from `@/components/custom/blocks/Support-dashboard`. It is one registry item; ask the user which look they want first.
- Pass `data` (`SupportData`) once and switch `layout` between `"chat"` and `"table"`; both read the same tickets.
- `variant` takes `"default" | "minimal" | "glass" | "liquid-glass"` and `color` takes `"primary" | "indigo" | "rose" | "emerald" | "zinc"`. `bgImage` gives the glass looks a photo.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/support-dashboard

**When to use it.** A helpdesk and support dashboard. Two layouts (a three-pane ticket workspace, or a sortable table under metric cards) and two translucent glass styles.

**Gotchas:**

- All four are looks of the one `support-dashboard` item: install it once and set `layout` and `variant` from the index (the default ticket workspace needs neither).
- The glass colour is a fixed set of presets, not a hex value; an unrecognised value falls back to `indigo`.

### The 4 variants

1. **Ticket workspace** (`ticket-workspace`): A three-pane drill-down: inbox, conversation thread and a collapsible properties pane.
   - Live: https://avaraui.com/view/support-dashboard/ticket-workspace
   - Best for: agents who work through tickets one conversation at a time
   - Avoid if: you want an overview of many tickets at once
   - Traits: inbox, conversation thread, properties pane, uses the `support-dashboard` item
   - Install: `npx shadcn@latest add @avara-ui/support-dashboard`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#ticket-workspace
2. **Table view** (`table-view`): The same tickets as a sortable list under metric cards that are computed from the ticket data.
   - Live: https://avaraui.com/view/support-dashboard/table-view
   - Best for: managers who want an overview and sortable list of tickets
   - Avoid if: agents need to read and reply to conversations in place
   - Traits: sortable table, metric cards, uses the `support-dashboard` item
   - Install: `npx shadcn@latest add @avara-ui/support-dashboard`
   - Set these props: `{"layout":"table"}`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#table-view
3. **Glass workspace** (`glass`): The ticket workspace with translucent panes and a backdrop blur.
   - Live: https://avaraui.com/view/support-dashboard/glass
   - Best for: an atmospheric dashboard over a gradient or image background
   - Avoid if: you want flat, opaque panes
   - Traits: translucent panes, backdrop blur, uses the `support-dashboard` item
   - Install: `npx shadcn@latest add @avara-ui/support-dashboard`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#glass
4. **Liquid glass workspace** (`liquid-glass`): The ticket workspace in layered liquid glass with animated displacement waves and specular edge highlights.
   - Live: https://avaraui.com/view/support-dashboard/liquid-glass
   - Best for: a showpiece dashboard where a rich glass effect is part of the brand
   - Avoid if: you want a plain, dense working tool
   - Traits: liquid glass, SVG displacement waves, specular highlights, uses the `support-dashboard` item
   - Install: `npx shadcn@latest add @avara-ui/support-dashboard`
   - Set these props: `{"variant":"liquid-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#support-liquid-glass

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `SupportData` | Required | The core data object containing tickets, SLA limits, filters, and header strings. |
| `layout` | `"chat" \| "table"` | `"chat"` | Determines the overarching UI structure. `chat` creates a 3-pane drill-down view, while `table` creates a macro-level list with metric cards. |
| `variant` | `"default" \| "minimal" \| "glass" \| "liquid-glass"` | `"default"` | Applies distinct visual themes to the borders, backgrounds, and drop shadows of the dashboard components. `liquid-glass` wraps in an animated liquid SVG frosted stack, while `glass` provides translucent styling. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc"` | `"indigo"` | Applies global accent colors to active states, send buttons, and metric highlights. This is a fixed set — unlike the other blocks it does not accept a hex string, and unrecognised values fall back to `"indigo"`. |
| `bgImage` | `string` | `Cloudinary landscape URL` | Custom scenic backdrop image URL for `liquid-glass` and `glass` variants. |

## Works with other components

- Pair with [Dashboard](https://avaraui.com/docs/reactjs/dashboard) so overview metrics and the inbox share one app shell.
- Use [AI Chat](https://avaraui.com/docs/reactjs/ai-chat) for the customer-facing side of the conversation.
- Wrap it in [Sidebar Section](https://avaraui.com/docs/reactjs/sidebar) for app navigation.

## When should I use the chat layout and when the table?

Use `chat` to resolve one ticket with the inbox, thread and details side by side, and `table` for an overview with totals. Both take the same `data`, so you can use each on its own route.

## How do I load my own tickets?

Pass `data` as a `SupportData` object with tickets, their contacts, messages and SLA. The totals in the table layout are calculated from it.

## What are the four variants?

`default`, `minimal`, `glass` and `liquid-glass`. The glass looks sit well over a photo passed as `bgImage`.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/support-dashboard
