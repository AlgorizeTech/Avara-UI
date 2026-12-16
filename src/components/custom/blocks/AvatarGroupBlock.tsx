"use client";

import React, { useState, useRef, useEffect, useLayoutEffect, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import {
  prefersReducedMotion,
  springTiming,
  usePrefersReducedMotion,
  type SpringOptions,
  type Timing,
} from "@/lib/animate";
import {
  AvatarGroupTooltip,
  ENTRANCE_CSS,
} from "@/components/custom/ui/avatar-stack-kit";

export interface AvatarGroupTooltipArrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  tipRadius?: number;
}

export function AvatarGroupTooltipArrow({ className, ...props }: AvatarGroupTooltipArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "fill-primary size-3 absolute -bottom-1 left-1/2 -translate-x-1/2 rotate-45 bg-primary pointer-events-none data-[side='bottom']:translate-y-[1px] data-[side='right']:translate-x-[1px] data-[side='left']:translate-x-[-1px] data-[side='top']:translate-y-[-1px]",
        className,
      )}
      {...props}
    />
  );
}
AvatarGroupTooltipArrow.displayName = "AvatarGroupTooltipArrow";

/** A spring, or a fixed `duration` in seconds with a CSS easing or cubic-bezier points. */
export type AvatarTransition =
  | (SpringOptions & { type?: "spring" })
  | { duration: number; ease?: string | [number, number, number, number] };

const SHIFT_SPRING: AvatarTransition = { type: "spring", stiffness: 300, damping: 17 };

const TOOLTIP_SPRING: AvatarTransition = { type: "spring", stiffness: 300, damping: 35 };

function timingOf(transition: AvatarTransition): Timing {
  if ("duration" in transition) {
    const { duration, ease = "ease" } = transition;
    return {
      duration: duration * 1000,
      easing: Array.isArray(ease) ? `cubic-bezier(${ease.join(",")})` : ease,
    };
  }
  return springTiming(transition);
}

const TOOLTIP_TEXT_CSS = `
@keyframes avatar-tooltip-text { from { opacity: 0; transform: translateY(6px); } }
@media (prefers-reduced-motion: reduce) { [data-avatar-tooltip-text] { animation: none !important; } }
`;

/**
 * The tooltip, kept on screen through its exit: `tip` goes null the moment the
 * pointer leaves, and the last content stays until the animation out finishes.
 */
