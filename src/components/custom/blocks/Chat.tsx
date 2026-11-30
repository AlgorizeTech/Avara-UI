"use client";

import {
  CheckCheckIcon,
  MenuIcon,
  MessageCircleIcon,
  MicIcon,
  MoreVerticalIcon,
  PaperclipIcon,
  PhoneIcon,
  SearchIcon,
  SendIcon,
  VideoIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// ==========================================
// VARIANT & COLOR CONFIGURATION
// ==========================================
export type ChatVariant = "default" | "minimal" | "glass" | "liquid-glass";

// Added (string & {}) so it accepts arbitrary hex codes without losing IDE autocomplete for the presets
export type ChatColor = "indigo" | "rose" | "emerald" | "zinc" | (string & {});

export function LiquidGlassSvgFilter() {
  return (
    <>
      <img
        src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: "fixed",
          top: "-9999px",
          left: "-9999px",
          width: "1px",
          height: "1px",
          opacity: 0,
          pointerEvents: "none",
        }}
      />
      <svg
        style={{
          position: "fixed",
          top: "-9999px",
          left: "-9999px",
          width: 0,
          height: 0,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        <defs>
          <filter
            id="glass-blur"
            x="0"
            y="0"
            width="100%"
            height="100%"
            filterUnits="objectBoundingBox"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.003 0.007"
              numOctaves="1"
              result="turbulence"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale="200"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
}

// ==========================================
// SHARED TOKENS (DESIGN.md: shadow and tone, never outlines)
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
/** Soft gray well: chips, inputs, the segmented track. */
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SHADOW_SURFACE =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const SHADOW_TRAY =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SHADOW_RAISED = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const SHADOW_PILL =
  "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
/** A large rounded container lit by shadow, with the near-invisible edge ring. */
const TRAY = `rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 ${SHADOW_TRAY}`;

/** Entrances run 1.7x faster than the base 450 ms / 55 ms blur recipe. */
const SPEED = 1.7;

/**
 * The glass shells paint their own text colours instead of inheriting the page's:
 * `text-foreground` and `text-muted-foreground` read these variables, so every
 * label inside stays legible whatever sits behind the panel.
 */
const GLASS_TEXT =
  "[--foreground:#18181b] [--color-foreground:#18181b] [--muted-foreground:#52525b] [--color-muted-foreground:#52525b] dark:[--foreground:#fafafa] dark:[--color-foreground:#fafafa] dark:[--muted-foreground:#d4d4d8] dark:[--color-muted-foreground:#d4d4d8]";
const LIQUID_TEXT =
  "text-white [--foreground:#ffffff] [--muted-foreground:rgba(255,255,255,0.78)] [--color-foreground:#ffffff] [--color-muted-foreground:rgba(255,255,255,0.78)]";

/**
 * The open conversation is a soft charcoal tint (a soft white one in dark mode)
 * whatever `color` is set to: the accent colour is too loud to carry a selected row.
 */
const BLACK_ACTIVE = {
  pill: "bg-zinc-900/[0.07] dark:bg-white/[0.12]",
  text: "text-zinc-900 dark:text-white",
  badge: "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900",
};

type Skin = {
  wrapper: string;
  sidebar: string;
  main: string;
  /** The search field, on the sidebar's ground. */
  input: string;
  /** The message box, on the thread's ground. */
  composer: string;
  msgThem: string;
  msgMe: string;
  /** All / Online switch: the track, the sliding pill, and the text on that pill. */
  track: string;
  pill: string;
  pillText: string;
  /** Ring that cuts the status dot out of its avatar, per ground. */
  ringSide: string;
  ringMain: string;
  /** Highlight for the open conversation. Omitted: the soft charcoal tint. */
  active?: { pill: string; text: string; badge: string };
  /** Accent-coloured text where the theme's own would vanish into a photo. */
  accentText?: string;
};

const chatVariants: Record<ChatVariant, Skin> = {
  // One tray: the list on the card, the thread as a gray well inset beside it.
  default: {
    wrapper: `overflow-hidden gap-2 p-2 ${TRAY}`,
    sidebar: `rounded-[1.25rem] max-sm:inset-y-2 max-sm:left-2 max-sm:bg-card max-sm:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]`,
    main: `overflow-hidden rounded-[1.25rem] ${WELL}`,
    input: WELL,
    composer: `bg-card ${SHADOW_SURFACE}`,
    msgThem: `bg-card text-foreground rounded-2xl rounded-bl-sm ${SHADOW_SURFACE}`,
    msgMe: "rounded-2xl rounded-br-sm shadow-sm",
    track: WELL,
    pill: `bg-card ${SHADOW_PILL}`,
    pillText: "text-foreground",
    ringSide: "ring-card",
    ringMain: "ring-[#F7F7F6] dark:ring-card",
  },
  // Two trays, not one: the list and the thread are separate cards with a gap.
  minimal: {
    wrapper:
      "gap-4 overflow-visible bg-transparent max-sm:overflow-hidden",
    sidebar: `overflow-hidden max-sm:inset-y-0 ${TRAY}`,
    main: `overflow-hidden ${TRAY}`,
    input: WELL,
    composer: WELL,
    msgThem: `${WELL} text-foreground rounded-2xl rounded-bl-sm`,
    msgMe: "rounded-2xl rounded-br-sm shadow-sm",
    track: WELL,
    pill: `bg-card ${SHADOW_PILL}`,
    pillText: "text-foreground",
    ringSide: "ring-card",
    ringMain: "ring-card",
  },
  // A frosted panel dense enough to carry text over any photo.
  glass: {
    wrapper: `overflow-hidden rounded-[1.75rem] bg-white/75 backdrop-blur-2xl backdrop-saturate-150 dark:bg-zinc-950/65 [contain:paint] [transform:translateZ(0)] ${SHADOW_RAISED} ${GLASS_TEXT}`,
    sidebar:
      "bg-white/35 dark:bg-black/20 max-sm:inset-y-0 max-sm:bg-white/95 max-sm:dark:bg-zinc-900/95 max-sm:backdrop-blur-2xl",
    main: "bg-transparent",
    input: "bg-black/[0.06] dark:bg-white/10",
    composer: `bg-white/90 dark:bg-white/10 ${SHADOW_SURFACE}`,
    msgThem: `bg-white/90 dark:bg-white/10 text-foreground rounded-2xl rounded-bl-sm ${SHADOW_SURFACE}`,
    msgMe: "rounded-2xl rounded-br-sm shadow-md",
    track: "bg-black/[0.06] dark:bg-white/10",
    pill: `bg-white dark:bg-white/20 ${SHADOW_PILL}`,
    pillText: "text-foreground",
    ringSide: "ring-transparent",
    ringMain: "ring-transparent",
  },
  "liquid-glass": {
    wrapper: `overflow-hidden rounded-[22px] bg-transparent shadow-[0_25px_60px_rgba(0,0,0,0.45)] sm:rounded-[28px] [contain:paint] [transform:translateZ(0)] ${LIQUID_TEXT}`,
    sidebar:
      "bg-white/[0.07] dark:bg-black/25 rounded-l-[22px] sm:rounded-l-[28px] max-sm:inset-y-0 max-sm:rounded-r-2xl",
    main: "bg-transparent",
    input: "bg-white/15 dark:bg-black/30",
    composer: "bg-white/15 dark:bg-black/30",
    msgThem:
      "bg-white/20 dark:bg-white/10 text-foreground rounded-2xl rounded-bl-sm backdrop-blur-md shadow-sm",
    msgMe: "rounded-2xl rounded-br-sm shadow-md",
    track: "bg-white/15 dark:bg-black/30",
    pill: `bg-white ${SHADOW_PILL}`,
    pillText: "text-zinc-900",
    ringSide: "ring-transparent",
    ringMain: "ring-transparent",
    active: {
      pill: `bg-white ${SHADOW_PILL}`,
      text: "text-zinc-900",
      badge: "bg-zinc-900 text-white",
    },
    accentText: "text-white",
  },
};

const colorThemes: Record<string, Record<string, string>> = {
  primary: {
    text: "text-primary",
    bg: "bg-primary hover:bg-primary/90 text-primary-foreground",
    lightBg: "bg-primary/10 text-primary",
    gradient: "from-primary to-primary/80",
    shadow: "shadow-primary/20",
    focusRing: "focus-within:ring-2 focus-within:ring-ring",
  },
  indigo: {
    text: "text-indigo-500 dark:text-indigo-400",
    bg: "bg-indigo-500 hover:bg-indigo-600 text-white",
    lightBg:
      "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
    gradient: "from-indigo-500 to-purple-600",
    shadow: "shadow-indigo-500/20",
    focusRing: "focus-within:ring-2 focus-within:ring-indigo-500/40",
  },
  rose: {
    text: "text-rose-500 dark:text-rose-400",
    bg: "bg-rose-500 hover:bg-rose-600 text-white",
    lightBg: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300",
    gradient: "from-rose-500 to-orange-500",
    shadow: "shadow-rose-500/20",
    focusRing: "focus-within:ring-2 focus-within:ring-rose-500/40",
  },
  emerald: {
    text: "text-emerald-500 dark:text-emerald-400",
    bg: "bg-emerald-500 hover:bg-emerald-600 text-white",
    lightBg:
      "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    gradient: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
    focusRing: "focus-within:ring-2 focus-within:ring-emerald-500/40",
  },
  zinc: {
    text: "text-zinc-900 dark:text-zinc-100",
    bg: "bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900",
    lightBg: "bg-zinc-100 dark:bg-zinc-800/50 text-zinc-900 dark:text-zinc-100",
    gradient: "from-zinc-700 to-zinc-900 dark:from-zinc-300 dark:to-zinc-500",
    shadow: "shadow-zinc-900/10 dark:shadow-white/10",
    focusRing: "focus-within:ring-2 focus-within:ring-zinc-500/40",
  },
};

/** One bubble in a conversation. */
export type ChatMessage = {
  id: string | number;
  text: string;
  sender: "me" | "them";
  time: string;
  /** Only meaningful on your own messages. */
  status?: "delivered" | "read";
};

export type Contact = {
  id: string | number;
  name: string;
  message: string;
  date: string;
  unread: number;
  status: "online" | "offline" | (string & {});
  avatar?: string;
  initials?: string;
  color?: string;
};

export type CurrentUser = {
  avatar: string;
  status: "online" | "offline" | (string & {});
  name?: string;
};

const BulletproofAvatar = ({
  src,
  initials,
  color,
  status,
  size = 40,
  ring = "ring-card",
}: {
  src?: string;
  initials?: string;
  color?: string;
  status?: string;
  size?: number;
  ring?: string;
}) => (
  <div
    className="relative shrink-0 flex-none rounded-full"
    style={{ width: size, height: size, minWidth: size, minHeight: size }}
  >
    <div className="w-full h-full rounded-full overflow-hidden bg-muted flex items-center justify-center shadow-sm">
      {src ? (
        <img
          src={src}
          alt=""
          className="w-full h-full object-cover block m-0 p-0"
        />
      ) : (
        <div
          className={`w-full h-full flex items-center justify-center font-semibold text-sm m-0 p-0 tracking-wider ${color}`}
        >
          {initials}
        </div>
      )}
    </div>
    {status && (
      <span
        role="img"
        aria-label={status}
        className={cn(
          "absolute bottom-0 right-0 z-10 size-3 rounded-full ring-2",
          ring,
        )}
      >
        {status === "online" && (
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-emerald-500/60 animate-ping [animation-duration:2.4s] motion-reduce:animate-none"
          />
        )}
        <span
          className={cn(
            "absolute inset-0 rounded-full",
            status === "online"
              ? "bg-emerald-500"
              : status === "offline"
                ? "bg-muted-foreground"
                : "bg-rose-500",
          )}
        />
      </span>
    )}
  </div>
);

const FILTERS = ["all", "online"] as const;
type Filter = (typeof FILTERS)[number];

export default function ChatApp({
  currentUser,
  contactsData,
  variant = "default",
  color = "primary",
}: {
  currentUser: CurrentUser;
  contactsData: Contact[];
  variant?: ChatVariant;
  color?: ChatColor;
}) {
  // Custom hex injection logic
  const isCustomHex = color?.startsWith("#");
  const customVars = isCustomHex
    ? ({
        "--chat-custom": color,
        "--chat-custom-10": `${color}1a`,
        "--chat-custom-20": `${color}33`,
        "--chat-custom-50": `${color}80`,
      } as React.CSSProperties)
    : {};

  const theme = isCustomHex
    ? {
        text: "text-[var(--chat-custom)]",
        bg: "bg-[var(--chat-custom)] hover:brightness-110 text-white",
        lightBg: "bg-[var(--chat-custom-10)] text-[var(--chat-custom)]",
        gradient: "from-[var(--chat-custom)] to-[var(--chat-custom-50)]",
        shadow: "shadow-[0_4px_14px_0_var(--chat-custom-20)]",
        focusRing:
          "focus-within:ring-2 focus-within:ring-[var(--chat-custom-50)]",
      }
    : colorThemes[color] || colorThemes["primary"];

  const styles = chatVariants[variant];
  const active = styles.active ?? BLACK_ACTIVE;
  const accentText = styles.accentText ?? theme.text;

  // Text sitting on the accent colour. Read it off `theme.bg` instead of
  // assuming white: `primary` is near-black in light mode and near-white in
  // dark, so a hardcoded white disappears on one side or the other.
  const onAccentText =
    theme.bg
      .split(" ")
      .filter((c) => c.startsWith("text-") || c.startsWith("dark:text-"))
      .join(" ") || "text-primary-foreground";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeContact, setActiveContact] = useState<Contact | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [filterType, setFilterType] = useState<Filter>("all");

  const [contacts, setContacts] = useState(contactsData);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState<string | number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const filterRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [rowPill, setRowPill] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    show: boolean;
  } | null>(null);

  const { containerProps: filterHover, pillRef: filterHoverPill } =
    useHoverPill<HTMLDivElement>();
  const { containerProps: listHover, pillRef: listHoverPill, hide: hideListHover } =
    useHoverPill<HTMLDivElement>();

  const [chatHistories, setChatHistories] = useState<Record<string, ChatMessage[]>>(
    () => {
      const initialChats: Record<string, ChatMessage[]> = {};
      contactsData.forEach((contact) => {
        initialChats[contact.id] = [
          {
            id: `initial-${contact.id}`,
            text: contact.message,
            sender: "them",
            time: contact.date,
            status: "read",
          },
        ];
      });
      return initialChats;
    },
  );

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatHistories, activeContact, isTyping]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch = contact.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === "all" || contact.status === "online";
    return matchesSearch && matchesFilter;
  });
  const visibleIds = filteredContacts.map((c) => c.id).join("|");

  // Anything marked `data-enter` blurs in the first time it mounts, top to
  // bottom and left to right: the sidebar, then the thread header, each
  // message as it arrives, and the composer. The stagger tightens for long
  // threads so the last message never waits long.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const parts = Array.from(
      root.querySelectorAll<HTMLElement>("[data-enter]:not([data-entered])"),
    );
    parts.forEach((part) => part.setAttribute("data-entered", ""));
    if (parts.length) blurIn(parts, Math.min(55, 480 / parts.length), 0, SPEED);
  }, [activeContact?.id, chatHistories, isTyping, searchQuery, filterType]);

  // Rows change under the pointer when the list is filtered.
  useEffect(() => {
    hideListHover();
  }, [searchQuery, filterType, hideListHover]);

  // One highlight slides to the open conversation instead of each row owning a background.
  useLayoutEffect(() => {
    const measure = () => {
      const row = activeContact ? rowRefs.current[String(activeContact.id)] : null;
      setRowPill((prev) =>
        row
          ? {
              top: row.offsetTop,
              left: row.offsetLeft,
              width: row.offsetWidth,
              height: row.offsetHeight,
              show: true,
            }
          : prev && { ...prev, show: false },
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeContact, visibleIds]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || !activeContact) return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newUserMsg: ChatMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "me",
      time: currentTime,
      status: "delivered",
    };

    setChatHistories((prev) => ({
      ...prev,
      [activeContact.id]: [...(prev[activeContact.id] || []), newUserMsg],
    }));
    setContacts((prev) =>
      prev.map((c) =>
        c.id === activeContact.id
          ? { ...c, message: inputValue, date: currentTime }
          : c,
      ),
    );
    setInputValue("");
    setIsTyping(activeContact.id);

    setTimeout(() => {
      setIsTyping(null);
      const replyTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      const replyMsg: ChatMessage = {
        id: Date.now() + 1,
        text: "That sounds perfect! Let's get it done. 🚀",
        sender: "them",
        time: replyTime,
        status: "read",
      };

      setChatHistories((prev) => {
        const history = prev[activeContact.id] || [];
        const lastIndex = history.length - 1;
        const updatedHistory = history.map((m, i) =>
          i === lastIndex && m.sender === "me"
            ? { ...m, status: "read" as const }
            : m,
        );
        return { ...prev, [activeContact.id]: [...updatedHistory, replyMsg] };
      });

      setContacts((prev) =>
        prev.map((c) =>
          c.id === activeContact.id
            ? { ...c, message: replyMsg.text, date: replyTime, unread: 0 }
            : c,
        ),
      );
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleContactClick = (contact: Contact) => {
    setActiveContact(contact);
    setContacts((prev) =>
      prev.map((c) => (c.id === contact.id ? { ...c, unread: 0 } : c)),
    );
    if (typeof window !== "undefined" && window.innerWidth < 640)
      setIsSidebarOpen(false);
  };

  const handleFilterKey = (e: React.KeyboardEvent) => {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next = (FILTERS.indexOf(filterType) + step + FILTERS.length) % FILTERS.length;
    setFilterType(FILTERS[next]);
    filterRefs.current[next]?.focus();
  };

  const iconButton = cn(
    "rounded-full p-2 text-muted-foreground transition-[background-color,color] duration-500 hover:bg-foreground/[0.07] hover:text-foreground cursor-pointer",
    SOFT,
    FOCUS,
  );

  return (
    <div
      ref={rootRef}
      style={customVars}
      className={cn(
        "w-full max-w-full h-[750px] flex relative font-sans box-border isolate",
        styles.wrapper,
      )}
    >
      <LiquidGlassSvgFilter />
      {variant === "liquid-glass" && (
        <>
          {/* Inner Clipping Container for Liquid Background Stack */}
          <div className="absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[28px] pointer-events-none z-0">
            {/* Layer 0: Liquid SVG Displaced Wave Background */}
            <div
              className="absolute -inset-10"
              style={{
                backgroundImage:
                  'url("https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "url(#glass-blur)",
                transform: "scale(1.1)",
              }}
            />

            {/* Layer 1: Contrast overlay & soft backdrop blur. Dark enough for white text. */}
            <div className="absolute inset-0 bg-black/45 dark:bg-black/55 backdrop-blur-[2px]" />

            {/* Layer 2: Ambient Drop Shadow & Subtle Glow */}
            <div
              className="absolute inset-0 rounded-[22px] sm:rounded-[28px]"
              style={{
                boxShadow:
                  "0 20px 50px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 255, 255, 0.08)",
              }}
            />
          </div>

          {/* Layer 3: Specular lens highlight (the glass effect, not a structural outline) */}
          <div
            className="absolute inset-0 z-40 pointer-events-none rounded-[22px] sm:rounded-[28px]"
            style={{
              boxShadow:
                "inset 2px 2px 2px 0 rgba(255, 255, 255, 0.45), inset -2px -2px 2px 0 rgba(255, 255, 255, 0.3)",
            }}
          />
        </>
      )}

      {/* === LEFT SIDEBAR === */}
      <aside
        className={cn(
          "z-30 w-[300px] sm:w-80 shrink-0 flex-none flex flex-col overflow-hidden transition-transform duration-500 max-sm:absolute max-sm:inset-y-0 max-sm:left-0 sm:relative sm:h-full motion-reduce:transition-none",
          SOFT,
          isSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full sm:translate-x-0",
          styles.sidebar,
        )}
      >
        {variant === "liquid-glass" && (
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Liquid SVG Displaced Wave Background in Sidebar */}
            <div
              className="absolute -inset-10"
              style={{
                backgroundImage:
                  'url("https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg")',
                backgroundSize: "cover",
                backgroundPosition: "left center",
                filter: "url(#glass-blur)",
                transform: "scale(1.1)",
              }}
            />
            <div className="absolute inset-0 bg-black/50 dark:bg-black/60 backdrop-blur-[2px]" />
          </div>
        )}

        <div className="relative z-10 flex flex-col h-full">
          <div className="pt-6 pb-4 px-5 shrink-0 flex-none min-w-0 box-border">
            <div
              data-enter
              className="flex items-center justify-between mb-6"
            >
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Messages
              </h1>
              <BulletproofAvatar
                src={currentUser.avatar}
                status={currentUser.status}
                size={36}
                ring={styles.ringSide}
              />
            </div>

            <div data-enter className="relative w-full min-w-0 mb-4">
              <SearchIcon
                animated={false}
                className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 shrink-0 text-muted-foreground"
              />
              <input
                type="text"
                aria-label="Search conversations"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "w-full min-w-0 rounded-full py-2.5 pl-11 pr-4 text-sm outline-none text-foreground placeholder:text-muted-foreground transition-shadow duration-500",
                  SOFT,
                  styles.input,
                  theme.focusRing,
                )}
              />
            </div>

            {/* All / Online: one pill slides to the active option. */}
            <div
              data-enter
              role="radiogroup"
              aria-label="Filter conversations"
              onKeyDown={handleFilterKey}
              {...filterHover}
              className={cn("relative flex rounded-full p-1", styles.track)}
            >
              <span
                ref={filterHoverPill}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.07] opacity-0"
              />
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-700 motion-reduce:transition-none",
                  SOFT,
                  styles.pill,
                  filterType === "online" && "translate-x-full",
                )}
              />
              {FILTERS.map((value, i) => (
                <button
                  key={value}
                  ref={(node) => {
                    filterRefs.current[i] = node;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={filterType === value}
                  tabIndex={filterType === value ? 0 : -1}
                  data-pill
                  onClick={() => setFilterType(value)}
                  className={cn(
                    "relative z-10 flex-1 rounded-full py-1.5 text-xs font-semibold capitalize transition-colors duration-500 cursor-pointer",
                    SOFT,
                    FOCUS,
                    filterType === value
                      ? styles.pillText
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div
            {...listHover}
            className="relative flex-1 overflow-y-auto px-2 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            <span
              ref={listHoverPill}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.07] opacity-0"
            />
            {rowPill && (
              <span
                aria-hidden
                style={{
                  top: rowPill.top,
                  left: rowPill.left,
                  width: rowPill.width,
                  height: rowPill.height,
                }}
                className={cn(
                  "pointer-events-none absolute rounded-xl transition-[top,left,width,height,opacity] duration-700 motion-reduce:transition-none",
                  SOFT,
                  active.pill,
                  !rowPill.show && "opacity-0",
                )}
              />
            )}
            <div className="flex flex-col gap-0.5">
              {filteredContacts.length > 0 ? (
                filteredContacts.map((contact) => {
                  const isActive = activeContact?.id === contact.id;
                  return (
                    <button
                      key={contact.id}
                      ref={(node) => {
                        rowRefs.current[String(contact.id)] = node;
                      }}
                      type="button"
                      data-pill
                      data-enter
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => handleContactClick(contact)}
                      className={cn(
                        "relative z-10 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left cursor-pointer transition-colors duration-300",
                        FOCUS,
                        isActive && active.text,
                      )}
                    >
                      <BulletproofAvatar
                        src={contact.avatar}
                        initials={contact.initials}
                        color={contact.color}
                        status={contact.status}
                        size={44}
                        ring={isActive ? "ring-transparent" : styles.ringSide}
                      />
                      <span className="flex-1 min-w-0 overflow-hidden flex flex-col justify-center">
                        <span className="flex justify-between items-baseline mb-1 gap-2">
                          <span
                            className={cn(
                              "text-sm font-semibold truncate",
                              !isActive && "text-foreground",
                            )}
                          >
                            {contact.name}
                          </span>
                          <span
                            className={cn(
                              "text-[11px] font-medium shrink-0",
                              isActive ? "opacity-80" : "text-muted-foreground",
                            )}
                          >
                            {contact.date}
                          </span>
                        </span>
                        <span className="flex justify-between items-center gap-2">
                          <span
                            className={cn(
                              "text-xs truncate",
                              isActive ? "opacity-80" : "text-muted-foreground",
                            )}
                          >
                            {contact.message}
                          </span>
                          {contact.unread > 0 && (
                            <span
                              className={cn(
                                "min-w-5 h-5 px-1 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0",
                                isActive ? active.badge : theme.bg,
                              )}
                            >
                              {contact.unread}
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })
              ) : (
                <div
                  data-enter
                  className="p-8 text-center text-sm flex flex-col items-center gap-2 text-muted-foreground"
                >
                  <MessageCircleIcon
                    animated={false}
                    className="w-8 h-8 opacity-50"
                  />
                  No contacts found
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {isSidebarOpen && (
        <div
          className={cn(
            "absolute inset-0 z-20 sm:hidden cursor-pointer rounded-[inherit] overflow-hidden",
            variant === "liquid-glass"
              ? "bg-black/25 backdrop-blur-[2px]"
              : variant === "glass"
                ? "bg-black/30 backdrop-blur-sm"
                : "bg-black/40 dark:bg-black/60 backdrop-blur-sm",
          )}
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* === MAIN CHAT AREA === */}
      <main
        className={cn(
          "flex-1 flex flex-col min-w-0 w-full h-full relative z-10",
          styles.main,
        )}
      >
        {!activeContact ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div
              data-enter
              className={cn(
                "w-24 h-24 rounded-3xl flex items-center justify-center mb-6 rotate-3 shrink-0 flex-none",
                variant === "liquid-glass"
                  ? "bg-white/20 text-white backdrop-blur-md shadow-2xl"
                  : cn(
                      "bg-gradient-to-tr shadow-lg",
                      theme.gradient,
                      theme.shadow,
                      onAccentText,
                    ),
              )}
            >
              <MessageCircleIcon
                animated={false}
                className="w-10 h-10 -rotate-3"
              />
            </div>
            <h3
              data-enter
              className="text-xl font-semibold mb-2 text-foreground"
            >
              Your Messages
            </h3>
            <p data-enter className="text-sm max-w-xs text-muted-foreground">
              Select a conversation from the sidebar or start a new one to begin
              chatting.
            </p>
            <button
              type="button"
              data-enter
              className={cn(
                "mt-8 px-6 py-2.5 rounded-full text-sm font-semibold sm:hidden transition-[transform,background-color] duration-500 active:scale-[0.98] active:duration-200 cursor-pointer",
                SOFT,
                FOCUS,
                theme.bg,
                theme.shadow,
              )}
              onClick={() => setIsSidebarOpen(true)}
            >
              Open Contacts
            </button>
          </div>
        ) : (
          <>
            <header
              className="h-[76px] px-4 sm:px-6 flex justify-between items-center shrink-0 flex-none min-w-0 w-full box-border z-10"
            >
              <div
                data-enter
                className="flex items-center gap-3 sm:gap-4 min-w-0"
              >
                <button
                  type="button"
                  aria-label="Open contacts"
                  className={cn("sm:hidden -ml-2 shrink-0 flex-none", iconButton)}
                  onClick={() => setIsSidebarOpen(true)}
                >
                  <MenuIcon className="w-5 h-5" />
                </button>
                <BulletproofAvatar
                  src={activeContact.avatar}
                  initials={activeContact.initials}
                  color={activeContact.color}
                  status={activeContact.status}
                  size={42}
                  ring={styles.ringMain}
                />
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-semibold leading-tight truncate text-foreground">
                    {activeContact.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium capitalize truncate text-muted-foreground">
                    {isTyping === activeContact.id ? (
                      <span className={cn("animate-pulse", accentText)}>
                        Typing...
                      </span>
                    ) : (
                      activeContact.status
                    )}
                  </p>
                </div>
              </div>
              <div
                data-enter
                className="flex items-center gap-1 sm:gap-2 shrink-0 flex-none ml-2"
              >
                <button
                  type="button"
                  aria-label="Voice call"
                  className={cn("hidden sm:block", iconButton)}
                >
                  <PhoneIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Video call"
                  className={cn("hidden sm:block", iconButton)}
                >
                  <VideoIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="More options"
                  className={iconButton}
                >
                  <MoreVerticalIcon className="w-4 h-4" />
                </button>
              </div>
            </header>

            <div
              ref={chatScrollRef}
              className="flex-1 p-4 sm:p-6 overflow-y-auto overflow-x-hidden w-full scroll-smooth"
            >
              <div className="flex flex-col gap-6 w-full pb-2">
                {chatHistories[activeContact.id]?.map((msg) => {
                  const isMe = msg.sender === "me";
                  return (
                    <div
                      key={msg.id}
                      data-enter
                      className={`flex items-end gap-2.5 w-full ${isMe ? "justify-end" : "justify-start"}`}
                    >
                      {!isMe && (
                        <BulletproofAvatar
                          src={activeContact.avatar}
                          initials={activeContact.initials}
                          color={activeContact.color}
                          size={28}
                        />
                      )}
                      <div
                        className={`flex flex-col gap-1 max-w-[85%] sm:max-w-[70%] ${isMe ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={cn(
                            "px-4 py-2.5",
                            isMe
                              ? cn(
                                  styles.msgMe,
                                  "bg-gradient-to-br",
                                  theme.gradient,
                                  onAccentText,
                                )
                              : styles.msgThem,
                          )}
                        >
                          <p className="text-[14px] whitespace-pre-wrap break-words leading-relaxed">
                            {msg.text}
                          </p>
                        </div>
                        <div
                          className={`flex items-center gap-1.5 px-1 ${isMe ? "flex-row-reverse" : "flex-row"}`}
                        >
                          <span className="text-[11px] font-medium text-muted-foreground">
                            {msg.time}
                          </span>
                          {isMe && (
                            <CheckCheckIcon
                              key={msg.status}
                              animateOnMount
                              role="img"
                              aria-label={msg.status === "read" ? "Read" : "Delivered"}
                              className={cn(
                                "w-3.5 h-3.5",
                                msg.status === "read"
                                  ? accentText
                                  : "text-muted-foreground/60",
                              )}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isTyping === activeContact.id && (
                  <div
                    data-enter
                    className="flex items-end gap-2.5 w-full justify-start"
                  >
                    <BulletproofAvatar
                      src={activeContact.avatar}
                      initials={activeContact.initials}
                      color={activeContact.color}
                      size={28}
                    />
                    <div
                      className={cn(
                        "px-4 py-3.5 flex items-center gap-1.5",
                        styles.msgThem,
                      )}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s] motion-reduce:animate-none" />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s] motion-reduce:animate-none" />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce motion-reduce:animate-none" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div
              data-enter
              className="p-3 sm:p-4 shrink-0 flex-none w-full box-border z-10"
            >
              <form
                onSubmit={handleSendMessage}
                className={cn(
                  "flex items-center gap-2 sm:gap-3 w-full rounded-full transition-shadow duration-500 px-4 py-1.5",
                  SOFT,
                  styles.composer,
                  theme.focusRing,
                )}
              >
                <button
                  type="button"
                  aria-label="Attach a file"
                  className={cn("-ml-1.5 shrink-0", iconButton)}
                >
                  <PaperclipIcon className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  aria-label="Message"
                  placeholder="Message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 min-w-0 w-full bg-transparent border-none focus:outline-none text-[15px] text-foreground py-1.5 placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  aria-label="Record a voice note"
                  className={cn("mr-1 shrink-0", iconButton)}
                >
                  <MicIcon className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={!inputValue.trim()}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 flex-none active:scale-[0.98] active:duration-200 disabled:opacity-55 disabled:shadow-none transition-[transform,background-color,opacity] duration-500 cursor-pointer shadow-md",
                    SOFT,
                    FOCUS,
                    theme.bg,
                    theme.shadow,
                  )}
                >
                  <SendIcon className="w-4 h-4 ml-0.5" />
                </button>
              </form>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
