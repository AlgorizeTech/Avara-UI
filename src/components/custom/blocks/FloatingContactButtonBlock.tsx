"use client";

import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  ChevronLeftIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
  SendIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, prefersReducedMotion, useHoverPill } from "@/lib/animate";

export interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "agent";
  timestamp?: string;
}

export type ContactChannelIcon = "chat" | "mail" | "phone" | "calendar";

export interface ContactChannel {
  id: string;
  label: string;
  description?: string;
  icon?: ContactChannelIcon;
  /** Opens as a link. Without it the row is a button that calls `onSelect`. */
  href?: string;
  onSelect?: () => void;
}

export interface FloatingContactButtonProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** `chat` opens a conversation, `menu` a list of ways to get in touch. */
  variant?: "chat" | "menu";
  position?: "bottom-right" | "bottom-left";
  /** `fixed` anchors to the viewport, `absolute` to the nearest positioned parent. */
  containerMode?: "fixed" | "absolute";
  title?: string;
  subtitle?: string;
  /** The agent shown in the chat header. */
  avatarUrl?: string;
  /** Faces on the closed launcher. */
  team?: string[];
  /** Text on the closed launcher. */
  launcherLabel?: string;
  defaultOpen?: boolean;
  initialMessages?: ChatMessage[];
  /** Quick replies under the greeting. They go away after the first message. */
  suggestions?: string[];
  /** The reply that follows a message, or `false` for none. */
  autoReply?: string | false;
  /** The rows of the `menu` variant. */
  channels?: ContactChannel[];
  onSendMessage?: (message: string) => void;
}

const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SETTLE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
/** Chips that sit inside a well, so they read as white on the grey. */
const CHIP = "bg-card shadow-[0_1px_2px_rgb(0_0_0/0.05)]";
const CHIP_HOVER = "hover:bg-card/70";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const FACE = (v: string, file: string) =>
  `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/${v}/${file}`;
const TEAM = [
  FACE("v1790145139", "pexels-photo-1036623-1790145143487.jpg"),
  FACE("v1790145142", "pexels-photo-2043590-1790145143488.jpg"),
  FACE("v1790145139", "pexels-photo-1587009-1790145143488.jpg"),
];

const DEFAULT_CHANNELS: ContactChannel[] = [
  { id: "chat", label: "Chat with us", description: "Replies in about 2 minutes", icon: "chat" },
  { id: "mail", label: "Email support", description: "hello@acme.com", icon: "mail", href: "mailto:hello@acme.com" },
  { id: "call", label: "Call sales", description: "Mon to Fri, 9 to 6", icon: "phone", href: "tel:+15550100" },
  { id: "demo", label: "Book a demo", description: "A 20 minute walkthrough", icon: "calendar", href: "#" },
];

const DEFAULT_MESSAGES: ChatMessage[] = [
  { id: "1", text: "Hi there! How can we help you today?", sender: "agent" },
];

function ChannelIcon({ name }: { name: ContactChannelIcon }) {
  const cls = "size-5";
  if (name === "mail") return <MailIcon className={cls} />;
  if (name === "phone") return <PhoneIcon className={cls} />;
  if (name === "calendar") return <CalendarIcon className={cls} />;
  return <MessageCircleIcon className={cls} />;
}

/** The three dots of a reply being written. */
function Typing() {
  return (
    <div className={cn("flex w-fit items-center gap-1 rounded-[1.25rem] rounded-bl-md px-4 py-3.5", CHIP)} aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 rounded-full bg-muted-foreground/60 motion-safe:animate-bounce"
          style={{ animationDelay: `${i * 140}ms` }}
        />
      ))}
    </div>
  );
}

export const FloatingContactButtonBlock = React.forwardRef<
  HTMLDivElement,
  FloatingContactButtonProps
