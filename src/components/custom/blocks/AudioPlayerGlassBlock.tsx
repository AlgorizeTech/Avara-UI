"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { arriveIn } from "@/lib/animate";
import {
  FastForwardIcon,
  PauseIcon,
  PlayIcon,
  RewindIcon,
} from "@/components/custom/ui/animated-icons";
import {
  type AudioTrack,
  approach,
  clamp,
  formatTime,
  sliderProps,
  useAudioPlayer,
  useFitScale,
  useFrameLoop,
} from "@/components/custom/ui/audio-kit";

export interface AudioPlayerGlassProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Playlist. Rewind and forward step through it once a track is near its ends. */
  tracks?: AudioTrack[];
  /** Draw the dark scene behind the glass. Turn off to lay the card over your own backdrop. */
  scene?: boolean;
  onTrackChange?: (index: number) => void;
}

const DEFAULT_TRACKS: AudioTrack[] = [
  {
    title: "Chill Wave",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Chill_Wave_%28ISRC_USUAN1600048%29.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,h_200,c_fill/v1790145142/photo-1511671782779-c97d3d27a1d4-1790145143493.jpg",
  },
  {
    title: "Chill",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Chill_%28ISRC_USUAN1100375%29.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,h_200,c_fill/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  },
];

// ---- design constants (scene drawn at 540 x 370) ----
const W = 540;
const H = 370;
const CARD = { x: 38, y: 45, w: 467, h: 280, r: 28 };
const SKIP = 10;
const EQ_BARS = 5;

/**
 * Displacement map for the lens: the edge band pushes the backdrop inward and
 * the middle leaves it alone. Red carries x, green carries y, 128 is "no shift".
 */
