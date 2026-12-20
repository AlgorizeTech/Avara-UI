---
title: "Shadcn Support Dashboard"
description: "Shadcn Support Dashboard. Helpdesk and support dashboards: a modern support desk with SLA timers, AI replies and a customer panel."
url: https://avaraui.com/docs/nextjs/support-dashboard
---

# Shadcn Support Dashboard

Helpdesk dashboards: a modern support desk with SLA timers and AI replies, and a classic ticket workspace with a table view, both in the same soft style.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/support-desk.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/support-desk
```

## Support desk

A queue sorted by urgency, the conversation and the customer side by side. Press J and K to move, E to solve, and Ctrl Enter to send. Solve a ticket and an Undo bar appears for eight seconds. New ticket opens a dialog that logs a request for a customer.

- `initialTickets=TICKETS` the starting queue. Each ticket carries its own `status`, `priority`, `assignee`, SLA `dueIn` and thread.
- `aiSummary` and `aiReply` on a ticket show a summary above the thread and a Suggest a reply button that types the draft in.
- `macros` fill the composer's Macros menu. `{{name}}` becomes the customer's first name.

```tsx
import { SupportDesk, type DeskTicket } from "@/components/custom/blocks/SupportDeskBlock";

const TICKETS: DeskTicket[] = [
  {
    id: "#4821",
    subject: "Webhook deliveries failing since this morning",
    customer: {
      name: "Kira Lindqvist",
      email: "kira@northwind.co",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
      company: "Northwind",
      plan: "Scale plan",
      mrr: "$1,240 / mo",
      location: "Stockholm, Sweden",
      since: "Mar 2023",
    },
    channel: "email",
    status: "open",
    priority: "urgent",
    tags: ["Webhooks", "Production"],
    updated: "6m",
    dueIn: -18,
    slaTarget: 120,
    unread: true,
    aiSummary:
      "Kira's production webhooks have returned 502 since 08:10. About 400 events are queued and she needs them replayed once the endpoint is fixed.",
    aiReply:
      "Hi Kira, thanks for flagging this, and sorry for the disruption. We found a bad deploy on our delivery workers and rolled it back at 09:02. I am replaying all queued events now, in order, and I will confirm here as soon as the last one lands.",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Kira Lindqvist",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
        time: "08:41",
        body: "Hi team,\n\nSince about 08:10 every webhook to our production endpoint comes back as a 502 in your delivery log. Our endpoint is healthy, I checked it from three regions.\n\nWe are losing order confirmations, so this is blocking us.",
      },
      {
        id: 2,
        from: "customer",
        author: "Kira Lindqvist",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
        time: "09:03",
        body: "Update: roughly 400 events are stuck in the retry queue now. Can someone confirm they will be replayed?",
      },
      {
        id: 3,
        from: "note",
        author: "Daniel Okoye",
        time: "09:05",
        body: "Delivery workers regressed in release 4.18. Platform is rolling back, ETA 10 minutes. Do not promise a replay window yet.",
      },
    ],
  },
  {
    id: "#4819",
    subject: "Refund for the double charge on our annual plan",
    customer: {
      name: "David Okafor",
      email: "billing@okafor-legal.com",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
      company: "Okafor Legal",
      plan: "Team plan",
      mrr: "$360 / mo",
      location: "Lagos, Nigeria",
      since: "Jan 2022",
    },
    channel: "email",
    status: "open",
    priority: "high",
    assignee: "Daniel Okoye",
    tags: ["Billing", "Refund"],
    updated: "34m",
    dueIn: 38,
    slaTarget: 240,
    aiSummary: "David was charged twice for the annual renewal (invoice 2048). He wants one charge of $4,320 refunded to the same card.",
    aiReply:
      "Hi David, you are right: the renewal was charged twice on 12 May. I have refunded the duplicate $4,320 to your card. Banks usually show it within 3 to 5 working days, and I will stay on this until it does.",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "David Okafor",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
        time: "Yesterday",
        body: "Good afternoon. Our card was charged $4,320 twice for the annual renewal. Both charges reference invoice 2048. Please refund one of them.",
      },
      {
        id: 2,
        from: "agent",
        author: "Daniel Okoye",
        time: "Yesterday",
        body: "Hi David, thanks for the detail. I am checking both charges with our payments team and will come back to you today.",
      },
    ],
  },
  {
    id: "#4822",
    subject: "Can we add SSO for a team of 40?",
    customer: {
      name: "Sofia Alvarez",
      email: "sofia@brightwave.io",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
      company: "Brightwave",
      plan: "Pro plan",
      mrr: "$190 / mo",
      location: "Madrid, Spain",
      since: "Aug 2024",
    },
    channel: "chat",
    status: "open",
    priority: "normal",
    tags: ["Sales", "SSO"],
    updated: "12m",
    dueIn: 210,
    slaTarget: 240,
    unread: true,
    aiSummary: "Sofia's team of 40 needs SAML single sign-on with Okta. She is on Pro and asks what it costs and how long set-up takes.",
    aiReply:
      "Hi Sofia, yes. SAML SSO with Okta is part of the Scale plan, and set-up takes about 30 minutes with our guide. I can switch your workspace to Scale today and prorate the difference. Want me to send the quote?",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Sofia Alvarez",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
        time: "10:12",
        body: "Hi! We are growing to about 40 people and our IT lead wants everyone on SSO through Okta. Is that possible on our plan, and what does it cost?",
      },
    ],
  },
  {
    id: "#4818",
    subject: "Invoice PDF for March will not download",
    customer: {
      name: "Marina Costa",
      email: "marina@studio-ten.com",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
      company: "Studio Ten",
      plan: "Pro plan",
      mrr: "$190 / mo",
      location: "Lisbon, Portugal",
      since: "Nov 2023",
    },
    channel: "email",
    status: "open",
    priority: "normal",
    assignee: "Maya Chen",
    tags: ["Billing"],
    updated: "1h",
    dueIn: 95,
    slaTarget: 240,
    aiSummary: "Marina's March invoice PDF returns a blank page in Safari. Other months work.",
    aiReply:
      "Hi Marina, sorry about that. I have attached the March invoice here as a PDF, and I am fixing the download so Safari opens it too. Let me know if anything looks off.",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Marina Costa",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
        time: "08:15",
        body: "Morning! The download button for the March invoice opens a blank tab for me. April and May are fine. I need it for our accountant today.",
      },
    ],
  },
  {
    id: "#4815",
    subject: "Dashboard is slow in Safari",
    customer: {
      name: "Tom Becker",
      email: "tom@loopwork.dev",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
      company: "Loopwork",
      plan: "Free plan",
      location: "Berlin, Germany",
      since: "Feb 2025",
    },
    channel: "social",
    status: "open",
    priority: "low",
    tags: ["Performance"],
    updated: "3h",
    dueIn: 600,
    slaTarget: 1440,
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Tom Becker",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
        time: "07:30",
        body: "Is it just me or is the reports page really slow on Safari 17? Chrome is fine.",
      },
    ],
  },
  {
    id: "#4810",
    subject: "CSV export is missing the custom fields",
    customer: {
      name: "Lena Fischer",
      email: "lena@fischer-co.de",
      company: "Fischer & Co",
      plan: "Team plan",
      mrr: "$360 / mo",
      location: "Munich, Germany",
      since: "Jun 2023",
    },
    channel: "email",
    status: "pending",
    priority: "normal",
    assignee: "Maya Chen",
    tags: ["Export"],
    updated: "5h",
    dueIn: 180,
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Lena Fischer",
        time: "Yesterday",
        body: "The CSV export leaves out the three custom fields we added last week. Is that a bug?",
      },
      {
        id: 2,
        from: "agent",
        author: "Maya Chen",
        time: "Yesterday",
        body: "Hi Lena, custom fields are only exported when they are ticked under Export > Columns. Could you check that and tell me if they appear?",
      },
    ],
  },
  {
    id: "#4806",
    subject: "Quote for moving to the annual plan",
    customer: {
      name: "Hugo Martins",
      email: "hugo@vela.studio",
      company: "Vela Studio",
      plan: "Pro plan",
      mrr: "$190 / mo",
      location: "Porto, Portugal",
      since: "Sep 2024",
    },
    channel: "chat",
    status: "pending",
    priority: "low",
    assignee: "Priya Nair",
    tags: ["Sales"],
    updated: "1d",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Hugo Martins",
        time: "Mon",
        body: "Could you send a quote for the annual Pro plan? We would pay by invoice.",
      },
      {
        id: 2,
        from: "agent",
        author: "Priya Nair",
        time: "Mon",
        body: "Of course. The annual Pro plan is $1,900, which is two months free. Should I issue the invoice to Vela Studio?",
      },
    ],
  },
  {
    id: "#4799",
    subject: "Reset two-factor authentication",
    customer: {
      name: "Aisha Rahman",
      email: "aisha@kindred.health",
      company: "Kindred Health",
      plan: "Scale plan",
      mrr: "$1,240 / mo",
      location: "London, UK",
      since: "Apr 2022",
    },
    channel: "phone",
    status: "solved",
    priority: "high",
    assignee: "Daniel Okoye",
    tags: ["Account"],
    updated: "2d",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Aisha Rahman",
        time: "Tue",
        body: "I got a new phone and cannot approve the sign-in prompt. Can you reset my two-factor?",
      },
      {
        id: 2,
        from: "agent",
        author: "Daniel Okoye",
        time: "Tue",
        body: "Done. I verified your identity with the account owner and reset it. Sign in again and you can set up the new phone.",
      },
    ],
  },
  {
    id: "#4777",
    subject: "Invite limit on the Scale plan",
    customer: {
      name: "Kira Lindqvist",
      email: "kira@northwind.co",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
      company: "Northwind",
      plan: "Scale plan",
      mrr: "$1,240 / mo",
      location: "Stockholm, Sweden",
      since: "Mar 2023",
    },
    channel: "email",
    status: "solved",
    priority: "normal",
    assignee: "Maya Chen",
    tags: ["Account"],
    updated: "6d",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Kira Lindqvist",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
        time: "Last week",
        body: "We hit the 25 seat limit while inviting contractors. Can it be raised?",
      },
      {
        id: 2,
        from: "agent",
        author: "Maya Chen",
        time: "Last week",
        body: "Raised to 60 seats on your workspace. You can invite them now.",
      },
    ],
  },
];

