"use client";

import { cn } from "@/lib/utils";
import { CheckCheckIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import React, {
  createContext,
  forwardRef,
  useContext,
  useRef,
} from "react";

// ==========================================
// CONTEXT & TYPES
// ==========================================
export type ChatVariant = "sent" | "received";
export type ChatLayout =
  | "default"
  | "group-top"
  | "group-middle"
  | "group-bottom";

interface ChatContextValue {
  variant: ChatVariant;
  layout: ChatLayout;
}

const ChatContext = createContext<ChatContextValue | null>(null);

function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("Chat components must be used within a ChatBubble root.");
  }
  return context;
}

// ==========================================
// SURFACES
// ==========================================
// Nothing here is outlined. A received bubble is a soft gray well; a sent
// bubble is lit by the Surface shadow instead of a stroke.
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

/** A stable hue per name, so a face keeps its colour everywhere it appears. */
function hueFor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % 360;
  }
  return hash;
}

/** Which slot of a row a part arrives in, left to right. */
const col = (n: number) => ({ "--chat-col": n }) as React.CSSProperties;

// ==========================================
// MOTION
// ==========================================
// Plain CSS, shipped inline by every ChatBubble row so the block stays
// self-contained. Everything arrives with the blur recipe: from 14px down and
// out of a 10px blur, easing out. Rows cascade top to bottom (60ms apart, the
// first ten) and each row's parts left to right (55ms apart: face, message,
// then the time). `fill: backwards` means nothing is left on the element at
// rest, so no resting `filter` or `transform` remains. The typing dots are one
// 0.7s staggered rise (0.4s each, 0.15s apart) played forward then back, forever,
// every move on sine.inOut. All of it is skipped under prefers-reduced-motion;
// the resting state is fully visible, so a skipped animation leaves nothing hidden.
const SINE_IN_OUT =
  "linear(0, 0.0024, 0.0096, 0.0215, 0.0381, 0.059, 0.0843, 0.1135, 0.1464, 0.1828, 0.2222, 0.2643, 0.3087, 0.3549, 0.4025, 0.451, 0.5, 0.549, 0.5975, 0.6451, 0.6913, 0.7357, 0.7778, 0.8172, 0.8536, 0.8865, 0.9157, 0.941, 0.9619, 0.9785, 0.9904, 0.9976, 1)";

const ROW_STAGGER = Array.from(
  { length: 9 },
  (_, i) => `.chat-bubble-row:nth-child(${i + 2}) { --chat-row: ${i + 1}; }`,
).join("\n");

const KEYFRAMES = `
@keyframes chat-bubble-in {
  from { opacity: 0; transform: translateY(14px); filter: blur(10px); }
  to { opacity: 1; transform: translateY(0px); filter: blur(0px); }
}
@keyframes chat-bubble-dot-0 {
  0% { transform: translateY(0px); }
  28.5714% { transform: translateY(-4px); }
  71.4286% { transform: translateY(-4px); }
  100% { transform: translateY(0px); }
}
@keyframes chat-bubble-dot-1 {
  0%, 10.7143% { transform: translateY(0px); }
  39.2857% { transform: translateY(-4px); }
  60.7143% { transform: translateY(-4px); }
  89.2857%, 100% { transform: translateY(0px); }
}
@keyframes chat-bubble-dot-2 {
  0%, 21.4286% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
  78.5714%, 100% { transform: translateY(0px); }
}
${ROW_STAGGER}
@media (prefers-reduced-motion: no-preference) {
  .chat-bubble-part {
    animation: chat-bubble-in 0.45s cubic-bezier(0.215, 0.61, 0.355, 1) backwards;
    animation-delay: calc(var(--chat-row, 0) * 60ms + var(--chat-col, 0) * 55ms);
  }
  .chat-bubble-dot { animation: 1.4s ${SINE_IN_OUT} infinite; }
  .chat-bubble-dot:nth-child(1) { animation-name: chat-bubble-dot-0; }
  .chat-bubble-dot:nth-child(2) { animation-name: chat-bubble-dot-1; }
  .chat-bubble-dot:nth-child(3) { animation-name: chat-bubble-dot-2; }
}`;

// ==========================================
// COMPONENTS
// ==========================================

export interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ChatVariant;
  layout?: ChatLayout;
}

