"use client";

import React from "react";
import { cn } from "@/lib/utils";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

export type AvatarStackSize = "sm" | "md" | "lg" | "xl";

export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
  src?: string;
  alt?: string;
  size?: AvatarStackSize;
  /** Colour of the ring around the face — match the surface it sits on. */
  ringClassName?: string;
}

export const SIZES: Record<AvatarStackSize, { box: string; overlap: string; text: string }> = {
  sm: { box: "size-7", overlap: "-space-x-2", text: "text-[10px]" },
  md: { box: "size-9", overlap: "-space-x-2.5", text: "text-[11px]" },
  lg: { box: "size-11", overlap: "-space-x-3", text: "text-xs" },
  xl: { box: "size-12", overlap: "-space-x-3", text: "text-xs" },
};

/**
 * One face, the same disc the stack is built from. Powered by Radix Avatar Root so it
 * supports composable child components like AvatarImage & AvatarFallback, or shorthand src/alt.
 */
export const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  AvatarProps
>(
  (
    {
      src,
      alt = "",
      size = "md",
      ringClassName = "ring-card",
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <AvatarPrimitive.Root
      ref={ref}
      data-slot="avatar"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted ring-2 cursor-pointer transition-shadow",
        SIZES[size]?.box ?? "size-9",
        ringClassName,
        className,
      )}
      {...props}
    >
      {src ? (
        <>
          <AvatarPrimitive.Image
            src={src}
            alt={alt}
            className="aspect-square h-full w-full object-cover"
          />
          <AvatarPrimitive.Fallback className="bg-muted flex h-full w-full items-center justify-center rounded-full text-xs font-medium">
            {alt ? alt.slice(0, 2).toUpperCase() : ""}
          </AvatarPrimitive.Fallback>
        </>
      ) : (
        children
      )}
    </AvatarPrimitive.Root>
  ),
);
Avatar.displayName = "Avatar";

// ==========================================
// AVATAR GROUP (Animate UI Variant)
// Overlapping avatars that smoothly shift upward with spring physics on hover
// and a single gliding tooltip that tracks between avatars without dipping.

export interface AvatarGroupTooltipProps {
  className?: string;
  children?: React.ReactNode;
  /** Designation or subtitle displayed underneath the name. */
  designation?: React.ReactNode;
  /** Alias for designation. */
  role?: React.ReactNode;
  layout?: boolean | "position" | "size" | "preserve-aspect";
}

/**
 * Marker component placed inside an Avatar to declare its hover tooltip content and designation.
 */
export function AvatarGroupTooltip(_props: AvatarGroupTooltipProps) {
  return null;
}
AvatarGroupTooltip.displayName = "AvatarGroupTooltip";

// First-load intro (DESIGN.md): faces scale and blur in one after another, left to
// right. Animates the individual `scale`/`opacity`/`filter` properties so it never
// fights the hover `transform`, and the backwards fill leaves no resting filter.
export const ENTRANCE_CSS = `
@keyframes avara-avatar-in { from { opacity: 0; scale: 0.5; filter: blur(6px); } }
.avara-avatar-in > * { animation: avara-avatar-in 900ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
${Array.from({ length: 16 }, (_, i) => `.avara-avatar-in > :nth-child(${i + 1}) { animation-delay: ${i * 90}ms; }`).join(" ")}
.avara-avatar-in > :nth-child(n + 17) { animation-delay: 1440ms; }
@media (prefers-reduced-motion: reduce) { .avara-avatar-in > * { animation: none; } }
`;
