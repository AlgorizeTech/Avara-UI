"use client";

import React from "react";
import { DesignFolderScene, FAN_CARDS, useFolderFan } from "./DesignFolderScene";

const DEFAULT_IMAGES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1501785888041-af3ef285b470-1790146212207.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1473448912268-2022ce9509d8-1790148865110.jpg",
];

export interface DesignFolderCardsProps {
  color?: string;
  className?: string;
  /** Image URLs for the cards, in the order they come out. Fewer than eight repeat from the start. */
  images?: string[];
  /**
   * The element used for the images. Defaults to a plain `img`, so this
   * component works in any React app. In Next.js, pass `next/image` with
   * `fill`-compatible props via a small wrapper if you want its optimisation.
   */
  imageComponent?: React.ElementType;
}

/**
 * The Design components folder with a photo on each card instead of a component
 * preview: the same eight cards spring out of the folder when it scrolls into
 * view, retract and return one at a time, and lift under the pointer.
 */
export function DesignFolderCards({
  color,
  className,
  images = DEFAULT_IMAGES,
  imageComponent: Img = "img",
}: DesignFolderCardsProps) {
  const { stageRef, cardMotion } = useFolderFan();

  return (
    <DesignFolderScene color={color} className={className} stageRef={stageRef}>
      {FAN_CARDS.map((_, i) => (
        <div
          key={i}
          {...cardMotion(i)}
          className="absolute overflow-hidden rounded-2xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
        >
          <Img
            src={images[i % images.length]}
            alt=""
            draggable={false}
            className="size-full object-cover"
          />
        </div>
      ))}
    </DesignFolderScene>
  );
}

export default DesignFolderCards;
