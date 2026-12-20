"use client";

import { ReviewsSummary } from "@/components/custom/blocks/ReviewsSummaryBlock";

// #region product-page
function ProductPageReviews() {
  return (
    <ReviewsSummary
      title="Customer reviews"
      reviews={[
        {
          id: "r1",
          name: "Priya Nair",
          role: "Verified buyer, London",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          title: "Exactly as described, and faster",
          content:
            "Set up in ten minutes and the first report was ready that afternoon. The import handled our messy spreadsheets without complaint.",
          date: "2026-03-14",
          verified: true,
          helpful: 48,
        },
        {
          id: "r2",
          name: "Daniel Reyes",
          role: "Verified buyer, Austin",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 4,
          title: "Great, with one rough edge",
          content:
            "Everything the team needs is here. Exporting to PDF breaks long tables across pages, which support is already looking at.",
          date: "2026-02-27",
          verified: true,
          helpful: 31,
        },
        {
          id: "r3",
          name: "Mara Jade",
          role: "Verified buyer, Berlin",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          title: "Our whole team uses it daily",
          content:
            "Three weeks in and nobody has gone back to the old process. The shared views are the feature I did not know I needed.",
          date: "2026-02-09",
          verified: true,
          helpful: 27,
        },
        {
          id: "r4",
          name: "Leo Silva",
          role: "Reviewer, Lisbon",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 3,
          title: "Good, but the mobile view needs work",
          content:
            "Solid on desktop. On my phone the filters are cramped, so I mostly check it at my desk.",
          date: "2026-01-22",
          helpful: 19,
        },
        {
          id: "r5",
          name: "June Carter",
          role: "Verified buyer, Toronto",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
          rating: 5,
          title: "Support is the real product",
          content:
            "I asked a question on Friday evening and had a proper answer, with a screenshot, within the hour.",
          date: "2026-01-05",
          verified: true,
          helpful: 22,
        },
        {
          id: "r6",
          name: "Hannah Weiss",
          role: "Verified buyer, Munich",
          rating: 5,
          title: "Replaced three tools with one",
          content:
            "We cancelled two subscriptions the week we switched. Reports, comments and approvals now live in the same place.",
          date: "2025-12-18",
          verified: true,
          helpful: 22,
        },
        {
          id: "r7",
          name: "Sam Okafor",
          role: "Verified buyer, Lagos",
          rating: 4,
          title: "Support answered in minutes",
          content:
            "Had a billing question on a Sunday and got a real answer in ten minutes. The product is great too.",
          date: "2025-11-30",
          verified: true,
          helpful: 14,
        },
        {
          id: "r8",
          name: "Chloe Martin",
          role: "Reviewer, Toronto",
          rating: 2,
          title: "Notifications are too noisy",
          content:
            "Great features, but the default email notifications flooded my inbox until I found the settings page.",
          date: "2025-11-04",
          helpful: 9,
        },
        {
          id: "r9",
          name: "Ravi Patel",
          role: "Verified buyer, Pune",
          rating: 5,
          title: "Worth it for the shared views alone",
          content:
            "Our weekly review went from an hour of screen sharing to a link everyone opens on their own.",
          date: "2025-10-12",
          verified: true,
          helpful: 17,
        },
      ]}
    />
  );
}
// #endregion product-page

export default function ReviewsSummaryDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <ProductPageReviews />
      </div>
    </div>
  );
}
