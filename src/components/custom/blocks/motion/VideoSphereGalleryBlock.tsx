"use client";

import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { galleryAccentStyle } from "@/components/custom/ui/gallery-kit";

export interface VideoSphereItem {
  id?: string;
  /** Media type: "image" or "video". If omitted, inferred from file extension. */
  type?: "image" | "video";
  src: string;
  poster?: string;
  title?: string;
  description?: string;
  link?: string;
}

export interface VideoSphereGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: VideoSphereItem[];
  radius?: number;
  itemCount?: number;
  autoRotateSpeed?: number;
  itemWidth?: number;
  itemHeight?: number;
  perspective?: number;
  blurStrength?: number;
  autoRotate?: boolean;
  muted?: boolean;
  loop?: boolean;
  unmuteOnHover?: boolean;
  maxConcurrentVideos?: number;
  hoverScale?: number;
  enableHoverScale?: boolean;
  enablePopup?: boolean;
  popupWidth?: number;
  popupHeight?: number;
  cardBorderColor?: string;
  color?: string;
  onCardClick?: (item: VideoSphereItem, index: number) => void;
}

export const DEFAULT_VIDEO_SPHERE_ITEMS: VideoSphereItem[] = [
  {
    id: "sphere-1",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
    title: "Alpine Horizons",
    description: "Granite monoliths rising above early morning valley fog",
  },
  {
    id: "sphere-2",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
    title: "Emerald Canopy",
    description: "Sunlit trails winding through ancient coastal redwood forests",
  },
  {
    id: "sphere-3",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    title: "Whispering Peaks",
    description: "Layers of mountain silhouettes veiled in twilight atmospheric mist",
  },
  {
    id: "sphere-4",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    title: "Sunbeam Sanctuary",
    description: "Golden rays breaking through tall evergreens after summer rain",
  },
  {
    id: "sphere-5",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg",
    title: "Verdant Valleys",
    description: "Rolling emerald highlands sweeping toward dramatic skies",
  },
  {
    id: "sphere-6",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
    title: "Glacial Reflections",
    description: "Mirror-still alpine lake echoing snow-dusted jagged ridge lines",
  },
  {
    id: "sphere-7",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
    title: "Untamed Wilds",
    description: "Untouched wilderness under vibrant open skies",
  },
  {
    id: "sphere-8",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
    title: "Golden Hour Ridge",
    description: "Sun setting behind sharp mountain contours",
  },
  {
    id: "sphere-9",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg",
    title: "Autumn Stream",
    description: "Gentle brook weaving through vibrant autumn woods",
  },
  {
    id: "sphere-10",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
    title: "Tropical Coast",
    description: "Crystal waters washing onto warm golden sands",
  },
  {
    id: "sphere-11",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158813/photo-1433086966358-54859d0ed716-1790158812209.jpg",
    title: "Cascading Falls",
    description: "Hidden waterfall plunging into clear mountain pools",
  },
  {
    id: "sphere-12",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    title: "Alpine Mist",
    description: "Snow-covered peaks shrouded in high-altitude clouds",
  },
  {
    id: "sphere-13",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145142/photo-1500530855697-b586d89ba3ee-1790145143493.jpg",
    title: "Golden Waters",
    description: "Sunset glow reflecting over tranquil lake waters",
  },
  {
    id: "sphere-14",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1473448912268-2022ce9509d8-1790148865110.jpg",
    title: "Pine Forest",
    description: "Lush green pine trees greeting early morning light",
  },
  {
    id: "sphere-15",
    type: "image",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158814/photo-1518495973542-4542c06a5843-1790158812213.jpg",
    title: "Sunlit Trees",
    description: "Dappled sunlight filtering through summer leaves",
  },
];


// ------------------------------------------
// 3D VIDEO SPHERE GALLERY COMPONENT
// Inspired by Framer Video Sphere Gallery
// ------------------------------------------

