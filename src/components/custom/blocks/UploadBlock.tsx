"use client";

import { cn } from "@/lib/utils";
import {
  CheckIcon,
  FileTextIcon,
  ImageIcon,
  RotateCwIcon,
  TriangleAlertIcon,
  UploadIcon,
  VideoIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { prefersReducedMotion, useBlurReveal, useSwapBlur } from "@/lib/animate";
import React, { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { formatBytes, formatTimeLeft } from "./upload-format";

export { formatBytes, formatTimeLeft };

// ==========================================
// TYPES
// ==========================================
export type UploadStatus =
  | "idle"
  | "uploading"
  | "paused"
  | "error"
  | "success"
  | (string & {});

export interface FileUploadState {
  id: string;
  file: File;
  progress: number;
  status: UploadStatus;
  timeLeft?: number; // in seconds
  errorMessage?: string;
  previewUrl?: string;
}

const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SURFACE =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SETTLE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const TYPE_ICON = (type: string) =>
  type.startsWith("image/") ? ImageIcon : type.startsWith("video/") ? VideoIcon : FileTextIcon;

// ==========================================
// DROPZONE
// ==========================================
export interface DropzoneProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrop"> {
  /** Called with the dropped or picked files. Nothing is uploaded for you. */
  onFilesDrop: (files: File[]) => void;
  /** `tray` is a card with fanned file chips, `inline` a one-line row, `photo` a single image with a preview. */
  variant?: "tray" | "inline" | "photo";
  /** The limit shown in the helper text, in megabytes. It is not enforced. */
  maxSize?: number;
  /** A native `accept` string such as `"image/*,application/pdf"`. */
  accept?: string;
  /** Allow more than one file. Default true, except for `photo`. */
  multiple?: boolean;
  /** Replaces the heading. */
  heading?: string;
  /** Replaces the helper line. */
  hint?: string;
  /** Called when the photo preview is removed. */
  onClear?: () => void;
  /** Your uploads, with progress. Under `tray` and `inline` they list below the card as `UploadItem` rows; leave it out for a plain list of picked files. */
  items?: FileUploadState[];
  /** Retry a failed row in `items`. */
  onItemRetry?: (id: string) => void;
  /** A row in `items` was removed, after its exit. */
  onItemRemove?: (id: string) => void;
  /** Show the picked files under the `tray` and `inline` variants. Turn off when you render your own list. Default true. */
  showFiles?: boolean;
  /** Called when a file is removed from the list under the `tray` and `inline` variants. */
  onFileRemove?: (file: File) => void;
}

/** The drop, drag-counter and file-picker plumbing every variant shares. */
function useDropTarget(onFiles: (files: File[]) => void, multiple: boolean) {
  const input = useRef<HTMLInputElement>(null);
  const counter = useRef(0);
  const [dragging, setDragging] = useState(false);

  const take = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const files = Array.from(list);
    onFiles(multiple ? files : files.slice(0, 1));
  };

  const handlers = {
    onDragEnter: (e: React.DragEvent) => {
      e.preventDefault();
      counter.current += 1;
      if (e.dataTransfer.items?.length) setDragging(true);
    },
    onDragLeave: (e: React.DragEvent) => {
      e.preventDefault();
      counter.current -= 1;
      if (counter.current <= 0) {
        counter.current = 0;
        setDragging(false);
      }
    },
    onDragOver: (e: React.DragEvent) => e.preventDefault(),
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      counter.current = 0;
      setDragging(false);
      take(e.dataTransfer.files);
    },
  };

  const open = useCallback(() => input.current?.click(), []);
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    take(e.target.files);
    e.target.value = ""; // so the same file can be picked again
  };

  return { input, dragging, handlers, open, onChange };
}

const rowKey = (e: React.KeyboardEvent, open: () => void) => {
  if (e.target !== e.currentTarget) return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    open();
  }
};

