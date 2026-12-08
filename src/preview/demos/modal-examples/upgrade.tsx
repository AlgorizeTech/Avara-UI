"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { CheckIcon, SparklesIcon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

const PERKS = ["Unlimited projects and guests", "Version history for 1 year", "Priority support within 2 hours"];

/** An upgrade offer on real liquid glass: the photo refracts behind the panel. */
export default function UpgradeModal() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden p-4 sm:p-6 md:p-8">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${PHOTO}")` }} />
      <div className="absolute inset-0 bg-black/25" />
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        className="relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white/20 px-6 text-sm font-medium text-white shadow-[0_12px_32px_-16px_rgba(0,0,0,0.5)] backdrop-blur-md transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
      >
        <SparklesIcon className="size-4" /> {started ? "Trial started" : "Try Orbit Pro"}
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        triggerRef={trigger}
        variant="liquid-glass"
        badge="Limited offer"
        title="Orbit Pro, free for 14 days"
        description="No card needed. Keep what you build if you decide to stay."
        cancelText="Not now"
        confirmText="Start free trial"
        onConfirm={() => {
          setStarted(true);
          setOpen(false);
        }}
      >
        {PERKS.map((perk) => (
          <div key={perk} className="flex items-center gap-3 px-2 py-1 text-sm text-white">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/20">
              <CheckIcon className="size-3.5" />
            </span>
            {perk}
          </div>
        ))}
      </Modal>
    </div>
  );
}
