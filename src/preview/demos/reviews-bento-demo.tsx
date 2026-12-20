"use client";

import { ReviewsBento } from "@/components/custom/blocks/ReviewsBentoBlock";

// #region product-wall
function ProductWall() {
  return (
    <ReviewsBento
      title="Loved by the teams who ship with Meridian"
      subtitle="Real results from product, design and engineering teams."
      totalReviews={2400}
      reviews={[
        {
          id: "priya",
          name: "Priya Nair",
          role: "Head of Product, Fieldnote",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
          rating: 5,
          content:
            "Meridian replaced three tools and a spreadsheet. Our roadmap reviews went from a weekly argument to a ten-minute check-in.",
        },
        {
          id: "daniel",
          name: "Daniel Reyes",
          role: "CTO, Lumen Health",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
          rating: 5,
          content: "We went live in the same sprint we signed up. The import tools worked on our messy data.",
          metric: { value: "11 days", label: "from signup to rollout" },
        },
        {
          id: "mara",
          name: "Mara Jade",
          role: "Design Lead, Paperplane",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
          rating: 5,
          content: "Finally a tool that designers and engineers both open on purpose.",
        },
        {
          id: "leo",
          name: "Leo Silva",
          role: "Founder, Hollow",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
          rating: 5,
          content: "I stopped writing status updates. The team just reads the board.",
        },
        {
          id: "june",
          name: "June Carter",
          role: "VP Engineering, Kestrel",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg",
          rating: 4,
          content:
            "Support answered our permissions question within the hour. The only thing we miss is a native mobile app.",
        },
        {
          id: "omar",
          name: "Omar Farouk",
          role: "COO, Brightpath",
          avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg",
          rating: 5,
          content: "Pricing is clear and so are the invoices. Our finance team sent a thank-you note.",
        },
      ]}
    />
  );
}
// #endregion product-wall

export default function ReviewsBentoDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <ProductWall />
      </div>
    </div>
  );
}
