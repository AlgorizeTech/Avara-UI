"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { blurIn } from "@/lib/animate";
import {
  SendIcon,
} from "../ui/animated-icons";
import {
  SETTLE,
  ui,
  PanelHeader,
  wait,
} from "@/components/custom/ui/hover-peek-popup-kit";

export { HoverPeekPopup } from "@/components/custom/ui/hover-peek-popup-kit";
export type {
  HoverPeekPopupItem,
  HoverPeekPopupProps,
} from "@/components/custom/ui/hover-peek-popup-kit";

export interface HoverPeekChatProps {
  logo?: string | ReactNode;
  title?: string;
  /** Shown under the title next to the online dot. */
  status?: string;
  greeting?: string;
  /** Tap-to-send starters. */
  suggestions?: string[];
  placeholder?: string;
  /** Return the bot's answer. The default is a short canned line. */
  getReply?: (text: string) => string | Promise<string>;
}

interface ChatLine {
  id: number;
  from: "bot" | "me";
  text: string;
}

export function HoverPeekChat({
  logo,
  title = "Avara Assistant",
  status = "Online now",
  greeting = "Hi! Ask me anything about the library.",
  suggestions = [],
  placeholder = "Type a message",
  getReply,
}: HoverPeekChatProps) {
  const [lines, setLines] = useState<ChatLine[]>([{ id: 0, from: "bot", text: greeting }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const next = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [lines, typing]);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setDraft("");
      setLines((l) => [...l, { id: next.current++, from: "me", text }]);
      setTyping(true);
      const reply = await (getReply ? getReply(text) : wait(900).then(() => "Thanks! A teammate will follow up shortly."));
      setTyping(false);
      setLines((l) => [...l, { id: next.current++, from: "bot", text: reply }]);
    },
    [getReply, typing],
  );

  return (
    <div className="flex flex-col gap-3">
      <PanelHeader
        logo={logo}
        title={title}
        note={status}
        trailing={
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
        }
      />
      <div
        ref={listRef}
        data-arrive
        aria-live="polite"
        className={cn(
          "flex max-h-44 flex-col gap-2 rounded-[1.25rem] p-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [overflow-y:auto]",
          ui.well,
        )}
      >
        {lines.map((l) => (
          <ChatBubble key={l.id} from={l.from}>
            {l.text}
          </ChatBubble>
        ))}
        {typing ? (
          <ChatBubble from="bot">
            <span className="flex items-center gap-1 py-1" aria-label="Typing">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-pulse rounded-full bg-muted-foreground/60 motion-reduce:animate-none"
                  style={{ animationDelay: `${i * 160}ms` }}
                />
              ))}
            </span>
          </ChatBubble>
        ) : null}
      </div>
      {suggestions.length > 0 && lines.length === 1 ? (
        <div data-row className="flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              data-arrive
              onClick={() => send(s)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs text-foreground outline-none transition-colors duration-500 hover:bg-[#EFEFED] focus-visible:bg-[#EFEFED] dark:hover:bg-background/70",
                SETTLE,
                ui.well,
              )}
            >
              {s}
            </button>
          ))}
        </div>
      ) : null}
      <form
        data-arrive
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="flex items-center gap-2"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          aria-label="Message"
          className={cn(ui.field, "min-w-0 flex-1")}
        />
        <button type="submit" aria-label="Send" disabled={!draft.trim() || typing} className={cn(ui.primary, "size-10 shrink-0 !p-0")}>
          <SendIcon className="size-4" />
        </button>
      </form>
    </div>
  );
}

function ChatBubble({ from, children }: { from: "bot" | "me"; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) blurIn([ref.current], 0, 0, 1.4);
  }, []);
  return (
    <div
      ref={ref}
      className={cn(
        "max-w-[85%] rounded-[1.1rem] px-3 py-2 text-[13px] leading-snug sm:text-sm",
        from === "me"
          ? "self-end rounded-br-md bg-primary text-primary-foreground"
          : "self-start rounded-bl-md bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
      )}
    >
      {children}
    </div>
  );
}

export default HoverPeekChat;
