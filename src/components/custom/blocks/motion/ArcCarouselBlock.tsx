"use client";

import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { galleryAccentStyle, type OrbitHighlight } from "@/components/custom/ui/gallery-kit";

export interface ArcCarouselItem {
  id?: string;
  image: string | { src: string; alt?: string };
  title?: string;
  subtitle?: string;
  link?: string;
}

export interface ArcCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: ArcCarouselItem[];
  color?: string;
  backgroundColor?: string;
  cardSize?: number;
  cardHeight?: number;
  gap?: number;
  /** Curvature value from -300 to 300 (defaults to -200 for a concave arc). */
  curve?: number;
  perspective?: number;
  autoScrollSpeed?: number;
  autoSlide?: boolean;
  autoPlay?: boolean;
  dragSpeed?: number;
  inertia?: number;
  borderRadius?: number;
  linkNewTab?: boolean;
  onCardClick?: (item: ArcCarouselItem, index: number) => void;
}

const ARC_EDGE_FADE = "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)";

export const DEFAULT_ARC_CAROUSEL_ITEMS: ArcCarouselItem[] = [
  {
    id: "arc-1",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
    title: "Velvet Horizon",
    subtitle: "Yosemite Valley",
  },
  {
    id: "arc-2",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
    title: "Glass Relay",
    subtitle: "Redwood Trail",
  },
  {
    id: "arc-3",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    title: "Noir Mist",
    subtitle: "Mountain Peaks",
  },
  {
    id: "arc-4",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    title: "Driftline Rays",
    subtitle: "Canopy Light",
  },
  {
    id: "arc-5",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg",
    title: "Pulse Emerald",
    subtitle: "Verdant Highlands",
  },
  {
    id: "arc-6",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
    title: "Cold Meridian",
    subtitle: "Alpine Lake",
  },
  {
    id: "arc-7",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
    title: "Astra Wilds",
    subtitle: "Open Range",
  },
  {
    id: "arc-8",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
    title: "Mono Summit",
    subtitle: "Golden Ridge",
  },
  {
    id: "arc-9",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158813/photo-1433086966358-54859d0ed716-1790158812209.jpg",
    title: "Lumen Cascade",
    subtitle: "Forest Waterfall",
  },
  {
    id: "arc-10",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    title: "Shadow Bloom",
    subtitle: "Alpine Crest",
  },
];

export const DEFAULT_ARC_HIGHLIGHTS: OrbitHighlight[] = [
  { label: "3D Cylindrical Arc" },
  { label: "Momentum Physics", color: "#10b981" },
  { label: "Concave Curvature", color: "#f59e0b" },
];


