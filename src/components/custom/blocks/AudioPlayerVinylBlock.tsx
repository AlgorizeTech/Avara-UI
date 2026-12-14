"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { arriveIn } from "@/lib/animate";
import {
  HeartIcon,
  PauseIcon,
  PlayIcon,
  Share2Icon,
  SkipBackIcon,
  SkipForwardIcon,
} from "@/components/custom/ui/animated-icons";
import {
  type AudioTrack,
  approach,
  formatTime,
  sliderProps,
  useAudioPlayer,
  useFitScale,
  useFrameLoop,
} from "@/components/custom/ui/audio-kit";

export interface AudioPlayerVinylCurator {
  name: string;
  handle: string;
  avatarUrl?: string;
}

export interface AudioPlayerVinylProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Playlist. The disc, title and times follow the active track. */
  tracks?: AudioTrack[];
  /** Who shared the mix, shown in the pill over the corner. */
  curator?: AudioPlayerVinylCurator;
  /** Small label over the heart button, usually the genre. */
  tag?: string;
  /** Printed along the bottom edge. */
  mixLabel?: string;
  year?: string;
  /** Logo line over the play button. */
  brand?: string;
  onShare?: () => void;
  onTrackChange?: (index: number) => void;
}

const DEFAULT_TRACKS: AudioTrack[] = [
  {
    title: "Summer Breeze",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Chill_Wave_%28ISRC_USUAN1600048%29.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_600,c_fill/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
  {
    title: "Golden Hour",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Chill_%28ISRC_USUAN1100375%29.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,h_600,c_fill/v1790145142/photo-1511671782779-c97d3d27a1d4-1790145143493.jpg",
  },
];

const DEFAULT_CURATOR: AudioPlayerVinylCurator = {
  name: "Ana Watson",
  handle: "@anawatson",
  avatarUrl:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
};

// ---- design constants (drawn at 380 x 350, scaled to fit) ----
const W = 380;
const H = 350;
const SCRIPT = '"Segoe Script","Snell Roundhand","Bradley Hand","Brush Script MT",cursive';

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const GRAY =
  "bg-foreground/55 text-white backdrop-blur-sm transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/65 active:scale-[0.98] motion-reduce:transition-none";

export const AudioPlayerVinyl = React.forwardRef<HTMLDivElement, AudioPlayerVinylProps>(
  (
    {
      tracks = DEFAULT_TRACKS,
      curator = DEFAULT_CURATOR,
      tag = "House",
      mixLabel = "Mix Vol 02",
      year = "2029",
      brand = "Chole",
      onShare,
      onTrackChange,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const [index, setIndex] = useState(0);
    const [liked, setLiked] = useState(false);
    const track = tracks[index] ?? tracks[0];
    const n = tracks.length;

    const pick = (i: number) => {
      setIndex(i);
      onTrackChange?.(i);
    };
    const player = useAudioPlayer({ src: track.src, onEnded: () => pick((index + 1) % n) });
    const { playing, progress, current, duration } = player;

    const { ref: fitRef, scale } = useFitScale(W, 1.3);
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (root.current) arriveIn(root.current, 0, "", 1.7);
    }, []);

    // The disc turns while playing and swells with the loudness.
    const disc = useRef<HTMLDivElement>(null);
    const spin = useRef({ deg: 0, last: 0, level: 0 });
    useFrameLoop(playing, (t) => {
      const s = spin.current;
      const dt = s.last ? Math.min(64, t - s.last) : 16;
      s.last = t;
      s.deg = (s.deg + dt * 0.022) % 360;
      s.level = approach(s.level, player.sample(6).level, 0.25);
      if (disc.current) disc.current.style.transform = `rotate(${s.deg}deg) scale(${1 + s.level * 0.04})`;
    });
    useEffect(() => {
      if (!playing) spin.current.last = 0;
    }, [playing]);

    const scrub = sliderProps({
      value: progress,
      onChange: (f) => player.seek(f * duration),
      label: "Seek",
      valueText: `${formatTime(current)} of ${formatTime(duration)}`,
      step: 0.02,
    });
    const [first, ...rest] = track.title.split(" ");

    return (
      <div ref={ref} className={cn("mx-auto w-full", className)} style={{ maxWidth: W * 1.3, ...style }} {...props}>
        <audio {...player.audioProps} />
        <div ref={fitRef} className="w-full" style={{ height: H * scale }}>
          <div
            ref={root}
            style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}
            className="relative select-none rounded-[46px] bg-[color-mix(in_oklab,var(--foreground),var(--background)_52%)] text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]"
          >
            {/* the card inside the frame */}
            <div
              aria-hidden
              className="absolute inset-[16px] overflow-hidden rounded-[30px] bg-[linear-gradient(160deg,var(--card),color-mix(in_oklab,var(--card),var(--foreground)_12%))] shadow-[inset_0_1px_2px_rgb(255_255_255/0.6),inset_0_-2px_6px_rgb(0_0_0/0.08)]"
            />

            <div
              ref={disc}
              data-arrive
              className="absolute left-[60px] top-[46px] size-[260px] will-change-transform"
            >
              <div className="relative size-full overflow-hidden rounded-full shadow-[0_18px_34px_-14px_rgb(0_0_0/0.45)]">
                {tracks.map((t, i) => (
                  <img
                    key={t.src}
                    src={t.cover}
                    alt=""
                    draggable={false}
                    className={cn("absolute inset-0 size-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", i === index ? "opacity-100" : "opacity-0")}
                  />
                ))}
                <span aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_30%,rgb(255_255_255/0.12)_60%,transparent_62%,rgb(0_0_0/0.06)_100%)]" />
                <span aria-hidden className="absolute left-1/2 top-1/2 size-[52px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-card shadow-[inset_0_2px_6px_rgb(0_0_0/0.18)]" />
              </div>
            </div>

            <div aria-hidden data-arrive className="absolute left-[92px] top-[58px] h-[18px] w-[72px] -rotate-[5deg] bg-amber-200/85 shadow-[0_1px_3px_rgb(0_0_0/0.18)] [clip-path:polygon(0_8%,6%_0,12%_10%,20%_0,100%_4%,96%_36%,100%_70%,94%_100%,80%_92%,66%_100%,0_96%,4%_50%)]" />

            <div
              data-arrive
              aria-hidden
              className="pointer-events-none absolute left-[196px] top-[84px] w-[150px] -rotate-[7deg] leading-none text-foreground [text-shadow:0_0_10px_rgb(255_255_255/0.55)]"
              style={{ fontFamily: SCRIPT }}
            >
              <div key={track.title} className="text-[24px] font-semibold">{first}</div>
              <div className="-mt-0.5 ml-3 text-[42px]">{rest.join(" ")}</div>
              <svg viewBox="0 0 150 20" className="-mt-1 h-5 w-full overflow-visible" fill="none">
                <path d="M2 14 C30 4 70 18 148 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M10 18 C50 10 90 17 140 11" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
              </svg>
            </div>

            <div data-arrive className={cn("absolute left-[34px] top-[28px] flex h-12 w-[176px] items-center gap-2.5 rounded-full pl-1.5 pr-4", "bg-foreground/60 text-white backdrop-blur-md")}>
              {curator.avatarUrl ? (
                <img src={curator.avatarUrl} alt="" draggable={false} className="size-9 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/25 text-sm font-semibold">{curator.name.slice(0, 1)}</span>
              )}
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-[14px] font-semibold">{curator.name}</span>
                <span className="block truncate text-[11.5px] text-white/70">{curator.handle}</span>
              </span>
            </div>

            <button
              data-arrive
              type="button"
              aria-label="Share"
              onClick={onShare}
              className={cn("absolute left-[232px] top-[26px] flex size-12 cursor-pointer items-center justify-center rounded-full [&_svg]:size-5", GRAY, FOCUS)}
            >
              <Share2Icon />
            </button>
            <div data-arrive className="absolute left-[296px] top-[16px] flex w-12 flex-col items-center">
              <span className="mb-[1px] text-[7px] font-bold uppercase tracking-[0.12em] text-white/85">{tag}</span>
              <button
                type="button"
                aria-label="Like"
                aria-pressed={liked}
                onClick={() => setLiked(!liked)}
                className={cn("flex size-12 cursor-pointer items-center justify-center rounded-full [&_svg]:size-5", GRAY, FOCUS)}
              >
                <HeartIcon className={liked ? "fill-red-500 stroke-red-500" : undefined} />
              </button>
            </div>

            <div data-arrive className="absolute left-[40px] top-[240px] w-[300px] text-foreground">
              <div className="flex justify-between font-mono text-[12.5px] font-semibold tabular-nums">
                <span>{formatTime(current)}</span>
                <span>-{formatTime(Math.max(0, duration - current))}</span>
              </div>
              <div {...scrub} className={cn("group relative flex h-5 cursor-pointer touch-none items-center", FOCUS)}>
                <div className="h-[4px] w-full rounded-full bg-foreground/15">
                  <div className="h-full rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-[width] duration-300 ease-linear motion-reduce:transition-none" style={{ width: `${progress * 100}%` }} />
                </div>
                <span
                  aria-hidden
                  className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white shadow-[0_1px_4px_rgb(0_0_0/0.35)] transition-[left,transform] duration-300 ease-linear group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
                  style={{ left: `${progress * 100}%` }}
                />
              </div>
            </div>

            <div data-arrive className="absolute left-0 top-[282px] flex w-full items-center justify-center gap-[7px]">
              <button
                type="button"
                aria-label="Previous track"
                onClick={() => (current > 3 ? player.seek(0) : pick((index - 1 + n) % n))}
                className={cn("flex size-12 cursor-pointer items-center justify-center rounded-full [&_svg]:size-5 [&_svg]:fill-current", GRAY, FOCUS)}
              >
                <SkipBackIcon />
              </button>
              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={player.toggle}
                className={cn("flex size-12 cursor-pointer items-center justify-center rounded-full [&_svg]:size-5 [&_svg]:fill-current", GRAY, FOCUS)}
              >
                {playing ? <PauseIcon /> : <PlayIcon className="translate-x-px" />}
              </button>
              <button
                type="button"
                aria-label="Next track"
                onClick={() => pick((index + 1) % n)}
                className={cn("flex size-12 cursor-pointer items-center justify-center rounded-full [&_svg]:size-5 [&_svg]:fill-current", GRAY, FOCUS)}
              >
                <SkipForwardIcon />
              </button>
            </div>

            <span data-arrive className="pointer-events-none absolute left-[38px] top-[322px] font-mono text-[7.5px] font-bold uppercase tracking-[0.08em]">{mixLabel}</span>
            <span data-arrive className="pointer-events-none absolute right-[38px] top-[322px] font-mono text-[7.5px] font-bold uppercase tracking-[0.08em]">{year}</span>
            <span data-arrive className="pointer-events-none absolute inset-x-0 top-[324px] text-center text-[11px] font-black uppercase tracking-[0.12em] text-foreground [text-shadow:0_0_6px_var(--card)]">{brand}</span>
          </div>
        </div>
      </div>
    );
  },
);

AudioPlayerVinyl.displayName = "AudioPlayerVinyl";
