"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { arriveIn } from "@/lib/animate";
import {
  ChevronDownIcon,
  HeartIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  ShuffleIcon,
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

export interface AudioPlayerArcProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tracks around the dial. `cover` fills the background of the active one. */
  tracks?: AudioTrack[];
  /** Track the dial starts on. */
  defaultIndex?: number;
  /** Heading above the dial. */
  heading?: string;
  /** Called by the chevron in the corner. The button is hidden without it. */
  onClose?: () => void;
  onTrackChange?: (index: number) => void;
}

const DEFAULT_TRACKS: AudioTrack[] = [
  {
    title: "Chill Wave",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Chill_Wave_%28ISRC_USUAN1600048%29.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_1100,c_fill,g_north/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  },
  {
    title: "Chill",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Chill_%28ISRC_USUAN1100375%29.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_1100,c_fill,g_north/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  },
  {
    title: "Lo-fi",
    artist: "PetroVenus",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Lo-fi_by_PetroVenus.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_1100,c_fill,g_north/v1790145139/pexels-photo-3775534-1790145143488.jpg",
  },
  {
    title: "Lofi",
    artist: "Caden Currie",
    src: "https://upload.wikimedia.org/wikipedia/commons/5/57/Lofi_by_Caden_Currie.mp3",
    cover:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_700,h_1100,c_fill,g_north/v1790145141/pexels-photo-6311475-1790145143489.jpg",
  },
];

// ---- design constants (drawn at 257 x 540, scaled to fit) ----
const W = 257;
const H = 540;
const ORIGIN = { x: 128.5, y: 560 }; // the dial turns around this point
const STEP = 16; // degrees between tracks
const REST = 4; // degrees the active track sits clockwise of vertical
const ARC_R = 200;
const ARC_CY = 510;
const arcY = (x: number) => ARC_CY - Math.sqrt(ARC_R ** 2 - (x - W / 2) ** 2);
const ARC_PATH = `M0 ${arcY(0)} A${ARC_R} ${ARC_R} 0 0 1 ${W} ${arcY(W)}`;
const BLOB =
  "M37 30 H72 Q84.6 30 90 22 A50 50 0 0 1 168 22 Q173.4 30 186 30 H221 A23 23 0 0 1 221 76 H186 Q173.4 76 168 84 A50 50 0 0 1 90 84 Q84.6 76 72 76 H37 A23 23 0 0 1 37 30 Z";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const GLASS =
  "flex cursor-pointer items-center justify-center rounded-full bg-white/25 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_8px_20px_-8px_rgb(0_0_0/0.3)] backdrop-blur-md transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/35 active:scale-[0.98] motion-reduce:transition-none [&_svg]:size-4";

/** The cover, tinted. Drawn once sharp and twice blurred inside the glass shapes, so each blur is clipped to its shape. */
function CoverLayers({ tracks, index, blur }: { tracks: AudioTrack[]; index: number; blur?: number }) {
  return (
    <div className="absolute inset-0" style={blur ? { filter: `blur(${blur}px)` } : undefined}>
      <div className="absolute inset-0 origin-center [transform:scale(calc(1.2+var(--lvl,0)*0.06))]">
        {tracks.map((t, i) => (
          <img
            key={t.src}
            src={t.cover}
            alt=""
            aria-hidden
            draggable={false}
            className={cn("absolute inset-0 size-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", i === index ? "opacity-100" : "opacity-0")}
          />
        ))}
      </div>
      <div aria-hidden className="absolute inset-0 bg-[color-mix(in_oklab,var(--ap),white_30%)] opacity-80 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[var(--ap)]/40" />
    </div>
  );
}

