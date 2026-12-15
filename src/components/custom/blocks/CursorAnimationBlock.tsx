"use client";

/**
 * @deprecated Cursor Animation is now seven separate registry items, one per
 * effect: image-trail-cursor, label-cursor, disc-cursor, pixel-trail-cursor,
 * name-tag-cursor, magnetic-cursor and glow-trail-cursor. This file keeps
 * `CursorAnimation` and its `variant` values working for one release by
 * rendering the matching item. Import from the per-effect files in new code.
 */
import type React from "react";
import { DiscCursor } from "./DiscCursorBlock";
import { GlowTrailCursor } from "./GlowTrailCursorBlock";
import { ImageTrailCursor } from "./ImageTrailCursorBlock";
import { LabelCursor } from "./LabelCursorBlock";
import { MagneticCursor } from "./MagneticCursorBlock";
import { NameTagCursor } from "./NameTagCursorBlock";
import { PixelTrailCursor } from "./PixelTrailCursorBlock";

export { DiscCursor } from "./DiscCursorBlock";
export { GlowTrailCursor } from "./GlowTrailCursorBlock";
export { ImageTrailCursor, type ImageTrailCursorProps } from "./ImageTrailCursorBlock";
export { LabelCursor } from "./LabelCursorBlock";
export { MagneticCursor } from "./MagneticCursorBlock";
export { NameTagCursor, type NameTagCursorProps } from "./NameTagCursorBlock";
export { PixelTrailCursor, type PixelTrailCursorProps } from "./PixelTrailCursorBlock";

export type CursorVariant = "image-trail" | "label" | "cursor" | "pixel-trail" | "name-tag" | "magnetic" | "glow-trail";

export interface CursorAnimationProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * @deprecated Import the effect you want instead: `image-trail` (ImageTrailCursor),
   * `label` (LabelCursor), `cursor` (DiscCursor), `pixel-trail` (PixelTrailCursor),
   * `name-tag` (NameTagCursor), `magnetic` (MagneticCursor) or `glow-trail` (GlowTrailCursor).
   * Defaults to `image-trail`.
   */
  variant?: CursorVariant;
  /** Photos spawned in order along the pointer's path (`image-trail`). */
  images?: string[];
  /** Pointer travel, in px, between one photo and the next (`image-trail`). */
  distance?: number;
  /** Text in the pill that follows the pointer (`image-trail`). Empty hides it. */
  label?: string;
  /** Text on the tag that trails the pointer (`name-tag`). */
  name?: string;
  /** Square cells across the frame (`pixel-trail`). Rows follow the aspect ratio. */
  columns?: number;
}

export function CursorAnimation({
  variant = "image-trail",
  images,
  distance,
  label,
  name,
  columns,
  ...props
}: CursorAnimationProps) {
  switch (variant) {
    case "label":
      return <LabelCursor {...props} />;
    case "cursor":
      return <DiscCursor {...props} />;
    case "pixel-trail":
      return <PixelTrailCursor columns={columns} {...props} />;
    case "name-tag":
      return <NameTagCursor name={name} {...props} />;
    case "magnetic":
      return <MagneticCursor {...props} />;
    case "glow-trail":
      return <GlowTrailCursor {...props} />;
    default:
      return <ImageTrailCursor images={images} distance={distance} label={label} {...props} />;
  }
}

export default CursorAnimation;
