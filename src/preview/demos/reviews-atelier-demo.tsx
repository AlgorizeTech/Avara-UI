"use client";

import { ReviewsAtelier } from "@/components/custom/blocks/ReviewsAtelierBlock";

// #region studio-clients
function StudioClients() {
  return (
    <ReviewsAtelier
      proof="They stayed for more than the visuals."
      reviews={[
        {
          id: "claire",
          name: "Claire Mercer",
          role: "Brand Director, Fieldnote",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "They translated our goals with remarkable focus. The workflow was smooth and transparent, and the final result feels built to last.",
        },
        {
          id: "david",
          name: "David Kowalski",
          role: "Founder, Kobo Studio",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145141/pexels-photo-6311475-1790145143489.jpg",
          rating: 5,
          content:
            "They cleared out every redundant element and gave us a visual toolkit our whole crew enjoys using each working week.",
        },
        {
          id: "nadia",
          name: "Nadia Rahman",
          role: "Head of Marketing, Orbit Labs",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          content:
            "Editorial discipline paired with a measurable lift. Every touchpoint, from the grid to the motion, felt deliberate and natural.",
        },
      ]}
    />
  );
}
// #endregion studio-clients

export default function ReviewsAtelierDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <StudioClients />
    </div>
  );
}
