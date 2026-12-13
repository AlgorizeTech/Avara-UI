"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  CaptionsIcon,
  CheckIcon,
  Loader2Icon,
  Maximize2Icon,
  Minimize2Icon,
  PauseIcon,
  PictureInPicture2Icon,
  PlayIcon,
  RotateCcwIcon,
  RotateCwIcon,
  Volume1Icon,
  Volume2Icon,
  VolumeXIcon,
} from "@/components/custom/ui/animated-icons";
import React, { useCallback, useEffect, useRef, useState } from "react";

/** A named point on the timeline. Chapters split the scrubber into segments. */
export interface NativePlayerChapter {
  /** Start time in seconds. */
  time: number;
  title: string;
}

/** A caption or subtitle file (WebVTT). */
export interface NativePlayerTrack {
  src: string;
  /** Language code, e.g. `en`. */
  srcLang: string;
  label: string;
}

export interface NativePlayerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPlay" | "onPause"> {
  /** A media file the browser plays natively: mp4, webm or ogg. */
  src: string;
  /** MIME type, e.g. `video/mp4`. */
  srcType?: string;
  posterUrl?: string;
  /** Shown top-left with the controls, then fades away with them. */
  title?: string;
  subtitle?: string;
  chapters?: NativePlayerChapter[];
  tracks?: NativePlayerTrack[];
  aspectRatio?: "16/9" | "21/9" | "4/3" | "1/1";
  /** Seconds the skip buttons and the J / L keys jump. */
  skipSeconds?: number;
  /** Browsers block unmuted autoplay, so this mutes the video as well. */
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
}

const aspectRatios = {
  "16/9": "aspect-video",
  "21/9": "aspect-[21/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
};

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

// The look, in one place. Well = a chip or button inside the bar.
const SHELL =
  "rounded-[1.75rem] bg-black ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const BAR =
  "rounded-[1.75rem] bg-card/85 text-foreground backdrop-blur-xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const ICON_BUTTON =
  "relative z-10 inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]";
const HOVER_PILL =
  "pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0";
// Soft settle, with blur: the way every part of the player enters and leaves.
const REVEAL =
  "transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/** `m:ss`, or `h:mm:ss` past an hour. */
function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/**
 * A horizontal slider: pointer drag and arrow keys. Used for the timeline and
 * the volume, which differ only in their children and their labels.
 */
function Slider({
  value,
  onChange,
  onHover,
  onDragChange,
  label,
  valueText,
  step = 0.05,
  className,
  children,
}: {
  /** 0 to 1. */
  value: number;
  onChange: (value: number) => void;
  /** Fraction under the pointer, or null once it leaves. */
  onHover?: (fraction: number | null) => void;
  onDragChange?: (dragging: boolean) => void;
  label: string;
  valueText?: string;
  step?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fractionAt = (clientX: number) => {
    const rect = ref.current!.getBoundingClientRect();
    return clamp((clientX - rect.left) / rect.width);
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      aria-valuetext={valueText}
      className={cn(
        "group/slider relative flex h-5 cursor-pointer touch-none items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        onDragChange?.(true);
        onChange(fractionAt(e.clientX));
      }}
      onPointerMove={(e) => {
        const f = fractionAt(e.clientX);
        onHover?.(f);
        if (dragging.current) onChange(f);
      }}
      onPointerUp={() => {
        dragging.current = false;
        onDragChange?.(false);
      }}
      onPointerLeave={() => onHover?.(null)}
      onKeyDown={(e) => {
        const dir =
          e.key === "ArrowRight" || e.key === "ArrowUp"
            ? 1
            : e.key === "ArrowLeft" || e.key === "ArrowDown"
              ? -1
              : 0;
        if (!dir) return;
        // The slider owns its arrows; the player's own shortcuts must not also fire.
        e.preventDefault();
        e.stopPropagation();
        onChange(clamp(value + dir * step));
      }}
    >
      {children}
    </div>
  );
}

/** One control in the bar: blurs in from below, `i` places it in the sequence. */
function Cell({
  i,
  show,
  className,
  children,
}: {
  i: number;
  show: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex",
        REVEAL,
        show ? "translate-y-0 opacity-100 blur-none" : "translate-y-2 opacity-0 blur-[6px]",
        className,
      )}
      style={{ transitionDelay: show ? `${i * 32}ms` : "0ms" }}
    >
      {children}
    </span>
  );
}

