"use client";

import { cn } from "@/lib/utils";
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

// ==========================================
// TYPES
// ==========================================
/** `shimmer` glides a soft light across every placeholder; `pulse` breathes; `none` is static. */
export type SkeletonAnimation = "shimmer" | "pulse" | "none";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Overrides the animation of the surrounding `SkeletonGroup` / `SkeletonSwap`. */
  animation?: SkeletonAnimation;
}

export interface SkeletonTextProps {
  /** How many lines. The last one is shorter, like the end of a paragraph. */
  lines?: number;
  lastLineWidth?: string;
  className?: string;
}

export interface SkeletonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  animation?: SkeletonAnimation;
  /** Read by screen readers while the placeholders are on screen. */
  label?: string;
}

export interface SkeletonSwapProps {
  loading: boolean;
  /** What to show while `loading`. Mirror the shape of `children`. */
  skeleton: React.ReactNode;
  children: React.ReactNode;
  animation?: SkeletonAnimation;
  label?: string;
}

// ==========================================
// LOOK: one lookup for every class and curve
// ==========================================
const look = {
  /** A tonal step of the text colour, so it works on a card, a well and any theme preset. */
  bone: "relative isolate overflow-hidden rounded-xl bg-foreground/[0.09]",
  /** The travelling light: a flat bright middle with short feathered edges, so the whole stripe is seen crossing. */
  band: "pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.7)_28%,rgb(255_255_255/0.7)_72%,transparent)] dark:bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.09)_28%,rgb(255_255_255/0.09)_72%,transparent)]",
};

/** Soft settle: slow to start, slow to settle. */
const SOFT_SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";

// ==========================================
// MOTION: Web Animations API, no keyframes to install
// ==========================================
const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SkeletonAnimationContext = createContext<SkeletonAnimation>("shimmer");

/**
 * One continuous loop, like a belt. The band is half the shape wide and rests
 * just off the left edge (`-left-1/2`); the animation is the only thing that
 * moves it, 0 to 300% of its own width, which ends fully off the right edge.
 * (Never position it with a `translate-*` class: Tailwind sets the separate
 * `translate` property, which stacks on top of this transform.)
 */
const SHIMMER: Keyframe[] = [
  { transform: "translateX(0)" },
  { transform: "translateX(300%)" },
];
const PULSE: Keyframe[] = [
  { opacity: 1 },
  { opacity: 0.55, offset: 0.5 },
  { opacity: 1 },
];

// ==========================================
// PRIVATE PARTS
// ==========================================
/**
 * One placeholder shape. Size and radius come from `className`
 * (`h-4 w-2/3 rounded-full`). Every placeholder is pinned to the document
 * clock, so a whole screen of them sweeps as one light instead of drifting.
 */
export function Skeleton({ animation, className, children, ...props }: SkeletonProps) {
  const inherited = useContext(SkeletonAnimationContext);
  const mode = animation ?? inherited;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || mode === "none" || reducedMotion()) return;
    const target = mode === "shimmer" ? el.firstElementChild : el;
    if (!target) return;
    const run = target.animate(mode === "shimmer" ? SHIMMER : PULSE, {
      duration: mode === "shimmer" ? 1800 : 2000,
      iterations: Infinity,
      easing: mode === "shimmer" ? "linear" : "ease-in-out",
    });
    run.startTime = 0;
    // Only what is on screen runs: a long page of placeholders stays cheap.
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return run.pause();
      run.play();
      run.startTime = 0; // back onto the shared clock
    });
    watcher.observe(el);
    return () => {
      watcher.disconnect();
      run.cancel();
    };
  }, [mode]);

  return (
    <div ref={ref} aria-hidden="true" data-slot="skeleton" className={cn(look.bone, className)} {...props}>
      {mode === "shimmer" && <span className={look.band} />}
      {children}
    </div>
  );
}

/** Paragraph lines. The last one stops short. */
export function SkeletonText({ lines = 3, lastLineWidth = "62%", className }: SkeletonTextProps) {
  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton
          key={i}
          className="h-2.5 rounded-full sm:h-3"
          style={i === lines - 1 && lines > 1 ? { width: lastLineWidth } : undefined}
        />
      ))}
    </div>
  );
}

/** Marks a region as loading: one announcement for screen readers, one animation for every placeholder inside. */
export function SkeletonGroup({
  animation = "shimmer",
  label = "Loading",
  className,
  children,
  ...props
}: SkeletonGroupProps) {
  return (
    <SkeletonAnimationContext.Provider value={animation}>
      <div role="status" aria-busy="true" aria-live="polite" className={className} {...props}>
        <span className="sr-only">{label}</span>
        {children}
      </div>
    </SkeletonAnimationContext.Provider>
  );
}

