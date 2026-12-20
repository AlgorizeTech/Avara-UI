"use client";

import { ReviewsInset } from "@/components/custom/blocks/ReviewsInsetBlock";

// #region saas-customers
function CustomerReviews() {
  return (
    <ReviewsInset
      title="Why product teams switch to Meridian"
      subtitle="Real results from the teams that switched, in their own words."
      reviews={[
        {
          id: "priya",
          name: "Priya Nair",
          role: "Head of Product, Fieldnote",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          title: "Onboarding rebuilt in two sprints",
          content:
            "We rebuilt onboarding on Meridian in two sprints instead of six. The guided checklist alone cut support tickets in half, and the team finally stopped arguing about the empty states.",
          metric: { value: "-52%", label: "support tickets" },
          verified: true,
        },
        {
          id: "daniel",
          name: "Daniel Reyes",
          role: "CTO, Lumen Health",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          title: "Passed our accessibility audit first time",
          content:
            "Our accessibility audit used to block every release. With Meridian the audit passed first time, and the engineers kept the keyboard behaviour without writing any of it themselves.",
          metric: { value: "0", label: "audit blockers" },
          verified: true,
        },
        {
          id: "mara",
          name: "Mara Jade",
          role: "Design Lead, Paperplane",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          title: "Our Figma file and the app finally match",
          content:
            "Tokens flow from Figma to the app, so the shipped product looks like the design. Handoff meetings went from an hour to a quick check-in.",
          verified: true,
        },
        {
          id: "leo",
          name: "Leo Silva",
          role: "Founder, Hollow",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 4,
          title: "Solo launch in a weekend",
          content:
            "I launched my SaaS alone in a weekend. The pricing and settings screens looked finished from the first commit. I would like more chart types.",
          metric: { value: "2 days", label: "to first customers" },
        },
        {
          id: "june",
          name: "June Carter",
          role: "VP Engineering, Kestrel",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
          rating: 5,
          title: "A kit the whole team agreed on",
          content:
            "Typed props, clear docs, and no surprises in the bundle. It is the first UI kit our backend and frontend teams both signed off on.",
          verified: true,
        },
        {
          id: "hannah",
          name: "Hannah Weiss",
          role: "Design Lead, Orbit Labs",
          rating: 5,
          title: "Three tools became one",
          content:
            "Design, specs and sign-off now live in one place. We cancelled two subscriptions the week we switched and nobody missed them.",
          metric: { value: "3 to 1", label: "tools replaced" },
          verified: true,
        },
        {
          id: "sam",
          name: "Sam Okafor",
          role: "Founder, Kobo Studio",
          rating: 5,
          title: "Support that actually answers",
          content:
            "I asked a billing question on a Sunday and had a real answer within ten minutes. That is rare enough that we told our whole team.",
          metric: { value: "10 min", label: "first reply" },
          verified: true,
        },
      ]}
    />
  );
}
// #endregion saas-customers

export default function ReviewsInsetDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CustomerReviews />
      </div>
    </div>
  );
}
