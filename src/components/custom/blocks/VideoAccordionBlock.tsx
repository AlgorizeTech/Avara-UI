"use client";

import {
  PauseIcon,
  PlayIcon,
  Volume2Icon,
  VolumeXIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";

/** Soft settle, the house curve for every CSS transition. */
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

export interface AccordionPanel {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
  posterUrl?: string; // High quality fallback image
}

export type VideoAccordionVariant = "default" | "tray";

export interface VideoAccordionProps
  extends React.HTMLAttributes<HTMLDivElement> {
  panels: AccordionPanel[];
  defaultActiveId?: string; // Optional: starts with one expanded
  /** `default` is full-bleed video. `tray` sits in a soft white tray with a frosted caption card. */
  variant?: VideoAccordionVariant;
  /** Cycle through the panels on a timer, with a progress bar on the open one. */
  autoPlay?: boolean;
  /** Milliseconds each panel stays open while `autoPlay` is on. */
  autoPlayInterval?: number;
}

/* ── Skins: one structure, three lookups ─────────────────────────────── */

const shells: Record<VideoAccordionVariant, string> = {
  default: "gap-2 md:gap-3",
  tray: "gap-2 rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 md:gap-2.5 md:p-3",
};

const panelShapes: Record<VideoAccordionVariant, string> = {
  default: "rounded-2xl",
  tray: "rounded-[1.25rem]",
};

const captionSlots: Record<VideoAccordionVariant, string> = {
  default: "p-5 md:p-6",
  tray: "p-2.5 md:p-3",
};

const captionCards: Record<VideoAccordionVariant, string> = {
  default: "",
  tray: "rounded-[1.25rem] bg-black/30 p-4 backdrop-blur-xl md:p-5",
};

/* ── Motion helpers ──────────────────────────────────────────────────── */

/** Blur recipe: enters from blur + 14px down, leaves fast. `step` staggers siblings. */
function cell(on: boolean, step: number, delay: number, reduced: boolean): React.CSSProperties {
  const style: React.CSSProperties = {
    opacity: on ? 1 : 0,
    transform: on ? "translateY(0)" : "translateY(14px)",
    filter: on ? "none" : "blur(10px)",
  };
  if (reduced) return { ...style, transition: "none" };
  style.transition = on
    ? ["opacity", "transform", "filter"]
        .map((p) => `${p} 500ms ${SOFT} ${delay + step * 40}ms`)
        .join(", ")
    : ["opacity", "transform", "filter"].map((p) => `${p} 180ms ease-out`).join(", ");
  return style;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduced;
}

const controlClass =
  "pointer-events-auto flex size-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-black/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80";

export const VideoAccordion = React.forwardRef<
  HTMLDivElement,
  VideoAccordionProps
>(
  (
    {
      panels,
      defaultActiveId,
      variant = "default",
      autoPlay = false,
      autoPlayInterval = 6000,
      className,
      ...props
    },
    ref,
  ) => {
    // Null is the resting state: every panel is a labelled rail.
    const [activeId, setActiveId] = useState<string | null>(
      defaultActiveId ?? (autoPlay ? (panels[0]?.id ?? null) : null),
    );
    const [ready, setReady] = useState(false);
    const [introDone, setIntroDone] = useState(false);
    const [hovering, setHovering] = useState(false);
    const [visible, setVisible] = useState(true);
    const [muted, setMuted] = useState(true);
    // null follows the OS motion setting; a click is the user's explicit choice.
    const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
    const reduced = useReducedMotion();
    const playing = userPlaying ?? !reduced;

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    const barRef = useRef<HTMLSpanElement | null>(null);
    const timerRef = useRef<Animation | null>(null);
    const advanceRef = useRef<() => void>(() => {});

    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    // First load: the rail paints collapsed, then introduces itself in one sequence.
    useEffect(() => {
      const frame = requestAnimationFrame(() => setReady(true));
      const done = window.setTimeout(
        () => setIntroDone(true),
        700 + panels.length * 40,
      );
      return () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(done);
      };
    }, [panels.length]);

    // Stop spending bandwidth and CPU while the rail is scrolled out of view.
    useEffect(() => {
      const el = containerRef.current;
      if (!el || typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver(
        ([entry]) => setVisible(entry.isIntersecting),
        { threshold: 0.25 },
      );
      io.observe(el);
      return () => io.disconnect();
    }, []);

    // Only the open panel plays, and only while playback is allowed.
    useEffect(() => {
      panels.forEach((panel, index) => {
        const video = videoRefs.current[index];
        if (!video) return;
        const isActive = activeId === panel.id;
        video.muted = !(isActive && !muted);
        if (isActive && playing && visible && panel.videoSrc) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, [activeId, panels, playing, visible, muted]);

    // Autoplay: one linear animation is the progress bar and the timer at once.
    const advance = () => {
      if (panels.length === 0) return;
      const at = panels.findIndex((p) => p.id === activeId);
      setActiveId(panels[(at + 1) % panels.length].id);
    };
    advanceRef.current = advance;

    const running = autoPlay && playing && visible && !hovering;

    useEffect(() => {
      const bar = barRef.current;
      timerRef.current = null;
      if (!autoPlay || !bar || typeof bar.animate !== "function") return;
      const anim = bar.animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: autoPlayInterval, easing: "linear", fill: "both" },
      );
      anim.pause();
      anim.onfinish = () => advanceRef.current();
      timerRef.current = anim;
      return () => {
        anim.onfinish = null;
        anim.cancel();
        timerRef.current = null;
      };
    }, [activeId, autoPlay, autoPlayInterval]);

    useEffect(() => {
      const anim = timerRef.current;
      if (!anim) return;
      if (running) anim.play();
      else anim.pause();
    }, [running, activeId, autoPlay, autoPlayInterval]);

    const moveTo = (index: number) => {
      const next = panels[(index + panels.length) % panels.length];
      if (!next) return;
      setActiveId(next.id);
      triggerRefs.current[(index + panels.length) % panels.length]?.focus();
    };

    const onKeyDown = (event: React.KeyboardEvent, index: number) => {
      const forward = ["ArrowRight", "ArrowDown"];
      const back = ["ArrowLeft", "ArrowUp"];
      if (forward.includes(event.key)) moveTo(index + 1);
      else if (back.includes(event.key)) moveTo(index - 1);
      else if (event.key === "Home") moveTo(0);
      else if (event.key === "End") moveTo(panels.length - 1);
      else return;
      event.preventDefault();
    };

    const intro = !reduced && !introDone;
    const morph = reduced ? "none" : `flex-grow 700ms ${SOFT}`;

    return (
      <div
        ref={containerRef}
        role="group"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          setHovering(false);
          // Back to the labelled resting rail, unless autoplay owns the state
          // or keyboard focus is still inside.
          if (!autoPlay && !e.currentTarget.matches(":focus-within")) {
            setActiveId(null);
          }
        }}
        className={cn(
          // Vertical stack on mobile, horizontal rail on md+
          "flex h-[600px] w-full flex-col overflow-hidden md:h-[500px] md:flex-row",
          shells[variant],
          className,
        )}
        {...props}
      >
        {panels.map((panel, index) => {
          const isOpen = ready && activeId === panel.id;
          const showLabel = ready && activeId !== panel.id;
          const showControls = isOpen;

          return (
            <div
              key={panel.id}
              className="relative min-h-[64px] min-w-0 basis-0 md:min-w-[72px]"
              style={{ flexGrow: isOpen ? 5 : 1, transition: morph }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActiveId(panel.id);
              }}
            >
              <div
                className={cn(
                  "absolute inset-0 overflow-hidden bg-zinc-900",
                  panelShapes[variant],
                )}
                style={
                  intro
                    ? {
                        opacity: ready ? 1 : 0,
                        transform: ready ? "translateY(0)" : "translateY(8px)",
                        filter: ready ? "blur(0px)" : "blur(6px)",
                        transition: ["opacity", "transform", "filter"]
                          .map((p) => `${p} 600ms ${SOFT} ${index * 40}ms`)
                          .join(", "),
                      }
                    : undefined
                }
              >
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  src={panel.videoSrc || undefined}
                  poster={panel.posterUrl}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden
                  tabIndex={-1}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isOpen && !reduced ? "scale-[1.04]" : "scale-100",
                  )}
                />

                {/* Resting dim and open gradient cross-fade, since gradients cannot transition */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-black/45 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isOpen ? "opacity-0" : "opacity-100",
                  )}
                />
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isOpen ? "opacity-100" : "opacity-0",
                  )}
                />

                {/* Select layer: the whole panel is one real button */}
                <button
                  type="button"
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  aria-expanded={isOpen}
                  aria-label={panel.title}
                  onClick={() => setActiveId(panel.id)}
                  onKeyDown={(e) => onKeyDown(e, index)}
                  className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
                />

                {/* Resting label: index and a vertical title, so a rail is never blank */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 flex items-center gap-3 p-4 md:flex-col md:items-start md:justify-between md:gap-0 md:p-5"
                >
                  <span
                    className="text-xs font-medium tabular-nums text-white/70"
                    style={cell(showLabel, 0, 300, reduced)}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="truncate text-sm font-medium tracking-tight text-white md:text-base md:[writing-mode:vertical-rl] md:rotate-180"
                    style={cell(showLabel, 1, 300, reduced)}
                  >
                    {panel.title}
                  </span>
                </div>

                {/* Autoplay progress */}
                {autoPlay && isOpen && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-4 top-4 z-10 h-[3px] overflow-hidden rounded-full bg-white/25 md:inset-x-5 md:top-5"
                    style={cell(isOpen, 0, 100, reduced)}
                  >
                    <span
                      ref={barRef}
                      className="block size-full origin-left rounded-full bg-white"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </div>
                )}

                {/* Playback controls */}
                <div
                  className={cn(
                    "absolute right-4 z-30 flex gap-2 md:right-5",
                    autoPlay ? "top-9 md:top-10" : "top-4 md:top-5",
                    showControls ? "" : "pointer-events-none",
                  )}
                  style={cell(showControls, 3, 100, reduced)}
                >
                  {panel.videoSrc ? (
                    <button
                      type="button"
                      tabIndex={showControls ? 0 : -1}
                      aria-pressed={!muted}
                      aria-label={muted ? "Unmute video" : "Mute video"}
                      onClick={() => setMuted((m) => !m)}
                      className={controlClass}
                    >
                      {muted ? (
                        <VolumeXIcon className="size-4" />
                      ) : (
                        <Volume2Icon className="size-4" />
                      )}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    tabIndex={showControls ? 0 : -1}
                    aria-label={playing ? "Pause" : "Play"}
                    onClick={() => setUserPlaying(!playing)}
                    className={controlClass}
                  >
                    {playing ? (
                      <PauseIcon className="size-4" />
                    ) : (
                      <PlayIcon className="size-4" />
                    )}
                  </button>
                </div>

                {/* Caption */}
                <div
                  aria-hidden={!isOpen}
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 z-10",
                    captionSlots[variant],
                  )}
                >
                  <div
                    className={captionCards[variant]}
                    style={cell(isOpen, 0, 100, reduced)}
                  >
                    <h3
                      className="mb-2 text-xl font-semibold leading-tight tracking-tight text-white md:text-3xl"
                      style={cell(isOpen, 1, 100, reduced)}
                    >
                      {panel.title}
                    </h3>
                    <p
                      className="max-w-lg text-sm leading-relaxed text-white/80 line-clamp-3 md:text-base md:line-clamp-none"
                      style={cell(isOpen, 2, 100, reduced)}
                    >
                      {panel.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  },
);
VideoAccordion.displayName = "VideoAccordion";
