"use client";

import { NativePlayer } from "@/components/custom/blocks/VideoPlayerNativeBlock";

export default function VideoPlayerNativeDemo({
  aspectRatio = "16/9",
  skipSeconds = 10,
  loop = false,
  muted = false,
  autoPlay = false,
}: {
  aspectRatio?: "16/9" | "21/9" | "4/3" | "1/1";
  skipSeconds?: number;
  loop?: boolean;
  muted?: boolean;
  autoPlay?: boolean;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <NativePlayer
          aspectRatio={aspectRatio}
          skipSeconds={skipSeconds}
          loop={loop}
          muted={muted}
          autoPlay={autoPlay}
          src="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-576p.mp4"
          srcType="video/mp4"
          posterUrl="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-HD.jpg"
          title="View From A Blue Moon"
          subtitle="Trailer"
          chapters={[
            { time: 0, title: "Opening" },
            { time: 20, title: "The ride" },
            { time: 45, title: "Finale" },
          ]}
        />
      </div>
    </div>
  );
}
