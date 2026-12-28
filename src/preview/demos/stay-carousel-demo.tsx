"use client";

import {
  StayCarousel,
  type StayCarouselItem,
} from "@/components/custom/blocks/StayCarouselBlock";

const STAYS: StayCarouselItem[] = [
  {
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    ],
    badge: "Guest favorite",
    title: "Apartment in Lalitpur",
    price: "$92",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    badge: "Guest favorite",
    title: "Apartment in Lalitpur",
    price: "$85",
    priceSuffix: "for 2 nights",
    rating: 4.97,
  },
  {
    images: [
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    ],
    title: "Apartment in Kathmandu",
    price: "$106",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790150483/photo-1541701494587-cb58502866ab-1790150482281.jpg",
    badge: "Guest favorite",
    title: "Apartment in Kathmandu",
    price: "$66",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
    title: "Apartment in Lalitpur",
    price: "$126",
    priceSuffix: "for 2 nights",
    rating: 5.0,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    badge: "Guest favorite",
    title: "Room in Lalitpur",
    price: "$80",
    priceSuffix: "for 2 nights",
    rating: 4.98,
  },
  {
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
    badge: "Guest favorite",
    title: "Home in Lalitpur",
    price: "$76",
    priceSuffix: "for 2 nights",
    rating: 4.93,
  },
];

export default function StayCarouselDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <StayCarousel
        title="Curated stays for your trip"
        showTitleArrow={false}
        slideBy={1}
        items={STAYS}
      />
    </div>
  );
}
