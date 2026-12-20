"use client";

import { ReviewsChamfer } from "@/components/custom/blocks/ReviewsChamferBlock";

// #region label-reviews
function LabelReviews() {
  return (
    <ReviewsChamfer
      reviews={[
        {
          id: "liam",
          name: "Liam Kerr",
          role: "Verified buyer, Dublin",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          content:
            "Finally, a label that masters quiet tailoring. The fabric is superb and I feel sharp every time I wear my Solstice coat.",
        },
        {
          id: "nora",
          name: "Nora Chen",
          role: "Verified buyer, Singapore",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "Every proportion feels deliberate and balanced. From morning errands to late dinners, these layers are in my daily rotation.",
        },
        {
          id: "evan",
          name: "Evan Moreau",
          role: "Verified buyer, Lyon",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 5,
          content:
            "The stitching and the structured drape stand out at once. Each piece pairs city function with lasting poise.",
        },
      ]}
    />
  );
}
// #endregion label-reviews

export default function ReviewsChamferDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <LabelReviews />
    </div>
  );
}
