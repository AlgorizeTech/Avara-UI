"use client";

import { DestinationBento } from "@/components/custom/blocks/DestinationBentoBlock";

// #region travel-agency
function TravelAgencyDestinations() {
  return (
    <DestinationBento
      eyebrow="Top Destinations"
      title="Where will you go next?"
      subtitle="Hand-picked places travellers book again and again, with real prices per person."
      defaultSaved={["kelingking"]}
      statValue="120+"
      statLabel="Top Destination In Global"
      actionLabel="Explore Destination"
      actionHref="/destinations"
      onItemClick={(item) => console.log("Selected:", item.title)}
      items={[
        {
          id: "kelingking",
          title: "Kelingking Beach",
          location: "Nusa Penida, Indonesia",
          category: "Beach",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158812/photo-1721335916916-37c319adce3a-1790158812206.jpg",
          price: "$224",
          priceNote: "/ Person",
          rating: 4.9,
          duration: "5 nights",
        },
        {
          id: "interlaken",
          title: "Interlaken Holu",
          location: "Gentrisch, Switzerland",
          category: "Mountain",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
          price: "$318",
          priceNote: "/ Person",
          rating: 4.8,
          duration: "4 nights",
        },
        {
          id: "banff",
          title: "Spruce Mountain",
          location: "Banff, Canada",
          category: "Mountain",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
          price: "$224",
          priceNote: "/ Person",
          rating: 4.7,
          duration: "6 nights",
        },
        {
          id: "reykjavik",
          title: "Northern Lights",
          location: "Reykjavik, Iceland",
          category: "Adventure",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158815/photo-1593378026483-2a1fd46a35bd-1790158812215.jpg",
          price: "$412",
          priceNote: "/ Person",
          rating: 5,
          duration: "5 nights",
        },
        {
          id: "amalfi",
          title: "Amalfi Coast",
          location: "Positano, Italy",
          category: "Beach",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158811/photo-1663428520845-056989f8a664-1790158812204.jpg",
          price: "$365",
          priceNote: "/ Person",
          rating: 4.9,
          duration: "7 nights",
        },
        {
          id: "santorini",
          title: "Santorini Caldera",
          location: "Oia, Greece",
          category: "Beach",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790166049/photo-1527004013197-933c4bb611b3-1790166052225.jpg",
          price: "$289",
          priceNote: "/ Person",
          rating: 4.8,
          duration: "5 nights",
        },
        {
          id: "kyoto",
          title: "Arashiyama Grove",
          location: "Kyoto, Japan",
          category: "City",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
          price: "$301",
          priceNote: "/ Person",
          rating: 4.9,
          duration: "6 nights",
        },
        {
          id: "tokyo",
          title: "Shibuya Nights",
          location: "Tokyo, Japan",
          category: "City",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
          price: "$342",
          priceNote: "/ Person",
          rating: 4.7,
          duration: "5 nights",
        },
        {
          id: "paris",
          title: "Left Bank",
          location: "Paris, France",
          category: "City",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
          price: "$276",
          priceNote: "/ Person",
          rating: 4.6,
          duration: "4 nights",
        },
        {
          id: "cape-town",
          title: "Table Mountain",
          location: "Cape Town, South Africa",
          category: "Adventure",
          image:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158812/photo-1695496896465-9e59091a8ed1-1790158812205.jpg",
          price: "$258",
          priceNote: "/ Person",
          rating: 4.8,
          duration: "6 nights",
        },
      ]}
    />
  );
}
// #endregion travel-agency

export default function DestinationBentoDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <TravelAgencyDestinations />
      </div>
    </div>
  );
}
