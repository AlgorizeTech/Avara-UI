"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/custom/blocks/DialogBlock";
import { TriangleAlertIcon, Trash2Icon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const WORKSPACE = "orbit";

const FIELD =
  "h-11 w-full rounded-full bg-[#F7F7F6] px-4 text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring dark:bg-background/50";

/** A danger zone, as it sits at the bottom of a settings page. */
export default function DeleteWorkspace() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Stand-in for your own request.
  const deleteWorkspace = () => new Promise((resolve) => setTimeout(resolve, 1100));

  const confirm = async () => {
    setDeleting(true);
    await deleteWorkspace();
    setDeleting(false);
    setOpen(false);
  };

  return (
    <div className="flex min-h-[460px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl items-center justify-between gap-4 rounded-full bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 pl-6">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-foreground">Delete this workspace</h3>
        </div>

        {/* Reset the field on the way out, so reopening never starts half confirmed. */}
        <Dialog
          open={open}
          onOpenChange={(next) => {
            if (deleting) return;
            setOpen(next);
            if (!next) setTyped("");
          }}
        >
          <DialogTrigger variant="danger" className="shrink-0" aria-label="Delete workspace">
            <Trash2Icon className="size-4" /> <span className="hidden sm:inline">Delete workspace</span>
          </DialogTrigger>

          <DialogContent size="sm" closeButton={false}>
            <DialogHeader align="center" icon={<TriangleAlertIcon />} tone="danger">
              <DialogTitle>Delete Orbit?</DialogTitle>
              <DialogDescription>
                All 24 projects, 1,208 files and 9 members lose access immediately. This can’t be undone.
              </DialogDescription>
            </DialogHeader>

            <DialogBody className="grid gap-2">
              <label htmlFor="confirm-name" className="text-sm text-foreground">
                Type <span className="font-semibold">{WORKSPACE}</span> to confirm
              </label>
              <input
                id="confirm-name"
                data-autofocus
                autoComplete="off"
                value={typed}
                disabled={deleting}
                onChange={(e) => setTyped(e.target.value)}
                placeholder={WORKSPACE}
                className={FIELD}
              />
            </DialogBody>

            <DialogFooter>
              <DialogClose disabled={deleting}>Cancel</DialogClose>
              <DialogClose
                variant="danger"
                disabled={deleting || typed !== WORKSPACE}
                onClick={(e) => {
                  e.preventDefault(); // stay open while the request runs
                  confirm();
                }}
              >
                {deleting ? "Deleting…" : "Delete workspace"}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
