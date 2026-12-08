"use client";

import { MasonryGallery, type MasonryItem } from "@/components/custom/blocks/motion/MasonryGridBlock";

const items: MasonryItem[] = [
  { id: "1", category: "Water", title: "Alpine lake", subtitle: "Dolomites, Italy", ratio: 1.5, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg" },
  { id: "2", category: "Mountains", title: "First light on the ridge", subtitle: "Patagonia, Chile", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg" },
  { id: "3", category: "Forest", title: "Why we walk in the mist", subtitle: "Field notes", body: "Fog flattens a forest into layers. Slow down and the distance starts to read like depth.", href: "#" },
  { id: "4", category: "Water", title: "Emerald stream", subtitle: "Banff, Canada", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg" },
  { id: "5", category: "Forest", title: "Misty forest", subtitle: "Oregon, USA", ratio: 0.95, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg" },
  { id: "6", category: "Mountains", title: "River valley", subtitle: "Alberta, Canada", ratio: 1.5, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg" },
  { id: "7", category: "Water", title: "Reading a river", subtitle: "Field notes", body: "Where the surface goes glassy, the channel is deep. Where it ripples, the bed is close.", href: "#" },
  { id: "8", category: "Forest", title: "Autumn path", subtitle: "Vermont, USA", ratio: 1.25, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg" },
  { id: "9", category: "Water", title: "Waterfall", subtitle: "Iceland", ratio: 1, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg" },
  { id: "10", category: "Mountains", title: "Packing for altitude", subtitle: "Field notes", body: "Layers, a spare battery and one more snack than you think you need.", href: "#" },
  { id: "11", category: "Water", title: "Beach at sunset", subtitle: "Algarve, Portugal", ratio: 1.5, image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg" },
  {
    id: "12",
    category: "Mountains",
    title: "Sunrise on the ridge",
    subtitle: "Patagonia, Chile",
    ratio: 1.5,
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  }
];

export default function Gallery() {
  return <MasonryGallery items={items} columnsClassName="columns-2 lg:columns-3" gapClassName="gap-3 sm:gap-4" />;
}
