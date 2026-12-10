"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import {
  ArrowUpIcon,
  ChevronLeftIcon,
  LockIcon,
  MicIcon,
  PauseIcon,
  PlayIcon,
  SquareIcon,
  Trash2Icon,
  XIcon,
} from "@/components/custom/ui/animated-icons";

// ==========================================
// 1. TYPES
// ==========================================

export type VoiceNoteVariant = "default" | "aurora";

export interface VoiceNoteRecordResult {
  /** The recorded audio Blob from real microphone recording. */
  blob: Blob | null;
  /** Temporary Object URL for audio playback. */
  url: string | null;
  /** Total recorded duration in seconds. */
  duration: number;
}

export interface VoiceNoteProps {
  /** Skin. `default` is a calm white pill; `aurora` is an inverted pill with a mic-reactive glow. */
  variant?: VoiceNoteVariant;
  /** Text shown in the pill when idle. Defaults to "Hold to record". */
  holdLabel?: string;
  /** Hint shown under the pill while holding. Defaults to "Slide to cancel". */
  slideCancelLabel?: string;
  /** Slide up while holding to lock into hands-free recording. Default true. */
  lockable?: boolean;
  /** Maximum recording duration in seconds before auto-stopping. Default 60. */
  maxDuration?: number;
  /** Minimum recording duration in seconds to accept. Shorter taps cancel. Default 0.4. */
  minDuration?: number;
  /** Capture real audio from the microphone when available. Default true. */
  enableMic?: boolean;
  /** Accent colour for the play button, played bars and recording dot. */
  themeColor?: string;
  /** Fired when recording starts. */
  onRecordStart?: () => void;
  /** Fired when a recording is accepted. */
  onRecordComplete?: (result: VoiceNoteRecordResult) => void;
  /** Fired when a recording is cancelled (slide, short tap, trash) or a finished note is discarded. */
  onCancel?: () => void;
  /** Classes for the root element. */
  className?: string;
  /** Starting state, for static previews. */
  initialState?: "idle" | "recording" | "recorded";
  /** Duration in seconds when `initialState` is "recorded". Default 6. */
  initialDuration?: number;
}

type Phase = "idle" | "holding" | "locked" | "recorded";

// ==========================================
// 2. SKINS (one lookup table, no variant checks in the markup)
// ==========================================

const surfaces = {
  default: {
    shell:
      "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
    raised: "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
    well: "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70",
    bar: "bg-foreground",
    barOff: "bg-foreground/20",
    muted: "text-muted-foreground",
    primary: "bg-foreground text-background",
  },
  aurora: {
    shell:
      "bg-foreground text-background shadow-[0_1px_2px_rgba(0,0,0,0.08),0_14px_36px_-16px_rgba(0,0,0,0.4)]",
    raised: "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.5)]",
    well: "bg-background/10 hover:bg-background/20",
    bar: "bg-background",
    barOff: "bg-background/25",
    muted: "text-background/60",
    primary: "bg-background text-foreground",
  },
} satisfies Record<VoiceNoteVariant, Record<string, string>>;

const AURORA_GRADIENT =
  "linear-gradient(90deg, var(--vn-accent, oklch(0.72 0.19 300)), oklch(0.75 0.17 350), oklch(0.8 0.14 200), var(--vn-accent, oklch(0.72 0.19 300)))";

// ==========================================
// 3. HELPERS
// ==========================================

const BARS = 24;
const CANCEL_DX = 84;
const LOCK_DY = 72;
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Fallback widths until the first measurement, so SSR and first paint are close. */
const ESTIMATE: Record<Phase, number> = { idle: 214, holding: 292, locked: 328, recorded: 292 };

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function getSupportedMimeType(): string {
  if (typeof window === "undefined" || typeof MediaRecorder === "undefined") return "";
  const types = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4", "audio/aac"];
  return types.find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
}

const ENVELOPE = [
  0.25, 0.4, 0.65, 0.45, 0.8, 0.4, 0.9, 0.6, 0.35, 0.75, 0.5, 0.95, 0.7, 0.4, 0.85, 0.65, 0.35,
  0.55, 0.8, 0.5, 0.9, 0.6, 0.4, 0.3,
];

