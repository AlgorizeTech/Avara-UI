"use client";

import React, { useState } from "react";
import { PlusIcon as Plus } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";
import {
  SIZES,
  Avatar,
  AvatarGroupTooltip,
  ENTRANCE_CSS,
  type AvatarStackSize,
} from "@/components/custom/ui/avatar-stack-kit";
import { AvatarGroup } from "./AvatarGroupBlock";

/**
 * Avatar Stack: a row of overlapping faces, the "people who..." cue under a
 * headline or beside a count. `variant="shift"` is deprecated: it renders the
 * compound `AvatarGroup` (the `avatar-group` item), which this file re-exports
 * along with the face parts for one release.
 */
export { AvatarImage, AvatarFallback } from "@/components/custom/ui/avatar";
export {
  Avatar,
  AvatarGroupTooltip,
  type AvatarGroupTooltipProps,
  type AvatarProps,
  type AvatarStackSize,
} from "@/components/custom/ui/avatar-stack-kit";
export {
  AvatarGroup,
  AvatarGroupTooltipArrow,
  type AvatarGroupProps,
  type AvatarGroupTooltipArrowProps,
  type AvatarTransition,
} from "./AvatarGroupBlock";

export interface StackAvatar {
  src: string;
  alt?: string;
  fallback?: string;
  tooltip?: string;
  name?: string;
  designation?: string;
  role?: string;
}

export type AvatarStackVariant = "default" | "shift" | "zoom" | "spread";

export type AvatarStackType = "default" | "tooltip" | "tooltip-arrow";

export type AvatarStackAction =
  | boolean
  | ((event: React.MouseEvent<HTMLElement>) => void)
  | { onClick?: (event: React.MouseEvent<HTMLElement>) => void; label?: string }
  | React.ReactNode;

export interface AvatarStackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "translate"> {
  avatars: StackAvatar[];
  size?: AvatarStackSize;
  /** Presentation variant: `shift` (spring lift), `zoom` (scale up on hover, fixed gap), or `spread` (fan out to the right on hover). */
  variant?: AvatarStackVariant;
  /** Tooltip presentation type for `zoom` and `spread` variants: `default` (no tooltip), `tooltip` (clean tooltip), or `tooltip-arrow` (arrow pointer tooltip, the default). */
  type?: AvatarStackType;
  /** Invert overlapping order so the first avatar appears on top. */
  invertOverlap?: boolean;
  /** Vertical displacement when an avatar is hovered (e.g. "-30%"). */
  translate?: string | number;
  /** Faces shown before the rest fold into a count. */
  max?: number;
  /** Optional click handler when the folded `+N` counter disc is clicked. */
  onMoreClick?: (
    restCount: number,
    hiddenAvatars: StackAvatar[],
    event: React.MouseEvent<HTMLElement>,
  ) => void;
  /** Colour of the gap between faces — match the surface they sit on. */
  ringClassName?: string;
  /** Trailing "+" action button: pass an `onClick` function `() => void`, `{ onClick, label }`, `true`, or custom `ReactNode`. */
  action?: AvatarStackAction;
  /** Faces slide apart a little when the stack is hovered. */
  spreadOnHover?: boolean;
  /** Pixel distance each subsequent avatar shifts to the right on hover. Defaults to 6. */
  spreadDistance?: number;
  /** Transition duration in milliseconds for slide/spread animations. Defaults to 500. */
  transitionDuration?: number;
  /** A hovered face rises above its neighbours and grows a touch, so it can be seen whole. */
  liftOnHover?: boolean;
  /** Whether to show a tooltip with the avatar's alt text on hover. Defaults to true. */
  showTooltip?: boolean;
  /** Alias for showTooltip. */
  tooltip?: boolean;
  /** Whether to display an arrow pointer on the tooltip. Defaults to false. */
  showTooltipArrow?: boolean;
  /** Custom inline style passed to the floating tooltip container. */
  tooltipStyle?: React.CSSProperties;
}