function lensMap(w: number, h: number) {
  const band = 0.16;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
<defs>
<linearGradient id="x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff0000"/><stop offset="${band}" stop-color="#800000"/><stop offset="${1 - band}" stop-color="#800000"/><stop offset="1" stop-color="#000000"/></linearGradient>
<linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00ff00"/><stop offset="${band * 1.4}" stop-color="#008000"/><stop offset="${1 - band * 1.4}" stop-color="#008000"/><stop offset="1" stop-color="#000000"/></linearGradient>
</defs>
<rect width="100%" height="100%" fill="url(#x)"/>
<rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export const AudioPlayerGlass = React.forwardRef<HTMLDivElement, AudioPlayerGlassProps>(
  ({ tracks = DEFAULT_TRACKS, scene = true, onTrackChange, className, style, ...props }, ref) => {
    const uid = useId().replace(/:/g, "");
    const [index, setIndex] = useState(0);
    const track = tracks[index] ?? tracks[0];

    const pick = (i: number) => {
      setIndex(i);
      onTrackChange?.(i);
    };
    const player = useAudioPlayer({ src: track.src, onEnded: () => pick((index + 1) % tracks.length) });
    const { playing, progress, current, duration } = player;

    const { ref: fitRef, scale } = useFitScale(W, 1.25);
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (root.current) arriveIn(root.current, 0, "", 1.7);
    }, []);

    const map = useMemo(() => lensMap(CARD.w, CARD.h), []);

    // Loudness breathes the blobs behind the glass, the play ring and the equaliser.
    const blobs = useRef<(HTMLDivElement | null)[]>([]);
    const ring = useRef<HTMLSpanElement>(null);
    const eq = useRef<(HTMLSpanElement | null)[]>([]);
    const level = useRef(0);
    const smooth = useRef(new Float32Array(EQ_BARS));
    const paint = (l: number, bands?: Float32Array) => {
      blobs.current.forEach((b, i) => {
        if (b) b.style.transform = `translate3d(${(i - 1) * l * 14}px, ${l * -10}px, 0) scale(${1 + l * (0.12 + i * 0.04)})`;
      });
      if (ring.current) ring.current.style.boxShadow = `0 0 ${6 + l * 28}px rgb(255 255 255 / ${0.1 + l * 0.35})`;
      for (let i = 0; i < EQ_BARS; i++) {
        smooth.current[i] = approach(smooth.current[i], bands ? bands[i] : 0.18, 0.3);
        const bar = eq.current[i];
        if (bar) bar.style.height = `${6 + clamp(smooth.current[i] * 1.5) * 24}px`;
      }
    };
    useFrameLoop(playing, () => {
      const s = player.sample(EQ_BARS);
      level.current = approach(level.current, s.level, 0.22);
      paint(level.current, s.bands);
    });
    useEffect(() => {
      if (!playing) {
        level.current = 0;
        paint(0);
      }
    }, [playing]);

    const scrub = sliderProps({
      value: progress,
      onChange: (f) => player.seek(f * duration),
      label: "Seek",
      valueText: `${formatTime(current)} of ${formatTime(duration)}`,
      step: 0.02,
    });
    const step = (dir: 1 | -1) => {
      if (dir === -1 && current < SKIP && index > 0) pick(index - 1);
      else if (dir === 1 && duration - current < SKIP && index < tracks.length - 1) pick(index + 1);
      else player.skip(dir * SKIP);
    };

    return (
      <div ref={ref} className={cn("mx-auto w-full", className)} style={{ maxWidth: W * 1.25, ...style }} {...props}>
        <audio {...player.audioProps} />
        <div ref={fitRef} className="w-full" style={{ height: H * scale }}>
          <div
            ref={root}
            style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}
            className={cn("relative select-none overflow-hidden rounded-[2rem] text-white", scene && "bg-neutral-950 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]")}
          >
            {scene && (
              <div aria-hidden className="absolute inset-0 overflow-hidden">
                <div ref={(el) => { blobs.current[0] = el; }} className="absolute -left-24 -top-32 h-[380px] w-[420px] rounded-[48%_52%_60%_40%] bg-[radial-gradient(circle_at_30%_30%,#f4f4f5,#71717a_60%,#27272a)] blur-[2px] will-change-transform" />
                <div ref={(el) => { blobs.current[1] = el; }} className="absolute left-[140px] top-[110px] h-[300px] w-[380px] rotate-[-14deg] rounded-[60%_40%_30%_70%] bg-[radial-gradient(circle_at_50%_40%,#0a0a0a,#171717_55%,#3f3f46)] will-change-transform" />
                <div ref={(el) => { blobs.current[2] = el; }} className="absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle_at_40%_40%,#e4e4e7,#52525b_65%,transparent)] opacity-80 will-change-transform" />
                <div className="absolute left-[70px] right-[90px] top-[316px] h-[10px] bg-gradient-to-r from-transparent via-[#f97316] to-transparent blur-md" />
                <div className="absolute left-[150px] right-[40px] top-[322px] h-[8px] bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent blur-md" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f97316]/25 via-[#3b82f6]/10 to-transparent blur-xl" />
              </div>
            )}

            <svg width="0" height="0" className="absolute" aria-hidden>
              <defs>
                <filter id={`${uid}-lens`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                  <feImage href={map} x="0" y="0" width={CARD.w} height={CARD.h} preserveAspectRatio="none" result="map" />
                  <feDisplacementMap in="SourceGraphic" in2="map" scale="54" xChannelSelector="R" yChannelSelector="G" result="dr" />
                  <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
                  <feDisplacementMap in="SourceGraphic" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G" result="dg" />
                  <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
                  <feDisplacementMap in="SourceGraphic" in2="map" scale="38" xChannelSelector="R" yChannelSelector="G" result="db" />
                  <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
                  <feBlend in="r" in2="g" mode="screen" result="rg" />
                  <feBlend in="rg" in2="b" mode="screen" />
                </filter>
              </defs>
            </svg>

            <div
              data-arrive
              className="absolute overflow-hidden bg-white/[0.07] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),inset_0_1px_1px_rgb(255_255_255/0.5),inset_0_-1px_1px_rgb(255_255_255/0.2),0_30px_60px_-30px_rgb(0_0_0/0.6)] backdrop-blur-lg backdrop-saturate-150"
              style={{
                left: CARD.x,
                top: CARD.y,
                width: CARD.w,
                height: CARD.h,
                borderRadius: CARD.r,
                backdropFilter: `url(#${uid}-lens) blur(1.5px) saturate(1.4)`,
              }}
            />

            <div className="absolute" style={{ left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h }}>
              <img
                data-arrive
                src={track.cover}
                alt=""
                draggable={false}
                className="absolute left-[22px] top-[22px] size-[56px] rounded-[10px] object-cover"
              />
              <div data-arrive className="absolute left-[100px] top-[20px]">
                <div key={track.title} className="text-[26px] font-medium leading-tight">{track.title}</div>
                <div className="text-[22px] leading-tight text-white/80">{track.artist}</div>
              </div>
              <div data-arrive aria-hidden className="absolute right-[26px] top-[34px] flex h-[36px] items-center gap-[4px]">
                {Array.from({ length: EQ_BARS }, (_, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      eq.current[i] = el;
                    }}
                    className="w-[3px] rounded-full bg-white/90"
                    style={{ height: [14, 28, 18, 30, 12][i] }}
                  />
                ))}
              </div>

              <div data-arrive className="absolute left-0 top-[142px] flex w-full items-center">
                <span className="absolute left-[34px] w-[44px] text-[17px] tabular-nums text-white/85">{formatTime(current)}</span>
                <div
                  {...scrub}
                  className={cn("group absolute left-[94px] flex h-8 w-[286px] cursor-pointer touch-none items-center", FOCUS)}
                >
                  <div className="h-[2px] w-full rounded-full bg-white/40">
                    <div className="h-full rounded-full bg-white transition-[width] duration-300 ease-linear motion-reduce:transition-none" style={{ width: `${progress * 100}%` }} />
                  </div>
                  <span
                    aria-hidden
                    className={cn("absolute top-1/2 size-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.9),0_2px_8px_rgb(0_0_0/0.45)] backdrop-blur-sm transition-[left,transform] duration-300 ease-linear group-active:scale-110 motion-reduce:transition-none")}
                    style={{ left: `${progress * 100}%` }}
                  />
                </div>
                <span className="absolute right-[34px] w-[44px] text-right text-[17px] tabular-nums text-white/85">{formatTime(duration)}</span>
              </div>

              <div data-arrive className="absolute left-0 top-[194px] flex h-[76px] w-full items-center justify-center gap-[34px]">
                <button
                  type="button"
                  aria-label={`Back ${SKIP} seconds`}
                  onClick={() => step(-1)}
                  className={cn("flex size-11 cursor-pointer items-center justify-center rounded-full text-white/90 transition-[color,transform] duration-500 hover:text-white active:scale-[0.98] [&_svg]:size-7 [&_svg]:fill-current", SOFT, FOCUS)}
                >
                  <RewindIcon />
                </button>
                <button
                  type="button"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={player.toggle}
                  className={cn("relative flex size-[76px] cursor-pointer items-center justify-center rounded-full bg-white/[0.06] shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.5),inset_0_1px_2px_rgb(255_255_255/0.5)] backdrop-blur-md transition-[background-color,transform] duration-500 hover:bg-white/[0.12] active:scale-[0.98] [&_svg]:size-7 [&_svg]:fill-current", SOFT, FOCUS)}
                >
                  <span ref={ring} aria-hidden className="absolute inset-0 rounded-full" />
                  <span className="relative">{playing ? <PauseIcon /> : <PlayIcon className="translate-x-px" />}</span>
                </button>
                <button
                  type="button"
                  aria-label={`Forward ${SKIP} seconds`}
                  onClick={() => step(1)}
                  className={cn("flex size-11 cursor-pointer items-center justify-center rounded-full text-white/90 transition-[color,transform] duration-500 hover:text-white active:scale-[0.98] [&_svg]:size-7 [&_svg]:fill-current", SOFT, FOCUS)}
                >
                  <FastForwardIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

AudioPlayerGlass.displayName = "AudioPlayerGlass";
