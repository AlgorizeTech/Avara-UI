"use client";

import {
  Dropzone,
  FileUploadState,
  UploadItem,
} from "@/components/custom/blocks/UploadBlock";
import { useCallback, useEffect, useRef, useState } from "react";

export type UploadDemoVariant = "tray" | "inline" | "photo" | "queue";

const fake = (name: string, type: string, bytes: number) =>
  new File([new ArrayBuffer(bytes)], name, { type });

/** The queue opens with work already in flight, so the preview is alive at once. */
const seed = (): FileUploadState[] => [
  { id: "s1", file: fake("quarterly-report.pdf", "application/pdf", 2_400_000), progress: 42, status: "uploading", timeLeft: 9 },
  { id: "s2", file: fake("launch-teaser.mp4", "video/mp4", 48_000_000), progress: 66, status: "uploading", timeLeft: 21 },
  { id: "s3", file: fake("brand-guidelines.pdf", "application/pdf", 5_100_000), progress: 100, status: "success", timeLeft: 0 },
];

/** Pretend uploads: one clock moves every running row, and about a third fail at 88%. */
function useFakeUploads(initial: () => FileUploadState[]) {
  const [files, setFiles] = useState<FileUploadState[]>(initial);
  const doomed = useRef<Set<string>>(new Set());

  // One clock moves every upload that is running.
  useEffect(() => {
    const id = window.setInterval(() => {
      setFiles((list) =>
        list.map((f) => {
          if (f.status !== "uploading") return f;
          const next = f.progress + Math.random() * 6 + 2;
          if (doomed.current.has(f.id) && next >= 88) {
            doomed.current.delete(f.id);
            return { ...f, progress: 88, status: "error", errorMessage: "Connection lost", timeLeft: undefined };
          }
          if (next >= 100) return { ...f, progress: 100, status: "success", timeLeft: 0 };
          return { ...f, progress: next, timeLeft: Math.max(1, Math.ceil((100 - next) / 7)) };
        }),
      );
    }, 450);
    return () => window.clearInterval(id);
  }, []);

  const add = useCallback((dropped: File[]) => {
    const rows = dropped.map<FileUploadState>((file) => {
      const id = Math.random().toString(36).slice(2);
      if (Math.random() > 0.65) doomed.current.add(id);
      return {
        id,
        file,
        progress: 0,
        status: "uploading",
        previewUrl: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
      };
    });
    setFiles((list) => [...rows, ...list]);
  }, []);

  const retry = useCallback((id: string) => {
    setFiles((list) => list.map((f) => (f.id === id ? { ...f, status: "uploading", errorMessage: undefined } : f)));
  }, []);

  const remove = useCallback((id: string) => {
    setFiles((list) => list.filter((f) => f.id !== id));
  }, []);

  return { files, add, retry, remove };
}

function Queue() {
  const { files, add, retry, remove } = useFakeUploads(seed);

  return (
    <div className="flex w-full flex-col gap-4">
      <Dropzone variant="inline" showFiles={false} onFilesDrop={add} accept="image/*,application/pdf,video/mp4" maxSize={50} />
      <div className="flex flex-col">
        {files.map((item) => (
          <UploadItem key={item.id} item={item} onRetry={retry} onRemove={remove} />
        ))}
      </div>
    </div>
  );
}

/** Tray and inline list what was dropped, with a progress row for each file. */
function Listed({ variant }: { variant: "tray" | "inline" }) {
  const { files, add, retry, remove } = useFakeUploads(() => []);
  return (
    <Dropzone
      variant={variant}
      onFilesDrop={add}
      items={files}
      onItemRetry={retry}
      onItemRemove={remove}
      accept="image/*,application/pdf,video/mp4"
      maxSize={50}
    />
  );
}

export default function UploadDemo({ variant = "tray" }: { variant?: UploadDemoVariant }) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        {variant === "queue" ? (
          <Queue />
        ) : variant === "photo" ? (
          <Dropzone variant="photo" onFilesDrop={() => {}} accept="image/*" maxSize={10} />
        ) : (
          <Listed variant={variant} />
        )}
      </div>
    </div>
  );
}
