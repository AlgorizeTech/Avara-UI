"use client";

import React, { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import { CalendarIcon, CheckIcon, MessageCircleIcon, PaperclipIcon } from "@/components/custom/ui/animated-icons";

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

const TRAY_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const RAISED_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_24px_-10px_rgba(0,0,0,0.28)]";

export type CursorVariant = "image-trail" | "label" | "cursor" | "pixel-trail" | "name-tag" | "magnetic" | "glow-trail";

export interface CursorAnimationProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * `image-trail` leaves photos along the path. `label` swaps the pointer for a
   * pill naming the `data-cursor-label` element under it. `cursor` is a spring-follow
   * dot that inverts what is under it (black on light, white on dark) and scales up over the `data-cursor-grow` element under it. `pixel-trail` strikes a grid of hard squares that fade out in a blur.
   * `name-tag` is a pointer with a lagging name tag. `magnetic` is a dot that opens into a frame around the
   * `data-cursor-magnet` element under it and pulls that element toward the pointer.
   * `glow-trail` drags a tapering comet of soft dots behind the pointer.
   */
  variant?: CursorVariant;
  /** Photos spawned in order along the pointer's path (`image-trail`). */
  images?: string[];
  /** Pointer travel, in px, between one photo and the next (`image-trail`). */
  distance?: number;
  /** Text in the pill that follows the pointer (`image-trail`). Empty hides it. */
  label?: string;
  /** Text on the tag that trails the pointer (`name-tag`). */
  name?: string;
  /** Square cells across the frame (`pixel-trail`). Rows follow the aspect ratio. */
  columns?: number;
}

type Point = { x: number; y: number };
type LayerProps = { root: RefObject<HTMLDivElement | null> };

/** Pointer position inside `root`, ignoring touch. Null for touch input. */
function pointIn(root: HTMLElement, e: PointerEvent): Point | null {
  if (e.pointerType === "touch") return null;
  const rect = root.getBoundingClientRect();
  // The docs preview is CSS-scaled; divide by the scale so positions match.
  const k = rect.width / root.offsetWidth || 1;
  return { x: (e.clientX - rect.left) / k, y: (e.clientY - rect.top) / k };
}

/**
 * Listens on `root` for the pointer. `native` is true while the pointer is over
 * something that sets its own cursor (a link, a field), so a custom cursor can
 * step aside and let the system one show.
 */
function watchPointer(
  root: HTMLElement,
  onMove: (pt: Point, target: Element, native: boolean) => void,
  onLeave: () => void,
  onPress?: (down: boolean) => void,
) {
  const move = (e: PointerEvent) => {
    const pt = pointIn(root, e);
    const target = e.target instanceof Element ? e.target : root;
    if (pt) onMove(pt, target, getComputedStyle(target).cursor !== "none");
  };
  const down = () => onPress?.(true);
  const up = () => onPress?.(false);
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("pointerdown", down);
  root.addEventListener("pointerup", up);
  return () => {
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", onLeave);
    root.removeEventListener("pointerdown", down);
    root.removeEventListener("pointerup", up);
  };
}

/** A soft pointer arrow. The tip sits on the layer's origin. */
function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-4 -4 86 100"
      width="22"
      height="26"
      aria-hidden
      className={cn("block drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]", className)}
      style={{ marginLeft: -1, marginTop: -1 }}
    >
      <path
        d="M0 0L25 92L38 58L78 48Z"
        className="fill-black stroke-white dark:fill-white dark:stroke-neutral-300"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Cursor effects for a region. Every one is soft and blurred in and out, reads
 * mouse and pen only (touch does nothing here) and falls back to plain fades,
 * or to the system cursor, under reduced motion.
 */
