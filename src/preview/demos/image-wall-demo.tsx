"use client";

import { ImageWall, type WallItem } from "@/components/custom/blocks/ImageWallBlock";

// Screenshots of this library's own sections, captured from their previews.
const WALL_IMAGES: Record<string, string> = {
  "bento-showcase": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/bento-showcase-1790516064489.jpg",
  "book-appointment": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/book-appointment-1790516064490.jpg",
  "calendar": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/calendar-1790516064491.jpg",
  "chart": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516056/chart-1790516064492.jpg",
  "collage-hero": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/collage-hero-1790516064493.jpg",
  "data-flow": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516056/data-flow-1790516064493.jpg",
  "data-grid": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516056/data-grid-1790516064494.jpg",
  "fashion-hero": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516058/fashion-hero-1790516064495.jpg",
  "footer": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/footer-1790516064495.jpg",
  "hero": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/hero-1790516064495.jpg",
  "hero-carousel": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516059/hero-carousel-1790516064496.jpg",
  "honeycomb-hero": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516059/honeycomb-hero-1790516064497.jpg",
  "invoice": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516059/invoice-1790516064498.jpg",
  "login-form": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516058/login-form-1790516064498.jpg",
  "navbar": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/navbar-1790516064499.jpg",
  "newsletter": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516058/newsletter-1790516064499.jpg",
  "gallery": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516058/orbit-gallery-1790516064499.jpg",
  "platform-grid": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/platform-grid-1790516064500.jpg",
  "pricing": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516058/pricing-1790516064500.jpg",
  "product-details": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516058/product-details-1790516064500.jpg",
  "profile-page": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516058/profile-page-1790516064501.jpg",
  "reviews": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516059/reviews-1790516064502.jpg",
  "support-hero": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516059/support-hero-1790516064502.jpg",
  "waitlist": "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516059/waitlist-1790516064503.jpg",
};

const wall = (name: string, title: string): WallItem => ({
  title,
  image: WALL_IMAGES[name],
});

const ITEMS: WallItem[] = [
  wall("hero", "Word bounce hero"),
  wall("pricing", "Product showcase"),
  wall("bento-showcase", "Bento showcase"),
  wall("book-appointment", "Book appointment"),
  wall("collage-hero", "Collage hero"),
  wall("fashion-hero", "Fashion hero"),
  wall("hero-carousel", "Hero carousel"),
  wall("honeycomb-hero", "Honeycomb hero"),
  wall("gallery", "Gallery"),
  wall("newsletter", "Newsletter"),
  wall("waitlist", "Waitlist"),
  wall("footer", "Footer"),
  wall("support-hero", "Support hero"),
  wall("platform-grid", "Platform grid"),
  wall("profile-page", "Profile page"),
  wall("data-flow", "Data flow"),
  wall("navbar", "Navbar"),
  wall("login-form", "Login form"),
  wall("chart", "Chart"),
  wall("product-details", "Product details"),
  wall("reviews", "Reviews"),
  wall("calendar", "Calendar"),
  wall("invoice", "Invoice"),
  wall("data-grid", "Data grid"),
];

export default function ImageWallDemo({
  interval = true,
  intervalTime = 5500,
  order = "serial",
  zoom = 1.35,
  columns = 4,
  example = "window",
  highlightFocus = true,
  focus,
  draggable = false,
}: {
  /** Milliseconds the camera rests on a card, or boolean (`true` = `intervalTime` / 5500ms, `false` = off). */
  interval?: number | boolean;
  /** Custom interval time in milliseconds when `interval={true}`. Defaults to 5500. */
  intervalTime?: number;
  /** Card by card, or every card once per round in a random order. */
  order?: "serial" | "shuffle";
  /** The camera's resting scale. */
  zoom?: number;
  /** Columns in one tile. */
  columns?: number;
  /** `window` is a tall box, one card at a time; `band` a short strip that shows a few. */
  example?: "window" | "band";
  /** Whether the center card is bright while surrounding cards are slightly dimmed. */
  highlightFocus?: boolean;
  /** Alias for `highlightFocus`. */
  focus?: boolean;
  /** Whether the user can drag and pan the wall infinitely in all 4 directions. */
  draggable?: boolean;
}) {
  const isFocusable = focus ?? highlightFocus;
  const isIntervalEnabled = interval !== false && interval !== 0;
  const resolvedMs = typeof interval === "number" && interval > 0 ? interval : intervalTime;

  return (
    <div className="w-full overflow-hidden rounded-[1.75rem] bg-background shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
      <ImageWall
        items={ITEMS}
        interval={isIntervalEnabled ? resolvedMs : false}
        intervalTime={resolvedMs}
        order={order}
        zoom={example === "band" && zoom === 1.35 ? 0.72 : zoom}
        columns={columns}
        highlightFocus={isFocusable}
        draggable={draggable}
        className="h-[38rem] sm:h-[44rem]"
      />
    </div>
  );
}
