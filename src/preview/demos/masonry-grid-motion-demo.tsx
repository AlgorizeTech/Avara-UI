"use client";

import CompactWall from "./masonry-grid-motion-examples/compact-wall";
import CustomTiles from "./masonry-grid-motion-examples/custom-tiles";
import Gallery from "./masonry-grid-motion-examples/gallery";

export type MasonryGridMotionDemoVariant = "gallery" | "compact" | "tiles";

/**
 * Each docs example shows one of the files in ./masonry-grid-examples, and its
 * Usage tab is that same file. Edit the example there, not here, so the preview
 * and the code a reader copies cannot drift apart. The Motion demo renders the
 * copies in ./masonry-grid-motion-examples, which differ only in the import path.
 */
const EXAMPLES: Record<MasonryGridMotionDemoVariant, React.ComponentType> = {
  gallery: Gallery,
  compact: CompactWall,
  tiles: CustomTiles,
};

export default function MasonryGridMotionDemo({ variant = "gallery" }: { variant?: MasonryGridMotionDemoVariant }) {
  const Example = EXAMPLES[variant] ?? Gallery;
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <Example />
      </div>
    </div>
  );
}
