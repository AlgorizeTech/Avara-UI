"use client";

import { AudioPlayer } from "@/components/custom/blocks/AudioPlayerBlock";

export default function AudioPlayerDemo({
  variant = "hero",
  enableGlow = true,
  skipSeconds = 10,
  loop = false,
  color = "primary",
}: {
  variant?: "hero" | "bar";
  enableGlow?: boolean;
  skipSeconds?: number;
  loop?: boolean;
  color?: string;
}) {
  return (
    <div
      style={{ "--theme-color": color.startsWith("#") ? color : `var(--${color},var(--primary))` } as React.CSSProperties}
      className="w-full p-4 md:p-8"
    >
      <div className="mx-auto w-full max-w-4xl rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent">
        <AudioPlayer
          variant={variant}
          enableGlow={enableGlow}
          skipSeconds={skipSeconds}
          loop={loop}
          badge="Now Playing"
          title="It All Began With a Burst"
          subtitle="Kishi Bashi — 151a"
          artworkUrl="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145142/photo-1511671782779-c97d3d27a1d4-1790145143493.jpg"
          artworkAlt="Studio microphone in warm light"
        />
      </div>
    </div>
  );
}