export const AvatarStack = React.forwardRef<HTMLDivElement, AvatarStackProps>(
  (
    {
      avatars,
      size = "md",
      variant = "default",
      type = "tooltip-arrow",
      invertOverlap = true,
      translate,
      max,
      onMoreClick,
      ringClassName = "ring-card",
      action,
      spreadOnHover,
      spreadDistance = 6,
      transitionDuration = 500,
      liftOnHover,
      showTooltip,
      tooltip,
      showTooltipArrow,
      tooltipStyle,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const [isHovered, setIsHovered] = useState(false);
    const [hoveredAvatarIndex, setHoveredAvatarIndex] = useState<number | string | null>(null);
    const s = SIZES[size] ?? SIZES.md;
    const hasMax = typeof max === "number" && max > 0;
    const shown = hasMax ? avatars.slice(0, max) : avatars;
    const hiddenAvatars = hasMax ? avatars.slice(max) : [];
    const rest = avatars.length - shown.length;

    const handleMoreClick = (e: React.MouseEvent<HTMLElement>) => {
      onMoreClick?.(rest, hiddenAvatars, e);
    };

    const isCustomActionElement = React.isValidElement(action);
    const hasAction = Boolean(action);

    const isActionConfigObject =
      typeof action === "object" &&
      action !== null &&
      !isCustomActionElement &&
      ("onClick" in action || "label" in action);

    const resolvedActionClick =
      typeof action === "function"
        ? action
        : isActionConfigObject
          ? (action as { onClick?: (event: React.MouseEvent<HTMLElement>) => void }).onClick
          : undefined;

    const resolvedActionLabel = isCustomActionElement
      ? (((action as React.ReactElement).props as Record<string, any>)?.[
          "aria-label"
        ] as string) ?? "Join the community"
      : isActionConfigObject
        ? (action as { label?: string }).label ?? "Join the community"
        : "Join the community";

    const renderedActionNode = isCustomActionElement ? (
      action
    ) : hasAction ? (
      <button
        type="button"
        aria-label={resolvedActionLabel}
        onClick={resolvedActionClick}
        className={cn(
          "group/action grid size-full place-items-center rounded-full bg-primary text-primary-foreground ring-2 transition-transform duration-300 hover:scale-110 cursor-pointer",
          ringClassName,
        )}
      >
        <Plus
          size={size === "sm" ? 13 : size === "lg" || size === "xl" ? 18 : 16}
          className="transition-transform duration-300 group-hover/action:rotate-90"
        />
      </button>
    ) : null;

    const isSpreadVariant = variant === "spread";
    const effectiveSpreadOnHover = spreadOnHover ?? isSpreadVariant;
    const effectiveLiftOnHover = liftOnHover ?? !isSpreadVariant;
    const effectiveTranslate = translate ?? (isSpreadVariant ? "-30%" : undefined);

    const resolvedShowTooltip =
      showTooltip !== undefined
        ? showTooltip
        : tooltip !== undefined
          ? tooltip
          : type === "default"
            ? false
            : true;
    const enableTooltip = resolvedShowTooltip && (tooltip ?? true);
    const effectiveShowTooltipArrow =
      showTooltipArrow !== undefined
        ? showTooltipArrow
        : type === "tooltip-arrow";
    const dist = spreadDistance;

    // Shift on hover variant (matches animate-ui behavior)
    if (variant === "shift") {
      return (
        <AvatarGroup
          ref={ref}
          invertOverlap={invertOverlap}
          translate={translate ?? "-30%"}
          showTooltip={enableTooltip}
          className={cn(s.overlap, className)}
          style={style}
          tooltipStyle={tooltipStyle ?? style}
          {...props}
        >
          {shown.map((a, i) => (
            <Avatar
              key={i}
              className={cn(s.box, "border-[3px] border-card ring-0 cursor-pointer", ringClassName)}
            >
              <img src={a.src} alt={a.alt ?? a.name ?? ""} className="h-full w-full object-cover" />
              {(enableTooltip && (a.tooltip || a.alt || a.name)) && (
                <AvatarGroupTooltip designation={a.designation || a.role}>
                  {a.name || a.tooltip || a.alt}
                </AvatarGroupTooltip>
              )}
            </Avatar>
          ))}
          {rest > 0 && (
            <Avatar
              onClick={handleMoreClick}
              className={cn(
                s.box,
                "border-[3px] border-card ring-0 bg-muted text-muted-foreground font-semibold text-xs flex items-center justify-center cursor-pointer",
                ringClassName,
              )}
            >
              +{rest}
              {enableTooltip && (
                <AvatarGroupTooltip>+{rest} more</AvatarGroupTooltip>
              )}
            </Avatar>
          )}
          {renderedActionNode && (
            <Avatar
              className={cn(
                s.box,
                "border-[3px] border-card ring-0 bg-transparent flex items-center justify-center cursor-pointer overflow-visible",
                ringClassName,
              )}
            >
              {renderedActionNode}
              {enableTooltip && resolvedActionLabel && (
                <AvatarGroupTooltip>{resolvedActionLabel}</AvatarGroupTooltip>
              )}
            </Avatar>
          )}
        </AvatarGroup>
      );
    }

    const totalItemsCount = shown.length + (rest > 0 ? 1 : 0) + (renderedActionNode ? 1 : 0);
    const centerIndex = (totalItemsCount - 1) / 2;

    // Default variant: smooth centered fan-out spread on hover & z-index elevation on hover
    return (
      <>
      <style>{ENTRANCE_CSS}</style>
      <div
        ref={ref}
        {...props}
        className={cn("avara-avatar-in group flex w-fit mx-auto items-center justify-center py-20 px-6", s.overlap, className)}
        style={style}
        onMouseEnter={(e) => {
          setIsHovered(true);
          props.onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          setIsHovered(false);
          setHoveredAvatarIndex(null);
          props.onMouseLeave?.(e);
        }}
      >
        {shown.map((a, i) => {
          const shiftX = isHovered && effectiveSpreadOnHover ? (i - centerIndex) * dist : 0;
          const isThisHovered = hoveredAvatarIndex === i;
          const currentZIndex = isThisHovered ? 50 : shown.length - i;
          const shiftY = isThisHovered && effectiveTranslate ? (typeof effectiveTranslate === "number" ? `${effectiveTranslate}px` : effectiveTranslate) : "0px";
          const avatarElement = (
            <span
              key={a.src}
              onMouseEnter={() => setHoveredAvatarIndex(i)}
              onMouseLeave={() => setHoveredAvatarIndex(null)}
              className={cn(
                "relative grid shrink-0 place-items-center overflow-hidden rounded-full ring-2 cursor-pointer bg-muted outline-none",
                s.box,
                ringClassName,
              )}
              style={
                enableTooltip
                  ? {
                      transform: effectiveLiftOnHover && isThisHovered ? "scale(1.15)" : "scale(1)",
                      transition: `transform ${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                    }
                  : {
                      transform: `translateX(${shiftX}px) translateY(${shiftY}) ${effectiveLiftOnHover && isThisHovered ? "scale(1.15)" : "scale(1)"}`,
                      zIndex: currentZIndex,
                      transition: `transform ${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms ease, z-index 0ms`,
                    }
              }
            >
              <img src={a.src} alt={a.alt ?? ""} className="h-full w-full object-cover" />
            </span>
          );

          const title = a.name ?? a.alt ?? a.tooltip;
          const designation = a.designation ?? a.role;

          if (enableTooltip && title) {
            return (
              <Tooltip key={a.src} delayDuration={50}>
                <TooltipTrigger
                  className={cn("inline-block relative outline-none", isThisHovered && "!z-50")}
                  style={{
                    transform: `translateX(${shiftX}px) translateY(${shiftY})`,
                    zIndex: currentZIndex,
                    transition: `transform ${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1), z-index 0ms`,
                  }}
                  onMouseEnter={() => setHoveredAvatarIndex(i)}
                  onMouseLeave={() => setHoveredAvatarIndex(null)}
                >
                  {avatarElement}
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  showArrow={effectiveShowTooltipArrow}
                  animated={effectiveShowTooltipArrow ? "pop" : undefined}
                  style={tooltipStyle ?? style}
                >
                  <div
                    className={cn(
                      "flex flex-col",
                      designation ? "items-start text-left" : "items-center text-center",
                    )}
                  >
                    <span className="font-semibold text-xs leading-tight whitespace-nowrap">{title}</span>
                    {designation && (
                      <span className="text-[10px] opacity-80 whitespace-nowrap mt-0.5">{designation}</span>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            );
          }

          return avatarElement;
        })}
        {rest > 0 && (() => {
          const restIndex = shown.length;
          const shiftRestX = isHovered && effectiveSpreadOnHover ? (restIndex - centerIndex) * dist : 0;
          const isRestHovered = hoveredAvatarIndex === "rest";
          const shiftRestY = isRestHovered && effectiveTranslate ? (typeof effectiveTranslate === "number" ? `${effectiveTranslate}px` : effectiveTranslate) : "0px";
          const restElement = (
            <button
              type="button"
              onClick={handleMoreClick}
              onMouseEnter={() => setHoveredAvatarIndex("rest")}
              onMouseLeave={() => setHoveredAvatarIndex(null)}
              className={cn(
                "relative grid shrink-0 place-items-center overflow-hidden rounded-full ring-2 cursor-pointer bg-primary font-semibold text-primary-foreground outline-none",
                s.box,
                s.text,
                ringClassName,
              )}
              style={
                enableTooltip
                  ? {
                      transform: effectiveLiftOnHover && isRestHovered ? "scale(1.15)" : "scale(1)",
                      transition: `transform ${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                    }
                  : {
                      transform: `translateX(${shiftRestX}px) translateY(${shiftRestY}) ${effectiveLiftOnHover && isRestHovered ? "scale(1.15)" : "scale(1)"}`,
                      zIndex: isRestHovered ? 50 : 0,
                      transition: `transform ${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                    }
              }
            >
              +{rest}
            </button>
          );

          if (enableTooltip) {
            return (
              <Tooltip key="rest-count" delayDuration={50}>
                <TooltipTrigger
                  className={cn("inline-block relative outline-none", isRestHovered && "!z-50")}
                  style={{
                    transform: `translateX(${shiftRestX}px) translateY(${shiftRestY})`,
                    zIndex: isRestHovered ? 50 : 0,
                    transition: `transform ${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1), z-index 0ms`,
                  }}
                  onMouseEnter={() => setHoveredAvatarIndex("rest")}
                  onMouseLeave={() => setHoveredAvatarIndex(null)}
                >
                  {restElement}
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  showArrow={effectiveShowTooltipArrow}
                  animated={effectiveShowTooltipArrow ? "pop" : undefined}
                  style={tooltipStyle ?? style}
                >
                  <div className="flex flex-col items-center text-center">
                    <span className="font-semibold text-xs leading-tight whitespace-nowrap">+{rest} more</span>
                  </div>
                </TooltipContent>
              </Tooltip>
            );
          }

          return restElement;
        })()}
        {renderedActionNode && (() => {
          const actionIndex = shown.length + (rest > 0 ? 1 : 0);
          const shiftActionX = isHovered && effectiveSpreadOnHover ? (actionIndex - centerIndex) * dist : 0;
          return (
            <span
              onMouseEnter={() => setHoveredAvatarIndex("action")}
              onMouseLeave={() => setHoveredAvatarIndex(null)}
              className={cn(
                "relative grid shrink-0 place-items-center overflow-visible rounded-full ring-0 cursor-pointer",
                s.box,
                hoveredAvatarIndex === "action" && "scale-110",
              )}
              style={{
                transform: `translateX(${shiftActionX}px) translateY(${hoveredAvatarIndex === "action" && effectiveTranslate ? (typeof effectiveTranslate === "number" ? `${effectiveTranslate}px` : effectiveTranslate) : "0px"})`,
                zIndex: hoveredAvatarIndex === "action" ? 50 : 0,
                transition: `transform ${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
              }}
            >
              {renderedActionNode}
            </span>
          );
        })()}
      </div>
      </>
    );
  },
);
AvatarStack.displayName = "AvatarStack";

export default AvatarStack;
