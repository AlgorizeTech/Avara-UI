"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { blurIn, prefersReducedMotion, usePrefersReducedMotion } from "@/lib/animate";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LayoutGridIcon,
  Maximize2Icon,
  XIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

/**
 * - `gallery`  main photo with hover zoom, a sliding-ring thumbnail rail and a lightbox
 * - `lens`     a magnifying glass that follows the cursor over a dimmed photo (circle or square)
 * - `carousel` swipe-first scroll-snap slides with dots (the mobile product-page pattern)
 * - `mosaic`   one large photo and four small ones, "Show all photos" opens the lightbox
 * - `viewer`   an inline zoom and pan stage (wheel, drag, pinch, double-click) over a filmstrip
 */
export type ImageViewerVariant = "gallery" | "lens" | "carousel" | "mosaic" | "viewer";

export interface ImageViewerImage {
  src: string;
  /** Describes the photo for screen readers. */
  alt?: string;
}

export interface ImageViewerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Layout of the viewer. Default: "gallery" */
  variant?: ImageViewerVariant;
  /** Photos to show, as URLs or `{ src, alt }`. */
  images?: (string | ImageViewerImage)[];
  /** Index of the photo shown first (0-indexed). Default: 0 */
  defaultImage?: number;
  /** Whether a photo opens the full-screen zoom lightbox. Default: true */
  enableLightbox?: boolean;
  /** Magnification of the `lens` variant's glass, 1.5 to 6. Serve photos large enough to stay sharp at it. Default: 2.5 */
  zoomLevel?: number;
  /** Shape of the `lens` variant's glass. Default: "circle" */
  lensShape?: "circle" | "square";
  /** Called whenever the shown photo changes. */
  onImageChange?: (index: number) => void;
  className?: string;
}

const DEFAULT_IMAGES: ImageViewerImage[] = [
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
    alt: "Crimson red running shoe",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
    alt: "Vibrant purple running shoe",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
    alt: "Cobalt blue running shoe",
  },
  {
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
    alt: "Baby pink running shoe",
  },
];

// Surfaces, wells and motion: see DESIGN.md.
const TRAY =
  "rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const LIFT = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ROUND_BUTTON = cn(
  "grid size-10 shrink-0 place-items-center rounded-full bg-card text-foreground transition-[opacity,background-color,transform] duration-500 hover:bg-[#F7F7F6] active:scale-[0.98] dark:hover:bg-background/70",
  LIFT,
  SOFT,
  FOCUS,
);
const CHIP = cn(
  "rounded-full bg-card/85 text-xs font-medium tabular-nums text-foreground backdrop-blur-md",
  LIFT,
);
const REVEAL = "cubic-bezier(0.22, 1, 0.36, 1)";
const MAX_SCALE = 5;

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Plays the first-load sequence: every `[data-intro]` part blurs in, 55 ms apart. */
function useIntro(ref: React.RefObject<HTMLElement | null>, key: unknown) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    blurIn(Array.from(el.querySelectorAll<HTMLElement>("[data-intro]")), 55, 0, 1.7);
  }, [ref, key]);
}

