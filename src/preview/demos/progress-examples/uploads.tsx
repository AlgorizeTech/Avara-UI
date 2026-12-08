"use client";

import { useEffect, useState } from "react";
import {
  Progress,
  ProgressField,
  ProgressStatus,
} from "@/components/custom/blocks/ProgressBlock";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

const FILES: {
  name: string;
  logo: string;
  value: number;
  status: ProgressStatus;
  hint: string;
}[] = [
  { name: "Brand guidelines", logo: "drive", value: 72, status: "active", hint: "84 MB · about a minute left" },
  { name: "Launch notes", logo: "notion", value: 100, status: "success", hint: "2.1 MB · uploaded" },
  { name: "Customer export", logo: "slack", value: 58, status: "error", hint: "Connection lost · tap to retry" },
  { name: "Inbox archive", logo: "gmail", value: 31, status: "warning", hint: "Slow network · still going" },
];

export default function UploadQueue() {
  // Rows blur in one after another, top to bottom.
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setArrived(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
          <div className="flex items-baseline justify-between px-2 pb-2 pt-1">
            <h3 className="text-sm font-medium text-foreground">Uploading</h3>
            <span className="text-xs text-muted-foreground">{FILES.length} files</span>
          </div>
          <ul className="flex flex-col">
            {FILES.map((file, i) => (
              <li
                key={file.name}
                style={{ transitionDelay: `${i * 60}ms` }}
                className={`flex items-center gap-3 rounded-[1.25rem] p-2 transition-[opacity,transform,filter,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50 motion-reduce:transition-none sm:gap-4 ${
                  arrived ? "" : "translate-y-3.5 opacity-0 blur-[10px]"
                }`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#F7F7F6] dark:bg-white/90 sm:size-11">
                  <img src={LOGO(file.logo)} alt="" className="size-5 sm:size-6" />
                </span>
                <ProgressField
                  className="min-w-0 flex-1"
                  label={file.name}
                  value={file.value}
                  status={file.status}
                  hint={file.hint}
                >
                  <Progress value={file.value} status={file.status} barSize="sm" />
                </ProgressField>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
