"use client";

import React from "react";
import FallingTagsBlock, {
  type FallingTagItem,
  type FallingTagVariant,
} from "@/components/custom/blocks/FallingTagsBlock";

export default function FallingTagsDemo({
  variant = "soft",
  height = 440,
  tags,
  title,
  description,
  gravity,
  bounce,
  friction,
  hoverDuration,
  showControls = false,
  interactive = true,
}: {
  variant?: FallingTagVariant;
  height?: number;
  tags?: (string | FallingTagItem)[];
  title?: string;
  description?: string;
  gravity?: number;
  bounce?: number;
  friction?: number;
  hoverDuration?: number;
  showControls?: boolean;
  interactive?: boolean;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <FallingTagsBlock
          key={variant}
          variant={variant}
          height={height}
          tags={tags}
          title={title}
          description={description}
          gravity={gravity}
          bounce={bounce}
          friction={friction}
          hoverDuration={hoverDuration}
          showControls={showControls}
          interactive={interactive}
        />
      </div>
    </div>
  );
}