export function CursorAnimation({
  variant = "image-trail",
  images = defaultImages,
  distance = 96,
  label = "Explore",
  name = "Maya",
  columns = 20,
  children,
  className,
  ...props
}: CursorAnimationProps) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={root}
      className={cn(
        "relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:min-h-[520px]",
        variant === "pixel-trail" && "[container-type:inline-size]",
        TRAY_SHADOW,
        className,
      )}
      {...props}
    >
      {variant === "pixel-trail" && <PixelLayer root={root} columns={columns} />}
      {children ?? <DefaultContent variant={variant} />}
      {variant === "image-trail" && (
        <ImageTrailLayer root={root} images={images.length ? images : defaultImages} distance={distance} label={label} />
      )}
      {(variant === "image-trail" || variant === "pixel-trail") && <ArrowLayer root={root} />}
      {variant === "label" && <LabelLayer root={root} />}
      {variant === "cursor" && <DiscLayer root={root} />}
      {variant === "name-tag" && <NameTagLayer root={root} name={name} />}
      {variant === "magnetic" && <MagnetLayer root={root} />}
      {variant === "glow-trail" && <GlowTrailLayer root={root} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* image-trail                                                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/* arrow: the pointer arrow that replaces the system cursor in the trail variants */
/* -------------------------------------------------------------------------- */

function ArrowLayer({ root }: LayerProps) {
  const arrow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const a = arrow.current;
    if (!host || !a || prefersReducedMotion()) return;
    host.style.cursor = "none";

    gsap.set(a, { autoAlpha: 0 });
    const stop = watchPointer(
      host,
      (pt, _target, native) => {
        gsap.set(a, { x: pt.x, y: pt.y });
        gsap.to(a, { autoAlpha: native ? 0 : 1, duration: 0.2, overwrite: "auto" });
      },
      () => {
        gsap.to(a, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
      },
    );

    return () => {
      stop();
      gsap.killTweensOf(a);
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={arrow} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-40">
      <Arrow />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* label: a soft pointer that opens into a pill over `data-cursor-label`       */
/* -------------------------------------------------------------------------- */

function LabelLayer({ root }: LayerProps) {
  const layer = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const el = layer.current;
    const a = arrow.current;
    const p = pill.current;
    if (!host || !el || !a || !p || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let mode: "" | "arrow" | "pill" = "";
    const ctx = gsap.context(() => {
      gsap.set(el, { autoAlpha: 0 });
      gsap.set(a, { transformOrigin: "0% 0%" });
      gsap.set(p, { autoAlpha: 0, scale: 0.6, filter: "blur(8px)", transformOrigin: "0% 0%" });
      const x = gsap.quickTo(el, "x", { duration: 0.32, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.32, ease: "power3.out" });

      const show = (next: typeof mode, at?: Point) => {
        if (next === mode) return;
        if (!mode && next && at) gsap.set(el, { x: at.x, y: at.y });
        mode = next;
        gsap.to(el, { autoAlpha: next ? 1 : 0, duration: 0.25, overwrite: "auto" });
        gsap.to(a, {
          autoAlpha: next === "arrow" ? 1 : 0,
          scale: next === "arrow" ? 1 : 0.6,
          filter: next === "arrow" ? "blur(0px)" : "blur(6px)",
          duration: 0.35,
          ease: "power3.out",
        });
        gsap.to(p, {
          autoAlpha: next === "pill" ? 1 : 0,
          scale: next === "pill" ? 1 : 0.6,
          filter: next === "pill" ? "blur(0px)" : "blur(8px)",
          duration: 0.4,
          ease: "power3.out",
        });
      };

      const stop = watchPointer(
        host,
        (pt, target, native) => {
          if (native) return show("");
          const t = target.closest<HTMLElement>("[data-cursor-label]");
          if (t) {
            const text = t.dataset.cursorLabel ?? "";
            if (p.textContent !== text) p.textContent = text;
          }
          show(t ? "pill" : "arrow", pt);
          x(pt.x);
          y(pt.y);
        },
        () => show(""),
        (down) => gsap.to(mode === "pill" ? p : a, { scale: down ? 0.9 : 1, duration: 0.2, ease: "power3.out" }),
      );
      return stop;
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-30">
      <div ref={arrow}>
        <Arrow />
      </div>
      <div
        ref={pill}
        className={cn(
          "invisible absolute left-3 top-3 w-max whitespace-nowrap rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background",
          RAISED_SHADOW,
        )}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* cursor: a white dot that inverts what is under it, and scales up over `data-cursor-grow` */
/* -------------------------------------------------------------------------- */

/** The follow spring: slightly underdamped, so the dot settles with a soft overshoot. */
const SPRING = { stiffness: 250, damping: 25 };
const GROW = 6;

function DiscLayer({ root }: LayerProps) {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const c = dot.current;
    if (!host || !c || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let seen = false;
    let big = false;
    const goal = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    const ctx = gsap.context(() => {
      gsap.set(c, { autoAlpha: 0, xPercent: -50, yPercent: -50 });
      const setX = gsap.quickSetter(c, "x", "px");
      const setY = gsap.quickSetter(c, "y", "px");

      const tick = () => {
        const dt = Math.min(gsap.ticker.deltaRatio(60) / 60, 0.032);
        for (const axis of ["x", "y"] as const) {
          vel[axis] += (SPRING.stiffness * (goal[axis] - pos[axis]) - SPRING.damping * vel[axis]) * dt;
          pos[axis] += vel[axis] * dt;
        }
        setX(pos.x);
        setY(pos.y);
      };
      gsap.ticker.add(tick);

      const grow = (on: boolean) => {
        if (on === big) return;
        big = on;
        gsap.to(c, { scale: on ? GROW : 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      };

      const stop = watchPointer(
        host,
        (pt, target, native) => {
          if (native) {
            gsap.to(c, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
            seen = false;
            return;
          }
          goal.x = pt.x;
          goal.y = pt.y;
          if (!seen) {
            pos.x = pt.x;
            pos.y = pt.y;
            vel.x = vel.y = 0;
            gsap.to(c, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
            seen = true;
          }
          grow(!!target.closest("[data-cursor-grow]"));
        },
        () => {
          gsap.to(c, { autoAlpha: 0, duration: 0.3, overwrite: "auto" });
          seen = false;
          grow(false);
        },
      );
      return () => {
        stop();
        gsap.ticker.remove(tick);
      };
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none invisible absolute left-0 top-0 z-30 size-5 rounded-full bg-white mix-blend-difference"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* name-tag: a pointer with a tag that trails a beat behind                    */
/* -------------------------------------------------------------------------- */

function NameTagLayer({ root, name }: LayerProps & { name: string }) {
  const arrow = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const a = arrow.current;
    const t = tag.current;
    if (!host || !a || !t || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let seen = false;
    const ctx = gsap.context(() => {
      gsap.set([a, t], { autoAlpha: 0 });
      gsap.set(t, { filter: "blur(8px)", scale: 0.7, transformOrigin: "0% 0%" });
      const ax = gsap.quickTo(a, "x", { duration: 0.14, ease: "power3.out" });
      const ay = gsap.quickTo(a, "y", { duration: 0.14, ease: "power3.out" });
      const tx = gsap.quickTo(t, "x", { duration: 0.6, ease: "power3.out" });
      const ty = gsap.quickTo(t, "y", { duration: 0.6, ease: "power3.out" });

      const hide = () => {
        seen = false;
        gsap.to(a, { autoAlpha: 0, duration: 0.25, overwrite: "auto" });
        gsap.to(t, { autoAlpha: 0, scale: 0.7, filter: "blur(8px)", duration: 0.3, overwrite: "auto" });
      };

      const stop = watchPointer(
        host,
        (pt, _target, native) => {
          if (native) return hide();
          if (!seen) {
            gsap.set(a, { x: pt.x, y: pt.y });
            gsap.set(t, { x: pt.x + 14, y: pt.y + 20 });
            gsap.to(a, { autoAlpha: 1, duration: 0.25, overwrite: "auto" });
            gsap.to(t, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.5, ease: "power3.out", overwrite: "auto" });
            seen = true;
          }
          ax(pt.x);
          ay(pt.y);
          tx(pt.x + 14);
          ty(pt.y + 20);
        },
        hide,
        (down) => gsap.to(a, { scale: down ? 0.88 : 1, transformOrigin: "0% 0%", duration: 0.2, ease: "power3.out" }),
      );
      return stop;
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <>
      <div ref={arrow} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-30">
        <Arrow />
      </div>
      <div
        ref={tag}
        aria-hidden
        className={cn(
          "pointer-events-none invisible absolute left-0 top-0 z-30 whitespace-nowrap rounded-full rounded-tl-[4px] bg-primary px-3 py-1 text-xs font-medium text-primary-foreground",
          RAISED_SHADOW,
        )}
      >
        {name}
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* pixel-trail: squares that strike under the pointer and dissolve behind it   */
/* -------------------------------------------------------------------------- */

/** Past this many live cells the grid coarsens (fewer columns). */
const MAX_CELLS = 4200;
/** Seconds a struck cell holds at full brightness, then seconds it takes to fade out. */
const HOLD = 0.3;
const FADE = 0.45;

function PixelLayer({ root, columns }: LayerProps & { columns: number }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const g = grid.current;
    if (!host || !g) return;
    const reduce = prefersReducedMotion();
    let cells: HTMLElement[] = [];
    let cols = 1;
    let rows = 1;
    let size = 1;
    let last: Point | null = null;

    const build = () => {
      const w = host.offsetWidth;
      const h = host.offsetHeight;
      if (!w || !h) return;
      cols = Math.max(1, Math.round(columns));
      while (cols > 1 && cols * Math.ceil(h / (w / cols)) > MAX_CELLS) cols--;
      size = w / cols;
      rows = Math.ceil(h / size);
      gsap.killTweensOf(cells);
      g.replaceChildren();
      g.style.gridTemplateColumns = `repeat(${cols}, ${size}px)`;
      g.style.gridAutoRows = `${size}px`;
      cells = Array.from({ length: cols * rows }, () => {
        const cell = document.createElement("span");
        cell.className = "bg-primary opacity-0";
        g.appendChild(cell);
        return cell;
      });
    };

    // Only the cell under the pointer lights: it snaps to full colour, holds, then
    // fades behind the pointer, blurring as it goes.
    const strike = (px: number, py: number) => {
      const c = Math.floor(px / size);
      const r = Math.floor(py / size);
      if (r < 0 || c < 0 || r >= rows || c >= cols) return;
      gsap.fromTo(
        cells[r * cols + c],
        { opacity: 1, filter: "blur(0px)" },
        {
          opacity: 0,
          filter: reduce ? "blur(0px)" : "blur(8px)",
          delay: HOLD,
          duration: FADE,
          ease: "power2.out",
          overwrite: true,
        },
      );
    };

    build();
    const resize = new ResizeObserver(build);
    resize.observe(host);

    const stop = watchPointer(
      host,
      (pt) => {
        const from = last ?? pt;
        const steps = Math.max(1, Math.ceil(Math.hypot(pt.x - from.x, pt.y - from.y) / (size / 2)));
        for (let i = 1; i <= steps; i++) {
          strike(from.x + ((pt.x - from.x) * i) / steps, from.y + ((pt.y - from.y) * i) / steps);
        }
        last = pt;
      },
      () => {
        last = null;
      },
    );

    return () => {
      stop();
      resize.disconnect();
      gsap.killTweensOf(cells);
      g.replaceChildren();
    };
  }, [root, columns]);

  return <div ref={grid} aria-hidden className="pointer-events-none absolute inset-0 z-0 grid content-start" />;
}

/* -------------------------------------------------------------------------- */
/* shared: eased follow that runs only while the pointer is in the region      */
/* -------------------------------------------------------------------------- */

/** Frame-rate independent ease factor: `base` per 60 fps frame. */
const ease = (base: number) => 1 - Math.pow(1 - base, gsap.ticker.deltaRatio(60));

/* -------------------------------------------------------------------------- */
/* magnetic: a dot that opens into a frame around `data-cursor-magnet`          */
/* -------------------------------------------------------------------------- */

const IDLE = 16;
const PULL = 0.3;

function MagnetLayer({ root }: LayerProps) {
  const ring = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = root.current;
    const r = ring.current;
    const f = fill.current;
    if (!host || !r || !f || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let seen = false;
    let held: HTMLElement | null = null;
    const ctx = gsap.context(() => {
      gsap.set(r, { autoAlpha: 0, xPercent: -50, yPercent: -50, width: IDLE, height: IDLE, borderRadius: IDLE });
      const x = gsap.quickTo(r, "x", { duration: 0.4, ease: "power3.out" });
      const y = gsap.quickTo(r, "y", { duration: 0.4, ease: "power3.out" });

      const release = () => {
        if (!held) return;
        gsap.to(held, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
        held = null;
        gsap.to(r, { width: IDLE, height: IDLE, borderRadius: IDLE, duration: 0.5, ease: "power3.out", overwrite: "auto" });
        gsap.to(f, { opacity: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      };

      const hide = () => {
        seen = false;
        release();
        gsap.to(r, { autoAlpha: 0, duration: 0.3, overwrite: "auto" });
      };

      const stop = watchPointer(
        host,
        (pt, target, native) => {
          if (native) return hide();
          if (!seen) {
            gsap.set(r, { x: pt.x, y: pt.y });
            gsap.to(r, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
            seen = true;
          }
          const m = target.closest<HTMLElement>("[data-cursor-magnet]");
          if (m) {
            const hr = host.getBoundingClientRect();
            const k = hr.width / host.offsetWidth || 1;
            const box = m.getBoundingClientRect();
            const nudge = { x: Number(gsap.getProperty(m, "x")) || 0, y: Number(gsap.getProperty(m, "y")) || 0 };
            // Centre and size at rest, in the region's own (unscaled) pixels.
            const cx = (box.left + box.width / 2 - hr.left) / k - nudge.x;
            const cy = (box.top + box.height / 2 - hr.top) / k - nudge.y;
            if (m !== held) {
              if (held) gsap.to(held, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
              held = m;
              const w = box.width / k + 16;
              const h = box.height / k + 12;
              gsap.to(r, { width: w, height: h, borderRadius: Math.min(h / 2, 26), duration: 0.5, ease: "power3.out", overwrite: "auto" });
              gsap.to(f, { opacity: 0.16, duration: 0.4, ease: "power3.out", overwrite: "auto" });
            }
            x(cx);
            y(cy);
            gsap.to(m, { x: (pt.x - cx) * PULL, y: (pt.y - cy) * PULL, duration: 0.5, ease: "power3.out", overwrite: "auto" });
          } else {
            release();
            x(pt.x);
            y(pt.y);
          }
        },
        hide,
        (down) => gsap.to(r, { scale: down ? 0.92 : 1, duration: 0.2, ease: "power3.out" }),
      );
      return stop;
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={ring} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-30">
      <span ref={fill} className="absolute inset-0 rounded-[inherit] bg-primary" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* glow-trail: a comet of soft dots, each following the one before it          */
/* -------------------------------------------------------------------------- */

const COMET = Array.from({ length: 14 }, (_, i) => i);

function GlowTrailLayer({ root }: LayerProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const host = root.current;
    const w = wrap.current;
    const nodes = dots.current.filter((n): n is HTMLSpanElement => !!n);
    if (!host || !w || !nodes.length || prefersReducedMotion()) return;
    host.style.cursor = "none";

    const goal: Point = { x: 0, y: 0 };
    const chain = nodes.map(() => ({ x: 0, y: 0 }));
    let seen = false;
    let running = false;

    const tick = () => {
      chain.forEach((p, i) => {
        const from = i === 0 ? goal : chain[i - 1];
        const k = ease(i === 0 ? 0.5 : 0.42);
        p.x += (from.x - p.x) * k;
        p.y += (from.y - p.y) * k;
        nodes[i].style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      });
    };
    const wake = () => {
      if (running) return;
      running = true;
      gsap.ticker.add(tick);
    };
    const sleep = () => {
      running = false;
      gsap.ticker.remove(tick);
    };

    gsap.set(w, { autoAlpha: 0 });
    const hide = () => {
      seen = false;
      gsap.to(w, { autoAlpha: 0, duration: 0.4, overwrite: "auto", onComplete: sleep });
    };
    const stop = watchPointer(
      host,
      (pt, _target, native) => {
        if (native) return hide();
        goal.x = pt.x;
        goal.y = pt.y;
        if (!seen) {
          chain.forEach((p) => {
            p.x = pt.x;
            p.y = pt.y;
          });
          seen = true;
          wake();
          gsap.to(w, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
        }
      },
      hide,
    );

    return () => {
      stop();
      sleep();
      gsap.killTweensOf(w);
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none invisible absolute inset-0 z-30">
      {COMET.map((i) => {
        const t = i / (COMET.length - 1);
        const size = 22 - t * 16;
        return (
          <span
            key={i}
            ref={(n) => {
              dots.current[i] = n;
            }}
            className="absolute left-0 top-0 rounded-full bg-primary"
            style={{
              width: size,
              height: size,
              opacity: 0.95 - t * 0.8,
              filter: `blur(${(t * 2.5).toFixed(2)}px)`,
              zIndex: COMET.length - i,
            }}
          />
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* default content, one set per variant so `<CursorAnimation variant=… />`    */
/* looks like the docs preview with no children                               */
/* -------------------------------------------------------------------------- */

const COPY = {
  "image-trail": {
    chip: "Image trail",
    title: "Move your pointer",
    note: "Every few steps a photo blurs in, drifts along your heading and fades away.",
  },
  "glow-trail": {
    chip: "Glow trail",
    title: "Leave a comet behind",
    note: "Soft dots chase the pointer, each one a beat behind the last, and fade to nothing.",
  },
} as const;

const MAGNETS = ["Work", "About", "Journal", "Contact"];

const TEAM = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
];

const TASKS = [
  { title: "Logo lockups", meta: "Done", done: true, icon: CheckIcon },
  { title: "Colour and type system", meta: "3 files", done: true, icon: PaperclipIcon },
  { title: "Homepage hero concepts", meta: "4 notes", done: false, icon: MessageCircleIcon },
];

const LABELLED = [
  { src: defaultImages[0], label: "View project" },
  { src: defaultImages[2], label: "Play reel" },
  { src: defaultImages[4], label: "Read story" },
];

function DefaultContent({ variant }: { variant: CursorVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);

  if (variant === "label") {
    return (
      <div ref={ref} data-reveal-root className="relative z-10 grid w-full max-w-6xl grid-cols-3 gap-4 p-6">
        {LABELLED.map((item) => (
          <div
            key={item.label}
            data-reveal
            data-cursor-label={item.label}
            className={cn("h-56 overflow-hidden rounded-[1.25rem]", SURFACE_SHADOW)}
          >
            <img src={item.src} alt="" draggable={false} className="size-full object-cover" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "cursor") {
    return (
      <div ref={ref} data-reveal-root className="relative z-10 mx-auto max-w-4xl px-6 py-12 text-center">
        <h3
          data-reveal
          data-cursor-grow
          className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
        >
          Design the future with thoughtful interfaces and delightful experiences using Avara UI.

        </h3>
      </div>
    );
  }

  if (variant === "magnetic") {
    return (
      <div ref={ref} data-reveal-root className="relative z-10 mx-auto max-w-xl px-6 text-center">
        <h3 data-reveal className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Hover a link, it leans in
        </h3>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {MAGNETS.map((item) => (
            <span
              key={item}
              data-reveal
              data-cursor-magnet
              className="inline-flex h-11 items-center rounded-full bg-[#F7F7F6] px-6 text-sm font-medium text-foreground dark:bg-background/50"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "name-tag") {
    return (
      <div ref={ref} data-reveal-root className="pointer-events-none relative z-10 w-full max-w-lg p-6">
        <div data-reveal className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-base font-semibold tracking-tight text-foreground">Brand refresh</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarIcon animated={false} className="size-3.5" />
              Due Friday · 6 of 9 done
            </p>
          </div>
          <div className="flex shrink-0 -space-x-2">
            {TEAM.map((src) => (
              <img key={src} src={src} alt="" draggable={false} className="size-9 rounded-full object-cover ring-2 ring-card" />
            ))}
            <span className="grid size-9 place-items-center rounded-full bg-[#F7F7F6] text-xs font-medium text-muted-foreground ring-2 ring-card dark:bg-background/50">
              +2
            </span>
          </div>
        </div>

        <div data-reveal className="mt-5 rounded-[1.25rem] bg-[#F7F7F6] p-4 dark:bg-background/50">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground">Progress</span>
            <span className="text-muted-foreground">67%</span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full w-[67%] rounded-full bg-primary" />
          </div>
        </div>

        <ul className="mt-3 space-y-1.5">
          {TASKS.map((task) => (
            <li
              key={task.title}
              data-reveal
              className="flex items-center gap-3 rounded-2xl bg-[#F7F7F6] px-3 py-2.5 dark:bg-background/50"
            >
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full",
                  task.done ? "bg-primary text-primary-foreground" : "bg-foreground/10",
                )}
              >
                {task.done && <CheckIcon animated={false} className="size-3" />}
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 truncate text-sm font-medium",
                  task.done ? "text-muted-foreground line-through decoration-muted-foreground/40" : "text-foreground",
                )}
              >
                {task.title}
              </span>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-card px-2 py-0.5 text-xs text-muted-foreground">
                <task.icon animated={false} className="size-3" />
                {task.meta}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (variant === "pixel-trail") {
    return (
      <p className="pointer-events-none relative z-10 max-w-[90%] text-center text-[6.333cqw] font-bold uppercase leading-[1.1] text-foreground">
        Watch the pixels come alive
      </p>
    );
  }

  const copy = COPY[variant];
  return (
    <div ref={ref} data-reveal-root className="pointer-events-none relative z-10 mx-auto max-w-md px-6 text-center">
      <span
        data-reveal
        className={cn("inline-flex rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground", SURFACE_SHADOW)}
      >
        {copy.chip}
      </span>
      <h3 data-reveal className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {copy.title}
      </h3>
      <p data-reveal className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {copy.note}
      </p>
    </div>
  );
}
