"use client";

import { Toggle, type ToggleSize } from "@/components/custom/blocks/ToggleBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function ToggleDemo({
  size = "md",
  example = "soft",
}: {
  size?: ToggleSize;
  example?: "soft" | "solid" | "icon" | "sizes" | "disabled";
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
          {example === "soft" && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Toggle size={size} indicator defaultPressed>
                <BrandMark name="react" />
                React
              </Toggle>
              <Toggle size={size} indicator>
                <BrandMark name="nextjs" />
                Next.js
              </Toggle>
              <Toggle size={size} indicator>
                <BrandMark name="vue" />
                Vue
              </Toggle>
            </div>
          )}

          {example === "solid" && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Toggle variant="solid" size={size} indicator defaultPressed>
                <BrandMark name="typescript" />
                TypeScript
              </Toggle>
              <Toggle variant="solid" size={size} indicator>
                <BrandMark name="tailwind" />
                Tailwind
              </Toggle>
            </div>
          )}

          {example === "icon" && (
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <Toggle iconOnly size={size} aria-label="React" defaultPressed>
                <BrandMark name="react" />
              </Toggle>
              <Toggle iconOnly size={size} aria-label="Vite">
                <BrandMark name="vite" />
              </Toggle>
              <Toggle iconOnly size={size} aria-label="Tailwind">
                <BrandMark name="tailwind" />
              </Toggle>
            </div>
          )}

          {example === "sizes" && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Toggle size="sm" indicator defaultPressed>
                <BrandMark name="pro" />
                Small
              </Toggle>
              <Toggle size="md" indicator defaultPressed>
                <BrandMark name="pro" />
                Medium
              </Toggle>
              <Toggle size="lg" indicator defaultPressed>
                <BrandMark name="pro" />
                Large
              </Toggle>
            </div>
          )}

          {example === "disabled" && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Toggle size={size} indicator disabled defaultPressed>
                <BrandMark name="react" />
                React
              </Toggle>
              <Toggle size={size} indicator disabled>
                <BrandMark name="vue" />
                Vue
              </Toggle>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