export const Dropzone = forwardRef<HTMLDivElement, DropzoneProps>(
  (
    {
      onFilesDrop,
      variant = "tray",
      maxSize = 50,
      accept,
      multiple,
      heading,
      hint,
      onClear,
      onFileRemove,
      showFiles = true,
      items,
      onItemRetry,
      onItemRemove,
      className,
      ...props
    },
    ref,
  ) => {
    const single = variant === "photo";
    const multi = multiple ?? !single;
    const root = useRef<HTMLDivElement>(null);
    const title = useRef<HTMLSpanElement>(null);
    const [photo, setPhoto] = useState<{ url: string; name: string } | null>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);

    // The photo variant previews the file it was given.
    // The tray and inline variants list what they were given, so a pick is never silent.
    const [picked, setPicked] = useState<PickedFile[]>([]);
    const urls = useRef(new Set<string>());
    const track = (file: File) => {
      if (!file.type.startsWith("image/")) return undefined;
      const url = URL.createObjectURL(file);
      urls.current.add(url);
      return url;
    };
    const release = (url?: string) => {
      if (!url) return;
      URL.revokeObjectURL(url);
      urls.current.delete(url);
    };
    useEffect(() => {
      const held = urls.current;
      return () => held.forEach((url) => URL.revokeObjectURL(url));
    }, []);

    const files = (list: File[]) => {
      if (single && list[0]) setPhoto({ url: URL.createObjectURL(list[0]), name: list[0].name });
      if (!single && showFiles && !items) {
        const rows = list.map((file) => ({ id: Math.random().toString(36).slice(2), file, url: track(file) }));
        setPicked((prev) => {
          if (!multi) prev.forEach((row) => release(row.url));
          return multi ? [...rows, ...prev] : rows;
        });
      }
      onFilesDrop(list);
    };
    const { input, dragging, handlers, open, onChange } = useDropTarget(files, multi);

    useBlurReveal(root);
    const label = dragging ? "Release to upload" : (heading ?? (single ? "Add a cover image" : "Drop your files here"));
    useSwapBlur(title, label, 0, 1.6);

    // The preview owns an object URL; free it when it changes or goes.
    useEffect(() => () => {
      if (photo) URL.revokeObjectURL(photo.url);
    }, [photo]);

    const helper = hint ?? `Up to ${maxSize} MB`;

    const drop = (id: string) => {
      const row = picked.find((r) => r.id === id);
      if (!row) return;
      release(row.url);
      setPicked((prev) => prev.filter((r) => r.id !== id));
      onFileRemove?.(row.file);
    };
    const withList = (card: React.ReactNode) => (
      <>
        {card}
        {items && items.length > 0 && (
          <div role="list" aria-label="Uploads" className="mt-3 w-full">
            {items.map((item) => (
              <UploadItem key={item.id} item={item} onRetry={onItemRetry} onRemove={onItemRemove} />
            ))}
          </div>
        )}
        {!items && showFiles && picked.length > 0 && (
          <div role="list" aria-label="Selected files" className="w-full">
            {picked.map((row) => (
              <FileRow key={row.id} row={row} onRemove={drop} />
            ))}
          </div>
        )}
      </>
    );

    const picker = (
      <input
        ref={input}
        type="file"
        multiple={multiple ?? !single}
        accept={accept}
        onChange={onChange}
        className="hidden"
        tabIndex={-1}
        aria-hidden
      />
    );

    const interactive = {
      role: "button" as const,
      tabIndex: 0,
      "aria-label": heading ?? "Upload files",
      onClick: open,
      onKeyDown: (e: React.KeyboardEvent) => rowKey(e, open),
    };

    if (variant === "inline") {
      return withList(
        <div
          ref={root}
          data-reveal-root
          data-dragging={dragging || undefined}
          {...handlers}
          {...interactive}
          className={cn(
            "group flex w-full cursor-pointer items-center gap-4 p-3 pr-4 outline-none transition-colors duration-500",
            SETTLE_CLASS,
            TRAY,
            "data-[dragging]:bg-primary/5",
            FOCUS,
            className,
          )}
          {...props}
        >
          {picker}
          <span
            data-reveal
            className={cn(
              "grid size-12 shrink-0 place-items-center rounded-full text-foreground transition-colors duration-500 group-data-[dragging]:bg-primary group-data-[dragging]:text-primary-foreground",
              SETTLE_CLASS,
              WELL,
            )}
          >
            <UploadIcon className="size-5" />
          </span>
          <span data-reveal className="min-w-0 flex-1">
            <span ref={title} data-swap className="block truncate text-sm font-medium text-foreground">
              {dragging ? label : (heading ?? "Drop files or browse")}
            </span>
            <span className="block truncate text-xs text-muted-foreground">{helper}</span>
          </span>
          <span
            data-reveal
            className={cn(
              "hidden h-10 items-center rounded-full px-5 text-sm font-medium text-foreground transition-colors duration-500 sm:inline-flex",
              SETTLE_CLASS,
              WELL,
              "group-hover:bg-[#EFEFED] dark:group-hover:bg-background/70",
            )}
          >
            Browse
          </span>
        </div>,
      );
    }

    if (variant === "photo") {
      return (
        <div
          ref={root}
          data-reveal-root
          data-dragging={dragging || undefined}
          {...handlers}
          className={cn("group w-full p-3", TRAY, className)}
          {...props}
        >
          {picker}
          <div
            {...(!photo ? interactive : {})}
            className={cn(
              "relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-[1.25rem] text-center outline-none transition-colors duration-500",
              SETTLE_CLASS,
              WELL,
              !photo && "cursor-pointer data-[dragging]:bg-primary/10 group-data-[dragging]:bg-primary/10",
              FOCUS,
            )}
          >
            {photo ? (
              <PhotoPreview
                url={photo.url}
                name={photo.name}
                onReplace={open}
                onRemove={() => {
                  setPhoto(null);
                  onClear?.();
                }}
              />
            ) : (
              <>
                <span
                  data-reveal
                  className={cn(
                    "grid size-14 place-items-center rounded-full text-foreground transition-[transform,background-color,color] duration-700 group-hover:-translate-y-1 group-data-[dragging]:-translate-y-1.5 group-data-[dragging]:bg-primary group-data-[dragging]:text-primary-foreground",
                    SETTLE_CLASS,
                    SURFACE,
                  )}
                >
                  <ImageIcon className="size-6" />
                </span>
                <span ref={title} data-swap className="mt-4 text-sm font-medium text-foreground">
                  {label}
                </span>
                <span data-reveal className="mt-1 text-xs text-muted-foreground">
                  {helper}
                </span>
              </>
            )}
          </div>
        </div>
      );
    }

    // tray
    return withList(
      <div
        ref={root}
        data-reveal-root
        data-dragging={dragging || undefined}
        {...handlers}
        {...interactive}
        className={cn("group w-full cursor-pointer p-3 outline-none", TRAY, FOCUS, className)}
        {...props}
      >
        {picker}
        <div
          className={cn(
            "flex flex-col items-center rounded-[1.25rem] px-6 py-10 text-center transition-colors duration-500 group-data-[dragging]:bg-primary/10",
            SETTLE_CLASS,
            WELL,
          )}
        >
          <div data-reveal className="relative mb-6 h-20 w-32">
            {[
              { Icon: ImageIcon, pos: "-rotate-[10deg] -translate-x-9 translate-y-1 group-hover:-rotate-[14deg] group-hover:-translate-x-11 group-data-[dragging]:-rotate-[16deg] group-data-[dragging]:-translate-x-12 group-data-[dragging]:-translate-y-1" },
              { Icon: FileTextIcon, pos: "z-10 -translate-y-1 group-hover:-translate-y-3 group-data-[dragging]:-translate-y-5 group-data-[dragging]:scale-105" },
              { Icon: VideoIcon, pos: "rotate-[10deg] translate-x-9 translate-y-1 group-hover:rotate-[14deg] group-hover:translate-x-11 group-data-[dragging]:rotate-[16deg] group-data-[dragging]:translate-x-12 group-data-[dragging]:-translate-y-1" },
            ].map(({ Icon, pos }, i) => (
              <span
                key={i}
                className={cn(
                  "absolute left-1/2 top-0 -ml-8 grid h-20 w-16 place-items-center rounded-2xl bg-card text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_24px_-12px_rgba(0,0,0,0.25)] transition-[transform,color] duration-700 group-data-[dragging]:text-primary",
                  SETTLE_CLASS,
                  pos,
                )}
              >
                <Icon className="size-6" animated={false} />
              </span>
            ))}
          </div>
          <span ref={title} data-swap className="text-base font-semibold text-foreground">
            {label}
          </span>
          <span data-reveal className="mt-1 text-sm text-muted-foreground">
            {helper}
          </span>
          <span
            data-reveal
            className={cn(
              "mt-5 inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium text-foreground transition-shadow duration-500",
              SETTLE_CLASS,
              SURFACE,
              "group-hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
            )}
          >
            <UploadIcon className="size-4" />
            Browse files
          </span>
        </div>
      </div>,
    );
  },
);
Dropzone.displayName = "Dropzone";