/** Pulls focus from the old photo into the new one: opacity and blur only, never a move. */
function useImageSwap(ref: React.RefObject<HTMLElement | null>, src: string) {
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

interface StageProps {
  src: string;
  alt: string;
  /** Wheel zooms and a touch drag never scrolls the page. Off keeps the page scrollable (zoom with Ctrl+wheel or the buttons). */
  immersive?: boolean;
  /** A horizontal swipe while not zoomed (touch). */
  onSwipe?: (direction: 1 | -1) => void;
  className?: string;
  children?: React.ReactNode;
}

function Stage({ src, alt, immersive = false, onSwipe, className, children }: StageProps) {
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

interface FilmstripProps {
  images: ImageViewerImage[];
  index: number;
  onSelect: (index: number) => void;
}

function Filmstrip({ images, index, onSelect }: FilmstripProps) {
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

interface LightboxProps {
  images: ImageViewerImage[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}

function Lightbox({ images, index, onIndex, onClose }: LightboxProps) {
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

/* ------------------------------------------------------------------ */
/* Variants                                                            */
/* ------------------------------------------------------------------ */

interface VariantProps {
  images: ImageViewerImage[];
  index: number;
  select: (index: number) => void;
  open: (index?: number) => void;
  enableLightbox: boolean;
  zoomLevel: number;
  lensShape: "circle" | "square";
}

const altOf = (image: ImageViewerImage, i: number, n: number) => image.alt ?? `Image ${i + 1} of ${n}`;

function Counter({ index, total, className }: { index: number; total: number; className?: string }) {
  return (
    <span className={cn(CHIP, "px-3 py-1.5", className)}>
      {index + 1} / {total}
    </span>
  );
}

function Gallery({ images, index, select, open, enableLightbox }: VariantProps) {
  const n = images.length;
  const img = useRef<HTMLImageElement>(null);
  const image = images[index];
  useImageSwap(img, image.src);

  const zoom = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = img.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    el.style.transform = "scale(2)";
  };
  const rest = () => {
    if (img.current) img.current.style.transform = "";
  };

  return (
    <>
      <div
        data-intro
        onPointerMove={zoom}
        onPointerLeave={rest}
        className={cn("group relative aspect-[5/4] overflow-hidden rounded-[1.25rem]", WELL)}
      >
        <img
          ref={img}
          src={image.src}
          alt={altOf(image, index, n)}
          draggable={false}
          className={cn(
            "pointer-events-none size-full object-cover transition-transform duration-500 motion-reduce:transition-none",
            SOFT,
          )}
        />
        {enableLightbox && (
          <button
            type="button"
            onClick={() => open()}
            tabIndex={-1}
            aria-hidden
            className="absolute inset-0 cursor-zoom-in"
          />
        )}
        <Counter index={index} total={n} className="absolute bottom-3 left-3" />
        {enableLightbox && (
          <button
            type="button"
            onClick={() => open()}
            aria-label="Full screen"
            className={cn(ROUND_BUTTON, "absolute right-3 top-3")}
          >
            <Maximize2Icon className="size-4" />
          </button>
        )}
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => select((index - 1 + n) % n)}
              aria-label="Previous image"
              className={cn(
                ROUND_BUTTON,
                "absolute left-3 top-1/2 -translate-y-1/2 opacity-0 focus-visible:opacity-100 group-hover:opacity-100",
              )}
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => select((index + 1) % n)}
              aria-label="Next image"
              className={cn(
                ROUND_BUTTON,
                "absolute right-3 top-1/2 -translate-y-1/2 opacity-0 focus-visible:opacity-100 group-hover:opacity-100",
              )}
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </>
        )}
      </div>
      {n > 1 && (
        <div data-intro>
          <Filmstrip images={images} index={index} onSelect={select} />
        </div>
      )}
    </>
  );
}

function Lens({ images, index, select, open, enableLightbox, zoomLevel, lensShape }: VariantProps) {
  const n = images.length;
  const image = images[index];
  const z = clamp(zoomLevel, 1.5, 6);
  const photo = useRef<HTMLImageElement>(null);
  const glass = useRef<HTMLSpanElement>(null);
  const zoomed = useRef<HTMLImageElement>(null);
  const [active, setActive] = useState(false);
  useImageSwap(photo, image.src);

  // The glass follows the pointer and shows the photo magnified under it. It is
  // written straight to style, so tracking the pointer never re-renders. The
  // magnified copy is clamped so the glass never shows past the photo's edge.
  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = glass.current;
    const img = zoomed.current;
    if (e.pointerType !== "mouse" || !g || !img) return;
    const r = e.currentTarget.getBoundingClientRect();
    const d = clamp(r.width * 0.38, 112, 240);
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const zw = r.width * z;
    const zh = r.height * z;
    g.style.width = g.style.height = `${d}px`;
    g.style.transform = `translate(${x - d / 2}px, ${y - d / 2}px)`;
    img.style.width = `${zw}px`;
    img.style.height = `${zh}px`;
    img.style.transform = `translate(${clamp(d / 2 - x * z, d - zw, 0)}px, ${clamp(d / 2 - y * z, d - zh, 0)}px)`;
    setActive(true);
  };

  return (
    <>
      <div
        data-intro
        onPointerMove={track}
        onPointerLeave={() => setActive(false)}
        className={cn(
          "group relative aspect-[5/4] overflow-hidden rounded-[1.25rem]",
          WELL,
          active && "cursor-none",
        )}
      >
        <img
          ref={photo}
          src={image.src}
          alt={altOf(image, index, n)}
          draggable={false}
          className="pointer-events-none size-full object-cover"
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 bg-black/[0.04] transition-opacity duration-500 motion-reduce:transition-none",
            SOFT,
            active ? "opacity-100" : "opacity-0",
          )}
        />
        <span
          ref={glass}
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 top-0 overflow-hidden shadow-[0_18px_40px_-12px_rgb(0_0_0/0.5)] transition-opacity duration-300 motion-reduce:transition-none",
            WELL,
            SOFT,
            lensShape === "square" ? "rounded-[1.25rem]" : "rounded-full",
            active ? "opacity-100" : "opacity-0",
          )}
        >
          <img
            ref={zoomed}
            src={image.src}
            alt=""
            draggable={false}
            className="absolute left-0 top-0 max-w-none object-cover"
          />
        </span>
        {enableLightbox && (
          <button
            type="button"
            onClick={() => open()}
            tabIndex={-1}
            aria-hidden
            className="absolute inset-0 cursor-[inherit]"
          />
        )}
        <Counter index={index} total={n} className="absolute bottom-3 left-3" />
        {enableLightbox && (
          <button
            type="button"
            onClick={() => open()}
            aria-label="Full screen"
            className={cn(ROUND_BUTTON, "absolute right-3 top-3")}
          >
            <Maximize2Icon className="size-4" />
          </button>
        )}
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => select((index - 1 + n) % n)}
              aria-label="Previous image"
              className={cn(
                ROUND_BUTTON,
                "absolute left-3 top-1/2 -translate-y-1/2 opacity-0 focus-visible:opacity-100 group-hover:opacity-100",
              )}
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => select((index + 1) % n)}
              aria-label="Next image"
              className={cn(
                ROUND_BUTTON,
                "absolute right-3 top-1/2 -translate-y-1/2 opacity-0 focus-visible:opacity-100 group-hover:opacity-100",
              )}
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </>
        )}
      </div>
      {n > 1 && (
        <div data-intro>
          <Filmstrip images={images} index={index} onSelect={select} />
        </div>
      )}
    </>
  );
}

