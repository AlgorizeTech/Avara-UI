---
title: "Shadcn Hover Peek"
description: "Shadcn Hover Peek. An editorial statement where a highlighted phrase blurs in a stack of photos under the cursor, or opens a soft newsletter."
url: https://avaraui.com/docs/nextjs/hover-peek
---

# Shadcn Hover Peek

An editorial statement where a highlighted phrase blurs in a stack of photos under the cursor, or opens a soft newsletter, contact or chat panel.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/hover-peek-popup.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/hover-peek-popup
```

## Hover Peek Popup: newsletter

Hover, tap or tab to a phrase and a sign-up panel blurs open under it.

- `popups` maps each `**phrase**` to the panel that opens under it.
- `logo` on the panel takes an image URL or any node.

```tsx
"use client";

import {
  HoverPeekNewsletter,
  HoverPeekPopup,
} from "@/components/custom/blocks/HoverPeekPopupBlock";

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#a78bfa'/><stop offset='1' stop-color='#6366f1'/></linearGradient></defs><rect width='40' height='40' rx='12' fill='url(#g)'/><path d='M12 28 20 11l8 17m-12-5h8' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/></svg>",
)}`;

export default function HoverPeekNewsletterExample() {
  return (
    <HoverPeekPopup
      badge="(Stay in the loop)"
      statement="Good design travels slowly. **Join the newsletter** and we will send one calm letter a month, with new work, small experiments and nothing you need to skim."
      popups={[
        {
          id: "newsletter",
          word: "Join the newsletter",
          content: <HoverPeekNewsletter logo={LOGO} />,
        },
      ]}
      className="min-h-[560px]"
    />
  );
}
```

## Hover Peek Popup: contact

A message form with logo chips for the channels people already use.

- `channels` on `HoverPeekContact` lists logo chips that link out.

```tsx
"use client";

import {
  HoverPeekContact,
  HoverPeekPopup,
} from "@/components/custom/blocks/HoverPeekPopupBlock";

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#2dd4bf'/><stop offset='1' stop-color='#3b82f6'/></linearGradient></defs><rect width='40' height='40' rx='12' fill='url(#g)'/><path d='M11 13h18v11H21l-5 5v-5h-5z' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/></svg>",
)}`;

const SVGL = (name: string) => `https://svgl.app/library/${name}.svg`;

const CHANNELS = [
  { id: "mail", label: "Email", logo: SVGL("gmail"), href: "mailto:hello@example.com" },
  { id: "slack", label: "Slack", logo: SVGL("slack"), href: "#" },
  { id: "telegram", label: "Telegram", logo: SVGL("telegram"), href: "#" },
];

export default function HoverPeekContactExample() {
  return (
    <HoverPeekPopup
      badge="(Work with us)"
      statement="Have a project in mind? **Send us a note** and a real person will answer, usually within a day."
      popups={[
        {
          id: "contact",
          word: "Send us a note",
          content: <HoverPeekContact logo={LOGO} channels={CHANNELS} />,
        },
      ]}
      className="min-h-[620px]"
    />
  );
}
```

## Hover Peek Popup: chatbot

A small assistant with starter questions, a typing state and an answer you supply.

- `getReply` on `HoverPeekChat` returns the answer, sync or async.

```tsx
"use client";

import {
  HoverPeekChat,
  HoverPeekPopup,
} from "@/components/custom/blocks/HoverPeekPopupBlock";

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#f472b6'/><stop offset='1' stop-color='#8b5cf6'/></linearGradient></defs><rect width='40' height='40' rx='12' fill='url(#g)'/><path d='M20 9l2.6 8.4L31 20l-8.4 2.6L20 31l-2.6-8.4L9 20l8.4-2.6z' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/></svg>",
)}`;

const ANSWERS = {
  install: "Run the add command from the page you are on. It copies the source into your project.",
  pricing: "Every component is free to install. Pro sections are one flat license.",
};

export default function HoverPeekChatExample() {
  return (
    <HoverPeekPopup
      badge="(Ask anything)"
      statement="Stuck on a detail? **Chat with the assistant** and get an answer in seconds, day or night."
      popups={[
        {
          id: "chat",
          word: "Chat with the assistant",
          content: (
            <HoverPeekChat
              logo={LOGO}
              suggestions={["How do I install it?", "What does it cost?"]}
              getReply={async (text) => {
                await new Promise((r) => setTimeout(r, 900));
                if (/install/i.test(text)) return ANSWERS.install;
                if (/cost|price|pricing/i.test(text)) return ANSWERS.pricing;
                return "Good question. A teammate will follow up by email.";
              }}
            />
          ),
        },
      ]}
      className="min-h-[600px]"
    />
  );
}
```

