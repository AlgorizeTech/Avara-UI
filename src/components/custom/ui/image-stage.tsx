"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { blurIn, prefersReducedMotion, usePrefersReducedMotion } from "@/lib/animate";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

/**
 * The parts every image-viewer view is built from: a zoomable and pannable photo (Stage), a
 * thumbnail rail with one sliding ring (Filmstrip) and the full-screen zoom lightbox (Lightbox),
 * plus the surface tokens and the intro and photo-swap motion they share. Shared by image-viewer.
 */

export interface ImageViewerImage {
  src: string;
  /** Describes the photo for screen readers. */
  alt?: string;
}

// Surfaces, wells and motion: see DESIGN.md.
export const TRAY =
  "rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const LIFT = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
export const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
export const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const ROUND_BUTTON = cn(
  "grid size-10 shrink-0 place-items-center rounded-full bg-card text-foreground transition-[opacity,background-color,transform] duration-500 hover:bg-[#F7F7F6] active:scale-[0.98] dark:hover:bg-background/70",
  LIFT,
  SOFT,
  FOCUS,
);
export const CHIP = cn(
  "rounded-full bg-card/85 text-xs font-medium tabular-nums text-foreground backdrop-blur-md",
  LIFT,
);
const REVEAL = "cubic-bezier(0.22, 1, 0.36, 1)";
const MAX_SCALE = 5;

export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Plays the first-load sequence: every `[data-intro]` part blurs in, 55 ms apart. */
export function useIntro(ref: React.RefObject<HTMLElement | null>, key: unknown) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    blurIn(Array.from(el.querySelectorAll<HTMLElement>("[data-intro]")), 55, 0, 1.7);
  }, [ref, key]);
}

/** Pulls focus from the old photo into the new one: opacity and blur only, never a move. */
export function useImageSwap(ref: React.RefObject<HTMLElement | null>, src: string) {
  const prev = useRef(src);
  useEffect(() => {
    if (prev.current === src) return;
    prev.current = src;
    if (prefersReducedMotion()) return;
    ref.current?.animate?.(
      [
        { opacity: 0, filter: "blur(8px)" },
        { opacity: 1, filter: "blur(0px)" },
      ],
      { duration: 450, easing: REVEAL },
    );
  }, [ref, src]);
}

/* ------------------------------------------------------------------ */
/* Stage: a zoomable, pannable photo                                   */
/* ------------------------------------------------------------------ */

type Transform = { s: number; x: number; y: number };
const IDENTITY: Transform = { s: 1, x: 0, y: 0 };

function fitTransform(el: HTMLElement | null, s: number, x: number, y: number): Transform {
  if (!el) return { s, x, y };
  const mx = ((s - 1) * el.clientWidth) / 2;
  const my = ((s - 1) * el.clientHeight) / 2;
  return { s, x: clamp(x, -mx, mx), y: clamp(y, -my, my) };
}

export interface StageProps {
  src: string;
  alt: string;
  /** Wheel zooms and a touch drag never scrolls the page. Off keeps the page scrollable (zoom with Ctrl+wheel or the buttons). */
  immersive?: boolean;
  /** A horizontal swipe while not zoomed (touch). */
  onSwipe?: (direction: 1 | -1) => void;
  className?: string;
  children?: React.ReactNode;
}

