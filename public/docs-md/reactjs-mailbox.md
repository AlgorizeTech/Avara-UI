---
title: "Shadcn Mailbox"
description: "Shadcn Mailbox. An email client in the Avara house style: folders and labels, a message list with hover actions."
url: https://avaraui.com/docs/nextjs/mailbox
---

# Shadcn Mailbox

An email client in the Avara house style: folders and labels, a message list with hover actions, a reader with a reply bar and a compose dialog that grows out of its button. It comes side by side or Gmail-style, one view at a time.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/mailbox.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/mailbox
```

## Split

The list and the reader sit side by side. Press J and K to move, E to archive and C to compose. Archive or delete a message and an Undo bar appears for five seconds. Narrow the preview and a menu button opens the folders as a sheet.

- `initialMessages=MESSAGES` the starting list. Each message carries its own `folder`, `unread` and `starred`.
- `defaultSelectedId=3` the message open in the reader at first.

```tsx
import { Mailbox, type MailboxMessage } from "@/components/custom/blocks/MailboxBlock";

const MESSAGES: MailboxMessage[] = [
  {
    id: 1,
    sender: "Kira Lindqvist",
    email: "kira@northwind.co",
    subject: "Q3 roadmap review moved to Thursday",
    time: "09:41",
    fullDate: "Today, 09:41",
    unread: true,
    starred: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    labels: [{ name: "Work", tone: "indigo" }],
    summary: "Kira moved the roadmap review to Thursday at 14:00 and needs your pricing slide by Wednesday evening.",
    body: "Hi,\n\nThe review is now Thursday at 14:00, because two of the leads are travelling on Wednesday.\n\nCould you send the pricing slide by Wednesday evening? I will fold it into the deck and share one link with everyone.\n\nThanks,\nKira",
  },
  {
    id: 2,
    sender: "Marina Costa",
    email: "marina@studio-ten.com",
    subject: "Brand assets for the launch",
    time: "08:15",
    fullDate: "Today, 08:15",
    unread: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    labels: [{ name: "Design", tone: "rose" }],
    attachments: [{ name: "brand-kit.zip", size: "18 MB" }],
    body: "Morning!\n\nThe final logo files and the colour palette are attached. The dark version of the mark is in the kit too.\n\nTell me if anything looks off before we send it to print.\n\nMarina",
  },
  {
    id: 3,
    sender: "David Okafor",
    email: "billing@okafor-legal.com",
    subject: "Invoice #2048 is ready",
    time: "Yesterday",
    fullDate: "Yesterday, 17:20",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    labels: [{ name: "Billing", tone: "emerald" }],
    attachments: [{ name: "Invoice-2048.pdf", size: "214 KB" }],
    summary: "Invoice #2048 for the contract review is due in 14 days. The PDF is attached.",
    body: "Hello,\n\nInvoice #2048 for the contract review is attached. Payment is due within 14 days.\n\nLet me know if you need it addressed to a different entity.\n\nBest,\nDavid",
  },
  {
    id: 4,
    sender: "Razvan Pop",
    email: "razvan@example.com",
    subject: "Lunch on Friday?",
    time: "Yesterday",
    fullDate: "Yesterday, 12:05",
    starred: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
    labels: [{ name: "Personal", tone: "amber" }],
    body: "Hey,\n\nThere is a new ramen place near the office. Want to try it on Friday around 12:30?\n\nRazvan",
  },
  {
    id: 5,
    sender: "Ana Silva",
    email: "ana@northwind.co",
    subject: "Feedback on the onboarding flow",
    time: "Mon",
    fullDate: "Monday, 15:48",
    unread: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    labels: [{ name: "Work", tone: "indigo" }],
    body: "Hi,\n\nI tested the new onboarding with five people. Four finished in under two minutes, and the fifth got stuck on the plan picker.\n\nThe notes are in the doc. Happy to walk you through them.\n\nAna",
  },
  {
    id: 6,
    sender: "Daniel Reyes",
    email: "digest@weekly.dev",
    subject: "Your weekly digest",
    time: "Mon",
    fullDate: "Monday, 07:00",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
    labels: [{ name: "Updates", tone: "sky" }],
    body: "Here is what shipped this week: faster builds, a calmer settings page and three small fixes to the editor.\n\nSee you next Monday.",
  },
  {
    id: 7,
    sender: "Afshin Karimi",
    email: "afshin@example.com",
    subject: "Intro: you and the Northwind team",
    time: "Sun",
    fullDate: "Sunday, 19:30",
    body: "Hi,\n\nI would love to introduce you to the team at Northwind. They are looking for someone with your background.\n\nShall I connect you?\n\nAfshin",
  },
  {
    id: 8,
    sender: "Me",
    email: "me@example.com",
    to: "kira@northwind.co",
    subject: "Re: Q3 roadmap",
    time: "Fri",
    fullDate: "Friday, 11:12",
    folder: "sent",
    body: "Thanks Kira, the draft looks good. I will add the pricing notes tomorrow.",
  },
  {
    id: 9,
    sender: "Studio Coffee",
    email: "hello@studiocoffee.com",
    subject: "Your receipt from Studio Coffee",
    time: "Fri",
    fullDate: "Friday, 08:02",
    folder: "archive",
    labels: [{ name: "Billing", tone: "emerald" }],
    body: "Thanks for stopping by. Your receipt for 2 flat whites is below.",
  },
  {
    id: 10,
    sender: "Flash Deals",
    email: "promo@flashdeals.example",
    subject: "50% off everything, today only",
    time: "Thu",
    fullDate: "Thursday, 06:00",
    folder: "trash",
    body: "Do not miss out. Everything is half price until midnight.",
  },
];