function FloatingTooltip({
  tip,
  tipKey,
  coords,
  timing,
  style,
}: {
  tip: TooltipItemData | null;
  tipKey: number | null;
  coords: { x: number; y: number } | null;
  timing: Timing;
  style?: React.CSSProperties;
}) {
  const [present, setPresent] = useState(false);
  if (tip && !present) setPresent(true);

  const last = useRef<{ tip: TooltipItemData; tipKey: number | null; x: number; y: number } | null>(null);
  if (tip && coords) last.current = { tip, tipKey, x: coords.x, y: coords.y };

  const ref = useRef<HTMLDivElement>(null);
  const running = useRef<Animation | null>(null);
  const open = Boolean(tip);
  const x = last.current?.x;
  const y = last.current?.y;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || x === undefined || y === undefined) return;
    const pose = (opacity: number, scale: number, lift: number) => ({
      opacity,
      transform: `translate3d(${x}px, ${y + lift}px, 0) scale(${scale})`,
    });
    const hidden = pose(0, 0.85, -4);
    // Interrupted mid-way, it carries on from where it is rather than restarting.
    const computed = getComputedStyle(el);
    const from = running.current ? { opacity: computed.opacity, transform: computed.transform } : hidden;
    running.current?.cancel();
    const animation = el.animate([from, open ? pose(1, 1, -14) : hidden], {
      ...timing,
      duration: prefersReducedMotion() ? 0 : timing.duration,
      fill: "both",
    });
    running.current = animation;
    if (!open) {
      animation.onfinish = () => {
        running.current = null;
        setPresent(false);
      };
    }
  }, [open, x, y, timing]);

  const shown = last.current;
  if (!present || !shown) return null;

  return (
    <div
      ref={ref}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 9999,
        ...style,
      }}
    >
      <style>{TOOLTIP_TEXT_CSS}</style>
      <div className="-translate-x-1/2 -translate-y-full flex flex-col items-center">
        <div className="bg-primary text-primary-foreground z-50 w-fit max-w-xs rounded-md px-3.5 py-1.5 text-xs text-balance shadow-md flex items-center justify-center relative">
          <div className="overflow-hidden whitespace-nowrap py-0.5">
            <div
              key={shown.tipKey}
              className={cn(
                "flex flex-col",
                shown.tip.designation ? "items-start text-left" : "items-center text-center",
              )}
            >
              <span
                data-avatar-tooltip-text
                style={{ animation: "avatar-tooltip-text 0.36s cubic-bezier(0.16, 1, 0.3, 1) 0.06s backwards" }}
                className="font-semibold text-xs leading-tight tracking-tight text-primary-foreground whitespace-nowrap"
              >
                {shown.tip.title}
              </span>
              {shown.tip.designation && (
                <span
                  data-avatar-tooltip-text
                  style={{ animation: "avatar-tooltip-text 0.38s cubic-bezier(0.16, 1, 0.3, 1) 0.18s backwards" }}
                  className="text-[11px] text-primary-foreground/85 leading-tight mt-1 whitespace-nowrap"
                >
                  {shown.tip.designation}
                </span>
              )}
            </div>
          </div>
          <span
            className="fill-primary size-2.5 absolute -bottom-1 left-1/2 -translate-x-1/2 rotate-45 bg-primary pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}

export interface AvatarGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "translate"> {
  children?: React.ReactNode;
  invertOverlap?: boolean;
  translate?: string | number;
  transition?: AvatarTransition;
  tooltipTransition?: AvatarTransition;
  /** Whether to show the hover tooltip. Defaults to true. */
  showTooltip?: boolean;
  /** Alias for showTooltip. */
  tooltip?: boolean;
  /** Custom inline style passed to the floating tooltip container. */
  tooltipStyle?: React.CSSProperties;
}

