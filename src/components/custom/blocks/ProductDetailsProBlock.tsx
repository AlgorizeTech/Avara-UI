"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { cn } from "@/lib/utils";
import { blurIn, useActivePill, useBlurReveal } from "@/lib/animate";
import {
  BanknoteIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  FlameIcon,
  ChevronDownIcon,
  HeartIcon,
  LayersIcon,
  MinusIcon,
  PackageIcon,
  PlusIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparklesIcon,
  StarIcon,
  TruckIcon,
  XIcon,
  ZoomInIcon,
} from "@/components/custom/ui/animated-icons";

export type ProductDetailsProVariant =
  | "color-sync-gallery"
  | "modern-split-gallery"
  | "floating-card-glass"
  | "bento-editorial-showcase";

export interface ProductProColor {
  name: string;
  /** A Tailwind background class for the swatch, e.g. `bg-[#BC2433]`. */
  class: string;
  /** The photo for this colour. Falls back to `images[index]`. */
  image?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
  hint?: string;
}

export interface ProductReview {
  author: string;
  title: string;
  body: string;
  date: string;
  rating?: number;
}

export interface ProductBundleItem {
  name: string;
  price: string;
  note?: string;
}

export interface ProductRelated {
  name: string;
  price: string;
  image: string;
  rating?: number;
}

export interface ProductQuestion {
  question: string;
  answer: string;
}

export interface ProductAddToBag {
  color: string;
  size: string;
  quantity: number;
  paymentMethod: "cod" | "online";
  total: string;
}

export interface ProductDetailsProProps {
  variant?: ProductDetailsProVariant;
  /** `color-sync-gallery` only: zoom inside the frame, or in a window beside it. */
  zoomMode?: "inner" | "side";
  title?: string;
  price?: string;
  originalPrice?: string;
  description?: string;
  badge?: string;
  rating?: number;
  reviewsCount?: number;
  images?: string[];
  colors?: ProductProColor[];
  sizes?: string[];
  /** Sizes shown crossed out and not selectable. */
  soldOutSizes?: string[];
  /** Units left. Under 10 shows the urgency bar. */
  stock?: number;
  specs?: ProductSpec[];
  reviews?: ProductReview[];
  /** Share of 5, 4, 3, 2 and 1 star reviews, in percent. */
  breakdown?: number[];
  /** `modern-split-gallery` only: add-ons for the "bought together" offer. */
  bundle?: ProductBundleItem[];
  /** `modern-split-gallery` only: the "you may also like" row. */
  related?: ProductRelated[];
  /** `modern-split-gallery` only: customer questions and answers. */
  questions?: ProductQuestion[];
  onAddToBag?: (item: ProductAddToBag) => void;
  className?: string;
}

const DEFAULT_IMAGES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
];

const DEFAULT_COLORS: ProductProColor[] = [
  { name: "Crimson Red", class: "bg-[#BC2433]", image: DEFAULT_IMAGES[0] },
  { name: "Vibrant Purple", class: "bg-[#4A2C81]", image: DEFAULT_IMAGES[1] },
  { name: "Cobalt Blue", class: "bg-[#0A53B8]", image: DEFAULT_IMAGES[2] },
  { name: "Baby Pink", class: "bg-[#E4ADB2]", image: DEFAULT_IMAGES[3] },
];

const DEFAULT_SIZES = ["US 8", "US 9", "US 10", "US 11", "US 12"];

const DEFAULT_SPECS: ProductSpec[] = [
  { label: "Upper", value: "Breathable Flyknit Mesh", hint: "Material construction" },
  { label: "Midsole", value: "Max Air 270 Foam", hint: "Cushioning tech" },
  { label: "Outsole", value: "Durable Rubber Tread", hint: "Traction surface" },
  { label: "Weight", value: "310 g (US 10)", hint: "Standard mass" },
];

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    author: "Marcus L.",
    title: "Best running shoes I have owned",
    body: "The air cushioning makes walking all day effortless. The Flyknit upper feels breathable and lightweight.",
    date: "2 days ago",
    rating: 5,
  },
  {
    author: "Sarah K.",
    title: "True to size and premium quality",
    body: "Super fast shipping, and they fit perfectly out of the box. The colourway looks even better in real life.",
    date: "1 week ago",
    rating: 5,
  },
];

const DEFAULT_BREAKDOWN = [88, 9, 2, 1, 0];

const DEFAULT_BUNDLE: ProductBundleItem[] = [
  { name: "Pulse Performance Socks, 3 pack", price: "$18.00", note: "Cushioned crew, moisture wicking" },
  { name: "Air Cushion Insoles", price: "$24.00", note: "All-day arch support" },
];

