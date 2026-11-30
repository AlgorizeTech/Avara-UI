---
title: "Shadcn Chat Bubble"
description: "Shadcn Chat Bubble. A complete, CSS-animated compound component system for building highly customized chat interfaces, messengers, and support widgets."
url: https://avaraui.com/docs/nextjs/chat-bubble
---

# Shadcn Chat Bubble

A complete, CSS-animated compound component system for building highly customized chat interfaces, messengers, and support widgets, with soft borderless bubbles that blur in one after another.

Building a polished chat interface requires handling complex edge cases: **message grouping** (dynamically adjusting border radiuses so stacked messages look connected), **typing indicators**, **read receipts**, and smooth entrance animations. This component abstracts all of that logic using React Context and lightweight CSS animations — no animation library.

---

These are compound components: `ChatBubble` is the root and publishes `variant` and `layout` through context, so `ChatAvatar`, `ChatMessage` and `ChatTimestamp` style themselves without being told twice.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/chat-bubble.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/chat-bubble
```

## Conversation

The pieces assembled into a messenger thread. Set the side once on the `ChatBubble` root and the children read it from context.

- Use `variant="sent"` on the root aligns the row right and unlocks `color` on `ChatMessage` and the ticks on `ChatTimestamp`. `"received"` is the default.
- `fallback="SJ"` on `ChatAvatar` is required: the initials show until `src` loads, and stay if it fails.

```tsx
import {
  ChatAvatar,
  ChatBubble,
  ChatMessage,
  ChatTimestamp,
} from "@/components/custom/blocks/ChatBubbleBlock";
import {
  ImageIcon,
  SendIcon,
  SmilePlusIcon,
} from "@/components/custom/ui/animated-icons";

export default function ChatInterface() {
  return (
    <div className="flex h-auto min-h-[500px] w-full max-w-[400px] flex-col overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] sm:h-[640px] dark:ring-border/60">
      {/* Header — plain markup, not part of the block. No divider: tone and space do the work. */}
      <div className="flex items-center gap-3 px-5 pb-3 pt-5">
        <ChatAvatar src="/avatars/sarah.jpg" fallback="SJ" className="size-10" />
        <div>
          <h3 className="text-sm font-medium leading-none text-foreground">
            Sarah Jenkins
          </h3>
          <span className="mt-1 block text-xs text-muted-foreground">
            Online
          </span>
        </div>
      </div>

      {/* Messages — `layout` is what rounds the stacked corners for you */}
      <div className="flex flex-1 flex-col justify-start space-y-1 overflow-y-auto px-5 py-4 sm:justify-end">
        <ChatBubble variant="received" layout="group-top">
          <ChatAvatar fallback="SJ" />
          <ChatMessage>Hey! Did you check out the new Docs UI kit?</ChatMessage>
        </ChatBubble>

        <ChatBubble variant="received" layout="group-bottom">
          <ChatAvatar fallback="SJ" />
          <ChatMessage>
            I heard it has a really clean compound component pattern for
            chat interfaces.
            <ChatTimestamp time="10:24 AM" />
          </ChatMessage>
        </ChatBubble>

        <div className="h-4" />

        <ChatBubble variant="sent" layout="group-top">
          <ChatAvatar fallback="ME" />
          <ChatMessage>Yeah, I'm playing with it right now.</ChatMessage>
        </ChatBubble>

        <ChatBubble variant="sent" layout="group-bottom">
          <ChatAvatar fallback="ME" />
          <ChatMessage>
            The grouping logic is built right into the context, so the
            border radius adjusts automatically when messages stack.
            <ChatTimestamp time="10:25 AM" status="read" />
          </ChatMessage>
        </ChatBubble>
      </div>

      {/* Composer — also plain markup */}
      <div className="p-4 pt-2">
        <div className="flex items-center gap-1 rounded-full bg-[#F7F7F6] p-1.5 dark:bg-background/50">
          <button type="button" aria-label="Add image" className="grid size-9 place-items-center rounded-full text-muted-foreground">
            <ImageIcon className="size-4" />
          </button>
          <span className="flex-1 px-1 text-sm text-muted-foreground">Type a message...</span>
          <button type="button" aria-label="Add emoji" className="grid size-9 place-items-center rounded-full text-muted-foreground">
            <SmilePlusIcon className="size-4" />
          </button>
          <button type="button" aria-label="Send" className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
            <SendIcon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
```

## Message grouping

- Use `layout="group-top"` on the first bubble of a run tightens its bottom inner corner and hides the avatar. `"group-middle"` tightens both, and `"group-bottom"` closes the run and brings the avatar back.

```tsx
import {
  ChatAvatar,
  ChatBubble,
  ChatMessage,
} from "@/components/custom/blocks/ChatBubbleBlock";

export default function GroupedMessages() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col space-y-1 p-4">
      {/* `layout` is the only thing that connects stacked messages — set it
          per bubble and the radii and avatar visibility follow. */}
      <ChatBubble variant="received" layout="group-top">
        <ChatAvatar fallback="SJ" />
        <ChatMessage>Three messages, one sender.</ChatMessage>
      </ChatBubble>

      <ChatBubble variant="received" layout="group-middle">
        <ChatAvatar fallback="SJ" />
        <ChatMessage>The inner corners tighten to 4px…</ChatMessage>
      </ChatBubble>

      <ChatBubble variant="received" layout="group-bottom">
        <ChatAvatar fallback="SJ" />
        <ChatMessage>…and only the last one keeps the avatar.</ChatMessage>
      </ChatBubble>

      <div className="h-5" />

      {/* The same three values mirror for outgoing messages. */}
      <ChatBubble variant="sent" layout="group-top">
        <ChatAvatar fallback="ME" />
        <ChatMessage>
          The same logic mirrors for sent messages.
        </ChatMessage>
      </ChatBubble>

      <ChatBubble variant="sent" layout="group-bottom">
        <ChatAvatar fallback="ME" />
        <ChatMessage>
          No manual border-radius maths required.
        </ChatMessage>
      </ChatBubble>
    </div>
  );
}
```

## Timestamps & read receipts

- Pass `time="10:25 AM"` is a plain string you format yourself, so `Just now` works in the same slot.
- `status="read"` adds ticks after the time that draw in as they appear: `"sent"` one grey, `"delivered"` two grey, `"read"` two blue. Leave it off for the time alone.

```tsx
import {
  ChatAvatar,
  ChatBubble,
  ChatMessage,
  ChatTimestamp,
} from "@/components/custom/blocks/ChatBubbleBlock";

