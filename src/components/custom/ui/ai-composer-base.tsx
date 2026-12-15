"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// ==========================================
// SHARED TOKENS
// ==========================================
/** The one fixed gray: whatever sits inside a card (inputs, replies, chips, the sidebar). */
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

/** The paid tier a model belongs to; drives the badge, pill and flourish. */
export type ModelTier = "premium" | "pro";

/** One file in the composer's tray, before and after it is sent. */
export type ComposerAttachment = {
  id: string;
  name: string;
  size: number;
  type: string;
  /** Object URL or remote URL; images render as thumbnails when present. */
  previewUrl?: string;
};

export type UploadStatus = "uploading" | "done" | "error";

export type PendingAttachment = ComposerAttachment & {
  file: File;
  progress: number;
  status: UploadStatus;
};

export const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/** The shape of one effort level the slider needs. */
export type ComposerEffort = {
  id: string;
  label: string;
  description?: string;
  /** 1-4, how many bars the indicator lights. */
  level: number;
};

export type Theme = Record<string, string>;

/**
 * How the composer's own parts are drawn. "tray" (the default) lifts chips and the slider thumb
 * on the soft tray shadow; "outlined" is the workspace's flatter, bordered chip. Wrap a composer
 * in the provider to change it.
 */
export type ComposerLook = "tray" | "outlined";
export const ComposerLookContext = createContext<ComposerLook>("tray");

// ==========================================
// VOICE INPUT
// ==========================================
export type SpeechResultEvent = {
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
};

export type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((e: SpeechResultEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export const getSpeechRecognition = () => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

/**
 * Microphone for the composer. Opens the mic for a live level meter (driving
 * `barsRef` each frame), and runs the Web Speech API alongside it for the
 * transcript. Either half degrades on its own: no analyser → idle wave, no
 * recognition → the wave still shows so the user knows the button did something.
 */
export function useVoiceInput(
  onTranscript: (text: string) => void,
  getCurrentText: () => string,
) {
  const [isListening, setIsListening] = useState(false);
  const [hasLiveAudio, setHasLiveAudio] = useState(false);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const wantListening = useRef(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const baseTextRef = useRef("");

  const supportsDictation =
    typeof window !== "undefined" && getSpeechRecognition() !== null;

  const stop = useCallback(() => {
    wantListening.current = false;
    setIsListening(false);
    setHasLiveAudio(false);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
  }, []);

  const start = useCallback(async () => {
    wantListening.current = true;
    setIsListening(true);
    baseTextRef.current = getCurrentText();

    // 1. Transcript
    const SR = getSpeechRecognition();
    if (SR) {
      const rec = new SR();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang =
        typeof navigator !== "undefined" ? navigator.language : "en-US";
      rec.onresult = (e) => {
        let finalText = "";
        let interim = "";
        for (let i = 0; i < e.results.length; i++) {
          const res = e.results[i];
          if (res.isFinal) finalText += res[0].transcript;
          else interim += res[0].transcript;
        }
        const base = baseTextRef.current;
        const joiner = base && !/\s$/.test(base) ? " " : "";
        onTranscript(`${base}${joiner}${finalText}${interim}`.trimStart());
      };
      // Chrome ends the session after a pause; keep going until the user stops.
      rec.onend = () => {
        if (wantListening.current && recognitionRef.current === rec) {
          try {
            rec.start();
          } catch {
            /* already restarting */
          }
        }
      };
      rec.onerror = () => {};
      recognitionRef.current = rec;
      try {
        rec.start();
      } catch {
        recognitionRef.current = null;
      }
    }

    // 2. Level meter
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!wantListening.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.75;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      streamRef.current = stream;
      audioCtxRef.current = ctx;
      setHasLiveAudio(true);

      const draw = () => {
        analyser.getByteFrequencyData(data);
        const bars = barsRef.current;
        const n = bars.length;
        for (let i = 0; i < n; i++) {
          const bar = bars[i];
          if (!bar) continue;
          // Mirror around the centre so the wave is symmetrical like a voice meter.
          const dist = Math.abs(i - (n - 1) / 2) / ((n - 1) / 2);
          const bin = Math.floor(dist * (data.length - 1));
          const v = data[bin] / 255;
          bar.style.transform = `scaleY(${(0.15 + v * 0.85).toFixed(3)})`;
        }
        rafRef.current = requestAnimationFrame(draw);
      };
      draw();
    } catch {
      // Mic denied or unavailable — the idle wave stands in.
      setHasLiveAudio(false);
    }
  }, [getCurrentText, onTranscript]);

  const toggle = useCallback(() => {
    if (wantListening.current) stop();
    else void start();
  }, [start, stop]);

  useEffect(() => stop, [stop]);

  return {
    isListening,
    hasLiveAudio,
    supportsDictation,
    barsRef,
    toggle,
    stop,
  };
}

