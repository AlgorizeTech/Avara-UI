"use client";

import {
  MarqueeBlock,
  MarqueeLogo,
  MarqueeQuote,
} from "@/components/custom/blocks/MarqueeBlock";
import { VerticalTabs } from "@/components/custom/blocks/VerticalTabs";

const svg = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

const brands = [
  { name: "Lumen", mark: svg(<><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>) },
  { name: "Northwind", mark: svg(<path d="M4 19 12 4l8 15-8-4z" />) },
  { name: "Orbital", mark: svg(<><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)" /><circle cx="12" cy="12" r="2" /></>) },
  { name: "Fable", mark: svg(<path d="M5 6h14M5 12h9M5 18h12" />) },
  { name: "Kite", mark: svg(<path d="M12 3l7 9-7 9-7-9z" />) },
  { name: "Pulse", mark: svg(<path d="M3 12h4l3-7 4 14 3-7h4" />) },
  { name: "Mosaic", mark: svg(<><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></>) },
  { name: "Halo", mark: svg(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></>) },
];

const quotes = [
  { name: "Ana Reyes", role: "Product Lead, Lumen", text: "We replaced three tools with this and the team noticed within a week.", avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Tom Marsh", role: "CTO, Northwind", text: "Clean code, sensible defaults, and nothing I had to fight to restyle.", avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Mara Kim", role: "Designer, Orbital", text: "It finally feels calm. The motion is there, but it never shouts.", avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Jonas Weber", role: "Engineer, Fable", text: "Dropped it in on Monday and shipped the landing page on Tuesday." },
  { name: "Priya Nair", role: "Founder, Kite", text: "Our sign-ups moved the week we added real customer quotes." },
  { name: "Leo Santos", role: "Head of Growth, Pulse", text: "The one section on the page people actually mention to us." },
];

const images = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1519681393784-d120267933ba-1790146212210.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
];

export default function MarqueeDemo({
  example = "logos",
}: {
  example?: "logos" | "tabs" | "quotes" | "images";
}) {
  return (
    <div className="w-full">
      <div className="w-full p-4 sm:p-6 md:p-8">
        {example === "logos" && (
          <MarqueeBlock speed="slow" gap="0.75rem" fade pauseOnHover focusOnHover className="py-5">
            {brands.map((b) => (
              <MarqueeLogo key={b.name} name={b.name} mark={b.mark} />
            ))}
          </MarqueeBlock>
        )}

        {example === "tabs" && (
          <VerticalTabs
            variant="pill"
            tabs={[
              { id: "all", label: "Everyone", content: <MarqueeBlock speed="slow" gap="0.75rem" fade pauseOnHover className="py-5">{brands.map((b) => <MarqueeLogo key={b.name} name={b.name} mark={b.mark} />)}</MarqueeBlock> },
              { id: "design", label: "Design", content: <MarqueeBlock direction="right" speed="slow" gap="0.75rem" fade pauseOnHover className="py-5">{brands.slice(0, 4).map((b) => <MarqueeLogo key={b.name} name={b.name} mark={b.mark} />)}</MarqueeBlock> },
              { id: "eng", label: "Engineering", content: <MarqueeBlock speed="slow" gap="0.75rem" fade pauseOnHover className="py-5">{brands.slice(4).map((b) => <MarqueeLogo key={b.name} name={b.name} mark={b.mark} />)}</MarqueeBlock> },
            ]}
          />
        )}

        {example === "quotes" && (
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
            <MarqueeBlock direction="up" speed={60} gap="1rem" fade pauseOnHover className="h-[24rem] px-2 sm:h-[28rem]">
              {quotes.slice(0, 3).map((q) => (
                <MarqueeQuote key={q.name} {...q} className="w-full sm:w-full" />
              ))}
            </MarqueeBlock>
            <MarqueeBlock direction="down" speed={60} gap="1rem" fade pauseOnHover className="hidden h-[28rem] px-2 sm:flex">
              {quotes.slice(3).map((q) => (
                <MarqueeQuote key={q.name} {...q} className="w-full sm:w-full" />
              ))}
            </MarqueeBlock>
          </div>
        )}

        {example === "images" && (
          <MarqueeBlock speed="slow" gap="1rem" fade pauseOnHover focusOnHover className="py-5">
            {images.map((src) => (
              <div key={src} data-marquee-item className="h-32 w-48 shrink-0 overflow-hidden rounded-[1.25rem] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:h-40 sm:w-56">
                <img src={src} alt="Landscape" className="size-full object-cover" />
              </div>
            ))}
          </MarqueeBlock>
        )}
      </div>
    </div>
  );
}