## About Shadcn Hover Peek

**What it is.** **Shadcn Hover Peek** is a family of two items. `HoverPeek` is an editorial statement where hovering a `**bold**` phrase blurs a stack of photos in under the cursor. `HoverPeekPopup` opens a soft panel under the phrase instead: a newsletter sign-up, a contact form or a chatbot.

**How it is built.** `HoverPeek` has no dependencies beyond the theme tokens. `HoverPeekPopup` is built on the [Popover](https://avaraui.com/docs/nextjs/popover) block, so the panel blurs and rises in, its rows arrive one by one, and it flips when it would leave the screen. Both read the theme tokens and honour `prefers-reduced-motion`.

**When to use it.** Use the photo deck for brand philosophy and case study intros. Use the popup for a quiet call to action inside a sentence, where a full form section would shout.

## For AI agents

**When to use**

- Brand philosophy sections, editorial about pages (`hover-peek`)
- A sign-up, contact or chat prompt inside a sentence (`hover-peek-popup`)

**When not to**

- A deck of stacked cards: use [Card Stack](https://avaraui.com/docs/nextjs/card-stack)
- A standalone newsletter section: use [Newsletter](https://avaraui.com/docs/nextjs/newsletter)
- A menu that opens from a button: use [Popover](https://avaraui.com/docs/nextjs/popover)

**Agent notes**

- Two items, so ask which one the user wants, then install only that one: `hover-peek` (photo deck) or `hover-peek-popup` (newsletter, contact, chat).
- `HoverPeek` accepts `badge`, `statement` (`**bold**` phrases) and `highlights` (`HoverPeekHighlight[]`). A phrase with no match reuses the first highlight's images. Any number of `images` works; the deck keeps the latest 10 cards.
- `HoverPeekPopup` takes `statement` and `popups` (`{ id, word, content }[]`). Put `HoverPeekNewsletter`, `HoverPeekContact` or `HoverPeekChat` in `content`, or any node.
- `HoverPeek` opens on hover, tap and keyboard focus and closes on leave or Escape. `HoverPeekPopup` opens the same way but closes only on Escape, an outside press or its close button. The photos are `aria-hidden`, so keep the statement readable without them.
- `HoverPeekPopup` imports `PopoverBlock`, `animated-icons`, `logo-plate` and `@/lib/animate`, which install with the item.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/hover-peek

**When to use it.** An editorial statement where hovering a bold phrase reveals something: a deck of photos or a small panel.

**Gotchas:**

- `hover-peek` and `hover-peek-popup` are separate items; install only the one the user picks.
- The popup's panel content (newsletter form, contact form, chatbot) is a child you pick, not a variant of the item.

### The 2 variants

1. **Photo deck** (`photo-deck`): Hovering a bold phrase piles a tilted deck of photos in under the cursor.
   - Live: https://avaraui.com/view/hover-peek/photo-deck
   - Best for: a brand philosophy or case study intro with strong photography
   - Avoid if: you have no images for each phrase
   - Traits: statement typography, tilted photo deck, needs images
   - Install: `npx shadcn@latest add @avara-ui/hover-peek`
   - Docs: https://avaraui.com/docs/nextjs/hover-peek#hover-peek-section
2. **Popup panel** (`popup`): Hovering, tapping or tabbing to a phrase blurs open a panel: a sign-up, a contact form or a small chatbot.
   - Live: https://avaraui.com/view/hover-peek/popup
   - Best for: a quiet call to action inside a sentence
   - Avoid if: you want photography to carry the section
   - Traits: newsletter, contact or chat panel, keyboard and touch friendly, built on the Popover
   - Install: `npx shadcn@latest add @avara-ui/hover-peek-popup`
   - Docs: https://avaraui.com/docs/nextjs/hover-peek#hover-peek-popup-newsletter

## Props Reference

### HoverPeek

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge` | `string` | `&quot;(Our Philosophy)&quot;` | Eyebrow label displayed above the typography statement. |
| `statement` | `string` | `DEFAULT_STATEMENT` | The manifesto statement string. Words enclosed in `**word**` will be rendered as interactive highlights. |
| `highlights` | `HoverPeekHighlight[]` | `DEFAULT_HOVER_PEEK_HIGHLIGHTS` | Array of `{ id, word, images }` items. Any number of image URLs works; they repeat while the deck builds. |
| `cardWidth` | `number` | `200` | Width of each image card in pixels. Capped at 135px (65% of the value) below 640px of viewport width. |
| `cardHeight` | `number` | `undefined` | Height of each image card in pixels. Defaults to `cardWidth`, so cards are square. Capped at 135px below 640px of viewport width. |
| `stackInterval` | `number` | `280` | Milliseconds between cards dropping onto the stack while a phrase is hovered. |
| `themeColor` | `string` | `undefined` | Accent colour for the badge and the underline of the active phrase. Accepts `lavender`, `indigo`, `rose`, `emerald`, `zinc` or any CSS colour; unset follows the theme. |

### HoverPeekPopup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `statement` | `string` | a short sentence | The text. Wrap each phrase that opens a panel in `**double asterisks**`. |
| `popups` | `HoverPeekPopupItem[]` | required | `{ id, word, content, side? }`. A phrase matches by `word` or `id`, ignoring case. |
| `badge` | `string` | `undefined` | Eyebrow above the statement. |
| `themeColor` | `string` | `undefined` | Accent for the eyebrow and the open phrase. Buttons follow `--primary`. |

### HoverPeekNewsletter, HoverPeekContact and HoverPeekChat

| Prop | On | Description |
| --- | --- | --- |
| `logo` | all three | An image URL fills the logo tile; any node is shown on a round plate. Unset shows initials. |
| `title`, `description` | all three | Panel heading and its note. Chat uses `status` for the note. |
| `onSubscribe` | Newsletter | Receives the email. Resolve to show the thank-you. |
| `channels`, `onSubmit` | Contact | Logo chips `{ id, label, logo, href }`, and a handler for `{ email, message }`. |
| `suggestions`, `getReply` | Chat | Starter questions, and a function returning the answer. |

## Works with other components

- [Card Stack](https://avaraui.com/docs/nextjs/card-stack) is for a draggable deck that the reader controls.
- [Animated Typography](https://avaraui.com/docs/nextjs/animated-typography) is for kinetic headlines without a photo reveal.
- [Memories Card](https://avaraui.com/docs/nextjs/memories-card) is for photo album reveals.
- [Popover](https://avaraui.com/docs/nextjs/popover) is the panel `HoverPeekPopup` is built on, for menus opened from a button.

## How are bold words in statement linked to image decks in HoverPeek?

Wrap a phrase in double asterisks inside `statement`, such as `**timeless craft**`, and add a `highlights` entry whose `word` or `id` is that phrase. Matching ignores case. A bold phrase with no matching entry falls back to the first highlight's images.

## How many images should each HoverPeek highlight have?

Any number. While the phrase is hovered, `HoverPeek` adds a card every `stackInterval` milliseconds and cycles through `images` in order, keeping the latest 10 cards on the deck. A small counter on the top card shows its position, such as 03 / 08.

## How do I change the HoverPeek card size and stacking speed?

Set `cardWidth` (200 by default) and `cardHeight`, which defaults to the same value so cards are square. `stackInterval` is the pause between cards in milliseconds, 280 by default, so a lower number stacks faster. Below 640px of viewport width the cards shrink to at most 135px.

## Does HoverPeek work on touch screens or with a keyboard?

Yes. A tap toggles the deck, and each phrase takes keyboard focus (Tab to open, Escape to close). The photos are `aria-hidden`, so keep the statement readable without them. With `prefers-reduced-motion` the cards appear and leave without animating.

## How do I set the HoverPeek accent colour?

Pass `themeColor` as `lavender`, `indigo`, `rose`, `emerald`, `zinc` or any CSS colour. It colours the `badge` text and the underline of the phrase being hovered. Leave it unset to keep the theme's default text colours.

## Which Hover Peek do I install?

Install `hover-peek` for the photo deck that follows the cursor, or `hover-peek-popup` for a panel that opens under the phrase. Each item installs on its own.

## When does the HoverPeekPopup panel close?

Only on Escape, a press outside the panel, or its close button. Moving the pointer away does not close it, so a visitor can finish typing and read the thank-you.

## How do I send the newsletter or contact form somewhere?

Pass `onSubscribe` to `HoverPeekNewsletter` or `onSubmit` to `HoverPeekContact`. The thank-you shows when the promise resolves; without a handler they wait 700 ms.

## How do I connect HoverPeekChat to a real assistant?

Pass `getReply`, a function that receives the visitor's text and returns the answer or a promise of it. The typing dots show while it runs.

---

Live previews and every example: https://avaraui.com/docs/nextjs/hover-peek
