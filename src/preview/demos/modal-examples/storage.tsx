"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { CloudIcon } from "@/components/custom/ui/animated-icons";
import { useEffect, useRef, useState } from "react";

const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

const USAGE = [
  { label: "Photos", gb: 9.1, bar: "bg-primary" },
  { label: "Documents", gb: 3.6, bar: "bg-emerald-500" },
  { label: "Other", gb: 2.5, bar: "bg-foreground/30" },
];
const TOTAL = 16;
const USED = USAGE.reduce((sum, part) => sum + part.gb, 0);

/** A frosted-glass warning over a photo: storage is nearly full. */
export default function StorageModal() {
  const [open, setOpen] = useState(false);
  const [filled, setFilled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  // The meter fills in once the panel has landed.
  useEffect(() => {
    if (!open) return setFilled(false);
    const timer = setTimeout(() => setFilled(true), 650);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <div className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden p-4 sm:p-6 md:p-8">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${PHOTO}")` }} />
      <div className="absolute inset-0 bg-black/25" />
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        className="relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-card/85 px-6 text-sm font-medium text-foreground shadow-[0_12px_32px_-16px_rgba(0,0,0,0.4)] backdrop-blur-md transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
      >
        <CloudIcon className="size-4" /> Storage 95% full
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        triggerRef={trigger}
        variant="glass"
        icon={<CloudIcon />}
        badge="Almost full"
        title="Your storage is nearly full"
        description="New uploads will pause at 16 GB. Free up space or upgrade to keep syncing."
        cancelText="Free up space"
        confirmText="Upgrade to 2 TB"
      >
        <div className="rounded-[1.25rem] bg-foreground/[0.04] p-4">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-medium text-foreground">{USED.toFixed(1)} GB used</p>
            <p className="text-xs text-muted-foreground">of {TOTAL} GB</p>
          </div>
          <div className="mt-3 flex h-2 gap-0.5 overflow-hidden rounded-full bg-foreground/10">
            {USAGE.map((part) => (
              <span
                key={part.label}
                className={`h-full rounded-full transition-[width] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${part.bar}`}
                style={{ width: filled ? `${(part.gb / TOTAL) * 100}%` : "0%" }}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {USAGE.map((part) => (
              <span key={part.label} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className={`size-1.5 rounded-full ${part.bar}`} />
                {part.label} · {part.gb} GB
              </span>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
