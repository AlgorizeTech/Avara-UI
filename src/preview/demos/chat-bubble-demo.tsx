"use client";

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
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

const SARAH =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg";
const ME =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg";

/** The Tray surface: lit by shadow, with a near-invisible ring and no border. */
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60";

/** A soft gray well with a hover step, for the round buttons in the header and composer. */
const WELL_BUTTON =
  "grid size-9 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70";

/** The preview stage: a soft stone ground so the white card and its shadow read. */
function Stage({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div className="w-full">
      <div
        className={cn(
          "mx-auto w-full rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default function ChatBubbleDemo({
  color = "primary",
  isTyping = true,
}: {
  color?: string;
  isTyping?: boolean;
}) {
  return <Conversation color={color} startTyping={isTyping} />;
}

// ==========================================
// LIVE CONVERSATION
// ==========================================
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

/**
 * Rows added after the first paint should not wait in the cascade that the
 * first load uses, so they reset the row delay to zero.
 */
const LIVE_ROW = { "--chat-row": 0 } as CSSProperties;

function Conversation({ color, startTyping }: { color: string; startTyping: boolean }) {
  const [thread, setThread] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState("");
  // How many replies are on their way. Above zero shows the typing indicator.
  const [pending, setPending] = useState(startTyping ? 1 : 0);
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
    if (startTyping) later(() => deliver(OPENING_REPLY), 2600);
    const pendingTimers = timers.current;
    return () => {
      pendingTimers.forEach(clearTimeout);
      pendingTimers.clear();
    };
  }, [startTyping, later, deliver]);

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
    <Stage className="max-w-xl">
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

        {/* Chat Area: the first child's `mt-auto` pins a short thread to the bottom and still scrolls a long one. */}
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
                <ChatMessage {...(mine ? { color: color as any } : {})}>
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
    </Stage>
  );
}