/** A pleasant default waveform for static previews. */
function defaultBars(count = BARS): number[] {
  return Array.from({ length: count }, (_, i) => ENVELOPE[Math.floor((i / count) * ENVELOPE.length)] ?? 0.4);
}

/** Squeezes the recorded level history into `n` bars, normalised to the loudest. */
function bucket(samples: number[], n = BARS): number[] {
  if (!samples.length) return defaultBars(n);
  const out = Array.from({ length: n }, (_, i) => {
    const from = Math.floor((i * samples.length) / n);
    const to = Math.max(from + 1, Math.floor(((i + 1) * samples.length) / n));
    const slice = samples.slice(from, to);
    return slice.reduce((a, b) => a + b, 0) / slice.length;
  });
  const peak = Math.max(...out, 0.001);
  return out.map((v) => clamp((v / peak) * 0.95, 0.16));
}

/** Relative luminance (0 to 1) of any CSS colour, or null if it cannot be read. */
function luminance(color: string): number | null {
  if (typeof document === "undefined") return null;
  try {
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.canvas.width = ctx.canvas.height = 1;
    // An unparseable colour leaves fillStyle untouched, so it reads back differently
    // after two different starting values. Treat that as "no usable colour".
    ctx.fillStyle = "#000";
    ctx.fillStyle = color;
    const asBlack = ctx.fillStyle;
    ctx.fillStyle = "#fff";
    ctx.fillStyle = color;
    if (ctx.fillStyle !== asBlack) return null;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  } catch {
    return null;
  }
}

/** Speech-like level used when there is no microphone. */
function syntheticLevel(t: number): number {
  const word = Math.abs(Math.sin(t * 2.7) * Math.sin(t * 1.1 + 1));
  return clamp(0.08 + word * 0.6 + (Math.sin(t * 17) * 0.5 + 0.5) * 0.2);
}

// ==========================================
// 4. PRIVATE PARTS
// ==========================================

const LayerContext = createContext(false);

/** One face of the morphing shell. Stays mounted so it can be measured. */
function Layer({
  on,
  innerRef,
  children,
}: {
  on: boolean;
  innerRef: (el: HTMLDivElement | null) => void;
  children: React.ReactNode;
}) {
  return (
    <div
      aria-hidden={!on}
      className={cn(
        "absolute inset-0 flex items-center justify-center transition-[opacity,visibility] motion-reduce:transition-none",
        on ? "visible opacity-100 delay-100 duration-300" : "invisible opacity-0 duration-200",
      )}
    >
      <LayerContext.Provider value={on}>
        <div ref={innerRef} className="flex w-max items-center">
          {children}
        </div>
      </LayerContext.Provider>
    </div>
  );
}