export const AudioPlayerArc = React.forwardRef<HTMLDivElement, AudioPlayerArcProps>(
  ({ tracks = DEFAULT_TRACKS, defaultIndex = 0, heading = "Music", onClose, onTrackChange, className, style, ...props }, ref) => {
    const uid = useId().replace(/:/g, "");
    const [index, setIndex] = useState(defaultIndex);
    const [liked, setLiked] = useState(false);
    const [scrubbing, setScrubbing] = useState(false);
    const [shuffle, setShuffle] = useState(false);
    const [repeat, setRepeat] = useState(false);
    const track = tracks[index] ?? tracks[0];

    const pick = (i: number) => {
      setIndex(i);
      onTrackChange?.(i);
    };
    const go = (dir: 1 | -1) => {
      const n = tracks.length;
      pick(shuffle && n > 1 ? (index + 1 + Math.floor(Math.random() * (n - 1))) % n : (index + dir + n) % n);
    };

    const player = useAudioPlayer({ src: track.src, loop: repeat, onEnded: () => go(1) });
    const { playing, progress, current, duration } = player;

    const { ref: fitRef, scale } = useFitScale(W, 1.4);
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (root.current) arriveIn(root.current, 0, "", 1.7);
    }, []);

    // Loudness swells the cover, the played arc and the ring around the play button.
    const played = useRef<SVGGElement>(null);
    const ring = useRef<HTMLSpanElement>(null);
    const level = useRef(0);
    const paint = (l: number) => {
      root.current?.style.setProperty("--lvl", l.toFixed(3));
      if (played.current) played.current.style.filter = `drop-shadow(0 0 ${l * 7}px rgb(255 255 255 / ${0.4 + l * 0.5}))`;
      if (ring.current) ring.current.style.transform = `scale(${1 + l * 0.09})`;
    };
    useFrameLoop(playing, () => {
      level.current = approach(level.current, player.sample(8).level, 0.22);
      paint(level.current);
    });
    useEffect(() => {
      if (!playing) {
        level.current = 0;
        paint(0);
      }
    }, [playing]);

    const seekTo = (f: number) => player.seek(f * duration);
    const scrub = sliderProps({
      value: progress,
      onChange: seekTo,
      label: "Seek",
      valueText: `${formatTime(current)} of ${formatTime(duration)}`,
      step: 0.02,
    });
    const knobX = progress * W;
    const accent = "var(--theme-color, var(--primary))";

    return (
      <div ref={ref} className={cn("mx-auto w-full", className)} style={{ maxWidth: W * 1.4, ...style }} {...props}>
        <audio {...player.audioProps} />
        <div ref={fitRef} className="w-full" style={{ height: H * scale }}>
          <div
            ref={root}
            style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left", "--ap": accent } as React.CSSProperties}
            className="relative select-none overflow-hidden rounded-[2.1rem] bg-[color-mix(in_oklab,var(--ap),black_30%)] text-white ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
          >
            <CoverLayers tracks={tracks} index={index} />

            <div data-arrive className="absolute inset-x-0 top-[13px] text-center text-[17px] font-semibold italic tracking-wide">
              {heading}
            </div>
            {onClose && (
              <button
                data-arrive
                type="button"
                aria-label="Close player"
                onClick={onClose}
                className={cn(GLASS, "absolute left-[217px] top-[8px] size-[28px]", FOCUS)}
              >
                <ChevronDownIcon className="!size-4" />
              </button>
            )}

            {/* dial: tracks fan out from one point below the card */}
            <svg data-arrive viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-label="Tracks">
              <defs>
                <clipPath id={`${uid}-above`}>
                  <path d={`${ARC_PATH} V0 H0 Z`} />
                </clipPath>
                <clipPath id={`${uid}-played`}>
                  <rect x="0" y="0" width={knobX} height={H} />
                </clipPath>
              </defs>
              <g clipPath={`url(#${uid}-above)`}>
                <g
                  style={{
                    transform: `rotate(${REST - index * STEP}deg)`,
                    transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
                    transition: "transform 700ms cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  {tracks.map((t, i) => (
                    <g key={t.src} style={{ transform: `rotate(${i * STEP}deg)`, transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px` }}>
                      {i !== index && (
                        <path
                          d={`M${ORIGIN.x} ${ORIGIN.y} L${ORIGIN.x} ${ORIGIN.y - 700} L${ORIGIN.x + 700 * Math.tan((STEP * Math.PI) / 180)} ${ORIGIN.y - 700} Z`}
                          className="fill-[var(--ap)]/25"
                        />
                      )}
                      <line x1={ORIGIN.x} y1={ORIGIN.y} x2={ORIGIN.x} y2={-200} strokeWidth={0.8} className="stroke-white/60" />
                      <g
                        role="button"
                        tabIndex={0}
                        aria-label={`${t.title}, ${t.artist}`}
                        className={cn("cursor-pointer outline-none [filter:drop-shadow(0_1px_3px_rgb(0_0_0/0.4))]", i === index ? "opacity-100" : "opacity-90")}
                        onClick={() => pick(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            pick(i);
                          }
                        }}
                      >
                        <text transform={`translate(${ORIGIN.x + 15} 296) rotate(-90)`} fill="white" fontSize={11.5} fontWeight={700} letterSpacing={0.4}>
                          {String(i + 1).padStart(2, "0")} {t.title}
                        </text>
                        <text transform={`translate(${ORIGIN.x + 28} 296) rotate(-90)`} fill="white" fillOpacity={0.8} fontSize={8.5} fontWeight={500}>
                          {t.artist}
                        </text>
                      </g>
                    </g>
                  ))}
                </g>
              </g>
            </svg>

            {/* the dome under the arc */}
            <div data-arrive aria-hidden className="absolute inset-0" style={{ clipPath: `path("${ARC_PATH} V${H} H0 Z")` }}>
              <CoverLayers tracks={tracks} index={index} blur={9} />
              <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-white/10" />
            </div>

            <svg data-arrive viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden={false}>
              <path d={ARC_PATH} fill="none" strokeWidth={2} strokeLinecap="round" className="stroke-white/45" />
              <g ref={played} clipPath={`url(#${uid}-played)`}>
                <path d={ARC_PATH} fill="none" strokeWidth={2.4} strokeLinecap="round" className="stroke-white" />
              </g>
              <path
                d={ARC_PATH}
                fill="none"
                stroke="transparent"
                strokeWidth={30}
                className={cn("cursor-pointer touch-none outline-none [&:focus-visible]:stroke-white/20")}
                {...(scrub as unknown as React.SVGProps<SVGPathElement>)}
                onPointerDown={(e) => {
                  setScrubbing(true);
                  scrub.onPointerDown(e as unknown as React.PointerEvent<HTMLElement>);
                }}
                onPointerUp={() => setScrubbing(false)}
                onPointerCancel={() => setScrubbing(false)}
              />
              <circle cx={knobX} cy={arcY(knobX)} r={5.5} className={cn("pointer-events-none fill-white drop-shadow-[0_2px_6px_rgb(0_0_0/0.3)]", !scrubbing && "transition-[cx,cy] duration-300 ease-linear motion-reduce:transition-none")} />
            </svg>

            <div data-arrive className="absolute left-0 top-[342px] flex w-full flex-col items-center">
              <button
                type="button"
                aria-label="Like"
                aria-pressed={liked}
                onClick={() => setLiked(!liked)}
                className={cn("flex size-8 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors duration-500 hover:text-white [&_svg]:size-[18px]", FOCUS)}
              >
                <HeartIcon className={liked ? "fill-red-500 stroke-red-500" : undefined} />
              </button>
              <div className="mt-[7px] text-[11px] font-medium tabular-nums text-white/90">
                {formatTime(current)} / {formatTime(duration)}
              </div>
            </div>

            <button
              data-arrive
              type="button"
              aria-label="Shuffle"
              aria-pressed={shuffle}
              onClick={() => setShuffle(!shuffle)}
              className={cn(GLASS, "absolute left-[21px] top-[379px] size-[38px]", shuffle && "bg-white/60 text-[var(--ap)]", FOCUS)}
            >
              <ShuffleIcon />
            </button>
            <button
              data-arrive
              type="button"
              aria-label="Repeat"
              aria-pressed={repeat}
              onClick={() => setRepeat(!repeat)}
              className={cn(GLASS, "absolute left-[198px] top-[379px] size-[38px]", repeat && "bg-white/60 text-[var(--ap)]", FOCUS)}
            >
              <RepeatIcon />
            </button>

            {/* transport: one glass blob with the play button in the swell */}
            <div data-arrive className="absolute left-0 top-[402px]" style={{ width: W, height: 106 }}>
              <div aria-hidden className="absolute inset-0 overflow-visible" style={{ clipPath: `path("${BLOB}")` }}>
                <div className="absolute left-0 top-[-402px]" style={{ width: W, height: H }}>
                  <CoverLayers tracks={tracks} index={index} blur={8} />
                </div>
                <div className="absolute inset-0 bg-white/30" />
              </div>
              <svg viewBox="0 0 257 106" className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
                <path d={BLOB} fill="none" strokeWidth={1} className="stroke-white/45" />
              </svg>
              <button
                type="button"
                aria-label="Previous track"
                onClick={() => (current > 3 ? player.seek(0) : go(-1))}
                className={cn("absolute left-[23px] top-[38px] flex size-[30px] cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 active:scale-[0.98] [&_svg]:size-[15px] [&_svg]:fill-current", FOCUS)}
              >
                <SkipBackIcon />
              </button>
              <button
                type="button"
                aria-label="Next track"
                onClick={() => go(1)}
                className={cn("absolute left-[204px] top-[38px] flex size-[30px] cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 active:scale-[0.98] [&_svg]:size-[15px] [&_svg]:fill-current", FOCUS)}
              >
                <SkipForwardIcon />
              </button>
              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={player.toggle}
                className={cn("absolute left-[84px] top-[8px] flex size-[90px] cursor-pointer items-center justify-center rounded-full transition-transform duration-200 active:scale-[0.98]", FOCUS)}
              >
                <span
                  ref={ring}
                  aria-hidden
                  className={cn("absolute size-[78px] rounded-full opacity-90 blur-[1.5px] [background:conic-gradient(from_0deg,#7dd3fc,#c4b5fd,#f9a8d4,#fde68a,#86efac,#7dd3fc)] motion-reduce:animate-none", playing && "animate-[spin_6s_linear_infinite]")}
                />
                <span className="relative flex size-[62px] items-center justify-center rounded-full bg-white text-neutral-900 shadow-[0_4px_14px_rgb(0_0_0/0.18)] [&_svg]:size-6 [&_svg]:fill-current">
                  {playing ? <PauseIcon /> : <PlayIcon className="translate-x-px" />}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

AudioPlayerArc.displayName = "AudioPlayerArc";
