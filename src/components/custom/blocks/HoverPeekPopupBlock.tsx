"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { resolveAccent } from "@/lib/accent";
import { blurIn } from "@/lib/animate";
import { LogoPlate } from "../ui/logo-plate";
import {
  CheckIcon,
  LoaderCircleIcon,
  SendIcon,
  XIcon,
} from "../ui/animated-icons";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./PopoverBlock";

// ==========================================
// 1. TYPES
// ==========================================

/** One highlighted phrase and the panel that opens under it. */
export interface HoverPeekPopupItem {
  /** Matches the `**phrase**` in the statement by `word` or `id`, ignoring case. */
  id: string;
  word: string;
  /** Any node. The ready-made panels below are the usual choice. */
  content: ReactNode;
  /** Which side of the phrase the panel opens on. Defaults to "bottom". */
  side?: "top" | "bottom";
}

export interface HoverPeekPopupProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional eyebrow above the statement. */
  badge?: string;
  /** The statement. Wrap each phrase that opens a panel in `**double asterisks**`. */
  statement?: string;
  popups: HoverPeekPopupItem[];
  /** Accent for the eyebrow and the open phrase. Unset follows the theme. */
  themeColor?: string;
}

// ==========================================
// 2. STYLE TABLES
// ==========================================

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const ui = {
  well: "bg-[#F7F7F6] dark:bg-background/50",
  field: cn(
    "w-full rounded-full bg-[#F7F7F6] px-4 py-2.5 text-[13px] text-foreground outline-none placeholder:text-muted-foreground/70 sm:text-sm",
    "transition-shadow duration-500 focus-visible:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_28%,transparent)] dark:bg-background/50",
    SETTLE,
  ),
  primary: cn(
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground outline-none sm:text-sm",
    "transition-[transform,opacity,box-shadow] duration-500 hover:opacity-90 focus-visible:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_28%,transparent)] active:scale-[0.98] disabled:opacity-60",
    SETTLE,
  ),
  logo: "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_16px_-8px_rgba(0,0,0,0.3)]",
} as const;

const PANEL = "w-[min(22rem,calc(100vw-2rem))] !p-3 sm:!p-4";

// ==========================================
// 3. SHARED PARTS
// ==========================================

/** A brand mark: an image URL fills the plate, a node is shown as given. */
function Brand({ logo, title }: { logo?: string | ReactNode; title: string }) {
  if (typeof logo === "string") {
    return (
      <img
        src={logo}
        alt=""
        draggable={false}
        className={cn("size-10 shrink-0 rounded-[0.9rem] object-cover", ui.logo)}
      />
    );
  }
  return <LogoPlate title={title} logo={logo} className={cn("size-10", ui.logo)} />;
}

function PanelHeader({
  logo,
  title,
  note,
  trailing,
}: {
  logo?: string | ReactNode;
  title: string;
  note: string;
  trailing?: ReactNode;
}) {
  return (
    <div data-row className="flex items-center gap-3">
      <span data-arrive>
        <Brand logo={logo} title={title} />
      </span>
      <div data-arrive className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold leading-tight text-foreground sm:text-[15px]">
          {title}
        </p>
        <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{note}</p>
      </div>
      {trailing ? <span data-arrive>{trailing}</span> : null}
      <PopoverClose data-arrive>
        <button
          type="button"
          aria-label="Close"
          className={cn(
            "grid size-7 place-items-center rounded-full text-muted-foreground outline-none transition-colors duration-500 hover:bg-[#EFEFED] hover:text-foreground focus-visible:bg-[#EFEFED] dark:hover:bg-background/70",
            SETTLE,
            ui.well,
          )}
        >
          <XIcon className="size-3.5" />
        </button>
      </PopoverClose>
    </div>
  );
}

/** Blurs its child in whenever the key changes (form to thank-you, say). */
function Swap({ k, children }: { k: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (ref.current) blurIn([ref.current], 0, 0, 1.4);
  }, [k]);
  return <div ref={ref}>{children}</div>;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ==========================================
