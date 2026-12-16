"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/components/custom/ui/action-button-base";

/* -------------------------------------------------------------------------- */
/* 6. FollowButton                                                            */
/* -------------------------------------------------------------------------- */

export type FollowButtonProps = {
  name?: string;
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void | Promise<void>;
  followLabel?: string;
  followingLabel?: string;
  unfollowLabel?: string;
  className?: string;
};

const FOLLOW_SHAPES = {
  plus: ["M8 3.5L8 12.5", "M3.5 8L12.5 8"],
  check: ["M3.5 8.5L6.5 11.5", "M6.5 11.5L12.5 4.5"],
  cross: ["M4.5 4.5L11.5 11.5", "M11.5 4.5L4.5 11.5"],
} as const;

function MorphIcon({
  shape,
  reduce,
}: {
  shape: keyof typeof FOLLOW_SHAPES;
  reduce: boolean;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 shrink-0 overflow-visible"
      fill="none"
      aria-hidden
    >
      {FOLLOW_SHAPES[shape].map((d, i) => (
        <motion.path
          key={i}
          initial={false}
          animate={{ d }}
          transition={{ duration: reduce ? 0 : 0.32, ease: EASE_OUT }}
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

export function FollowButton({
  name,
  following: controlled,
  defaultFollowing = false,
  onFollowingChange,
  followLabel = "Follow",
  followingLabel = "Following",
  unfollowLabel = "Unfollow",
  className,
}: FollowButtonProps) {
  const reduce = Boolean(useReducedMotion());
  const [own, setOwn] = React.useState(defaultFollowing);
  const [hover, setHover] = React.useState(false);
  const [armed, setArmed] = React.useState(true);
  const [scope, animateScope] = useAnimate<HTMLButtonElement>();
  const following = controlled ?? own;
  const unfollowing = following && hover && armed;

  const shape: keyof typeof FOLLOW_SHAPES = !following
    ? "plus"
    : unfollowing
      ? "cross"
      : "check";
  const label = !following
    ? followLabel
    : unfollowing
      ? unfollowLabel
      : followingLabel;

  const toggle = async () => {
    const next = !following;
    if (controlled === undefined) setOwn(next);
    setArmed(false);
    try {
      await onFollowingChange?.(next);
    } catch {
      if (controlled === undefined) setOwn(!next);
      if (!reduce && scope.current) {
        animateScope(
          scope.current,
          { x: [0, -3, 3, -2, 2, 0] },
          { duration: 0.32, ease: "easeOut" },
        );
      }
    }
  };

  return (
    <button
      ref={scope}
      type="button"
      aria-pressed={following}
      aria-label={`${followLabel}${name ? ` ${name}` : ""}`}
      data-state={
        unfollowing ? "unfollow" : following ? "following" : "follow"
      }
      onClick={toggle}
      onPointerEnter={(event) =>
        event.pointerType === "mouse" && setHover(true)
      }
      onPointerLeave={() => {
        setHover(false);
        setArmed(true);
      }}
      className={cn(
        "relative inline-grid h-12 cursor-pointer place-items-center rounded-full keep-rounded border px-3.5 text-[13px] font-medium select-none",
        "transition-[background-color,border-color,color,box-shadow,transform,scale] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "[--danger:#d4463e] [--danger-text:#c2372f] dark:[--danger:#e0625a] dark:[--danger-text:#f08a82]",
        !following &&
          "border-[color-mix(in_oklab,var(--primary)_96%,black)] bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08),0_0_1px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.04)] hover:bg-primary/95 dark:border-primary dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]",
        following &&
          !unfollowing &&
          "border-black/[0.045] bg-background text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_1px_rgba(0,0,0,0.05),0_0_1px_rgba(0,0,0,0.03)] dark:border-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_1px_rgba(0,0,0,0.2),0_0_1px_rgba(0,0,0,0.12)]",
        unfollowing &&
          "border-[color-mix(in_oklab,var(--danger)_20%,transparent)] bg-[color-mix(in_oklab,var(--danger)_5%,var(--background))] text-[var(--danger-text)]",
        className,
      )}
    >
      {[followLabel, followingLabel, unfollowLabel].map((text) => (
        <span
          key={text}
          aria-hidden
          className="invisible col-start-1 row-start-1 flex items-center gap-1.5 whitespace-nowrap"
        >
          <span className="size-4" />
          {text}
        </span>
      ))}

      <span className="absolute inset-0 flex items-center justify-center">
        <motion.span
          layout={reduce ? false : "position"}
          transition={{ layout: { duration: 0.32, ease: EASE_OUT } }}
          className="flex items-center gap-1.5"
        >
          <MorphIcon shape={shape} reduce={reduce} />
          <span className="relative grid whitespace-nowrap">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={label}
                initial={{ opacity: 0, y: reduce ? 0 : 3 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.22,
                    delay: reduce ? 0 : 0.06,
                    ease: EASE_OUT,
                  },
                }}
                exit={{
                  opacity: 0,
                  y: reduce ? 0 : -3,
                  transition: { duration: 0.12, ease: EASE_OUT },
                }}
                className="col-start-1 row-start-1"
              >
                {label}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.span>
      </span>

      <span className="sr-only" aria-live="polite">
        {following ? followingLabel : ""}
      </span>
    </button>
  );
}
