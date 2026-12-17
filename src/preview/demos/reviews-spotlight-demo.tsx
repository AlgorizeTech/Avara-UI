"use client";

import { ReviewsSpotlight } from "@/components/custom/blocks/ReviewsSpotlightBlock";

// #region agency-results
function AgencyResults() {
  return (
    <ReviewsSpotlight
      title="Results our clients talk about"
      autoSlideInterval={7000}
      reviews={[
        {
          id: "arlene",
          name: "Arlene McCoy",
          role: "CEO, Fieldnote",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "They pushed back on our weak ideas and proposed better ones. The new checkout lifted conversion by 40% in the first month.",
          metric: { value: "+40%", label: "checkout conversion" },
        },
        {
          id: "tamar",
          name: "Tamar Mendelson",
          role: "Head of Product, Lumen",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          content:
            "We shipped a full redesign in the time we had budgeted for one page. Every screen came with real states, not just the happy path.",
          metric: { value: "3x", label: "faster to ship" },
        },
        {
          id: "sofia",
          name: "Sofia Chen",
          role: "Systems Architect, Orbital",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          content:
            "Accessibility and performance were already handled, which took six weeks off our launch roadmap.",
          metric: { value: "6 wks", label: "saved on launch" },
        },
        {
          id: "marcus",
          name: "Marcus Vance",
          role: "Tech Lead, Hollow",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 5,
          content:
            "Clean types, documented exports and a setup that took minutes. It is the first UI kit our whole team agreed on.",
        },
      ]}
    />
  );
}
// #endregion agency-results

export default function ReviewsSpotlightDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <AgencyResults />
      </div>
    </div>
  );
}
