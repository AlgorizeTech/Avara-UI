"use client";

import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { Aperture, ArrowUpRight, Camera, Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { galleryAccentStyle, reelAccentStyle, type OrbitHighlight } from "@/components/custom/ui/gallery-kit";

export interface CircularReelItem {
  id?: string;
  name: string;
  category?: string;
  description?: string;
  image: string;
  href?: string;
}

export interface CircularReelProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: CircularReelItem[];
  color?: string;
  accentColor?: string;
  backgroundColor?: string;
  idleRotationSpeed?: number;
  scrollSensitivity?: number;
  ringThickness?: number;
  fontSize?: number;
  grayscale?: boolean;
  autoPlay?: boolean;
  onItemChange?: (item: CircularReelItem, index: number) => void;
}

export const DEFAULT_CIRCULAR_REEL_ITEMS: CircularReelItem[] = [
  {
    id: "reel-1",
    name: "Velvet Horizon",
    category: "Yosemite Valley",
    description: "Granite peaks glowing in the golden twilight above misty valley floor",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "reel-2",
    name: "Glass Relay",
    category: "Redwood Trail",
    description: "Ancient sequoias towering through filtered coastal morning rays",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
  },
  {
    id: "reel-3",
    name: "Noir Mist",
    category: "Mountain Peaks",
    description: "Monochrome layered ridges dissolving into distant cloud banks",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
  {
    id: "reel-4",
    name: "Driftline Rays",
    category: "Canopy Light",
    description: "Luminescent beams descending through mossy pine canopies",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
  },
  {
    id: "reel-5",
    name: "Pulse Emerald",
    category: "Verdant Highlands",
    description: "Vibrant rolling green bluffs descending toward serene shoreline",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg",
  },
  {
    id: "reel-6",
    name: "Cold Meridian",
    category: "Alpine Lake",
    description: "Crystalline glacial waters reflecting jagged snow-capped crests",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
  },
  {
    id: "reel-7",
    name: "Astra Wilds",
    category: "Open Range",
    description: "Solitary wanderer contemplating vast expanses of pristine tundra",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
  },
  {
    id: "reel-8",
    name: "Mono Summit",
    category: "Golden Ridge",
    description: "Sharp stone pinnacles bathed in amber warmth at sunrise",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
  },
  {
    id: "reel-9",
    name: "Lumen Cascade",
    category: "Forest Waterfall",
    description: "Rushing mountain falls carving through lush temperate rainforest",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790158813/photo-1433086966358-54859d0ed716-1790158812209.jpg",
  },
  {
    id: "reel-10",
    name: "Shadow Bloom",
    category: "Alpine Crest",
    description: "Majestic European peaks framed by drifting atmospheric shadows",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  },
];

export const DEFAULT_REEL_HIGHLIGHTS: OrbitHighlight[] = [
  { label: "Interactive circular dial" },
  { label: "Scroll & drag to spin", color: "#10b981" },
  { label: "Auto-crossfading preview", color: "#f59e0b" },
];


// ------------------------------------------
// Circular Reel Standalone Component
// ------------------------------------------
export const CircularReel = forwardRef<HTMLDivElement, CircularReelProps>(
  (
    {
      items = DEFAULT_CIRCULAR_REEL_ITEMS,
      color,
      accentColor,
      backgroundColor,
      idleRotationSpeed = 5,
      scrollSensitivity = 0.06,
      ringThickness = 37,
      fontSize = 12,
      grayscale = false,
      autoPlay = true,
      onItemChange,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
    const [activeIndex, setActiveIndex] = useState(0);
    const uid = React.useId().replace(/:/g, "-");

    const spinnerGroupRef = useRef<SVGGElement | null>(null);
    const indicatorGroupRef = useRef<SVGGElement | null>(null);

    const isDragging = useRef(false);
    const dragCenter = useRef({ x: 0, y: 0, lastAngle: 0 });

    const rotRef = useRef({
      currentIndicatorRotation: 0,
      targetIndicatorRotation: 0,
      currentSpinnerRotation: 0,
      targetSpinnerRotation: 0,
      direction: 1, // idle spin direction is fixed; scrolling only nudges
      lastTime: typeof performance !== "undefined" ? performance.now() : 0,
      lastIndex: 0,
      rafId: 0,
    });

    const itemsRef = useRef(items);
    itemsRef.current = items;
    const onItemChangeRef = useRef(onItemChange);
    onItemChangeRef.current = onItemChange;

    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
      const updateSize = () => {
        const w = el.clientWidth || 800;
        const h = el.clientHeight || Math.max(500, Math.min(w * 0.72, 680));
        setDimensions({ width: w, height: h });
      };
      updateSize();
      const observer = new ResizeObserver(updateSize);
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    const outerRadius = Math.max(120, Math.min(dimensions.width, dimensions.height) * 0.46);
    const thicknessPct = Math.max(10, Math.min(60, ringThickness));
    const innerRadius = outerRadius * (1 - thicknessPct / 100);
    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;

    // Animation frame loop: uniform constant-speed auto-spin + frame-rate-independent scroll smoothing
    useEffect(() => {
      const lerp = (start: number, target: number, factor: number) =>
        start + (target - start) * factor;

      const tick = (now: number) => {
        const state = rotRef.current;
        let dt = (now - state.lastTime) / 1000;
        state.lastTime = now;
        if (dt <= 0 || dt > 0.1) dt = 1 / 60;

        if (!isDragging.current && autoPlay) {
          // Advance both current and target linearly so auto-scroll is 100% constant speed (never speeds up or slows down)
          const autoDelta = idleRotationSpeed * 0.45 * state.direction * dt;
          state.targetIndicatorRotation += autoDelta;
          state.currentIndicatorRotation += autoDelta;
          state.targetSpinnerRotation -= autoDelta;
          state.currentSpinnerRotation -= autoDelta;
        }

        // Frame-rate-independent smoothing for user scroll / drag / click offsets
        const smoothFactor = 1 - Math.exp(-8 * dt);
        state.currentIndicatorRotation = lerp(
          state.currentIndicatorRotation,
          state.targetIndicatorRotation,
          smoothFactor,
        );
        state.currentSpinnerRotation = lerp(
          state.currentSpinnerRotation,
          state.targetSpinnerRotation,
          smoothFactor,
        );

        if (indicatorGroupRef.current) {
          const indAngle = state.currentIndicatorRotation % 360;
          indicatorGroupRef.current.setAttribute(
            "transform",
            `rotate(${indAngle} ${centerX} ${centerY})`,
          );
        }

        if (spinnerGroupRef.current) {
          const spinAngle = state.currentSpinnerRotation % 360;
          spinnerGroupRef.current.setAttribute(
            "transform",
            `rotate(${spinAngle} ${centerX} ${centerY})`,
          );
        }

        const total = itemsRef.current.length;
        if (total > 0) {
          const angleStep = 360 / total;
          const diff =
            ((state.currentIndicatorRotation - state.currentSpinnerRotation) % 360 + 360) % 360;
          const idx = Math.floor(diff / angleStep) % total;
          if (idx !== state.lastIndex) {
            state.lastIndex = idx;
            setActiveIndex(idx);
            onItemChangeRef.current?.(itemsRef.current[idx], idx);
          }
        }

        state.rafId = requestAnimationFrame(tick);
      };

      rotRef.current.lastTime = performance.now();
      rotRef.current.rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rotRef.current.rafId);
    }, [autoPlay, idleRotationSpeed, centerX, centerY]);

    // Wheel & Window Scroll listeners with speed-dependent rotation boost
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;

      let lastWheelTime = performance.now();

      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        const now = performance.now();
        const elapsed = Math.max(8, now - lastWheelTime);
        lastWheelTime = now;

        const rawDelta = e.deltaY;
        if (Math.abs(rawDelta) < 0.1) return;


        // Calculate scroll speed (px/ms) so faster scrolling spins significantly more
        const wheelSpeed = Math.abs(rawDelta) / elapsed;
        const speedMultiplier = 1 + Math.min(wheelSpeed * 1.1 + Math.abs(rawDelta) / 60, 5);
        const delta = rawDelta * scrollSensitivity * speedMultiplier;

        rotRef.current.targetIndicatorRotation += delta;
        rotRef.current.targetSpinnerRotation -= delta;
      };

      let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
      let lastScrollTime = performance.now();

      const onWindowScroll = () => {
        const now = performance.now();
        const dy = window.scrollY - lastScrollY;
        const elapsed = Math.max(8, now - lastScrollTime);
        lastScrollY = window.scrollY;
        lastScrollTime = now;

        if (Math.abs(dy) < 1) return;

        const pageScrollSpeed = Math.abs(dy) / elapsed;
        const speedMultiplier = 1 + Math.min(pageScrollSpeed * 1.5, 4.5);
        const delta = dy * scrollSensitivity * 0.8 * speedMultiplier;

        rotRef.current.targetIndicatorRotation += delta;
        rotRef.current.targetSpinnerRotation -= delta;
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("scroll", onWindowScroll, { passive: true });
      return () => {
        el.removeEventListener("wheel", onWheel);
        window.removeEventListener("scroll", onWindowScroll);
      };
    }, [scrollSensitivity]);

    // Pointer Drag handlers
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      isDragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI);
      dragCenter.current = { x: cx, y: cy, lastAngle: angle };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging.current) return;
      const { x: cx, y: cy, lastAngle } = dragCenter.current;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI);
      let delta = angle - lastAngle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      rotRef.current.targetSpinnerRotation += delta;
      rotRef.current.targetIndicatorRotation -= delta * 0.25;
      dragCenter.current.lastAngle = angle;
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      isDragging.current = false;
      try {
        (e.currentTarget as Element).releasePointerCapture?.(e.pointerId);
      } catch {}
    };

    const handleSegmentClick = (index: number) => {
      const total = items.length;
      if (total === 0) return;
      const angleStep = 360 / total;
      const targetAngle = (index + 0.5) * angleStep;
      rotRef.current.targetSpinnerRotation =
        rotRef.current.currentIndicatorRotation - targetAngle;
    };

    const count = items.length;
    const d = (2 * Math.PI) / (count || 1);

    const segments = useMemo(() => {
      return items.map((item, i) => {
        const startAngle = i * d - Math.PI / 2;
        const endAngle = (i + 1) * d - Math.PI / 2;
        const midAngle = (startAngle + endAngle) / 2;

        const x1 = centerX + outerRadius * Math.cos(startAngle);
        const y1 = centerY + outerRadius * Math.sin(startAngle);
        const x2 = centerX + outerRadius * Math.cos(endAngle);
        const y2 = centerY + outerRadius * Math.sin(endAngle);
        const x3 = centerX + innerRadius * Math.cos(endAngle);
        const y3 = centerY + innerRadius * Math.sin(endAngle);
        const x4 = centerX + innerRadius * Math.cos(startAngle);
        const y4 = centerY + innerRadius * Math.sin(startAngle);

        const pathD = `M ${x1} ${y1} A ${outerRadius} ${outerRadius} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 0 0 ${x4} ${y4} Z`;

        const midRadius = (innerRadius + outerRadius) / 2;
        const midX = centerX + Math.cos(midAngle) * midRadius;
        const midY = centerY + Math.sin(midAngle) * midRadius;
        const imgW = outerRadius * d * 1.38;
        const imgH = (outerRadius - innerRadius) * 1.38;
        const imgRot = (midAngle * 180) / Math.PI + 90;

        return {
          item,
          index: i,
          pathD,
          midX,
          midY,
          imgW,
          imgH,
          imgRot,
        };
      });
    }, [items, d, centerX, centerY, outerRadius, innerRadius]);

    const activeItem = items[activeIndex] ?? items[0];
    const accent = "var(--reel-accent, #ffffff)";
    const accentFg = "var(--reel-accent-fg, #09090b)";
    const tickCount = 90;
    const tickR = outerRadius + 7;
    const compact = innerRadius < 130;

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          isDragging.current = false;
        }}
        style={{
          ...reelAccentStyle(color ?? accentColor),
          ...(backgroundColor ? { backgroundColor } : {}),
          ...style,
        }}
        className={cn(
          "relative isolate flex h-[400px] sm:h-[600px] md:h-[660px] lg:h-[720px] w-full select-none cursor-grab active:cursor-grabbing items-center justify-center overflow-hidden rounded-2xl bg-neutral-950",
          className,
        )}
        {...props}
      >
        {/* Full-bleed active photo, darkened so the dial and HUD always read */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          {items.map((item, idx) => (
            <div
              key={item.id ?? item.name + idx}
              className={cn("absolute inset-0", idx === activeIndex ? "opacity-100" : "opacity-0")}
              style={{ filter: grayscale ? "saturate(0)" : undefined }}
            >
              <img src={item.image} alt="" className="size-full scale-105 object-cover object-center" />
            </div>
          ))}
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
        </div>

        {/* SVG Segmented Wheel */}
        <svg
          className="absolute inset-0 size-full pointer-events-auto"
          style={{ filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.5))" }}
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
          aria-label="Circular reel spinner"
        >
          <defs>
            {segments.map((seg) => (
              <clipPath key={`clip-${uid}-${seg.index}`} id={`reel-clip-${uid}-${seg.index}`}>
                <path d={seg.pathD} />
              </clipPath>
            ))}
            <linearGradient id={`reel-sheen-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Glass bed under the ring */}
          <circle
            cx={centerX}
            cy={centerY}
            r={outerRadius + 1}
            fill="rgba(0,0,0,0.28)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
            className="pointer-events-none"
          />

          {/* Rotating Spinner Group */}
          <g ref={spinnerGroupRef}>
            {segments.map((seg) => {
              const isSelected = seg.index === activeIndex;
              return (
                <g
                  key={seg.index}
                  clipPath={`url(#reel-clip-${uid}-${seg.index})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSegmentClick(seg.index);
                  }}
                  className="cursor-pointer"
                >
                  <image
                    href={seg.item.image}
                    width={seg.imgW}
                    height={seg.imgH}
                    x={seg.midX - seg.imgW / 2}
                    y={seg.midY - seg.imgH / 2}
                    preserveAspectRatio="xMidYMid slice"
                    transform={`rotate(${seg.imgRot} ${seg.midX} ${seg.midY})`}
                    style={{ filter: grayscale ? "saturate(0)" : undefined }}
                  />
                  {/* Dim the idle tiles so the selected one carries the light */}
                  <path
                    d={seg.pathD}
                    fill="#000"
                    fillOpacity={isSelected ? 0 : 0.42}
                    style={{ transition: "fill-opacity 400ms ease" }}
                  />
                  <path
                    d={seg.pathD}
                    fill={`url(#reel-sheen-${uid})`}
                    opacity={isSelected ? 0.6 : 0.25}
                  />
                  <path
                    d={seg.pathD}
                    fill="none"
                    stroke={isSelected ? accent : "rgba(255,255,255,0.22)"}
                    strokeWidth={isSelected ? 2 : 0.75}
                    strokeLinejoin="round"
                    style={{ transition: "stroke 300ms ease" }}
                  />
                </g>
              );
            })}
          </g>

          {/* Outer & inner rim hairlines */}
          <circle cx={centerX} cy={centerY} r={outerRadius} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" className="pointer-events-none" />
          <circle cx={centerX} cy={centerY} r={innerRadius} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" className="pointer-events-none" />
          <circle
            cx={centerX}
            cy={centerY}
            r={Math.max(40, innerRadius - 14)}
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
            strokeDasharray="1 7"
            strokeLinecap="round"
            className="pointer-events-none"
          />

          {/* Rotating bezel: tick scale + pointer */}
          <g ref={indicatorGroupRef} className="pointer-events-none">
            {Array.from({ length: tickCount }, (_, t) => {
              const a = (t / tickCount) * Math.PI * 2;
              const long = t % 5 === 0;
              const r2 = tickR + (long ? 7 : 3.5);
              return (
                <line
                  key={t}
                  x1={centerX + Math.cos(a) * tickR}
                  y1={centerY + Math.sin(a) * tickR}
                  x2={centerX + Math.cos(a) * r2}
                  y2={centerY + Math.sin(a) * r2}
                  stroke="rgba(255,255,255,0.6)"
                  strokeOpacity={long ? 0.75 : 0.35}
                  strokeWidth={long ? 1.25 : 1}
                  strokeLinecap="round"
                />
              );
            })}
            <path
              d={`M ${centerX} ${centerY - outerRadius + 4} l -7 -15 h 14 Z`}
              fill={accent}
              stroke="rgba(0,0,0,0.35)"
              strokeWidth="1"
              strokeLinejoin="round"
              style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.6))" }}
            />
          </g>
        </svg>

        {/* Center HUD */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
          style={{ maxWidth: `${Math.min(300, Math.max(130, Math.round(innerRadius * 1.5)))}px` }}
        >
          <div
            className="absolute -inset-x-6 -inset-y-8 -z-10 bg-[radial-gradient(closest-side,rgba(0,0,0,0.6),transparent)]"
            aria-hidden
          />

          <div className="flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-white/75">
            <Compass className="size-3 shrink-0" style={{ color: accent }} />
            <span className="truncate max-w-[110px] sm:max-w-[170px]">{activeItem?.category || "Featured"}</span>
          </div>

          <div className="mt-2 flex max-w-full items-center justify-center gap-2 text-white">
            <h3
              className="truncate font-semibold leading-tight tracking-tight [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
              style={{ fontSize: compact ? 16 : Math.round(fontSize * 1.9) }}
            >
              {activeItem?.name || "Widget"}
            </h3>
            <span
              className="inline-flex size-5 sm:size-6 shrink-0 items-center justify-center rounded-full shadow-md"
              style={{ backgroundColor: accent, color: accentFg }}
            >
              <ArrowUpRight className="size-3 sm:size-3.5" />
            </span>
          </div>

          <div className="my-2.5 h-px w-10" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

          {activeItem?.description && innerRadius >= 85 && (
            <p className="line-clamp-2 w-full text-[10px] sm:text-xs leading-relaxed text-white/75 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
              {activeItem.description}
            </p>
          )}

          <div className="mt-2.5 flex items-center justify-center gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest tabular-nums text-white/70">
            <span className="text-white">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="text-white/45"> / {String(items.length).padStart(2, "0")}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <span className="size-0.5 rounded-full bg-white/40" />
              <Aperture className="size-3" style={{ color: accent }} />f/1.8
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <span className="size-0.5 rounded-full bg-white/40" />
              <Camera className="size-3" style={{ color: accent }} />
              {24 + (activeIndex % 4) * 12}mm
            </span>
          </div>
        </div>
      </div>
    );
  },
);


