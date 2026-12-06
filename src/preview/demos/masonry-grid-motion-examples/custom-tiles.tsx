"use client";

import { MasonryGrid } from "@/components/custom/blocks/motion/MasonryGridBlock";

const quotes = [
  { id: "1", name: "Maya Chen", role: "Design lead", text: "We replaced three layout hacks with one grid and the page finally feels calm." },
  { id: "2", name: "Tom Alvarez", role: "Engineer", text: "Drop in your own tile, keep the entrance. That is the whole integration." },
  { id: "3", name: "Priya Nair", role: "Founder", text: "Our customers read every card now. The slow blur-in makes them look twice, and the longer quotes still sit nicely next to the short ones." },
  { id: "4", name: "Lena Fischer", role: "Product manager", text: "Looks designed even with placeholder copy." },
  { id: "5", name: "Sam Okafor", role: "Developer advocate", text: "Cards of any height, no measuring, no layout shift." },
];

export default function Testimonials() {
  return (
    <MasonryGrid
      items={quotes}
      columnsClassName="columns-1 sm:columns-2 lg:columns-3"
      gapClassName="gap-4"
      renderItem={(quote) => (
        <figure className="rounded-[1.25rem] bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:p-5">
          <blockquote className="text-sm leading-relaxed text-foreground sm:text-base">{quote.text}</blockquote>
          <figcaption className="mt-4 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{quote.name}</span>, {quote.role}
          </figcaption>
        </figure>
      )}
    />
  );
}