const DEFAULT_RELATED: ProductRelated[] = [
  { name: "Air Max Pulse Mid", price: "$169.99", image: DEFAULT_IMAGES[2], rating: 4.8 },
  { name: "Air Max Pulse Trail", price: "$199.99", image: DEFAULT_IMAGES[1], rating: 4.7 },
  { name: "Air Max Pulse Low", price: "$149.99", image: DEFAULT_IMAGES[3], rating: 4.9 },
  { name: "Air Max Pulse Runner", price: "$179.99", image: DEFAULT_IMAGES[0], rating: 4.6 },
];

const DEFAULT_QUESTIONS: ProductQuestion[] = [
  { question: "Do they run true to size?", answer: "Yes. Most buyers keep their usual size. If you are between sizes or have wide feet, go up half a size." },
  { question: "Can I wash them in a machine?", answer: "We suggest a gentle hand wash with mild soap, then air drying away from direct heat to keep the Flyknit shape." },
  { question: "How long does a return take?", answer: "Start a return within 30 days. Once the pair reaches us, your refund or exchange is processed in 2 business days." },
];

/* Surfaces and wells from DESIGN.md. Nothing here is outlined: shadow and tone separate things. */
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const LABEL = "text-[11px] sm:text-xs font-medium text-muted-foreground";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function money(value: string) {
  const n = parseFloat(value.replace(/[^0-9.]/g, ""));
  const prefix = (value.match(/^[^\d]*/)?.[0] ?? "").trim();
  const format = (amount: number) =>
    `${prefix}${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return { n: Number.isFinite(n) ? n : 0, format };
}

/** Five stars, filled up to the rounded rating. */
function Stars({ className, rating }: { className?: string; rating: number }) {
  return (
    <span className="flex shrink-0 text-amber-400" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} animated={false} className={cn(className, i < Math.round(rating) && "fill-amber-400")} />
      ))}
    </span>
  );
}

/** A value that blurs in again whenever `k` changes, never on first paint. */
function Swap({ k, children, className }: { k: unknown; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (ref.current) blurIn([ref.current], 0, 0, 1.5);
  }, [k]);
  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}

export function ProductDetailsPro({
  variant = "color-sync-gallery",
  zoomMode = "inner",
  title = "Nike Air Max Pulse 2026",
  price = "$189.99",
  originalPrice = "$240.00",
  description = "Engineered with reactive Air Cushioning and breathable Flyknit upper for high-performance city workouts and daily street style.",
  badge = "Special Edition",
  rating = 4.9,
  reviewsCount = 284,
  images = DEFAULT_IMAGES,
  colors = DEFAULT_COLORS,
  sizes = DEFAULT_SIZES,
  soldOutSizes = ["US 12"],
  stock = 4,
  specs = DEFAULT_SPECS,
  reviews = DEFAULT_REVIEWS,
  breakdown = DEFAULT_BREAKDOWN,
  bundle = DEFAULT_BUNDLE,
  related = DEFAULT_RELATED,
  questions = DEFAULT_QUESTIONS,
  onAddToBag,
  className,
}: ProductDetailsProProps) {
  const firstSize = sizes.find((s) => !soldOutSizes.includes(s)) ?? sizes[0] ?? "";
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(sizes.includes("US 10") && !soldOutSizes.includes("US 10") ? "US 10" : firstSize);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [payment, setPayment] = useState<"cod" | "online">("cod");
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(true);
  const [eta, setEta] = useState("3 to 5 business days");
  const [barReady, setBarReady] = useState(false);
  const [bundleOff, setBundleOff] = useState<number[]>([]);
  const [zoom, setZoom] = useState({ x: 0, y: 0, visible: false });

  const rootRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const sizePillRef = useActivePill();

  useBlurReveal(rootRef);

  const synced = variant === "color-sync-gallery";
  const count = Math.max(1, synced ? Math.min(images.length, colors.length) || images.length : images.length);
  const active = synced ? selectedColor : selectedImage;
  const photo = (i: number) => (synced ? (colors[i]?.image ?? images[i]) : images[i]) ?? images[0];
  const sizeIndex = Math.max(0, sizes.indexOf(selectedSize));
  const scale = 1.12 + sizeIndex * 0.03;
  const reviewTotal = reviewsCount.toLocaleString("en-US");

  const now = money(price);
  const was = money(originalPrice);
  const saved = was.n > now.n && now.n > 0 ? was.n - now.n : 0;
  const percent = saved ? Math.round((saved / was.n) * 100) : 0;
  const total = now.format(now.n * quantity);
  const bundleTotal = now.format(
    now.n + bundle.reduce((sum, b, i) => (bundleOff.includes(i) ? sum : sum + money(b.price).n), 0),
  );

  useEffect(() => {
    const day = 86_400_000;
    const f = (t: number) =>
      new Date(t).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    setEta(`${f(Date.now() + 3 * day)} to ${f(Date.now() + 5 * day)}`);
    const t = setTimeout(() => setBarReady(true), 350);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setCtaVisible(entry.isIntersecting));
    io.observe(cta);
    return () => io.disconnect();
  }, [variant]);

  useEffect(() => () => clearTimeout(addedTimer.current), []);

  const pick = (i: number) => {
    const next = ((i % count) + count) % count;
    if (synced) setSelectedColor(next);
    else setSelectedImage(next);
  };
  const go = (delta: number) => pick(active + delta);

  const chooseColor = (i: number) => {
    setSelectedColor(i);
    if (i < images.length) setSelectedImage(i);
  };

  const addToBag = () => {
    onAddToBag?.({
      color: colors[selectedColor]?.name ?? "",
      size: selectedSize,
      quantity,
      paymentMethod: payment,
      total,
    });
    setAdded(true);
    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setAdded(false), 1800);
  };

  /* Lightbox: grows in with the blur recipe, Escape and the arrow keys work, focus returns to the opener. */
  const openLightbox = () => {
    opener.current = document.activeElement as HTMLElement | null;
    setLightbox(true);
  };
  const closeLightbox = () => {
    setLightbox(false);
    opener.current?.focus();
  };
  useEffect(() => {
    if (!lightbox) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox, active]);

  const onSwipeEnd = (e: ReactPointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 48) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  const onZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, visible: true });
  };

  /* ---------- shared parts ---------- */

  const roundBtn = cn(
    "grid place-items-center rounded-full bg-card/90 text-foreground backdrop-blur-md transition-[transform,background-color,box-shadow] duration-500 active:scale-[0.96]",
    SURFACE,
    SOFT,
    FOCUS,
  );

  const stage = (o: { className?: string; arrows?: boolean; dots?: boolean; lens?: boolean; counter?: boolean }) => (
    <div className={cn("relative aspect-square w-full overflow-hidden", WELL, o.className)}>
      <div
        className="absolute inset-0 touch-pan-y select-none"
        onPointerDown={(e) => {
          swipeStart.current = e.clientX;
        }}
        onPointerUp={onSwipeEnd}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
        onMouseMove={o.lens ? onZoomMove : undefined}
        onMouseLeave={o.lens ? () => setZoom((z) => ({ ...z, visible: false })) : undefined}
        onClick={
          o.lens
            ? undefined
            : () => {
                if (swiped.current) swiped.current = false;
                else openLightbox();
              }
        }
      >
        {Array.from({ length: count }, (_, i) => (
          <img
            key={i}
            src={photo(i)}
            alt={i === active ? `${title}${synced ? `, ${colors[i]?.name ?? ""}` : ""}` : ""}
            draggable={false}
            loading={i === 0 ? "eager" : "lazy"}
            style={{ transform: `scale(${scale})` }}
            className={cn(
              "absolute inset-0 size-full object-cover transition-[opacity,filter,transform] duration-700",
              SOFT,
              i === active ? "opacity-100 [filter:none]" : "pointer-events-none opacity-0 blur-[10px]",
            )}
          />
        ))}
        {o.lens && (
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 hidden transition-opacity duration-300 sm:block",
              zoom.visible && zoomMode === "inner" ? "opacity-100" : "opacity-0",
            )}
            style={{
              backgroundImage: `url(${photo(active)})`,
              backgroundPosition: `${zoom.x}% ${zoom.y}%`,
              backgroundSize: "260%",
              backgroundRepeat: "no-repeat",
            }}
          />
        )}
        {o.lens && zoomMode === "side" && zoom.visible && (
          <div
            aria-hidden
            className="pointer-events-none absolute hidden size-32 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-primary/10 ring-2 ring-primary/30 lg:block"
            style={{ left: `${zoom.x}%`, top: `${zoom.y}%` }}
          />
        )}
      </div>

      <span
        className={cn(
          "pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground sm:left-4 sm:top-4 sm:text-[11px]",
          !percent && "hidden",
        )}
      >
        {percent}% off
      </span>
      <button
        type="button"
        aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={liked}
        onClick={() => setLiked(!liked)}
        className={cn(roundBtn, "absolute right-3 top-3 z-10 size-10 hover:text-rose-500 sm:right-4 sm:top-4 sm:size-11")}
      >
        <HeartIcon className={cn("size-4 sm:size-5", liked && "fill-rose-500 text-rose-500")} />
      </button>
      <button
        type="button"
        aria-label="Expand image"
        onClick={openLightbox}
        className={cn(roundBtn, "absolute bottom-3 right-3 z-10 size-9 sm:bottom-4 sm:right-4 sm:size-10")}
      >
        <ZoomInIcon className="size-4" />
      </button>
      {o.counter !== false && (
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-medium tabular-nums text-foreground backdrop-blur-md sm:bottom-4 sm:left-4">
          {active + 1} / {count}
        </span>
      )}

      {o.arrows && (
        <>
          <button type="button" aria-label="Previous image" onClick={() => go(-1)} className={cn(roundBtn, "absolute left-3 top-1/2 z-10 size-9 -translate-y-1/2 hover:scale-105 sm:left-4 sm:size-11")}>
            <ChevronLeftIcon className="size-4 sm:size-5" />
          </button>
          <button type="button" aria-label="Next image" onClick={() => go(1)} className={cn(roundBtn, "absolute right-3 top-1/2 z-10 size-9 -translate-y-1/2 hover:scale-105 sm:right-4 sm:size-11")}>
            <ChevronRightIcon className="size-4 sm:size-5" />
          </button>
        </>
      )}
      {o.dots && (
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-card/80 px-2 py-1.5 backdrop-blur-md">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              onClick={() => pick(i)}
              className={cn("h-1.5 rounded-full transition-[width,background-color] duration-500", SOFT, i === active ? "w-5 bg-primary" : "w-1.5 bg-foreground/25")}
            />
          ))}
        </div>
      )}
    </div>
  );

  const thumbs = (cls: string, tile: string) => (
    <div className={cls}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Show image ${i + 1}`}
          aria-current={i === active}
          onClick={() => pick(i)}
          className={cn(
            "overflow-hidden transition-[opacity,box-shadow] duration-500",
            SOFT,
            FOCUS,
            WELL,
            tile,
            i === active
              ? "opacity-100 ring-2 ring-primary/35 ring-offset-2 ring-offset-card"
              : "opacity-60 hover:opacity-100",
          )}
        >
          <img src={photo(i)} alt="" loading="lazy" draggable={false} className="size-full scale-[1.15] object-cover" />
        </button>
      ))}
    </div>
  );

  const ratingRow = (dark = false) => (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
      <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", dark ? "bg-white/15 text-white backdrop-blur-md" : cn(WELL, "text-foreground"))}>{badge}</span>
      <Stars className="size-3.5" rating={rating} />
      <span className={cn("text-xs font-semibold", dark ? "text-white" : "text-foreground")}>{rating}</span>
      <span className={cn("text-xs", dark ? "text-white/75" : "text-muted-foreground")}>({reviewTotal} verified reviews)</span>
    </div>
  );

  const priceRow = (o: { size?: string; dark?: boolean } = {}) => (
    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
      <span className={cn("font-semibold tracking-tight tabular-nums", o.size ?? "text-3xl", o.dark ? "text-white" : "text-foreground")}>{price}</span>
      <span className={cn("text-sm tabular-nums line-through sm:text-base", o.dark ? "text-white/65" : "text-muted-foreground")}>{originalPrice}</span>
      {saved > 0 && (
        <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", o.dark ? "bg-white/15 text-white backdrop-blur-md" : cn(WELL, "text-foreground"))}>
          Save {now.format(saved)} today
        </span>
      )}
    </div>
  );

  const stockBar = () =>
    stock > 0 && stock <= 10 ? (
      <div className={cn("space-y-2.5 rounded-[1.25rem] p-3.5", WELL)}>
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="flex items-center gap-2 font-medium text-foreground">
            <FlameIcon className="size-4 shrink-0 text-amber-500" />
            High demand: only {stock} {stock === 1 ? "pair" : "pairs"} left
          </span>
          <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            In stock
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
          <div
            className={cn("h-full rounded-full bg-amber-500 transition-[width] duration-[1400ms]", SOFT)}
            style={{ width: barReady ? `${Math.max(6, Math.min(100, stock * 10))}%` : "0%" }}
          />
        </div>
      </div>
    ) : null;

  const colourPicker = () => (
    <div className="space-y-3">
      <div className={LABEL}>
        Colorway: <Swap k={selectedColor} className="font-semibold text-foreground">{colors[selectedColor]?.name}</Swap>
      </div>
      <div className="flex flex-wrap gap-3" role="group" aria-label="Colorway">
        {colors.map((c, i) => (
          <button
            key={c.name}
            type="button"
            title={c.name}
            aria-label={c.name}
            aria-pressed={i === selectedColor}
            onClick={() => chooseColor(i)}
            className={cn(
              "grid size-9 place-items-center rounded-full transition-[transform,box-shadow,opacity] duration-500 active:scale-[0.96] sm:size-10",
              SOFT,
              FOCUS,
              c.class,
              i === selectedColor ? "scale-105 ring-2 ring-primary/35 ring-offset-2 ring-offset-card" : "opacity-80 hover:opacity-100",
            )}
          >
            <CheckIcon animateOnMount className={cn("size-4 transition-opacity duration-500", i === selectedColor ? "opacity-100" : "opacity-0", i === 3 ? "text-foreground" : "text-white")} />
          </button>
        ))}
      </div>
    </div>
  );

  const sizePicker = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className={LABEL}>
          Size: <Swap k={selectedSize} className="font-semibold text-foreground">{selectedSize}</Swap>
        </span>
        <a href="#size-guide" onClick={(e) => e.preventDefault()} className="text-[11px] font-medium text-foreground underline-offset-4 hover:underline sm:text-xs">
          Size guide
        </a>
      </div>
      <div className="relative flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
        <span
          ref={sizePillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-primary opacity-0 shadow-[0_8px_18px_-10px_rgb(0_0_0/0.45)]"
        />
        {sizes.map((s) => {
          const out = soldOutSizes.includes(s);
          const on = s === selectedSize;
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={out}
              data-active={on}
              onClick={() => setSelectedSize(s)}
              className={cn(
                "relative z-10 min-w-[3.5rem] rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-500 active:scale-[0.98] sm:px-4 sm:py-2.5",
                SOFT,
                FOCUS,
                on ? "text-primary-foreground" : cn(WELL, WELL_HOVER, "text-foreground"),
                out && "cursor-not-allowed line-through opacity-55 hover:bg-[#F7F7F6]",
              )}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );

  const paymentPicker = () => {
    const options = [
      { id: "cod" as const, name: "Cash on Delivery", note: "Pay with cash when it arrives", Icon: BanknoteIcon },
      { id: "online" as const, name: "Digital / Card", note: "bKash, Nagad, Visa, Cards", Icon: CreditCardIcon },
    ];
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className={LABEL}>Payment method</span>
          <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 sm:text-xs">
            <ShieldCheckIcon className="size-3.5" /> 100% secure
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Payment method">
          {options.map(({ id, name, note, Icon }) => {
            const on = payment === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPayment(id)}
                className={cn(
                  "flex items-center gap-3 rounded-[1.25rem] p-3 text-left transition-[background-color,box-shadow] duration-500 active:scale-[0.99]",
                  SOFT,
                  FOCUS,
                  on ? cn("bg-card ring-2 ring-primary/35", SURFACE) : cn(WELL, WELL_HOVER),
                )}
              >
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500", on ? "bg-primary text-primary-foreground" : "bg-foreground/[0.06] text-foreground")}>
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-foreground">{name}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">{note}</span>
                </span>
                <span className={cn("grid size-4 shrink-0 place-items-center rounded-full transition-colors duration-500", on ? "bg-primary text-primary-foreground" : "bg-foreground/10")}>
                  <CheckIcon className={cn("size-2.5 transition-opacity duration-500", on ? "opacity-100" : "opacity-0")} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const buyRow = (label = "Add to bag") => (
    <div ref={ctaRef} className="space-y-3">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
        <div className={cn("flex items-center justify-between rounded-full p-1 sm:min-w-[8.5rem]", WELL)}>
          <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))} className={cn("grid size-9 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.96]", SOFT, FOCUS, "hover:bg-card")}>
            <MinusIcon className="size-3.5" />
          </button>
          <Swap k={quantity} className="px-3 text-sm font-semibold tabular-nums text-foreground">{quantity}</Swap>
          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)} className={cn("grid size-9 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.96]", SOFT, FOCUS, "hover:bg-card")}>
            <PlusIcon className="size-3.5" />
          </button>
        </div>
        <button
          type="button"
          onClick={addToBag}
          className={cn(
            "flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[transform,opacity,box-shadow] duration-500 hover:opacity-90 active:scale-[0.98] sm:h-auto sm:w-auto sm:flex-1",
            SOFT,
            FOCUS,
          )}
        >
          <Swap k={added} className="flex items-center gap-2">
            {added ? <CheckIcon animateOnMount className="size-4" /> : <ShoppingBagIcon className="size-4" />}
            {added ? "Added to bag" : label}
            {!added && <span className="tabular-nums opacity-80">· {total}</span>}
          </Swap>
        </button>
      </div>
      <p className="flex items-center gap-2 text-[11px] text-muted-foreground sm:text-xs">
        <PackageIcon className="size-3.5 shrink-0" />
        <span>
          Arrives <span className="font-medium text-foreground">{eta}</span>
        </span>
      </p>
    </div>
  );

  const trust = (compact = false) => (
    <div className={cn("grid gap-2", compact ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-3")}>
      {[
        { Icon: TruckIcon, a: "Free shipping", b: "Worldwide delivery" },
        { Icon: RotateCcwIcon, a: "30-day exchange", b: "Hassle-free returns" },
        { Icon: ShieldCheckIcon, a: "100% authentic", b: "Verified original" },
      ].map(({ Icon, a, b }) => (
        <div
          key={a}
          className={cn(
            "flex rounded-[1.25rem] p-3 transition-colors duration-500",
            SOFT,
            WELL,
            compact ? "flex-col items-center gap-1 text-center" : "items-center gap-3 sm:flex-col sm:gap-1.5 sm:text-center",
          )}
        >
          <Icon className="size-4 shrink-0 text-foreground" />
          <span className="min-w-0">
            <span className={cn("block font-semibold text-foreground", compact ? "text-[10px] sm:text-[11px]" : "text-xs")}>{a}</span>
            {!compact && <span className="block text-[11px] text-muted-foreground">{b}</span>}
          </span>
        </div>
      ))}
    </div>
  );

  const panel = "rounded-[1.5rem] p-5 sm:p-6";
  const panelTitle = "text-base font-semibold tracking-tight text-foreground sm:text-lg";

  /* Real store sections that sit under the buy tray: bundle, specs, reviews, Q&A and related products. */
  const storeSections = () => (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
        <div className={cn("flex flex-col gap-5 lg:col-span-7", panel, TRAY)} data-reveal>
          <h2 className={panelTitle}>Frequently bought together</h2>
          <ul className="space-y-2.5">
            {[{ name: title, price, note: `${colors[selectedColor]?.name}, ${selectedSize}`, image: photo(active) }, ...bundle].map((b, i) => {
              const idx = i - 1;
              const on = i === 0 || !bundleOff.includes(idx);
              return (
                <li key={b.name}>
                  <label className={cn("flex cursor-pointer items-center gap-3 rounded-[1.25rem] p-3 transition-colors duration-500", SOFT, WELL, i > 0 && WELL_HOVER)}>
                    <input
                      type="checkbox"
                      checked={on}
                      disabled={i === 0}
                      onChange={() => setBundleOff(on ? [...bundleOff, idx] : bundleOff.filter((x) => x !== idx))}
                      className="size-4 shrink-0 accent-primary"
                    />
                    {"image" in b ? (
                      <img src={b.image} alt="" className="size-12 shrink-0 rounded-xl object-cover" />
                    ) : (
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-card text-foreground">
                        {i === 1 ? <LayersIcon className="size-5" /> : <SparklesIcon className="size-5" />}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground">{i === 0 ? "This item: " : ""}{b.name}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">{b.note}</span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{b.price}</span>
                  </label>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Bundle total <span className="pl-1 text-lg font-semibold tabular-nums text-foreground">{bundleTotal}</span>
            </p>
            <button type="button" onClick={addToBag} className={cn("flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-500 hover:opacity-90 active:scale-[0.98]", SOFT, FOCUS)}>
              <ShoppingBagIcon className="size-4" /> Add {bundle.length + 1 - bundleOff.length} items to bag
            </button>
          </div>
        </div>

        <div className={cn("flex flex-col gap-4 lg:col-span-5", panel, TRAY)} data-reveal>
          <h2 className={panelTitle}>Product details</h2>
          <dl className="grid flex-1 content-start gap-2">
            {specs.map((sp) => (
              <div key={sp.label} className={cn("flex items-baseline justify-between gap-4 rounded-[1rem] px-4 py-3", WELL)}>
                <dt className="text-xs text-muted-foreground">{sp.label}</dt>
                <dd className="text-right text-sm font-semibold text-foreground">{sp.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
        <div className={cn("space-y-5 lg:col-span-7", panel, TRAY)} data-reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={panelTitle}>Customer reviews</h2>
            <span className="text-xs text-muted-foreground">{reviewTotal} verified reviews</span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-[10rem_1fr] sm:items-center">
            <div className="space-y-1.5">
              <span className="block text-4xl font-semibold leading-none tracking-tight tabular-nums text-foreground">{rating}</span>
              <Stars className="size-3.5" rating={rating} />
            </div>
            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map((n, i) => (
                <div key={n} className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="w-3 tabular-nums">{n}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
                    <div className={cn("h-full rounded-full bg-amber-400 transition-[width] duration-[1200ms]", SOFT)} style={{ width: barReady ? `${breakdown[i] ?? 0}%` : "0%", transitionDelay: `${i * 60}ms` }} />
                  </div>
                  <span className="w-8 text-right tabular-nums">{breakdown[i] ?? 0}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {reviews.map((r) => (
              <figure key={r.author + r.title} className={cn("flex flex-col gap-2 rounded-[1.25rem] p-4", WELL)}>
                <div className="flex items-center justify-between gap-2">
                  <Stars className="size-3.5" rating={r.rating ?? 5} />
                  <span className="text-[11px] text-muted-foreground">{r.date}</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{r.title}</p>
                <blockquote className="text-xs leading-relaxed text-muted-foreground">{r.body}</blockquote>
                <figcaption className="mt-auto flex items-center gap-1.5 pt-1 text-[11px] font-medium text-foreground">
                  {r.author}
                  <ShieldCheckIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-normal text-muted-foreground">Verified buyer</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className={cn("space-y-4 lg:col-span-5", panel, TRAY)} data-reveal>
          <h2 className={panelTitle}>Questions and answers</h2>
          <div className="space-y-2">
            {questions.map((qa) => (
              <details key={qa.question} className={cn("group rounded-[1.25rem] px-4 py-3", WELL)}>
                <summary className={cn("flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden", FOCUS)}>
                  {qa.question}
                  <ChevronDownIcon className="size-4 shrink-0 transition-transform duration-500 group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="pt-2 text-xs leading-relaxed text-muted-foreground">{qa.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2" data-reveal>
        <h2 className={panelTitle}>You may also like</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {related.map((r) => (
            <article key={r.name} className={cn("group overflow-hidden rounded-[1.5rem] bg-card", SURFACE)}>
              <div className={cn("aspect-[4/5] overflow-hidden", WELL)}>
                <img src={r.image} alt={r.name} loading="lazy" className={cn("size-full scale-[1.15] object-cover transition-transform duration-700 group-hover:scale-[1.22] motion-reduce:transition-none", SOFT)} />
              </div>
              <div className="space-y-1 p-3.5 sm:p-4">
                <p className="truncate text-sm font-semibold text-foreground">{r.name}</p>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold tabular-nums text-foreground">{r.price}</span>
                  {r.rating && (
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <StarIcon animated={false} className="size-3 fill-amber-400 text-amber-400" />
                      {r.rating}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );

  const heading = (cls: string, dark = false) => (
    <h1 className={cn("font-semibold tracking-tight", cls, dark ? "text-white" : "text-foreground")}>{title}</h1>
  );
  const blurb = (cls = "") => <p className={cn("text-[13px] leading-relaxed text-muted-foreground sm:text-sm", cls)}>{description}</p>;

  return (
    <section ref={rootRef} data-reveal-root className={cn("w-full overflow-x-clip px-4 py-8 text-foreground sm:px-6 sm:py-14", className)}>
      {/* 1. COLOR SYNC GALLERY */}
      {variant === "color-sync-gallery" && (
        <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3" data-reveal>
              {ratingRow()}
              {heading("text-2xl sm:text-4xl lg:text-5xl")}
            </div>
            <div className="shrink-0" data-reveal>
              {priceRow({ size: "text-3xl sm:text-4xl" })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="relative lg:col-span-7" data-reveal>
              {stage({ lens: true, className: cn("rounded-[1.75rem] sm:rounded-[2rem]", SURFACE, zoomMode === "inner" ? "cursor-crosshair" : "cursor-zoom-in") })}
              {zoomMode === "side" && zoom.visible && (
                <div
                  aria-hidden
                  className={cn("pointer-events-none absolute left-[calc(100%+24px)] top-0 z-50 hidden aspect-square w-[420px] overflow-hidden rounded-[1.75rem] bg-card lg:block", TRAY)}
                  style={{
                    backgroundImage: `url(${photo(active)})`,
                    backgroundPosition: `${zoom.x}% ${zoom.y}%`,
                    backgroundSize: "280%",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  <span className="absolute bottom-4 left-4 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm">2.8x HD zoom</span>
                </div>
              )}
            </div>

            <div className={cn("space-y-6 p-5 sm:p-7 lg:col-span-5", TRAY)} data-reveal>
              {blurb()}
              {stockBar()}
              {colourPicker()}
              {sizePicker()}
              {paymentPicker()}
              {buyRow()}
              {trust()}
            </div>
          </div>
        </div>
      )}

      {/* 2. MODERN SPLIT GALLERY */}
      {variant === "modern-split-gallery" && (
        <div className="mx-auto max-w-7xl space-y-8 sm:space-y-12">
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-3 lg:col-span-7" data-reveal>
              {stage({ arrows: true, dots: true, className: cn("cursor-zoom-in rounded-[1.75rem] sm:rounded-[2rem]", SURFACE) })}
              {thumbs("grid grid-cols-4 gap-2.5 sm:gap-3", "aspect-[4/3] rounded-[1.25rem]")}
            </div>

            <div className={cn("space-y-6 p-5 sm:p-7 lg:col-span-5", TRAY)} data-reveal>
              <div className="space-y-3">
                {ratingRow()}
                {heading("text-2xl sm:text-3xl")}
                {blurb()}
              </div>
              {stockBar()}
              {priceRow({ size: "text-3xl" })}
              {colourPicker()}
              {sizePicker()}
              {buyRow("Add to bag")}
              {trust(true)}
            </div>
          </div>

          {storeSections()}
        </div>
      )}

      {/* 3. FLOATING CARD */}
      {variant === "floating-card-glass" && (
        <div className="mx-auto max-w-6xl">
          <div className={cn("space-y-6 p-4 sm:p-8", TRAY)}>
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-3 lg:col-span-6" data-reveal>
                {stage({ className: cn("cursor-zoom-in rounded-[1.25rem] sm:rounded-[1.5rem]") })}
                {thumbs("grid grid-cols-4 gap-2.5", "aspect-square rounded-[1rem]")}
              </div>
              <div className="space-y-5 lg:col-span-6" data-reveal>
                <div className="space-y-3">
                  {ratingRow()}
                  {heading("text-2xl sm:text-3xl")}
                  {blurb()}
                </div>
                {stockBar()}
                {priceRow({ size: "text-3xl" })}
                {colourPicker()}
                {sizePicker()}
                {buyRow("Add to bag")}
              </div>
            </div>
            <div data-reveal>{trust()}</div>
          </div>
        </div>
      )}

      {/* 4. BENTO EDITORIAL */}
      {variant === "bento-editorial-showcase" && (
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
            <div
              className={cn("relative flex min-h-[26rem] cursor-zoom-in flex-col justify-end overflow-hidden rounded-[1.75rem] sm:min-h-[30rem] lg:col-span-7 lg:rounded-[2rem]", WELL, SURFACE)}
              data-reveal
            >
              {stage({ counter: false, className: "absolute inset-0 !aspect-auto h-full rounded-none bg-transparent dark:bg-transparent" })}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="pointer-events-none relative z-20 space-y-3 p-5 sm:p-8">
                {ratingRow(true)}
                {heading("max-w-xl text-2xl sm:text-4xl", true)}
                <p className="line-clamp-2 max-w-xl text-[13px] text-white/85 sm:text-sm">{description}</p>
                {priceRow({ size: "text-3xl", dark: true })}
              </div>
            </div>

            <div className={cn("flex flex-col justify-between gap-6 p-5 sm:p-7 lg:col-span-5", TRAY)} data-reveal>
              <div className="space-y-5">
                {stockBar()}
                {colourPicker()}
                {sizePicker()}
                {buyRow("Add to bag")}
              </div>
              {trust(true)}
            </div>
          </div>

          <div data-reveal>{thumbs("grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4", "aspect-[4/3] rounded-[1.25rem]")}</div>
        </div>
      )}

      {/* Sticky buy bar: phones and tablets, once the main button has scrolled away. */}
      <div
        aria-hidden={ctaVisible}
        className={cn(
          "pointer-events-none sticky bottom-3 z-30 mx-auto mt-6 max-w-xl transition-[opacity,transform] duration-500 lg:hidden",
          SOFT,
          ctaVisible ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100",
        )}
      >
        <div className={cn("flex items-center gap-3 p-2 pl-3", TRAY, ctaVisible ? "pointer-events-none" : "pointer-events-auto", "rounded-full")}>
          <img src={photo(active)} alt="" className="size-10 shrink-0 rounded-full object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-foreground">{title}</p>
            <p className="truncate text-[11px] tabular-nums text-muted-foreground">
              {colors[selectedColor]?.name} · {selectedSize} · {total}
            </p>
          </div>
          <button
            type="button"
            tabIndex={ctaVisible ? -1 : 0}
            onClick={addToBag}
            className={cn("flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-[transform,opacity] duration-500 hover:opacity-90 active:scale-[0.98]", SOFT, FOCUS)}
          >
            {added ? <CheckIcon animateOnMount className="size-4" /> : <ShoppingBagIcon className="size-4" />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photos`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
          ref={(el) => {
            if (el && !el.dataset.played) {
              el.dataset.played = "1";
              el.animate({ opacity: [0, 1] }, { duration: 300, easing: "ease-out" });
              const panel = el.firstElementChild as HTMLElement | null;
              panel?.animate(
                { opacity: [0, 1], transform: ["translateY(14px)", "none"], filter: ["blur(10px)", "blur(0px)"] },
                { duration: 420, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
              );
            }
          }}
        >
          <div className="relative w-full max-w-2xl space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className={cn("relative aspect-square max-h-[68vh] w-full overflow-hidden rounded-[1.75rem] sm:aspect-[4/3]", WELL, "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]")}>
              <img src={photo(active)} alt={title} className="size-full object-cover" style={{ transform: `scale(${scale})` }} />
              <button ref={closeRef} type="button" aria-label="Close" onClick={closeLightbox} className={cn(roundBtn, "absolute right-3 top-3 size-10")}>
                <XIcon className="size-4" />
              </button>
              <button type="button" aria-label="Previous image" onClick={() => go(-1)} className={cn(roundBtn, "absolute left-3 top-1/2 size-10 -translate-y-1/2")}>
                <ChevronLeftIcon className="size-4" />
              </button>
              <button type="button" aria-label="Next image" onClick={() => go(1)} className={cn(roundBtn, "absolute right-3 top-1/2 size-10 -translate-y-1/2")}>
                <ChevronRightIcon className="size-4" />
              </button>
            </div>
            {thumbs("mx-auto flex w-fit gap-2 rounded-full bg-card/90 p-2 backdrop-blur-md", "size-10 rounded-full sm:size-12")}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductDetailsPro;