interface PickedFile {
  id: string;
  file: File;
  url?: string;
}

const CELL_EASE = "cubic-bezier(0.215, 0.61, 0.355, 1)"; // power3.out

/** One picked file. The row grows open, then its parts blur in left to right; removing plays it back. */
function FileRow({ row, onRemove }: { row: PickedFile; onRemove: (id: string) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const { file, url } = row;
  const Icon = TYPE_ICON(file.type);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    el.animate(
      [
        { gridTemplateRows: "0fr", opacity: 0, filter: "blur(10px)" },
        { gridTemplateRows: "1fr", opacity: 1, filter: "blur(0px)" },
      ],
      { duration: 550, easing: SETTLE },
    );
    el.querySelectorAll<HTMLElement>("[data-cell]").forEach((cell, i) => {
      cell.animate(
        [
          { opacity: 0, transform: "translateX(-14px)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateX(0)", filter: "blur(0px)" },
        ],
        { duration: 450, delay: 120 + i * 55, easing: CELL_EASE, fill: "backwards" },
      );
    });
  }, []);

  const remove = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => onRemove(row.id), prefersReducedMotion() ? 0 : 420);
  };

  return (
    <div
      ref={root}
      role="listitem"
      className={cn(
        "grid w-full min-w-0 transition-[grid-template-rows,opacity,filter] duration-[420ms]",
        SETTLE_CLASS,
        leaving ? "grid-rows-[0fr] opacity-0 blur-[6px]" : "grid-rows-[1fr]",
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="p-1 pb-0 pt-3">
          <div className={cn("flex items-center gap-3.5 rounded-[1.25rem] p-3", SURFACE)}>
            <span
              data-cell
              className={cn("relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl text-muted-foreground", WELL)}
            >
              {url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={url} alt="" className="size-full object-cover" />
              ) : (
                <Icon className="size-5" animated={false} />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p data-cell className="truncate text-sm font-medium text-foreground">
                {file.name}
              </p>
              <p data-cell className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                {formatBytes(file.size, 1)}
              </p>
            </div>
            <span
              data-cell
              className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"
              aria-label="Added"
            >
              <CheckIcon className="size-3.5" animateOnMount />
            </span>
            <button
              data-cell
              type="button"
              aria-label={`Remove ${file.name}`}
              onClick={remove}
              className={cn("grid size-9 shrink-0 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.98]", SETTLE_CLASS, WELL, WELL_HOVER, FOCUS)}
            >
              <XIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhotoPreview({
  url,
  name,
  onReplace,
  onRemove,
}: {
  url: string;
  name: string;
  onReplace: () => void;
  onRemove: () => void;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    img.current?.animate(
      [
        { opacity: 0, filter: "blur(14px)", transform: "scale(1.04)" },
        { opacity: 1, filter: "blur(0px)", transform: "scale(1)" },
      ],
      { duration: 600, easing: SETTLE },
    );
    bar.current?.animate(
      [
        { opacity: 0, filter: "blur(10px)", transform: "translateY(14px)" },
        { opacity: 1, filter: "blur(0px)", transform: "translateY(0)" },
      ],
      { duration: 450, delay: 220, easing: SETTLE, fill: "backwards" },
    );
  }, [url]);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} src={url} alt={name} className="absolute inset-0 size-full object-cover" />
      <div
        ref={bar}
        className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-full bg-card p-1.5 pl-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
      >
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">{name}</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReplace();
          }}
          className={cn(
            "h-9 rounded-full px-4 text-xs font-medium text-foreground transition-colors duration-500 active:scale-[0.98]",
            SETTLE_CLASS,
            WELL,
            WELL_HOVER,
            FOCUS,
          )}
        >
          Replace
        </button>
        <button
          type="button"
          aria-label="Remove image"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className={cn(
            "grid size-9 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.98]",
            SETTLE_CLASS,
            WELL,
            WELL_HOVER,
            FOCUS,
          )}
        >
          <XIcon className="size-4" />
        </button>
      </div>
    </>
  );
}

