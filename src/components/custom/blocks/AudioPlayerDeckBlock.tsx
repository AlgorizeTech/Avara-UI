"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { arriveIn, useHoverPill } from "@/lib/animate";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeadphonesIcon,
  HeartIcon,
  ListMusicIcon,
  MusicIcon,
  PauseIcon,
  PlayIcon,
  PowerIcon,
  RepeatIcon,
  ShuffleIcon,
  SlidersHorizontalIcon,
  Volume2Icon,
  VolumeXIcon,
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

export interface AudioPlayerDeckProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Playlist. Serve the files with CORS headers so the waveform follows the real loudness. */
  tracks?: AudioTrack[];
  /** Name shown in the playlist chip. */
  playlist?: string;
  /** Start volume, 0 to 1. */
  defaultVolume?: number;
  /** Start bass, 0 to 1. 0.45 is flat; each step moves a low shelf at 200 Hz. */
  defaultBass?: number;
  onTrackChange?: (index: number) => void;
}

const DEFAULT_TRACKS: AudioTrack[] = [
  {
    title: "Chill Wave",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Chill_Wave_%28ISRC_USUAN1600048%29.mp3",
  },
  {
    title: "Chill",
    artist: "Kevin MacLeod",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Chill_%28ISRC_USUAN1100375%29.mp3",
  },
  {
    title: "Lo-fi",
    artist: "PetroVenus",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Lo-fi_by_PetroVenus.mp3",
  },
];

// ---- design constants (the card is drawn at 860 x 503 and scaled to fit) ----
const W = 860;
const H = 503;
const BARS = 62;
const BAR_MAX = 42;
const BAR_BASE = Array.from({ length: BARS }, (_, i) =>
  clamp(0.16 + 0.84 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21 + 1)) * (1 - (i / BARS) * 0.5)),
);
const TICKS = Array.from({ length: 55 }, (_, i) => -135 + i * 5);
const BASS_FLAT = 0.45;
const BASS_DB = 30;

/** Neumorphic shadow recipes. `--hi` is the light edge, `--lo` the dark edge. */
const RAISED_LG = "shadow-[-10px_-10px_24px_var(--hi),12px_14px_30px_var(--lo)]";
const RAISED_SM = "shadow-[-4px_-4px_10px_var(--hi),5px_6px_12px_var(--lo)]";
const INSET = "shadow-[inset_3px_3px_7px_var(--lo),inset_-3px_-3px_7px_var(--hi)]";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const FACE =
  "bg-[linear-gradient(145deg,color-mix(in_oklab,var(--nm),white_var(--lift)),color-mix(in_oklab,var(--nm),black_5%))]";

const polar = (angle: number, r: number, c = 125) => {
  const a = (angle * Math.PI) / 180;
  return [c + r * Math.sin(a), c - r * Math.cos(a)] as const;
};

