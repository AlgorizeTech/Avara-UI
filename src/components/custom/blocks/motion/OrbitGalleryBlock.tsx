"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { galleryAccentStyle, type OrbitHighlight } from "@/components/custom/ui/gallery-kit";


export interface OrbitGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** The photographs on the orbit ring, in orbit order. */
  images?: string[];
  /** Seconds for one full revolution of the orbit ring. */
  duration?: number;
  /** Accent colour: a preset name (indigo, rose, emerald, zinc) or any CSS colour. */
  color?: string;
}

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

// ------------------------------------------
// Orbit Gallery
// ------------------------------------------
export const OrbitGallery = forwardRef<HTMLElement, OrbitGalleryProps>(
  (
    {
      images = DEFAULT_IMAGES,
      duration = 36,
      color,
      className,
      style,
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref,
  ) => {
    const count = images.length;

    return (
      <section
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{ ...galleryAccentStyle(color), ...style }}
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
OrbitGallery.displayName = "OrbitGallery";

export default OrbitGallery;