function SupportDeskExample() {
  return (
    <SupportDesk
      initialTickets={TICKETS}
      user={{
        name: "Maya Chen",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
      }}
      agents={[
        {
          name: "Maya Chen",
          avatar:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
        },
        { name: "Daniel Okoye" },
        { name: "Priya Nair" },
      ]}
      macros={[
        { label: "Looking into it", text: "Hi {{name}}, thanks for getting in touch. I am looking into this now and will update you here within the hour." },
        { label: "Need more details", text: "Hi {{name}}, could you share a screenshot and the time it happened? That helps us trace it quickly." },
        { label: "Refund issued", text: "Hi {{name}}, I have issued the refund to your original payment method. It can take 3 to 5 working days to show up." },
        { label: "Close the loop", text: "Hi {{name}}, I am marking this as solved. If anything else comes up, reply to this message and it will reopen." },
      ]}
      onSend={(ticketId, message) => console.log("Sent on", ticketId, message.body)}
    />
  );
}
```

## About Shadcn Support Dashboard

**What it is.** Two helpdesk interfaces that share one page. **Support Desk** (`support-desk`) is the modern one: a queue sorted by urgency with SLA timers, a conversation with reply and internal-note modes, an AI summary and suggested reply, macros, and a customer panel with plan, revenue and other tickets. **Support Dashboard** (`support-dashboard`) is the classic ticket workspace. It is a complete helpdesk interface. The `chat` layout is a three-pane workspace with a sortable inbox, a chat thread and a collapsible details pane. The `table` layout is a ticket list with totals for all, open and high-priority tickets, and a row opens the conversation over it. Status, assignee and priority change from menus, and replies, notes and new tickets work in place. Both read the same `data` object, so swapping `layout` re-presents the same tickets and you can route `/inbox` to the table and `/inbox/[id]` to the chat. Every preview is live: open a ticket, reply or create a new one.

**How it is built.** Support Desk is plain React and CSS on theme tokens, with animated Lucide icons and the Table block's shared parts (pill tabs, search, popover menus, Undo bar). Rows blur in and glide up when one leaves, the selected row follows a sliding pill, and the layout follows its own container width. It has no animation library and honours `prefers-reduced-motion`. Support Dashboard is built the same way, and `color` sets the accent through the theme's primary colour.

**When to use it.** Use Support Desk as the agent inbox of a SaaS product, where agents work a queue against SLA targets. Use Support Dashboard when your tickets are plain records with a thread, or when you want a glass look over a photo. Use `table` for an overview page and `chat` for resolving one ticket.

## For AI agents

**When to use**

- An in-app support inbox where agents read and reply to tickets
- A ticket overview table with totals for open and high-priority tickets

**When not to use**

- A customer-facing chat widget: use [AI Chat](https://avaraui.com/docs/reactjs/ai-chat)
- An analytics overview: use [Dashboard](https://avaraui.com/docs/reactjs/dashboard)

**Agent notes**

- Two items live here: `support-desk` (a modern queue, thread and customer panel with SLA timers and AI replies) and `support-dashboard` (the classic workspace with a table view) and `support-dashboard-glass` (the same workspace as a frosted card over a photo). Ask the user which one they want, then install only that item.
- Support Desk: import `SupportDesk` from `@/components/custom/blocks/SupportDeskBlock`. Pass `initialTickets` (`DeskTicket[]`, read once) and `user`; add `agents` and `macros` for the Assign and Macros menus, and `onChange`, `onSend` and `onCreate` to save changes. A ticket's `dueIn` is minutes to its SLA target, negative when overdue.
- Import the default export `SupportDashboard` from `@/components/custom/blocks/Support-dashboard`. It is one registry item; ask the user which look they want first.
- Pass `data` (`SupportData`) once and switch `layout` between `"chat"` and `"table"`; both read the same tickets.
- `support-dashboard-glass` imports `{ SupportDashboardGlass }` from `@/components/custom/blocks/SupportDashboardGlassBlock`; it takes the same props except `variant`, and `bgImage` sets its photo.
- `variant` on `support-dashboard` takes `"default" | "minimal" | "glass"` and `color` takes `"primary" | "indigo" | "rose" | "emerald" | "zinc"`. `bgImage` sets the photo behind the glass look.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/support-dashboard

**When to use it.** Helpdesk and support dashboards. A modern support desk (urgency-sorted queue, SLA timers, AI reply, customer panel), plus the classic three-pane ticket workspace, a table view and a glass style, all in the same soft look.

**Gotchas:**

- `support-desk` is its own item with its own data (`DeskTicket[]`); `support-dashboard-glass` is its own item too; both take `SupportData`. Install only the one the user picks.
- For `support-dashboard`, set `layout` from the index (the default ticket workspace needs none).
- `color` is a fixed set of presets (`primary`, `indigo`, `rose`, `emerald`, `zinc`), not a hex value. `bgImage` sets the photo behind the glass look.

### The 4 variants

1. **Support desk** (`support-desk`): An urgency-sorted queue with SLA timers, AI summary and reply, internal notes, macros and a customer panel.
   - Live: https://avaraui.com/view/support-dashboard/support-desk
   - Best for: a SaaS agent inbox working against response targets; teams that want AI-assisted replies
   - Avoid if: you want a glass look; you only need a table overview of tickets
   - Traits: SLA timers, internal notes, AI summary and reply, macros, customer panel, keyboard shortcuts, uses the `support-desk` item
   - Install: `npx shadcn@latest add @avara-ui/support-desk`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#support-desk
2. **Ticket workspace** (`ticket-workspace`): A three-pane drill-down: inbox, conversation thread and a details pane, with status, assignee and priority menus.
   - Live: https://avaraui.com/view/support-dashboard/ticket-workspace
   - Best for: agents who work through tickets one conversation at a time
   - Avoid if: you want an overview of many tickets at once
   - Traits: inbox, conversation thread, properties pane, uses the `support-dashboard` item
   - Install: `npx shadcn@latest add @avara-ui/support-dashboard`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#ticket-workspace
3. **Table view** (`table-view`): The same tickets as a list under three totals that are computed from the ticket data. A row opens the conversation.
   - Live: https://avaraui.com/view/support-dashboard/table-view
   - Best for: managers who want an overview of many tickets
   - Avoid if: agents need to read and reply to conversations in place
   - Traits: ticket table, totals, uses the `support-dashboard` item
   - Install: `npx shadcn@latest add @avara-ui/support-dashboard`
   - Set these props: `{"layout":"table"}`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#table-view
4. **Glass workspace** (`glass`): The ticket workspace as a frosted card floating over a photo.
   - Live: https://avaraui.com/view/support-dashboard/glass
   - Best for: an atmospheric dashboard over a gradient or image background
   - Avoid if: you want flat, opaque panes
   - Traits: frosted card, backdrop blur, photo backdrop, uses the `support-dashboard-glass` item
   - Install: `npx shadcn@latest add @avara-ui/support-dashboard-glass`
   - Docs: https://avaraui.com/docs/nextjs/support-dashboard#glass

## Props Reference

### SupportDesk

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initialTickets` | `DeskTicket[]` | Required | The starting tickets, read once. A ticket has `id`, `subject`, `customer`, `channel`, `status`, `priority`, `updated` and `messages`, plus optional `assignee`, `tags`, `dueIn`, `slaTarget`, `unread`, `aiSummary` and `aiReply`. |
| `user` | `{ name, avatar? }` | Required | The signed-in agent. They send every reply, and Assigned to me filters on their name. |
| `agents` | `DeskAgent[]` | `[user]` | The people a ticket can be assigned to. |
| `macros` | `{ label, text }[]` | `[]` | Canned replies for the Macros menu. `{{name}}` becomes the customer's first name. The menu is hidden when empty. |
| `onChange` | `(tickets: DeskTicket[]) => void` | - | Called with the full list after every change, not on mount. |
| `onSend` | `(ticketId, message) => void` | - | Called with the message a reply or note produced. |
| `onCreate` | `(ticket: DeskTicket) => void` | - | Called with the ticket the New ticket dialog produced. It is already in the queue, so use this to save it. |
| `className` | `string` | - | Sizes the desk. It is 700px tall by default and fills its parent's width. |

