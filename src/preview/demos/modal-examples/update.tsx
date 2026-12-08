"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { FileTextIcon, SearchIcon, ShieldCheckIcon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

const CHANGES = [
  { icon: <SearchIcon />, title: "Search is 3× faster", note: "Results appear as you type, across every project." },
  { icon: <FileTextIcon />, title: "A rebuilt file viewer", note: "Open PDFs, sheets and images without leaving the page." },
  { icon: <ShieldCheckIcon />, title: "Two security fixes", note: "Patches for session handling and link previews." },
];

/** A product update prompt, as it appears when a new release is ready. */
export default function UpdateModal() {
  const [open, setOpen] = useState(false);
  const [installed, setInstalled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="flex min-h-[520px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl flex-col gap-4 rounded-[1.75rem] bg-card p-3 pl-6 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 py-2">
          <p className="text-sm font-semibold text-foreground">Orbit 2.4.0</p>
          <p className="text-xs text-muted-foreground">
            {installed ? "Installed. You are up to date." : "A new version is ready to install."}
          </p>
        </div>
        <button
          ref={trigger}
          type="button"
          onClick={() => setOpen(true)}
          className="h-11 shrink-0 cursor-pointer rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
        >
          {installed ? "View release notes" : "See what’s new"}
        </button>
      </div>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        triggerRef={trigger}
        variant="standard"
        badge="v2.4.0 Live"
        title="Orbit 2.4 is ready to install"
        description="Installing takes about a minute and keeps all your work."
        cancelText="Remind me later"
        confirmText={installed ? "Done" : "Install now"}
        onConfirm={() => {
          setInstalled(true);
          setOpen(false);
        }}
      >
        {CHANGES.map((change) => (
          <div key={change.title} className="flex items-center gap-3 rounded-2xl px-2 py-1.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground dark:bg-background/50 [&_svg]:size-[18px]">
              {change.icon}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{change.title}</p>
              <p className="text-xs text-muted-foreground">{change.note}</p>
            </div>
          </div>
        ))}
      </Modal>
    </div>
  );
}
