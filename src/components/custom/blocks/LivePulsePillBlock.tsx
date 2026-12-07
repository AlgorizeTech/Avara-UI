"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { cn } from "@/lib/utils";
import { accentTokens } from "@/lib/accent";
import { prefersReducedMotion } from "@/lib/animate";
import { CheckIcon, ChevronDownIcon, Loader2Icon } from "@/components/custom/ui/animated-icons";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./DialogBlock";

// ==========================================
// 1. TYPES & DATA
// ==========================================
export interface LiveParticipant {
  id: string;
  name: string;
  avatar: string;
  isSpeaking?: boolean;
  role?: string;
}

export interface LivePulsePillProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * `solid` (default) is the monochrome pill: white in light mode, dark in dark mode.
   * `pulse` uses the theme colour and a soft ring that breathes outward.
   */
  variant?: "pulse" | "solid";
  /** Array of active participants. Shows first 4 in the pill stack. */
  participants?: LiveParticipant[];
  /** Total count to display, e.g. "+4". Defaults to participants.length - 4 (if > 4) or 4. */
  count?: number | string;
  /** Dialog title, defaults to "Live Session". */
  title?: string;
  /** Text on the primary action button inside the dialog, defaults to "Join Now". */
  actionLabel?: string;
  /** Callback fired when the user clicks "Join Now". */
  onJoin?: () => void;
  /** Whether the dialog is open (controlled mode). */
  open?: boolean;
  /** Callback fired when the dialog open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** If true, clicking the pill will not open the dialog. */
  disableModal?: boolean;
  /** Theme color override, e.g. "hsl(var(--primary))" or hex color. */
  themeColor?: string;
  /** Controlled joined state */
  isJoined?: boolean;
}

export const CURRENT_USER_PARTICIPANT: LiveParticipant = {
  id: "user-you",
  name: "You",
  avatar:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
};

export const DEFAULT_LIVE_PARTICIPANTS: LiveParticipant[] = [
  {
    id: "p1",
    name: "David",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
  },
  {
    id: "p2",
    name: "Kira",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
  },
  {
    id: "p3",
    name: "Marina",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
  },
  {
    id: "p4",
    name: "Razvan",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
  },
  {
    id: "p5",
    name: "Ana",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    isSpeaking: true,
  },
  {
    id: "p6",
    name: "Daniel",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
  },
  {
    id: "p7",
    name: "Afshin",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150482/photo-1530595467537-0b5996c41f2d-1790150482280.jpg",
  },
  {
    id: "p8",
    name: "Lina",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg",
  },
];

// ==========================================
// 2. ANIMATED SOUND EQUALIZER BARS
// ==========================================
export function SoundWaveBars({
  className,
  barColor = "currentColor",
}: {
  className?: string;
  barColor?: string;
}) {
  const bar = "w-[2px] rounded-full bg-current motion-reduce:animate-none";
  return (
    <div
      className={cn("flex size-4 shrink-0 select-none items-center justify-center gap-[2px]", className)}
      aria-hidden="true"
    >
      <span className={cn(bar, "animate-[live-wave-1_0.9s_ease-in-out_infinite]")} style={{ color: barColor, height: 8 }} />
      <span className={cn(bar, "animate-[live-wave-2_1.1s_ease-in-out_infinite_0.15s]")} style={{ color: barColor, height: 10 }} />
      <span className={cn(bar, "animate-[live-wave-3_0.8s_ease-in-out_infinite_0.3s]")} style={{ color: barColor, height: 10 }} />
      <span className={cn(bar, "animate-[live-wave-4_1.0s_ease-in-out_infinite_0.45s]")} style={{ color: barColor, height: 8 }} />
    </div>
  );
}

// ==========================================
// 3. MAIN LIVE PULSE PILL COMPONENT
// The pill is the dialog's trigger: the dialog grows out of it and shrinks back
// into it (see DialogBlock), so the pill steps aside while the dialog is open.
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_18px_36px_-16px_rgba(0,0,0,0.24)]";