/** A part of a face. Blurs in from 8px below, one after another, and leaves to blur. */
function Cell({ i, className, children }: { i: number; className?: string; children: React.ReactNode }) {
  const on = useContext(LayerContext);
  return (
    <span
      style={{ transitionDelay: on ? `${160 + i * 45}ms` : "0ms" }}
      className={cn(
        "inline-flex shrink-0 items-center transition-[opacity,filter,transform] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        on
          ? "translate-y-0 opacity-100 duration-[450ms] [filter:none]"
          : "translate-y-2 opacity-0 duration-200 [filter:blur(6px)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

// ==========================================
// 5. COMPONENT
// ==========================================

export const VoiceNote = React.forwardRef<HTMLDivElement, VoiceNoteProps>(
  (
    {
      variant = "default",
      holdLabel = "Hold to record",
      slideCancelLabel = "Slide to cancel",
      lockable = true,
      maxDuration = 60,
      minDuration = 0.4,
      enableMic = true,
      themeColor,
      onRecordStart,
      onRecordComplete,
      onCancel,
      className,
      initialState = "idle",
      initialDuration = 6,
    },
    ref,
  ) => {
    const S = surfaces[variant];

    const [phase, setPhase] = useState<Phase>(initialState === "recording" ? "holding" : initialState);
    const phaseRef = useRef<Phase>(phase);
    const [seconds, setSeconds] = useState(0);
    const [duration, setDuration] = useState(initialState === "recorded" ? initialDuration : 0);
    const durationRef = useRef(duration);
    const [levels, setLevels] = useState<number[]>(() => Array(BARS).fill(0.12));
    const [bars, setBars] = useState<number[]>(() => defaultBars());
    const barsRef = useRef(bars);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const progressRef = useRef(0);
    const [canceling, setCanceling] = useState(false);
    const [drag, setDrag] = useState({ dx: 0, dy: 0 });
    const [widths, setWidths] = useState<Record<Phase, number>>(ESTIMATE);
    const [ready, setReady] = useState(false);

    // Latest props for long-lived callbacks.
    const cb = useRef({ onRecordStart, onRecordComplete, onCancel, maxDuration, minDuration, enableMic, lockable });
    cb.current = { onRecordStart, onRecordComplete, onCancel, maxDuration, minDuration, enableMic, lockable };

    // Recording refs
    const sessionRef = useRef(0);
    const streamRef = useRef<MediaStream | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const ctxRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const loop = useRef({ raf: 0, frame: 0, t0: 0, level: 0, history: [] as number[], samples: [] as number[] });
    const glowRef = useRef<HTMLDivElement>(null);
    const originRef = useRef({ x: 0, y: 0 });
    const cancelingRef = useRef(false);
    const winRef = useRef<{ move: (e: PointerEvent) => void; up: (e: PointerEvent) => void } | null>(null);
    const keyboardRef = useRef(false);

    // Playback refs
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const audioUrlRef = useRef<string | null>(null);
    const blipCtxRef = useRef<AudioContext | null>(null);
    const play = useRef({ raf: 0, mode: "sim" as "audio" | "sim", from: 0, t0: 0, lastBar: -1, resetTimer: 0 });

    // Measuring and focus refs
    const innerRefs = useRef<Partial<Record<Phase, HTMLDivElement | null>>>({});
    const buttons = useRef<Partial<Record<Phase, HTMLButtonElement | null>>>({});

    const go = (next: Phase) => {
      phaseRef.current = next;
      setPhase(next);
    };

    // ---------- measuring ----------

    useLayoutEffect(() => {
      const measure = () => {
        setWidths((prev) => {
          const next = { ...prev };
          (Object.keys(innerRefs.current) as Phase[]).forEach((k) => {
            const w = innerRefs.current[k]?.offsetWidth;
            if (w) next[k] = w;
          });
          return (Object.keys(next) as Phase[]).every((k) => next[k] === prev[k]) ? prev : next;
        });
      };
      measure();
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
      (Object.values(innerRefs.current) as (HTMLDivElement | null)[]).forEach((el) => el && ro?.observe(el));
      const raf = requestAnimationFrame(() => setReady(true));
      return () => {
        ro?.disconnect();
        cancelAnimationFrame(raf);
      };
    }, []);

    // ---------- microphone and level loop ----------

    const releaseStream = () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      analyserRef.current = null;
      const ctx = ctxRef.current;
      ctxRef.current = null;
      if (ctx) ctx.close().catch(() => {});
    };

    const stopLoop = () => {
      cancelAnimationFrame(loop.current.raf);
      loop.current.raf = 0;
      glowRef.current?.style.setProperty("--vn-level", "0");
    };

    const startLoop = () => {
      const L = loop.current;
      cancelAnimationFrame(L.raf);
      L.t0 = performance.now();
      L.level = 0;
      L.frame = 0;
      L.history = Array(BARS).fill(0.12);
      L.samples = [];
      let buf: Uint8Array<ArrayBuffer> | null = null;

      const tick = (now: number) => {
        const t = (now - L.t0) / 1000;
        const an = analyserRef.current;
        let raw: number;
        if (an) {
          buf = buf && buf.length === an.fftSize ? buf : new Uint8Array(an.fftSize);
          an.getByteTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = (buf[i] - 128) / 128;
            sum += v * v;
          }
          raw = clamp(Math.sqrt(sum / buf.length) * 5);
        } else {
          raw = syntheticLevel(t);
        }
        L.level = L.level * 0.6 + raw * 0.4;

        const glow = glowRef.current;
        if (glow) {
          glow.style.setProperty("--vn-level", L.level.toFixed(3));
          glow.style.setProperty("--vn-shift", `${(t * 70) % 420}px`);
        }

        L.frame++;
        if (L.frame % 3 === 0) {
          L.history = [...L.history.slice(1), Math.max(0.12, L.level)];
          L.samples.push(L.level);
          setLevels(L.history);
          setSeconds(Math.floor(t));
          if (t >= cb.current.maxDuration) {
            finish();
            return;
          }
        }
        L.raf = requestAnimationFrame(tick);
      };
      L.raf = requestAnimationFrame(tick);
    };

    const acquireMic = async (session: number) => {
      if (!cb.current.enableMic || typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
        const recording = phaseRef.current === "holding" || phaseRef.current === "locked";
        if (session !== sessionRef.current || !recording) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        try {
          const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new Ctx();
          if (ctx.state === "suspended") await ctx.resume();
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 512;
          analyser.smoothingTimeConstant = 0.6;
          ctx.createMediaStreamSource(stream).connect(analyser);
          analyserRef.current = analyser;
          ctxRef.current = ctx;
        } catch {}
        const mime = getSupportedMimeType();
        const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        recorderRef.current = recorder;
        recorder.start(100);
      } catch {
        analyserRef.current = null; // permission denied: the simulated waveform keeps the UI working
      }
    };

    // ---------- record lifecycle ----------

    const begin = (mode: "holding" | "locked") => {
      if (phaseRef.current !== "idle") return;
      const session = ++sessionRef.current;
      chunksRef.current = [];
      setSeconds(0);
      setCanceling(false);
      cancelingRef.current = false;
      setDrag({ dx: 0, dy: 0 });
      go(mode);
      startLoop();
      cb.current.onRecordStart?.();
      void acquireMic(session);
    };

    const abort = () => {
      stopLoop();
      sessionRef.current++;
      const rec = recorderRef.current;
      recorderRef.current = null;
      if (rec) {
        rec.ondataavailable = null;
        rec.onstop = null;
        if (rec.state !== "inactive") rec.stop();
      }
      releaseStream();
      chunksRef.current = [];
      setCanceling(false);
      cancelingRef.current = false;
      setDrag({ dx: 0, dy: 0 });
      go("idle");
      cb.current.onCancel?.();
    };

    const finish = () => {
      if (phaseRef.current !== "holding" && phaseRef.current !== "locked") return;
      const elapsed = (performance.now() - loop.current.t0) / 1000;
      stopLoop();
      if (elapsed < cb.current.minDuration) {
        abort();
        return;
      }
      const shape = bucket(loop.current.samples);
      barsRef.current = shape;
      setBars(shape);
      durationRef.current = elapsed;
      setDuration(elapsed);
      progressRef.current = 0;
      setProgress(0);
      setPlaying(false);
      setCanceling(false);
      setDrag({ dx: 0, dy: 0 });
      go("recorded");

      const rec = recorderRef.current;
      recorderRef.current = null;
      if (rec && rec.state !== "inactive") {
        rec.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" });
          const url = URL.createObjectURL(blob);
          if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
          audioUrlRef.current = url;
          audioRef.current = null;
          releaseStream();
          cb.current.onRecordComplete?.({ blob, url, duration: elapsed });
        };
        rec.stop();
      } else {
        releaseStream();
        cb.current.onRecordComplete?.({ blob: null, url: null, duration: elapsed });
      }
    };

    // ---------- playback ----------

    const stopPlayLoop = () => {
      cancelAnimationFrame(play.current.raf);
      play.current.raf = 0;
    };

    const blip = (height: number) => {
      try {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = (blipCtxRef.current ??= new Ctx());
        if (ctx.state === "suspended") void ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 220 + height * 320;
        gain.gain.setValueAtTime(0.035, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } catch {}
    };

    const endPlayback = () => {
      stopPlayLoop();
      setPlaying(false);
      progressRef.current = 1;
      setProgress(1);
      window.clearTimeout(play.current.resetTimer);
      play.current.resetTimer = window.setTimeout(() => {
        progressRef.current = 0;
        setProgress(0);
      }, 420);
    };

    const playLoop = () => {
      const P = play.current;
      const tick = () => {
        const dur = Math.max(0.1, durationRef.current);
        let p: number;
        if (P.mode === "audio" && audioRef.current) {
          const a = audioRef.current;
          p = a.currentTime / dur;
          if (a.ended || p >= 1) return endPlayback();
        } else {
          p = P.from + (performance.now() - P.t0) / 1000 / dur;
          if (p >= 1) return endPlayback();
          const idx = Math.floor(p * BARS);
          if (idx !== P.lastBar) {
            P.lastBar = idx;
            blip(barsRef.current[idx] ?? 0.4);
          }
        }
        progressRef.current = clamp(p);
        setProgress(clamp(p));
        P.raf = requestAnimationFrame(tick);
      };
      P.raf = requestAnimationFrame(tick);
    };

    const startSim = (from: number) => {
      const P = play.current;
      P.mode = "sim";
      P.from = from;
      P.t0 = performance.now();
      P.lastBar = -1;
    };

    const togglePlayback = () => {
      const P = play.current;
      if (playing) {
        audioRef.current?.pause();
        stopPlayLoop();
        setPlaying(false);
        return;
      }
      window.clearTimeout(P.resetTimer);
      const from = progressRef.current >= 0.995 ? 0 : progressRef.current;
      progressRef.current = from;
      setProgress(from);
      setPlaying(true);
      const url = audioUrlRef.current;
      if (url) {
        const a = (audioRef.current ??= new Audio(url));
        a.currentTime = from * durationRef.current;
        P.mode = "audio";
        a.play().catch(() => {
          startSim(from); // autoplay blocked or undecodable: keep the note playable
        });
      } else {
        startSim(from);
      }
      playLoop();
    };

    const seek = (p: number) => {
      const v = clamp(p);
      progressRef.current = v;
      setProgress(v);
      if (audioRef.current) audioRef.current.currentTime = v * durationRef.current;
      play.current.from = v;
      play.current.t0 = performance.now();
      play.current.lastBar = Math.floor(v * BARS);
    };

    const discard = () => {
      stopPlayLoop();
      window.clearTimeout(play.current.resetTimer);
      audioRef.current?.pause();
      audioRef.current = null;
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
      sessionRef.current++;
      setPlaying(false);
      progressRef.current = 0;
      setProgress(0);
      go("idle");
      cb.current.onCancel?.();
    };

    // ---------- gestures ----------

    const detach = () => {
      const w = winRef.current;
      if (!w) return;
      window.removeEventListener("pointermove", w.move);
      window.removeEventListener("pointerup", w.up);
      window.removeEventListener("pointercancel", w.up);
      winRef.current = null;
    };

    const onPointerDown = (e: React.PointerEvent) => {
      if (e.button !== 0 || phaseRef.current !== "idle") return;
      keyboardRef.current = false;
      originRef.current = { x: e.clientX, y: e.clientY };
      begin("holding");

      const move = (ev: PointerEvent) => {
        if (phaseRef.current !== "holding") return;
        const dx = Math.min(0, ev.clientX - originRef.current.x);
        const dy = Math.min(0, ev.clientY - originRef.current.y);
        const cancelNow = dx < -CANCEL_DX;
        cancelingRef.current = cancelNow;
        setCanceling(cancelNow);
        if (cb.current.lockable && !cancelNow && -dy >= LOCK_DY) {
          detach();
          setDrag({ dx: 0, dy: 0 });
          go("locked");
          return;
        }
        setDrag({ dx, dy });
      };
      const up = (ev: PointerEvent) => {
        detach();
        if (phaseRef.current !== "holding") return;
        if (ev.type === "pointercancel" || cancelingRef.current) abort();
        else finish();
      };
      winRef.current = { move, up };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };

    const onIdleKeyDown = (e: React.KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
        e.preventDefault();
        keyboardRef.current = true;
        begin("locked"); // holding a key is not practical: keyboard users record hands-free
      }
    };

    const onRootKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Escape" && (phaseRef.current === "holding" || phaseRef.current === "locked")) {
        e.preventDefault();
        detach();
        abort();
      }
    };

    // Focus follows the state change for keyboard users.
    useEffect(() => {
      if (!keyboardRef.current) return;
      const target = phase === "locked" ? "locked" : phase === "recorded" ? "recorded" : phase === "idle" ? "idle" : null;
      if (!target) return;
      const id = window.setTimeout(() => buttons.current[target]?.focus(), 180);
      return () => window.clearTimeout(id);
    }, [phase]);

    // Simulated recording for a static `initialState="recording"` preview.
    useEffect(() => {
      if (initialState === "recording" && phaseRef.current === "holding") startLoop();
      return () => stopLoop();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Release everything on unmount.
    useEffect(
      () => () => {
        detach();
        stopLoop();
        stopPlayLoop();
        window.clearTimeout(play.current.resetTimer);
        audioRef.current?.pause();
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        const rec = recorderRef.current;
        if (rec) {
          rec.ondataavailable = null;
          rec.onstop = null;
          if (rec.state !== "inactive") rec.stop();
        }
        releaseStream();
        blipCtxRef.current?.close().catch(() => {});
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [],
    );

    // ---------- render ----------

    const themeStyle = useMemo(
      () => (themeColor ? ({ "--vn-accent": themeColor } as React.CSSProperties) : undefined),
      [themeColor],
    );
    // The accent is used only where it reads against the pill's real surface in the current mode
    // (a white accent on the white card, or a dark one on the dark pill, is ignored).
    const shellRef = useRef<HTMLDivElement>(null);
    const [accentLum, setAccentLum] = useState<number | null>(null);
    const [accentVisible, setAccentVisible] = useState(false);
    useEffect(() => {
      if (!themeColor) {
        setAccentVisible(false);
        return;
      }
      const check = () => {
        const lum = luminance(themeColor);
        const shell = shellRef.current ? luminance(getComputedStyle(shellRef.current).backgroundColor) : null;
        setAccentLum(lum);
        setAccentVisible(lum !== null && (shell === null || Math.abs(lum - shell) > 0.3));
      };
      check();
      const mo = new MutationObserver(check);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class", "style"] });
      return () => mo.disconnect();
    }, [themeColor, variant]);
    const accentFill =
      themeColor && accentVisible
        ? ({ backgroundColor: "var(--vn-accent)", color: (accentLum ?? 0) > 0.6 ? "#18181b" : "#fff" } as React.CSSProperties)
        : undefined;
    const holding = phase === "holding";
    const recording = holding || phase === "locked";
    const lockProgress = holding ? clamp(-drag.dy / LOCK_DY) : 0;
    const shown = playing || progress > 0 ? progress * duration : duration;
    const activeBar = Math.min(BARS - 1, Math.floor(progress * BARS));
    const barTone = canceling ? "bg-destructive" : S.bar;

    const well = cn(
      "grid shrink-0 place-items-center rounded-full transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
      S.well,
      focusRing,
    );
    const dot = (
      <span className="relative inline-flex size-2.5">
        <span
          style={accentVisible ? { backgroundColor: "var(--vn-accent)" } : undefined}
          className="absolute inset-0 animate-ping rounded-full bg-destructive opacity-60 motion-reduce:animate-none"
        />
        <span style={accentVisible ? { backgroundColor: "var(--vn-accent)" } : undefined} className="relative size-2.5 rounded-full bg-destructive" />
      </span>
    );
    const timer = (
      <span className="min-w-[2.5ch] text-base font-medium tabular-nums">{formatDuration(seconds)}</span>
    );
    const liveBars = (
      <span className="flex h-7 items-center gap-[3px]" aria-hidden>
        {levels.map((l, i) => (
          <span
            key={i}
            style={{ transform: `scaleY(${Math.max(0.14, l)})` }}
            className={cn("h-7 w-[3px] rounded-full transition-[transform,background-color] duration-100 ease-out", barTone)}
          />
        ))}
      </span>
    );

    const status =
      phase === "holding"
        ? "Recording"
        : phase === "locked"
          ? "Recording locked. Press stop to finish."
          : phase === "recorded"
            ? `Recorded ${formatDuration(duration)}`
            : "";

    return (
      <div
        ref={ref}
        style={themeStyle}
        onKeyDown={onRootKeyDown}
        className={cn("relative inline-flex select-none flex-col items-center font-sans", className)}
      >
        <span className="sr-only" role="status" aria-live="polite">
          {status}
        </span>

        <div
          className="relative isolate"
          style={{
            transform: `translate(${drag.dx * 0.5}px, ${drag.dy * 0.2}px)`,
            transition: holding ? "none" : `transform 500ms ${SOFT}`,
          }}
        >
          {/* Aurora glow: reacts to the real mic level, written straight to CSS variables */}
          {variant === "aurora" && (
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute -inset-x-3 -inset-y-2 -z-10 transition-opacity duration-700 motion-reduce:transition-none",
                recording ? "opacity-100" : "opacity-0",
              )}
            >
              <div
                ref={glowRef}
                className="size-full rounded-full blur-2xl"
                style={{
                  backgroundImage: AURORA_GRADIENT,
                  backgroundSize: "420px 100%",
                  backgroundRepeat: "repeat-x",
                  backgroundPositionX: "var(--vn-shift, 0px)",
                  opacity: "calc(0.4 + var(--vn-level, 0) * 0.6)",
                  transform: "scale(calc(1 + var(--vn-level, 0) * 0.1))",
                }}
              />
            </div>
          )}

          {/* Lock chip, rises as you slide up */}
          {lockable && (
            <div
              aria-hidden
              style={{
                transform: `translate(-50%, ${-lockProgress * 14}px) scale(${1 + lockProgress * 0.1})`,
                transitionDelay: holding ? "120ms" : "0ms",
              }}
              className={cn(
                "pointer-events-none absolute bottom-full left-1/2 mb-3 flex w-9 flex-col items-center gap-1 rounded-full bg-card py-2.5 text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-[opacity,filter] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                holding ? "opacity-100 [filter:none]" : "opacity-0 [filter:blur(8px)]",
              )}
            >
              <LockIcon animated={false} className={cn("size-4 transition-colors duration-300", lockProgress > 0.6 ? "text-primary" : "text-muted-foreground")} />
              <ArrowUpIcon animated={false} className="size-3.5 text-muted-foreground" style={{ opacity: 1 - lockProgress }} />
            </div>
          )}

          {/* The one shape that morphs */}
          <div
            ref={shellRef}
            style={{ width: widths[phase] }}
            className={cn(
              "relative h-14 overflow-hidden rounded-full ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              ready ? "transition-[width,box-shadow,transform] duration-700" : "transition-none",
              S.shell,
              recording && S.raised,
              holding ? "scale-[1.04]" : "scale-100",
            )}
          >
            {/* IDLE */}
            <Layer on={phase === "idle"} innerRef={(el) => void (innerRefs.current.idle = el)}>
              <button
                ref={(el) => void (buttons.current.idle = el)}
                type="button"
                aria-label={`${holdLabel}. Press and hold, or press Enter to record hands-free.`}
                onPointerDown={onPointerDown}
                onKeyDown={onIdleKeyDown}
                onContextMenu={(e) => e.preventDefault()}
                className={cn("group flex touch-none items-center gap-3 rounded-full p-2 pr-6 transition-transform duration-200 active:scale-[0.98]", focusRing)}
              >
                <Cell i={0}>
                  <span className={cn("grid size-10 place-items-center rounded-full transition-colors duration-500", S.well)}>
                    <MicIcon className="size-5" />
                  </span>
                </Cell>
                <Cell i={1}>
                  <span className="text-base font-medium tracking-tight">{holdLabel}</span>
                </Cell>
              </button>
            </Layer>

            {/* HOLDING */}
            <Layer on={phase === "holding"} innerRef={(el) => void (innerRefs.current.holding = el)}>
              <div className="flex items-center gap-3 px-6">
                <Cell i={0}>{dot}</Cell>
                <Cell i={1}>{timer}</Cell>
                <Cell i={2}>{liveBars}</Cell>
              </div>
            </Layer>

            {/* LOCKED (hands-free) */}
            <Layer on={phase === "locked"} innerRef={(el) => void (innerRefs.current.locked = el)}>
              <div className="flex items-center gap-3 p-2 pl-2 pr-2">
                <Cell i={0}>
                  <button
                    type="button"
                    onClick={abort}
                    aria-label="Cancel recording"
                    className={cn(well, "size-10")}
                  >
                    <Trash2Icon className="size-[18px]" />
                  </button>
                </Cell>
                <Cell i={1} className="gap-2.5">
                  {dot}
                  {timer}
                </Cell>
                <Cell i={2}>{liveBars}</Cell>
                <Cell i={3}>
                  <button
                    ref={(el) => void (buttons.current.locked = el)}
                    type="button"
                    onClick={finish}
                    aria-label="Stop and keep recording"
                    style={accentFill}
                    className={cn(
                      "grid size-10 place-items-center rounded-full transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]",
                      S.primary,
                      focusRing,
                    )}
                  >
                    <SquareIcon className="size-4 fill-current" />
                  </button>
                </Cell>
              </div>
            </Layer>

            {/* RECORDED */}
            <Layer on={phase === "recorded"} innerRef={(el) => void (innerRefs.current.recorded = el)}>
              <div className="flex items-center gap-3 p-2 pr-2">
                <Cell i={0}>
                  <button
                    ref={(el) => void (buttons.current.recorded = el)}
                    type="button"
                    onClick={togglePlayback}
                    aria-label={playing ? "Pause voice note" : "Play voice note"}
                    style={accentFill}
                    className={cn(
                      "relative grid size-10 place-items-center rounded-full transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]",
                      S.primary,
                      focusRing,
                    )}
                  >
                    <PlayIcon
                      animated={false}
                      className={cn(
                        "absolute size-4 translate-x-px fill-current transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        playing ? "scale-50 opacity-0 [filter:blur(4px)]" : "scale-100 opacity-100 [filter:none]",
                      )}
                    />
                    <PauseIcon
                      animated={false}
                      className={cn(
                        "absolute size-4 fill-current transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        playing ? "scale-100 opacity-100 [filter:none]" : "scale-50 opacity-0 [filter:blur(4px)]",
                      )}
                    />
                  </button>
                </Cell>
                <Cell i={1}>
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Seek voice note"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration)}
                    aria-valuenow={Math.round(progress * duration)}
                    aria-valuetext={`${formatDuration(progress * duration)} of ${formatDuration(duration)}`}
                    onPointerDown={(e) => {
                      const el = e.currentTarget;
                      const at = (x: number) => {
                        const r = el.getBoundingClientRect();
                        seek((x - r.left) / r.width);
                      };
                      el.setPointerCapture(e.pointerId);
                      at(e.clientX);
                      const mv = (ev: PointerEvent) => at(ev.clientX);
                      const end = () => {
                        el.removeEventListener("pointermove", mv);
                        el.removeEventListener("pointerup", end);
                        el.removeEventListener("pointercancel", end);
                      };
                      el.addEventListener("pointermove", mv);
                      el.addEventListener("pointerup", end);
                      el.addEventListener("pointercancel", end);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") seek(progressRef.current + 0.05);
                      else if (e.key === "ArrowLeft") seek(progressRef.current - 0.05);
                      else return;
                      e.preventDefault();
                    }}
                    className={cn("flex h-9 cursor-pointer touch-none items-center gap-[3px] rounded-full px-1", focusRing)}
                  >
                    {bars.map((b, i) => {
                      const played = (i + 0.5) / BARS <= progress;
                      return (
                        <span
                          key={i}
                          style={{
                            height: `${Math.max(14, b * 100)}%`,
                            ...(played && accentVisible ? { backgroundColor: "var(--vn-accent)" } : null),
                            transform: playing && i === activeBar ? "scaleY(1.2)" : undefined,
                          }}
                          className={cn(
                            "pointer-events-none h-full w-[3px] rounded-full transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            played ? S.bar : S.barOff,
                          )}
                        />
                      );
                    })}
                  </div>
                </Cell>
                <Cell i={2}>
                  <span className={cn("min-w-[2.75rem] text-sm font-medium tabular-nums", S.muted)}>
                    {formatDuration(shown)}
                  </span>
                </Cell>
                <Cell i={3}>
                  <button
                    type="button"
                    onClick={discard}
                    aria-label="Discard voice note"
                    className={cn(well, "size-8")}
                  >
                    <XIcon className="size-4" />
                  </button>
                </Cell>
              </div>
            </Layer>
          </div>

          {/* Hint, blurs in under the pill while holding */}
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute left-1/2 top-full mt-3 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap text-sm font-medium transition-[opacity,filter,color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              holding ? "opacity-100 [filter:none]" : "opacity-0 [filter:blur(6px)]",
              canceling ? "text-destructive" : "text-muted-foreground",
            )}
          >
            <ChevronLeftIcon animated={false} className="size-4" />
            {canceling ? "Release to cancel" : slideCancelLabel}
          </div>
        </div>
      </div>
    );
  },
);

VoiceNote.displayName = "VoiceNote";

export default VoiceNote;