export const VideoSphereGallery = forwardRef<HTMLDivElement, VideoSphereGalleryProps>(
  (
    {
      items = DEFAULT_VIDEO_SPHERE_ITEMS,
      radius = 280,
      itemCount = 35,
      autoRotateSpeed = 0.0015,
      itemWidth = 110,
      itemHeight = 150,
      perspective = 1200,
      blurStrength = 12,
      autoRotate = true,
      muted = true,
      loop = true,
      unmuteOnHover = false,
      maxConcurrentVideos = 12,
      hoverScale = 1.1,
      enableHoverScale = true,
      enablePopup = true,
      popupWidth = 400,
      popupHeight = 500,
      cardBorderColor,
      color,
      className,
      style,
      onCardClick,
      ...props
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
      setMounted(true);
    }, []);

    const [selectedItem, setSelectedItem] = useState<VideoSphereItem | null>(null);
    const selectedItemRef = useRef<VideoSphereItem | null>(null);
    selectedItemRef.current = selectedItem;

    // All motion state lives in refs: the frame loop is the only writer of card styles,
    // so React re-renders can never fight it and no card can get stuck in a stale state.
    const hoveredRef = useRef<number | null>(null);
    const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, lastX: 0, lastY: 0, lastT: 0, vx: 0, vy: 0 });
    const rot = useRef({ py: 0, px: 0, speed: 1 }); // pending screen-space angles (yaw, pitch) + idle-spin factor
    const visibleRef = useRef(true);
    const reduceMotionRef = useRef(false);

    // Responsive sizing: [radius factor, radius cap, card factor, width cap, height cap]
    const [size, setSize] = useState({ r: radius, w: itemWidth, h: itemHeight });
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
      const update = () => {
        const w = el.clientWidth || window.innerWidth;
        const t =
          w < 380 ? [0.52, 145, 0.65, 72, 98]
          : w < 500 ? [0.62, 172, 0.74, 82, 112]
          : w < 768 ? [0.75, 210, 0.85, 94, 128]
          : w < 1024 ? [0.88, 245, 0.92, 102, 138]
          : null;
        setSize(
          t
            ? { r: Math.min(radius * t[0], t[1]), w: Math.min(itemWidth * t[2], t[3]), h: Math.min(itemHeight * t[2], t[4]) }
            : { r: radius, w: itemWidth, h: itemHeight },
        );
      };
      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, [radius, itemWidth, itemHeight]);

    // Fill itemCount slots by cycling the source list
    const displayItems = useMemo(() => {
      const valid = (items || []).filter((i) => i && i.src);
      const source = valid.length > 0 ? valid : DEFAULT_VIDEO_SPHERE_ITEMS;
      const count = Math.max(itemCount, source.length);
      return Array.from({ length: count }, (_, i) => source[i % source.length]);
    }, [items, itemCount]);

    // Fibonacci-spiral points on a unit sphere (scaled per frame by the radius)
    const points = useMemo(() => {
      const n = displayItems.length;
      const golden = Math.PI * (3 - Math.sqrt(5));
      return Array.from({ length: n }, (_, i) => {
        const y = n > 1 ? 1 - (i / (n - 1)) * 2 : 0;
        const ring = Math.sqrt(Math.max(0, 1 - y * y));
        return { x: Math.cos(golden * i) * ring, y, z: Math.sin(golden * i) * ring };
      });
    }, [displayItems.length]);

    // Latest props/size for the frame loop, so the loop never restarts or reads stale values
    const cfg = useRef({} as Record<string, number | boolean>);
    cfg.current = {
      r: size.r,
      persp: Math.max(perspective * (size.r / radius), size.r * 2.2),
      autoRotate,
      autoRotateSpeed,
      blurStrength,
      hoverScale: enableHoverScale ? hoverScale : 1,
      maxVideos: maxConcurrentVideos,
    };

    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
      const io = new IntersectionObserver(([e]) => { visibleRef.current = e.isIntersecting; }, { threshold: 0.05 });
      io.observe(el);
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onMq = () => { reduceMotionRef.current = mq.matches; };
      onMq();
      mq.addEventListener("change", onMq);
      return () => { io.disconnect(); mq.removeEventListener("change", onMq); };
    }, []);

    // Single animation loop: advance rotation, then project every card
    useEffect(() => {
      const hover = new Float32Array(points.length);
      // Live unit-sphere positions, rotated incrementally about the SCREEN axes (trackball),
      // so drag/auto-rotate direction stays correct even when the sphere is upside down.
      const pts = new Float64Array(points.length * 3);
      points.forEach((p, i) => { pts[i * 3] = p.x; pts[i * 3 + 1] = p.y; pts[i * 3 + 2] = p.z; });
      const order = new Array<{ i: number; t: number }>(points.length);
      let raf = 0;
      let last = 0;
      let lastVideoCheck = 0;

      const frame = (time: number) => {
        const c = cfg.current as { r: number; persp: number; autoRotate: boolean; autoRotateSpeed: number; blurStrength: number; hoverScale: number; maxVideos: number };
        const dt = last ? Math.min(48, time - last) / 16.667 : 1;
        last = time;
        const s = rot.current;
        const d = dragRef.current;

        const idle = c.autoRotate && !reduceMotionRef.current && !d.active && hoveredRef.current === null && !selectedItemRef.current;
        s.speed += ((idle ? 1 : 0) - s.speed) * Math.min(1, 0.05 * dt);
        s.py += c.autoRotateSpeed * s.speed * dt;

        if (!d.active && (d.vx || d.vy)) {
          s.py += d.vx * dt;
          s.px += d.vy * dt;
          const decay = Math.pow(0.94, dt);
          d.vx = Math.abs(d.vx) < 1e-5 ? 0 : d.vx * decay;
          d.vy = Math.abs(d.vy) < 1e-5 ? 0 : d.vy * decay;
        }

        // Consume a fraction of the pending rotation this frame (smooth follow)
        const ease = 1 - Math.pow(0.88, dt);
        const ay = s.py * ease, ax = s.px * ease;
        s.py -= ay;
        s.px -= ax;
        const cY = Math.cos(ay), sY = Math.sin(ay), cX = Math.cos(ax), sX = Math.sin(ax);
        const R = c.r;
        const hoverEase = Math.min(1, 0.25 * dt);

        for (let i = 0; i < points.length; i++) {
          let x = pts[i * 3], y = pts[i * 3 + 1], z = pts[i * 3 + 2];
          const xr = x * cY + z * sY;
          const z1 = z * cY - x * sY;
          const yr = y * cX + z1 * sX;
          const zr = z1 * cX - y * sX;
          const len = Math.hypot(xr, yr, zr) || 1;
          x = xr / len; y = yr / len; z = zr / len;
          pts[i * 3] = x; pts[i * 3 + 1] = y; pts[i * 3 + 2] = z;

          const el = cardRefs.current[i];
          if (!el) continue;
          const px = x * R, py = y * R, pz = z * R;

          const t = Math.max(0, Math.min(1, (pz + R) / (2 * R))); // 0 = back, 1 = front
          const front = t > 0.4;
          if (i === hoveredRef.current && !front) hoveredRef.current = null;
          hover[i] += ((i === hoveredRef.current ? 1 : 0) - hover[i]) * hoverEase;
          const h = hover[i];

          const k = c.persp / (c.persp - pz);
          const scale = k * (0.6 + 0.4 * t) * (1 + (c.hoverScale - 1) * h);
          const blur = (1 - t) * c.blurStrength * (1 - h);

          el.style.transform = `translate(${(px * k).toFixed(1)}px, ${(py * k).toFixed(1)}px) scale(${scale.toFixed(3)})`;
          el.style.opacity = ((0.12 + 0.88 * t) * (1 - h) + h).toFixed(2);
          el.style.zIndex = String(Math.round(t * 1000) + (h > 0.05 ? 1000 : 0));
          el.style.filter = blur > 0.1 || t < 0.99 ? `blur(${blur.toFixed(1)}px) grayscale(${Math.round((1 - t) * 100 * (1 - h))}%)` : "none";
          el.style.pointerEvents = front ? "auto" : "none";
          order[i] = { i, t };
        }

        // Only the front-most cards play video; throttled
        if (time - lastVideoCheck > 150) {
          lastVideoCheck = time;
          const play = new Set<number>();
          if (visibleRef.current) {
            order
              .filter((o) => o && o.t > 0.4)
              .sort((a, b) => b.t - a.t)
              .slice(0, c.maxVideos)
              .forEach((o) => play.add(o.i));
          }
          videoRefs.current.forEach((v, i) => {
            if (!v) return;
            if (play.has(i)) v.play().catch(() => {});
            else if (!v.paused) v.pause();
          });
        }

        raf = requestAnimationFrame(frame);
      };

      raf = requestAnimationFrame(frame);
      return () => cancelAnimationFrame(raf);
    }, [points]);

    const handleCardSelect = (item: VideoSphereItem, idx: number) => {
      onCardClick?.(item, idx);
      if (enablePopup) setSelectedItem(item);
    };

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      Object.assign(d, { active: true, moved: false, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY, lastT: performance.now(), vx: 0, vy: 0 });
    };

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d.active) return;
      if (!d.moved) {
        if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 6) return;
        d.moved = true;
        hoveredRef.current = null;
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
        if (stageRef.current) stageRef.current.style.cursor = "grabbing";
      }
      const dx = e.clientX - d.lastX;
      const dy = e.clientY - d.lastY;
      d.lastX = e.clientX;
      d.lastY = e.clientY;
      d.lastT = performance.now();
      d.vx = dx * 0.004;
      d.vy = dy * 0.004;
      rot.current.py += dx * 0.005;
      rot.current.px += dy * 0.005;
    };

    const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d.active) return;
      d.active = false;
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      if (stageRef.current) stageRef.current.style.cursor = "grab";
      if (!d.moved || performance.now() - d.lastT > 80) {
        d.vx = 0;
        d.vy = 0;
      }
    };

    const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
      rot.current.py += e.deltaX * 0.001;
      rot.current.px += e.deltaY * 0.001;
    };

    // Keyboard navigation (Escape to close modal)
    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setSelectedItem(null);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
      <div
        ref={(node) => {
          (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        className={cn(
          "relative flex h-[460px] sm:h-[560px] md:h-[640px] lg:h-[700px] w-full items-center justify-center overflow-hidden select-none text-foreground transition-colors duration-300",
          className,
        )}
        style={{ ...galleryAccentStyle(color), ...style }}
        {...props}
      >
        {/* Interactive stage: cards are projected to flat 2D transforms and stacked by explicit z-index, so depth order is exact (no preserve-3d sorting artefacts) */}
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={() => { if (!dragRef.current.active) hoveredRef.current = null; }}
          onWheel={onWheel}
          style={{ position: "absolute", inset: 0, cursor: "grab", touchAction: "none" }}
        >
          <div style={{ position: "absolute", top: "50%", left: "50%", width: 0, height: 0, pointerEvents: "none" }}>
            {displayItems.map((item, idx) => {
              const isVideo = item.type === "video" || (!item.type && !item.src.match(/\.(jpg|jpeg|png|webp|gif|svg)$/i));
              return (
                <div
                  key={`${item.id || item.src}-${idx}`}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "touch" || dragRef.current.active) return;
                    hoveredRef.current = idx;
                    const v = videoRefs.current[idx];
                    if (unmuteOnHover && v) v.muted = false;
                  }}
                  onPointerLeave={() => {
                    if (hoveredRef.current === idx) hoveredRef.current = null;
                    const v = videoRefs.current[idx];
                    if (unmuteOnHover && v) v.muted = true;
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!dragRef.current.moved) handleCardSelect(item, idx);
                  }}
                  style={{
                    position: "absolute",
                    left: -size.w / 2,
                    top: -size.h / 2,
                    width: size.w,
                    height: size.h,
                    borderRadius: size.w < 85 ? 10 : 12,
                    overflow: "hidden",
                    backgroundColor: "#111",
                    border: `1.5px solid ${cardBorderColor || "var(--primary)"}`,
                    cursor: "pointer",
                    opacity: 0,
                    willChange: "transform, opacity, filter",
                  }}
                >
                  {isVideo ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[idx] = el;
                      }}
                      src={item.src}
                      poster={item.poster}
                      muted={muted}
                      loop={loop}
                      playsInline
                      preload="metadata"
                      style={{ width: "100%", height: "100%", objectFit: "cover", userSelect: "none", pointerEvents: "none" }}
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title || ""}
                      draggable={false}
                      style={{ width: "100%", height: "100%", objectFit: "cover", userSelect: "none", pointerEvents: "none" }}
                    />
                  )}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)", pointerEvents: "none" }} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Fullscreen Video / Image Preview Lightbox Modal */}
        {mounted && selectedItem && enablePopup && typeof document !== "undefined" && createPortal(
          <div
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-background/80 dark:bg-black/85 backdrop-blur-md p-3 sm:p-6 md:p-8 animate-in fade-in duration-200 cursor-pointer"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[90vh] w-auto h-auto overflow-hidden rounded-2xl bg-card text-card-foreground shadow-2xl animate-in zoom-in-95 duration-200 cursor-default flex flex-col items-center justify-center border border-border"
              style={{
                borderColor: cardBorderColor || undefined,
              }}
            >
              {/* Close Button with mobile-friendly touch area */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 z-30 size-9 sm:size-10 rounded-full bg-background/80 hover:bg-background text-foreground border border-border flex items-center justify-center transition-colors cursor-pointer shadow-md backdrop-blur-sm"
                aria-label="Close preview"
              >
                <X className="size-4 sm:size-5" />
              </button>

              {/* Media container */}
              <div className="relative max-h-[82vh] max-w-[92vw] overflow-hidden flex items-center justify-center bg-black/5 dark:bg-black rounded-2xl">
                {selectedItem.type === "video" || (!selectedItem.type && !selectedItem.src.match(/\.(jpg|jpeg|png|webp|gif|svg)$/i)) ? (
                  <video
                    key={selectedItem.src}
                    src={selectedItem.src}
                    poster={selectedItem.poster}
                    autoPlay
                    controls
                    loop
                    playsInline
                    className="max-h-[82vh] max-w-[92vw] w-auto h-auto object-contain rounded-2xl"
                    ref={(el) => {
                      if (el) {
                        el.play().catch(() => {
                          el.muted = true;
                          el.play().catch(() => {});
                        });
                      }
                    }}
                  />
                ) : (
                  <img
                    key={selectedItem.src}
                    src={selectedItem.src}
                    alt={selectedItem.title || ""}
                    className="max-h-[82vh] max-w-[92vw] w-auto h-auto object-contain rounded-2xl"
                  />
                )}
              </div>

              {/* Title footer if available */}
              {selectedItem.title && (
                <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none rounded-b-2xl">
                  <h4 className="text-sm sm:text-base font-semibold text-white drop-shadow">
                    {selectedItem.title}
                  </h4>
                  {selectedItem.description && (
                    <p className="text-xs sm:text-sm text-white/80 mt-1 drop-shadow leading-relaxed line-clamp-2">
                      {selectedItem.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
      </div>
    );
  },
);

VideoSphereGallery.displayName = "VideoSphereGallery";


// ------------------------------------------
// Video Sphere, in the section the Gallery used to wrap it in
// ------------------------------------------
export interface VideoSphereSectionProps extends React.HTMLAttributes<HTMLElement> {
  /** The sphere items. */
  items?: VideoSphereItem[];
  /** Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. */
  color?: string;
  /** Sphere radius in px. */
  radius?: number;
  /** Number of cards distributed around the sphere. */
  itemCount?: number;
  /** Speed of passive auto-rotation drift. */
  autoRotateSpeed?: number;
  /** Card width in px. */
  itemWidth?: number;
  /** Card height in px. */
  itemHeight?: number;
  /** 3D perspective depth in px. */
  perspective?: number;
  /** Max blur in px for cards on the far side of the sphere. */
  blurStrength?: number;
  /** Whether the sphere drifts on its own. */
  autoRotate?: boolean;
  /** Whether to unmute audio on card hover. */
  unmuteOnHover?: boolean;
  /** Maximum number of front-facing videos actively playing at once. */
  maxConcurrentVideos?: number;
  /** Scale multiplier on hover. */
  hoverScale?: number;
  /** Whether hovering zooms a card. */
  enableHoverScale?: boolean;
  /** Whether clicking opens a popup preview modal. */
  enablePopup?: boolean;
  /** Width in px of popup modal. */
  popupWidth?: number;
  /** Height in px of popup modal. */
  popupHeight?: number;
  /** Border color for sphere cards (defaults to theme color var(--primary)). */
  cardBorderColor?: string;
  /** Click callback for gallery cards. */
  onCardClick?: (item: VideoSphereItem, index: number) => void;
}

export const VideoSphereSection = forwardRef<HTMLElement, VideoSphereSectionProps>(
  (
    {
      items = DEFAULT_VIDEO_SPHERE_ITEMS,
      color,
      radius = 280,
      itemCount = 35,
      autoRotateSpeed = 0.0015,
      itemWidth = 110,
      itemHeight = 150,
      perspective = 1200,
      blurStrength = 12,
      autoRotate = true,
      unmuteOnHover = false,
      maxConcurrentVideos = 12,
      hoverScale = 1.05,
      enableHoverScale = true,
      enablePopup = true,
      popupWidth = 400,
      popupHeight = 500,
      cardBorderColor,
      onCardClick,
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
          <VideoSphereGallery
            items={items}
            radius={radius}
            itemCount={itemCount}
            autoRotateSpeed={autoRotateSpeed}
            itemWidth={itemWidth}
            itemHeight={itemHeight}
            perspective={perspective}
            blurStrength={blurStrength}
            autoRotate={autoRotate}
            muted={true}
            loop={true}
            unmuteOnHover={unmuteOnHover}
            maxConcurrentVideos={maxConcurrentVideos}
            hoverScale={hoverScale}
            enableHoverScale={enableHoverScale}
            enablePopup={enablePopup}
            popupWidth={popupWidth}
            popupHeight={popupHeight}
            cardBorderColor={cardBorderColor}
            color={color}
            onCardClick={onCardClick}
          />
        </div>
      </section>
    );
  },
);
VideoSphereSection.displayName = "VideoSphereSection";