function Carousel({ images, index, select, open, enableLightbox }: VariantProps) {
  const n = images.length;
  const track = useRef<HTMLDivElement>(null);
  const programmatic = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const first = useRef(true);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const smooth = !first.current && !prefersReducedMotion();
    first.current = false;
    if (Math.round(el.scrollLeft / el.clientWidth) === index) return;
    programmatic.current = true;
    el.scrollTo({ left: index * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => (programmatic.current = false), smooth ? 700 : 60);
  }, [index]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onScroll = () => {
    const el = track.current;
    if (!el || programmatic.current || !el.clientWidth) return;
    const i = clamp(Math.round(el.scrollLeft / el.clientWidth), 0, n - 1);
    if (i !== index) select(i);
  };

  return (
    <div data-intro className={cn("group relative overflow-hidden rounded-[1.25rem]", WELL)}>
      <div
        ref={track}
        onScroll={onScroll}
        className="flex aspect-[5/4] snap-x snap-mandatory [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <div key={`${image.src}-${i}`} className="size-full shrink-0 basis-full snap-center">
            {enableLightbox ? (
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`Open image ${i + 1} of ${n} full screen`}
                className={cn("block size-full cursor-zoom-in", FOCUS)}
              >
                <img src={image.src} alt={altOf(image, i, n)} draggable={false} className="size-full object-cover" />
              </button>
            ) : (
              <img src={image.src} alt={altOf(image, i, n)} draggable={false} className="size-full object-cover" />
            )}
          </div>
        ))}
      </div>
      <Counter index={index} total={n} className="pointer-events-none absolute left-3 top-3" />
      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => select((index - 1 + n) % n)}
            aria-label="Previous image"
            className={cn(
              ROUND_BUTTON,
              "absolute left-3 top-1/2 hidden -translate-y-1/2 opacity-0 focus-visible:opacity-100 group-hover:opacity-100 sm:grid",
            )}
          >
            <ChevronLeftIcon className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => select((index + 1) % n)}
            aria-label="Next image"
            className={cn(
              ROUND_BUTTON,
              "absolute right-3 top-1/2 hidden -translate-y-1/2 opacity-0 focus-visible:opacity-100 group-hover:opacity-100 sm:grid",
            )}
          >
            <ChevronRightIcon className="size-5" />
          </button>
          <div className={cn(CHIP, "absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center px-1.5")}>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => select(i)}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={cn("grid h-6 place-items-center rounded-full px-[3px]", FOCUS)}
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-[width,background-color] duration-700 motion-reduce:transition-none",
                    SOFT,
                    i === index ? "w-5 bg-foreground" : "w-1.5 bg-foreground/30",
                  )}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** Tile spans for the small photos so the right half always fills the grid. */
const MOSAIC_SPANS: Record<number, string[]> = {
  1: ["col-span-2 row-span-2"],
  2: ["col-span-2", "col-span-2"],
  3: ["", "", "col-span-2"],
  4: ["", "", "", ""],
};

