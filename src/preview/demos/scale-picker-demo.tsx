"use client";

import { ScalePicker, type ScalePickerProps } from "@/components/custom/blocks/ScalePickerBlock";

export default function ScalePickerDemo({ color = "primary" }: Pick<ScalePickerProps, "color">) {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        <ScalePicker
          key={color}
          color={color}
          label="How old are you?"
          suffix="years old"
          initialValue={43}
          min={18}
          max={90}
        />
      </div>
    </div>
  );
}
