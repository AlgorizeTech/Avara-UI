"use client";

/**
 * @deprecated Use one item per gallery: `OrbitGallery` (`orbit-gallery`), `CircularReelSection`
 * (`circular-reel`), `PillCarouselSection` (`pill-carousel`), `ArcCarouselSection`
 * (`arc-carousel`) or `VideoSphereSection` (`video-sphere-gallery`). This wrapper keeps the old
 * `variant` prop and every old export working, and installs all five.
 */
import React, { forwardRef } from "react";
import { OrbitGallery as OrbitGalleryRing } from "@/components/custom/blocks/OrbitGalleryBlock";
import { CircularReelSection, DEFAULT_CIRCULAR_REEL_ITEMS, type CircularReelItem } from "@/components/custom/blocks/CircularReelBlock";
import { PillCarouselSection, DEFAULT_PILL_CAROUSEL_ITEMS, type PillCarouselItem } from "@/components/custom/blocks/PillCarouselBlock";
import { ArcCarouselSection, DEFAULT_ARC_CAROUSEL_ITEMS, type ArcCarouselItem } from "@/components/custom/blocks/ArcCarouselBlock";
import { VideoSphereSection, DEFAULT_VIDEO_SPHERE_ITEMS, type VideoSphereItem } from "@/components/custom/blocks/VideoSphereGalleryBlock";

export type { OrbitHighlight } from "@/components/custom/ui/gallery-kit";
export type { CircularReelItem, CircularReelProps } from "@/components/custom/blocks/CircularReelBlock";
export type { PillCarouselItem, PillCarouselProps } from "@/components/custom/blocks/PillCarouselBlock";
export type { ArcCarouselItem, ArcCarouselProps } from "@/components/custom/blocks/ArcCarouselBlock";
export type { VideoSphereItem, VideoSphereGalleryProps } from "@/components/custom/blocks/VideoSphereGalleryBlock";
export { CircularReel, DEFAULT_CIRCULAR_REEL_ITEMS, DEFAULT_REEL_HIGHLIGHTS } from "@/components/custom/blocks/CircularReelBlock";
export { ThreeDPillCarousel, DEFAULT_PILL_CAROUSEL_ITEMS, DEFAULT_PILL_HIGHLIGHTS } from "@/components/custom/blocks/PillCarouselBlock";
export { ArcCarouselGallery, DEFAULT_ARC_CAROUSEL_ITEMS, DEFAULT_ARC_HIGHLIGHTS } from "@/components/custom/blocks/ArcCarouselBlock";
export { VideoSphereGallery, DEFAULT_VIDEO_SPHERE_ITEMS } from "@/components/custom/blocks/VideoSphereGalleryBlock";
export { DEFAULT_HIGHLIGHTS } from "@/components/custom/blocks/OrbitGalleryBlock";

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
// Root Gallery: picks one of the five galleries by `variant`
// ------------------------------------------
export const Gallery = forwardRef<HTMLElement, GalleryProps>(
  (
    {
      variant = "orbit",
      images,
      duration,
      color,
      // Arc specific
      gap,
      autoPlay = true,
      // Reel specific
      reelItems = DEFAULT_CIRCULAR_REEL_ITEMS,
      idleRotationSpeed,
      scrollSensitivity,
      ringThickness,
      grayscale,
      // 3D Pill Carousel specific
      pillItems = DEFAULT_PILL_CAROUSEL_ITEMS,
      cardBorderRadius,
      activeBorderWidth,
      activeBorderColor,
      transitionDuration,
      hoverScale,
      hoverBrightness,
      autoSlide,
      autoPlayInterval,
      tooltipText,
      tooltipBackgroundColor,
      tooltipTextColor,
      // Arc Carousel specific
      arcItems = DEFAULT_ARC_CAROUSEL_ITEMS,
      cardSize,
      cardHeight,
      curve,
      perspective,
      autoScrollSpeed,
      dragSpeed,
      inertia,
      borderRadius,
      // Video Sphere specific
      sphereItems = DEFAULT_VIDEO_SPHERE_ITEMS,
      radius,
      itemCount,
      autoRotateSpeed,
      itemWidth,
      itemHeight,
      blurStrength,
      unmuteOnHover,
      maxConcurrentVideos,
      enableHoverScale,
      enablePopup,
      popupWidth,
      popupHeight,
      cardBorderColor,
      onCardClick,
      ...props
    },
    ref,
  ) => {
    if (variant === "video-sphere" || variant === "video-sphere-gallery") {
      return (
        <VideoSphereSection
          ref={ref}
          items={sphereItems}
          color={color}
          radius={radius}
          itemCount={itemCount}
          autoRotateSpeed={autoRotateSpeed}
          itemWidth={itemWidth}
          itemHeight={itemHeight}
          perspective={perspective}
          blurStrength={blurStrength}
          autoRotate={autoPlay}
          unmuteOnHover={unmuteOnHover}
          maxConcurrentVideos={maxConcurrentVideos}
          hoverScale={hoverScale}
          enableHoverScale={enableHoverScale}
          enablePopup={enablePopup}
          popupWidth={popupWidth}
          popupHeight={popupHeight}
          cardBorderColor={cardBorderColor}
          onCardClick={onCardClick}
          {...props}
        />
      );
    }

    if (variant === "pill-carousel") {
      return (
        <PillCarouselSection
          ref={ref}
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
          {...props}
        />
      );
    }

    if (variant === "arc-carousel" || variant === "arc-carousel-gallery") {
      return (
        <ArcCarouselSection
          ref={ref}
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
          {...props}
        />
      );
    }

    if (variant === "circular-reel") {
      return (
        <CircularReelSection
          ref={ref}
          items={reelItems}
          color={color}
          idleRotationSpeed={idleRotationSpeed}
          scrollSensitivity={scrollSensitivity}
          ringThickness={ringThickness}
          grayscale={grayscale}
          autoPlay={autoPlay}
          {...props}
        />
      );
    }

    return <OrbitGalleryRing ref={ref} images={images} duration={duration} color={color} {...props} />;
  },
);

Gallery.displayName = "Gallery";

export const OrbitGallery = Gallery;

export default Gallery;
