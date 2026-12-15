"use client";

import { CircularReelSection } from "@/components/custom/blocks/motion/CircularReelBlock";
import { toBlockColor } from "@/lib/accent";

export default function CircularReelMotionDemo({ color: pickedColor = "primary" }: { color?: string }) {
  const color = toBlockColor(pickedColor);

  return (
    <div className="w-full -my-2 overflow-hidden rounded-2xl">
      <CircularReelSection
        color={color}
        idleRotationSpeed={5}
        scrollSensitivity={0.06}
        ringThickness={37}
        grayscale={false}
        className="w-full"
      />
    </div>
  );
}