interface TooltipItemData {
  title: React.ReactNode;
  designation?: React.ReactNode;
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      children,
      invertOverlap = true,
      translate = "-30%",
      transition = SHIFT_SPRING,
      tooltipTransition = TOOLTIP_SPRING,
      showTooltip = true,
      tooltip = true,
      tooltipStyle,
      style,
      className,
      ...props
    },
    ref,
  ) => {
    const isTooltipEnabled = showTooltip && tooltip;
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
    const [computedTheme, setComputedTheme] = useState<React.CSSProperties>({});
    const [mounted, setMounted] = useState(false);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const reduceMotion = usePrefersReducedMotion();
    const shift = useMemo(() => timingOf(transition), [transition]);
    const tooltipTiming = useMemo(() => timingOf(tooltipTransition), [tooltipTransition]);
    const lift = typeof translate === "number" ? `${translate}px` : translate;

    useEffect(() => {
      setMounted(true);
    }, []);

    const childArray = React.Children.toArray(children);
    const count = childArray.length;
    const tooltips: (TooltipItemData | null)[] = [];

    const updateCoords = useCallback((index: number) => {
      const el = itemRefs.current[index];
      if (el) {
        const rect = el.getBoundingClientRect();
        setCoords({
          x: rect.left + rect.width / 2 + (typeof window !== "undefined" ? window.scrollX : 0),
          y: rect.top + (typeof window !== "undefined" ? window.scrollY : 0),
        });
        if (typeof window !== "undefined") {
          const computed = window.getComputedStyle(el);
          const primary = computed.getPropertyValue("--primary").trim();
          const primaryFg = computed.getPropertyValue("--primary-foreground").trim();
          if (primary) {
            setComputedTheme({
              ["--primary" as string]: primary,
              ...(primaryFg ? { ["--primary-foreground" as string]: primaryFg } : {}),
            });
          }
        }
      }
    }, []);

    const handleMouseEnter = (index: number) => {
      setActiveIndex(index);
      updateCoords(index);
    };

    useEffect(() => {
      if (activeIndex === null) return;
      const onScrollOrResize = () => {
        updateCoords(activeIndex);
      };
      window.addEventListener("scroll", onScrollOrResize, true);
      window.addEventListener("resize", onScrollOrResize);
      return () => {
        window.removeEventListener("scroll", onScrollOrResize, true);
        window.removeEventListener("resize", onScrollOrResize);
      };
    }, [activeIndex, updateCoords]);

    return (
      <>
        <style>{ENTRANCE_CSS}</style>
        <div
          ref={ref}
          data-slot="avatar-group"
          className={cn("avara-avatar-in relative flex w-fit mx-auto items-center justify-center h-12 -space-x-3 py-20 px-6", className)}
          onMouseLeave={() => setActiveIndex(null)}
          {...props}
        >
          {childArray.map((child, index) => {
            if (!React.isValidElement(child)) return child;

            let tooltipNode: React.ReactNode = null;
            let designationNode: React.ReactNode = null;
            const childChildren = (child.props as any)?.children;
            let remainingChildren: React.ReactNode = childChildren;

            if (Array.isArray(childChildren)) {
              const nextArr: React.ReactNode[] = [];
              React.Children.forEach(childChildren, (nested) => {
                if (
                  React.isValidElement(nested) &&
                  (nested.type === AvatarGroupTooltip ||
                    (nested.type as any)?.displayName === "AvatarGroupTooltip")
                ) {
                  tooltipNode = (nested.props as any)?.children;
                  designationNode = (nested.props as any)?.designation || (nested.props as any)?.role;
                } else {
                  nextArr.push(nested);
                }
              });
              remainingChildren = nextArr;
            } else if (
              React.isValidElement(childChildren) &&
              (childChildren.type === AvatarGroupTooltip ||
                (childChildren.type as any)?.displayName === "AvatarGroupTooltip")
            ) {
              tooltipNode = (childChildren.props as any)?.children;
              designationNode = (childChildren.props as any)?.designation || (childChildren.props as any)?.role;
              remainingChildren = null;
            }

            tooltips[index] = tooltipNode ? { title: tooltipNode, designation: designationNode } : null;

            const cleanChild = React.cloneElement(child, {
              ...(child.props as any),
              children: remainingChildren,
            });

            const isHovered = activeIndex === index;

            return (
              <div
                key={index}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                data-slot="avatar-container"
                className="relative cursor-pointer select-none outline-none shrink-0"
                style={{
                  zIndex: invertOverlap ? count - index : index + 1,
                }}
                onMouseEnter={() => handleMouseEnter(index)}
                onFocus={() => handleMouseEnter(index)}
                onPointerMove={() => {
                  if (activeIndex === index) {
                    updateCoords(index);
                  }
                }}
              >
                <div
                  style={{
                    transform: isHovered ? `translateY(${lift})` : undefined,
                    transition: reduceMotion ? undefined : `transform ${shift.duration}ms ${shift.easing}`,
                  }}
                >
                  {cleanChild}
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating tooltip portaled outside to document.body to prevent flex layout shifts */}
        {mounted &&
          isTooltipEnabled &&
          typeof document !== "undefined" &&
          createPortal(
            <FloatingTooltip
              tip={activeIndex !== null && coords ? tooltips[activeIndex] : null}
              tipKey={activeIndex}
              coords={coords}
              timing={tooltipTiming}
              style={{ ...computedTheme, ...style, ...tooltipStyle }}
            />,
            document.body,
          )}
      </>
    );
  },
);
AvatarGroup.displayName = "AvatarGroup";

// ==========================================
// AVATAR STACK

export default AvatarGroup;