export default function ReadReceipts() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col space-y-1 p-4">
      {/* `status` is read from the bubble's `variant` — ticks render on sent
          messages only, so a received bubble shows the time alone. */}
      <ChatBubble variant="received">
        <ChatAvatar fallback="SJ" />
        <ChatMessage>
          Received bubbles show the time only.
          <ChatTimestamp time="10:24 AM" />
        </ChatMessage>
      </ChatBubble>

      <div className="h-4" />

      <ChatBubble variant="sent">
        <ChatAvatar fallback="ME" />
        <ChatMessage>
          Sent — a single tick.
          <ChatTimestamp time="10:25 AM" status="sent" />
        </ChatMessage>
      </ChatBubble>

      <ChatBubble variant="sent">
        <ChatAvatar fallback="ME" />
        <ChatMessage>
          Delivered — double tick.
          <ChatTimestamp time="10:25 AM" status="delivered" />
        </ChatMessage>
      </ChatBubble>

      <ChatBubble variant="sent">
        <ChatAvatar fallback="ME" />
        <ChatMessage>
          Read — double tick, accented.
          <ChatTimestamp time="10:26 AM" status="read" />
        </ChatMessage>
      </ChatBubble>
    </div>
  );
}
```

## Typing indicator

`ChatTypingIndicator` takes no props of its own. It draws its own pill and loops until you unmount it.

- `variant` on the root sets the pill: `"received"` is a soft gray well cornered left, `"sent"` is the primary colour cornered right.

```tsx
import {
  ChatAvatar,
  ChatBubble,
  ChatMessage,
  ChatTypingIndicator,
} from "@/components/custom/blocks/ChatBubbleBlock";

