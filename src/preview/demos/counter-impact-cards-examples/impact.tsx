"use client";

import { CounterImpactCards } from "@/components/custom/blocks/CounterImpactCardsBlock";

// Photos from Pexels (free to use). Any <img> or <svg> works as `media`.
const photo = (id: number, alt: string) => (
  <img
    src={`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=500`}
    alt={alt}
    loading="lazy"
    className="size-full object-cover object-top"
  />
);

const stats = [
  {
    value: 200, suffix: "k", label: "Classes/month",
    note: "We conducted more than 200k classes every month",
    media: photo(4145146, "A child learning on a tablet"),
  },
  {
    value: 30, suffix: "+", label: "Countries",
    note: "We operate globally in 30+ countries",
    media: photo(11286160, "A girl holding a globe above her head"),
  },
  {
    value: 80, suffix: "k+", label: "Students",
    note: "We teach more than 80k+ classes every year",
    media: photo(9428572, "A boy in a superhero mask and cape"),
  },
];

export default function ImpactCounter() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <CounterImpactCards
          heading="Our Impact"
          description="How we are helping children build confidence and creativity."
          stats={stats}
        />
      </div>
    </div>
  );
}
