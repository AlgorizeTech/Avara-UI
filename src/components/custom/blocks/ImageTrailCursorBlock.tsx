"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import {
  ArrowLayer,
  CursorStage,
  watchPointer,
  RAISED_SHADOW,
  SURFACE_SHADOW,
  type LayerProps,
  type Point,
} from "@/components/custom/ui/cursor-stage";


export interface ImageTrailCursorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Photos spawned in order along the pointer's path. */
  images?: string[];
  /** Pointer travel, in px, between one photo and the next. */
  distance?: number;
  /** Text in the pill that follows the pointer. Empty hides it. */
  label?: string;
}

const defaultImages = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790148864/photo-1511884642898-4c92249e20b6-1790148865110.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
];

/** Photos alive at once. The oldest is reused when the pointer outruns them. */
const POOL = 10;
const SLOTS = Array.from({ length: POOL }, (_, i) => i);

function ImageTrailLayer({
  root,
  images,
  distance,
  label,
}: LayerProps & { images: string[]; distance: number; label: string }) {
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const nodes = slots.current.filter((n): n is HTMLDivElement => !!n);
    if (!host || !nodes.length) return;
    const reduce = prefersReducedMotion();
    const lines: gsap.core.Timeline[] = [];
    let last: Point | null = null;
    let travelled = 0;
    let next = 0;
    let z = 1;
    let inside = false;

    const ctx = gsap.context(() => {
      gsap.set(nodes, { autoAlpha: 0, xPercent: -50, yPercent: -50 });
      const tag = pill.current;
      if (tag) gsap.set(tag, { autoAlpha: 0, filter: "blur(6px)" });
      const tagX = tag && gsap.quickTo(tag, "x", { duration: 0.7, ease: "power3.out" });
      const tagY = tag && gsap.quickTo(tag, "y", { duration: 0.7, ease: "power3.out" });

      const spawn = (pt: Point, dx: number, dy: number) => {
        const i = next % nodes.length;
        const el = nodes[i];
        const img = el.querySelector("img");
        if (img) img.src = images[next % images.length];
        next += 1;
        lines[i]?.kill();
        const len = Math.hypot(dx, dy) || 1;
        const tilt = gsap.utils.clamp(-9, 9, dx * 0.12);
        const tl = gsap.timeline();
        if (reduce) {
          tl.set(el, { x: pt.x, y: pt.y, rotation: 0, scale: 1, filter: "none", zIndex: ++z })
            .to(el, { autoAlpha: 1, duration: 0.2 }, 0)
            .to(el, { autoAlpha: 0, duration: 0.3 }, 0.9);
        } else {
          tl.set(el, {
            x: pt.x,
            y: pt.y,
            rotation: tilt * 1.8,
            scale: 0.6,
            filter: "blur(10px)",
            zIndex: ++z,
          })
            .to(el, { autoAlpha: 1, scale: 1, rotation: tilt, filter: "blur(0px)", duration: 0.45, ease: "power3.out" }, 0)
            .to(el, { x: pt.x + (dx / len) * 34, y: pt.y + (dy / len) * 34, duration: 1.6, ease: "power2.out" }, 0)
            .to(el, { autoAlpha: 0, scale: 0.92, filter: "blur(8px)", duration: 0.5, ease: "power2.in" }, 0.85);
        }
        lines[i] = tl;
      };

      const onMove = (pt: Point) => {
        if (tag && tagX && tagY) {
          if (!inside) {
            gsap.set(tag, { x: pt.x + 18, y: pt.y + 18 });
            gsap.to(tag, { autoAlpha: 1, filter: "blur(0px)", duration: 0.35, ease: "power3.out" });
            inside = true;
          }
          tagX(pt.x + 18);
          tagY(pt.y + 18);
        }
        if (!last) {
          last = pt;
          return;
        }
        const dx = pt.x - last.x;
        const dy = pt.y - last.y;
        travelled += Math.hypot(dx, dy);
        last = pt;
        if (travelled >= distance) {
          travelled = 0;
          spawn(pt, dx, dy);
        }
      };
      const onLeave = () => {
        last = null;
        travelled = 0;
        inside = false;
        if (tag) gsap.to(tag, { autoAlpha: 0, filter: "blur(6px)", duration: 0.3 });
      };

      const stop = watchPointer(host, onMove, onLeave);
      return stop;
    }, host);

    return () => {
      lines.forEach((t) => t.kill());
      ctx.revert();
    };
  }, [root, images, distance]);

  return (
    <>
      {SLOTS.map((i) => (
        <div
          key={i}
          ref={(n) => {
            slots.current[i] = n;
          }}
          aria-hidden
          className={cn(
            "pointer-events-none invisible absolute left-0 top-0 h-44 w-32 overflow-hidden rounded-[1.25rem]",
            RAISED_SHADOW,
          )}
        >
          <img
            src={images[i % images.length]}
            alt=""
            draggable={false}
            className="size-full object-cover"
          />
        </div>
      ))}
      {label ? (
        <div
          ref={pill}
          aria-hidden
          className={cn(
            "pointer-events-none invisible absolute left-0 top-0 z-30 whitespace-nowrap rounded-full bg-background px-3.5 py-1.5 text-xs font-medium text-foreground",
            RAISED_SHADOW,
          )}
        >
          {label}
        </div>
      ) : null}
    </>
  );
}

const COPY = {
  chip: "Image trail",
  title: "Move your pointer",
  note: "Every few steps a photo blurs in, drifts along your heading and fades away.",
};

function DefaultContent() {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);

  return (
    <div ref={ref} data-reveal-root className="pointer-events-none relative z-10 mx-auto max-w-md px-6 text-center">
      <span
        data-reveal
        className={cn("inline-flex rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground", SURFACE_SHADOW)}
      >
        {COPY.chip}
      </span>
      <h3 data-reveal className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {COPY.title}
      </h3>
      <p data-reveal className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {COPY.note}
      </p>
    </div>
  );
}

/**
 * Photos blur in along the pointer's path, drift along its heading and fade away. Soft and blurred in and out, mouse and pen only (touch does nothing
 * here), with plain fades or the system cursor under reduced motion.
 */
export function ImageTrailCursor({
  images = defaultImages,
  distance = 96,
  label = "Explore",
  children,
  className,
  ...props
}: ImageTrailCursorProps) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <CursorStage ref={root} className={className} {...props}>
      {children ?? <DefaultContent />}
      <ImageTrailLayer root={root} images={images.length ? images : defaultImages} distance={distance} label={label} />
      <ArrowLayer root={root} />
    </CursorStage>
  );
}

export default ImageTrailCursor;
