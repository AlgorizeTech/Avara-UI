"use client";

import {
  ConversationTimeline,
  type TimelineCheckpoint,
} from "@/components/custom/blocks/ConversationTimelineBlock";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const WIDE = "(min-width: 640px)";
const subscribeWide = (onChange: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
/** True from the `sm` breakpoint up; assumes wide while server-rendering. */
const useIsWide = () =>
  useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => true,
  );

// "Default" on the page's colour picker means the theme's primary.
const getAccent = (c: string) => {
  if (c.startsWith("#")) return c;
  const map: Record<string, string> = {
    primary: "var(--primary)",
    default: "var(--primary)",
    indigo: "#6366f1",
    rose: "#f43f5e",
    emerald: "#10b981",
    lavender: "#9b8afb",
    amber: "#f59e0b",
    blue: "#3b82f6",
  };
  return map[c] || "var(--primary)";
};

const CONVERSATION: Array<TimelineCheckpoint & { body: string }> = [
  { id: "1", role: "system", label: "System prompt", body: "You are a helpful engineering assistant." },
  { id: "2", role: "user", label: "Can you help me set up auth?", body: "Can you help me set up auth? I'm on Next.js 15 with the app router." },
  { id: "3", role: "assistant", label: "Of course - let me walk you through it", body: "Of course - let me walk you through it. First we'll pick a provider, then wire the session middleware." },
  { id: "4", role: "user", label: "Let's go with GitHub OAuth", body: "Let's go with GitHub OAuth. We already have an org app registered." },
  { id: "5", role: "assistant", label: "Create the OAuth app callback", body: "Great. Set the callback URL to /api/auth/callback/github and grab the client id and secret." },
  { id: "6", role: "user", label: "Where do the secrets go?", body: "Where do the secrets go? .env.local or the platform's secret store?" },
  { id: "7", role: "assistant", label: "Use .env.local for dev, secrets store in prod", body: "Use .env.local for dev and your platform's secret store in prod. Never commit either." },
  { id: "8", role: "user", label: "How do I protect a route?", body: "How do I protect a route so only signed-in users can see the dashboard?" },
  { id: "9", role: "assistant", label: "Add middleware.ts with a matcher", body: "Add middleware.ts with a matcher for /dashboard/:path* and redirect when there's no session." },
  { id: "10", role: "user", label: "Can I read the session in a server component?", body: "Can I read the session in a server component, or only on the client?" },
  { id: "11", role: "assistant", label: "Yes - call auth() on the server", body: "Yes - call auth() at the top of the server component; it reads the cookie for you." },
  { id: "12", role: "user", label: "What about sign-out?", body: "What about sign-out? I'd like a button in the header." },
  { id: "13", role: "assistant", label: "signOut() in a server action", body: "Wrap signOut() in a server action and bind it to a form button - no client JS needed." },
  { id: "14", role: "user", label: "Perfect, thanks!", body: "Perfect, thanks! That's exactly what I needed." },
];

const ROLE_STYLE: Record<string, string> = {
  user: "self-end bg-primary text-primary-foreground",
  assistant: "self-start bg-[#F7F7F6] text-foreground dark:bg-background/50",
  system: "self-center bg-transparent text-[11px] font-mono uppercase tracking-wider text-muted-foreground",
};

function PairedWithChat({ accent }: { accent: string }) {
  const [activeId, setActiveId] = useState("2");
  const refs = useRef<Record<string, HTMLDivElement | null>>({});
  // A phone can't fit a 200px label column and the chat side by side, so the
  // rail drops to marks only there; the chat bubbles carry the text.
  const isWide = useIsWide();

  // Selecting a mark scrolls its message into view and highlights it.
  // Scrolls the chat box only: `scrollIntoView` would also scroll the page.
  const scrollerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = scrollerRef.current;
    const el = refs.current[activeId];
    if (!box || !el) return;
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    box.scrollTo({
      top: box.scrollTop + (r.top - b.top) - (b.height - r.height) / 2,
      behavior: "smooth",
    });
  }, [activeId]);

  return (
    <div className="flex w-full max-w-2xl items-start gap-3 rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:gap-6 sm:p-5">
      <ConversationTimeline
        checkpoints={CONVERSATION}
        activeId={activeId}
        onSelect={setActiveId}
        accent={accent}
        labelWidth={200}
        showLabels={isWide}
        className="shrink-0"
      />
      {/* p-1.5 leaves room for the active bubble's 4px ring — a scroll
          container clips anything outside its padding box. */}
      <div ref={scrollerRef} className="flex h-88 min-w-0 flex-1 flex-col gap-2 overflow-y-auto p-1.5 [scrollbar-width:thin]">
        {CONVERSATION.map((m) => (
          <div
            key={m.id}
            ref={(el) => {
              refs.current[m.id] = el;
            }}
            onClick={() => setActiveId(m.id)}
            // overflow-wrap:anywhere breaks paths and URLs that have no spaces.
            className={`max-w-[85%] cursor-pointer rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed [overflow-wrap:anywhere] transition-[box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${ROLE_STYLE[m.role ?? "assistant"]}`}
            style={
              m.id === activeId && m.role !== "system"
                ? { boxShadow: `0 0 0 2px var(--card), 0 0 0 4px ${accent}` }
                : undefined
            }
          >
            {m.body}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ConversationTimelineDemo({
  color = "primary",
  side = "right",
  rowHeight = 24,
  collapsedRowHeight = 10,
  visibleCount = 10,
  labelWidth = 240,
  example = "default",
}: {
  color?: string;
  side?: "left" | "right";
  rowHeight?: number;
  collapsedRowHeight?: number;
  visibleCount?: number;
  labelWidth?: number;
  /** Which preview to render. */
  example?: "default" | "left" | "density" | "chat";
}) {
  const accent = getAccent(color);
  const containerStyle =
    color && color !== "primary" && color !== "default"
      ? ({
          "--primary": accent,
          "--primary-foreground": "#ffffff",
        } as React.CSSProperties)
      : undefined;
  const [activeId, setActiveId] = useState("2");
  const frame = "w-full flex items-center justify-center min-h-[320px] px-6 py-12 relative z-10";

  if (example === "left") {
    return (
      <div className={frame} style={containerStyle}>
        <ConversationTimeline
          checkpoints={CONVERSATION}
          activeId={activeId}
          onSelect={setActiveId}
          side="left"
          accent={color === "primary" ? "#8b5cf6" : accent}
        />
      </div>
    );
  }

  if (example === "density") {
    return (
      <div className={frame} style={containerStyle}>
        <ConversationTimeline
          checkpoints={CONVERSATION}
          activeId={activeId}
          onSelect={setActiveId}
          side={side}
          accent={accent}
          rowHeight={rowHeight}
          collapsedRowHeight={collapsedRowHeight}
          visibleCount={visibleCount}
          labelWidth={labelWidth}
        />
      </div>
    );
  }

  if (example === "chat") {
    return (
      <div className={frame} style={containerStyle}>
        <PairedWithChat accent={accent} />
      </div>
    );
  }

  return (
    <div className={frame} style={containerStyle}>
      <ConversationTimeline
        checkpoints={CONVERSATION}
        activeId={activeId}
        onSelect={setActiveId}
        side={side}
        accent={accent}
      />
    </div>
  );
}
