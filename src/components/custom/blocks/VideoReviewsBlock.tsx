"use client";

import {
  PauseIcon,
  PlayIcon,
  Volume2Icon,
  VolumeXIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/** Soft settle, the house curve for every CSS transition. */
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const REDUCED = "(prefers-reduced-motion: reduce)";

export interface VideoReview {
  id: string;
  /** Reviewer name, set as the headline over the video. */
  name: string;
  /** Job title or company, shown under the name. */
  role: string;
  /** Short pull quote. */
  quote: string;
  videoSrc: string;
  /** Still frame shown before the video plays. Highly recommended. */
  posterUrl?: string;
}

export interface VideoReviewsProps
  extends React.HTMLAttributes<HTMLDivElement> {
  reviews: VideoReview[];
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduced;
}

const controlClass =
  "pointer-events-auto flex size-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-black/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80";

/**
 * Equal-width video panels. Hover, focus or a tap plays that panel's video in
 * place; no panel ever changes size.
 */
export const VideoReviews = React.forwardRef<HTMLDivElement, VideoReviewsProps>(
  ({ reviews, className, ...props }, ref) => {
    const [activeId, setActiveId] = useState<string | null>(null);
    const [muted, setMuted] = useState(true);
    const reduced = useReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    // One video plays at a time.
    useEffect(() => {
      reviews.forEach((review, i) => {
        const v = videoRefs.current[i];
        if (!v) return;
        if (review.id === activeId) void v.play().catch(() => {});
        else v.pause();
      });
    }, [activeId, reviews]);

    useEffect(() => {
      videoRefs.current.forEach((v) => {
        if (v) v.muted = muted;
      });
    }, [muted]);

    // Stop when the wall scrolls out of view.
    useEffect(() => {
      const root = containerRef.current;
      if (!root || typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) setActiveId(null);
      });
      io.observe(root);
      return () => io.disconnect();
    }, []);

    // First load: panels blur in one after another, then their text.
    useLayoutEffect(() => {
      const root = containerRef.current;
      if (!root || window.matchMedia(REDUCED).matches) return;
      const from = { opacity: 0, transform: "translateY(8px)", filter: "blur(6px)" };
      const to = { opacity: 1, transform: "none", filter: "blur(0px)" };
      const anims: Animation[] = [];
      root.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel, i) => {
        anims.push(
          panel.animate([from, to], {
            duration: 600,
            delay: i * 40,
            easing: SOFT,
            fill: "backwards",
          }),
        );
        panel.querySelectorAll<HTMLElement>("[data-arrive]").forEach((el, k) => {
          anims.push(
            el.animate(
              [{ ...from, transform: "translateY(14px)", filter: "blur(10px)" }, to],
              {
                duration: 500,
                delay: i * 40 + 200 + k * 40,
                easing: SOFT,
                fill: "backwards",
              },
            ),
          );
        });
      });
      return () => anims.forEach((a) => a.cancel());
    }, []);

    const stop = useCallback(
      (id: string) => setActiveId((cur) => (cur === id ? null : cur)),
      [],
    );

    return (
      <div
        ref={containerRef}
        role="group"
        className={cn(
          "flex h-[600px] w-full flex-col gap-2 overflow-hidden md:h-[500px] md:flex-row md:gap-3",
          className,
        )}
        {...props}
      >
        {reviews.map((review, index) => {
          const isPlaying = activeId === review.id;
          return (
            <div
              key={review.id}
              data-panel
              className="relative min-h-[64px] min-w-0 flex-1 basis-0"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && !reduced) setActiveId(review.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") stop(review.id);
              }}
            >
              <div className="absolute inset-0 overflow-hidden rounded-2xl bg-zinc-900">
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  src={review.videoSrc || undefined}
                  poster={review.posterUrl}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden
                  tabIndex={-1}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isPlaying && !reduced ? "scale-[1.04]" : "scale-100",
                  )}
                />

                {/* Resting dim and the bottom gradient, cross-faded since gradients cannot transition */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-black/45 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isPlaying ? "opacity-0" : "opacity-100",
                  )}
                />
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isPlaying ? "opacity-100" : "opacity-0",
                  )}
                />

                {/* Select layer: the whole panel is one real button */}
                <button
                  type="button"
                  aria-pressed={isPlaying}
                  aria-label={`Play review by ${review.name}`}
                  onClick={() => (isPlaying ? stop(review.id) : setActiveId(review.id))}
                  onFocus={() => {
                    if (!reduced) setActiveId(review.id);
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node))
                      stop(review.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") stop(review.id);
                  }}
                  className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
                />

                {/* Name and role rest at the bottom; the quote rises in beneath them on play */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 md:p-5">
                  <h3
                    data-arrive
                    className="text-xl font-semibold leading-tight tracking-tight text-white md:text-2xl"
                  >
                    {review.name}
                  </h3>
                  <p data-arrive className="mt-1 text-xs font-medium text-white/70">
                    {review.role}
                  </p>
                  <div
                    aria-hidden={!isPlaying}
                    className="grid transition-[grid-template-rows,opacity,filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    style={{
                      gridTemplateRows: isPlaying ? "1fr" : "0fr",
                      opacity: isPlaying ? 1 : 0,
                      filter: isPlaying ? "none" : "blur(8px)",
                      transform: isPlaying ? "none" : "translateY(14px)",
                    }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-md pt-3 text-sm leading-relaxed text-white/85 line-clamp-4 md:text-base">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                {/* Playback controls, shown while playing */}
                <div
                  data-arrive
                  className={cn(
                    "absolute right-4 top-4 z-30 flex gap-2 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:right-5 md:top-5",
                    isPlaying ? "opacity-100" : "pointer-events-none opacity-0",
                  )}
                >
                  <button
                    type="button"
                    tabIndex={isPlaying ? 0 : -1}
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
                  <button
                    type="button"
                    tabIndex={isPlaying ? 0 : -1}
                    aria-label="Pause"
                    onClick={() => stop(review.id)}
                    className={controlClass}
                  >
                    {isPlaying ? (
                      <PauseIcon className="size-4" />
                    ) : (
                      <PlayIcon className="size-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  },
);
VideoReviews.displayName = "VideoReviews";
