"use client";

import { cn } from "@/lib/utils";
import React, { forwardRef, useCallback, useEffect, useRef } from "react";


/** Ease the running loop to a stop (and back) instead of freezing it. */
function useSoftPause(enabled: boolean) {
  const node = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = node.current;
    if (!enabled || !el) return;
    let rate = 1;
    let target = 1;
    let raf = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      rate += (target - rate) * (1 - Math.exp(-dt / 200));
      if (Math.abs(target - rate) < 0.004) rate = target;
      el.getAnimations({ subtree: true }).forEach((a) => {
        a.playbackRate = rate;
      });
      raf = rate === target ? 0 : requestAnimationFrame(step);
    };
    const go = (to: number) => {
      target = to;
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    const enter = (e: PointerEvent) => e.pointerType !== "touch" && go(0);
    const leave = () => go(1);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return node;
}

/** A brand chip for logo walls: a mark and a name on a soft card. */
export function MarqueeLogo({
  mark,
  name,
  className,
}: {
  mark: React.ReactNode;
  name: string;
  className?: string;
}) {
  return (
    <div
      data-marquee-item
      className={cn(
        "flex shrink-0 items-center gap-2 rounded-full bg-card text-sm font-medium text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground sm:gap-2.5 sm:text-base",
        "py-2 pl-2.5 pr-4 sm:py-2.5 sm:pl-3 sm:pr-5",
        className,
      )}
    >
      <span
        className="flex h-6 min-w-6 items-center justify-center text-foreground sm:h-7 [&>img]:h-full [&>img]:w-auto [&>img]:max-w-28 [&>img]:object-contain [&>svg]:size-full"
      >
        {mark}
      </span>
      {name}
    </div>
  );
}