### SupportDashboard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `SupportData` | Required | The core data object containing tickets, SLA limits, filters, and header strings. |
| `layout` | `"chat" \| "table"` | `"chat"` | Determines the overarching UI structure. `chat` creates a 3-pane drill-down view, while `table` creates a macro-level list with metric cards. |
| `variant` | `"default" \| "minimal" \| "glass"` | `"default"` | Picks the surface. `default` is the soft tray, `minimal` drops the tray and sits flat on the page, and `glass` frosts the card over a photo. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc"` | `"primary"` | Sets the accent, which is the theme's primary colour. It colours the send button, your messages and the open-ticket total. This is a fixed set — unlike the other blocks it does not accept a hex string, and unrecognised values fall back to `"primary"`. |
| `bgImage` | `string` | `Cloudinary landscape URL` | The photo behind the `glass` variant. |

## Works with other components

- Use [Mailbox](https://avaraui.com/docs/reactjs/mailbox) when the conversations are plain email rather than tickets with SLA targets.
- Pair with [Dashboard](https://avaraui.com/docs/reactjs/dashboard) so overview metrics and the inbox share one app shell.
- Use [AI Chat](https://avaraui.com/docs/reactjs/ai-chat) for the customer-facing side of the conversation.
- Wrap it in [Sidebar Section](https://avaraui.com/docs/reactjs/sidebar) for app navigation.

## Which support component do I install?

Install `support-desk` for a working agent inbox with SLA timers, internal notes and AI replies. Install `support-dashboard` for the classic three-pane workspace or the table view, or `support-dashboard-glass` for the frosted look over a photo. They take different data, so a project uses one or the other.

## How do the SLA timers work?

Each ticket's `dueIn` is the minutes left to its target and `slaTarget` is the whole window. Zero or less shows an Overdue chip and a full red bar. The component does not tick: update `dueIn` from your own clock or API and pass fresh tickets.

## How do I connect my own AI?

Support Desk shows `aiSummary` and `aiReply` from each ticket and does not call a model itself. Generate them on your server and put them on the ticket. The Suggest a reply button types `aiReply` into the composer so the agent can edit it before sending.

## How do agents create a ticket?

The New ticket button opens a dialog with the customer's name and email, a subject, a channel, a priority and the first message. The ticket joins the open queue in its place by urgency, opens in the conversation with a response timer set by its priority, and an Undo bar can take it back. An email that matches an existing customer reuses their plan and company. `onCreate` receives the ticket.

## What happens when an agent replies?

The reply joins the thread and `onSend` receives it. The first reply assigns an unassigned ticket to the agent, and a reply to a solved ticket reopens it. A note is internal and changes neither.

## When should I use the chat layout and when the table?

Use `chat` to resolve one ticket with the inbox, thread and details side by side, and `table` for an overview with totals. Both take the same `data`, so you can use each on its own route.

## How do I load my own tickets?

Pass `data` as a `SupportData` object with tickets, their contacts, messages and SLA. The totals in the table layout are calculated from it.

## What are the variants?

`support-dashboard` takes `default` and `minimal`, and `glass` too. For the glass look, install `support-dashboard-glass`: it has no `variant` prop and sits over a photo you can set with `bgImage`.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/support-dashboard
