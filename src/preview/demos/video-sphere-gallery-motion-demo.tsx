"use client";

import { VideoSphereSection } from "@/components/custom/blocks/motion/VideoSphereGalleryBlock";
import { toBlockColor } from "@/lib/accent";

export default function VideoSphereGalleryMotionDemo({ color: pickedColor = "primary" }: { color?: string }) {
  const color = toBlockColor(pickedColor);

  return (
    <div className="w-full -my-2 overflow-hidden rounded-2xl">
      <VideoSphereSection
        color={color}
        radius={280}
        itemCount={35}
        autoRotateSpeed={0.0015}
        itemWidth={110}
        itemHeight={150}
        blurStrength={12}
        className="w-full"
      />
    </div>
  );
}