export default function TypingIndicator() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col p-4">
      {/* The indicator draws its own pill, so it sits straight in the
          ChatBubble beside the avatar, no ChatMessage around it. */}
      <ChatBubble variant="received">
        <ChatAvatar fallback="SJ" />
        <ChatTypingIndicator />
      </ChatBubble>
    </div>
  );
}
```

## About Shadcn Chat Bubble

**What it is.** **Shadcn Chat Bubble** is a compound messaging primitive set (`ChatBubble`, `ChatAvatar`, `ChatMessage`, `ChatTimestamp`, and `ChatTypingIndicator`) with context-driven alignment, message grouping, and read receipts.

**How it is built.** `ChatBubble` publishes `variant` (`"sent" | "received"`) and `layout` (`"default" | "group-top" | "group-middle" | "group-bottom"`) via React Context, and the parts read them. The blur-in entrance and typing-dot animations are CSS keyframes that play only when `prefers-reduced-motion: no-preference`. Received bubbles are borderless gray wells, sent bubbles are lit by a soft shadow, and each row blurs in top to bottom with the face, message and time following one another. It installs only the shared animated icons, with no animation library and no `next/*` imports.

**When to use it.** Use it to assemble custom chat threads, live support widgets, comment feeds, and AI assistant message lists.

## For AI agents

**When to use**

- Assemble custom chat threads, live support widgets
- Comment feeds, AI assistant message lists

**When not to use**

- A complete two-pane messenger with contact search: use [Chat](https://avaraui.com/docs/reactjs/chat)
- An LLM assistant with a tool picker and model selector: use [AI Chat](https://avaraui.com/docs/reactjs/ai-chat)

**Agent notes**

- Render one `ChatBubble` per message. Set `variant="sent" | "received"` and optional `layout` (`"group-top" | "group-middle" | "group-bottom"`) on it; the child primitives read them from Context and throw if used outside a `ChatBubble`.
- Put `ChatAvatar` and `ChatMessage` as siblings inside the `ChatBubble`, and put `ChatTimestamp` inside the `ChatMessage`, as the example does.
- Always pass `fallback` initials on `ChatAvatar` for loading and error fallback states. In `group-top` and `group-middle` the avatar is hidden but still takes up space, so the rows stay aligned.
- `ChatMessage` `color` only applies to sent messages. Received messages always use the soft gray well.
- Use `ChatTimestamp` with `status="sent" | "delivered" | "read"` on sent messages, and mount `ChatTypingIndicator` inside its own `ChatBubble` while awaiting replies.

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `ChatBubble` | `variant` | `"sent" \| "received"` | `"received"` | Dictates the alignment of the message. `"sent"` aligns right, `"received"` aligns left. |
| `ChatBubble` | `layout` | `"default" \| "group-top" \| "group-middle" \| "group-bottom"` | `"default"` | Controls the dynamic border-radius logic to seamlessly connect stacked messages from the same sender. |
| `ChatAvatar` | `src` | `string` | `undefined` | Optional image URL for the user's avatar. |
| `ChatAvatar` | `fallback` | `string` | Required | The text initials to display if the image is missing or fails to load. |
| `ChatMessage` | `color` | `"primary" \| "default" \| "blue" \| "indigo" \| "rose" \| "emerald" \| "lavender" \| string` | `"primary"` | Sets the background color of the bubble. Only applies when the parent `variant` is set to `"sent"`. `"primary"` and `"default"` both follow your theme tokens. A string starting with `#` is used as the background with white text; any other unlisted name falls back to the theme. |
| `ChatTimestamp` | `time` | `string` | Required | The timestamp string rendered below the text (e.g., "10:24 AM"). |
| `ChatTimestamp` | `status` | `"sent" \| "delivered" \| "read"` | `undefined` | Renders animated checkmarks to indicate read receipts. Only visible if the parent `variant` is `"sent"`. |
| `All Components` | `className` | `string` | `undefined` | Accepts custom Tailwind CSS classes to override default styling. All components also accept standard HTML `<div>` attributes. |

## Works with other components

- Combine `ChatBubble` with [Chat](https://avaraui.com/docs/reactjs/chat) for a full two-pane messenger, [Voice Note](https://avaraui.com/docs/reactjs/voice-note) for inline audio messages, and [Conversation Timeline](https://avaraui.com/docs/reactjs/conversation-timeline) for threaded support logs.
- Show who is in the conversation with an [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) in your thread header.

## How do I group consecutive messages from the same sender?

Give each message its own `ChatBubble` and set `layout="group-top"` on the first, `"group-middle"` on the ones between, and `"group-bottom"` on the last. The inner corners tighten to a small radius, and the avatar stays hidden until the last bubble so the run reads as one block.

## How do I show a typing indicator with ChatTypingIndicator?

Render `<ChatTypingIndicator />` inside its own `ChatBubble` while you wait for a reply, and unmount it when the message arrives. It takes no props beyond standard `div` attributes. It reads `variant` from the parent, so `"received"` gives a gray pill on the left and `"sent"` a primary one on the right.

## How do I change the colour of sent messages in ChatMessage?

Set `color` on `ChatMessage` inside a `ChatBubble variant="sent"`. Choose `"primary"` (the default, which follows your theme), `"blue"`, `"indigo"`, `"rose"`, `"emerald"` or `"lavender"`, or pass a hex string such as `"#7c3aed"`. Received messages ignore `color` and always use the soft gray well.

## Why does ChatMessage throw "must be used within a ChatBubble root"?

`ChatAvatar`, `ChatMessage`, `ChatTimestamp` and `ChatTypingIndicator` read `variant` and `layout` from a React context that only `ChatBubble` provides, so rendering one on its own throws that error. Wrap each message in a `ChatBubble`, which also sets whether the row aligns left or right.

## What happens when a ChatAvatar image fails to load?

`ChatAvatar` shows the required `fallback` text, such as initials, on a round tile in a stable colour per name whenever `src` is missing or the image errors. It also checks on mount for an image that failed before hydration, so server-rendered pages still fall back. Changing `src` gives the new image a fresh attempt.

---

Live previews and every example: https://avaraui.com/docs/nextjs/chat-bubble
