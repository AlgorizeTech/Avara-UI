"use client";

import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Aperture, ArrowUpRight, Camera, Compass, MapPin, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { animate, motion } from "motion/react";

// ==========================================
// ORBIT GALLERY & CIRCULAR REEL
// A dynamic visual showcase featuring:
// 1. Orbit Ring: revolving 3D circular photo carousel with upright rotation and mouse trail.
// 2. Circular Reel: interactive scroll-driven dial with passive rotation,
//    tangential segmented ring slices, and auto-crossfading preview.
// ==========================================

export interface OrbitHighlight {
  label: string;
  /** Colour of the dot before the label; the accent by default. */
  color?: string;
}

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

export interface PillCarouselItem {
  id?: string;
  image: string | { src: string; alt?: string };
  tooltipText?: string;
  link?: string;
}

export interface PillCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: PillCarouselItem[];
  color?: string;
  backgroundColor?: string;
  cardBorderRadius?: number;
  cardShadow?: string;
  activeBorderWidth?: number;
  activeBorderColor?: string;
  transitionDuration?: number;
  hoverScale?: number;
  hoverBrightness?: number;
  /** Controls whether pills slide automatically (true) or only when clicked (false). Defaults to true. */
  autoSlide?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  tooltipText?: string;
  tooltipBackgroundColor?: string;
  tooltipTextColor?: string;
  tooltipPadding?: string;
  tooltipFontSize?: number;
  tooltipBorderRadius?: number;
  tooltipShadow?: string;
  linkNewTab?: boolean;
  onTooltipClick?: (item: PillCarouselItem, index: number) => void;
}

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

const ARC_EDGE_FADE = "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)";