export default function Mail() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <Mailbox initialMessages={MESSAGES} defaultSelectedId={3} />
      </div>
    </div>
  );
}
```

## Stacked

Like Gmail: the list fills the width and nothing is previewed until you click a message. It opens over the list with a back button, and Escape goes back.

- `layout="stacked"` shows the list or the message, never both.

```tsx
import { Mailbox, type MailboxMessage } from "@/components/custom/blocks/MailboxBlock";

const MESSAGES: MailboxMessage[] = [
  {
    id: 1,
    sender: "Kira Lindqvist",
    email: "kira@northwind.co",
    subject: "Q3 roadmap review moved to Thursday",
    time: "09:41",
    fullDate: "Today, 09:41",
    unread: true,
    starred: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    labels: [{ name: "Work", tone: "indigo" }],
    summary: "Kira moved the roadmap review to Thursday at 14:00 and needs your pricing slide by Wednesday evening.",
    body: "Hi,\n\nThe review is now Thursday at 14:00, because two of the leads are travelling on Wednesday.\n\nCould you send the pricing slide by Wednesday evening? I will fold it into the deck and share one link with everyone.\n\nThanks,\nKira",
  },
  {
    id: 2,
    sender: "Marina Costa",
    email: "marina@studio-ten.com",
    subject: "Brand assets for the launch",
    time: "08:15",
    fullDate: "Today, 08:15",
    unread: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    labels: [{ name: "Design", tone: "rose" }],
    attachments: [{ name: "brand-kit.zip", size: "18 MB" }],
    body: "Morning!\n\nThe final logo files and the colour palette are attached. The dark version of the mark is in the kit too.\n\nTell me if anything looks off before we send it to print.\n\nMarina",
  },
  {
    id: 3,
    sender: "David Okafor",
    email: "billing@okafor-legal.com",
    subject: "Invoice #2048 is ready",
    time: "Yesterday",
    fullDate: "Yesterday, 17:20",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    labels: [{ name: "Billing", tone: "emerald" }],
    attachments: [{ name: "Invoice-2048.pdf", size: "214 KB" }],
    summary: "Invoice #2048 for the contract review is due in 14 days. The PDF is attached.",
    body: "Hello,\n\nInvoice #2048 for the contract review is attached. Payment is due within 14 days.\n\nLet me know if you need it addressed to a different entity.\n\nBest,\nDavid",
  },
  {
    id: 4,
    sender: "Razvan Pop",
    email: "razvan@example.com",
    subject: "Lunch on Friday?",
    time: "Yesterday",
    fullDate: "Yesterday, 12:05",
    starred: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
    labels: [{ name: "Personal", tone: "amber" }],
    body: "Hey,\n\nThere is a new ramen place near the office. Want to try it on Friday around 12:30?\n\nRazvan",
  },
  {
    id: 5,
    sender: "Ana Silva",
    email: "ana@northwind.co",
    subject: "Feedback on the onboarding flow",
    time: "Mon",
    fullDate: "Monday, 15:48",
    unread: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    labels: [{ name: "Work", tone: "indigo" }],
    body: "Hi,\n\nI tested the new onboarding with five people. Four finished in under two minutes, and the fifth got stuck on the plan picker.\n\nThe notes are in the doc. Happy to walk you through them.\n\nAna",
  },
  {
    id: 6,
    sender: "Daniel Reyes",
    email: "digest@weekly.dev",
    subject: "Your weekly digest",
    time: "Mon",
    fullDate: "Monday, 07:00",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
    labels: [{ name: "Updates", tone: "sky" }],
    body: "Here is what shipped this week: faster builds, a calmer settings page and three small fixes to the editor.\n\nSee you next Monday.",
  },
  {
    id: 7,
    sender: "Afshin Karimi",
    email: "afshin@example.com",
    subject: "Intro: you and the Northwind team",
    time: "Sun",
    fullDate: "Sunday, 19:30",
    body: "Hi,\n\nI would love to introduce you to the team at Northwind. They are looking for someone with your background.\n\nShall I connect you?\n\nAfshin",
  },
  {
    id: 8,
    sender: "Me",
    email: "me@example.com",
    to: "kira@northwind.co",
    subject: "Re: Q3 roadmap",
    time: "Fri",
    fullDate: "Friday, 11:12",
    folder: "sent",
    body: "Thanks Kira, the draft looks good. I will add the pricing notes tomorrow.",
  },
  {
    id: 9,
    sender: "Studio Coffee",
    email: "hello@studiocoffee.com",
    subject: "Your receipt from Studio Coffee",
    time: "Fri",
    fullDate: "Friday, 08:02",
    folder: "archive",
    labels: [{ name: "Billing", tone: "emerald" }],
    body: "Thanks for stopping by. Your receipt for 2 flat whites is below.",
  },
  {
    id: 10,
    sender: "Flash Deals",
    email: "promo@flashdeals.example",
    subject: "50% off everything, today only",
    time: "Thu",
    fullDate: "Thursday, 06:00",
    folder: "trash",
    body: "Do not miss out. Everything is half price until midnight.",
  },
];

