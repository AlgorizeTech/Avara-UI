"use client";

/**
 * Shared engine for the designed audio players (`audio-player-deck`,
 * `audio-player-arc`, `audio-player-vinyl`, `audio-player-glass`).
 *
 * - `useAudioPlayer` owns one `<audio>` element and mirrors its events into
 *   state, so media keys and the OS stay in sync with the UI.
 * - Loudness comes from a Web Audio analyser when the file is served with CORS
 *   headers. When it is not (or Web Audio is missing) the player keeps playing
 *   and `sample()` returns a synthesised level instead, so the effects never
 *   go dead and audio is never muted.
 * - `useFitScale` lets a fixed-size design shrink to its container.
 */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { prefersReducedMotion } from "@/lib/animate";

export interface AudioTrack {
  title: string;
  artist: string;
  /** Audio file the browser plays natively. Serve it with CORS for real loudness. */
  src: string;
  /** Cover image URL. */
  cover?: string;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/** `m:ss`, or `-:--` before metadata has arrived. */
export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "-:--";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

interface Graph {
  ctx: AudioContext;
  analyser: AnalyserNode;
  bass: BiquadFilterNode;
  data: Uint8Array<ArrayBuffer>;
}

export interface Sample {
  /** `count` band levels, 0 to 1, low frequencies first. */
  bands: Float32Array;
  /** Overall loudness, 0 to 1. */
  level: number;
}

export interface UseAudioPlayerOptions {
  src: string;
  loop?: boolean;
  onEnded?: () => void;
}

export function useAudioPlayer({ src, loop = false, onEnded }: UseAudioPlayerOptions) {
  const ref = useRef<HTMLAudioElement>(null);
  const graph = useRef<Graph | null>(null);
  const wantPlay = useRef(false);
  const bassValue = useRef(0);
  const out = useRef({ bands: new Float32Array(0), level: 0 });
  const endedRef = useRef(onEnded);
  useEffect(() => {
    endedRef.current = onEnded;
  });

  const [anonymous, setAnonymous] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);
  const [muted, setMutedState] = useState(false);