export interface GalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Gallery variant: "orbit" | "orbit-gallery" (circular revolving ring), "circular-reel" (interactive scroll-driven spinner), "pill-carousel" (3D layered pill carousel), "arc-carousel" / "arc-carousel-gallery" (3D cylindrical arc carousel), or "video-sphere" / "video-sphere-gallery" (interactive 3D video sphere showcase). */
  variant?: "orbit" | "orbit-gallery" | "circular-reel" | "pill-carousel" | "arc-carousel" | "arc-carousel-gallery" | "video-sphere" | "video-sphere-gallery";
  /** The photographs on the orbit ring, in orbit order. */
  images?: string[];
  /** Seconds for one full revolution of the orbit ring. */
  duration?: number;
  /** Accent colour — a preset name (indigo, rose, emerald, zinc) or any CSS colour. */
  color?: string;

  /** Grid gap in px for the arc-carousel variant. */
  gap?: number;
  /** Auto-swapping state for the reel / pill-carousel / arc-carousel variants. */
  autoPlay?: boolean;

  // Circular Reel specific props
  /** Reel items for the "circular-reel" variant. */
  reelItems?: CircularReelItem[];
  /** Degrees per second of idle passive rotation. */
  idleRotationSpeed?: number;
  /** Wheel / scroll delta multiplier. */
  scrollSensitivity?: number;
  /** Donut ring thickness percentage (10 to 60). */
  ringThickness?: number;
  /** Filter images with grayscale preview. */
  grayscale?: boolean;

  // 3D Pill Carousel specific props
  /** Pill items for the "pill-carousel" variant. */
  pillItems?: PillCarouselItem[];
  /** Pill card border radius in px. */
  cardBorderRadius?: number;
  /** Active center pill border width in px. */
  activeBorderWidth?: number;
  /** Active center pill border color (defaults to theme primary/accent). */
  activeBorderColor?: string;
  /** Transition duration in seconds for pill movement. */
  transitionDuration?: number;
  /** Scale multiplier when hovering peripheral pills. */
  hoverScale?: number;
  /** Brightness multiplier when hovering peripheral pills. */
  hoverBrightness?: number;
  /** Controls whether pills slide automatically (true) or only on click (false). Defaults to true. */
  autoSlide?: boolean;
  /** Auto-play interval in ms for the pill carousel. */
  autoPlayInterval?: number;
  /** Default fallback tooltip CTA text. */
  tooltipText?: string;
  /** Tooltip background color (defaults to theme primary/accent). */
  tooltipBackgroundColor?: string;
  /** Tooltip text color (defaults to theme primary-foreground). */
  tooltipTextColor?: string;

  // Arc Carousel specific props
  /** Items for the "arc-carousel" variant. */
  arcItems?: ArcCarouselItem[];
  /** Width of each card in px (defaults to 220). */
  cardSize?: number;
  /** Height of each card in px (defaults to cardSize * 1.32). */
  cardHeight?: number;
  /** Curvature value from -300 to 300 (negative is concave, 0 is flat, positive is convex). Defaults to -200. */
  curve?: number;
  /** 3D perspective depth in px (defaults to 1200). */
  perspective?: number;
  /** Auto-scroll rotation speed (defaults to 0.22). */
  autoScrollSpeed?: number;
  /** Drag sensitivity multiplier (defaults to 1.2). */
  dragSpeed?: number;
  /** Momentum inertia friction (0 to 1, defaults to 0.75). */
  inertia?: number;
  /** Card border radius in px for the arc carousel. */
  borderRadius?: number;

  // Video Sphere specific props
  /** Items for the "video-sphere" variant. */
  sphereItems?: VideoSphereItem[];
  /** Sphere radius in px (defaults to 280). */
  radius?: number;
  /** Number of cards distributed around the sphere (defaults to 30). */
  itemCount?: number;
  /** Speed of passive auto-rotation drift (defaults to 0.0015). */
  autoRotateSpeed?: number;
  /** Card width in px (defaults to 120). */
  itemWidth?: number;
  /** Card height in px (defaults to 165). */
  itemHeight?: number;
  /** Max blur in px for cards on the far side of the sphere (defaults to 12). */
  blurStrength?: number;
  /** Whether to unmute audio on card hover (defaults to false). */
  unmuteOnHover?: boolean;
  /** Maximum number of front-facing videos actively playing at once (defaults to 12). */
  maxConcurrentVideos?: number;
  /** Whether hovering zooms a card (defaults to true). */
  enableHoverScale?: boolean;
  /** Whether clicking opens a popup preview modal (defaults to true). */
  enablePopup?: boolean;
  /** Width in px of popup modal (defaults to 480). */
  popupWidth?: number;
  /** Height in px of popup modal (defaults to 500). */
  popupHeight?: number;
  /** Border color for sphere cards (defaults to theme color var(--primary)). */
  cardBorderColor?: string;
  /** Click callback for gallery cards. */
  onCardClick?: (item: any, index: number) => void;
}

export type OrbitGalleryProps = GalleryProps;

// ------------------------------------------
// Accent colour: keep it readable on both light and dark surfaces.
// ------------------------------------------
type Rgb = [number, number, number];

const LIGHT_SURFACE_LUM = 1;
const DARK_SURFACE_LUM = 0.003;
const MIN_CONTRAST = 3;