CircularReel.displayName = "CircularReel";


// ------------------------------------------
// Circular Reel, in the section the Gallery used to wrap it in
// ------------------------------------------
export interface CircularReelSectionProps extends React.HTMLAttributes<HTMLElement> {
  /** The reel items. */
  items?: CircularReelItem[];
  /** Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. */
  color?: string;
  /** Degrees per second of idle passive rotation. */
  idleRotationSpeed?: number;
  /** Wheel / scroll delta multiplier. */
  scrollSensitivity?: number;
  /** Donut ring thickness percentage (10 to 60). */
  ringThickness?: number;
  /** Filter images with grayscale preview. */
  grayscale?: boolean;
  /** Auto-swapping preview. */
  autoPlay?: boolean;
}

export const CircularReelSection = forwardRef<HTMLElement, CircularReelSectionProps>(
  (
    {
      items = DEFAULT_CIRCULAR_REEL_ITEMS,
      color,
      idleRotationSpeed = 5,
      scrollSensitivity = 0.06,
      ringThickness = 37,
      grayscale = false,
      autoPlay = true,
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
          "relative flex w-full select-none items-center justify-center overflow-hidden",
          className,
        )}
        {...props}
      >
        <div className="relative z-10 w-full">
          <CircularReel
            items={items}
            color={color}
            idleRotationSpeed={idleRotationSpeed}
            scrollSensitivity={scrollSensitivity}
            ringThickness={ringThickness}
            grayscale={grayscale}
            autoPlay={autoPlay}
          />
        </div>
      </section>
    );
  },
);
CircularReelSection.displayName = "CircularReelSection";
