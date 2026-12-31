"use client";

import { PromoBannerRow } from "@/components/custom/blocks/PromoBannerCardBlock";

// #region promo-banners
function PromoBannersExample() {
  return (
    <PromoBannerRow
      items={[
        {
          title: "Save 15% on featured boutique hotels this season",
          actionLabel: "Browse hotels",
          icon: "luggage-cart",
        },
        {
          title: "Check out weekend getaways near you",
          actionLabel: "Browse stays",
          icon: "map-pin",
        },
        {
          title: "Discover Guest favorites",
          subtitle: "Top-rated stays loved by travelers",
          actionLabel: "Explore top",
          icon: "gold-laurel",
        },
      ]}
    />
  );
}
// #endregion promo-banners

export default function PromoBannerCardDemo() {
  return (
    <div className="w-full p-2 sm:p-4">
      <PromoBannersExample />
    </div>
  );
}
