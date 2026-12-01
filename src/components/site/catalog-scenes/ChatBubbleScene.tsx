"use client";

import {
  ChatAvatar,
  ChatBubble,
  ChatMessage,
  ChatTimestamp,
} from "@/components/custom/blocks/ChatBubbleBlock";

const FACE = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/";
const SARAH = `${FACE}v1790145139/pexels-photo-1587009-1790145143488.jpg`;
const ME = `${FACE}v1790145142/pexels-photo-2043590-1790145143488.jpg`;

/** Four messages: two received, two sent, each pair grouped as in the docs demo. */
const THREAD = [
  { from: "them", layout: "group-top", text: "Hey! Did you check out the new Docs UI kit?" },
  {
    from: "them",
    layout: "group-bottom",
    text: "I heard it has a really clean compound component pattern for chat interfaces.",
    time: "10:24 AM",
  },
  { from: "me", layout: "group-top", text: "Yeah, I'm playing with it right now." },
  {
    from: "me",
    layout: "group-bottom",
    text: "The grouping logic is built into the context, so the corners adjust when messages stack.",
    time: "10:25 AM",
    status: "read",
  },
] as const;

/**
 * The Chat Bubble catalog card's scene: the conversation itself, four messages
 * on the docs demo's tray. The demo wraps the thread in a tall messenger with a
 * header and a composer, which scaled into a card leaves the text unreadable.
 */
export default function ChatBubbleScene() {
  return (
    <div className="mx-auto w-full max-w-[460px] rounded-[1.75rem] bg-card px-5 py-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60">
      <div className="flex flex-col gap-0.5">
        {THREAD.map((m, i) => {
          const mine = m.from === "me";
          return (
            <ChatBubble
              key={i}
              variant={mine ? "sent" : "received"}
              layout={m.layout}
              className={i > 0 && m.layout === "group-top" ? "mt-2" : undefined}>
              <ChatAvatar src={mine ? ME : SARAH} fallback={mine ? "ME" : "SJ"} />
              <ChatMessage>
                {m.text}
                {"time" in m && (
                  <ChatTimestamp
                    time={m.time}
                    {...("status" in m ? { status: m.status } : {})}
                  />
                )}
              </ChatMessage>
            </ChatBubble>
          );
        })}
      </div>
    </div>
  );
}
