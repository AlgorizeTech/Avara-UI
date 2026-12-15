"use client";

import type React from "react";
import { CarouselHero } from "@/components/custom/blocks/CarouselHeroBlock";
import { FluidGlassSlider } from "@/components/custom/blocks/FluidGlassSliderBlock";
import { ImageCarousel } from "@/components/custom/blocks/ImageCarouselBlock";
import { RadialCarousel } from "@/components/custom/blocks/RadialCarouselBlock";
import { ThumbnailCarousel } from "@/components/custom/blocks/ThumbnailCarouselBlock";

type CarouselType = "image" | "hero" | "fluid" | "radial" | "thumbnails";

const sampleImages = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
];

const sampleSlides = [
  {
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
    title: "Tropical Paradise",
    des: "Discover pristine beaches and crystal-clear waters.",
  },
  {
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    title: "Peak Adventures",
    des: "Challenge yourself with epic mountain trails.",
  },
  {
    img: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    title: "Mountain Retreat",
    des: "Escape to the serene heights and breathe fresh air.",
  },
];

export default function CarouselDemo({
  carouselType = "image",
}: {
  carouselType?: CarouselType;
}) {
  return (
    <div className="w-full">
      {carouselType === "image" && (
        <Stage>
          <ImageCarousel images={sampleImages} autoPlay={true} autoPlayInterval={3000} />
        </Stage>
      )}

      {carouselType === "hero" && <CarouselHero slides={sampleSlides} autoPlay={true} />}

      {carouselType === "thumbnails" && (
        <Stage>
          <ThumbnailCarousel items={sampleSlides} />
        </Stage>
      )}

      {carouselType === "fluid" && <FluidGlassSlider className="w-full" />}

      {carouselType === "radial" && <RadialCarousel autoPlay={true} autoPlayInterval={3500} />}
    </div>
  );
}

/** Soft stone stage so a white, shadowed carousel reads in the preview. */
function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full p-4 sm:p-6 md:p-8">
      {children}
    </div>
  );
}
