"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { prefersReducedMotion } from "@/lib/animate";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LayoutGridIcon,
  Maximize2Icon,
} from "@/components/custom/ui/animated-icons";
import {
  CHIP,
  FOCUS,
  Filmstrip,
  type ImageViewerImage,
  LIFT,
  Lightbox,
  ROUND_BUTTON,
  SOFT,
  Stage,
  TRAY,
  WELL,
  clamp,
  useImageSwap,
  useIntro,
} from "@/components/custom/ui/image-stage";
import { cn } from "@/lib/utils";

/**
 * - `gallery`  main photo with hover zoom, a sliding-ring thumbnail rail and a lightbox
 * - `lens`     a magnifying glass that follows the cursor over a dimmed photo (circle or square)
 * - `carousel` swipe-first scroll-snap slides with dots (the mobile product-page pattern)
 * - `mosaic`   one large photo and four small ones, "Show all photos" opens the lightbox
 * - `viewer`   an inline zoom and pan stage (wheel, drag, pinch, double-click) over a filmstrip
 */
export type ImageViewerVariant = "gallery" | "lens" | "carousel" | "mosaic" | "viewer";

export type { ImageViewerImage };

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