// ------------------------------------------
// Arc Carousel Gallery (Framer-inspired)
// ------------------------------------------
export const ArcCarouselGallery = forwardRef<HTMLDivElement, ArcCarouselProps>(
  (
    {
      items = DEFAULT_ARC_CAROUSEL_ITEMS,
      color,
      backgroundColor,
      cardSize = 220,
      cardHeight,
      gap = 20,
      curve = -200,
      perspective = 1200,
      autoScrollSpeed = 0.22,
      autoSlide = true,
      autoPlay = true,
      dragSpeed = 1.2,
      inertia = 0.75,
      borderRadius = 20,
      linkNewTab = true,
      onCardClick,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const [containerSize, setContainerSize] = useState(() => ({
      width: typeof window !== "undefined" ? Math.min(window.innerWidth, 1200) : 1000,
      height: typeof window !== "undefined" ? Math.min(window.innerHeight, 600) : 600,
    }));
    const [isAutoPlaying, setIsAutoPlaying] = useState(autoSlide ?? autoPlay);
    const [isHovered, setIsHovered] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [tick, setTick] = useState(0);

    useEffect(() => {
      setIsAutoPlaying(autoSlide ?? autoPlay);
    }, [autoSlide, autoPlay]);

    const physicsRef = useRef({
      offset: 0,
      velocity: autoSlide ?? autoPlay ? autoScrollSpeed : 0,
      dragging: false,
      pointerId: -1,
      startX: 0,
      lastX: 0,
      lastTime: 0,
      samples: [] as { x: number; t: number }[],
    });

    useEffect(() => {
      if (!rootRef.current) return;
      const updateSize = () => {
        if (rootRef.current) {
          const rect = rootRef.current.getBoundingClientRect();
          if (rect.width > 0) {
            setContainerSize({
              width: rect.width,
              height: rect.height,
            });
          }
        }
      };
      updateSize();

      if (typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (entry?.contentRect && entry.contentRect.width > 0) {
          setContainerSize({
            width: entry.contentRect.width,
            height: entry.contentRect.height,
          });
        }
      });
      ro.observe(rootRef.current);
      return () => ro.disconnect();
    }, []);

    const validItems = useMemo(
      () =>
        (items || []).filter((item) => {
          const src = typeof item?.image === "string" ? item.image : item?.image?.src;
          return Boolean(src);
        }),
      [items],
    );

    const effectiveCardWidth = useMemo(() => {
      // Very small mobile screens (< 380px)
      if (containerSize.width < 380) {
        return Math.max(92, Math.min(cardSize, Math.round(containerSize.width * 0.31)));
      }
      // Small mobile screens (380px - 480px)
      if (containerSize.width < 480) {
        return Math.max(108, Math.min(cardSize, Math.round(containerSize.width * 0.33)));
      }
      // Phablets / small tablets (480px - 768px)
      if (containerSize.width < 768) {
        return Math.max(138, Math.min(cardSize, Math.round(containerSize.width * 0.28)));
      }
      // Tablets / small desktop (768px - 1024px)
      if (containerSize.width < 1024) {
        return Math.max(168, Math.min(cardSize, Math.round(containerSize.width * 0.24)));
      }
      return cardSize;
    }, [containerSize.width, cardSize]);

    const effectiveGap = useMemo(() => {
      if (containerSize.width < 380) return Math.min(gap, 8);
      if (containerSize.width < 480) return Math.min(gap, 10);
      if (containerSize.width < 768) return Math.min(gap, 12);
      return gap;
    }, [containerSize.width, gap]);

    const effectiveCardHeight = useMemo(() => {
      if (cardHeight) {
        const ratio = effectiveCardWidth / cardSize;
        return Math.round(cardHeight * ratio);
      }
      return Math.round(effectiveCardWidth * 1.34);
    }, [cardHeight, effectiveCardWidth, cardSize]);

    const effectiveBorderRadius = useMemo(() => {
      if (containerSize.width < 480) return Math.min(borderRadius, 14);
      if (containerSize.width < 768) return Math.min(borderRadius, 16);
      return borderRadius;
    }, [containerSize.width, borderRadius]);

    const effectivePerspective = useMemo(() => {
      if (containerSize.width < 420) return 480;
      if (containerSize.width < 640) return 580;
      if (containerSize.width < 768) return 720;
      if (containerSize.width < 1024) return Math.min(perspective, 950);
      return perspective;
    }, [containerSize.width, perspective]);

    const pitch = Math.max(1, effectiveCardWidth + effectiveGap);

    const arcGeometry = useMemo(() => {
      const curveStrength = Math.min(1, Math.abs(curve) / 300);
      const sign = curve < 0 ? -1 : (curve > 0 ? 1 : 0);
      const count = Math.max(10, Math.min(42, Math.ceil(containerSize.width / pitch) + 12));
      const half = Math.floor(count / 2);

      // Boost angle step on smaller screens so the minus curvature is clearly visible and proportional
      const mobileBoost =
        containerSize.width < 380 ? 2.35 :
        containerSize.width < 480 ? 2.05 :
        containerSize.width < 640 ? 1.65 :
        containerSize.width < 768 ? 1.35 :
        containerSize.width < 1024 ? 1.15 : 1.0;

      const baseStep = curveStrength === 0 ? 0 : (0.045 + curveStrength * 0.18) * mobileBoost;
      const angleStep = baseStep;
      const radius = angleStep === 0 ? 999999 : pitch / angleStep;
      const maxTheta = half * angleStep;
      const edgeCos = Math.cos(maxTheta);

      return {
        curveStrength,
        sign,
        angleStep,
        radius,
        count,
        half,
        maxTheta,
        edgeCos,
      };
    }, [curve, pitch, containerSize.width]);

    const computeSampleVelocity = useCallback(() => {
      const samples = physicsRef.current.samples;
      if (samples.length < 2) return physicsRef.current.velocity;
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = (last.t - first.t) / 1000;
      if (dt <= 0) return physicsRef.current.velocity;
      return -((last.x - first.x) / dt * dragSpeed) / pitch * 0.95;
    }, [dragSpeed, pitch]);

    useEffect(() => {
      if (typeof window === "undefined" || validItems.length === 0) return;
      let animId: number;

      const loop = (timestamp: number) => {
        const p = physicsRef.current;
        if (p.lastTime === 0) p.lastTime = timestamp;
        const dt = Math.max(0.001, Math.min(0.05, (timestamp - p.lastTime) / 1000));
        p.lastTime = timestamp;

        if (!p.dragging) {
          const decay = Math.pow(0.82 + Math.max(0, Math.min(1, inertia)) * 0.17, dt * 60);
          p.velocity *= decay;

          const targetVelocity = isAutoPlaying
            ? isHovered
              ? autoScrollSpeed * 0.35
              : autoScrollSpeed
            : 0;

          const blend = 1 - Math.exp(-1.2 * dt);
          p.velocity += (targetVelocity - p.velocity) * blend;
          p.offset += p.velocity * dt;
        }

        setTick((prev) => (prev + 1) % 1000000);
        animId = requestAnimationFrame(loop);
      };

      animId = requestAnimationFrame(loop);
      return () => {
        cancelAnimationFrame(animId);
        physicsRef.current.lastTime = 0;
      };
    }, [validItems.length, inertia, isAutoPlaying, isHovered, autoScrollSpeed]);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!rootRef.current) return;
      const p = physicsRef.current;
      p.dragging = true;
      p.pointerId = e.pointerId;
      p.startX = e.clientX;
      p.lastX = e.clientX;
      p.samples = [{ x: e.clientX, t: performance.now() }];
      setIsDragging(true);
      rootRef.current.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const p = physicsRef.current;
      if (!p.dragging || p.pointerId !== e.pointerId) return;
      const deltaX = e.clientX - p.lastX;
      p.lastX = e.clientX;
      p.offset += (-deltaX / pitch) * dragSpeed;

      const now = performance.now();
      p.samples.push({ x: e.clientX, t: now });
      while (p.samples.length > 8) p.samples.shift();
      while (p.samples.length > 2 && now - p.samples[0].t > 120) p.samples.shift();

      p.velocity = computeSampleVelocity();
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      const p = physicsRef.current;
      if (!p.dragging || p.pointerId !== e.pointerId) return;
      p.dragging = false;
      p.velocity = computeSampleVelocity();
      p.samples = [];
      setIsDragging(false);
      if (rootRef.current && rootRef.current.hasPointerCapture(e.pointerId)) {
        rootRef.current.releasePointerCapture(e.pointerId);
      }
    };

    const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 2) return;
      physicsRef.current.offset += (delta / pitch) * 0.15;
      physicsRef.current.velocity += (delta / pitch) * 0.6;
    };

    const handleCardClick = (item: ArcCarouselItem, index: number, e: React.MouseEvent) => {
      const p = physicsRef.current;
      if (Math.abs(e.clientX - p.startX) > 8) return;
      if (item.link) {
        if (linkNewTab && typeof window !== "undefined") {
          window.open(item.link, "_blank", "noopener,noreferrer");
        } else if (typeof window !== "undefined") {
          window.location.href = item.link;
        }
      }
      onCardClick?.(item, index);
    };

    const cards = useMemo(() => {
      if (validItems.length === 0) return [];
      const { angleStep, radius, curveStrength, sign, count, half, edgeCos } = arcGeometry;
      const offset = physicsRef.current.offset;
      const startIndex = Math.floor(offset) - half;

      return Array.from({ length: count }, (_, idx) => {
        const slot = startIndex + idx;
        const d = slot - offset;
        const wrappedIdx = ((slot % validItems.length) + validItems.length) % validItems.length;
        const item = validItems[wrappedIdx];

        if (angleStep === 0 || curveStrength === 0) {
          return {
            key: `${idx}-${wrappedIdx}`,
            item,
            index: wrappedIdx,
            x: d * pitch,
            z: 0,
            rotateY: 0,
            opacity: 1,
            zIndex: 1000 - Math.abs(Math.round(d)),
          };
        }

        const m = d * angleStep;
        const x = Math.sin(m) * radius;

        // Minus curve when curve < 0 (e.g. -200):
        // sign = -1 gives the true minus curve:
        // Right side (d > 0): negative rotateY. Left side (d < 0): positive rotateY.
        const z = (Math.cos(m) - (1 + edgeCos) / 2) * radius * sign;
        const rotateY = ((m * 180) / Math.PI) * sign;

        const fade = Math.min(1, Math.abs(d) / Math.max(1, half));
        const opacity = 1 - fade * 0.18;
        const zIndex = 1000 - Math.abs(Math.round(m * 100));

        return {
          key: `${idx}-${wrappedIdx}`,
          item,
          index: wrappedIdx,
          x,
          z,
          rotateY,
          opacity,
          zIndex,
        };
      });
    }, [validItems, arcGeometry, pitch, tick]);

    if (validItems.length === 0) {
      return (
        <div
          ref={ref}
          style={{ ...style, ...(backgroundColor ? { backgroundColor } : {}) }}
          className={cn(
            "relative flex h-[500px] sm:h-[580px] md:h-[640px] w-full items-center justify-center rounded-2xl text-foreground text-base transition-colors duration-300",
            className,
          )}
          {...props}
        >
          Add images to the arc carousel
        </div>
      );
    }

    return (
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          ...galleryAccentStyle(color),
          ...(backgroundColor ? { backgroundColor } : {}),
          // Soft horizontal fade: the cards dissolve into the page instead of being cut off.
          maskImage: ARC_EDGE_FADE,
          WebkitMaskImage: ARC_EDGE_FADE,
          ...style,
        }}
        className={cn(
          "relative h-[340px] xs:h-[380px] sm:h-[480px] md:h-[580px] lg:h-[680px] w-full select-none overflow-hidden rounded-2xl text-foreground transition-colors duration-300 touch-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          className,
        )}
        role="region"
        aria-label="Arc Carousel Gallery"
        {...props}
      >
        {/* 3D Arc Perspective Stage */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            perspective: `${effectivePerspective}px`,
            perspectiveOrigin: "50% 50%",
            transformStyle: "preserve-3d",
          }}
        >
          {cards.map((c) => {
            const imgSrc = typeof c.item.image === "string" ? c.item.image : c.item.image?.src;
            const imgAlt =
              typeof c.item.image === "string"
                ? c.item.title || "Gallery card"
                : c.item.image?.alt || c.item.title || "Gallery card";

            return (
              <div
                key={c.key}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: effectiveCardWidth,
                  height: effectiveCardHeight,
                  borderRadius: `${effectiveBorderRadius}px`,
                  overflow: "hidden",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  opacity: c.opacity,
                  zIndex: c.zIndex,
                  transform: `translate3d(-50%, -50%, 0) translateX(${c.x}px) translateZ(${c.z}px) rotateY(${c.rotateY}deg)`,
                  willChange: "transform, opacity",
                  boxShadow: "0 22px 55px rgba(0, 0, 0, 0.28)",
                }}
                onClick={(e) => handleCardClick(c.item, c.index, e)}
                className="group select-none border border-border/20 transition-shadow duration-300 hover:shadow-2xl hover:border-foreground/20"
              >
                <img
                  src={imgSrc}
                  alt={imgAlt}
                  draggable={false}
                  className="size-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
                />
                {(c.item.title || c.item.subtitle) && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-2 sm:p-3.5 pt-5 sm:pt-8 text-white pointer-events-none">
                    {c.item.title && <p className="text-[11px] sm:text-xs font-bold leading-tight drop-shadow truncate">{c.item.title}</p>}
                    {c.item.subtitle && <p className="text-[9px] sm:text-[10px] text-white/80 drop-shadow leading-tight mt-0.5 truncate">{c.item.subtitle}</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

ArcCarouselGallery.displayName = "ArcCarouselGallery";


// ------------------------------------------
// Arc Carousel, in the section the Gallery used to wrap it in
// ------------------------------------------
export interface ArcCarouselSectionProps extends React.HTMLAttributes<HTMLElement> {
  /** The carousel items. */
  items?: ArcCarouselItem[];
  /** Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. */
  color?: string;
  /** Width of each card in px. */
  cardSize?: number;
  /** Height of each card in px (defaults to cardSize * 1.32). */
  cardHeight?: number;
  /** Gap between cards in px. */
  gap?: number;
  /** Curvature from -300 to 300 (negative is concave, 0 is flat, positive is convex). */
  curve?: number;
  /** 3D perspective depth in px. */
  perspective?: number;
  /** Auto-scroll rotation speed. */
  autoScrollSpeed?: number;
  /** Whether the arc drifts on its own. */
  autoSlide?: boolean;
  /** Auto-swapping state. */
  autoPlay?: boolean;
  /** Drag sensitivity multiplier. */
  dragSpeed?: number;
  /** Momentum inertia friction (0 to 1). */
  inertia?: number;
  /** Card border radius in px. */
  borderRadius?: number;
}

export const ArcCarouselSection = forwardRef<HTMLElement, ArcCarouselSectionProps>(
  (
    {
      items = DEFAULT_ARC_CAROUSEL_ITEMS,
      color,
      cardSize = 220,
      cardHeight,
      gap = 12,
      curve = -200,
      perspective = 1200,
      autoScrollSpeed = 0.22,
      autoSlide = true,
      autoPlay = true,
      dragSpeed = 1.2,
      inertia = 0.75,
      borderRadius = 20,
      className,
      style,
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref,
  ) => {
    return (
      <section
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{ ...galleryAccentStyle(color), ...style }}
        className={cn(
          "relative flex w-full select-none items-center justify-center overflow-hidden text-foreground transition-colors duration-300",
          className,
        )}
        {...props}
      >
        <div className="relative z-10 w-full">
          <ArcCarouselGallery
            items={items}
            color={color}
            cardSize={cardSize}
            cardHeight={cardHeight}
            gap={gap}
            curve={curve}
            perspective={perspective}
            autoScrollSpeed={autoScrollSpeed}
            autoSlide={autoSlide}
            autoPlay={autoPlay}
            dragSpeed={dragSpeed}
            inertia={inertia}
            borderRadius={borderRadius}
          />
        </div>
      </section>
    );
  },
);
ArcCarouselSection.displayName = "ArcCarouselSection";