export default function Mail() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <Mailbox initialMessages={MESSAGES} layout="stacked" />
      </div>
    </div>
  );
}
```

## About Shadcn Mailbox

**What it is.** `Mailbox` is a self-contained email client: Inbox, Starred, Sent, Archive and Trash, labels, search, an All / Unread / Starred filter, a reader with an optional summary strip and a reply bar, and a Compose dialog. It follows what people like in Gmail, Superhuman and HEY: a quiet list, hover actions, keyboard control and an undo after every removal.

**How it is built.** Pass `initialMessages` (`MailboxMessage[]`); the component copies them into state and reports changes through `onChange` and `onSend`. The folder list and the filter switch each use one pill that slides to the choice, and a fainter pill follows the pointer. Compose is the [Dialog](https://avaraui.com/docs/reactjs/dialog) block, so it grows out of the Compose button. The message box and its HTML sanitiser (`cleanHtml`) live in their own file, `ui/rich-composer`, which installs with it. Motion is CSS and the Web Animations API, with no animation library, and honours `prefers-reduced-motion`. It uses theme tokens only, so every Themes preset restyles it.

**When to use it.** Use it for a webmail view, a support or notification inbox, or a CRM message panel. The layout follows its own width, not the screen: below 48rem it is one pane and a menu button opens the folders as a sheet; from 48rem `split` shows the list beside the reader; from 64rem the folder sidebar joins them. `stacked` stays one view at a time at every width.

## For AI agents

**When to use**

- A mailbox, support inbox or notification centre with folders, a list and a reading pane

**When not to use**

- A live conversation between people: use [Chat](https://avaraui.com/docs/reactjs/chat)
- A global search-and-action bar: use [Command Palette](https://avaraui.com/docs/reactjs/command-palette)

**Agent notes**

- Import: `import { Mailbox, type MailboxMessage } from "@/components/custom/blocks/MailboxBlock"`. It replaces the old `email` item, which is now a thin wrapper around it. Ask the user whether they want `layout="split"` (preview pane) or `layout="stacked"` (Gmail-style, no preview until a click).
- Required data: `initialMessages` as `MailboxMessage[]` (`id`, `sender`, `email`, `subject`, `body`, `time`). `folder` defaults to `"inbox"`; `unread`, `starred`, `labels`, `attachments`, `avatar`, `summary` and `preview` are optional.
- State is internal and `initialMessages` is read once. Use `onChange` to persist and `onSend` to deliver; nothing is sent by the component itself.
- The component is 38rem tall (42rem from 48rem wide) and its panes scroll inside it. Set the width with its parent; `className` goes on the outer element.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initialMessages` | `MailboxMessage[]` | Required | The starting messages. Read once on mount. |
| `layout` | `"split" \| "stacked"` | `"split"` | `split` shows the list beside the reader. `stacked` shows the list or the message, like Gmail. |
| `defaultSelectedId` | `string \| number` | First message in the inbox (`split`) | The message selected at first. `split` opens it in the reader and marks it read; `stacked` only highlights its row. |
| `onChange` | `(messages: MailboxMessage[]) => void` | none | Called with the full list after every read, star, archive, delete, undo and send. |
| `onSend` | `(message: MailboxMessage) => void` | none | Called with the message a compose or a reply produced, before it is added to Sent. |
| `user` | `{ name: string; email: string }` | `Me / me@example.com` | Who Sent messages come from. |
| `className` | `string` | none | Added to the outer element. |