>(
  (
    {
      variant = "chat",
      position = "bottom-right",
      containerMode = "fixed",
      title,
      subtitle,
      avatarUrl = TEAM[0],
      team = TEAM,
      launcherLabel,
      defaultOpen = false,
      initialMessages = DEFAULT_MESSAGES,
      suggestions = ["Pricing", "Book a demo", "Talk to support"],
      autoReply = "Thanks for reaching out! A member of the team will reply shortly.",
      channels = DEFAULT_CHANNELS,
      onSendMessage,
      className,
      ...props
    },
    ref,
  ) => {
    /* The menu variant opens the chat in place when "Chat with us" is picked. */
    const [view, setView] = useState<"chat" | "menu">(variant);
    const isChat = view === "chat";
    const ownTitle = view === variant;
    const heading = (ownTitle ? title : undefined) ?? (isChat ? "Chat with us" : "How can we help?");
    const sub = (ownTitle ? subtitle : undefined) ?? (isChat ? "We typically reply in a few minutes" : "Pick the way that suits you");
    const launcher = launcherLabel ?? (variant === "chat" ? "Chat with us" : "Contact us");

    const [open, setOpen] = useState(defaultOpen);
    const [mounted, setMounted] = useState(defaultOpen);
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [draft, setDraft] = useState("");
    const [typing, setTyping] = useState(false);
    const panel = useRef<HTMLDivElement>(null);
    const scroller = useRef<HTMLDivElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const firstRow = useRef<HTMLElement | null>(null);
    const seen = useRef(0);
    const panelId = useId();
    const { containerProps, pillRef, hide } = useHoverPill<HTMLUListElement>();
    const replyTimer = useRef<number | undefined>(undefined);
    /** Panel height before a view change, so the resize can be animated. */
    const fromHeight = useRef<number | null>(null);
    /** Focus follows a click, not the first paint of an open-on-mount widget. */
    const userToggled = useRef(false);

    useEffect(() => () => window.clearTimeout(replyTimer.current), []);

    /* Opening mounts the panel; closing plays the exit and then unmounts it. */
    const toggle = useCallback(() => {
      userToggled.current = true;
      if (open) hide();
      setOpen((o) => !o);
      if (!open) {
        setView(variant);
        setMounted(true);
      }
    }, [open, hide, variant]);

    const goTo = (next: "chat" | "menu") => {
      userToggled.current = true;
      fromHeight.current = panel.current?.offsetHeight ?? null;
      hide();
      setView(next);
    };

    useLayoutEffect(() => {
      const el = panel.current;
      const from = fromHeight.current;
      fromHeight.current = null;
      if (!el || from === null || prefersReducedMotion()) return;
      const to = el.offsetHeight;
      if (from !== to) {
        el.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: 450, easing: SETTLE });
      }
      blurIn(Array.from(el.querySelectorAll<HTMLElement>("[data-part]")), 55, 120, 1.7);
    }, [view]);

    useEffect(() => {
      if (!open || !userToggled.current) return;
      const t = window.setTimeout(() => (input.current ?? firstRow.current)?.focus({ preventScroll: true }), 80);
      return () => window.clearTimeout(t);
    }, [view, open]);

    useLayoutEffect(() => {
      const el = panel.current;
      if (!el || !open) return;
      el.getAnimations().forEach((a) => a.cancel());
      if (prefersReducedMotion()) return;
      el.animate(
        [
          { opacity: 0, filter: "blur(10px)", transform: "translateY(14px) scale(0.97)" },
          { opacity: 1, filter: "blur(0px)", transform: "translateY(0) scale(1)" },
        ],
        { duration: 450, easing: SETTLE },
      );
      blurIn(Array.from(el.querySelectorAll<HTMLElement>("[data-part]")), 55, 140, 1.7);
    }, [open, mounted]);

    useEffect(() => {
      if (open && userToggled.current) {
        const t = window.setTimeout(() => (input.current ?? firstRow.current)?.focus({ preventScroll: true }), 60);
        return () => window.clearTimeout(t);
      }
    }, [open, mounted]);

    useEffect(() => {
      if (open || !mounted) return;
      const el = panel.current;
      if (!el || prefersReducedMotion()) {
        setMounted(false);
        return;
      }
      const a = el.animate(
        [
          { opacity: 1, filter: "blur(0px)", transform: "translateY(0)" },
          { opacity: 0, filter: "blur(6px)", transform: "translateY(6px)" },
        ],
        { duration: 180, easing: "ease-out", fill: "forwards" },
      );
      a.onfinish = () => setMounted(false);
      return () => {
        a.onfinish = null;
      };
    }, [open, mounted]);

    useEffect(() => {
      if (!open) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key !== "Escape") return;
        hide();
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [open, hide]);

    /* New messages settle in with the blur, and the thread follows them. */
    useEffect(() => {
      const list = scroller.current;
      if (!list) return;
      const items = Array.from(list.querySelectorAll<HTMLElement>("[data-message]"));
      if (seen.current && items.length > seen.current) blurIn(items.slice(seen.current), 55, 0, 1.7);
      seen.current = items.length;
      list.scrollTo({ top: list.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }, [messages, typing, mounted]);

    const send = (text: string) => {
      const value = text.trim();
      if (!value) return;
      setMessages((m) => [...m, { id: `u${Date.now()}`, text: value, sender: "user" }]);
      setDraft("");
      onSendMessage?.(value);
      if (autoReply === false) return;
      setTyping(true);
      replyTimer.current = window.setTimeout(() => {
        setTyping(false);
        setMessages((m) => [...m, { id: `a${Date.now()}`, text: autoReply, sender: "agent" }]);
      }, 1400);
    };

    const hasUserMessage = messages.some((m) => m.sender === "user");
    const right = position === "bottom-right";

    return (
      <div
        ref={ref}
        className={cn(
          "pointer-events-none flex flex-col gap-3",
          right ? "items-end" : "items-start",
          containerMode === "fixed"
            ? "fixed bottom-4 z-50 sm:bottom-6"
            : "absolute bottom-4 z-[5] sm:bottom-6",
          right ? "right-4 sm:right-6" : "left-4 sm:left-6",
          className,
        )}
        style={containerMode === "fixed" ? { maxWidth: "calc(100vw - 2rem)" } : { maxWidth: "calc(100% - 2rem)" }}
        {...props}
      >
        {mounted && (
          <div
            ref={panel}
            id={panelId}
            role="dialog"
            aria-label={heading}
            className={cn(
              "pointer-events-auto flex w-[24rem] max-w-full flex-col overflow-hidden",
              right ? "origin-bottom-right" : "origin-bottom-left",
              TRAY,
              isChat ? "h-[30rem] max-h-[calc(100dvh-8rem)]" : "",
            )}
          >
            <div data-part className="flex items-center gap-3 p-4">
              {variant === "menu" && isChat ? (
                <button
                  type="button"
                  onClick={() => goTo("menu")}
                  aria-label="Back to contact options"
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.98]",
                    SETTLE_CLASS,
                    WELL,
                    WELL_HOVER,
                    FOCUS,
                  )}
                >
                  <ChevronLeftIcon className="size-4" />
                </button>
              ) : null}
              {isChat ? (
                <span className="relative shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={avatarUrl} alt="" className="size-11 rounded-full object-cover ring-2 ring-card" />
                  <span className="absolute bottom-0 right-0 size-3 rounded-full bg-emerald-500 ring-2 ring-card" />
                </span>
              ) : null}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-foreground">{heading}</h3>
                <p className="truncate text-xs text-muted-foreground">{sub}</p>
              </div>
              <button
                type="button"
                onClick={toggle}
                aria-label="Close"
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.98]",
                  SETTLE_CLASS,
                  WELL,
                  WELL_HOVER,
                  FOCUS,
                )}
              >
                <XIcon className="size-4" />
              </button>
            </div>

            {isChat ? (
              <div data-part className={cn("mx-2 mb-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.25rem]", WELL)}>
                <div ref={scroller} className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-4 pb-2 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <span data-part className="mx-auto mb-1 rounded-full px-3 py-1 text-[11px] text-muted-foreground">
                    Today
                  </span>
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      data-message
                      data-part={m.id === messages[0]?.id ? "" : undefined}
                      className={cn(
                        "max-w-[85%] whitespace-pre-wrap break-words rounded-[1.25rem] px-4 py-2.5 text-sm leading-relaxed",
                        m.sender === "user"
                          ? "self-end rounded-br-md bg-primary text-primary-foreground"
                          : cn("self-start rounded-bl-md text-foreground", CHIP),
                      )}
                    >
                      {m.text}
                    </div>
                  ))}
                  {typing && <Typing />}
                </div>

                {!hasUserMessage && suggestions.length > 0 && (
                  <div data-part className="flex flex-wrap gap-2 px-4 pb-2 pt-1">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors duration-500 active:scale-[0.98]",
                          SETTLE_CLASS,
                          CHIP,
                          CHIP_HOVER,
                          FOCUS,
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                <form
                  data-part
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(draft);
                  }}
                  className="p-3"
                >
                  <div className={cn("flex items-center gap-2 rounded-full py-1.5 pl-5 pr-1.5 focus-within:ring-2 focus-within:ring-ring", CHIP)}>
                    <label htmlFor={`${panelId}-msg`} className="sr-only">
                      Message
                    </label>
                    <input
                      ref={input}
                      id={`${panelId}-msg`}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Write a message"
                      autoComplete="off"
                      className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim()}
                      aria-label="Send"
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 active:scale-[0.98] disabled:opacity-55",
                        SETTLE_CLASS,
                        FOCUS,
                      )}
                    >
                      <SendIcon className="size-4" />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <>
                <ul {...containerProps} className={cn("relative mx-2 mb-1 flex flex-col rounded-[1.25rem] p-1.5", WELL)} role="list">
                  <span
                    ref={pillRef}
                    aria-hidden
                    className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
                  />
                  {channels.map((c, i) => {
                    const row = cn(
                      "group relative z-10 flex w-full items-center gap-3 rounded-[1.25rem] px-2 py-2.5 text-left transition-colors duration-300",
                      FOCUS,
                    );
                    const inner = (
                      <>
                        <span className={cn("grid size-11 shrink-0 place-items-center rounded-full text-foreground", CHIP)}>
                          <ChannelIcon name={c.icon ?? "chat"} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-foreground">{c.label}</span>
                          {c.description && <span className="block truncate text-xs text-muted-foreground">{c.description}</span>}
                        </span>
                        <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-foreground" />
                      </>
                    );
                    return (
                      <li key={c.id} data-part data-pill className="relative z-10 list-none">
                        {c.href ? (
                          <a
                            ref={i === 0 ? (el) => { firstRow.current = el; } : undefined}
                            href={c.href}
                            onClick={c.onSelect}
                            className={row}
                          >
                            {inner}
                          </a>
                        ) : (
                          <button
                            type="button"
                            ref={i === 0 ? (el) => { firstRow.current = el; } : undefined}
                            onClick={() => {
                              c.onSelect?.();
                              if ((c.icon ?? "chat") === "chat") goTo("chat");
                            }}
                            className={row}
                          >
                            {inner}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <p data-part className="flex items-center gap-2 px-6 pb-4 pt-3 text-xs text-muted-foreground">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  We are online now
                </p>
              </>
            )}
          </div>
        )}

        <button
          ref={trigger}
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={mounted ? panelId : undefined}
          aria-label={open ? "Close contact panel" : launcher}
          className={cn(
            "pointer-events-auto flex h-14 items-center rounded-full bg-card p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-[transform,box-shadow] duration-500 hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] active:scale-[0.98]",
            SETTLE_CLASS,
            FOCUS,
          )}
        >
          <span
            className="grid transition-[grid-template-columns,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              gridTemplateColumns: open ? "0fr" : "1fr",
              opacity: open ? 0 : 1,
              filter: open ? "blur(6px)" : "blur(0px)",
            }}
          >
            <span className="overflow-hidden">
              <span className="flex items-center gap-3 whitespace-nowrap pl-1 pr-3">
                <span className="flex">
                  {team.slice(0, 3).map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt="" className={cn("size-9 rounded-full object-cover ring-2 ring-card", i > 0 && "-ml-3")} />
                  ))}
                </span>
                <span className="text-sm font-medium text-foreground">{launcher}</span>
              </span>
            </span>
          </span>
          <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <span
              className="absolute grid place-items-center transition-[opacity,filter,transform] duration-500"
              style={{
                transitionTimingFunction: SETTLE,
                opacity: open ? 0 : 1,
                filter: open ? "blur(4px)" : "blur(0px)",
                transform: open ? "rotate(-60deg) scale(0.6)" : "none",
              }}
            >
              <MessageCircleIcon className="size-5" />
            </span>
            <span
              className="absolute grid place-items-center transition-[opacity,filter,transform] duration-500"
              style={{
                transitionTimingFunction: SETTLE,
                opacity: open ? 1 : 0,
                filter: open ? "blur(0px)" : "blur(4px)",
                transform: open ? "none" : "rotate(60deg) scale(0.6)",
              }}
            >
              <XIcon className="size-5" />
            </span>
          </span>
        </button>
      </div>
    );
  },
);

FloatingContactButtonBlock.displayName = "FloatingContactButtonBlock";
