"use client";

import { GuestFavoriteCard } from "@/components/custom/blocks/GuestFavoriteCardBlock";

// #region guest-favorite-card
function GuestFavoriteBannerExample() {
  return (
    <GuestFavoriteCard
      badgeTitle="Travelers' pick"
      subtitle="Consistently ranked among the highest-rated stays by recent guests"
      rating={4.97}
      reviewCount={31}
      reviewLabel="Reviews"
    />
  );
}
// #endregion guest-favorite-card

export default function GuestFavoriteCardDemo() {
  return (
    <div className="w-full p-2 sm:p-4">
      <div className="mx-auto w-full max-w-3xl">
        <GuestFavoriteBannerExample />
      </div>
    </div>
  );
}