function Knob({
  value,
  onChange,
  label,
  display,
  icon,
  className,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
  display: string;
  icon: React.ReactNode;
  className?: string;
}) {
  const angle = -135 + value * 270;
  const [sx, sy] = polar(-135, 112);
  const [ex, ey] = polar(angle, 112);
  const [tx, ty] = polar(angle, 77);
  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const deg = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    onChange(deg > 135 ? 1 : deg < -135 ? 0 : (deg + 135) / 270);
  };

  return (
    <div className={cn("absolute size-[250px]", className)}>
      <svg viewBox="0 0 250 250" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
        {TICKS.map((deg, i) => {
          const [x1, y1] = polar(deg, i % 5 === 0 ? 116 : 118);
          const [x2, y2] = polar(deg, 124);
          return (
            <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1.2} strokeLinecap="round" className="stroke-foreground/20" />
          );
        })}
        {value > 0.004 && (
          <path
            d={`M${sx} ${sy} A112 112 0 ${angle + 135 > 180 ? 1 : 0} 1 ${ex} ${ey}`}
            fill="none"
            strokeWidth={4}
            strokeLinecap="round"
            className="stroke-[var(--ap)]"
          />
        )}
      </svg>
      <div
        {...{
          role: "slider",
          tabIndex: 0,
          "aria-label": label,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Math.round(value * 100),
          onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            fromPointer(e);
          },
          onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e);
          },
          onKeyDown: (e: React.KeyboardEvent) => {
            const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
            if (!dir) return;
            e.preventDefault();
            onChange(clamp(value + dir * 0.02));
          },
        }}
        className={cn(
          "absolute left-[25px] top-[25px] size-[200px] cursor-grab touch-none rounded-full active:cursor-grabbing",
          FACE,
          RAISED_LG,
          FOCUS,
        )}
      >
        <span
          aria-hidden
          style={{ left: tx - 25 - 15, top: ty - 25 - 15 }}
          className={cn("absolute size-[30px] rounded-full bg-[var(--nm)]", INSET)}
        />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 pt-1 text-foreground">
          <span className="[&_svg]:size-[22px]">{icon}</span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
          <span className="text-[17px] font-medium tabular-nums">{display}</span>
        </div>
      </div>
      <span className="pointer-events-none absolute left-[26px] top-[250px] -translate-y-full text-[9px] font-semibold tracking-[0.12em] text-muted-foreground">MIN</span>
      <span className="pointer-events-none absolute right-[26px] top-[250px] -translate-y-full text-[9px] font-semibold tracking-[0.12em] text-muted-foreground">MAX</span>
    </div>
  );
}

function RoundButton({
  className,
  active,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      {...props}
      className={cn(
        "flex cursor-pointer items-center justify-center rounded-full bg-[var(--nm)] text-foreground transition-[color,box-shadow,transform] duration-500 active:scale-[0.98] [&_svg]:size-4",
        SOFT,
        FOCUS,
        active ? cn("text-[var(--ap)]", INSET) : cn("text-muted-foreground hover:text-foreground", RAISED_SM),
        className,
      )}
    />
  );
}

