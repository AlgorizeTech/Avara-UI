"use client";

import { CursorAnimation, type CursorVariant } from "@/components/custom/blocks/CursorAnimationBlock";

export default function CursorAnimationDemo({
  variant,
  label,
  distance,
  name,
  columns,
}: {
  variant?: CursorVariant;
  label?: string;
  distance?: number;
  name?: string;
  columns?: number;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <CursorAnimation key={variant} variant={variant} label={label} distance={distance} name={name} columns={columns} />
      </div>
    </div>
  );
}