## Works with other components

- [Dialog](https://avaraui.com/docs/reactjs/dialog) is what Compose is built on; install it once and reuse it for your own popups.
- [Toast](https://avaraui.com/docs/reactjs/toast) suits app-wide notices; the Undo bar inside `Mailbox` is its own small element.
- [Chat](https://avaraui.com/docs/reactjs/chat) is for live back-and-forth where `Mailbox` is for asynchronous mail.
- [Command Palette](https://avaraui.com/docs/reactjs/command-palette) pairs well for jumping between folders and actions.

## How do I load my own messages into Mailbox?

Pass a `MailboxMessage[]` as `initialMessages`. Each message needs `id`, `sender`, `email`, `subject`, `body` and `time`. `folder` defaults to `"inbox"`, and the folders are `inbox`, `sent`, `archive` and `trash`. The array is read once on mount, so later changes to the prop are ignored; use `key` to remount with new data.

## What is the difference between split and stacked?

`split` keeps a reader beside the list, so there is always a message open on a wide container. `stacked` has no preview: the list fills the width, clicking a message opens it over the list with a back button, and archiving or deleting returns you to the list. A message is only marked read once it is open.

## Does Mailbox send real email or save anything?

No. It has no network code. Compose and the reply bar build a `MailboxMessage` with `folder: "sent"`, hand it to `onSend`, and add it to Sent. `onChange` receives the whole list after each change so you can save it.

## Which keyboard shortcuts does it have?

With focus inside the component: `J` or the down arrow and `K` or the up arrow move through the list, `O` opens the selected message, `E` archives, `#` or Delete moves to Trash, `S` stars, `U` toggles unread, `C` opens Compose, `/` focuses search, and Escape closes the folder sheet or goes back from a message. They are ignored while you type in a field and while Compose is open.

## How do archive, delete and undo work?

Archive moves a message to `archive` and delete moves it to `trash`; deleting from Trash removes it for good. The row collapses with a blur, and an Undo bar for five seconds restores the list exactly as it was before.

## How does it fit small screens?

The layout follows the width of its own container, not the viewport. Under 64rem the folder sidebar is replaced by a menu button that opens the folders and labels as a sheet; it closes when you pick a folder, press Escape or click outside it. Under 48rem `split` also shows one pane at a time, with a back button in the message.

## Where did the Email component go?

`Email` was replaced by `Mailbox`, and its old page now redirects here. `initialMessages` replaces `initialEmails`, `unread` replaces `isRead` (inverted), `starred` replaces `isStarred`, and labels take a `tone` instead of class strings. There are no variants and no `color` prop: it follows your theme tokens. The old `email` item still installs and still exports `EmailApp`, which maps the old data onto `Mailbox`; it is deprecated and will be removed in a later release.

## Where do the faces and label colours come from?

A message with `avatar` shows that photo; without one, or if it fails to load, the face is the sender's initials on a colour picked from the name, so it stays the same everywhere. Each label takes a `tone` (`rose`, `indigo`, `amber`, `emerald`, `sky` or `slate`), which sets the small dot beside its name.

---

Live previews and every example: https://avaraui.com/docs/nextjs/mailbox