export function Stage({ src, alt, immersive = false, onSwipe, className, children }: StageProps) {
  const surface = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [t, setT] = useState<Transform>(IDENTITY);
  const tRef = useRef(t);
  tRef.current = t;
  const [busy, setBusy] = useState(false);
  const reduce = usePrefersReducedMotion();
  const points = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ dist: 0, startX: 0, startY: 0 });

  /** Zooms to `next`, keeping the point (px, py) from the centre under the pointer. */
  const zoomAt = useCallback((next: number, px = 0, py = 0) => {
    const cur = tRef.current;
    const s = clamp(next, 1, MAX_SCALE);
    if (s <= 1) return setT(IDENTITY);
    const k = s / cur.s;
    setT(fitTransform(surface.current, s, px - (px - cur.x) * k, py - (py - cur.y) * k));
  }, []);

  useEffect(() => {
    const el = surface.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!immersive && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(
        tRef.current.s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0025)),
        e.clientX - r.left - r.width / 2,
        e.clientY - r.top - r.height / 2,
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [immersive, zoomAt]);

  const prevSrc = useRef(src);
  useEffect(() => {
    if (prevSrc.current === src) return;
    prevSrc.current = src;
    setT(IDENTITY);
  }, [src]);
  useImageSwap(img, src);

  const pinchDistance = () => {
    const [a, b] = Array.from(points.current.values());
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    points.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesture.current.startX = e.clientX;
    gesture.current.startY = e.clientY;
    if (points.current.size === 2) gesture.current.dist = pinchDistance();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const last = points.current.get(e.pointerId);
    if (!last) return;
    points.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const cur = tRef.current;
    if (points.current.size === 2) {
      const d = pinchDistance();
      const r = e.currentTarget.getBoundingClientRect();
      const [a, b] = Array.from(points.current.values());
      if (gesture.current.dist > 0) {
        zoomAt(
          cur.s * (d / gesture.current.dist),
          (a.x + b.x) / 2 - r.left - r.width / 2,
          (a.y + b.y) / 2 - r.top - r.height / 2,
        );
      }
      gesture.current.dist = d;
      setBusy(true);
    } else if (cur.s > 1) {
      setT(fitTransform(surface.current, cur.s, cur.x + e.clientX - last.x, cur.y + e.clientY - last.y));
      setBusy(true);
    }
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!points.current.delete(e.pointerId)) return;
    if (points.current.size < 2) gesture.current.dist = 0;
    if (points.current.size === 0) setBusy(false);
    if (e.type === "pointerup" && e.pointerType !== "mouse" && onSwipe && tRef.current.s === 1) {
      const dx = e.clientX - gesture.current.startX;
      const dy = e.clientY - gesture.current.startY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx < 0 ? 1 : -1);
    }
  };

  const onDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    zoomAt(tRef.current.s > 1 ? 1 : 2.5, e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "+" || e.key === "=") zoomAt(tRef.current.s * 1.5);
    else if (e.key === "-") zoomAt(tRef.current.s / 1.5);
    else if (e.key === "0") setT(IDENTITY);
  };

  const tool = cn(
    "grid h-8 min-w-8 place-items-center rounded-full px-2 text-xs font-medium tabular-nums text-foreground transition-colors duration-500 hover:bg-[#F7F7F6] disabled:opacity-40 disabled:hover:bg-transparent dark:hover:bg-background/70",
    SOFT,
    FOCUS,
  );

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        ref={surface}
        role="group"
        aria-roledescription="zoomable image"
        aria-label={`${alt}. Press plus or minus to zoom, zero to reset.`}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDoubleClick={onDoubleClick}
        onKeyDown={onKeyDown}
        style={{ touchAction: immersive || t.s > 1 ? "none" : "pan-y" }}
        className={cn(
          "absolute inset-0 select-none",
          t.s > 1 ? (busy ? "cursor-grabbing" : "cursor-grab") : "cursor-default",
          FOCUS,
        )}
      >
        <img
          ref={img}
          src={src}
          alt={alt}
          draggable={false}
          className="size-full object-contain will-change-transform"
          style={{
            transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`,
            transition: busy || reduce ? "none" : `transform 500ms ${REVEAL}`,
          }}
        />
      </div>
      {children}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
        <div className={cn(CHIP, "pointer-events-auto flex items-center gap-0.5 p-1")}>
          <button
            type="button"
            className={tool}
            disabled={t.s <= 1}
            onClick={() => zoomAt(t.s / 1.5)}
            aria-label="Zoom out"
          >
            <ZoomOutIcon className="size-4" />
          </button>
          <button
            type="button"
            className={tool}
            disabled={t.s === 1}
            onClick={() => setT(IDENTITY)}
            aria-label="Reset zoom"
          >
            {Math.round(t.s * 100)}%
          </button>
          <button
            type="button"
            className={tool}
            disabled={t.s >= MAX_SCALE}
            onClick={() => zoomAt(Math.max(t.s, 1) * 1.5)}
            aria-label="Zoom in"
          >
            <ZoomInIcon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Filmstrip: thumbnails with one ring that slides to the active one   */
/* ------------------------------------------------------------------ */

export interface FilmstripProps {
  images: ImageViewerImage[];
  index: number;
  onSelect: (index: number) => void;
}

export function Filmstrip({ images, index, onSelect }: FilmstripProps) {
  const rail = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const place = (scroll: boolean) => {
      const b = buttons.current[index];
      const r = rail.current;
      if (!b || !r) return;
      setBox({ left: b.offsetLeft, width: b.offsetWidth });
      if (scroll && r.scrollWidth > r.clientWidth) {
        r.scrollTo({
          left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      }
    };
    place(true);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index, images.length]);

  return (
    <div
      ref={rail}
      className="relative mx-auto flex w-fit max-w-full gap-2 p-1.5 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {box && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-[3px] h-[70px] rounded-[1.1rem] ring-2 ring-foreground transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT,
          )}
          style={{ left: box.left - 3, width: box.width + 6 }}
        />
      )}
      {images.map((image, i) => (
        <button
          key={`${image.src}-${i}`}
          ref={(el) => {
            buttons.current[i] = el;
          }}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Show image ${i + 1} of ${images.length}`}
          aria-current={i === index ? "true" : undefined}
          className={cn(
            "relative size-16 shrink-0 overflow-hidden rounded-xl transition-opacity duration-500",
            WELL,
            SOFT,
            FOCUS,
            i === index ? "opacity-100" : "opacity-60 hover:opacity-100",
          )}
        >
          <img src={image.src} alt="" draggable={false} className="size-full object-cover" />
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */

export interface LightboxProps {
  images: ImageViewerImage[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({ images, index, onIndex, onClose }: LightboxProps) {
  const root = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const n = images.length;
  const image = images[index];

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const el = root.current;
    if (!el?.animate || prefersReducedMotion()) return onClose();
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-out", fill: "forwards" }).onfinish =
      onClose;
  }, [onClose]);

  const go = useCallback((d: 1 | -1) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const el = root.current;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    if (el && !prefersReducedMotion()) {
      el.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
      blurIn(Array.from(el.querySelectorAll<HTMLElement>("[data-intro]")), 55, 60, 1.7);
    }
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && root.current) {
        const items = Array.from(
          root.current.querySelectorAll<HTMLElement>('button:not([disabled]), [tabindex="0"]'),
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, go]);

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => {
        const t = e.target as HTMLElement;
        if (t === e.currentTarget || t.dataset.backdrop) close();
      }}
      className="fixed inset-0 z-50 flex flex-col bg-background/90 backdrop-blur-2xl"
    >
      <div data-intro className="flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-6">
        <span className={cn(CHIP, "px-3 py-1.5")} aria-live="polite">
          {index + 1} / {n}
        </span>
        <button ref={closeButton} type="button" onClick={close} className={ROUND_BUTTON} aria-label="Close">
          <XIcon className="size-5" />
        </button>
      </div>

      <div data-backdrop className="relative min-h-0 flex-1 p-4 sm:px-24 sm:py-6">
        <div data-intro className="size-full">
          <Stage
            src={image.src}
            alt={image.alt ?? `Image ${index + 1} of ${n}`}
            immersive
            onSwipe={n > 1 ? go : undefined}
            className="size-full rounded-[1.25rem]"
          />
        </div>
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className={cn(ROUND_BUTTON, "absolute left-4 top-1/2 hidden -translate-y-1/2 sm:grid")}
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className={cn(ROUND_BUTTON, "absolute right-4 top-1/2 hidden -translate-y-1/2 sm:grid")}
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </>
        )}
      </div>

      <div data-intro className="flex flex-col items-center gap-1 px-4 pb-4 sm:pb-6">
        {n > 1 && <Filmstrip images={images} index={index} onSelect={onIndex} />}
        <p className="hidden text-xs text-muted-foreground sm:block">
          Scroll or pinch to zoom · drag to pan · double-click to toggle · Esc to close
        </p>
      </div>
    </div>,
    document.body,
  );
}
