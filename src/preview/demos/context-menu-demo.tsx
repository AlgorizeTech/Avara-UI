"use client";

import {
  ContextMenu,
  ContextMenuColor,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/custom/blocks/ContextMenuBlock";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";
import {
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  PencilIcon,
  ScissorsIcon,
  Share2Icon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";

const TRIGGER_CLASS =
  "w-full max-w-md rounded-[1.75rem] bg-card p-3 text-left ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

const TriggerBox = () => (
  <>
    <div className="flex items-center gap-3 px-1.5 pb-3 pt-1.5">
      <span className="grid size-12 shrink-0 place-items-center rounded-[1.25rem] bg-[#F7F7F6] text-muted-foreground dark:bg-background/50">
        <FileTextIcon className="size-5" animated={false} />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">Brand guidelines.pdf</p>
        <p className="text-xs text-muted-foreground">2.4 MB · Edited 2 hours ago</p>
      </div>
    </div>
    <div className="grid min-h-28 place-items-center rounded-[1.25rem] bg-[#F7F7F6] px-4 py-8 text-center dark:bg-background/50">
      <p className="text-xs text-muted-foreground">
        Right-click, or press and hold on a touch screen, to open the menu.
      </p>
    </div>
  </>
);

export default function ContextMenuDemo({
  example = "full",
  color = "primary",
}: {
  /** "full" is the classic menu; the others isolate one part of the API. */
  example?: "full" | "basic" | "inset";
  color?: ContextMenuColor;
}) {
  const handleAction = (action: string) => {
    toast("Action triggered", { description: "You clicked on " + action });
  };

  return (
    <>
      <Toaster position="bottom-right" />
      <div className="w-full">
        <div className="mx-auto flex min-h-[420px] w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
          <ContextMenu color={color}>
            <ContextMenuTrigger className={TRIGGER_CLASS}>
              <TriggerBox />
            </ContextMenuTrigger>

            {example === "basic" ? (
              <ContextMenuContent>
                <ContextMenuItem onClick={() => handleAction("Edit")}>Edit file</ContextMenuItem>
                <ContextMenuItem onClick={() => handleAction("Duplicate")}>Duplicate</ContextMenuItem>
                <ContextMenuItem onClick={() => handleAction("Rename")}>Rename</ContextMenuItem>
              </ContextMenuContent>
            ) : example === "inset" ? (
              <ContextMenuContent>
                <ContextMenuLabel inset>View</ContextMenuLabel>
                <ContextMenuItem inset onClick={() => handleAction("List")}>List</ContextMenuItem>
                <ContextMenuItem inset onClick={() => handleAction("Grid")}>Grid</ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem onClick={() => handleAction("Download")}>
                  <DownloadIcon />
                  Download PDF
                </ContextMenuItem>
              </ContextMenuContent>
            ) : (
              <ContextMenuContent>
                <ContextMenuLabel>Document</ContextMenuLabel>
                <ContextMenuItem onClick={() => handleAction("Edit")}>
                  <PencilIcon />
                  Edit file
                  <ContextMenuShortcut>⌘E</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem onClick={() => handleAction("Download")}>
                  <DownloadIcon />
                  Download PDF
                  <ContextMenuShortcut>⌘S</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem onClick={() => handleAction("Share")}>
                  <Share2Icon />
                  Share link
                </ContextMenuItem>

                <ContextMenuSeparator />

                <ContextMenuLabel>Clipboard</ContextMenuLabel>
                <ContextMenuItem onClick={() => handleAction("Copy")}>
                  <CopyIcon />
                  Copy
                  <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem disabled>
                  <ScissorsIcon />
                  Cut
                  <ContextMenuShortcut>⌘X</ContextMenuShortcut>
                </ContextMenuItem>

                <ContextMenuSeparator />

                <ContextMenuItem destructive onClick={() => handleAction("Delete")}>
                  <Trash2Icon />
                  Delete
                  <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
                </ContextMenuItem>
              </ContextMenuContent>
            )}
          </ContextMenu>
        </div>
      </div>
    </>
  );
}
