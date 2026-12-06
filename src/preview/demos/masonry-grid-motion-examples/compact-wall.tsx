"use client";

import { MasonryGallery, type MasonryItem } from "@/components/custom/blocks/motion/MasonryGridBlock";

const items: MasonryItem[] = [
  { id: "1", title: "Alpine lake", subtitle: "Dolomites, Italy", ratio: 0.8, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg" },
  { id: "2", title: "First light on the ridge", subtitle: "Patagonia, Chile", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg" },
  { id: "3", title: "Emerald stream", subtitle: "Banff, Canada", ratio: 1, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg" },
  { id: "4", title: "Misty forest", subtitle: "Oregon, USA", ratio: 0.75, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg" },
  { id: "5", title: "River valley", subtitle: "Alberta, Canada", ratio: 1.5, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg" },
  { id: "6", title: "Autumn path", subtitle: "Vermont, USA", ratio: 1, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg" },
  { id: "7", title: "Waterfall", subtitle: "Iceland", ratio: 0.8, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg" },
  { id: "8", title: "Beach at sunset", subtitle: "Algarve, Portugal", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg" },
];

export default function CompactWall() {
  return (
    <MasonryGallery
      items={items}
      filterable={false}
      columnsClassName="columns-2 md:columns-3 lg:columns-4"
      gapClassName="gap-2 sm:gap-3"
      staggerDelay={0.03}
    />
  );
}
