"use client";

import { ReviewsGuestFavorite } from "@/components/custom/blocks/ReviewsGuestFavoriteBlock";

// #region guest-favorite
function GuestFavoriteStay() {
  return (
    <ReviewsGuestFavorite
      rating={5.0}
      title="Guest favorite"
      subtitle="This home is a guest favorite based on ratings, reviews, and reliability"
      distribution={[
        { level: 5, percentage: 100 },
        { level: 4, percentage: 0 },
        { level: 3, percentage: 0 },
        { level: 2, percentage: 0 },
        { level: 1, percentage: 0 },
      ]}
      categories={[
        { label: "Cleanliness", score: "4.6", icon: "cleanliness" },
        { label: "Accuracy", score: "5.0", icon: "accuracy" },
        { label: "Check-in", score: "5.0", icon: "check-in" },
        { label: "Communication", score: "5.0", icon: "communication" },
        { label: "Location", score: "4.9", icon: "location" },
        { label: "Value", score: "5.0", icon: "value" },
      ]}
    />
  );
}
// #endregion guest-favorite

export default function ReviewsGuestFavoriteDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <GuestFavoriteStay />
      </div>
    </div>
  );
}
