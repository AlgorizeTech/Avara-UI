"use client";

import {
  MarqueeBlock,
  MarqueeLogo,
  MarqueeQuote,
} from "@/components/custom/blocks/MarqueeBlock";

const sponsors = [
  { title: "AI Interview", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746179/upload/vvupd-removebg-preview-1775746179435.webp" },
  { title: "ChatBot", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746025/upload/screenshot_5-removebg-preview-1775746024681.webp" },
  { title: "TrackCer", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775729872/upload/6_tracker-removebg-preview-1775729872125.webp" },
  { title: "Neo Digital", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746354/upload/5_neo_digital-removebg-preview-1775746354264.webp" },
  { title: "PreHospitalHalo", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771304264/upload/logo-new.png" },
  { title: "Manhattan Suites", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1763025820/upload/manhattan.png" },
  { title: "Gamehunt", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771175425/upload/1%2520transparent%2520bg.png" },
  { title: "TELE DOCTOR", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074014/upload/teledoc.png" },
  { title: "Fevafit", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074043/upload/fevafit.png" },
  { title: "Lawtio", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074056/upload/lawtio.png" },
];

const tech = [
  { name: "HTML", src: "https://avaraui.com/assets/tech-icons/HTML.png" },
  { name: "CSS", src: "https://avaraui.com/assets/tech-icons/css.png" },
  { name: "JavaScript", src: "https://avaraui.com/assets/tech-icons/JavaScript.png" },
  { name: "TypeScript", src: "https://avaraui.com/assets/tech-icons/TypeScript.png" },
  { name: "React", src: "https://avaraui.com/assets/tech-icons/react.png" },
  { name: "Next.js", src: "https://avaraui.com/assets/tech-icons/nextjs.png" },
  { name: "Tailwind", src: "https://avaraui.com/assets/tech-icons/tailwind.png" },
  { name: "shadcn/ui", src: "https://avaraui.com/assets/tech-icons/shadcn-avatar.jpg" },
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
  example?: "logos" | "tech" | "quotes" | "images";
}) {
  return (
    <div className="w-full">
      <div className="w-full p-4 sm:p-6 md:p-8">
        {example === "logos" && (
          <MarqueeBlock speed="slow" gap="3rem" fade pauseOnHover className="py-2">
            {sponsors.map((s) => (
              <img
          key={s.title}
          src={s.image}
          alt={s.title}
          data-marquee-item
          className="h-7 w-auto max-w-32 shrink-0 object-contain opacity-50 brightness-0 transition-[filter,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-100 hover:brightness-100 hover:invert-0 dark:invert sm:h-9 sm:max-w-40"
        />
            ))}
          </MarqueeBlock>
        )}

        {example === "tech" && (
          <MarqueeBlock direction="right" speed="slow" gap="0.75rem" fade pauseOnHover className="py-5">
            {tech.map((t) => (
              <MarqueeLogo key={t.name} name={t.name} mark={<img src={t.src} alt="" />} />
            ))}
          </MarqueeBlock>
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
