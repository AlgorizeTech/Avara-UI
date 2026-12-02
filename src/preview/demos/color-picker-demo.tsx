"use client";

import { ColorPicker, type ColorPickerVariant } from "@/components/custom/color-picker";

export default function ColorPickerDemo({
  variant = "studio",
}: {
  variant?: ColorPickerVariant;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-sm justify-center p-4 sm:p-6 md:p-8">
        <ColorPicker variant={variant} />
      </div>
    </div>
  );
}
