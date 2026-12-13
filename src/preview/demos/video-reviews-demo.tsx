"use client";

import {
  VideoReviews,
  type VideoReview,
} from "@/components/custom/blocks/VideoReviewsBlock";

const reviews: VideoReview[] = [
  {
    id: "amara",
    name: "Amara Okafor",
    role: "Head of Design, Northwind",
    quote: "We shipped our redesign in half the time, and the team actually enjoyed it.",
    videoSrc: "/videos/sanctuary.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  },
  {
    id: "daniel",
    name: "Daniel Reyes",
    role: "CTO, Fieldnote",
    quote: "Installing it was one command. Customising it took an afternoon, not a sprint.",
    videoSrc: "/videos/rainforest.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790159968/photo-1470058869958-2a77ade41c02-1790159970122.jpg",
  },
  {
    id: "priya",
    name: "Priya Nair",
    role: "Founder, Lumen Studio",
    quote: "Our clients notice the polish before they notice anything else.",
    videoSrc: "/videos/ridge.mp4",
    posterUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
];

export default function VideoReviewsDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full p-4 sm:p-6 md:p-8">
        <VideoReviews reviews={reviews} />
      </div>
    </div>
  );
}