export const AudioPlayerDeck = React.forwardRef<HTMLDivElement, AudioPlayerDeckProps>(
  (
    {
      tracks = DEFAULT_TRACKS,
      playlist = "Chill Vibes",
      defaultVolume = 0.62,
      defaultBass = BASS_FLAT,
      onTrackChange,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const [index, setIndex] = useState(0);
    const [on, setOn] = useState(true);
    const [liked, setLiked] = useState(false);
    const [shuffle, setShuffle] = useState(false);
    const [repeat, setRepeat] = useState(false);
    const [bass, setBassValue] = useState(defaultBass);
    const [eq, setEq] = useState(true);
    const [menu, setMenu] = useState(false);
    const track = tracks[index] ?? tracks[0];

    const go = (dir: 1 | -1) => {
      const n = tracks.length;
      const next = shuffle && n > 1 ? (index + 1 + Math.floor(Math.random() * (n - 1))) % n : (index + dir + n) % n;
      pick(next);
    };
    const pick = (i: number) => {
      setIndex(i);
      onTrackChange?.(i);
    };

    const player = useAudioPlayer({ src: track.src, loop: repeat, onEnded: () => go(1) });
    const { playing, progress, current, duration, volume, muted } = player;

    useEffect(() => {
      player.setVolume(defaultVolume);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    useEffect(() => {
      player.setBass(eq ? (bass - BASS_FLAT) * BASS_DB : 0);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [bass, eq, playing]);

    const { ref: fitRef, scale } = useFitScale(W);
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (root.current) arriveIn(root.current, 0, "", 1.7);
    }, []);

    // Loudness drives the waveform and the glow on the play button.
    const bars = useRef<(HTMLSpanElement | null)[]>([]);
    const heights = useRef(new Float32Array(BARS).fill(0));
    const glow = useRef<HTMLSpanElement>(null);
    const level = useRef(0);
    useFrameLoop(playing, () => {
      const s = player.sample(BARS);
      for (let i = 0; i < BARS; i++) {
        heights.current[i] = approach(heights.current[i], BAR_BASE[i] * (0.5 + 1.1 * s.bands[i]), 0.3);
        const bar = bars.current[i];
        if (bar) bar.style.height = `${4 + clamp(heights.current[i]) * (BAR_MAX - 4)}px`;
      }
      level.current = approach(level.current, s.level, 0.25);
      if (glow.current) glow.current.style.boxShadow = `0 0 ${10 + level.current * 30}px color-mix(in oklab, var(--ap) ${30 + level.current * 40}%, transparent)`;
    });
    useEffect(() => {
      if (playing) return;
      BAR_BASE.forEach((b, i) => {
        heights.current[i] = b * 0.75;
        const bar = bars.current[i];
        if (bar) bar.style.height = `${4 + b * 0.75 * (BAR_MAX - 4)}px`;
      });
      if (glow.current) glow.current.style.boxShadow = "0 0 10px color-mix(in oklab, var(--ap) 30%, transparent)";
    }, [playing]);

    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
    useEffect(() => {
      if (!menu) return;
      const close = (e: KeyboardEvent | PointerEvent) => {
        if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as HTMLElement).closest("[data-deck-menu]")) {
          setMenu(false);
          hide();
        }
      };
      window.addEventListener("keydown", close);
      window.addEventListener("pointerdown", close);
      return () => {
        window.removeEventListener("keydown", close);
        window.removeEventListener("pointerdown", close);
      };
    }, [menu, hide]);

    const seekTo = (f: number) => player.seek(f * duration);
    const scrub = sliderProps({
      value: progress,
      onChange: seekTo,
      label: "Seek",
      valueText: `${formatTime(current)} of ${formatTime(duration)}`,
      step: 0.02,
    });
    const wave = sliderProps({ ...{ value: progress, onChange: seekTo, label: "Waveform seek", step: 0.02 } });
    const accent = "var(--theme-color, var(--primary))";

    return (
      <div
        ref={ref}
        className={cn("w-full", className)}
        style={{ maxWidth: W, ...style }}
        {...props}
      >
        <audio {...player.audioProps} />
        <div ref={fitRef} className="w-full" style={{ height: H * scale }}>
          <div
            ref={root}
            style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left", "--ap": accent } as React.CSSProperties}
            className="relative select-none rounded-[48px_84px_48px_48px] bg-[var(--nm)] text-foreground [--hi:rgb(255_255_255/0.95)] [--lo:rgb(130_144_170/0.32)] [--nm:color-mix(in_oklab,var(--card)_92%,var(--foreground))] shadow-[-16px_-16px_40px_var(--hi),24px_30px_60px_-12px_var(--lo)] [--lift:50%] dark:[--lift:7%] dark:[--hi:rgb(255_255_255/0.05)] dark:[--lo:rgb(0_0_0/0.5)]"
          >
            {/* bottom plate: rises in the middle */}
            <svg
              viewBox={`0 ${H - 113} ${W} 113`}
              className="pointer-events-none absolute bottom-0 left-0 overflow-visible rounded-b-[48px] [filter:drop-shadow(0_-3px_6px_var(--hi))_drop-shadow(0_8px_14px_var(--lo))]"
              width={W}
              height={113}
              aria-hidden
            >
              <path
                d="M150 503 C190 503 205 480 225 430 C232 410 245 390 275 390 H585 C615 390 628 410 635 430 C655 480 670 503 710 503 Z"
                style={{ fill: "color-mix(in oklab, var(--nm), white var(--lift))" }}
              />
            </svg>

            <div data-arrive className="absolute left-[46px] top-[30px] flex items-center gap-[10px]">
              <RoundButton
                aria-label={on ? "Turn off" : "Turn on"}
                active={on}
                className="size-[34px]"
                onClick={() => {
                  if (on) player.pause();
                  setOn(!on);
                }}
              >
                <PowerIcon />
              </RoundButton>
              <div className="relative" data-deck-menu>
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={menu}
                  onClick={() => setMenu((m) => !m)}
                  className={cn(
                    "flex h-[33px] w-[202px] cursor-pointer items-center justify-between rounded-full bg-[var(--nm)] pl-4 pr-3 text-[11px] font-bold uppercase tracking-[0.1em] transition-[box-shadow,transform] duration-500 active:scale-[0.98]",
                    SOFT,
                    FOCUS,
                    RAISED_SM,
                  )}
                >
                  {playlist}
                  <ChevronDownIcon className={cn("size-4 text-muted-foreground transition-transform duration-500", SOFT, menu && "rotate-180")} />
                </button>
                {menu && (
                  <div
                    {...containerProps}
                    role="listbox"
                    aria-label="Tracks"
                    className="absolute left-0 top-[42px] z-20 w-[240px] rounded-[1.25rem] bg-card p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                  >
                    <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
                    {tracks.map((t, i) => (
                      <button
                        key={t.src}
                        type="button"
                        role="option"
                        aria-selected={i === index}
                        data-pill
                        onClick={() => {
                          pick(i);
                          setMenu(false);
                          hide();
                        }}
                        className={cn(
                          "relative z-10 flex w-full cursor-pointer flex-col rounded-2xl px-3 py-1.5 text-left text-sm transition-colors duration-300",
                          FOCUS,
                          i === index ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        <span className="font-medium">{t.title}</span>
                        <span className="text-xs text-muted-foreground">{t.artist}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div data-arrive className="absolute left-[600px] top-[30px] flex gap-2">
              <RoundButton aria-label="Like" active={liked} onClick={() => setLiked(!liked)} className="h-[34px] w-12">
                <HeartIcon className={liked ? "fill-red-500 stroke-red-500" : undefined} />
              </RoundButton>
              <RoundButton aria-label="Shuffle" active={shuffle} onClick={() => setShuffle(!shuffle)} className="h-[34px] w-12">
                <ShuffleIcon />
              </RoundButton>
              <RoundButton aria-label="Repeat" active={repeat} onClick={() => setRepeat(!repeat)} className="h-[34px] w-12">
                <RepeatIcon />
              </RoundButton>
              <RoundButton aria-label="Tracks" onClick={() => setMenu(true)} className="h-[34px] w-12">
                <ListMusicIcon />
              </RoundButton>
            </div>

            <div data-arrive className={cn("transition-opacity duration-700", !on && "pointer-events-none opacity-45")}>
              <Knob
                label="Volume"
                value={muted ? 0 : volume}
                onChange={player.setVolume}
                display={`${Math.round((muted ? 0 : volume) * 100)}%`}
                icon={<MusicIcon />}
                className="left-[42px] top-[117px]"
              />
            </div>
            <div data-arrive className={cn("transition-opacity duration-700", !on && "pointer-events-none opacity-45")}>
              <Knob
                label="Bass"
                value={bass}
                onChange={setBassValue}
                display={`${Math.round(bass * 100)}%`}
                icon={<HeadphonesIcon />}
                className="left-[567px] top-[117px]"
              />
            </div>

            <div data-arrive className="absolute left-[280px] top-[158px] w-[300px] text-center">
              <div key={track.title} className="text-[20px] font-bold tracking-[0.03em]">{track.title}</div>
              <div className="mt-[3px] text-[8px] font-medium uppercase tracking-[0.34em] text-muted-foreground">{track.artist}</div>
            </div>

            <div
              data-arrive
              {...wave}
              className={cn("absolute left-[321px] top-[196px] flex h-[56px] w-[219px] cursor-pointer items-center justify-between touch-none", FOCUS, !on && "pointer-events-none opacity-45")}
            >
              {BAR_BASE.map((b, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    bars.current[i] = el;
                  }}
                  style={{ height: 4 + b * 0.75 * (BAR_MAX - 4), transition: playing ? "none" : "height 500ms cubic-bezier(0.22,1,0.36,1)" }}
                  className={cn("w-[2px] rounded-full", i / BARS < progress ? "bg-[var(--ap)]" : "bg-foreground/20")}
                />
              ))}
            </div>

            <div data-arrive className={cn("absolute left-[300px] top-[259px] flex items-center gap-[27px]", !on && "pointer-events-none opacity-45")}>
              <button
                type="button"
                aria-label="Previous track"
                onClick={() => (current > 3 ? player.seek(0) : go(-1))}
                className={cn("flex size-[30px] cursor-pointer items-center justify-center self-center rounded-full bg-[linear-gradient(145deg,color-mix(in_oklab,var(--ap),white_22%),var(--ap))] text-primary-foreground shadow-[0_6px_12px_-4px_color-mix(in_oklab,var(--ap),transparent_55%)] transition-transform duration-200 active:scale-[0.98] [&_svg]:size-4", FOCUS)}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={player.toggle}
                className={cn("relative flex size-[62px] cursor-pointer items-center justify-center rounded-full bg-[var(--nm)] transition-transform duration-200 active:scale-[0.98]", RAISED_SM, FOCUS)}
              >
                <span ref={glow} aria-hidden className="absolute inset-[6px] rounded-full" style={{ boxShadow: "0 0 10px color-mix(in oklab, var(--ap) 30%, transparent)" }} />
                <span className="relative flex size-[50px] items-center justify-center rounded-full bg-[linear-gradient(145deg,color-mix(in_oklab,var(--ap),white_28%),var(--ap))] text-primary-foreground ring-[3px] ring-white/70 dark:ring-white/10 [&_svg]:size-5 [&_svg]:fill-current">
                  {playing ? <PauseIcon /> : <PlayIcon className="translate-x-px" />}
                </span>
              </button>
              <button
                type="button"
                aria-label="Next track"
                onClick={() => go(1)}
                className={cn("flex size-[30px] cursor-pointer items-center justify-center self-center rounded-full bg-[linear-gradient(145deg,color-mix(in_oklab,var(--ap),white_22%),var(--ap))] text-primary-foreground shadow-[0_6px_12px_-4px_color-mix(in_oklab,var(--ap),transparent_55%)] transition-transform duration-200 active:scale-[0.98] [&_svg]:size-4", FOCUS)}
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div data-arrive className="absolute left-[77px] top-[419px]">
              <RoundButton
                aria-label={muted ? "Unmute" : "Mute"}
                active={muted}
                onClick={() => player.setMuted(!muted)}
                className="h-[26px] w-[77px] gap-1.5 text-[8px] font-bold tracking-[0.1em] [&_svg]:size-3"
              >
                {muted ? <VolumeXIcon /> : <Volume2Icon />}MUTE
              </RoundButton>
            </div>
            <div data-arrive className="absolute left-[707px] top-[419px]">
              <RoundButton
                aria-label="Equaliser"
                active={eq}
                onClick={() => setEq(!eq)}
                className="h-[26px] w-[76px] gap-1.5 text-[8px] font-bold tracking-[0.1em] [&_svg]:size-3"
              >
                <SlidersHorizontalIcon />EQ
              </RoundButton>
            </div>

            <div data-arrive className="absolute left-[273px] top-[413px] w-[323px]">
              <div {...scrub} className={cn("relative flex h-6 cursor-pointer items-center touch-none", FOCUS)}>
                <div className={cn("h-[6px] w-full rounded-full bg-[var(--nm)]", INSET)}>
                  <div
                    className="h-full rounded-full bg-[var(--ap)] transition-[width] duration-300 ease-linear motion-reduce:transition-none"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
                <span
                  aria-hidden
                  className="absolute top-1/2 size-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(145deg,color-mix(in_oklab,var(--ap),white_30%),var(--ap))] shadow-[0_0_0_4px_var(--nm),0_6px_14px_-2px_color-mix(in_oklab,var(--ap),transparent_45%)] transition-[left] duration-300 ease-linear motion-reduce:transition-none"
                  style={{ left: `${progress * 100}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[9px] font-medium tabular-nums text-muted-foreground">
                <span>{formatTime(current)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

AudioPlayerDeck.displayName = "AudioPlayerDeck";