  // A file without CORS headers cannot be analysed: drop `crossorigin`, reload
  // it, and fall back to the synthesised level.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    ref.current?.load();
    if (wantPlay.current) ref.current?.play().catch(() => undefined);
  }, [anonymous]);

  useEffect(() => {
    if (wantPlay.current) ref.current?.play().catch(() => undefined);
  }, [src]);

  useEffect(() => {
    const el = ref.current;
    if (el) el.volume = volume;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyBass = () => {
    if (graph.current) graph.current.bass.gain.value = bassValue.current;
  };

  const ensureGraph = () => {
    const el = ref.current;
    // Only once the file has loaded with CORS: a media element routed through
    // Web Audio without it would play silence.
    if (!el || graph.current || !anonymous || el.readyState < 1) return;
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    try {
      const ctx = new Ctx();
      const source = ctx.createMediaElementSource(el);
      const bass = ctx.createBiquadFilter();
      bass.type = "lowshelf";
      bass.frequency.value = 200;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(bass).connect(analyser).connect(ctx.destination);
      graph.current = { ctx, analyser, bass, data: new Uint8Array(analyser.frequencyBinCount) };
      applyBass();
    } catch {
      graph.current = null;
    }
  };

  const play = useCallback(() => {
    wantPlay.current = true;
    ensureGraph();
    void graph.current?.ctx.resume();
    ref.current?.play().catch(() => {
      wantPlay.current = false;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anonymous]);

  const pause = useCallback(() => {
    wantPlay.current = false;
    ref.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    if (ref.current && !ref.current.paused) pause();
    else play();
  }, [play, pause]);

  const seek = useCallback((seconds: number) => {
    const el = ref.current;
    if (!el || !Number.isFinite(el.duration)) return;
    el.currentTime = clamp(seconds, 0, el.duration);
    setCurrent(el.currentTime);
  }, []);

  const skip = useCallback(
    (delta: number) => {
      const el = ref.current;
      if (el) seek(el.currentTime + delta);
    },
    [seek],
  );

  const setVolume = useCallback((value: number) => {
    const v = clamp(value);
    setVolumeState(v);
    if (ref.current) ref.current.volume = v;
    if (v > 0) {
      setMutedState(false);
      if (ref.current) ref.current.muted = false;
    }
  }, []);

  const setMuted = useCallback((value: boolean) => {
    setMutedState(value);
    if (ref.current) ref.current.muted = value;
  }, []);

  /** Low-shelf gain in dB. Needs the analysed (CORS) path; a no-op otherwise. */
  const setBass = useCallback((db: number) => {
    bassValue.current = db;
    if (graph.current) graph.current.bass.gain.value = db;
  }, []);

  const sample = useCallback(
    (count: number): Sample => {
      const o = out.current;
      if (o.bands.length !== count) o.bands = new Float32Array(count);
      const g = graph.current;
      if (!playing || muted) {
        o.bands.fill(0);
        o.level = 0;
        return o;
      }
      if (g) {
        g.analyser.getByteFrequencyData(g.data);
        const usable = Math.floor(g.data.length * 0.72);
        let sum = 0;
        for (let i = 0; i < count; i++) {
          const from = Math.floor(usable * (i / count) ** 1.6);
          const to = Math.max(from + 1, Math.floor(usable * ((i + 1) / count) ** 1.6));
          let acc = 0;
          for (let k = from; k < to; k++) acc += g.data[k];
          o.bands[i] = acc / (to - from) / 255;
        }
        for (let k = 0; k < 10; k++) sum += g.data[k];
        o.level = clamp((sum / 10 / 255) * 1.25);
        return o;
      }
      const t = performance.now() / 1000;
      const beat = 0.55 + 0.45 * Math.abs(Math.sin(t * 3.4));
      for (let i = 0; i < count; i++) {
        const w = 0.5 + 0.5 * Math.sin(t * (1.1 + i * 0.37) + i * 1.7);
        o.bands[i] = clamp(w * beat * (1 - (i / count) * 0.45));
      }
      o.level = beat * 0.8;
      return o;
    },
    [playing, muted],
  );

  const audioProps = {
    ref,
    src,
    loop,
    preload: "metadata" as const,
    crossOrigin: anonymous ? ("anonymous" as const) : undefined,
    onLoadStart: () => {
      setCurrent(0);
      setDuration(0);
    },
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onEnded: () => {
      setPlaying(false);
      endedRef.current?.();
    },
    onTimeUpdate: (e: React.SyntheticEvent<HTMLAudioElement>) => setCurrent(e.currentTarget.currentTime),
    onLoadedMetadata: (e: React.SyntheticEvent<HTMLAudioElement>) => setDuration(e.currentTarget.duration),
    onDurationChange: (e: React.SyntheticEvent<HTMLAudioElement>) => setDuration(e.currentTarget.duration),
    onError: () => {
      if (anonymous) setAnonymous(false);
    },
  };

  return {
    audioProps,
    playing,
    current,
    duration,
    volume,
    muted,
    progress: duration > 0 ? clamp(current / duration) : 0,
    toggle,
    play,
    pause,
    seek,
    skip,
    setVolume,
    setMuted,
    setBass,
    sample,
  };
}

/** Runs `frame` on every animation frame while `active`. Idle under reduced motion. */
export function useFrameLoop(active: boolean, frame: (time: number) => void) {
  const cb = useRef(frame);
  cb.current = frame;
  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    let id = requestAnimationFrame(function tick(t) {
      cb.current(t);
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [active]);
}

/** Frame-rate independent ease toward `target`. */
export const approach = (value: number, target: number, rate = 0.18) => value + (target - value) * rate;

/**
 * Props that turn an element into a horizontal slider: click, drag and arrow
 * keys. The value is a fraction from 0 to 1 of the element's width.
 */
export function sliderProps(opts: {
  value: number;
  onChange: (fraction: number) => void;
  label: string;
  valueText?: string;
  step?: number;
}) {
  const { value, onChange, label, valueText, step = 0.05 } = opts;
  const at = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return clamp((e.clientX - r.left) / r.width);
  };
  return {
    role: "slider" as const,
    tabIndex: 0,
    "aria-label": label,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": Math.round(value * 100),
    "aria-valuetext": valueText,
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      onChange(at(e));
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) onChange(at(e));
    },
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      const dir =
        e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
      if (e.key === "Home") onChange(0);
      else if (e.key === "End") onChange(1);
      else if (dir) onChange(clamp(value + dir * step));
      else return;
      e.preventDefault();
    },
  };
}

/**
 * Scales a fixed-size design (`width` px wide) down to fit its container, so a
 * pixel-exact layout stays intact on narrow screens. `max` caps how far it may grow. Spread `ref` on the outer
 * wrapper and use `scale` for the inner transform.
 */
export function useFitScale(width: number, max = 1) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScale(Math.min(max, el.clientWidth / width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, max]);
  return { ref, scale };
}