function Mosaic({ images, open, enableLightbox }: VariantProps) {
  const n = images.length;
  const small = images.slice(1, 5);
  const spans = MOSAIC_SPANS[small.length] ?? [];

  const tile = (image: ImageViewerImage, i: number, span: string) => (
    <button
      key={`${image.src}-${i}`}
      data-intro
      type="button"
      disabled={!enableLightbox}
      onClick={() => open(i)}
      aria-label={`Open image ${i + 1} of ${n} full screen`}
      className={cn(
        "group/tile relative min-h-0 overflow-hidden rounded-[1.25rem] enabled:cursor-zoom-in",
        WELL,
        FOCUS,
        span,
      )}
    >
      <img
        src={image.src}
        alt={altOf(image, i, n)}
        draggable={false}
        className={cn(
          "size-full object-cover transition-transform duration-700 group-enabled/tile:group-hover/tile:scale-105 motion-reduce:transition-none",
          SOFT,
        )}
      />
    </button>
  );

  return (
    <div className="relative">
      <div className="grid aspect-[2/1] grid-cols-4 grid-rows-2 gap-2">
        {tile(images[0], 0, small.length ? "col-span-2 row-span-2" : "col-span-4 row-span-2")}
        {small.map((image, i) => tile(image, i + 1, spans[i]))}
      </div>
      {enableLightbox && n > 1 && (
        <button
          type="button"
          onClick={() => open(0)}
          className={cn(
            "absolute bottom-3 right-3 flex h-10 items-center gap-2 rounded-full bg-card px-4 text-sm font-medium text-foreground transition-[background-color,transform] duration-500 hover:bg-[#F7F7F6] active:scale-[0.98] dark:hover:bg-background/70",
            LIFT,
            SOFT,
            FOCUS,
          )}
        >
          <LayoutGridIcon className="size-4" />
          Show all {n} photos
        </button>
      )}
    </div>
  );
}

function Viewer({ images, index, select, open, enableLightbox }: VariantProps) {
  const n = images.length;
  const image = images[index];
  return (
    <>
      <div data-intro>
        <Stage
          src={image.src}
          alt={altOf(image, index, n)}
          onSwipe={n > 1 ? (d) => select((index + d + n) % n) : undefined}
          className={cn("aspect-[5/4] rounded-[1.25rem]", WELL)}
        >
          <Counter index={index} total={n} className="pointer-events-none absolute left-3 top-3" />
          {enableLightbox && (
            <button
              type="button"
              onClick={() => open()}
              aria-label="Full screen"
              className={cn(ROUND_BUTTON, "absolute right-3 top-3")}
            >
              <Maximize2Icon className="size-4" />
            </button>
          )}
        </Stage>
      </div>
      {n > 1 && (
        <div data-intro>
          <Filmstrip images={images} index={index} onSelect={select} />
        </div>
      )}
    </>
  );
}

const VARIANTS = { gallery: Gallery, lens: Lens, carousel: Carousel, mosaic: Mosaic, viewer: Viewer } as const;

export function ImageViewer({
  variant = "gallery",
  images: source = DEFAULT_IMAGES,
  defaultImage = 0,
  enableLightbox = true,
  zoomLevel = 2.5,
  lensShape = "circle",
  onImageChange,
  className,
  ...props
}: ImageViewerProps) {
  const images = useMemo(
    () => source.map((item) => (typeof item === "string" ? { src: item } : item)),
    [source],
  );
  const n = images.length;
  const [current, setCurrent] = useState(defaultImage);
  const [isOpen, setIsOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const index = clamp(current, 0, Math.max(n - 1, 0));

  const select = useCallback(
    (i: number) => {
      setCurrent(i);
      onImageChange?.(i);
    },
    [onImageChange],
  );
  const open = useCallback(
    (i?: number) => {
      if (i !== undefined) select(i);
      setIsOpen(true);
    },
    [select],
  );
  const close = useCallback(() => setIsOpen(false), []);

  useIntro(root, variant);

  if (n === 0) return null;
  const Variant = VARIANTS[variant] ?? Gallery;

  return (
    <div ref={root} className={cn("mx-auto w-full max-w-2xl", className)} {...props}>
      <div className={cn("flex flex-col gap-1", TRAY)}>
        <Variant
          images={images}
          index={index}
          select={select}
          open={open}
          enableLightbox={enableLightbox}
          zoomLevel={zoomLevel}
          lensShape={lensShape}
        />
      </div>
      {isOpen && enableLightbox && (
        <Lightbox images={images} index={index} onIndex={select} onClose={close} />
      )}
    </div>
  );
}

export default ImageViewer;
