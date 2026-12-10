"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";
import { createSpringFollower, type SpringFollower } from "./motion-curves";

export interface TiltedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tiltIntensity?: number; // Maximum rotation in degrees (e.g., 15)
  glareOpacity?: number; // Maximum opacity of the glare effect (0 to 1)
  scaleOnHover?: number; // Scale factor when hovered (e.g., 1.05)
  initialScale?: number; // Starting scale factor (e.g., 1 or 1.05 for featured cards)
  innerClassName?: string;
  glareClassName?: string;
  showShadow?: boolean;
}

// Pointer tilt: every frame the tilt chases the pointer through this spring,
// keeping its velocity when the pointer moves on — no animation library, just
// the spring's equation of motion stepped on requestAnimationFrame.
const TILT_SPRING = { damping: 25, stiffness: 300, mass: 0.5, restDelta: 0.001, restSpeed: 0.01 };
// Hover scale, same approach, so leaving mid-grow springs back from where it is.
const HOVER_SPRING = { stiffness: 300, damping: 20, mass: 1, restDelta: 0.005, restSpeed: 0.01 };

/** Maps -1..1 onto `from..to`, clamped at both ends. */
const mapRange = (v: number, from: number, to: number) => {
  const p = Math.min(Math.max((v + 1) / 2, 0), 1);
  return from + (to - from) * p;
};

const glareBackground = (x: number, y: number) =>
  `radial-gradient(circle at ${x}% ${y}%, var(--theme-color,var(--pricing-accent,var(--primary))), transparent 65%)`;

export const TiltedCard = React.forwardRef<HTMLDivElement, TiltedCardProps>(
  (
    {
      children,
      className,
      tiltIntensity = 15,
      glareOpacity = 0.2,
      scaleOnHover = 1.02,
      initialScale = 1,
      innerClassName,
      glareClassName,
      showShadow = true,
      ...props
    },
    ref,
  ) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const glareRef = useRef<HTMLDivElement>(null);

    React.useImperativeHandle(ref, () => cardRef.current as HTMLDivElement);

    // Read at paint time, so a changed prop applies from the next frame.
    const latest = useRef({ tiltIntensity, scaleOnHover, initialScale, showShadow });
    latest.current = { tiltIntensity, scaleOnHover, initialScale, showShadow };

    const springs = useRef<{
      x: SpringFollower;
      y: SpringFollower;
      scale: SpringFollower;
    } | null>(null);

    useEffect(() => {
      // Writes the card transform and the glare straight to the DOM, the way
      // motion values do — no React render per frame.
      const paint = () => {
        const s = springs.current;
        const card = cardRef.current;
        if (!s || !card) return;
        const tilt = latest.current.tiltIntensity;
        const x = s.x.get();
        const y = s.y.get();
        const scale = s.scale.get();
        const rotateX = mapRange(y, tilt, -tilt);
        const rotateY = mapRange(x, -tilt, tilt);
        const parts: string[] = [];
        if (scale !== 1) parts.push(`scale(${scale})`);
        if (rotateX !== 0) parts.push(`rotateX(${rotateX}deg)`);
        if (rotateY !== 0) parts.push(`rotateY(${rotateY}deg)`);
        card.style.transform = parts.length ? parts.join(" ") : "none";
        if (latest.current.showShadow) {
          // Lit by shadow: it slides away from the raised edge and deepens as
          // the card lifts toward the viewer.
          const span = latest.current.scaleOnHover - latest.current.initialScale;
          const lift = span > 0 ? Math.min(Math.max((scale - latest.current.initialScale) / span, 0), 1.2) : 0;
          card.style.boxShadow = `0 1px 2px rgb(0 0 0 / 0.04), ${(-x * 14).toFixed(1)}px ${(18 + y * 8 + lift * 14).toFixed(1)}px ${(40 + lift * 16).toFixed(1)}px -24px rgb(0 0 0 / var(--tilt-shadow-a))`;
        }
        if (glareRef.current) {
          glareRef.current.style.background = glareBackground(
            mapRange(x, 0, 100),
            mapRange(y, 0, 100),
          );
        }
      };

      springs.current = {
        x: createSpringFollower(0, paint, TILT_SPRING),
        y: createSpringFollower(0, paint, TILT_SPRING),
        scale: createSpringFollower(initialScale, paint, HOVER_SPRING),
      };

      paint();

      return () => {
        springs.current?.x.destroy();
        springs.current?.y.destroy();
        springs.current?.scale.destroy();
        springs.current = null;
      };
    }, [initialScale]);

    // Reduced motion keeps the card still: no tilt, no lift.
    const reduced = () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current || reduced()) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      springs.current?.x.set(x * 2);
      springs.current?.y.set(y * 2);
    };

    const handleMouseLeave = () => {
      springs.current?.x.set(0);
      springs.current?.y.set(0);
    };

    // Hover scale follows a mouse or pen; a touch never counts as hovering.
    const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch" || reduced()) return;
      springs.current?.scale.set(latest.current.scaleOnHover);
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") return;
      springs.current?.scale.set(latest.current.initialScale);
    };

    return (
      <div
        className={cn("relative perspective-[1000px] w-full h-full", className)}
        {...props}
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          style={{
            transformStyle: "preserve-3d",
            transform: initialScale !== 1 ? `scale(${initialScale})` : undefined,
          }}
          className={cn(
            "relative w-full h-full rounded-2xl overflow-visible group cursor-pointer [--tilt-shadow-a:0.22] dark:[--tilt-shadow-a:0.6]",
            innerClassName,
          )}
        >
          <div
            className="relative w-full h-full z-10 rounded-[inherit]"
            style={
              {
                transform: "translateZ(30px)",
                // Lets a face lift its own layers with `translate-z-*`.
                transformStyle: "preserve-3d",
                "--glare-opacity": glareOpacity,
              } as React.CSSProperties
            }
          >
            {children}

            {/* Dynamic Theme Color Glare Overlay */}
            <div
              ref={glareRef}
              className={cn(
                "absolute inset-0 z-50 pointer-events-none opacity-0 group-hover:opacity-[var(--glare-opacity)] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[inherit]",
                glareClassName,
              )}
              style={{ background: glareBackground(50, 50) }}
            />
          </div>
        </div>
      </div>
    );
  },
);
TiltedCard.displayName = "TiltedCard";