export const NativePlayer = React.forwardRef<HTMLDivElement, NativePlayerProps>(
  (
    {
      src,
      srcType,
      posterUrl,
      title,
      subtitle,
      chapters,
      tracks,
      aspectRatio = "16/9",
      skipSeconds = 10,
      autoPlay = false,
      loop = false,
      muted: mutedProp = false,
      onPlay,
      onPause,
      onEnded,
      className,
      ...props
    },
    ref,
  ) => {
    const shellRef = useRef<HTMLDivElement | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const speedTriggerRef = useRef<HTMLButtonElement>(null);
    const idleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const [playing, setPlaying] = useState(false);
    const [started, setStarted] = useState(false);
    const [waiting, setWaiting] = useState(false);
    const [failed, setFailed] = useState(false);
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [buffered, setBuffered] = useState(0);
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(mutedProp || autoPlay);
    const [rate, setRate] = useState(1);
    const [captionsOn, setCaptionsOn] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [pipSupported, setPipSupported] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState(true);
    const [focusWithin, setFocusWithin] = useState(false);
    const [scrubbing, setScrubbing] = useState(false);
    const [hover, setHover] = useState<number | null>(null);
    const [flash, setFlash] = useState<{ side: "back" | "forward"; n: number } | null>(null);
    const [ready, setReady] = useState(false);

    const barPill = useHoverPill<HTMLDivElement>();
    const menuPill = useHoverPill<HTMLDivElement>();

    const setRefs = (node: HTMLDivElement | null) => {
      shellRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    // The controls blur in once on mount, after the first paint.
    useEffect(() => {
      const id = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(id);
    }, []);

    useEffect(() => {
      setPipSupported(
        typeof document !== "undefined" && document.pictureInPictureEnabled === true,
      );
    }, []);

    // Controls show while paused, while the pointer or focus is on the player and
    // for a moment after; they step aside while a video plays untouched.
    const wake = useCallback(() => {
      setActive(true);
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setActive(false), 2600);
    }, []);
    useEffect(() => () => clearTimeout(idleTimer.current), []);

    const visible = ready && (!playing || active || menuOpen || focusWithin || scrubbing || !started);

    const toggle = useCallback(() => {
      const v = videoRef.current;
      if (!v) return;
      if (v.paused || v.ended) void v.play().catch(() => setFailed(true));
      else v.pause();
    }, []);

    const seekTo = useCallback((seconds: number) => {
      const v = videoRef.current;
      if (!v || !Number.isFinite(v.duration)) return;
      v.currentTime = clamp(seconds, 0, v.duration);
      setTime(v.currentTime);
    }, []);

    const skip = useCallback(
      (by: number) => {
        const v = videoRef.current;
        if (!v) return;
        seekTo(v.currentTime + by);
        setFlash((f) => ({ side: by < 0 ? "back" : "forward", n: (f?.n ?? 0) + 1 }));
      },
      [seekTo],
    );

    const setVolumeTo = useCallback((next: number) => {
      const v = videoRef.current;
      if (!v) return;
      const level = clamp(next);
      v.volume = level;
      v.muted = level === 0;
      setVolume(level);
      setMuted(level === 0);
    }, []);

    const toggleMute = useCallback(() => {
      const v = videoRef.current;
      if (!v) return;
      v.muted = !v.muted;
      if (!v.muted && v.volume === 0) setVolumeTo(0.5);
      setMuted(v.muted);
    }, [setVolumeTo]);

    const toggleFullscreen = useCallback(() => {
      const el = shellRef.current;
      if (!el) return;
      if (document.fullscreenElement) void document.exitFullscreen();
      else void el.requestFullscreen?.();
    }, []);

    const togglePip = useCallback(() => {
      const v = videoRef.current;
      if (!v) return;
      if (document.pictureInPictureElement) void document.exitPictureInPicture();
      else void v.requestPictureInPicture?.().catch(() => undefined);
    }, []);

    const toggleCaptions = useCallback(() => {
      const v = videoRef.current;
      if (!v) return;
      const on = !captionsOn;
      for (const t of Array.from(v.textTracks)) t.mode = on ? "showing" : "hidden";
      setCaptionsOn(on);
    }, [captionsOn]);

    const chooseRate = (next: number) => {
      if (videoRef.current) videoRef.current.playbackRate = next;
      setRate(next);
      setMenuOpen(false);
      speedTriggerRef.current?.focus();
    };

    useEffect(() => {
      const onChange = () => setFullscreen(document.fullscreenElement === shellRef.current);
      document.addEventListener("fullscreenchange", onChange);
      return () => document.removeEventListener("fullscreenchange", onChange);
    }, []);

    // The speed menu closes on an outside press.
    useEffect(() => {
      if (!menuOpen) return;
      const onDown = (e: PointerEvent) => {
        if (!(e.target as Element).closest("[data-speed-menu]")) setMenuOpen(false);
      };
      document.addEventListener("pointerdown", onDown);
      return () => document.removeEventListener("pointerdown", onDown);
    }, [menuOpen]);

    useEffect(() => {
      if (!flash) return;
      const id = setTimeout(() => setFlash(null), 700);
      return () => clearTimeout(id);
    }, [flash]);

    useEffect(() => {
      if (!menuOpen) menuPill.hide();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [menuOpen]);

    const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Escape" && menuOpen) {
        e.stopPropagation();
        setMenuOpen(false);
        speedTriggerRef.current?.focus();
        return;
      }
      const onControl = (e.target as Element).closest("button, [role=slider]");
      if (onControl && (e.key === " " || e.key === "Enter")) return; // the control's own press
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const v = videoRef.current;
      const key = e.key.toLowerCase();
      const handled = (fn: () => void) => {
        e.preventDefault();
        wake();
        fn();
      };
      if (key === " " || key === "k") return handled(toggle);
      if (key === "j") return handled(() => skip(-skipSeconds));
      if (key === "l") return handled(() => skip(skipSeconds));
      if (e.key === "ArrowLeft") return handled(() => skip(-5));
      if (e.key === "ArrowRight") return handled(() => skip(5));
      if (e.key === "ArrowUp") return handled(() => setVolumeTo((v?.volume ?? 1) + 0.1));
      if (e.key === "ArrowDown") return handled(() => setVolumeTo((v?.volume ?? 1) - 0.1));
      if (key === "m") return handled(toggleMute);
      if (key === "f") return handled(toggleFullscreen);
      if (key === "c" && tracks?.length) return handled(toggleCaptions);
      if (e.key === "Home") return handled(() => seekTo(0));
      if (e.key === "End") return handled(() => seekTo(duration));
      if (/^[0-9]$/.test(e.key)) return handled(() => seekTo((duration * Number(e.key)) / 10));
    };

    const progress = duration ? time / duration : 0;
    const chapterAt = (t: number) =>
      chapters && [...chapters].reverse().find((c) => t >= c.time);
    const currentChapter = chapterAt(time);
    const hoverSeconds = hover === null ? 0 : hover * duration;
    const hoverChapter = hover === null ? undefined : chapterAt(hoverSeconds);

    // Chapter segments for the timeline, as fractions of the whole.
    const segments = (() => {
      if (!duration || !chapters?.length) return [{ from: 0, to: 1 }];
      const starts = [...new Set([0, ...chapters.map((c) => c.time)])]
        .filter((t) => t < duration)
        .sort((a, b) => a - b);
      return starts.map((t, i) => ({ from: t / duration, to: (starts[i + 1] ?? duration) / duration }));
    })();

    const VolumeGlyph = muted || volume === 0 ? VolumeXIcon : volume < 0.5 ? Volume1Icon : Volume2Icon;

    return (
      <div
        ref={setRefs}
        tabIndex={0}
        role="group"
        aria-label={title ? `${title}, video player` : "Video player"}
        onKeyDown={onKeyDown}
        onPointerMove={wake}
        onPointerDown={wake}
        onFocusCapture={(e) => {
          // Keyboard focus keeps the bar up; a mouse click on a button must not.
          if ((e.target as Element).matches(":focus-visible")) setFocusWithin(true);
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false);
        }}
        className={cn(
          "group/player relative isolate w-full select-none overflow-hidden text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
          SHELL,
          aspectRatios[aspectRatio],
          "[&:fullscreen]:aspect-auto [&:fullscreen]:h-full [&:fullscreen]:rounded-none",
          playing && !visible && "cursor-none",
          className,
        )}
        {...props}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-contain"
          poster={posterUrl}
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          playsInline
          preload="metadata"
          crossOrigin={tracks?.length ? "anonymous" : undefined}
          onClick={toggle}
          onDoubleClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            if (x < 0.33) skip(-skipSeconds);
            else if (x > 0.67) skip(skipSeconds);
            else toggleFullscreen();
          }}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            setTime(v.currentTime);
            // Some servers report the length late, so keep it in step here too.
            if (Number.isFinite(v.duration)) setDuration(v.duration);
            if (v.buffered.length) setBuffered(v.buffered.end(v.buffered.length - 1));
          }}
          onProgress={(e) => {
            const v = e.currentTarget;
            if (v.buffered.length) setBuffered(v.buffered.end(v.buffered.length - 1));
          }}
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
            wake();
            onPlay?.();
          }}
          onPause={() => {
            setPlaying(false);
            onPause?.();
          }}
          onEnded={() => {
            setPlaying(false);
            onEnded?.();
          }}
          onWaiting={() => setWaiting(true)}
          onPlaying={() => setWaiting(false)}
          onCanPlay={() => setWaiting(false)}
          onError={() => setFailed(true)}
          onVolumeChange={(e) => {
            setVolume(e.currentTarget.volume);
            setMuted(e.currentTarget.muted);
          }}
        >
          <source src={src} type={srcType} />
          {tracks?.map((t) => (
            <track key={t.src} kind="captions" src={t.src} srcLang={t.srcLang} label={t.label} />
          ))}
        </video>

        {/* Scrims keep the copy and the bar readable on any frame. */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent",
            "transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            visible && (title || subtitle) ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent",
            "transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            visible ? "opacity-100" : "opacity-0",
          )}
        />

        {(title || subtitle) && (
          <div
            className={cn(
              "pointer-events-none absolute left-5 top-4 max-w-[70%] text-white sm:left-7 sm:top-6",
              REVEAL,
              visible ? "translate-y-0 opacity-100 blur-none" : "-translate-y-1 opacity-0 blur-[6px]",
            )}
          >
            {title && <p className="truncate text-sm font-medium sm:text-base">{title}</p>}
            {subtitle && <p className="mt-0.5 truncate text-xs text-white/75">{subtitle}</p>}
          </div>
        )}

        {/* Centre: the first play, a spinner while buffering, a skip flash. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {!started && !failed && (
            <button
              type="button"
              onClick={toggle}
              aria-label={title ? `Play ${title}` : "Play video"}
              className={cn(
                "pointer-events-auto flex size-16 items-center justify-center rounded-full bg-card/85 text-foreground backdrop-blur-xl shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] hover:scale-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-[4.5rem]",
                "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                ready ? "opacity-100 blur-none" : "scale-50 opacity-0 blur-[6px]",
              )}
            >
              <PlayIcon className="size-6 translate-x-0.5 sm:size-7" />
            </button>
          )}
          {started && waiting && !failed && (
            <span className="flex size-12 items-center justify-center rounded-full bg-card/85 backdrop-blur-xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
              <Loader2Icon animated={false} className="size-5 animate-spin motion-reduce:animate-none" />
            </span>
          )}
          {failed && (
            <p role="alert" className="rounded-full bg-card/85 px-4 py-2 text-xs text-destructive backdrop-blur-xl">
              This video can&apos;t be played. Check the file and try again.
            </p>
          )}
          {flash && (
            <span
              key={flash.n}
              aria-hidden
              className={cn(
                "absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-full bg-card/85 px-3.5 py-2 text-xs font-medium tabular-nums backdrop-blur-xl animate-in fade-in zoom-in-95 duration-300",
                flash.side === "back" ? "left-[14%]" : "right-[14%]",
              )}
            >
              {flash.side === "back" ? (
                <RotateCcwIcon animated={false} className="size-3.5" />
              ) : (
                <RotateCwIcon animated={false} className="size-3.5" />
              )}
              {flash.side === "back" ? "-" : "+"}
              {skipSeconds}s
            </span>
          )}
        </div>

        {/* The floating bar. */}
        <div
          className={cn(
            "absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5",
            !visible && "pointer-events-none",
          )}
        >
          <div
            className={cn(
              BAR,
              "px-3 pb-2 pt-1.5 sm:px-4",
              "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
          >
            {/* Timeline. */}
            <Cell i={0} show={visible} className="flex w-full">
              <Slider
                label="Seek"
                valueText={`${formatTime(time)} of ${formatTime(duration)}`}
                value={progress}
                step={Math.min(0.05, duration ? 5 / duration : 0.05)}
                onChange={(f) => seekTo(f * duration)}
                onHover={setHover}
                onDragChange={setScrubbing}
                className="w-full"
              >
                <div className="relative flex h-1 w-full gap-[3px] transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/slider:h-1.5 group-focus-visible/slider:h-1.5 motion-reduce:transition-none">
                  {segments.map((s, i) => {
                    const own = (v: number) => clamp((v - s.from) / (s.to - s.from));
                    return (
                      <span
                        key={i}
                        className={cn("relative h-full overflow-hidden rounded-full", WELL)}
                        style={{ flexGrow: s.to - s.from, flexBasis: 0 }}
                      >
                        <span
                          className="absolute inset-y-0 left-0 bg-foreground/10"
                          style={{ width: `${own(duration ? buffered / duration : 0) * 100}%` }}
                        />
                        <span
                          className="absolute inset-y-0 left-0 bg-primary"
                          style={{ width: `${own(progress) * 100}%` }}
                        />
                      </span>
                    );
                  })}
                  <span
                    aria-hidden
                    className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-primary shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/slider:scale-100 group-focus-visible/slider:scale-100 motion-reduce:transition-none"
                    style={{ left: `${progress * 100}%`, transform: scrubbing ? "translate(-50%, -50%) scale(1.15)" : undefined }}
                  />
                  {/* Time under the pointer. */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute bottom-full mb-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-card px-3 py-1 text-xs tabular-nums shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
                      "transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      hover === null ? "opacity-0 blur-[4px]" : "opacity-100 blur-none",
                    )}
                    style={{ left: `${clamp(hover ?? 0, 0.04, 0.96) * 100}%` }}
                  >
                    {hoverChapter && <span className="mr-1.5 text-muted-foreground">{hoverChapter.title}</span>}
                    {formatTime(hoverSeconds)}
                  </span>
                </div>
              </Slider>
            </Cell>

            {/* Controls. */}
            <div {...barPill.containerProps} className="relative mt-0.5 flex items-center gap-1">
              <span ref={barPill.pillRef} aria-hidden className={HOVER_PILL} />

              <Cell i={1} show={visible}>
                <button
                  type="button"
                  data-pill
                  onClick={toggle}
                  aria-label={playing ? "Pause" : "Play"}
                  className={cn(ICON_BUTTON, "bg-primary text-primary-foreground hover:text-primary-foreground")}
                >
                  {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4 translate-x-px" />}
                </button>
              </Cell>
              {skipSeconds > 0 && (
                <>
                  <Cell i={2} show={visible}>
                    <button type="button" data-pill onClick={() => skip(-skipSeconds)} aria-label={`Back ${skipSeconds} seconds`} className={ICON_BUTTON}>
                      <RotateCcwIcon className="size-4" />
                    </button>
                  </Cell>
                  <Cell i={3} show={visible} className="max-sm:hidden">
                    <button type="button" data-pill onClick={() => skip(skipSeconds)} aria-label={`Forward ${skipSeconds} seconds`} className={ICON_BUTTON}>
                      <RotateCwIcon className="size-4" />
                    </button>
                  </Cell>
                </>
              )}

              <Cell i={4} show={visible} className="group/volume items-center">
                <button
                  type="button"
                  data-pill
                  onClick={toggleMute}
                  aria-label={muted || volume === 0 ? "Unmute" : "Mute"}
                  className={ICON_BUTTON}
                >
                  <VolumeGlyph className="size-4" />
                </button>
                <span className="w-0 overflow-hidden transition-[width,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/volume:ml-1 group-focus-within/volume:w-16 group-hover/volume:ml-1 group-hover/volume:w-16 max-sm:hidden motion-reduce:transition-none">
                  <Slider label="Volume" value={muted ? 0 : volume} onChange={setVolumeTo} className="w-16">
                    <span className={cn("relative h-1 w-full overflow-hidden rounded-full", WELL)}>
                      <span className="absolute inset-y-0 left-0 bg-primary" style={{ width: `${(muted ? 0 : volume) * 100}%` }} />
                    </span>
                  </Slider>
                </span>
              </Cell>

              <Cell i={5} show={visible} className="ml-1 min-w-0">
                <span className={cn("flex min-w-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs tabular-nums", WELL)}>
                  <span className="shrink-0">
                    {formatTime(time)}
                    <span className="text-muted-foreground"> / {formatTime(duration)}</span>
                  </span>
                  {currentChapter && (
                    <span className="hidden min-w-0 truncate text-muted-foreground md:inline">{currentChapter.title}</span>
                  )}
                </span>
              </Cell>

              <span className="flex-1" />

              {tracks?.length ? (
                <Cell i={6} show={visible}>
                  <button
                    type="button"
                    data-pill
                    onClick={toggleCaptions}
                    aria-pressed={captionsOn}
                    aria-label={captionsOn ? "Turn captions off" : "Turn captions on"}
                    className={cn(ICON_BUTTON, captionsOn && "text-foreground")}
                  >
                    <CaptionsIcon className="size-4" />
                  </button>
                </Cell>
              ) : null}

              <Cell i={7} show={visible} className="relative" >
                <span data-speed-menu className="relative inline-flex">
                  <button
                    ref={speedTriggerRef}
                    type="button"
                    data-pill
                    onClick={() => setMenuOpen((o) => !o)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    aria-label={`Playback speed, ${rate}x`}
                    className={cn(ICON_BUTTON, "w-auto px-3 text-xs font-medium tabular-nums")}
                  >
                    {rate}x
                  </button>
                  <div
                    {...menuPill.containerProps}
                    role="menu"
                    aria-label="Playback speed"
                    onKeyDown={(e) => {
                      const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("[role=menuitemradio]"));
                      const at = items.indexOf(document.activeElement as HTMLElement);
                      if (e.key === "ArrowDown") items[(at + 1) % items.length]?.focus();
                      else if (e.key === "ArrowUp") items[(at - 1 + items.length) % items.length]?.focus();
                      else return;
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className={cn(
                      "absolute bottom-full right-0 mb-3 w-32 origin-bottom-right rounded-[1.25rem] bg-card p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60",
                      REVEAL,
                      menuOpen ? "translate-y-0 opacity-100 blur-none" : "pointer-events-none translate-y-2 opacity-0 blur-[6px]",
                    )}
                  >
                    <span ref={menuPill.pillRef} aria-hidden className={HOVER_PILL} />
                    {SPEEDS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        role="menuitemradio"
                        aria-checked={rate === s}
                        data-pill
                        tabIndex={menuOpen ? 0 : -1}
                        onClick={() => chooseRate(s)}
                        className="relative z-10 flex w-full items-center justify-between rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-checked:font-medium aria-checked:text-foreground"
                      >
                        <span className="tabular-nums">{s === 1 ? "Normal" : `${s}x`}</span>
                        {rate === s && <CheckIcon animateOnMount className="size-4" />}
                      </button>
                    ))}
                  </div>
                </span>
              </Cell>

              {pipSupported && (
                <Cell i={8} show={visible} className="max-sm:hidden">
                  <button type="button" data-pill onClick={togglePip} aria-label="Picture in picture" className={ICON_BUTTON}>
                    <PictureInPicture2Icon className="size-4" />
                  </button>
                </Cell>
              )}

              <Cell i={9} show={visible}>
                <button
                  type="button"
                  data-pill
                  onClick={toggleFullscreen}
                  aria-label={fullscreen ? "Exit full screen" : "Full screen"}
                  className={ICON_BUTTON}
                >
                  {fullscreen ? <Minimize2Icon className="size-4" /> : <Maximize2Icon className="size-4" />}
                </button>
              </Cell>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

NativePlayer.displayName = "NativePlayer";
