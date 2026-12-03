"use client";

import { CircularProgress, type CircularProgressProps } from "@/components/custom/blocks/CircularProgressBlock";

export default function CircularProgressDemo({ color = "primary" }: Pick<CircularProgressProps, "color">) {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        <CircularProgress key={color} color={color} label="Storage Used" value={78} suffix="%" />
      </div>
    </div>
  );
}