// ==========================================
// UPLOAD ITEM
// ==========================================
export interface UploadItemProps {
  item: FileUploadState;
  onRetry?: (id: string) => void;
  /** Called after the row has played its exit. */
  onRemove?: (id: string) => void;
}

export const UploadItem = forwardRef<HTMLDivElement, UploadItemProps>(
  ({ item, onRetry, onRemove }, ref) => {
    const { id, file, progress, status, timeLeft, errorMessage, previewUrl } = item;
    const root = useRef<HTMLDivElement>(null);
    const meta = useRef<HTMLSpanElement>(null);
    const [leaving, setLeaving] = useState(false);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);

    const isError = status === "error";
    const isSuccess = status === "success";
    const isPaused = status === "paused";
    const Icon = TYPE_ICON(file.type);

    useSwapBlur(meta, status, 0, 1.6);

    // The row grows open as it arrives, so the rows under it make room.
    useEffect(() => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      el.animate(
        [
          { gridTemplateRows: "0fr", opacity: 0, filter: "blur(10px)" },
          { gridTemplateRows: "1fr", opacity: 1, filter: "blur(0px)" },
        ],
        { duration: 550, easing: SETTLE },
      );
    }, []);

    const remove = () => {
      if (leaving) return;
      setLeaving(true);
      window.setTimeout(() => onRemove?.(id), prefersReducedMotion() ? 0 : 420);
    };

    const pct = Math.round(Math.min(100, Math.max(0, progress)));
    const note = isError
      ? errorMessage || "Upload failed"
      : isSuccess
        ? "Uploaded"
        : isPaused
          ? `Paused at ${pct}%`
          : status === "uploading"
            ? formatTimeLeft(timeLeft)
            : "Waiting";

    return (
      <div
        ref={root}
        className={cn(
          "grid w-full min-w-0 transition-[grid-template-rows,opacity,filter] duration-[420ms]",
          SETTLE_CLASS,
          leaving ? "grid-rows-[0fr] opacity-0 blur-[6px]" : "grid-rows-[1fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="p-1 pb-3">
            <div className={cn("flex items-center gap-3.5 rounded-[1.25rem] p-3", SURFACE)}>
              <span className={cn("relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl text-muted-foreground", WELL)}>
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl} alt="" className="size-full object-cover" />
                ) : (
                  <Icon className="size-5" animated={false} />
                )}
                {(isSuccess || isError) && (
                  <span
                    className={cn(
                      "absolute -bottom-0.5 -right-0.5 grid size-5 place-items-center rounded-full ring-2 ring-card",
                      isSuccess ? "bg-emerald-500 text-white" : "bg-destructive text-white",
                    )}
                  >
                    {isSuccess ? <CheckIcon className="size-3" animateOnMount /> : <TriangleAlertIcon className="size-3" animated={false} />}
                  </span>
                )}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{formatBytes(file.size, 1)}</span>
                </div>
                <div className={cn("mt-2 h-1.5 overflow-hidden rounded-full", WELL)} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={`Uploading ${file.name}`}>
                  <div
                    className={cn("h-full origin-left rounded-full transition-[width,background-color] duration-500", SETTLE_CLASS, isError ? "bg-destructive" : isSuccess ? "bg-emerald-500" : "bg-primary")}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className={cn("mt-1.5 flex items-center justify-between text-xs", isError ? "text-destructive" : "text-muted-foreground")}>
                  <span ref={meta} data-swap role={isError ? "alert" : undefined}>
                    {note}
                  </span>
                  {!isSuccess && <span className="tabular-nums">{pct}%</span>}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {isError && onRetry && (
                  <button
                    type="button"
                    aria-label={`Retry ${file.name}`}
                    onClick={() => onRetry(id)}
                    className={cn("grid size-9 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.98]", SETTLE_CLASS, WELL, WELL_HOVER, FOCUS)}
                  >
                    <RotateCwIcon className="size-4" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={remove}
                  className={cn("grid size-9 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.98]", SETTLE_CLASS, WELL, WELL_HOVER, FOCUS)}
                >
                  <XIcon className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
UploadItem.displayName = "UploadItem";
