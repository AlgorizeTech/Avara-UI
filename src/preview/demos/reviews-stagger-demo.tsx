"use client";

import { ReviewsStagger } from "@/components/custom/blocks/ReviewsStaggerBlock";

// #region team-love
function TeamLove() {
  return (
    <ReviewsStagger
      title="Trusted by 12,000+ teams, founders and growing brands"
      reviews={[
        {
          id: "marcus",
          name: "Marcus Vance",
          role: "Head of Growth, Northstar",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "Moving our lifecycle emails to Postwise doubled onboarding activation in three weeks. The visual builder is fast and our designers love it.",
        },
        {
          id: "hannah",
          name: "Hannah Lindqvist",
          role: "Marketing Lead, Veloce",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          content:
            "Our weekly newsletter open rate jumped from 24% to 41% after we turned on send-time optimization and AI subject testing.",
        },
        {
          id: "devon",
          name: "Devon Brooks",
          role: "Product Director, Kinetix",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          content:
            "Postwise replaced three separate tools for our team. Every transactional and promotional flow now lives in one clean dashboard.",
        },
        {
          id: "priya",
          name: "Priya Nair",
          role: "VP of Marketing, Solis",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 5,
          content:
            "Deliverability used to be our biggest bottleneck. With automated warmup our campaigns now land in the primary inbox, every time.",
        },
      ]}
    />
  );
}
// #endregion team-love

export default function ReviewsStaggerDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <TeamLove />
    </div>
  );
}
