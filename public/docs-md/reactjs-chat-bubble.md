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

The pieces assembled into a live messenger thread: type a message, watch the typing indicator, then the reply blurs in. Set the side once on the `ChatBubble` root and the children read it from context.

- Use `variant="sent"` on the root aligns the row right and unlocks `color` on `ChatMessage` and the ticks on `ChatTimestamp`. `"received"` is the default.
- `layout="group-top"` on the first bubble of a run tightens its bottom inner corner and hides the avatar. `"group-middle"` tightens both, and `"group-bottom"` closes the run and brings the avatar back.
- `fallback="SJ"` on `ChatAvatar` is required: the initials show until `src` loads, and stay if it fails.

```tsx
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import {
  ChatAvatar,
  ChatBubble,
  ChatMessage,
  ChatTimestamp,
  ChatTypingIndicator,
} from "@/components/custom/blocks/ChatBubbleBlock";
import {
  ImageIcon,
  MoreHorizontalIcon,
  PhoneIcon,
  SendIcon,
  SmilePlusIcon,
  VideoIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const SARAH =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg";
const ME =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg";

/** The card surface: lit by shadow, with a near-invisible ring and no border. */
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60";

/** A soft gray well with a hover step, for the round buttons in the header and composer. */
const WELL_BUTTON =
  "grid size-9 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70";

type Status = "sent" | "delivered" | "read";
type Msg = { id: number; from: "them" | "me"; text: string; time?: string; status?: Status };

const SEED: Msg[] = [
  { id: 1, from: "them", text: "Hey! Did you check out the new Docs UI kit?" },
  { id: 2, from: "them", text: "I heard it has a really clean compound component pattern for chat interfaces.", time: "10:24 AM" },
  { id: 3, from: "me", text: "Yeah, I'm playing with it right now." },
  {
    id: 4,
    from: "me",
    text: "The grouping logic is built right into the context, so the border radius adjusts automatically when messages stack.",
    time: "10:25 AM",
    status: "read",
  },
];

const OPENING_REPLY = "That's awesome! Does it have typing indicators too?";

const REPLIES = [
  "Ha, love that. Tell me more?",
  "Ooh, that's a good one.",
  "Totally. I was thinking the same thing.",
  "Wait, really? Send me a screenshot when you get a sec.",
  "Sounds like a plan. Let's try it tomorrow morning.",
  "Nice! The blur-in on new messages is my favourite part.",
  "I'll take a look and get back to you in a bit.",
  "Perfect, that works for me.",
];

const now = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

/** Rows added after the first paint skip the cascade the first load uses. */
const LIVE_ROW = { "--chat-row": 0 } as CSSProperties;

export default function ChatInterface() {
  const [thread, setThread] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState("");
  // How many replies are on their way. Above zero shows the typing indicator.
  const [pending, setPending] = useState(1);
  const [live, setLive] = useState(false);
  const nextId = useRef(SEED.length + 1);
  const lastReply = useRef(-1);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const scroller = useRef<HTMLDivElement>(null);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
  }, []);

  const deliver = useCallback((text: string) => {
    setPending((n) => Math.max(0, n - 1));
    setLive(true);
    setThread((t) => [
      // Everything sent so far has been read by the time they answer.
      ...t.map((m) => (m.status ? { ...m, status: "read" as Status } : m)),
      { id: nextId.current++, from: "them", text, time: now() },
    ]);
  }, []);

  // The opening "typing…" state, then the first reply.
  useEffect(() => {
    later(() => deliver(OPENING_REPLY), 2600);
    const pendingTimers = timers.current;
    return () => {
      pendingTimers.forEach(clearTimeout);
      pendingTimers.clear();
    };
  }, [later, deliver]);

  // Keep the newest row in view as the thread grows.
  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [thread.length, pending]);

  const send = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const id = nextId.current++;
    setDraft("");
    setLive(true);
    setThread((t) => [...t, { id, from: "me", text, time: now(), status: "sent" }]);

    later(() => setThread((t) => t.map((m) => (m.id === id ? { ...m, status: "delivered" } : m))), 600);
    // They start typing, then answer a moment later.
    later(() => setPending((n) => n + 1), 900);
    let pick = Math.floor(Math.random() * REPLIES.length);
    if (pick === lastReply.current) pick = (pick + 1) % REPLIES.length;
    lastReply.current = pick;
    later(() => deliver(REPLIES[pick]), 900 + 1400 + Math.random() * 900);
  };

  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8 max-w-xl">
        <div
          className={cn(
            TRAY,
            "mx-auto flex h-auto min-h-[500px] w-full max-w-[460px] flex-col overflow-hidden sm:h-[640px]",
          )}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-5 pb-3 pt-5">
            <div className="relative">
              <img src={SARAH} alt="Sarah Jenkins" className="size-10 rounded-full object-cover" />
              <span className="absolute bottom-0 right-0 flex size-3">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none"
                  aria-hidden
                />
                <span className="relative inline-flex size-3 rounded-full bg-emerald-500 ring-2 ring-card" />
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-medium leading-none text-foreground">Sarah Jenkins</h3>
              <span className="mt-1 block text-xs text-muted-foreground" aria-live="polite">
                {pending > 0 ? "Typing…" : "Online"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button type="button" aria-label="Voice call" className={WELL_BUTTON}>
                <PhoneIcon className="size-4" />
              </button>
              <button type="button" aria-label="Video call" className={WELL_BUTTON}>
                <VideoIcon className="size-4" />
              </button>
              <button type="button" aria-label="More" className={WELL_BUTTON}>
                <MoreHorizontalIcon className="size-4" />
              </button>
            </div>
          </div>

          {/* Chat area: the first child's `mt-auto` pins a short thread to the bottom and still scrolls a long one. */}
          <div ref={scroller} className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-5 py-4" role="log" aria-label="Conversation">
            <div className="chat-bubble-part mb-2 mt-auto text-center text-xs text-muted-foreground">Today</div>

            {thread.map((m, i) => {
              const prev = thread[i - 1];
              const next = thread[i + 1];
              const joinsPrev = prev?.from === m.from;
              const joinsNext = next?.from === m.from;
              const layout = joinsPrev
                ? joinsNext
                  ? "group-middle"
                  : "group-bottom"
                : joinsNext
                  ? "group-top"
                  : "default";
              const mine = m.from === "me";
              const face = mine ? { src: ME, fallback: "ME" } : { src: SARAH, fallback: "SJ" };
              // Only the seed rows play the first-load cascade.
              const style = live && m.id > SEED.length ? LIVE_ROW : undefined;
              return (
                <ChatBubble
                  key={m.id}
                  variant={mine ? "sent" : "received"}
                  layout={layout}
                  className={i > 0 && !joinsPrev ? "mt-2" : undefined}
                  style={style}
                >
                  <ChatAvatar {...face} />
                  <ChatMessage {...(mine ? { color: "primary" } : {})}>
                    {m.text}
                    {!joinsNext && m.time && <ChatTimestamp time={m.time} {...(m.status ? { status: m.status } : {})} />}
                  </ChatMessage>
                </ChatBubble>
              );
            })}

            {pending > 0 && (
              <ChatBubble
                variant="received"
                className={thread[thread.length - 1]?.from === "them" ? undefined : "mt-2"}
                style={live ? LIVE_ROW : undefined}
              >
                <ChatAvatar src={SARAH} fallback="SJ" />
                <ChatTypingIndicator />
              </ChatBubble>
            )}
          </div>

          {/* Composer: a well pill, no border */}
          <form onSubmit={send} className="p-4 pt-2">
            <div className="flex items-center gap-1 rounded-full bg-[#F7F7F6] p-1.5 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring dark:bg-background/50">
              <button type="button" aria-label="Add image" className={cn(WELL_BUTTON, "bg-transparent dark:bg-transparent")}>
                <ImageIcon className="size-4" />
              </button>
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message..."
                aria-label="Message"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent px-1 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button type="button" aria-label="Add emoji" className={cn(WELL_BUTTON, "bg-transparent dark:bg-transparent")}>
                <SmilePlusIcon className="size-4" />
              </button>
              <button
                type="submit"
                aria-label="Send"
                disabled={!draft.trim()}
                className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] disabled:opacity-55"
              >
                <SendIcon className="size-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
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