const KEYFRAMES = `
@keyframes live-wave-1 { 0%, 100% { height: 4px; } 50% { height: 13px; } }
@keyframes live-wave-2 { 0%, 100% { height: 14px; } 50% { height: 5px; } }
@keyframes live-wave-3 { 0%, 100% { height: 6px; } 50% { height: 15px; } }
@keyframes live-wave-4 { 0%, 100% { height: 12px; } 50% { height: 4px; } }
@keyframes live-pill-ripple {
  0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--primary) 26%, transparent); }
  70%, 100% { box-shadow: 0 0 0 16px color-mix(in oklab, var(--primary) 0%, transparent); }
}
@keyframes live-speaker-ping {
  0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--primary) 30%, transparent); }
  70%, 100% { box-shadow: 0 0 0 10px color-mix(in oklab, var(--primary) 0%, transparent); }
}
`;

export function LivePulsePill({
  variant = "solid",
  participants = DEFAULT_LIVE_PARTICIPANTS,
  count,
  title = "Live Session",
  actionLabel = "Join Now",
  onJoin,
  open: controlledOpen,
  onOpenChange,
  disableModal = false,
  themeColor,
  isJoined: controlledJoined,
  className,
  style,
  onClick,
  ...props
}: LivePulsePillProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isModalOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const [internalJoined, setInternalJoined] = useState(false);
  const isJoined = controlledJoined !== undefined ? controlledJoined : internalJoined;

  const [joinStatus, setJoinStatus] = useState<"idle" | "loading" | "completed">("idle");

  const initialSpeakerIndex = participants.findIndex((p) => p.isSpeaking);
  const [activeSpeakerIndex, setActiveSpeakerIndex] = useState(initialSpeakerIndex >= 0 ? initialSpeakerIndex : 0);

  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const rootRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  // The simulated speaker moves on every 3 seconds.
  useEffect(() => {
    if (participants.length <= 1) return;
    const interval = setInterval(() => setActiveSpeakerIndex((prev) => (prev + 1) % participants.length), 3000);
    return () => clearInterval(interval);
  }, [participants.length]);

  // First load: faces and chips scale and blur in one by one, then the trailing label.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const parts = Array.from(root.querySelectorAll<HTMLElement>("[data-intro]"));
    const animations = parts.map((part, i) =>
      part.animate(
        [
          { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
          { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
        ],
        { duration: 330, delay: i * 32, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
      ),
    );
    return () => animations.forEach((a) => a.cancel());
  }, []);

  // Join: spinner, then "Joined", then the dialog shrinks back into the pill with a new face.
  const handleJoinClick = () => {
    if (joinStatus !== "idle" || isJoined) return;
    setJoinStatus("loading");
    timers.current.push(
      window.setTimeout(() => {
        setJoinStatus("completed");
        timers.current.push(
          window.setTimeout(() => {
            setInternalJoined(true);
            onJoin?.();
            setOpen(false);
            setJoinStatus("idle");
          }, 700),
        );
      }, 1200),
    );
  };

  // A preset name such as "lavender" resolves to a real colour here.
  const containerStyle: React.CSSProperties = useMemo(() => ({ ...accentTokens(themeColor), ...style }), [themeColor, style]);

  const previewAvatars = useMemo(
    () => (isJoined ? [CURRENT_USER_PARTICIPANT, ...participants.slice(0, 4)] : participants.slice(0, 4)),
    [isJoined, participants],
  );

  const remainingCount = useMemo(() => {
    if (isJoined) return "+5";
    if (count !== undefined) return typeof count === "number" && count > 0 ? `+${count}` : String(count);
    return participants.length > 4 ? `+${participants.length - 4}` : "+4";
  }, [isJoined, count, participants.length]);

  const solid = variant === "solid";
  const chip = solid ? "bg-foreground text-background" : "bg-primary text-primary-foreground";

  return (
    <div ref={rootRef} className={cn("relative inline-flex h-12 w-fit select-none items-center", className)} style={containerStyle}>
      <style>{KEYFRAMES}</style>

      {/* Soft rings breathing outward. Low opacity from the start, so no solid edge shows. */}
      {variant === "pulse" && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500",
            SETTLE,
            isModalOpen && "opacity-0",
          )}
        >
          <span className="absolute inset-0 animate-[live-pill-ripple_2.6s_cubic-bezier(0.22,1,0.36,1)_infinite] rounded-full motion-reduce:animate-none" />
          <span className="absolute inset-0 animate-[live-pill-ripple_2.6s_cubic-bezier(0.22,1,0.36,1)_1.3s_infinite] rounded-full motion-reduce:animate-none" />
        </span>
      )}

      <Dialog open={isModalOpen} onOpenChange={setOpen}>
        <DialogTrigger
          variant="plain"
          aria-label={`${title}: ${participants.length} people`}
          onClick={(e) => {
            onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
            if (disableModal) e.preventDefault();
          }}
          className={cn(
            "relative z-10 flex h-full cursor-pointer items-center gap-3 rounded-full bg-card px-2 text-foreground",
            "transition-[box-shadow,scale,transform] duration-[900ms] hover:scale-[1.1] active:scale-[1.1] active:duration-200",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            SETTLE,
            SURFACE_SHADOW,
          )}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          <span data-intro="" className={cn("grid size-8 shrink-0 place-items-center rounded-full", chip)}>
            <SoundWaveBars className="scale-90" />
          </span>

          <span className="flex items-center -space-x-2">
            {previewAvatars.map((person, idx) => (
              <img
                key={person.id || idx}
                data-intro=""
                src={person.avatar}
                alt={person.name}
                className={cn(
                  "pointer-events-none size-8 shrink-0 rounded-full object-cover ring-2 ring-card",
                  person.id === CURRENT_USER_PARTICIPANT.id && "motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-50 duration-500",
                )}
              />
            ))}
            {!solid && (
              <span
                data-intro=""
                className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground ring-2 ring-card"
              >
                {remainingCount}
              </span>
            )}
          </span>

          {solid && (
            <span data-intro="" className="flex items-center gap-1 pl-1 pr-2 text-sm font-semibold">
              {remainingCount}
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </span>
          )}
          {!solid && <span className="w-0.5" aria-hidden />}
        </DialogTrigger>

        <DialogContent size="sm">
          <div style={containerStyle} className="flex min-h-0 flex-1 flex-col">
            <DialogHeader align="center">
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>
                {participants.length + (isJoined ? 1 : 0)} people in this session
              </DialogDescription>
            </DialogHeader>

            <DialogBody>
              <div className="grid grid-cols-4 gap-x-2 gap-y-5 pb-2">
                {participants.map((person, idx) => {
                  const speaking = activeSpeakerIndex === idx;
                  return (
                    <button
                      key={person.id}
                      type="button"
                      data-arrive=""
                      onClick={() => setActiveSpeakerIndex(idx)}
                      aria-pressed={speaking}
                      title={`Make ${person.name} the speaker`}
                      className="group flex cursor-pointer flex-col items-center rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <span className="relative grid size-14 place-items-center rounded-full">
                        {speaking && (
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 animate-[live-speaker-ping_2s_cubic-bezier(0.22,1,0.36,1)_infinite] rounded-full motion-reduce:animate-none"
                          />
                        )}
                        <img
                          src={person.avatar}
                          alt={person.name}
                          className={cn(
                            "relative size-full rounded-full object-cover ring-2 transition-[box-shadow,transform] duration-500 group-active:scale-[0.97]",
                            SETTLE,
                            speaking ? "ring-primary/35 ring-offset-2 ring-offset-card" : "ring-transparent group-hover:ring-primary/20",
                          )}
                        />
                        {speaking && (
                          <span
                            className={cn(
                              "absolute -right-1 -top-1 z-10 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground ring-2 ring-card motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-50 duration-500",
                            )}
                          >
                            <SoundWaveBars className="scale-[0.65]" />
                          </span>
                        )}
                      </span>
                      <span
                        className={cn(
                          "mt-2 w-full truncate text-center text-[13px] font-medium transition-colors duration-500",
                          SETTLE,
                          speaking ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                        )}
                      >
                        {person.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </DialogBody>

            <DialogFooter className="sm:flex-col">
              <button
                type="button"
                disabled={joinStatus === "loading"}
                onClick={handleJoinClick}
                className={cn(
                  "inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground",
                  "transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  SETTLE,
                )}
              >
                {joinStatus === "loading" ? (
                  <Loader2Icon className="size-4 animate-spin" animated={false} />
                ) : joinStatus === "completed" || isJoined ? (
                  <>
                    <CheckIcon className="size-4" animateOnMount />
                    Joined
                  </>
                ) : (
                  actionLabel
                )}
              </button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