// 4. READY-MADE PANELS
// ==========================================

export interface HoverPeekNewsletterProps {
  logo?: string | ReactNode;
  title?: string;
  description?: string;
  placeholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  /** Resolve to show the thank-you. The default waits 700 ms. */
  onSubscribe?: (email: string) => void | Promise<void>;
}

export function HoverPeekNewsletter({
  logo,
  title = "The Avara Letter",
  description = "One calm email a month: new components, no spam.",
  placeholder = "you@company.com",
  buttonLabel = "Subscribe",
  successMessage = "You're on the list. Watch your inbox.",
  onSubscribe,
}: HoverPeekNewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "done">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "busy") return;
    setStatus("busy");
    await (onSubscribe ? onSubscribe(email) : wait(700));
    setStatus("done");
  };

  return (
    <div className="flex flex-col gap-3.5">
      <PanelHeader logo={logo} title={title} note={description} />
      <Swap k={status === "done" ? "done" : "form"}>
        {status === "done" ? (
          <p
            role="status"
            className={cn(
              "flex items-center gap-2.5 rounded-[1.25rem] px-3.5 py-3 text-[13px] text-foreground sm:text-sm",
              ui.well,
            )}
          >
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
              <CheckIcon className="size-3" animateOnMount />
            </span>
            {successMessage}
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
            <input
              data-arrive
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              aria-label="Email address"
              className={cn(ui.field, "min-w-0 sm:flex-1")}
            />
            <button data-arrive type="submit" disabled={status === "busy"} className={ui.primary}>
              {status === "busy" ? (
                <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" animated={false} />
              ) : null}
              {buttonLabel}
            </button>
          </form>
        )}
      </Swap>
    </div>
  );
}

export interface HoverPeekChannel {
  id: string;
  label: string;
  /** A logo image URL. */
  logo: string;
  href: string;
}

export interface HoverPeekContactProps {
  logo?: string | ReactNode;
  title?: string;
  description?: string;
  /** Quick ways to reach you, shown as logo chips. */
  channels?: HoverPeekChannel[];
  messagePlaceholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  /** Resolve to show the thank-you. The default waits 700 ms. */
  onSubmit?: (value: { email: string; message: string }) => void | Promise<void>;
}

export function HoverPeekContact({
  logo,
  title = "Talk to our team",
  description = "We reply within one working day.",
  channels = [],
  messagePlaceholder = "How can we help?",
  buttonLabel = "Send message",
  successMessage = "Thanks. We'll be in touch shortly.",
  onSubmit,
}: HoverPeekContactProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "done">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "busy") return;
    setStatus("busy");
    await (onSubmit ? onSubmit({ email, message }) : wait(700));
    setStatus("done");
  };

  return (
    <div className="flex flex-col gap-3.5">
      <PanelHeader logo={logo} title={title} note={description} />
      {channels.length > 0 ? (
        <div data-row className="flex flex-wrap gap-1.5">
          {channels.map((c) => (
            <a
              key={c.id}
              data-arrive
              href={c.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-xs font-medium text-foreground outline-none",
                "transition-colors duration-500 hover:bg-[#EFEFED] focus-visible:bg-[#EFEFED] dark:hover:bg-background/70 dark:focus-visible:bg-background/70",
                SETTLE,
                ui.well,
              )}
            >
              <LogoPlate title={c.label} logo={c.logo} className="size-6 shadow-[0_1px_2px_rgba(0,0,0,0.08)]" />
              {c.label}
            </a>
          ))}
        </div>
      ) : null}
      <Swap k={status === "done" ? "done" : "form"}>
        {status === "done" ? (
          <p
            role="status"
            className={cn(
              "flex items-center gap-2.5 rounded-[1.25rem] px-3.5 py-3 text-[13px] text-foreground sm:text-sm",
              ui.well,
            )}
          >
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
              <CheckIcon className="size-3" animateOnMount />
            </span>
            {successMessage}
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-2">
            <input
              data-arrive
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email address"
              className={ui.field}
            />
            <textarea
              data-arrive
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={messagePlaceholder}
              aria-label="Message"
              className={cn(ui.field, "resize-none rounded-[1.25rem]")}
            />
            <button data-arrive type="submit" disabled={status === "busy"} className={ui.primary}>
              {status === "busy" ? (
                <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" animated={false} />
              ) : (
                <SendIcon className="size-4" />
              )}
              {buttonLabel}
            </button>
          </form>
        )}
      </Swap>
    </div>
  );
}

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

