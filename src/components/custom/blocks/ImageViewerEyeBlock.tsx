"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { Eye, X } from "lucide-react";
import { FOCUS, LIFT, SOFT, TRAY, WELL } from "@/components/custom/ui/image-stage";
import { cn } from "@/lib/utils";

export interface ImageViewerEyeImage {
  src: string;
  alt?: string;
}

export interface ImageViewerEyeProps {
  /** Photos to display (1 top hero + 1 tall left + 2 stacked right). */
  images: ImageViewerEyeImage[];
  /** Optional handler invoked when the eye button is clicked. */
  onEyeClick?: () => void;
  /** Optional handler invoked when an individual photo tile is clicked. */
  onImageClick?: (index: number) => void;
  className?: string;
}

const MASONRY_ASPECTS = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[16/10]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[3/2]",
] as const;

function altOf(image: ImageViewerEyeImage, index: number, total: number) {
  return image.alt || `Photo ${index + 1} of ${total}`;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * A responsive bento image viewer: 1 wide top photo above a 2-column split
 * (1 tall left photo + 2 stacked right photos) with a circular eye button that
 * opens a centered masonry modal with equal top/bottom spacing where the grid
 * photos fly directly from their bento positions into their masonry slots.
 */
export function ImageViewerEye({
  images,
  onEyeClick,
  onImageClick,
  className,
}: ImageViewerEyeProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const sourceRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sourceRectsRef = useRef<(DOMRect | null)[]>([]);
  const sheetRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const masonryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ghostRefs = useRef<(HTMLDivElement | null)[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getBoundary = useCallback(() => {
    const card = rootRef.current?.closest<HTMLElement>("[data-overlay-boundary]") ?? null;
    return card?.querySelector<HTMLElement>(":scope > [data-overlay-host]") ?? card;
  }, []);

  const handleOpen = useCallback(() => {
    sourceRectsRef.current = sourceRefs.current.map((el) =>
      el ? el.getBoundingClientRect() : null,
    );
    setOpen(true);
    onEyeClick?.();
  }, [onEyeClick]);

  const handleClose = useCallback(() => {
    if (prefersReducedMotion() || !sheetRef.current || !backdropRef.current) {
      setOpen(false);
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => setOpen(false),
    });
    tl.to(
      sheetRef.current,
      { y: 24, opacity: 0, scale: 0.98, duration: 0.22, ease: "power2.in" },
      0,
    ).to(backdropRef.current, { opacity: 0, duration: 0.2, ease: "power2.in" }, 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const contained = Boolean(rootRef.current?.closest("[data-overlay-boundary]"));
    const prevOverflow = document.body.style.overflow;
    if (!contained) {
      document.body.style.overflow = "hidden";
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (!contained) {
        document.body.style.overflow = prevOverflow;
      }
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, handleClose]);

  useLayoutEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus({ preventScroll: true });

    const overlay = overlayRef.current;
    const sheet = sheetRef.current;
    const backdrop = backdropRef.current;
    if (!overlay || !sheet || !backdrop) return;

    if (prefersReducedMotion()) {
      masonryRefs.current.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      ghostRefs.current.forEach((g) => {
        if (g) g.style.display = "none";
      });
      return;
    }

    const boundary = getBoundary();
    const hostScale =
      boundary && boundary.offsetWidth > 0
        ? boundary.getBoundingClientRect().width / boundary.offsetWidth
        : 1;
    const overlayRect = overlay.getBoundingClientRect();

    const ctx = gsap.context(() => {
      // Measure final masonry positions while sheet is at y: 0
      gsap.set(sheet, { y: 0, opacity: 0 });
      const targets = masonryRefs.current.map((el) =>
        el ? el.getBoundingClientRect() : null,
      );

      // Hide source tiles while their images are in flight so there are no duplicates
      sourceRefs.current.forEach((btn) => {
        if (btn) gsap.set(btn, { opacity: 0 });
      });

      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, delay: 0.12, ease: "power2.out" },
      );

      // Reveal the white modal container from slightly below *after* the images fly into place
      gsap.fromTo(
        sheet,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, delay: 0.42, ease: "power3.out", clearProps: "transform" },
      );

      // Fly each bento photo immediately on click from its exact source rect into its final masonry slot
      masonryRefs.current.forEach((el, i) => {
        if (!el) return;
        const from = sourceRectsRef.current[i];
        const to = targets[i];
        const ghost = ghostRefs.current[i];

        if (from && to && ghost) {
          const fromLeft = (from.left - overlayRect.left) / hostScale;
          const fromTop = (from.top - overlayRect.top) / hostScale;
          const fromW = from.width / hostScale;
          const fromH = from.height / hostScale;

          const toLeft = (to.left - overlayRect.left) / hostScale;
          const toTop = (to.top - overlayRect.top) / hostScale;
          const toW = to.width / hostScale;
          const toH = to.height / hostScale;

          gsap.set(el, { opacity: 0 });
          gsap.set(ghost, {
            display: "block",
            left: fromLeft,
            top: fromTop,
            width: fromW,
            height: fromH,
            opacity: 1,
            boxShadow: "0 18px 38px -12px rgba(0, 0, 0, 0.25)",
          });

          gsap.to(ghost, {
            left: toLeft,
            top: toTop,
            width: toW,
            height: toH,
            boxShadow: "0 0px 0px 0px rgba(0, 0, 0, 0)",
            duration: 0.65,
            delay: i * 0.04,
            ease: "expo.inOut",
            onComplete: () => {
              gsap.set(el, { opacity: 1 });
              gsap.set(ghost, { display: "none" });
            },
          });
        } else {
          if (ghost) gsap.set(ghost, { display: "none" });
          gsap.fromTo(
            el,
            { y: 16, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.42,
              delay: 0.48 + Math.min(Math.max(i - 4, 0), 6) * 0.04,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        }
      });
    });

    return () => {
      ctx.revert();
      sourceRefs.current.forEach((btn) => {
        if (btn) gsap.set(btn, { opacity: 1 });
      });
    };
  }, [open, getBoundary]);

  if (!images.length) return null;

  const visible = images.slice(0, 4);
  const n = images.length;
  const hero = visible[0];
  const rest = visible.slice(1);

  const renderTile = (
    image: ImageViewerEyeImage,
    i: number,
    tileClassName: string,
  ) => (
    <button
      key={`${image.src}-${i}`}
      ref={(el) => {
        sourceRefs.current[i] = el;
      }}
      type="button"
      onClick={() => {
        if (onImageClick) {
          onImageClick(i);
        } else {
          handleOpen();
        }
      }}
      aria-label={altOf(image, i, n)}
      className={cn(
        "group/tile relative block w-full cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl",
        WELL,
        FOCUS,
        tileClassName,
      )}
    >
      {/* eslint-disable-next-line @next/next/img-element */}
      <img
        src={image.src}
        alt={altOf(image, i, n)}
        draggable={false}
        className={cn(
          "size-full object-cover transition-transform duration-700 group-hover/tile:scale-105 motion-reduce:transition-none",
          SOFT,
        )}
      />
    </button>
  );

  const eyeButton = (
    <button
      type="button"
      onClick={handleOpen}
      aria-label="View all photos"
      className={cn(
        "absolute bottom-2.5 right-2.5 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-card text-foreground transition-[background-color,transform] duration-500 hover:bg-[#F7F7F6] active:scale-[0.96] sm:bottom-3 sm:right-3 sm:size-10 dark:hover:bg-background/70",
        LIFT,
        SOFT,
        FOCUS,
      )}
    >
      <Eye className="size-4" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );

  const boundary = mounted ? getBoundary() : null;

  const modal =
    open && mounted
      ? createPortal(
          <div
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery"
            className={cn(
              boundary ? "pointer-events-auto absolute" : "fixed",
              "inset-0 z-50 flex items-center justify-center p-4 sm:p-8",
            )}
          >
            {/* Backdrop */}
            <div
              ref={backdropRef}
              onClick={handleClose}
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            />

            {/* Centered modal sheet with equal top and bottom spacing */}
            <div
              ref={sheetRef}
              className="relative z-10 flex h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-background shadow-2xl ring-1 ring-border/60"
            >
              {/* Top bar with right-top close button */}
              <div className="flex shrink-0 items-center justify-between border-b border-border/60 px-4 py-2.5 sm:px-6 sm:py-3.5">
                <span className="text-xs font-medium text-foreground sm:text-sm">
                  {n} {n === 1 ? "photo" : "photos"}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close gallery"
                  className={cn(
                    "flex size-8 cursor-pointer items-center justify-center rounded-full bg-muted/70 text-foreground transition-[background-color,transform] duration-300 hover:bg-muted active:scale-95 sm:size-9",
                    FOCUS,
                  )}
                >
                  <X className="size-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Masonry grid */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-5">
                <div className="columns-2 gap-2.5 space-y-2.5 sm:gap-3.5 sm:space-y-3.5 lg:columns-3">
                  {images.map((image, i) => (
                    <div
                      key={`${image.src}-masonry-${i}`}
                      ref={(el) => {
                        masonryRefs.current[i] = el;
                      }}
                      className={cn(
                        "break-inside-avoid overflow-hidden rounded-xl sm:rounded-2xl",
                        WELL,
                        MASONRY_ASPECTS[i % MASONRY_ASPECTS.length],
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/img-element */}
                      <img
                        src={image.src}
                        alt={altOf(image, i, n)}
                        draggable={false}
                        className="size-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Unclipped FLIP flying clones */}
            {visible.map((image, i) => (
              <div
                key={`ghost-${image.src}-${i}`}
                ref={(el) => {
                  ghostRefs.current[i] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 hidden overflow-hidden rounded-xl shadow-lg sm:rounded-2xl"
              >
                {/* eslint-disable-next-line @next/next/img-element */}
                <img
                  src={image.src}
                  alt=""
                  draggable={false}
                  className="size-full object-cover"
                />
              </div>
            ))}
          </div>,
          boundary ?? document.body,
        )
      : null;

  return (
    <>
      <div ref={rootRef} className={cn("w-full", TRAY, className)}>
        <div className="relative flex flex-col gap-1.5 sm:gap-2">
          {/* Top wide hero image */}
          {renderTile(hero, 0, "aspect-[16/10] sm:aspect-[16/9]")}

          {/* Bottom bento row */}
          {rest.length === 1 && (
            <div className="relative">
              {renderTile(rest[0], 1, "aspect-[16/10]")}
              {eyeButton}
            </div>
          )}

          {rest.length === 2 && (
            <div className="relative grid grid-cols-2 gap-1.5 sm:gap-2">
              {renderTile(rest[0], 1, "aspect-[4/3]")}
              <div className="relative h-full">
                {renderTile(rest[1], 2, "h-full aspect-[4/3]")}
                {eyeButton}
              </div>
            </div>
          )}

          {rest.length >= 3 && (
            <div className="grid grid-cols-2 grid-rows-2 gap-1.5 sm:gap-2">
              {/* Tall left image spanning both right rows */}
              {renderTile(rest[0], 1, "row-span-2 h-full")}
              {/* Top-right image */}
              {renderTile(rest[1], 2, "aspect-[3/2]")}
              {/* Bottom-right image with eye button */}
              <div className="relative h-full">
                {renderTile(rest[2], 3, "h-full aspect-[3/2]")}
                {eyeButton}
              </div>
            </div>
          )}

          {rest.length === 0 && eyeButton}
        </div>
      </div>

      {modal}
    </>
  );
}

export default ImageViewerEye;
