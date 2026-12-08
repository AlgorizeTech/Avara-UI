"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverItem,
  PopoverList,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";
import {
  CheckIcon,
  ChevronDownIcon,
  PlusIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

const APPS = [
  {
    id: "slack",
    name: "Slack",
    note: "Channels and threads",
    logo: LOGO("slack"),
  },
  {
    id: "notion",
    name: "Notion",
    note: "Docs and wikis",
    logo: LOGO("notion"),
  },
  { id: "figma", name: "Figma", note: "Design files", logo: LOGO("figma") },
  {
    id: "drive",
    name: "Google Drive",
    note: "Files and folders",
    logo: LOGO("drive"),
  },
  {
    id: "linear",
    name: "Linear",
    note: "Issues and cycles",
    logo: LOGO("linear"),
  },
];

function Logo({ src }: { src: string }) {
  return (
    <span className="grid size-8 place-items-center rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.2)] sm:size-9">
      <img src={src} alt="" className="size-[18px] sm:size-5" />
    </span>
  );
}

export default function IntegrationsPopover() {
  const [connected, setConnected] = useState<string[]>(["slack", "figma"]);
  const toggle = (id: string) =>
    setConnected((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );

  return (
    <div className="mx-auto flex min-h-[560px] w-full max-w-xl items-start justify-center p-4 pt-10 sm:p-6 sm:pt-10">
      <Popover>
        <PopoverTrigger>
          <span className="flex h-11 items-center gap-2.5 rounded-full bg-card py-1 pl-1.5 pr-4 text-sm font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
            <span className="flex -space-x-2">
              {APPS.slice(0, 3).map((app) => (
                <img
                  key={app.id}
                  src={app.logo}
                  alt=""
                  className="size-8 rounded-full bg-white p-1.5 ring-2 ring-card"
                />
              ))}
            </span>
            Integrations
            <ChevronDownIcon className="size-4 text-muted-foreground" />
          </span>
        </PopoverTrigger>

        <PopoverContent side="bottom" avoidCollisions={false} align="center" className="w-[19rem]">
          <PopoverHeader
            title="Connect your tools"
            description={`${connected.length} of ${APPS.length} connected`}
          />
          <PopoverList>
            {APPS.map((app) => {
              const on = connected.includes(app.id);
              return (
                <PopoverItem
                  key={app.id}
                  closeOnSelect={false}
                  onClick={() => toggle(app.id)}
                  leading={<Logo src={app.logo} />}
                  label={app.name}
                  description={app.note}
                  trailing={
                    <span
                      className={
                        on
                          ? "flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground"
                          : "flex items-center gap-1 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-[11px] font-medium text-foreground dark:bg-background/50"
                      }
                    >
                      {on ? (
                        <CheckIcon className="size-3" />
                      ) : (
                        <PlusIcon className="size-3" />
                      )}
                      {on ? "On" : "Add"}
                    </span>
                  }
                />
              );
            })}
          </PopoverList>
        </PopoverContent>
      </Popover>
    </div>
  );
}