// ==========================================
// 5. THE STATEMENT
// ==========================================

const OPEN_DELAY = 90;

export function HoverPeekPopup({
  badge,
  statement = "Questions? **Join the newsletter**, **send us a note** or **chat with the assistant**.",
  popups,
  themeColor,
  className,
  ...props
}: HoverPeekPopupProps) {
  const accent = resolveAccent(themeColor);
  const [openId, setOpenId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const tokens = useMemo(
    () =>
      statement.split(/(\*\*.*?\*\*)/g).map((part) => {
        if (!(part.startsWith("**") && part.endsWith("**"))) return { text: part };
        const word = part.slice(2, -2).trim();
        const item = popups.find(
          (p) => p.word.toLowerCase() === word.toLowerCase() || p.id.toLowerCase() === word.toLowerCase(),
        );
        return { text: word, item };
      }),
    [statement, popups],
  );

  return (
    <section
      className={cn(
        // The statement sits at the top so a panel opening below it has the room.
        "relative flex min-h-[28rem] w-full flex-col items-center justify-start px-4 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-2 text-center sm:px-6">
        {badge ? (
          <span
            className="mb-5 text-xs font-medium tracking-wider text-muted-foreground sm:mb-8 sm:text-sm"
            style={{ color: accent ?? undefined }}
          >
            {badge}
          </span>
        ) : null}
        <div className="text-lg font-normal leading-[1.9] tracking-tight text-foreground/85 sm:text-2xl sm:leading-[1.7] md:text-3xl lg:text-[2.25rem]">
          {tokens.map((t, i) => {
            const item = "item" in t ? t.item : undefined;
            if (!item) return <React.Fragment key={i}>{t.text}</React.Fragment>;
            const open = openId === item.id;
            return (
              <span
                key={i}
                className="mx-0.5 inline-block align-baseline"
                // Hover (after a short intent delay), tap or keyboard focus opens it.
                // It stays open until Escape, a press outside, or the close button.
                onPointerEnter={() => {
                  if (timer.current) clearTimeout(timer.current);
                  timer.current = setTimeout(() => setOpenId(item.id), OPEN_DELAY);
                }}
                onPointerLeave={() => {
                  if (timer.current) clearTimeout(timer.current);
                }}
              >
                <Popover
                  open={open}
                  onOpenChange={(next) => setOpenId(next ? item.id : null)}
                  className="inline-flex align-baseline"
                >
                  <PopoverTrigger
                    onClick={(e) => {
                      // Opens only; closing is Escape, an outside press or the close button.
                      e.preventDefault();
                      setOpenId(item.id);
                    }}
                    className={cn(
                      "rounded-lg px-1.5 font-serif italic underline decoration-foreground/40 decoration-1 underline-offset-[6px] sm:underline-offset-[8px]",
                      "transition-[color,background-color,text-decoration-color] duration-500",
                      SETTLE,
                      "hover:text-foreground hover:decoration-foreground",
                      open && "bg-foreground/[0.06] text-foreground decoration-foreground decoration-2",
                    )}
                    style={{ textDecorationColor: open && accent ? accent : undefined }}
                  >
                    {item.word}
                  </PopoverTrigger>
                  <PopoverContent side={item.side ?? "bottom"} align="center" sideOffset={14} className={PANEL}>
                    {item.content}
                  </PopoverContent>
                </Popover>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HoverPeekPopup;
