"use client";

import { StayCard } from "@/components/custom/blocks/StayCardBlock";

const GALLERY = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
];

export default function StayCardDemo() {
  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3 md:p-8">
      <StayCard
        variant="minimal"
        image={GALLERY[1]}
        badge="Guest favorite"
        title="Cabin in Nagarkot"
        price="$92"
        priceSuffix="for 2 nights"
        rating={5.0}
      />

      <StayCard
        variant="compact"
        images={[GALLERY[2], GALLERY[3]]}
        title="Mountain View Loft"
        subtitle="Quiet terrace overlooking the valley"
        dates="04-02-2026 – 07-02-2026"
        price="$135"
        priceSuffix="for 3 nights"
        rating={4.9}
      />

      <StayCard
        variant="compact"
        images={GALLERY}
        badge="Guest favorite"
        title="Apartment in Lalitpur"
        subtitle="Brand New Regal Boutique Stay w/ elevator | Ashoka"
        details="1 bedroom · 2 beds · 1 bath"
        dates="29-01-2026 – 31-01-2026"
        price="$92"
        priceSuffix="for 2 nights"
        rating={5.0}
        reviewCount={12}
      />
    </div>
  );
}
