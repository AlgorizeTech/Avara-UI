"use client";

import { ReviewsArc } from "@/components/custom/blocks/ReviewsArcBlock";

// #region household-reviews
function HouseholdReviews() {
  return (
    <ReviewsArc
      title="Trusted by households everywhere"
      subtitle="Honest words from people who rely on Tidyly every week."
      reviews={[
        {
          id: "elena",
          name: "Elena Vance",
          role: "Homeowner, Lisbon",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "Tidyly makes home upkeep effortless. From drainage to appliance repair, a verified technician is at my door within minutes. Fast and fairly priced.",
        },
        {
          id: "hannah",
          name: "Hannah Morales",
          role: "Working parent, Dublin",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          content:
            "Saving time matters to me. Booking pest control and a full clean takes a few taps, and the timely alerts mean I never wait around.",
        },
        {
          id: "marcus",
          name: "Marcus Sterling",
          role: "Landlord, Zurich",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 5,
          content:
            "I value the clarity: ratings, live tracking and certified technicians. I know exactly what is coming, so it is my first call for every repair.",
        },
        {
          id: "natalie",
          name: "Natalie Brooks",
          role: "Homeowner, Stockholm",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          content:
            "Clear fixed quotes and live arrival tracking took the guesswork out of our yearly HVAC visit. Everything was spotless when the tech left.",
        },
        {
          id: "julian",
          name: "Julian Fox",
          role: "Tenant, Prague",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145141/pexels-photo-6311475-1790145143489.jpg",
          rating: 5,
          content:
            "An urgent plumber on a Sunday morning, here in three minutes. The live tracker and instant digital invoice made it feel effortless.",
        },
      ]}
    />
  );
}
// #endregion household-reviews

export default function ReviewsArcDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <HouseholdReviews />
    </div>
  );
}
