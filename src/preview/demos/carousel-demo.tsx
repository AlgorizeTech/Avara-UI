"use client";

import type React from "react";
import {
  FluidGlassSlider,
  HeroCarousel,
  ImageCarousel,
  RadialCarousel,
} from "@/components/custom/carousel";

type CarouselType = "image" | "hero" | "fluid" | "radial";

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

      {carouselType === "hero" && <HeroCarousel slides={sampleSlides} autoPlay={true} />}

      {carouselType === "fluid" && <FluidGlassSlider className="w-full" />}

      {carouselType === "radial" && <RadialCarousel autoPlay={true} autoPlayInterval={3500} />}
    </div>
  );
}

/** Soft stone stage so a white, shadowed carousel reads in the preview. */
function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent">
      {children}
    </div>
  );
}
