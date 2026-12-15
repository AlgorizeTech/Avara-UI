---
title: "Shadcn Floating Contact Button"
description: "A floating contact launcher that opens a chat panel or a menu of contact channels. Free shadcn/ui Floating Contact Button component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/floating-contact-button
---

# Shadcn Floating Contact Button

A floating contact launcher that opens a chat panel or a menu of contact channels.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/floating-contact-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/floating-contact-button
```

## Chat

A launcher that opens a conversation with quick replies, a typing indicator and a composer.

- `onSendMessage` is where you forward the typed text. The widget sends nothing itself.
- `containerMode="fixed"` anchors to the viewport on a real page; the previews use `"absolute"`.

```tsx
"use client";

import { FloatingContactButtonBlock } from "@/components/custom/blocks/FloatingContactButtonBlock";

// Replace these with your own photos: the component ships none.
const face = (v: string, file: string) =>
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/" + v + "/" + file;
const TEAM = [
  face("v1790145139", "pexels-photo-1036623-1790145143487.jpg"),
  face("v1790145142", "pexels-photo-2043590-1790145143488.jpg"),
  face("v1790145139", "pexels-photo-1587009-1790145143488.jpg"),
];

export default function SupportWidget() {
  return (
    <div className="relative min-h-[660px] w-full overflow-hidden">
      <FloatingContactButtonBlock
        variant="chat"
        position="bottom-right"
        containerMode="absolute"
        defaultOpen
        avatarUrl={TEAM[0]}
        team={TEAM}
        onSendMessage={(message) => console.log("Send to your inbox:", message)}
      />
    </div>
  );
}
```

## Contact menu

A list of ways to reach you, each a row with an icon, a note and a link.

- `channels` are the rows. A row with `href` is a link, otherwise a button that calls `onSelect`.

```tsx
import { FloatingContactButtonBlock, type ContactChannel } from "@/components/custom/blocks/FloatingContactButtonBlock";

// Replace the photos and the rows with your own: the component ships none.
const face = (v: string, file: string) =>
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/" + v + "/" + file;
const TEAM = [
  face("v1790145139", "pexels-photo-1036623-1790145143487.jpg"),
  face("v1790145142", "pexels-photo-2043590-1790145143488.jpg"),
  face("v1790145139", "pexels-photo-1587009-1790145143488.jpg"),
];

const CHANNELS: ContactChannel[] = [
  { id: "chat", label: "Chat with us", description: "Replies in about 2 minutes", icon: "chat" },
  { id: "mail", label: "Email support", description: "hello@acme.com", icon: "mail", href: "mailto:hello@acme.com" },
  { id: "call", label: "Call sales", description: "Mon to Fri, 9 to 6", icon: "phone", href: "tel:+15550100" },
  { id: "demo", label: "Book a demo", description: "A 20 minute walkthrough", icon: "calendar", href: "#" },
];

