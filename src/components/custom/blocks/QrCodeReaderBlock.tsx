"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useBlurReveal, useSwapBlur } from "@/lib/animate";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CircleAlertIcon,
  CopyIcon,
  RotateCcwIcon,
  UploadIcon,
} from "@/components/custom/ui/animated-icons";

export interface QrCodeReaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Called with the decoded text after a successful read. */
  onRead?: (data: string) => void;
}

const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const RAISED = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const MAX_SIDE = 800;

const isUrl = (s: string) => /^https?:\/\/\S+$/i.test(s.trim());

export function QrCodeReader({ onRead, className, ...props }: QrCodeReaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sweepRef = useRef<HTMLSpanElement>(null);
  // The handler can change between renders; read the latest one when a decode ends.
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  const stage = !preview ? "idle" : result ? "result" : error ? "error" : "reading";
  useBlurReveal(rootRef);
  useSwapBlur(rootRef, stage, 0, 1.4);

  // Free the image URL when it is replaced and on unmount.
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const processFile = useCallback((file: File | undefined | null) => {
    if (!file || !file.type.startsWith("image/")) {
      setError("That file is not an image. Choose a PNG, JPG or WebP.");
      setResult(null);
      setPreview(null);
      return;
    }
    setError(null);
    setResult(null);
    const url = URL.createObjectURL(file);
    setPreview(url);

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d", { willReadFrequently: true });
      if (!canvas || !ctx) return;
      // Large photos decode no better and cost time, so scale them down first.
      const ratio = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
      const w = Math.round(img.width * ratio);
      const h = Math.round(img.height * ratio);
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);
      const code = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "attemptBoth" });
      if (code?.data) {
        setResult(code.data);
        onReadRef.current?.(code.data);
      } else {
        setError("No QR code found. Try a sharper image, or crop closer to the code.");
      }
    };
    img.onerror = () => setError("That image could not be opened.");
    img.src = url;
  }, []);

  // One soft line passes over the image when a code is found.
  useEffect(() => {
    const el = sweepRef.current;
    if (!result || !el || prefersReducedMotion()) return;
    const a = el.animate(
      [
        { top: "0%", opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { opacity: 1, offset: 0.8 },
        { top: "100%", opacity: 0 },
      ],
      { duration: 1100, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    return () => a.cancel();
  }, [result]);

  const reset = () => {
    setResult(null);
    setError(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: nothing to confirm */
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(e.type !== "dragleave");
  };

  return (
    <div
      ref={rootRef}
      data-reveal-root
      onPaste={(e) => {
        const file = Array.from(e.clipboardData.files).find((f) => f.type.startsWith("image/"));
        if (file) {
          e.preventDefault();
          processFile(file);
        }
      }}
      className={cn(
        "mx-auto flex w-full max-w-md flex-col gap-3 rounded-[1.75rem] bg-card p-3 text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:p-4",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        className
      )}
      {...props}
    >
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        tabIndex={-1}
        aria-label="Upload a QR code image"
        className="sr-only"
        onChange={(e) => processFile(e.target.files?.[0])}
      />

      {stage === "idle" ? (
        <button
          type="button"
          data-reveal
          onClick={() => inputRef.current?.click()}
          onDragEnter={onDrag}
          onDragOver={onDrag}
          onDragLeave={onDrag}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            processFile(e.dataTransfer.files[0]);
          }}
          className={cn(
            "group flex min-h-56 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-[1.25rem] px-6 py-8 text-center transition-[background-color,box-shadow] duration-500 sm:min-h-64",
            SOFT,
            FOCUS,
            dragActive
              ? "bg-primary/5 ring-2 ring-primary/25"
              : cn(WELL, "hover:bg-[#EFEFED] dark:hover:bg-background/70")
          )}
        >
          <span
            data-swap
            className={cn(
              "flex size-12 items-center justify-center rounded-full bg-card text-foreground transition-transform duration-500 group-hover:-translate-y-0.5",
              RAISED,
              SOFT
            )}
          >
            <UploadIcon className="size-5" />
          </span>
          <span data-swap className="text-sm font-medium">
            {dragActive ? "Drop to scan" : "Drop, browse or paste an image"}
          </span>
          <span data-swap className="max-w-[16rem] text-xs leading-relaxed text-muted-foreground">
            The image is read in your browser. Nothing is uploaded.
          </span>
        </button>
      ) : (
        <>
          <div
            data-swap
            className={cn("relative flex h-44 items-center justify-center overflow-hidden rounded-[1.25rem] p-3 sm:h-52", WELL)}
          >
            {preview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="The uploaded QR code" className="max-h-full max-w-full rounded-xl object-contain" />
            )}
            <span
              ref={sweepRef}
              aria-hidden
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-primary/40 opacity-0 shadow-[0_0_18px_4px_color-mix(in_oklab,var(--primary)_22%,transparent)]"
            />
          </div>

          {result && (
            <div data-swap className={cn("flex flex-col gap-3 rounded-[1.25rem] p-3", WELL)}>
              <div className="flex items-center gap-2 pl-1 text-xs text-muted-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
                  <span className="relative size-2 rounded-full bg-emerald-500" />
                </span>
                Code found
              </div>
              <p
                aria-live="polite"
                className="max-h-28 overflow-y-auto break-all rounded-[1.25rem] bg-card px-4 py-3 text-sm leading-relaxed"
              >
                {result}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copy}
                  className={cn(
                    "flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98]",
                    FOCUS
                  )}
                >
                  {copied ? <CheckIcon key="done" animateOnMount className="size-4" /> : <CopyIcon key="copy" className="size-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                {isUrl(result) && (
                  <a
                    href={result.trim()}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      "flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-card px-4 text-sm font-medium transition-transform duration-500 hover:-translate-y-px active:scale-[0.98]",
                      RAISED,
                      FOCUS
                    )}
                  >
                    Open
                    <ArrowUpRightIcon className="size-4" />
                  </a>
                )}
              </div>
            </div>
          )}

          {error && (
            <div
              data-swap
              role="alert"
              className={cn("flex items-start gap-2.5 rounded-[1.25rem] px-4 py-3 text-sm text-destructive", WELL)}
            >
              <CircleAlertIcon className="mt-0.5 size-4 shrink-0" />
              <p className="leading-snug">{error}</p>
            </div>
          )}

          <button
            type="button"
            data-swap
            onClick={reset}
            className={cn(
              "flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium text-muted-foreground transition-colors duration-500 hover:text-foreground active:scale-[0.98]",
              WELL,
              "hover:bg-[#EFEFED] dark:hover:bg-background/70",
              FOCUS
            )}
          >
            <RotateCcwIcon className="size-4" />
            Scan another image
          </button>
        </>
      )}
    </div>
  );
}

QrCodeReader.displayName = "QrCodeReader";