// ==========================================
// SWAP: skeleton out, content in, through blur
// ==========================================
/**
 * Shows `skeleton` while `loading`, then pulls the real content into focus:
 * the placeholders blur out, the content blurs in from 8px below, one child
 * after another (children marked `data-arrive` take part, else the direct children).
 */
export function SkeletonSwap({ loading, skeleton, children, animation, label }: SkeletonSwapProps) {
  const [showSkeleton, setShowSkeleton] = useState(loading);
  const skeletonRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const shown = useRef(showSkeleton);

  useEffect(() => {
    if (loading) {
      setShowSkeleton(true);
      return;
    }
    const group = skeletonRef.current?.firstElementChild;
    if (!group || reducedMotion()) {
      setShowSkeleton(false);
      return;
    }
    const leave = group.animate(
      [{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(6px)", transform: "translateY(-4px)" }],
      { duration: 180, easing: "ease-out", fill: "forwards" },
    );
    leave.onfinish = () => setShowSkeleton(false);
    return () => leave.cancel();
  }, [loading]);

  useEffect(() => {
    // The first paint is never animated; only a change of state is. Comparing with
    // the previous value (not a "mounted" flag) survives StrictMode's second run.
    if (shown.current === showSkeleton) return;
    shown.current = showSkeleton;
    const root = showSkeleton ? skeletonRef.current : contentRef.current;
    if (!root || reducedMotion()) return;
    const arrive = root.querySelectorAll("[data-arrive]");
    const parts = arrive.length > 0 ? Array.from(arrive) : Array.from(root.children);
    const runs = parts.map((part, i) =>
      part.animate(
        [
          { opacity: 0, transform: "translateY(8px)", filter: "blur(8px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 450, delay: i * 30, easing: SOFT_SETTLE, fill: "backwards" },
      ),
    );
    return () => runs.forEach((run) => run.cancel());
  }, [showSkeleton]);

  return showSkeleton ? (
    <div ref={skeletonRef} className="contents">
      <SkeletonGroup animation={animation} label={label}>
        {skeleton}
      </SkeletonGroup>
    </div>
  ) : (
    <div ref={contentRef} className="contents">
      {children}
    </div>
  );
}

// ==========================================
// DEPRECATED: the old single-component API
// ==========================================
export type SkeletonVariant = "rect" | "circle" | "text" | "profile" | "card" | "custom";

export interface SkeletonBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: string | number;
  height?: string | number;
  radius?: string | number;
}

/**
 * @deprecated Compose `Skeleton`, `SkeletonText` and `SkeletonGroup` instead.
 * Kept for one release so existing imports keep working.
 */
export function SkeletonBlock({
  variant = "rect",
  animation = "shimmer",
  width,
  height,
  radius,
  className,
  style,
  ...props
}: SkeletonBlockProps) {
  const size: React.CSSProperties = {
    ...style,
    ...(width !== undefined && { width }),
    ...(height !== undefined && { height }),
    ...(radius !== undefined && { borderRadius: radius }),
  };

  if (variant === "text") {
    return (
      <SkeletonGroup animation={animation} className={cn("mx-auto w-full max-w-sm", className)} style={size} {...props}>
        <SkeletonText lines={2} lastLineWidth="75%" />
      </SkeletonGroup>
    );
  }
  if (variant === "profile") {
    return (
      <SkeletonGroup animation={animation} className={cn("mx-auto flex w-full max-w-xs items-center gap-4", className)} style={size} {...props}>
        <Skeleton className="size-12 shrink-0 rounded-full" />
        <SkeletonText lines={2} lastLineWidth="66%" />
      </SkeletonGroup>
    );
  }
  if (variant === "card") {
    return (
      <SkeletonGroup animation={animation} className={cn("flex w-full max-w-sm flex-col gap-3 rounded-[1.25rem] bg-card p-4", className)} style={size} {...props}>
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-4 w-3/4 rounded-full" />
        <SkeletonText lines={2} lastLineWidth="83%" />
      </SkeletonGroup>
    );
  }
  return (
    <Skeleton
      animation={animation}
      className={cn(
        variant === "circle" ? "size-12 rounded-full" : variant === "rect" && "min-h-[100px] w-full",
        className,
      )}
      style={size}
      {...props}
    />
  );
}