export const ChatBubble = forwardRef<HTMLDivElement, ChatBubbleProps>(
  (
    { children, variant = "received", layout = "default", className, ...props },
    ref,
  ) => {
    return (
      <ChatContext.Provider value={{ variant, layout }}>
        <div
          ref={ref}
          className={cn(
            "chat-bubble-row flex w-full gap-2.5 py-0.5",
            variant === "sent" ? "justify-end" : "justify-start",
            className,
          )}
          {...props}
        >
          {children}
          <style>{KEYFRAMES}</style>
        </div>
      </ChatContext.Provider>
    );
  },
);
ChatBubble.displayName = "ChatBubble";

export interface ChatAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  fallback: string;
}

export const ChatAvatar = forwardRef<HTMLDivElement, ChatAvatarProps>(
  ({ src, fallback, className, style, ...props }, ref) => {
    const { variant, layout } = useChat();
    const [imgFailed, setImgFailed] = React.useState(false);
    // A new `src` gets a fresh attempt. Reset while rendering, when `src`
    // changes, rather than in an effect.
    const [prevSrc, setPrevSrc] = React.useState(src);
    if (src !== prevSrc) {
      setPrevSrc(src);
      setImgFailed(false);
    }
    const imgRef = useRef<HTMLImageElement>(null);

    // `onError` alone is not enough under SSR: the browser starts loading the
    // server-rendered <img> before React hydrates, so a 404 fires its error event
    // with no handler attached and the initials never appear. Re-check the element
    // on mount: a finished load with zero intrinsic width is a failed load.
    React.useEffect(() => {
      const node = imgRef.current;
      if (node?.complete && node.naturalWidth === 0) setImgFailed(true);
    }, [src]);

    // Hide avatar visually if it's in the middle or top of a group to keep alignment clean
    const isHidden = layout === "group-top" || layout === "group-middle";

    return (
      <div
        ref={ref}
        className={cn(
          "chat-bubble-part mt-auto flex size-9 flex-shrink-0 select-none items-center justify-center overflow-hidden rounded-full text-xs font-semibold",
          variant === "sent" ? "order-2" : "order-1",
          isHidden ? "invisible" : "visible",
          // Initials sit on a stable hue per name; a real photo covers it.
          "bg-[oklch(0.62_0.15_var(--chat-hue))] text-white",
          className,
        )}
        style={
          {
            "--chat-hue": hueFor(fallback),
            ...col(variant === "sent" ? 1 : 0),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {src && !imgFailed ? (
          <img
            ref={imgRef}
            src={src}
            alt="Avatar"
            className="h-full w-full object-cover"
            // Without this the initials never appear: a 404 or offline image leaves a
            // broken <img> in place, and `fallback` only rendered when `src` was absent.
            onError={() => setImgFailed(true)}
          />
        ) : (
          fallback
        )}
      </div>
    );
  },
);
ChatAvatar.displayName = "ChatAvatar";

export interface ChatMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  color?:
    | "primary"
    | "default"
    | "blue"
    | "indigo"
    | "rose"
    | "emerald"
    | "lavender"
    | (string & {});
}

export const ChatMessage = forwardRef<HTMLDivElement, ChatMessageProps>(
  ({ children, color = "primary", className, style, ...props }, ref) => {
    const { variant, layout } = useChat();
    const nodeRef = useRef<HTMLDivElement>(null);

    // Forward ref manually while keeping a local ref
    React.useImperativeHandle(ref, () => nodeRef.current as HTMLDivElement);

    // The entrance (`chat-bubble-part`) is an enhancement, never a prerequisite
    // for being visible. The bubble renders opaque by default and the keyframes
    // animate *from* transparent, so a blocked or skipped animation leaves a
    // readable message rather than a blank row.

    // Theming logic for sent messages
    const sentColors: Record<string, string> = {
      primary: "bg-primary text-primary-foreground",
      default: "bg-primary text-primary-foreground",
      blue: "bg-blue-600 text-white",
      indigo: "bg-indigo-600 text-white",
      rose: "bg-rose-600 text-white",
      emerald: "bg-emerald-600 text-white",
      lavender: "bg-[#9b8afb] text-white",
    };

    const isSent = variant === "sent";
    const isHex = isSent && color && color.startsWith("#");

    // Dynamic border-radius logic based on message grouping
    const getBorderRadius = () => {
      if (layout === "default") return "rounded-[1.25rem]";

      if (isSent) {
        if (layout === "group-top") return "rounded-[1.25rem] rounded-br-sm";
        if (layout === "group-middle")
          return "rounded-[1.25rem] rounded-tr-sm rounded-br-sm";
        if (layout === "group-bottom") return "rounded-[1.25rem] rounded-tr-sm";
      } else {
        if (layout === "group-top") return "rounded-[1.25rem] rounded-bl-sm";
        if (layout === "group-middle")
          return "rounded-[1.25rem] rounded-tl-sm rounded-bl-sm";
        if (layout === "group-bottom") return "rounded-[1.25rem] rounded-tl-sm";
      }
      return "rounded-[1.25rem]";
    };

    return (
      <div
        className={cn(
          "flex max-w-[75%] flex-col",
          isSent ? "order-1 items-end" : "order-2 items-start",
        )}
      >
        <div
          ref={nodeRef}
          className={cn(
            "chat-bubble-part px-4 py-2.5 text-[15px] leading-relaxed",
            getBorderRadius(),
            isSent
              ? cn(
                  SURFACE_SHADOW,
                  isHex ? "text-white" : sentColors[color] || sentColors["default"],
                )
              : cn(WELL, "text-foreground"),
            className,
          )}
          style={
            {
              ...col(isSent ? 0 : 1),
              ...(isHex ? { backgroundColor: color, color: "#ffffff" } : null),
              ...style,
            } as React.CSSProperties
          }
          {...props}
        >
          {children}
        </div>
      </div>
    );
  },
);
ChatMessage.displayName = "ChatMessage";

export interface ChatTimestampProps
  extends React.HTMLAttributes<HTMLDivElement> {
  time: string;
  status?: "sent" | "delivered" | "read";
}

export const ChatTimestamp = forwardRef<HTMLDivElement, ChatTimestampProps>(
  ({ time, status, className, style, ...props }, ref) => {
    const { variant } = useChat();
    const isSent = variant === "sent";

    return (
      <div
        ref={ref}
        className={cn(
          "chat-bubble-part mx-1 mt-1 flex select-none items-center gap-1.5 text-[11px] font-medium",
          isSent
            ? "justify-end text-current/75"
            : "justify-start text-muted-foreground",
          className,
        )}
        style={{ ...col(2), ...style }}
        {...props}
      >
        <span>{time}</span>
        {isSent && status && (
          <span className="flex items-center">
            {status === "sent" && (
              <CheckIcon
                animateOnMount
                className="size-3.5 opacity-80"
              />
            )}
            {status === "delivered" && (
              <CheckCheckIcon
                animateOnMount
                className="size-3.5 opacity-80"
              />
            )}
            {status === "read" && (
              <CheckCheckIcon
                animateOnMount
                className="size-3.5 text-sky-300 dark:text-sky-300 [div:not(.text-white)_&]:text-sky-500 dark:[div:not(.text-white)_&]:text-sky-400"
              />
            )}
          </span>
        )}
      </div>
    );
  },
);
ChatTimestamp.displayName = "ChatTimestamp";

export const ChatTypingIndicator = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, style, ...props }, ref) => {
  const { variant } = useChat();

  // The entrance (`chat-bubble-part`) and the staggered dot bounce
  // (`chat-bubble-dot`) are CSS. The pill animates *from* transparent; the
  // resting state is opaque, so a skipped animation still leaves the dots visible.
  return (
    <div
      ref={ref}
      className={cn(
        "chat-bubble-part flex w-max items-center gap-1 rounded-[1.25rem] px-4 py-3.5",
        // Matches ChatMessage. Without an explicit order the indicator defaults to
        // order-0 and sorts *before* the avatar's order-1, flipping a received row.
        variant === "sent" ? "order-1" : "order-2",
        variant === "sent"
          ? cn("rounded-br-sm bg-primary", SURFACE_SHADOW)
          : cn("rounded-bl-sm", WELL),
        className,
      )}
      style={{ ...col(variant === "sent" ? 0 : 1), ...style }}
      {...props}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(
            "chat-bubble-dot size-1.5 rounded-full",
            variant === "sent"
              ? "bg-primary-foreground/70"
              : "bg-muted-foreground/70",
          )}
        />
      ))}
    </div>
  );
});
ChatTypingIndicator.displayName = "ChatTypingIndicator";