export default function ContactMenu() {
  return (
    <div className="relative min-h-[660px] w-full overflow-hidden">
      <FloatingContactButtonBlock
        variant="menu"
        position="bottom-right"
        containerMode="absolute"
        defaultOpen
        avatarUrl={TEAM[0]}
        team={TEAM}
        channels={CHANNELS}
      />
    </div>
  );
}
```

## About Shadcn Floating Contact Button

**What it is.** `FloatingContactButtonBlock` is a corner launcher that opens either a chat panel (`variant="chat"`) or a menu of contact channels (`variant="menu"`). The closed launcher is a pill with a few team faces and a label that folds into a round close button.

**How it is built.** React and the Web Animations API, no animation library. The panel blurs and rises in with its parts arriving top to bottom, and new messages settle in the same way. It follows your theme's `--primary` for the send button and your own messages, so the Themes page restyles it.

**When to use it.** A support or sales entry point on a marketing site, a docs site or an app.

## For AI agents

**When to use**

- A persistent contact entry point: live chat, or a menu of email, phone and booking links

**When not to use**

- A full chat page or inbox: use [Chat](https://avaraui.com/docs/nextjs/chat) or [AI Chat](https://avaraui.com/docs/nextjs/ai-chat)
- A modal contact form: use [Form](https://avaraui.com/docs/nextjs/form) in a [Dialog](https://avaraui.com/docs/nextjs/dialog)

**Agent notes**

- Named export: `import { FloatingContactButtonBlock } from "@/components/custom/blocks/FloatingContactButtonBlock"`
- Replies are simulated (`autoReply`, or `false` for none). Forward the visitor's text from `onSendMessage` to your own backend
- `containerMode="fixed"` (default) anchors to the viewport; `"absolute"` anchors to the nearest positioned parent
- Escape closes the panel and returns focus to the launcher. It moves focus into the panel when opened by a click or key
- Honours `prefers-reduced-motion`: the panel appears and leaves without animating

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/floating-contact-button

**When to use it.** A corner launcher for support and sales. It opens either a chat panel or a menu of ways to get in touch.

**Gotchas:**

- Both are looks of the one `floating-contact-button` item: install it once and set `variant` from the index.
- Replies are simulated; forward `onSendMessage` to your own backend.

### The 2 variants

1. **Chat** (`chat`): A launcher that opens a conversation with quick replies, a typing indicator and a composer.
   - Live: https://avaraui.com/view/floating-contact-button/chat
   - Best for: live chat on a marketing or docs site
   - Avoid if: you only have email, phone or booking links
   - Traits: quick replies, typing indicator, composer
   - Install: `npx shadcn@latest add @avara-ui/floating-contact-button`
   - Set these props: `{"variant":"chat"}`
   - Docs: https://avaraui.com/docs/nextjs/floating-contact-button#chat
2. **Contact menu** (`menu`): A list of ways to reach you, each a row with an icon, a note and a link.
   - Live: https://avaraui.com/view/floating-contact-button/menu
   - Best for: a site with email, phone and a booking link instead of live chat
   - Avoid if: you want a live conversation
   - Traits: channel rows, icons, links
   - Install: `npx shadcn@latest add @avara-ui/floating-contact-button`
   - Set these props: `{"variant":"menu"}`
   - Docs: https://avaraui.com/docs/nextjs/floating-contact-button#contact-menu

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `FloatingContactButtonBlock` | `variant` | `<code>"chat" \| "menu"` | `"chat"` | A conversation or a list of contact channels. |
| `FloatingContactButtonBlock` | `position` | `<code>"bottom-right" \| "bottom-left"` | `"bottom-right"` | The corner it anchors to. |
| `FloatingContactButtonBlock` | `containerMode` | `<code>"fixed" \| "absolute"` | `"fixed"` | Anchor to the viewport or to the nearest positioned parent. |
| `FloatingContactButtonBlock` | `title / subtitle` | `string` | by variant | The panel heading and the line under it. |
| `FloatingContactButtonBlock` | `avatarUrl` | `string` | none | The agent photo in the chat header. Without it the header shows a chat icon. |
| `FloatingContactButtonBlock` | `team` | `string[]` | none | Up to three face photos on the closed launcher. |
| `FloatingContactButtonBlock` | `launcherLabel` | `string` | by variant | Text on the closed launcher. |
| `FloatingContactButtonBlock` | `defaultOpen` | `boolean` | `false` | Start with the panel open. |
| `FloatingContactButtonBlock` | `initialMessages` | `ChatMessage[]` | a greeting | The thread the visitor sees first. |
| `FloatingContactButtonBlock` | `suggestions` | `string[]` | three quick replies | Chips under the greeting. They go away after the first message. |
| `FloatingContactButtonBlock` | `autoReply` | `string \| false` | a thank-you | The simulated reply, or `false` for none. |
| `FloatingContactButtonBlock` | `channels` | `ContactChannel[]` | one chat row | Rows of the menu variant: `id`, `label`, `description`, `icon`, `href`, `onSelect`. |
| `FloatingContactButtonBlock` | `onSendMessage` | `(message: string) => void` | - | Called with each message the visitor sends. |

## Works with other components

- Pair the `menu` variant with [Form](https://avaraui.com/docs/nextjs/form) for a contact request that goes beyond a link.
- Use [Chat](https://avaraui.com/docs/nextjs/chat) when the conversation needs its own page.
- Put it on a [Hero](https://avaraui.com/docs/nextjs/hero) or pricing page as the always-available way to ask a question.

## How do I keep the Floating Contact Button inside a container?

Set `containerMode="absolute"` and give the parent `position: relative`. The default `fixed` pins it to the viewport, which is what a real page wants.

## How do I receive the messages visitors type?

Pass `onSendMessage`. It receives the trimmed text of each message. The built-in reply is only a placeholder, so set `autoReply={false}` and append your own agent messages through your backend.

## How does the widget choose its colour?

It uses your theme's `--primary` for the send button, the launcher chip and the visitor's messages, so change the theme or the picker above rather than passing a colour.

## How do I switch between chat and a contact menu?

Set `variant="menu"` and pass `channels`. Each row is a link when it has an `href` and a button otherwise.

## Is the Floating Contact Button keyboard accessible?

Yes. The launcher reports `aria-expanded`, the panel is a labelled dialog, focus moves into it on open, Escape closes it and returns focus to the launcher, and every control keeps a visible focus ring.

---

Live previews and every example: https://avaraui.com/docs/nextjs/floating-contact-button
