"use client";

import { CounterImpactCards } from "@/components/custom/blocks/CounterImpactCardsBlock";

// Cut-outs (transparent background) of free Pexels photos, so they sit on the card in light and dark.
// Any <img> or <svg> with a transparent background works as `media`.
const photo = (file: string, alt: string) => (
  <img src={`/assets/previews/impact/${file}.webp`} alt={alt} loading="lazy" />
);

const stats = [
  {
    value: 200, suffix: "k", label: "Classes/month",
    note: "We conducted more than 200k classes every month",
    media: photo("learning-tablet", "A child learning on a tablet"),
  },
  {
    value: 30, suffix: "+", label: "Countries",
    note: "We operate globally in 30+ countries",
    media: photo("globe-girl", "A girl holding a globe above her head"),
  },
  {
    value: 80, suffix: "k+", label: "Students",
    note: "We teach more than 80k+ classes every year",
    media: photo("hero-boy", "A boy in a superhero mask and cape"),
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
