"use client";

import { ImageViewerEye } from "@/components/custom/blocks/ImageViewerEyeBlock";

const images = [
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

// #region mosaic-eye
function MosaicEyeGallery() {
  return <ImageViewerEye images={images} />;
}
// #endregion mosaic-eye

export default function ImageViewerEyeDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <MosaicEyeGallery />
      </div>
    </div>
  );
}
