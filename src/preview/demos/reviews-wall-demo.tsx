"use client";

import { ReviewsWall } from "@/components/custom/blocks/ReviewsWallBlock";

// #region developer-posts
function DeveloperPosts() {
  return (
    <ReviewsWall
      title="What builders are saying"
      subtitle="Posts and reviews from developers and designers shipping with Northkit."
      highlight="Northkit"
      initialCount={6}
      posts={[
        {
          id: "noor",
          name: "Noor Haque",
          source: "x",
          handle: "noorbuilds",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          message:
            "Swapped our whole settings area to Northkit last night. The dialogs open out of the button that triggered them and it feels so good. Two hours, zero custom CSS.",
          url: "https://x.com/noorbuilds",
          profile: "https://x.com/noorbuilds",
        },
        {
          id: "daniel",
          name: "Daniel Reyes",
          source: "linkedin",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          message:
            "We compared four component libraries for our design system. Northkit was the only one where dark mode, keyboard support and motion were already finished. We went live in the same sprint.",
          url: "https://www.linkedin.com/",
        },
        {
          id: "mara",
          name: "Mara Jade",
          source: "web",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          message:
            "Installing one component with the CLI and finding it already themed to my brand colours is the first time a UI kit has felt made for me.",
        },
        {
          id: "leo",
          name: "Leo Silva",
          source: "x",
          handle: "leosilva_dev",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          message:
            "Northkit's pricing table is the nicest I have shipped. The toggle morphs the numbers instead of swapping them. Clients keep asking how we did it.",
          url: "https://x.com/leosilva_dev",
        },
        {
          id: "june",
          name: "June Carter",
          source: "linkedin",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
          message:
            "As a designer who codes a little, I can finally hand over a Figma file and get back something that looks the same. The tokens do the work.",
          url: "https://www.linkedin.com/",
        },
        {
          id: "ana",
          name: "Ana Watson",
          source: "web",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg",
          rating: 4,
          message:
            "Great docs, and every example is ready to paste. I would love a few more chart types, but the rest of our dashboard came straight from Northkit.",
        },
        {
          id: "omar",
          name: "Omar Farouk",
          source: "x",
          handle: "omar_ships",
          message:
            "Moved a Vite app over from another kit in a weekend. Not one Next.js import in the source, which is exactly what I needed.",
          url: "https://x.com/omar_ships",
        },
        {
          id: "priya",
          name: "Priya Nair",
          source: "linkedin",
          rating: 5,
          message:
            "Our support team's favourite part: the focus states. We stopped getting keyboard bug reports the week we switched.",
          url: "https://www.linkedin.com/",
        },
      ]}
    />
  );
}
// #endregion developer-posts

export default function ReviewsWallDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <DeveloperPosts />
      </div>
    </div>
  );
}