const hueOf = (name: string) =>
  [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

/** A testimonial card with a photo, or initials on a stable hue per name. */
export function MarqueeQuote({
  name,
  role,
  text,
  avatar,
  className,
}: {
  name: string;
  role: string;
  text: string;
  avatar?: string;
  className?: string;
}) {
  return (
    <figure
      data-marquee-item
      className={cn(
        "flex w-64 shrink-0 flex-col gap-4 rounded-[1.25rem] bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:w-80 sm:p-5",
        className,
      )}
    >
      <blockquote className="text-xs leading-relaxed text-foreground/80 sm:text-sm">
        {text}
      </blockquote>
      <figcaption className="flex items-center gap-3">
        {avatar ? (
          <img
            src={avatar}
            alt=""
            className="size-8 rounded-full object-cover sm:size-9"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-full text-xs font-medium text-white sm:size-9"
            style={{ background: `oklch(0.62 0.15 ${hueOf(name)})` }}
          >
            {name.slice(0, 1)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-xs font-medium text-foreground sm:text-sm">
            {name}
          </span>
          <span className="block truncate text-xs text-muted-foreground">
            {role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

// ==========================================
// MARQUEE COMPONENT
// ==========================================
export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The direction the marquee should slide */
  direction?: "left" | "right" | "up" | "down";
  /** The speed of the marquee. Can be a preset string or a number in seconds */
  speed?: "slow" | "normal" | "fast" | number;
  /** Whether the marquee should pause when hovered */
  pauseOnHover?: boolean;
  /** Whether to apply a gradient fade mask to the edges */
  fade?: boolean;
  /** Dim and blur every item except the one under the pointer. */
  focusOnHover?: boolean;
  /** CSS gap between items (e.g., "1rem", "24px") */
  gap?: string;
  /** The content to be duplicated and animated */
  children: React.ReactNode;
}

export const MarqueeBlock = forwardRef<HTMLDivElement, MarqueeProps>(
  (
    {
      direction = "left",
      speed = "normal",
      pauseOnHover = false,
      fade = false,
      focusOnHover = false,
      gap = "1rem",
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const isVertical = direction === "up" || direction === "down";
    const isReverse = direction === "right" || direction === "down";

    // Determine animation duration based on speed
    let duration: string;
    if (typeof speed === "number") {
      duration = `${speed}s`;
    } else {
      switch (speed) {
        case "slow":
          duration = "40s";
          break;
        case "fast":
          duration = "10s";
          break;
        case "normal":
        default:
          duration = "20s";
          break;
      }
    }

    const uniqueId = React.useId().replace(/:/g, "");
    const softRef = useSoftPause(pauseOnHover);
    const setRef = useCallback(
      (el: HTMLDivElement | null) => {
        softRef.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      [ref, softRef],
    );

    const animationName = isVertical
      ? isReverse
        ? `marquee-v-down-${uniqueId}`
        : `marquee-v-up-${uniqueId}`
      : isReverse
        ? `marquee-h-right-${uniqueId}`
        : `marquee-h-left-${uniqueId}`;

    return (
      <div
        ref={setRef}
        className={cn(
          "group relative flex overflow-hidden",
          `marquee-container-${uniqueId}`,
          isVertical ? "flex-col" : "flex-row",
          fade && isVertical && "mask-vertical",
          fade && !isVertical && "mask-horizontal",
          className,
        )}
        style={
          {
            "--marquee-gap": gap,
            "--marquee-duration": duration,
            gap: gap,
          } as React.CSSProperties
        }
        {...props}
      >
        <style>{`
          .marquee-inner-${uniqueId} {
            display: flex;
            flex-shrink: 0;
            justify-content: flex-start;
            gap: var(--marquee-gap);
            will-change: transform;
            transform: translateZ(0);
            backface-visibility: hidden;
            animation: ${animationName} var(--marquee-duration) linear infinite;
          }
          

          /* Hold still for people who asked for less motion */
          @media (prefers-reduced-motion: reduce) {
            .marquee-inner-${uniqueId} { animation-play-state: paused !important; }
            .marquee-container-${uniqueId} { animation: none; }
          }

          /* Leftward scroll: from 0 to -100% */
          @keyframes marquee-h-left-${uniqueId} {
            from { transform: translate3d(0, 0, 0); }
            to { transform: translate3d(calc(-100% - var(--marquee-gap)), 0, 0); }
          }

          /* Rightward scroll: from -100% to 0, running forward so pause never jumps! */
          @keyframes marquee-h-right-${uniqueId} {
            from { transform: translate3d(calc(-100% - var(--marquee-gap)), 0, 0); }
            to { transform: translate3d(0, 0, 0); }
          }

          /* Vertical up scroll */
          @keyframes marquee-v-up-${uniqueId} {
            from { transform: translate3d(0, 0, 0); }
            to { transform: translate3d(0, calc(-100% - var(--marquee-gap)), 0); }
          }

          /* Vertical down scroll */
          @keyframes marquee-v-down-${uniqueId} {
            from { transform: translate3d(0, calc(-100% - var(--marquee-gap)), 0); }
            to { transform: translate3d(0, 0, 0); }
          }

          /* Eased edge fade: more stops than a plain ramp, so no hard line shows */
          .mask-horizontal {
            -webkit-mask-image: linear-gradient(to right, transparent, rgb(0 0 0 / 0.08) 3%, rgb(0 0 0 / 0.4) 7%, rgb(0 0 0 / 0.8) 11%, black 16%, black 84%, rgb(0 0 0 / 0.8) 89%, rgb(0 0 0 / 0.4) 93%, rgb(0 0 0 / 0.08) 97%, transparent);
            mask-image: linear-gradient(to right, transparent, rgb(0 0 0 / 0.08) 3%, rgb(0 0 0 / 0.4) 7%, rgb(0 0 0 / 0.8) 11%, black 16%, black 84%, rgb(0 0 0 / 0.8) 89%, rgb(0 0 0 / 0.4) 93%, rgb(0 0 0 / 0.08) 97%, transparent);
          }

          .mask-vertical {
            -webkit-mask-image: linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.08) 3%, rgb(0 0 0 / 0.4) 7%, rgb(0 0 0 / 0.8) 11%, black 16%, black 84%, rgb(0 0 0 / 0.8) 89%, rgb(0 0 0 / 0.4) 93%, rgb(0 0 0 / 0.08) 97%, transparent);
            mask-image: linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.08) 3%, rgb(0 0 0 / 0.4) 7%, rgb(0 0 0 / 0.8) 11%, black 16%, black 84%, rgb(0 0 0 / 0.8) 89%, rgb(0 0 0 / 0.4) 93%, rgb(0 0 0 / 0.08) 97%, transparent);
          }

          /* Blur the row in once on mount; backwards fill leaves no resting filter */
          .marquee-container-${uniqueId} {
            animation: marquee-in-${uniqueId} 0.6s cubic-bezier(0.22, 1, 0.36, 1) backwards;
          }
          @keyframes marquee-in-${uniqueId} {
            from { opacity: 0; filter: blur(10px); }
            to { opacity: 1; filter: blur(0px); }
          }

          [data-marquee-item] {
            transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), filter 0.6s cubic-bezier(0.22, 1, 0.36, 1), color 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          }
          /* Filter goes through :where (zero specificity) so an item's own filter utility, a grayscale logo for instance, keeps working; --tw-blur lets Tailwind's filter stack add the blur to it. */
          ${focusOnHover ? `.marquee-container-${uniqueId}:hover [data-marquee-item]:not(:hover) { opacity: 0.4; }
          :where(.marquee-container-${uniqueId}:hover [data-marquee-item]:not(:hover)) { filter: blur(1.5px); --tw-blur: blur(1.5px); }` : ""}
        `}</style>

        {/* Track 1 */}
        <div
          className={cn(
            `marquee-inner-${uniqueId}`,
            isVertical ? "flex-col" : "flex-row",
          )}
          aria-hidden="false"
        >
          {children}
        </div>

        {/* Track 2 (Duplicate for seamless loop) */}
        <div
          className={cn(
            `marquee-inner-${uniqueId}`,
            isVertical ? "flex-col" : "flex-row",
          )}
          aria-hidden="true"
        >
          {children}
        </div>

        {/* Track 3 (Guarantees zero-gap on reverse/rightward scroll and ultra-wide screens) */}
        <div
          className={cn(
            `marquee-inner-${uniqueId}`,
            isVertical ? "flex-col" : "flex-row",
          )}
          aria-hidden="true"
        >
          {children}
        </div>

        {/* Track 4 (Guarantees zero-gap on reverse/rightward scroll and ultra-wide screens) */}
        <div
          className={cn(
            `marquee-inner-${uniqueId}`,
            isVertical ? "flex-col" : "flex-row",
          )}
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    );
  },
);
MarqueeBlock.displayName = "MarqueeBlock";
