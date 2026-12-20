"use client";

import { ReviewsEditorial } from "@/components/custom/blocks/ReviewsEditorialBlock";

// #region partner-stories
function PartnerStories() {
  return (
    <ReviewsEditorial
      reviews={[
        {
          id: "camille",
          name: "Camille Dubois",
          role: "Head of Product, Fieldnote",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "From the very first prototype, their team understood our product better than anyone we had hired. The result feels effortless, crisp and built to carry our brand for years.",
        },
        {
          id: "ethan",
          name: "Ethan Gallagher",
          role: "COO, Lumen Health",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          content:
            "Every layout decision had a reason behind it. Our onboarding drop-off fell by more than half after launch, and customers keep telling us how fluid it feels.",
        },
        {
          id: "maya",
          name: "Maya Lin",
          role: "Design Director, Orbit Labs",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          content:
            "They gave our brand one voice across web and mobile. The engineering handoff was spotless, and our release pace doubled within a quarter.",
        },
      ]}
    />
  );
}
// #endregion partner-stories

export default function ReviewsEditorialDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <PartnerStories />
    </div>
  );
}
