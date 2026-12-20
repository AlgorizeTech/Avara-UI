"use client";

import { ReviewsCounter } from "@/components/custom/blocks/ReviewsCounterBlock";

// #region client-stories
function ClientStories() {
  return (
    <ReviewsCounter
      caption="Trusted by product leaders building standout digital brands."
      reviews={[
        {
          id: "ariful",
          name: "Ariful Hasan",
          role: "VP Product, Northwind",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          content:
            "Working with them changed how customers experience our platform. The design system gave our whole team speed, consistency and confidence.",
        },
        {
          id: "nadia",
          name: "Nadia Rahman",
          role: "Founder, Kobo Studio",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "From discovery to launch day every interaction felt sharp and purposeful. Our sign-up conversion rose within the first two weeks.",
        },
        {
          id: "tariq",
          name: "Tariq Mahmud",
          role: "CTO, Fieldnote",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 5,
          content:
            "They bridged brand storytelling and product UI without compromise, and turned a dense roadmap into a clean, memorable flagship.",
        },
        {
          id: "maya",
          name: "Maya Lin",
          role: "Creative Lead, Orbit Labs",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          content:
            "Their care with type, pacing and responsive craft set a new bar for every release we ship across web and mobile.",
        },
        {
          id: "ethan",
          name: "Ethan Cole",
          role: "Head of Growth, Lumen",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_640,c_fill,g_face/v1790145141/pexels-photo-6311475-1790145143489.jpg",
          rating: 5,
          content:
            "We needed a partner who could think strategically and ship fast. They delivered a modular foundation our team still scales with ease.",
        },
      ]}
    />
  );
}
// #endregion client-stories

export default function ReviewsCounterDemo() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
      <ClientStories />
    </div>
  );
}
