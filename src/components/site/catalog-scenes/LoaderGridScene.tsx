"use client";

import { LoaderBlock, type LoaderVariant } from "@/components/custom/blocks/LoaderBlock";

const LOADERS: { variant: LoaderVariant; text: string }[] = [
  { variant: "spinner", text: "Loading" },
  { variant: "dots", text: "Thinking" },
  { variant: "pulse", text: "Listening" },
  { variant: "bar", text: "Uploading" },
];

/**
 * The Loader catalog card's scene: four loaders in a 2x2 grid, each with its
 * caption, large enough to read once the card scales them down, on the card's plain background. Card-only.
 */
export default function LoaderGridScene() {
  return (
    <div className="mx-auto grid h-fit w-full max-w-xl grid-cols-2 gap-3 p-4">
      {LOADERS.map(({ variant, text }) => (
        <div key={variant} className="flex items-center justify-center py-8">
          <LoaderBlock variant={variant} size="lg" text={text} />
        </div>
      ))}
    </div>
  );
}