const parseColor = (input: string): Rgb | null => {
  const hex = input.trim().replace(/^#/, "");
  if (/^[a-f\d]{3}$/i.test(hex)) {
    const [r, g, b] = hex.split("");
    return [parseInt(r + r, 16), parseInt(g + g, 16), parseInt(b + b, 16)];
  }
  if (/^[a-f\d]{6}$/i.test(hex)) {
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  }
  const m = input.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  return m ? [+m[1], +m[2], +m[3]] : null;
};

const relLuminance = ([r, g, b]: Rgb) => {
  const f = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const ensureContrast = (rgb: Rgb, surfaceLum: number, target: 0 | 255): Rgb => {
  let out = rgb;
  for (let i = 0; i < 16; i++) {
    if (contrast(relLuminance(out), surfaceLum) >= MIN_CONTRAST) break;
    out = out.map((v) => Math.round(v + (target - v) * 0.12)) as Rgb;
  }
  return out;
};

const toCss = ([r, g, b]: Rgb) => `rgb(${r}, ${g}, ${b})`;

const PRESETS: Record<string, string> = {
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#18181b",
};

function accentStyle(color?: string): React.CSSProperties {
  const resolved = !color || color === "primary" || color === "default" ? undefined : (PRESETS[color] ?? color);
  const rgb = resolved ? parseColor(resolved) : null;
  return {
    "--hero-accent-text": rgb
      ? `light-dark(${toCss(ensureContrast(rgb, LIGHT_SURFACE_LUM, 0))}, ${toCss(ensureContrast(rgb, DARK_SURFACE_LUM, 255))})`
      : "var(--primary)",
    ...(resolved ? { "--primary": resolved } : {}),
    ...(rgb ? { "--primary-foreground": relLuminance(rgb) > 0.45 ? "#09090b" : "#ffffff" } : {}),
  } as React.CSSProperties;
}

// Accent for UI that sits on photos (always a dark scrim). The theme's primary is
// near-black in light mode, so it can't be used directly there.
function reelAccentStyle(color?: string): React.CSSProperties {
  const resolved = !color || color === "primary" || color === "default" ? undefined : (PRESETS[color] ?? color);
  const rgb = resolved ? parseColor(resolved) : null;
  if (!rgb) {
    return {
      "--reel-accent": "light-dark(var(--background), var(--primary))",
      "--reel-accent-fg": "light-dark(var(--foreground), var(--primary-foreground))",
    } as React.CSSProperties;
  }
  const onDark = ensureContrast(rgb, DARK_SURFACE_LUM, 255);
  return {
    "--reel-accent": toCss(onDark),
    "--reel-accent-fg": relLuminance(onDark) > 0.45 ? "#09090b" : "#ffffff",
  } as React.CSSProperties;
}

// ------------------------------------------
// Defaults
// ------------------------------------------
const DEFAULT_IMAGES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg", // Yosemite
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg", // Sunlit forest path
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg", // Mountain fog
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg", // Forest sunbeam
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg", // Green valley
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg", // Mountain lake
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg", // Wilderness
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg", // Peak at sunset
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg", // Autumn stream
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg", // Tropical coast
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790158813/photo-1433086966358-54859d0ed716-1790158812209.jpg", // Waterfall
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg", // Alps
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145142/photo-1500530855697-b586d89ba3ee-1790145143493.jpg", // Golden lake
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790148863/photo-1473448912268-2022ce9509d8-1790148865110.jpg", // Pine forest
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790158814/photo-1518495973542-4542c06a5843-1790158812213.jpg", // Sunlit trees
];

export const DEFAULT_HIGHLIGHTS: OrbitHighlight[] = [
  { label: "15 hand-picked scenes" },
  { label: "Full-circle rotation", color: "#10b981" },
  { label: "Holds still on hover", color: "#f59e0b" },
];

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

export const DEFAULT_PILL_CAROUSEL_ITEMS: PillCarouselItem[] = [
  {
    id: "pill-1",
    image: {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
      alt: "Daily Rituals",
    },
    tooltipText: "Daily Rituals",
    link: "",
  },
  {
    id: "pill-2",
    image: {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
      alt: "Slow Living",
    },
    tooltipText: "Slow Living",
    link: "",
  },
  {
    id: "pill-3",
    image: {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
      alt: "Explore",
    },
    tooltipText: "Explore",
    link: "",
  },
  {
    id: "pill-4",
    image: {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
      alt: "Morning Flow",
    },
    tooltipText: "Morning Flow",
    link: "",
  },
  {
    id: "pill-5",
    image: {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
      alt: "Soft Focus",
    },
    tooltipText: "Soft Focus",
    link: "",
  },
];

export const DEFAULT_PILL_HIGHLIGHTS: OrbitHighlight[] = [
  { label: "3D layered pill cards" },
  { label: "Click to focus & keyboard nav", color: "#10b981" },
  { label: "Animated tooltip CTA", color: "#f59e0b" },
];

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
            <CompassIcon className="size-3 shrink-0" style={{ color: accent }} />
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
              <ArrowUpRightIcon className="size-3 sm:size-3.5" />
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
              <ApertureIcon className="size-3" style={{ color: accent }} />f/1.8
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <span className="size-0.5 rounded-full bg-white/40" />
              <CameraIcon className="size-3" style={{ color: accent }} />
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
// 3D Pill Carousel Standalone Component
// ------------------------------------------
export const ThreeDPillCarousel = forwardRef<HTMLDivElement, PillCarouselProps>(
  (
    {
      items = DEFAULT_PILL_CAROUSEL_ITEMS,
      color,
      backgroundColor,
      cardBorderRadius = 200,
      cardShadow = "0 20px 60px rgba(0, 0, 0, 0.3)",
      activeBorderWidth = 6,
      activeBorderColor,
      transitionDuration = 0.6,
      hoverScale = 1.05,
      hoverBrightness = 1.15,
      autoSlide,
      autoPlay = true,
      autoPlayInterval = 3000,
      tooltipText = "View Details",
      tooltipBackgroundColor,
      tooltipTextColor,
      tooltipPadding = "12px 24px",
      tooltipFontSize = 14,
      tooltipBorderRadius = 50,
      tooltipShadow = "0 4px 12px rgba(0, 0, 0, 0.15)",
      linkNewTab = true,
      onTooltipClick,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [tooltipHovered, setTooltipHovered] = useState(false);
    const [tooltipPressed, setTooltipPressed] = useState(false);

    const shouldAutoSlide = autoSlide ?? autoPlay ?? true;

    const validItems = useMemo(
      () =>
        items.filter((item) => {
          const src = typeof item?.image === "string" ? item.image : item?.image?.src;
          return Boolean(src);
        }),
      [items],
    );

    const openLink = (url?: string) => {
      if (!url || typeof window === "undefined") return;
      if (linkNewTab) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = url;
      }
    };

    const handleNext = () => {
      if (validItems.length === 0) return;
      React.startTransition(() => {
        setCurrentIndex((prev) => (prev + 1) % validItems.length);
      });
    };

    const handlePrev = () => {
      if (validItems.length === 0) return;
      React.startTransition(() => {
        setCurrentIndex((prev) => (prev - 1 + validItems.length) % validItems.length);
      });
    };

    const handleCardClick = (index: number) => {
      React.startTransition(() => {
        setCurrentIndex(index);
      });
    };

    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          handleNext();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          handlePrev();
        }
      };
      if (typeof window !== "undefined") {
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
      }
    }, [validItems.length]);

    useEffect(() => {
      if (!shouldAutoSlide || validItems.length <= 1) return;
      const interval = setInterval(() => {
        React.startTransition(() => {
          setCurrentIndex((prev) => (prev + 1) % validItems.length);
        });
      }, autoPlayInterval);
      return () => clearInterval(interval);
    }, [shouldAutoSlide, autoPlayInterval, validItems.length]);

    const getCardStyle = (index: number): React.CSSProperties => {
      const total = validItems.length;
      const diff = (index - currentIndex + total) % total;
      const isHovered = hoveredIndex === index;

      if (diff === 0) {
        return {
          transform: "translateX(-50%) translateY(-50%) scale(1)",
          zIndex: 50,
          opacity: 1,
          left: "50%",
          top: "53%",
          filter: "blur(0px) brightness(1)",
        };
      }
      if (diff === 1 || diff === -total + 1) {
        return {
          transform: `translateX(-50%) translateY(-50%) scale(${isHovered ? 0.85 * hoverScale : 0.85})`,
          zIndex: 40,
          opacity: isHovered ? 1 : 0.95,
          left: "88%",
          top: "39%",
          filter: `blur(0.5px) brightness(${isHovered ? hoverBrightness : 1})`,
        };
      }
      if (diff === 2 || diff === -total + 2) {
        return {
          transform: `translateX(-50%) translateY(-50%) scale(${isHovered ? 0.7 * hoverScale : 0.7})`,
          zIndex: 30,
          opacity: isHovered ? 0.9 : 0.85,
          left: "122%",
          top: "27%",
          filter: `blur(1.5px) brightness(${isHovered ? hoverBrightness : 1})`,
        };
      }
      if (diff === total - 1 || diff === -1) {
        return {
          transform: `translateX(-50%) translateY(-50%) scale(${isHovered ? 0.85 * hoverScale : 0.85})`,
          zIndex: 40,
          opacity: isHovered ? 1 : 0.95,
          left: "12%",
          top: "64%",
          filter: `blur(0.5px) brightness(${isHovered ? hoverBrightness : 1})`,
        };
      }
      if (diff === total - 2 || diff === -2) {
        return {
          transform: `translateX(-50%) translateY(-50%) scale(${isHovered ? 0.7 * hoverScale : 0.7})`,
          zIndex: 30,
          opacity: isHovered ? 0.9 : 0.85,
          left: "-22%",
          top: "74%",
          filter: `blur(1.5px) brightness(${isHovered ? hoverBrightness : 1})`,
        };
      }
      return {
        transform: "translateX(-50%) translateY(-50%) scale(0.5)",
        zIndex: 10,
        opacity: 0,
        left: "50%",
        top: "53%",
        filter: "blur(3px) brightness(1)",
      };
    };

    const effectiveBorderColor = activeBorderColor || "var(--hero-accent-text, var(--primary))";
    const effectiveTooltipBg = tooltipBackgroundColor || "var(--hero-accent-text, var(--primary))";
    const effectiveTooltipText = tooltipTextColor || "var(--primary-foreground)";

    if (validItems.length === 0) {
      return (
        <div
          ref={ref}
          style={{ ...style, ...(backgroundColor ? { backgroundColor } : {}) }}
          className={cn(
            "relative flex h-[540px] sm:h-[640px] md:h-[700px] w-full items-center justify-center rounded-2xl text-foreground text-base transition-colors duration-300",
            className,
          )}
          {...props}
        >
          Add images to the carousel
        </div>
      );
    }

    const currentItem = validItems[currentIndex];

    return (
      <div
        ref={ref}
        style={{
          ...accentStyle(color),
          ...(backgroundColor ? { backgroundColor } : {}),
          ...style,
        }}
        className={cn(
          "relative h-[420px] xs:h-[480px] sm:h-[580px] md:h-[680px] lg:h-[740px] w-full select-none overflow-hidden rounded-2xl text-foreground transition-colors duration-300",
          className,
        )}
        {...props}
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes pillTooltipEnter {
                from {
                  opacity: 0;
                  transform: translate(-50%, 20px) scale(0.8);
                }
                to {
                  opacity: 1;
                  transform: translate(-50%, 0px) scale(1);
                }
              }
            `,
          }}
        />

        {/* Center Pill Column Stage */}
        <div className="absolute left-1/2 top-1/2 h-full w-[155px] xs:w-[195px] sm:w-[245px] md:w-[275px] lg:w-[290px] -translate-x-1/2 -translate-y-1/2">
          {validItems.map((item, index) => {
            const cardStyle = getCardStyle(index);
            const isCenter = (index - currentIndex + validItems.length) % validItems.length === 0;
            const imgSrc = typeof item.image === "string" ? item.image : item.image?.src || "";
            const imgAlt =
              typeof item.image === "string"
                ? item.tooltipText || `Carousel image ${index + 1}`
                : item.image?.alt || item.tooltipText || "Carousel image";

            return (
              <div
                key={item.id ?? index}
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "75%",
                  ...cardStyle,
                  transition: `all ${transitionDuration}s cubic-bezier(0.4, 0, 0.2, 1)`,
                  cursor: "pointer",
                }}
                onClick={() => {
                  if (isCenter) {
                    openLink(item.link);
                  } else {
                    handleCardClick(index);
                  }
                }}
                onMouseEnter={() => !isCenter && setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: `${cardBorderRadius}px`,
                    overflow: "hidden",
                    boxShadow:
                      hoveredIndex === index && !isCenter
                        ? "0 25px 70px rgba(0, 0, 0, 0.4)"
                        : cardShadow,
                    transition: "box-shadow 0.3s ease",
                    border: isCenter
                      ? `${activeBorderWidth}px solid ${effectiveBorderColor}`
                      : "none",
                  }}
                >
                  <img
                    src={imgSrc}
                    alt={imgAlt}
                    draggable={false}
                    className="size-full object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Tooltip CTA above Center Pill */}
        {validItems.length > 0 && (
          <button
            key={currentIndex}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (currentItem?.link) {
                openLink(currentItem.link);
              } else if (onTooltipClick && currentItem) {
                onTooltipClick(currentItem, currentIndex);
              } else {
                handleNext();
              }
            }}
            onMouseEnter={() => setTooltipHovered(true)}
            onMouseLeave={() => {
              setTooltipHovered(false);
              setTooltipPressed(false);
            }}
            onMouseDown={() => setTooltipPressed(true)}
            onMouseUp={() => setTooltipPressed(false)}
            style={{
              position: "absolute",
              top: "calc(15.5% - 52px)",
              left: "50%",
              transform: `translate(-50%, 0px) scale(${tooltipPressed ? 0.95 : tooltipHovered ? 1.05 : 1})`,
              backgroundColor: effectiveTooltipBg,
              color: effectiveTooltipText,
              padding: tooltipPadding,
              borderRadius: `${tooltipBorderRadius}px`,
              border: "none",
              cursor: "pointer",
              fontSize: `${tooltipFontSize}px`,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              boxShadow: tooltipHovered
                ? "0 8px 24px rgba(0, 0, 0, 0.25)"
                : tooltipShadow,
              transition: "box-shadow 0.3s ease, transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
              animation: "pillTooltipEnter 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              zIndex: 100,
              whiteSpace: "nowrap",
            }}
          >
            {currentItem?.tooltipText || tooltipText}
            <div
              style={{
                position: "absolute",
                bottom: "-8px",
                left: "50%",
                transform: "translateX(-50%)",
                width: 0,
                height: 0,
                borderLeft: "8px solid transparent",
                borderRight: "8px solid transparent",
                borderTop: `8px solid ${effectiveTooltipBg}`,
              }}
            />
          </button>
        )}
      </div>
    );
  },
);

ThreeDPillCarousel.displayName = "ThreeDPillCarousel";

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
          ...accentStyle(color),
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
        style={{ ...accentStyle(color), ...style }}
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
// Root Gallery
// ------------------------------------------
export const Gallery = forwardRef<HTMLElement, GalleryProps>(
  (
    {
      variant = "orbit",
      images = DEFAULT_IMAGES,
      duration = 36,
      color,
      className,
      style,
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
      // Arc specific
      gap = 12,
      autoPlay = true,
      // Reel specific
      reelItems = DEFAULT_CIRCULAR_REEL_ITEMS,
      idleRotationSpeed = 5,
      scrollSensitivity = 0.06,
      ringThickness = 37,
      grayscale = false,
      // 3D Pill Carousel specific
      pillItems = DEFAULT_PILL_CAROUSEL_ITEMS,
      cardBorderRadius = 200,
      activeBorderWidth = 6,
      activeBorderColor,
      transitionDuration = 0.6,
      hoverScale = 1.05,
      hoverBrightness = 1.15,
      autoSlide = true,
      autoPlayInterval = 3000,
      tooltipText = "View Details",
      tooltipBackgroundColor,
      tooltipTextColor,
      // Arc Carousel specific
      arcItems = DEFAULT_ARC_CAROUSEL_ITEMS,
      cardSize = 220,
      cardHeight,
      curve = -200,
      perspective = 1200,
      autoScrollSpeed = 0.22,
      dragSpeed = 1.2,
      inertia = 0.75,
      borderRadius = 20,
      // Video Sphere specific
      sphereItems = DEFAULT_VIDEO_SPHERE_ITEMS,
      radius = 280,
      itemCount = 35,
      autoRotateSpeed = 0.0015,
      itemWidth = 110,
      itemHeight = 150,
      blurStrength = 12,
      unmuteOnHover = false,
      maxConcurrentVideos = 12,
      enableHoverScale = true,
      enablePopup = true,
      popupWidth = 400,
      popupHeight = 500,
      cardBorderColor,
      onCardClick,
      ...props
    },
    ref,
  ) => {
    const count = images.length;

    // ----------------------------------------
    // VARIANT: VIDEO SPHERE GALLERY
    // ----------------------------------------
    if (variant === "video-sphere" || variant === "video-sphere-gallery") {
      return (
        <section
          ref={ref}
          onMouseMove={onMouseMove}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={{ ...accentStyle(color), ...style }}
          className={cn(
            "relative flex w-full select-none items-center justify-center overflow-hidden text-foreground transition-colors duration-300",
            className,
          )}
          {...props}
        >
          <div className="relative z-10 w-full">
            <VideoSphereGallery
              items={sphereItems}
              radius={radius}
              itemCount={itemCount}
              autoRotateSpeed={autoRotateSpeed}
              itemWidth={itemWidth}
              itemHeight={itemHeight}
              perspective={perspective}
              blurStrength={blurStrength}
              autoRotate={autoPlay}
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
    }

    // ----------------------------------------
    // VARIANT: 3D PILL CAROUSEL
    // ----------------------------------------
    if (variant === "pill-carousel") {
      return (
        <section
          ref={ref}
          onMouseMove={onMouseMove}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={{ ...accentStyle(color), ...style }}
          className={cn(
            "relative flex w-full select-none items-center justify-center overflow-hidden text-foreground transition-colors duration-300",
            className,
          )}
          {...props}
        >
          <div className="relative z-10 w-full">
            <ThreeDPillCarousel
              items={pillItems}
              color={color}
              cardBorderRadius={cardBorderRadius}
              activeBorderWidth={activeBorderWidth}
              activeBorderColor={activeBorderColor}
              transitionDuration={transitionDuration}
              hoverScale={hoverScale}
              hoverBrightness={hoverBrightness}
              autoSlide={autoSlide}
              autoPlay={autoPlay}
              autoPlayInterval={autoPlayInterval}
              tooltipText={tooltipText}
              tooltipBackgroundColor={tooltipBackgroundColor}
              tooltipTextColor={tooltipTextColor}
            />
          </div>
        </section>
      );
    }

    // ----------------------------------------
    // VARIANT: ARC CAROUSEL GALLERY
    // ----------------------------------------
    if (variant === "arc-carousel" || variant === "arc-carousel-gallery") {
      return (
        <section
          ref={ref}
          onMouseMove={onMouseMove}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={{ ...accentStyle(color), ...style }}
          className={cn(
            "relative flex w-full select-none items-center justify-center overflow-hidden text-foreground transition-colors duration-300",
            className,
          )}
          {...props}
        >
          <div className="relative z-10 w-full">
            <ArcCarouselGallery
              items={arcItems}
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
    }

    // ----------------------------------------
    // VARIANT: CIRCULAR REEL
    // ----------------------------------------
    if (variant === "circular-reel") {
      return (
        <section
          ref={ref}
          onMouseMove={onMouseMove}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={{ ...accentStyle(color), ...style }}
          className={cn(
            "relative flex w-full select-none items-center justify-center overflow-hidden",
            className,
          )}
          {...props}
        >
          <div className="relative z-10 w-full">
            <CircularReel
              items={reelItems}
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
    }

    // ----------------------------------------
    // VARIANT: ORBIT (DEFAULT)
    // ----------------------------------------
    return (
      <section
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{ ...accentStyle(color), ...style }}
        className={cn(
          "relative flex min-h-[600px] w-full select-none items-center overflow-hidden py-10 text-foreground transition-colors duration-300 sm:min-h-[660px] sm:py-14 lg:min-h-[720px] lg:py-20",
          className,
        )}
        {...props}
      >

        {/* The orbit: every card is rotated about the ring's centre, pushed out
            by the radius, then counter-rotated so it stays upright. The radius
            grows with the breakpoint. */}
        <style>{`
          .orbit-gallery-ring {
            transform-style: preserve-3d;
            perspective: 3000px;
          }
          .orbit-gallery-card {
            --orbit-r: 110px;
            backface-visibility: hidden;
            will-change: transform;
            animation: orbit-gallery-slide var(--orbit-duration, 36s) linear infinite;
          }
          @media (min-width: 480px) { .orbit-gallery-card { --orbit-r: 135px; } }
          @media (min-width: 640px) { .orbit-gallery-card { --orbit-r: 185px; } }
          @media (min-width: 1024px) { .orbit-gallery-card { --orbit-r: 220px; } }
          @keyframes orbit-gallery-slide {
            0%   { transform: rotate(0deg)   translateY(calc(-1 * var(--orbit-r))) rotateY(2.5deg) rotate(0deg); }
            25%  { transform: rotate(90deg)  translateY(calc(-1 * var(--orbit-r))) rotateY(2.5deg) rotate(-90deg); }
            50%  { transform: rotate(180deg) translateY(calc(-1 * var(--orbit-r))) rotateY(2.5deg) rotate(-180deg); }
            75%  { transform: rotate(270deg) translateY(calc(-1 * var(--orbit-r))) rotateY(2.5deg) rotate(-270deg); }
            100% { transform: rotate(360deg) translateY(calc(-1 * var(--orbit-r))) rotateY(2.5deg) rotate(-360deg); }
          }
          .orbit-gallery-wrapper:hover .orbit-gallery-card,
          .orbit-gallery-ring:hover .orbit-gallery-card,
          .orbit-gallery-card:hover {
            animation-play-state: paused;
          }
          .orbit-gallery-card:hover {
            z-index: 50;
          }
          .orbit-gallery-card:hover > div {
            transform: translateZ(30px) scale(1.15) !important;
          }
          @media (prefers-reduced-motion: reduce) {
            .orbit-gallery-card { animation-play-state: paused; }
          }
        `}</style>

        <div className="relative z-10 mx-auto flex w-full items-center justify-center px-4 sm:px-6 md:px-10">
          {/* ---- The ring ---- */}
          <div className="orbit-gallery-wrapper relative flex h-[480px] w-full items-center justify-center overflow-visible py-4 sm:h-[580px] lg:h-[660px]">
            <div
              className="orbit-gallery-ring pointer-events-auto relative flex size-[340px] cursor-pointer items-center justify-center overflow-visible rounded-full sm:size-[440px] lg:size-[480px]"
              style={{ "--orbit-duration": `${duration}s` } as React.CSSProperties}
            >
              <div className="pointer-events-none absolute inset-0 rounded-full border border-transparent" aria-hidden />

              {images.map((src, i) => (
                <div
                  key={src + i}
                  data-index={i}
                  className="orbit-gallery-card group pointer-events-auto absolute left-1/2 top-1/2 -ml-[38px] -mt-[48px] h-[96px] w-[76px] sm:-ml-[62px] sm:-mt-[77px] sm:h-[155px] sm:w-[125px] lg:-ml-[75px] lg:-mt-[90px] lg:h-[180px] lg:w-[150px]"
                  style={{ animationDelay: `${-((i / count) * duration)}s` }}
                >
                  <div
                    className="h-full w-full overflow-hidden rounded-[22px] border-2 border-card bg-card shadow-xl sm:rounded-[28px] transition-transform duration-300 ease-out group-hover:scale-115 group-hover:shadow-2xl cursor-pointer"
                    style={{ transformOrigin: "center center", willChange: "transform" }}
                  >
                    <img
                      src={src}
                      alt=""
                      draggable={false}
                      className="size-full object-cover pointer-events-none select-none transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  },
);

Gallery.displayName = "Gallery";

export const OrbitGallery = Gallery;

export default Gallery;

